import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  HelpCircle,
  List,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { OpeningTreeClassModal } from './OpeningTreeClassModal';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import { findRepertoireById } from '../data/openings/repertoires';
import { useBackHandler } from '../engine/backNavigation';
import {
  buildRepertoireWithCustomLines,
  buildScratchRepertoire,
} from '../engine/customLines';
import {
  formatEval,
  formatMoveNumber,
  getExpectedMoveUci,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import {
  buildRandomQuizItems,
  hydrateQuizItemFromRef,
  type QuizPositionItem,
  type QuizProgressSnapshot,
} from '../engine/quizBuilder';
import { stockfish } from '../engine/stockfishService';
import { soundEngine } from '../engine/soundEngine';
import type { AppSettings, CoachArrow, UserCustomLine } from '../types/chess';

export { buildRandomQuizItems, hydrateQuizItemFromRef };
export type { QuizPositionItem, QuizProgressSnapshot };

interface RandomQuizModalProps {
  openingName?: string;
  title: string;
  subtitle: string;
  items: QuizPositionItem[];
  isRankTest?: boolean;
  resumedFromSaved?: boolean;
  initialProgress?: {
    errorIds: string[];
    doubtIds: string[];
    correctCount: number;
    totalAttempts: number;
    totalMistakes: number;
    initialCount: number;
  };
  settings: AppSettings;
  customLines?: UserCustomLine[];
  newPositionsCount?: number;
  masteryStepsAfter?: number;
  onProgressChange?: (snapshot: QuizProgressSnapshot) => void;
  onRestartSession?: () => void;
  onFinish: (stats: {
    totalAttempts: number;
    correctFirstTry: number;
    accuracyPct: number;
    mistakesCount: number;
    chunkResults: Array<{ chunkId: string; mistakes: number }>;
  }) => void;
  onCancel: () => void;
}

/**
 * Exact Lotus Chess Randomized Quiz (4 colored pills: POR HACER | ERROR | DUDA | CORRECTO):
 * - FIXED: Keeps piece on its NEW destination square after a correct move (never snaps back!).
 * - Zero-scroll 100dvh layout on mobile.
 * - Always displays Opening Name + Exact Line Name at top.
 * - Top-right Orange Book button opens Explicaciones; bottom-left 🔍 opens Blue Stockfish Análisis.
 */
export function RandomQuizModal({
  openingName = 'Defensa Caro-Kann',
  title,
  items,
  isRankTest = false,
  resumedFromSaved = false,
  initialProgress,
  settings,
  customLines = [],
  newPositionsCount = 0,
  masteryStepsAfter,
  onProgressChange,
  onRestartSession,
  onFinish,
  onCancel,
}: RandomQuizModalProps) {
  const [showIntro, setShowIntro] = useState(isRankTest && !resumedFromSaved);
  const [queue, setQueue] = useState<QuizPositionItem[]>(items);
  const [errorIds, setErrorIds] = useState<Set<string>>(
    () => new Set(initialProgress?.errorIds ?? []),
  );
  const [doubtIds, setDoubtIds] = useState<Set<string>>(
    () => new Set(initialProgress?.doubtIds ?? []),
  );
  const [correctCount, setCorrectCount] = useState(initialProgress?.correctCount ?? 0);
  const [totalAttempts, setTotalAttempts] = useState(initialProgress?.totalAttempts ?? 0);
  const [totalMistakes, setTotalMistakes] = useState(initialProgress?.totalMistakes ?? 0);
  const [usedHintOnCurrent, setUsedHintOnCurrent] = useState(false);
  const totalInitialCount = initialProgress?.initialCount ?? items.length;

  const [cardState, setCardState] = useState<'ask' | 'wrong' | 'right_settled' | 'done'>('ask');
  // Explicit displayed board state so a correct move STAYS settled in its new square (no snap-back!)
  const [displayFen, setDisplayFen] = useState<string>(
    items[0]?.prevFen ?? items[0]?.fen ?? new Chess().fen(),
  );
  const [displayLastMove, setDisplayLastMove] = useState<[string, string] | undefined>(
    items[0]?.prevFen ? undefined : items[0]?.lastMove,
  );

  const [wrongArrow, setWrongArrow] = useState<CoachArrow | null>(null);
  const [wrongEvalCp, setWrongEvalCp] = useState<number | null>(null);
  const [wrongSan, setWrongSan] = useState<string>('');
  const [wrongFenAfter, setWrongFenAfter] = useState<string>('');
  const [showHintArrow, setShowHintArrow] = useState(false);
  const [explanationsOpen, setExplanationsOpen] = useState(false);
  const [inspectorFen, setInspectorFen] = useState<string | null>(null);
  const [replayPly, setReplayPly] = useState<number | null>(null);
  const [showPath, setShowPath] = useState(false);
  const [isAnimatingSetup, setIsAnimatingSetup] = useState(false);

  const testedMistakesByChunkRef = useRef<Map<string, number>>(new Map());
  const advanceTimerRef = useRef<number | null>(null);

  useBackHandler(!explanationsOpen && !inspectorFen, onCancel);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
    };
  }, []);

  const current = queue[0] ?? null;

  // Reset replay & path toggle whenever moving to a new card
  useEffect(() => {
    setReplayPly(null);
    setShowPath(false);
  }, [current?.id]);

  // Animate opponent's last move smoothly whenever entering a new card in 'ask' state
  useEffect(() => {
    if (cardState !== 'ask' || !current) return;
    if (current.prevFen && current.lastMove) {
      setIsAnimatingSetup(true);
      setDisplayFen(current.prevFen);
      setDisplayLastMove(undefined);
      const timer = window.setTimeout(() => {
        setDisplayFen(current.fen);
        setDisplayLastMove(current.lastMove);
        setIsAnimatingSetup(false);
      }, 210);
      return () => {
        window.clearTimeout(timer);
        setIsAnimatingSetup(false);
      };
    }
    setIsAnimatingSetup(false);
    setDisplayFen(current.fen);
    setDisplayLastMove(current.lastMove);
  }, [current, cardState]);

  const targetMoves = useMemo(
    () => (current ? (current.line.rawMoves ?? current.line.plies) : []),
    [current],
  );
  const isReplaying =
    replayPly !== null && current !== null && replayPly < current.plyIndex;
  const activeReplayPly = current ? (isReplaying && replayPly !== null ? replayPly : current.plyIndex) : 0;
  const replayPos = useMemo(() => {
    if (!current || !isReplaying || replayPly === null) return null;
    return getPositionAtPly(targetMoves, replayPly);
  }, [current, isReplaying, replayPly, targetMoves]);
  const replayMoveLabel = useMemo(() => {
    if (!isReplaying || replayPly === null) return '';
    if (replayPly === 0) return 'Posición inicial';
    const prevMove = targetMoves[replayPly - 1];
    if (!prevMove) return `Jug. ${Math.floor(replayPly / 2) + 1}`;
    return `${formatMoveNumber(replayPly - 1)} ${toSpanishSan(prevMove.san)}`;
  }, [isReplaying, replayPly, targetMoves]);

  const expected = useMemo(
    () => (current ? getExpectedMoveUci(current.fen, current.expectedSan) : null),
    [current],
  );

  const accuracyPct = useMemo(() => {
    if (totalAttempts === 0) return 100;
    return Math.round(((totalAttempts - totalMistakes) / totalAttempts) * 100);
  }, [totalAttempts, totalMistakes]);

  const advanceAfterRight = (
    currentQueue: QuizPositionItem[],
    nextState: {
      errorIds: Set<string>;
      doubtIds: Set<string>;
      correctCount: number;
      totalAttempts: number;
      totalMistakes: number;
    },
  ) => {
    const remaining = currentQueue.slice(1);
    setUsedHintOnCurrent(false);
    setShowHintArrow(false);
    setWrongArrow(null);
    setWrongEvalCp(null);
    setWrongSan('');

    if (remaining.length === 0) {
      soundEngine.playSuccess();
      setQueue([]);
      setCardState('done');
    } else {
      setQueue(remaining);
      setCardState('ask');
      onProgressChange?.({
        remainingQueue: remaining,
        errorIds: Array.from(nextState.errorIds),
        doubtIds: Array.from(nextState.doubtIds),
        correctCount: nextState.correctCount,
        totalAttempts: nextState.totalAttempts,
        totalMistakes: nextState.totalMistakes,
        initialCount: totalInitialCount,
      });
    }
  };

  const advanceAfterWrong = () => {
    if (!current) return;
    const rest = queue.slice(1);
    const nextQueue = [...rest, current];
    setQueue(nextQueue);
    setUsedHintOnCurrent(false);
    setShowHintArrow(false);
    setWrongArrow(null);
    setWrongEvalCp(null);
    setWrongSan('');
    setCardState('ask');
    onProgressChange?.({
      remainingQueue: nextQueue,
      errorIds: Array.from(errorIds),
      doubtIds: Array.from(doubtIds),
      correctCount,
      totalAttempts,
      totalMistakes,
      initialCount: totalInitialCount,
    });
  };

  const handleMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    if (!current || !expected || cardState !== 'ask' || isReplaying || isAnimatingSetup) return;
    const playedUci = `${from}${to}${promotion ?? ''}`;
    const nextAttempts = totalAttempts + 1;
    setTotalAttempts(nextAttempts);

    if (playedUci !== expected.uci) {
      soundEngine.playError();
      const nextMistakes = totalMistakes + 1;
      const nextErrors = new Set(errorIds);
      nextErrors.add(current.id);
      if (current.sourceChunkId) {
        testedMistakesByChunkRef.current.set(
          current.sourceChunkId,
          (testedMistakesByChunkRef.current.get(current.sourceChunkId) ?? 0) + 1,
        );
      }
      setTotalMistakes(nextMistakes);
      setErrorIds(nextErrors);

      // Persist immediately so even closing the app on the wrong-move screen saves progress!
      const deferredQueue = [...queue.slice(1), current];
      onProgressChange?.({
        remainingQueue: deferredQueue,
        errorIds: Array.from(nextErrors),
        doubtIds: Array.from(doubtIds),
        correctCount,
        totalAttempts: nextAttempts,
        totalMistakes: nextMistakes,
        initialCount: totalInitialCount,
      });

      const tmp = new Chess(current.fen);
      let san = `${from}-${to}`;
      let afterFen = current.fen;
      try {
        const mv = tmp.move({ from, to, promotion });
        if (mv) {
          san = mv.san;
          afterFen = tmp.fen();
        }
      } catch {
        // ignore
      }

      setWrongSan(san);
      setWrongFenAfter(afterFen);
      setWrongArrow({ from, to, brush: 'red' });
      setWrongEvalCp(null);
      setCardState('wrong');

      try {
        const res = await stockfish.analyzePosition(afterFen, { depth: 11, multiPv: 1 });
        setWrongEvalCp(res.scoreCp);
      } catch {
        // ignore
      }
      return;
    }

    // CORRECT MOVE -> Keep the piece settled on its NEW square (never snap back!)
    const chess = new Chess(current.fen);
    const mv = chess.move({ from, to, promotion });
    soundEngine.playMoveEvent({
      san: mv.san,
      captured: Boolean(mv.captured),
      isCheck: chess.inCheck(),
    });

    setDisplayFen(chess.fen());
    setDisplayLastMove([mv.from, mv.to]);

    const nextErrors = new Set(errorIds);
    nextErrors.delete(current.id);
    setErrorIds(nextErrors);
    if (current.sourceChunkId && !testedMistakesByChunkRef.current.has(current.sourceChunkId)) {
      testedMistakesByChunkRef.current.set(current.sourceChunkId, 0);
    }

    const nextDoubts = new Set(doubtIds);
    let nextCorrect = correctCount;
    if (usedHintOnCurrent) {
      nextDoubts.add(current.id);
      setDoubtIds(nextDoubts);
    } else {
      nextCorrect = correctCount + 1;
      setCorrectCount(nextCorrect);
    }

    // Persist immediately after right move so quitting during the 780ms celebration keeps it solved!
    const remainingAfterRight = queue.slice(1);
    if (remainingAfterRight.length > 0) {
      onProgressChange?.({
        remainingQueue: remainingAfterRight,
        errorIds: Array.from(nextErrors),
        doubtIds: Array.from(nextDoubts),
        correctCount: nextCorrect,
        totalAttempts: nextAttempts,
        totalMistakes,
        initialCount: totalInitialCount,
      });
    }

    setCardState('right_settled');
    const snapshotQueue = queue;
    if (advanceTimerRef.current !== null) window.clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      advanceAfterRight(snapshotQueue, {
        errorIds: nextErrors,
        doubtIds: nextDoubts,
        correctCount: nextCorrect,
        totalAttempts: nextAttempts,
        totalMistakes,
      });
    }, 780);
  };

  if (showIntro) {
    return (
      <div className="fixed inset-0 z-50 h-dvh bg-[var(--page)] flex flex-col items-center justify-center p-5">
        <div className="lotus-card max-w-[440px] w-full rounded-3xl p-6 text-center space-y-5">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#2FA934] to-[#46CE4B] text-white flex items-center justify-center shadow-lg ring-4 ring-[#42C946]/25">
            <Shield className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">
              Este es el test de repaso: <strong>{items.length} posiciones aleatorias</strong> de tus variantes para afianzar tu conocimiento. Si fallas alguna, volverá a aparecer hasta acertarla limpia.
            </p>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              Entendido
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2.5 rounded-2xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)]"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cardState === 'done') {
    const stepsDisplay = masteryStepsAfter ?? 2;
    return (
      <div className="fixed inset-0 z-50 h-dvh bg-[var(--page)] flex flex-col items-center justify-center p-5">
        <div className="lotus-card max-w-[440px] w-full rounded-3xl p-6 text-center space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#42C946]/15 text-[#2F8D1B] text-xs font-black">
            <Sparkles className="w-4 h-4" />
            ¡Buen trabajo!
          </div>

          <h2 className="text-xl font-black">{isRankTest ? '¡Test superado!' : 'Lo siguiente'}</h2>

          <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--inset)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#42C946"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${Math.round((stepsDisplay / 10) * 327)} 327`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-[#2F8D1B] num-t">{stepsDisplay}/10</span>
              <span className="text-[10px] font-bold uppercase text-[var(--ink-50)]">Dominio</span>
            </div>
          </div>

          <p className="text-xs text-[var(--ink-70)]">
            El dominio crece repasando en días distintos. Vuelve mañana para subir otro escalón.
          </p>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-[#42C946]/12 border border-[#42C946]/30 p-3">
              <div className="text-[10px] font-black uppercase text-[#2F8D1B]">Nuevas</div>
              <div className="text-lg font-black text-[#2F8D1B] num-t mt-0.5">
                {newPositionsCount || items.length}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--orange-soft)] border border-[#FF6600]/25 p-3">
              <div className="text-[10px] font-black uppercase text-[#FF6600]">Entrenadas</div>
              <div className="text-lg font-black text-[#FF6600] num-t mt-0.5">{totalAttempts}</div>
            </div>
            <div className="rounded-2xl bg-[#2563EB]/12 border border-[#2563EB]/25 p-3">
              <div className="text-[10px] font-black uppercase text-[#2563EB]">Precisión</div>
              <div className="text-lg font-black text-[#2563EB] num-t mt-0.5">{accuracyPct}%</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onFinish({
                totalAttempts,
                correctFirstTry: correctCount,
                accuracyPct,
                mistakesCount: totalMistakes,
                chunkResults: Array.from(testedMistakesByChunkRef.current.entries()).map(
                  ([chunkId, mistakes]) => ({ chunkId, mistakes }),
                ),
              })
            }
            className="w-full py-3.5 rounded-2xl bg-[#38BA3C] text-white text-sm font-black shadow-md"
          >
            Terminar
          </button>
        </div>
      </div>
    );
  }

  const arrows: CoachArrow[] = [];
  if (!isReplaying) {
    if (cardState === 'wrong') {
      if (wrongArrow) arrows.push(wrongArrow);
      if (expected) arrows.push({ from: expected.from, to: expected.to, brush: 'green' });
    } else if (cardState === 'ask' && showHintArrow && expected) {
      arrows.push({ from: expected.from, to: expected.to, brush: 'green' });
    }
  }

  const effectiveBoardFen = isReplaying && replayPos ? replayPos.fen : displayFen;
  const effectiveBoardLastMove = isReplaying && replayPos ? replayPos.lastMove : displayLastMove;

  const remainingToDo = Math.max(0, queue.length - errorIds.size);

  const activeOpeningName = current
    ? findRepertoireById(current.line.repertoireId)?.name ?? openingName
    : openingName;

  const handleStepBackStart = () => setReplayPly(0);
  const handleStepBack = () => {
    if (!current) return;
    setReplayPly(Math.max(0, activeReplayPly - 1));
  };
  const handleStepForward = () => {
    if (!current) return;
    const next = activeReplayPly + 1;
    setReplayPly(next >= current.plyIndex ? null : next);
  };
  const handleStepToCurrent = () => setReplayPly(null);

  return (
    <div className="fixed inset-0 z-50 h-dvh bg-[var(--page)] flex flex-col overflow-hidden">
      {/* Header ALWAYS showing Opening + Exact Line + Top-right Orange Book */}
      <div className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 -ml-2 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)]"
            aria-label="Salir del test"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm sm:text-[15px] font-black leading-tight break-words">
              {activeOpeningName}
            </h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug break-words">
              {current
                ? `${current.line.shortName} · ${current.line.eco} · Jug. ${Math.floor(current.plyIndex / 2) + 1}`
                : title}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {resumedFromSaved && onRestartSession && (
              <button
                type="button"
                onClick={onRestartSession}
                className="w-8 h-8 rounded-full bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center"
                title="Empezar nueva sesión desde cero"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            {current && (
              <button
                type="button"
                onClick={() => setExplanationsOpen(true)}
                className="w-9 h-9 rounded-full lotus-btn-orange flex items-center justify-center shrink-0"
                title="Explicaciones"
              >
                <BookOpen className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {resumedFromSaved && cardState === 'ask' && (
          <div className="text-center text-[10px] font-bold text-[#2F8D1B]">
            Sesión guardada reanudada · tu progreso se guarda automáticamente en cada jugada
          </div>
        )}

        {/* Prompt / Eval Strip */}
        {isReplaying ? (
          <div className="py-2 px-3 rounded-xl text-center text-xs font-bold bg-[#2563EB]/12 text-[#1D4ED8] flex items-center justify-center gap-2 flex-wrap">
            <span>Viendo: {replayMoveLabel}</span>
            <span className="opacity-75">· Pulsa Actual para responder</span>
          </div>
        ) : cardState === 'wrong' && current ? (
          <div className="flex items-center justify-between text-xs px-1">
            <span>
              Jugada del motor:{' '}
              <strong className="num-t text-[#2F8D1B]">{formatEval(current.expectedEvalCp)}</strong>
            </span>
            <span>
              Tu jugada:{' '}
              <strong className="num-t text-[#E53935]">
                {wrongEvalCp !== null ? formatEval(wrongEvalCp) : '...'}
              </strong>
            </span>
          </div>
        ) : (
          <div
            className={`py-2 px-3 rounded-xl text-center text-xs font-bold transition-colors flex items-center justify-center gap-2 flex-wrap ${
              cardState === 'right_settled'
                ? 'bg-[#38BA3C] text-white'
                : 'bg-[var(--banner)] text-[var(--ink)]'
            }`}
          >
            {cardState === 'right_settled' ? (
              <span>¡Buen trabajo!</span>
            ) : current?.opponentLastMoveLabel ? (
              <>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FF6600]/15 text-[#FF6600] text-[11px] font-black num-t">
                  Rival: {current.opponentLastMoveLabel}
                </span>
                <span>¿Cuál es tu respuesta?</span>
              </>
            ) : (
              <span>Posición inicial · Juega tu jugada</span>
            )}
          </div>
        )}
      </div>

      {/* Zero-scroll Board + 4 Colored Lotus Pills */}
      <div className="flex-1 min-h-0 flex flex-col justify-center max-w-[540px] w-full mx-auto px-1 sm:px-2">
        {current && (
          <ChessBoard
            fen={effectiveBoardFen}
            orientation={current.line.color}
            interactive={cardState === 'ask' && !isReplaying && !isAnimatingSetup}
            lastMove={effectiveBoardLastMove}
            arrows={arrows}
            squareBadge={
              isReplaying
                ? null
                : cardState === 'right_settled' && displayLastMove
                  ? { square: displayLastMove[1], kind: 'good' }
                  : cardState === 'wrong' && wrongArrow
                    ? { square: wrongArrow.to, kind: 'wrong' }
                    : null
            }
            onMove={handleMove}
            maxWidthClass="max-w-[min(100%,44dvh)]"
          />
        )}

        {/* Compact Move-Replay Controls + Toggleable Move Sequence */}
        {current && (
          <div className="px-2 pt-2 space-y-1.5">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1 bg-[var(--inset)] p-0.5 rounded-xl">
                <button
                  type="button"
                  onClick={handleStepBackStart}
                  disabled={activeReplayPly === 0}
                  className="w-8 h-7 rounded-lg flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--surface)] disabled:opacity-30"
                  title="Ir al inicio"
                  aria-label="Ir al inicio"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleStepBack}
                  disabled={activeReplayPly === 0}
                  className="w-8 h-7 rounded-lg flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--surface)] disabled:opacity-30"
                  title="Jugada anterior"
                  aria-label="Jugada anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleStepForward}
                  disabled={!isReplaying}
                  className="w-8 h-7 rounded-lg flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--surface)] disabled:opacity-30"
                  title="Jugada siguiente"
                  aria-label="Jugada siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleStepToCurrent}
                  disabled={!isReplaying}
                  className={`h-7 px-2 rounded-lg flex items-center gap-1 text-[11px] font-black transition ${
                    isReplaying
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-[var(--ink-50)] opacity-45'
                  }`}
                  title="Volver a la posición actual"
                >
                  <ChevronsRight className="w-3.5 h-3.5" />
                  <span>Actual</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowPath((v) => !v)}
                className={`h-8 px-2.5 rounded-xl text-[11px] font-bold inline-flex items-center gap-1 border transition ${
                  showPath
                    ? 'bg-[#FF6600]/12 border-[#FF6600]/35 text-[#FF6600]'
                    : 'bg-[var(--inset)] border-transparent text-[var(--ink-70)]'
                }`}
                title="Mostrar u ocultar las jugadas previas"
              >
                <List className="w-3.5 h-3.5" />
                <span>{showPath ? 'Ocultar' : 'Ver recorrido'}</span>
              </button>
            </div>

            {showPath && (
              <div className="max-h-14 overflow-y-auto px-2 py-1.5 rounded-xl bg-[var(--inset)] flex items-center flex-wrap gap-1 text-[11px] leading-tight">
                {current.plyIndex === 0 ? (
                  <span className="text-[var(--ink-50)] font-medium">Posición inicial</span>
                ) : (
                  targetMoves.slice(0, current.plyIndex).map((mv, idx) => {
                    const targetPly = idx + 1;
                    const isActive = isReplaying
                      ? replayPly === targetPly
                      : targetPly === current.plyIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setReplayPly(targetPly >= current.plyIndex ? null : targetPly)
                        }
                        className={`px-1.5 py-0.5 rounded-md font-bold num-t transition ${
                          isActive
                            ? 'bg-[#2563EB] text-white'
                            : 'text-[var(--ink-70)] hover:bg-[var(--surface)]'
                        }`}
                      >
                        {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}.` : ''}
                        {toSpanishSan(mv.san)}
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}

        {cardState === 'wrong' && expected && (
          <div className="mt-1.5 mx-1 px-3 py-2.5 rounded-xl bg-[var(--banner)] text-center text-[14px] leading-snug font-bold">
            <span className="text-[#E53935]">{toSpanishSan(wrongSan)}</span> es un error.{' '}
            <span className="text-[#2F8D1B]">{toSpanishSan(expected.san)}</span> es mucho mejor.
          </div>
        )}

        {/* Exact 4 Colored Lotus Pills */}
        <div className="grid grid-cols-4 gap-2 px-2 pt-3">
          <div className="rounded-xl bg-[#2563EB] text-white py-1.5 px-1 text-center">
            <div className="text-[9px] font-black uppercase tracking-wider opacity-90">Por hacer</div>
            <div className="text-sm font-black num-t">{remainingToDo}</div>
          </div>

          <div
            className={`rounded-xl py-1.5 px-1 text-center ${
              errorIds.size > 0
                ? 'bg-[#E53935] text-white'
                : 'bg-[#E53935]/18 text-[#E53935]'
            }`}
          >
            <div className="text-[9px] font-black uppercase tracking-wider">Error</div>
            <div className="text-sm font-black num-t inline-flex items-center gap-0.5">
              <X className="w-3.5 h-3.5" strokeWidth={3} />
              {errorIds.size}
            </div>
          </div>

          <div
            className={`rounded-xl py-1.5 px-1 text-center ${
              doubtIds.size > 0
                ? 'bg-[#F59E0B] text-white'
                : 'bg-[#F59E0B]/20 text-[#B45309]'
            }`}
          >
            <div className="text-[9px] font-black uppercase tracking-wider">Duda</div>
            <div className="text-sm font-black num-t inline-flex items-center gap-0.5">
              <HelpCircle className="w-3.5 h-3.5" />
              {doubtIds.size}
            </div>
          </div>

          <div
            className={`rounded-xl py-1.5 px-1 text-center ${
              correctCount > 0
                ? 'bg-[#38BA3C] text-white'
                : 'bg-[#38BA3C]/18 text-[#2F8D1B]'
            }`}
          >
            <div className="text-[9px] font-black uppercase tracking-wider">Correcto</div>
            <div className="text-sm font-black num-t inline-flex items-center gap-0.5">
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
              {correctCount}
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Bottom Action Bar */}
      <footer className="max-w-[540px] w-full mx-auto px-3 py-2.5 pb-safe shrink-0 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (isReplaying && replayPos) {
              setInspectorFen(replayPos.fen);
            } else if (cardState === 'wrong' && wrongFenAfter) {
              setInspectorFen(wrongFenAfter);
            } else if (current) {
              setInspectorFen(displayFen);
            }
          }}
          className="lotus-btn-peach w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
          title="Analizar posición con Stockfish 19"
        >
          <Search className="w-5 h-5" />
        </button>

        {cardState === 'wrong' ? (
          <button
            type="button"
            onClick={advanceAfterWrong}
            className="flex-1 h-11 rounded-2xl lotus-btn-orange text-sm font-black"
          >
            Siguiente
          </button>
        ) : isReplaying ? (
          <button
            type="button"
            onClick={handleStepToCurrent}
            className="flex-1 h-11 rounded-2xl bg-[#2563EB] text-white text-xs font-black"
          >
            Volver a la jugada actual
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setUsedHintOnCurrent(true);
              setShowHintArrow(true);
            }}
            disabled={cardState !== 'ask'}
            className="flex-1 h-11 rounded-2xl bg-[var(--inset)] text-xs font-black text-[var(--ink-70)] disabled:opacity-40"
          >
            Ver pista (marca Duda)
          </button>
        )}
      </footer>

      {explanationsOpen && current && (() => {
        const baseRep = findRepertoireById(current.line.repertoireId);
        const rep = baseRep
          ? buildRepertoireWithCustomLines(baseRep, customLines)
          : current.line.isCustomUserLine
            ? buildScratchRepertoire(current.line.color, customLines)
            : undefined;
        if (!rep) return null;
        return (
          <OpeningTreeClassModal
            repertoire={rep}
            settings={settings}
            initialLineId={current.line.id}
            initialPlyIndex={current.plyIndex}
            onClose={() => setExplanationsOpen(false)}
            onPracticeLine={() => setExplanationsOpen(false)}
          />
        );
      })()}

      {inspectorFen && current && (
        <StockfishInspectorModal
          initialFen={inspectorFen}
          orientation={current.line.color}
          depth={settings.analysisDepth}
          openingName={activeOpeningName}
          lineName={current.line.shortName}
          onClose={() => setInspectorFen(null)}
        />
      )}
    </div>
  );
}
