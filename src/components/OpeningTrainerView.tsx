import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookOpen,
  Check,
  RefreshCw,
  RotateCcw,
  Search,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import { ExplanationsModal } from './ExplanationsModal';
import { buildRandomQuizItems, RandomQuizModal } from './RandomQuizModal';
import {
  formatEval,
  formatMoveNumber,
  getExpectedMoveUci,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import { computeEffectiveMastery, computeNextSm2Progress } from '../engine/srsEngine';
import { stockfish } from '../engine/stockfishService';
import { speechNarrator } from '../engine/speechNarrator';
import { soundEngine } from '../engine/soundEngine';
import {
  recordMistake,
  resolveMistake,
  touchDailyStreak,
  upsertChunkProgress,
} from '../db/database';
import type {
  AnnotatedPly,
  AppSettings,
  ChunkProgress,
  CoachArrow,
  OpeningLine,
  TheoryChunk,
} from '../types/chess';

type DrillPhase = 'guided' | 'recall' | 'error_review';

interface WrongFeedback {
  wrongSan: string;
  wrongFrom: string;
  wrongTo: string;
  wrongFenAfter: string;
  wrongEvalCp: number | null;
  expectedSan: string;
  expectedEvalCp: number;
  isReasonableAlt: boolean;
}

interface OpeningTrainerViewProps {
  openingName?: string;
  line: OpeningLine;
  initialChunk: TheoryChunk;
  initialOpenExplanations?: boolean;
  existingProgress?: ChunkProgress;
  settings: AppSettings;
  onExit: () => void;
  onProgressUpdated: () => Promise<void>;
  onStreakUpdated: (next: AppSettings) => void;
  onLaunchSparring: (fen: string, title: string, color: 'w' | 'b') => void;
}

/**
 * Pixel-accurate ZERO-SCROLL (100dvh) Lotus Chess Opening Trainer:
 * - Always displays Opening Name + Exact Line Name in top bar + Orange Book ("Explicaciones") top-right.
 * - Real-time evaluation strip (switches to side-by-side "Jugada del motor" vs "Tu jugada" on mistake).
 * - Piece ALWAYS stays settled after a correct move in both normal drill and Error anterior review!
 * - Bottom-left 🔍 opens the exact Blue-Header Stockfish 19 "Análisis" screen.
 * - 4-phase Lotus loop: Guided -> Recall -> Error Review -> Randomized 4-Pill Mini-Test.
 */
export function OpeningTrainerView({
  openingName = 'Defensa Caro-Kann',
  line,
  initialChunk,
  initialOpenExplanations = false,
  existingProgress,
  settings,
  onExit,
  onProgressUpdated,
  onStreakUpdated,
  onLaunchSparring,
}: OpeningTrainerViewProps) {
  const [activeChunk, setActiveChunk] = useState<TheoryChunk>(initialChunk);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Overlays
  const [inspectorFen, setInspectorFen] = useState<string | null>(null);
  const [explanationsOpen, setExplanationsOpen] = useState(initialOpenExplanations);
  const [quizOpen, setQuizOpen] = useState(false);

  // Drill state
  const initialEff = computeEffectiveMastery(existingProgress);
  const [drillPhase, setDrillPhase] = useState<DrillPhase>(() =>
    initialEff.steps >= 2 ? 'recall' : 'guided',
  );
  const [plyIndex, setPlyIndex] = useState<number>(0);
  const [fen, setFen] = useState<string>(new Chess().fen());
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [status, setStatus] = useState<
    'prompt' | 'settled_ok' | 'waiting_continue' | 'wrong' | 'phase_done' | 'completed'
  >('prompt');
  const [bannerMessage, setBannerMessage] = useState<string>('');
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [stepsCompleted, setStepsCompleted] = useState<number>(0);
  const [sessionMistakes, setSessionMistakes] = useState<number>(0);
  const [failedPliesInRecall, setFailedPliesInRecall] = useState<number[]>([]);
  const [errorReviewQueue, setErrorReviewQueue] = useState<number[]>([]);
  const [wrongFeedback, setWrongFeedback] = useState<WrongFeedback | null>(null);
  const [pausedPly, setPausedPly] = useState<{ ply: AnnotatedPly; idx: number } | null>(null);
  const [savedMasterySteps, setSavedMasterySteps] = useState<number>(initialEff.steps);
  const [lastCompletedInterval, setLastCompletedInterval] = useState<number | null>(null);

  // Live Stockfish 19 eval for the current position (updated in real time!)
  const [liveEvalCp, setLiveEvalCp] = useState<number>(0);
  const [liveEvalMate, setLiveEvalMate] = useState<number | null>(null);

  const timersRef = useRef<number[]>([]);
  const pendingContinueRef = useRef<(() => void) | null>(null);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      clearTimers();
      speechNarrator.stop();
    };
  }, []);

  // Update real-time eval cleanly whenever the board position changes
  useEffect(() => {
    const refPly = line.plies[Math.max(0, Math.min(plyIndex - 1, line.plies.length - 1))];
    if (refPly) {
      setLiveEvalCp(refPly.evalCp);
      setLiveEvalMate(null);
    }
    let cancelled = false;
    void stockfish
      .analyzePosition(fen, { depth: 11, multiPv: 1 })
      .then((res) => {
        if (!cancelled && res.fen === fen && res.lines.length > 0) {
          setLiveEvalCp(res.scoreCp);
          setLiveEvalMate(res.mate);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [fen, line.plies, plyIndex]);

  const isPlayerTurnAtPly = (idx: number): boolean => {
    const isWhite = idx % 2 === 0;
    return (line.color === 'w' && isWhite) || (line.color === 'b' && !isWhite);
  };

  const totalPlayerStepsInChunk = useMemo(() => {
    let count = 0;
    for (let i = activeChunk.startPly; i < activeChunk.endPly; i++) {
      if (isPlayerTurnAtPly(i)) count += 1;
    }
    return Math.max(1, count);
  }, [activeChunk, line.color]);

  const initDrillForChunk = (chunk: TheoryChunk, phase: DrillPhase) => {
    clearTimers();
    speechNarrator.stop();
    pendingContinueRef.current = null;

    let startIdx = chunk.startPly;
    let pos = getPositionAtPly(line.plies, startIdx);
    if (startIdx < chunk.endPly && !isPlayerTurnAtPly(startIdx)) {
      startIdx += 1;
      pos = getPositionAtPly(line.plies, startIdx);
    }

    setActiveChunk(chunk);
    setDrillPhase(phase);
    setPlyIndex(startIdx);
    setFen(pos.fen);
    setLastMove(pos.lastMove);
    setStatus('prompt');
    setWrongFeedback(null);
    setPausedPly(null);
    setHintLevel(phase === 'guided' ? 2 : 0);
    setStepsCompleted(0);
    if (phase === 'guided') {
      setSessionMistakes(0);
      setFailedPliesInRecall([]);
    }
    setBannerMessage(
      phase === 'guided'
        ? 'Juega la jugada indicada por la flecha verde'
        : 'Juega la jugada que aprendiste',
    );
  };

  const loadErrorReviewPosition = (queue: number[]) => {
    clearTimers();
    speechNarrator.stop();
    setWrongFeedback(null);
    setPausedPly(null);

    const targetPly = queue[0];
    if (targetPly === undefined) {
      setQuizOpen(true);
      return;
    }
    const pos = getPositionAtPly(line.plies, targetPly);
    setDrillPhase('error_review');
    setErrorReviewQueue(queue);
    setPlyIndex(targetPly);
    setFen(pos.fen);
    setLastMove(pos.lastMove);
    setHintLevel(0);
    setStatus('prompt');
    setBannerMessage('Error anterior');
  };

  useEffect(() => {
    initDrillForChunk(activeChunk, initialEff.steps >= 2 ? 'recall' : 'guided');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectChunk = (chunk: TheoryChunk) => {
    setActiveChunk(chunk);
    setQuizOpen(false);
    initDrillForChunk(chunk, 'guided');
  };

  const playOpponentReplyOrFinish = (
    afterPlayerPly: number,
    playerFen: string,
    nextSteps: number,
  ) => {
    // Error review: piece stays settled on playerFen with green confirmation before advancing!
    if (drillPhase === 'error_review') {
      const nextQueue = errorReviewQueue.slice(1);
      setStatus('settled_ok');
      setBannerMessage('¡Correcto!');

      if (nextQueue.length === 0) {
        const t = window.setTimeout(() => {
          soundEngine.playSuccess();
          setStatus('phase_done');
          setBannerMessage('¡Errores corregidos! Vamos al mini-test aleatorio.');
        }, 720);
        timersRef.current.push(t);
      } else {
        const t = window.setTimeout(() => loadErrorReviewPosition(nextQueue), 780);
        timersRef.current.push(t);
      }
      return;
    }

    if (afterPlayerPly >= activeChunk.endPly) {
      soundEngine.playSuccess();
      setStatus('phase_done');
      if (drillPhase === 'guided') {
        setBannerMessage('¡Buen trabajo!');
      } else if (failedPliesInRecall.length > 0) {
        setBannerMessage('¡Repasa las jugadas difíciles!');
      } else {
        setBannerMessage('¡Buen trabajo!');
      }
      return;
    }

    const oppPly = line.plies[afterPlayerPly];
    if (oppPly && !isPlayerTurnAtPly(afterPlayerPly)) {
      const t = window.setTimeout(() => {
        const oppChess = new Chess(playerFen);
        const oppMove = oppChess.move(oppPly.san);
        if (!oppMove) return;

        soundEngine.playMoveEvent({
          san: oppMove.san,
          captured: Boolean(oppMove.captured),
          isCheck: oppChess.inCheck(),
        });

        const nextAfterOpp = afterPlayerPly + 1;
        setFen(oppChess.fen());
        setLastMove([oppMove.from, oppMove.to]);
        setPlyIndex(nextAfterOpp);

        if (nextAfterOpp >= activeChunk.endPly) {
          soundEngine.playSuccess();
          setStatus('phase_done');
          setBannerMessage(
            drillPhase === 'recall' && failedPliesInRecall.length > 0
              ? '¡Repasa las jugadas difíciles!'
              : '¡Buen trabajo!',
          );
          return;
        }

        setStepsCompleted(nextSteps);
        setStatus('prompt');
        setHintLevel(drillPhase === 'guided' ? 2 : 0);
        setBannerMessage(
          drillPhase === 'guided'
            ? 'Juega la jugada indicada por la flecha verde'
            : 'Juega la jugada que aprendiste',
        );
      }, 420);
      timersRef.current.push(t);
    }
  };

  const applyCorrectMove = async (
    from: string,
    to: string,
    promotion?: 'q' | 'r' | 'b' | 'n',
  ) => {
    const expectedPly = line.plies[plyIndex];
    if (!expectedPly) return;

    const chess = new Chess(fen);
    const applied = chess.move({ from, to, promotion });
    soundEngine.playMoveEvent({
      san: applied.san,
      captured: Boolean(applied.captured),
      isCheck: chess.inCheck(),
    });

    await resolveMistake(line.id, plyIndex);

    const playerFen = chess.fen();
    const afterPlayerPly = plyIndex + 1;
    const nextSteps = drillPhase === 'error_review' ? stepsCompleted : stepsCompleted + 1;

    setFen(playerFen);
    setLastMove([from, to]);
    setPlyIndex(afterPlayerPly);
    setStepsCompleted(nextSteps);
    setWrongFeedback(null);
    setHintLevel(0);

    // Optional pause-to-read mode (waits for manual "Continuar")
    if (settings.pauseOnExplanationInDrill && drillPhase === 'guided') {
      setPausedPly({ ply: expectedPly, idx: plyIndex });
      setStatus('waiting_continue');
      setBannerMessage(`${formatMoveNumber(plyIndex)} ${toSpanishSan(expectedPly.san)}`);
      if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
        speechNarrator.speakPly(expectedPly, plyIndex, false);
      }
      pendingContinueRef.current = () => {
        setPausedPly(null);
        playOpponentReplyOrFinish(afterPlayerPly, playerFen, nextSteps);
      };
      return;
    }

    playOpponentReplyOrFinish(afterPlayerPly, playerFen, nextSteps);
  };

  const handleDrillMove = async (
    from: string,
    to: string,
    promotion?: 'q' | 'r' | 'b' | 'n',
  ) => {
    if (status !== 'prompt') return;
    const expectedPly = line.plies[plyIndex];
    if (!expectedPly) return;

    const expected = getExpectedMoveUci(fen, expectedPly.san);
    if (!expected) return;

    const playedUci = `${from}${to}${promotion ?? ''}`;
    if (playedUci !== expected.uci) {
      soundEngine.playError();
      const tmp = new Chess(fen);
      let wrongSan = `${from}-${to}`;
      let wrongFenAfter = fen;
      try {
        const mv = tmp.move({ from, to, promotion });
        if (mv) {
          wrongSan = mv.san;
          wrongFenAfter = tmp.fen();
        }
      } catch {
        // ignore
      }

      setSessionMistakes((m) => m + 1);
      if (drillPhase === 'recall') {
        setFailedPliesInRecall((prev) => (prev.includes(plyIndex) ? prev : [...prev, plyIndex]));
      }

      setStatus('wrong');
      setWrongFeedback({
        wrongSan,
        wrongFrom: from,
        wrongTo: to,
        wrongFenAfter,
        wrongEvalCp: null,
        expectedSan: expectedPly.san,
        expectedEvalCp: expectedPly.evalCp,
        isReasonableAlt: false,
      });

      await recordMistake({
        lineId: line.id,
        lineName: line.shortName,
        chunkId: activeChunk.id,
        plyIndex,
        fen,
        expectedSan: expectedPly.san,
        wrongSan,
      });
      await onProgressUpdated();

      // Live Stockfish 19 evaluation of user's move (exact Lotus comparison!)
      try {
        const res = await stockfish.analyzePosition(wrongFenAfter, { depth: 11, multiPv: 1 });
        const moverSign = line.color === 'w' ? 1 : -1;
        const dropCp = (expectedPly.evalCp - res.scoreCp) * moverSign;
        setWrongFeedback((cur) =>
          cur
            ? {
                ...cur,
                wrongEvalCp: res.scoreCp,
                isReasonableAlt: dropCp <= 55,
              }
            : null,
        );
      } catch {
        // ignore
      }
      return;
    }

    await applyCorrectMove(from, to, promotion);
  };

  const handleAcceptCorrectionMove = () => {
    const expectedPly = line.plies[plyIndex];
    if (!expectedPly) return;
    const exp = getExpectedMoveUci(fen, expectedPly.san);
    if (!exp) return;
    const promo = exp.uci.length === 5 ? (exp.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined;
    void applyCorrectMove(exp.from, exp.to, promo);
  };

  const handleAdvancePhase = () => {
    if (drillPhase === 'guided') {
      initDrillForChunk(activeChunk, 'recall');
      return;
    }
    if (drillPhase === 'recall' && failedPliesInRecall.length > 0) {
      loadErrorReviewPosition(failedPliesInRecall);
      return;
    }
    setQuizOpen(true);
  };

  const handleQuizFinished = async (quizStats: {
    totalAttempts: number;
    correctFirstTry: number;
    accuracyPct: number;
    mistakesCount: number;
  }) => {
    setQuizOpen(false);
    const totalSessionMistakes = sessionMistakes + quizStats.mistakesCount;

    const nextProgress = computeNextSm2Progress({
      previous: existingProgress,
      chunkId: activeChunk.id,
      lineId: line.id,
      repertoireId: line.repertoireId,
      mistakesInSession: totalSessionMistakes,
    });

    await upsertChunkProgress(nextProgress);
    await onProgressUpdated();
    const updatedSettings = await touchDailyStreak(true);
    onStreakUpdated(updatedSettings);

    setSavedMasterySteps(nextProgress.baseMasterySteps ?? Math.round(nextProgress.mastery / 10));
    setLastCompletedInterval(nextProgress.intervalDays);
    setStatus('completed');
    setBannerMessage(
      `¡Bloque completado! Dominio: ${nextProgress.baseMasterySteps ?? 2}/10 · Repaso en ${nextProgress.intervalDays}d.`,
    );
  };

  const expectedNow =
    (status === 'prompt' || status === 'wrong') && plyIndex < line.plies.length
      ? getExpectedMoveUci(fen, line.plies[plyIndex].san)
      : null;

  const drillArrows: CoachArrow[] = [];
  if (status === 'wrong' && wrongFeedback) {
    drillArrows.push({
      from: wrongFeedback.wrongFrom,
      to: wrongFeedback.wrongTo,
      brush: wrongFeedback.isReasonableAlt ? 'yellow' : 'red',
    });
    if (expectedNow) {
      drillArrows.push({ from: expectedNow.from, to: expectedNow.to, brush: 'green' });
    }
  } else if (status === 'prompt' && hintLevel === 2 && expectedNow) {
    drillArrows.push({ from: expectedNow.from, to: expectedNow.to, brush: 'green' });
  }

  const drillHintSquare =
    status === 'prompt' && hintLevel === 1 && expectedNow ? expectedNow.from : null;

  const pctProgress =
    drillPhase === 'error_review'
      ? Math.round(
          ((Math.max(1, failedPliesInRecall.length) - errorReviewQueue.length) /
            Math.max(1, failedPliesInRecall.length)) *
            100,
        )
      : Math.round((stepsCompleted / totalPlayerStepsInChunk) * 100);

  const nextChunk = line.chunks.find((c) => c.index === activeChunk.index + 1) ?? null;
  const finalTheoryPos = useMemo(
    () => getPositionAtPly(line.plies, line.plies.length),
    [line.plies],
  );

  const quizItems = useMemo(
    () =>
      buildRandomQuizItems(
        [{ line, startPly: activeChunk.startPly, endPly: activeChunk.endPly }],
        5,
      ),
    [line, activeChunk],
  );

  const bannerIsGreen =
    status === 'phase_done' || status === 'completed' || status === 'settled_ok';

  return (
    <div className="fixed inset-0 z-40 h-dvh bg-[var(--page)] flex flex-col overflow-hidden">
      {/* Compact Exact Lotus Header: < | Opening + Exact Line | Orange Book ("Explicaciones") */}
      <div className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              onExit();
            }}
            className="p-2 -ml-2 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)] transition"
            aria-label="Volver"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm sm:text-[15px] font-black leading-tight truncate">
              {openingName}
            </h2>
            <p className="text-[11px] text-[var(--ink-50)] truncate">
              {line.shortName} · {line.eco} ·{' '}
              {activeChunk.isFullLine ? 'Línea completa' : `Bloque ${activeChunk.index + 1}`}
            </p>
          </div>

          {/* Exact Lotus Top-Right Solid Orange Book Icon ("Explicaciones") */}
          <button
            type="button"
            onClick={() => setExplanationsOpen(true)}
            className="w-9 h-9 rounded-full lotus-btn-orange flex items-center justify-center shrink-0 transition active:scale-95"
            title="Explicaciones narradas paso a paso"
          >
            <BookOpen className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Chunk Pills */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {line.chunks.map((c) => {
            const selected = c.id === activeChunk.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectChunk(c)}
                className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-black transition ${
                  selected
                    ? 'bg-[#FF6600] text-white'
                    : 'bg-[var(--inset)] text-[var(--ink-70)]'
                }`}
              >
                {c.isFullLine ? '★ Completa' : `B${c.index + 1}`}
              </button>
            );
          })}
        </div>

        {/* Exact Thin 4px Lotus Orange Progress Bar */}
        <div className="w-full h-1 rounded-full bg-[var(--orange-soft)] overflow-hidden">
          <div
            className="h-full bg-[#FF7A00] transition-all duration-300"
            style={{ width: `${Math.max(6, pctProgress)}%` }}
          />
        </div>

        {/* Real-Time Eval Strip (splits into Motor vs Tu jugada on mistake!) */}
        <div className="flex items-center justify-between text-xs pt-0.5 px-0.5">
          {status === 'wrong' && wrongFeedback ? (
            <>
              <span>
                Jugada guardada:{' '}
                <strong className="num-t text-[#2F8D1B]">
                  {formatEval(wrongFeedback.expectedEvalCp)}
                </strong>
              </span>
              <span>
                Tu jugada:{' '}
                <strong
                  className={`num-t ${
                    wrongFeedback.isReasonableAlt ? 'text-[#FF6600]' : 'text-[#E53935]'
                  }`}
                >
                  {wrongFeedback.wrongEvalCp !== null
                    ? formatEval(wrongFeedback.wrongEvalCp)
                    : '...'}
                </strong>
              </span>
            </>
          ) : (
            <>
              <span className="text-[var(--ink-70)]">
                Evaluación:{' '}
                <strong className="num-t text-[var(--ink)]">
                  {formatEval(liveEvalCp, liveEvalMate)}
                </strong>
              </span>
              <span className="text-[11px] font-bold text-[#FF6600]">
                {drillPhase === 'guided'
                  ? 'Guiado'
                  : drillPhase === 'recall'
                    ? 'Sin flechas'
                    : 'Repaso errores'}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Zero-Scroll Middle Stack: Full-width Board + Glued Status Banner + Optional Pause Card */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto">
        <div className="px-1 sm:px-2 shrink-0 flex justify-center">
          <ChessBoard
            fen={fen}
            orientation={line.color}
            interactive={status === 'prompt'}
            lastMove={lastMove}
            arrows={drillArrows}
            hintSquare={drillHintSquare}
            squareBadge={
              status === 'wrong' && wrongFeedback
                ? { square: wrongFeedback.wrongTo, kind: 'wrong' }
                : status === 'settled_ok' || status === 'phase_done' || status === 'completed'
                  ? lastMove
                    ? { square: lastMove[1], kind: 'good' }
                    : null
                  : null
            }
            onMove={handleDrillMove}
            maxWidthClass="max-w-[min(100%,48dvh)]"
          />
        </div>

        {/* Glued Full-Width Lotus Status Bar */}
        <div
          className={`mt-1.5 mx-1 sm:mx-2 px-3 py-2.5 rounded-xl text-center text-xs sm:text-sm font-bold shrink-0 transition-colors ${
            bannerIsGreen
              ? 'bg-[#38BA3C] text-white'
              : 'bg-[var(--banner)] text-[var(--ink)]'
          }`}
        >
          {drillPhase === 'error_review' && status === 'prompt' ? (
            <span className="inline-flex items-center gap-1.5 text-[#E53935] font-black">
              <RefreshCw className="w-4 h-4" />
              Error anterior
            </span>
          ) : status === 'wrong' && wrongFeedback ? (
            wrongFeedback.isReasonableAlt ? (
              <span>
                <strong className="text-[#FF6600]">{toSpanishSan(wrongFeedback.wrongSan)}</strong> es jugable, pero en esta línea jugamos{' '}
                <strong className="text-[#2F8D1B]">{toSpanishSan(wrongFeedback.expectedSan)}</strong>.
              </span>
            ) : (
              <span>
                <strong className="text-[#E53935]">{toSpanishSan(wrongFeedback.wrongSan)}</strong> es un error.{' '}
                <strong className="text-[#2F8D1B]">{toSpanishSan(wrongFeedback.expectedSan)}</strong> es mucho mejor.
              </span>
            )
          ) : (
            bannerMessage
          )}
        </div>

        {/* Middle flexible area: either Paused Explanation (if enabled) OR Lotus Progress Squares */}
        <div className="flex-1 min-h-0 flex flex-col justify-center px-3 overflow-y-auto">
          {status === 'waiting_continue' && pausedPly ? (
            <div className="lotus-card rounded-2xl p-3 space-y-1.5 my-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#FF6600]">
                  {formatMoveNumber(pausedPly.idx)} {toSpanishSan(pausedPly.ply.san)}
                </span>
                {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) speechNarrator.stop();
                      else speechNarrator.speakPly(pausedPly.ply, pausedPly.idx, true);
                    }}
                    className="px-2 py-0.5 rounded-lg lotus-btn-peach text-[11px] font-black inline-flex items-center gap-1"
                  >
                    {isSpeaking ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                    Voz
                  </button>
                )}
              </div>
              <p className="text-xs leading-snug text-[var(--ink)] font-medium">
                {pausedPly.ply.narracion}
              </p>
              <p className="text-[11px] text-[var(--ink-50)] leading-snug">
                <strong>Intención:</strong> {pausedPly.ply.intencion}
              </p>
            </div>
          ) : status !== 'wrong' ? (
            <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
              {Array.from({ length: totalPlayerStepsInChunk }).map((_, idx) => {
                const done = idx < stepsCompleted;
                const current = idx === stepsCompleted && status === 'prompt';
                return (
                  <span
                    key={idx}
                    className={`w-5 h-5 rounded-md transition-all flex items-center justify-center ${
                      done
                        ? 'bg-[#38BA3C] text-white'
                        : current
                          ? 'bg-[#FF8500]/25 ring-2 ring-[#FF8500]'
                          : 'bg-[var(--banner)]'
                    }`}
                  >
                    {done && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      {/* Pinned Exact Lotus Bottom Action Bar */}
      <footer className="max-w-[540px] w-full mx-auto px-3 py-2.5 pb-safe shrink-0">
        {status === 'waiting_continue' ? (
          <button
            type="button"
            onClick={() => pendingContinueRef.current?.()}
            className="w-full h-11 rounded-2xl lotus-btn-orange text-sm font-black"
          >
            Continuar
          </button>
        ) : status === 'wrong' && wrongFeedback ? (
          /* Exact Lotus 3-button Error Bar: Peach 🔍 (Blue Stockfish!) | Gray Wrong Move | Orange Correct Move */
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInspectorFen(wrongFeedback.wrongFenAfter)}
              className="lotus-btn-peach w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              title="Abrir Análisis Stockfish 19"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setInspectorFen(wrongFeedback.wrongFenAfter)}
              className="flex-1 h-11 rounded-2xl bg-[var(--inset)] text-sm font-black text-[var(--ink)]"
            >
              {toSpanishSan(wrongFeedback.wrongSan)}
            </button>

            <button
              type="button"
              onClick={handleAcceptCorrectionMove}
              className="flex-1 h-11 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              {toSpanishSan(wrongFeedback.expectedSan)}
            </button>
          </div>
        ) : status === 'phase_done' ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInspectorFen(fen)}
              className="lotus-btn-peach w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              title="Analizar posición"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                initDrillForChunk(activeChunk, drillPhase === 'guided' ? 'guided' : 'recall')
              }
              className="lotus-btn-peach w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              title="Repetir pasada"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleAdvancePhase}
              className="flex-1 h-11 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              {drillPhase === 'guided'
                ? 'Continuar'
                : drillPhase === 'recall' && failedPliesInRecall.length > 0
                  ? 'Repasar errores'
                  : 'Siguiente · Mini-test'}
            </button>
          </div>
        ) : status === 'completed' ? (
          <div className="space-y-2">
            {nextChunk ? (
              <button
                type="button"
                onClick={() => handleSelectChunk(nextChunk)}
                className="w-full h-11 rounded-2xl lotus-btn-orange text-sm font-black"
              >
                Siguiente: {nextChunk.title} →
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onLaunchSparring(
                    finalTheoryPos.fen,
                    `${line.shortName} · Fin de teoría`,
                    line.color,
                  )
                }
                className="w-full h-11 rounded-2xl lotus-btn-orange text-sm font-black inline-flex items-center justify-center gap-2"
              >
                <Swords className="w-4 h-4" />
                Jugar el medio juego vs. Stockfish 19
              </button>
            )}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="py-2 rounded-xl bg-[var(--inset)] text-xs font-bold"
              >
                Repetir mini-test
              </button>
              <button
                type="button"
                onClick={onExit}
                className="py-2 rounded-xl bg-[var(--inset)] text-xs font-bold"
              >
                Volver ({savedMasterySteps}/10 · {lastCompletedInterval ?? 1}d)
              </button>
            </div>
          </div>
        ) : (
          /* Normal Prompt Footer: Exact Lotus Peach 🔍 (Blue Stockfish!) + Hint pill */
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setInspectorFen(fen)}
              className="lotus-btn-peach w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition active:scale-95"
              title="Abrir Análisis Stockfish 19"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                const nextHint: 1 | 2 = hintLevel === 0 ? 1 : 2;
                setHintLevel(nextHint);
                if (expectedNow) {
                  setBannerMessage(
                    nextHint === 1
                      ? `Pista: mueve la pieza de ${expectedNow.from}`
                      : `Juega ${toSpanishSan(expectedNow.san)}`,
                  );
                }
              }}
              className="px-4 h-11 rounded-2xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)]"
            >
              {hintLevel === 0 ? 'Pista' : 'Mostrar flecha'}
            </button>
          </div>
        )}
      </footer>

      {/* Exact Lotus "Explicaciones" Modal */}
      {explanationsOpen && (
        <ExplanationsModal
          openingName={openingName}
          line={line}
          initialPlyIndex={Math.max(0, plyIndex - 1)}
          settings={settings}
          onClose={() => setExplanationsOpen(false)}
        />
      )}

      {/* Exact Lotus 4-Pill Randomized Flashcard Quiz */}
      {quizOpen && (
        <RandomQuizModal
          openingName={openingName}
          title={`Mini-test · ${line.shortName}`}
          subtitle={activeChunk.title}
          items={quizItems}
          settings={settings}
          newPositionsCount={totalPlayerStepsInChunk}
          masteryStepsAfter={Math.min(
            10,
            Math.max(2, initialEff.steps + (initialEff.cappedToday ? 0 : 2)),
          )}
          onFinish={handleQuizFinished}
          onCancel={() => setQuizOpen(false)}
        />
      )}

      {/* Exact Lotus Blue-Header Stockfish 19 "Análisis" Screen */}
      {inspectorFen && (
        <StockfishInspectorModal
          initialFen={inspectorFen}
          orientation={line.color}
          depth={settings.analysisDepth}
          openingName={openingName}
          lineName={line.shortName}
          onClose={() => setInspectorFen(null)}
        />
      )}
    </div>
  );
}
