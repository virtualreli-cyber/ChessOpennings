import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Dumbbell,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
  Target,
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

type TrainerMode = 'briefing' | 'study' | 'drill';
type DrillPhase = 'guided' | 'recall' | 'error_review';

interface WrongFeedback {
  wrongSan: string;
  wrongFrom: string;
  wrongTo: string;
  wrongFenAfter: string;
  wrongEvalCp: number | null;
  expectedSan: string;
  expectedEvalCp: number;
}

interface OpeningTrainerViewProps {
  line: OpeningLine;
  initialChunk: TheoryChunk;
  initialMode?: TrainerMode;
  existingProgress?: ChunkProgress;
  settings: AppSettings;
  onExit: () => void;
  onProgressUpdated: () => Promise<void>;
  onStreakUpdated: (next: AppSettings) => void;
  onLaunchSparring: (fen: string, title: string, color: 'w' | 'b') => void;
}

export function OpeningTrainerView({
  line,
  initialChunk,
  initialMode = 'drill',
  existingProgress,
  settings,
  onExit,
  onProgressUpdated,
  onStreakUpdated,
  onLaunchSparring,
}: OpeningTrainerViewProps) {
  const [mode, setMode] = useState<TrainerMode>(initialMode);
  const [activeChunk, setActiveChunk] = useState<TheoryChunk>(initialChunk);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Overlays: Stockfish Inspector + Lotus "Explicaciones" Modal + Final 4-pill Random Quiz
  const [inspectorFen, setInspectorFen] = useState<string | null>(null);
  const [explanationsOpen, setExplanationsOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);

  // Study mode cursor
  const [studyPlyCount, setStudyPlyCount] = useState<number>(
    Math.max(1, initialChunk.startPly > 0 ? initialChunk.startPly : 1),
  );

  // Lotus 4-phase drill state: guided -> recall -> error_review (if any) -> random quiz
  const initialEff = computeEffectiveMastery(existingProgress);
  const [drillPhase, setDrillPhase] = useState<DrillPhase>(() =>
    initialEff.steps >= 2 ? 'recall' : 'guided',
  );
  const [plyIndex, setPlyIndex] = useState<number>(0);
  const [fen, setFen] = useState<string>(new Chess().fen());
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [status, setStatus] = useState<'prompt' | 'waiting_continue' | 'wrong' | 'phase_done' | 'completed'>('prompt');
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
      // All errors cleared -> launch final Lotus 4-pill random quiz!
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
    setBannerMessage('Repasa esta posición donde fallaste');
  };

  useEffect(() => {
    if (mode === 'drill') {
      initDrillForChunk(activeChunk, initialEff.steps >= 2 ? 'recall' : 'guided');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSwitchMode = (nextMode: TrainerMode) => {
    clearTimers();
    speechNarrator.stop();
    setMode(nextMode);
    if (nextMode === 'study') {
      setStudyPlyCount(Math.max(1, activeChunk.startPly > 0 ? activeChunk.startPly : 1));
    } else if (nextMode === 'drill') {
      initDrillForChunk(activeChunk, drillPhase === 'error_review' ? 'recall' : drillPhase);
    }
  };

  const handleSelectChunk = (chunk: TheoryChunk) => {
    setActiveChunk(chunk);
    setQuizOpen(false);
    if (mode === 'study') {
      setStudyPlyCount(Math.max(1, chunk.startPly > 0 ? chunk.startPly : 1));
    } else {
      setMode('drill');
      initDrillForChunk(chunk, 'guided');
    }
  };

  const playOpponentReplyOrFinish = (afterPlayerPly: number, playerFen: string, nextSteps: number) => {
    // Special case: error_review only tests single isolated positions!
    if (drillPhase === 'error_review') {
      const nextQueue = errorReviewQueue.slice(1);
      if (nextQueue.length === 0) {
        soundEngine.playSuccess();
        setStatus('phase_done');
        setBannerMessage('¡Errores corregidos! Ahora el mini-test aleatorio final.');
      } else {
        const t = window.setTimeout(() => loadErrorReviewPosition(nextQueue), 480);
        timersRef.current.push(t);
      }
      return;
    }

    if (afterPlayerPly >= activeChunk.endPly) {
      soundEngine.playSuccess();
      setStatus('phase_done');
      if (drillPhase === 'guided') {
        setBannerMessage('¡Buen trabajo! Ahora repite la línea sin flechas.');
      } else if (failedPliesInRecall.length > 0) {
        setBannerMessage('¡Repasa las jugadas difíciles!');
      } else {
        setBannerMessage('¡Buen trabajo! Pasa al mini-test aleatorio para afianzar.');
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
          if (drillPhase === 'guided') {
            setBannerMessage('¡Buen trabajo! Ahora repite la línea sin flechas.');
          } else if (failedPliesInRecall.length > 0) {
            setBannerMessage('¡Repasa las jugadas difíciles!');
          } else {
            setBannerMessage('¡Buen trabajo! Pasa al mini-test aleatorio para afianzar.');
          }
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

  const applyCorrectMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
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

    // Optional pause-to-read mode: NEVER disappears on its own, waits for manual "Continuar"!
    if (settings.pauseOnExplanationInDrill && drillPhase === 'guided') {
      setPausedPly({ ply: expectedPly, idx: plyIndex });
      setStatus('waiting_continue');
      setBannerMessage(`✓ ${formatMoveNumber(plyIndex)} ${toSpanishSan(expectedPly.san)}`);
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

  const handleDrillMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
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
        // Ignore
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
      });
      setBannerMessage(
        `${toSpanishSan(wrongSan)} es un error. ${toSpanishSan(expectedPly.san)} es mucho mejor.`,
      );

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

      // Compute exact Stockfish 19 eval of the user's wrong move (exact Lotus side-by-side eval!)
      try {
        const res = await stockfish.analyzePosition(wrongFenAfter, { depth: 11, multiPv: 1 });
        setWrongFeedback((cur) => (cur ? { ...cur, wrongEvalCp: res.scoreCp } : null));
      } catch {
        // Ignore if user already moved on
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
    // Launch final Lotus 4-pill randomized quiz!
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
      `¡Bloque completado! Dominio actual: ${nextProgress.baseMasterySteps ?? 2}/10 · Repaso en ${nextProgress.intervalDays}d.`,
    );
  };

  const studyPos = useMemo(
    () => getPositionAtPly(line.plies, studyPlyCount),
    [line.plies, studyPlyCount],
  );
  const currentStudyPly: AnnotatedPly | null =
    studyPlyCount > 0 ? (line.plies[studyPlyCount - 1] ?? null) : null;

  const expectedNow =
    mode === 'drill' && (status === 'prompt' || status === 'wrong') && plyIndex < line.plies.length
      ? getExpectedMoveUci(fen, line.plies[plyIndex].san)
      : null;

  const drillArrows: CoachArrow[] = [];
  if (status === 'wrong' && wrongFeedback) {
    drillArrows.push({ from: wrongFeedback.wrongFrom, to: wrongFeedback.wrongTo, brush: 'red' });
    if (expectedNow) drillArrows.push({ from: expectedNow.from, to: expectedNow.to, brush: 'green' });
  } else if (hintLevel === 2 && expectedNow) {
    drillArrows.push({ from: expectedNow.from, to: expectedNow.to, brush: 'green' });
  }

  const drillHintSquare = status === 'prompt' && hintLevel === 1 && expectedNow ? expectedNow.from : null;
  const pctProgress =
    drillPhase === 'error_review'
      ? Math.round(((Math.max(1, failedPliesInRecall.length) - errorReviewQueue.length) / Math.max(1, failedPliesInRecall.length)) * 100)
      : Math.round((stepsCompleted / totalPlayerStepsInChunk) * 100);

  const nextChunk = line.chunks.find((c) => c.index === activeChunk.index + 1) ?? null;
  const finalTheoryPos = useMemo(() => getPositionAtPly(line.plies, line.plies.length), [line.plies]);

  const quizItems = useMemo(
    () => buildRandomQuizItems([{ line, startPly: activeChunk.startPly, endPly: activeChunk.endPly }], 5),
    [line, activeChunk],
  );

  const renderNarrationCard = (ply: AnnotatedPly | null, idx: number | null) => {
    if (!ply || idx === null) return null;
    const isWhite = idx % 2 === 0;
    return (
      <div className="lotus-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-black num-t ${
                isWhite
                  ? 'bg-[#f5f2ec] text-[#111820] border border-[var(--border-strong)]'
                  : 'bg-[#1a2229] text-[#f6f4f1]'
              }`}
            >
              {formatMoveNumber(idx)} {toSpanishSan(ply.san)}
            </span>
            <span className="text-xs font-bold text-[var(--ink-70)]">
              {isWhite ? 'Blancas' : 'Negras'}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--inset)] text-[var(--ink-70)] num-t">
              SF19: {formatEval(ply.evalCp)}
            </span>
          </div>

          {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
            <button
              type="button"
              onClick={() => {
                if (isSpeaking) speechNarrator.stop();
                else speechNarrator.speakPly(ply, idx, true);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 ${
                isSpeaking ? 'bg-[#FF6600] text-white' : 'lotus-btn-peach'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isSpeaking ? 'Parar' : 'Narrar'}
            </button>
          )}
        </div>

        <p className="text-sm leading-relaxed font-medium text-[var(--ink)]">{ply.narracion}</p>

        <div className="grid grid-cols-1 gap-2">
          <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2 text-xs">
            <Compass className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-[#2563EB]">Sentido: </span>
              <span className="text-[var(--ink-70)]">{ply.sentido}</span>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2 text-xs">
            <ShieldAlert className="w-4 h-4 text-[#C6283B] shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-[#C6283B]">Amenaza: </span>
              <span className="text-[var(--ink-70)]">{ply.amenaza}</span>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2 text-xs">
            <Target className="w-4 h-4 text-[#2F8D1B] shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-[#2F8D1B]">Intención: </span>
              <span className="text-[var(--ink-70)]">{ply.intencion}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const bannerClass =
    status === 'completed' || status === 'phase_done'
      ? 'bg-gradient-to-r from-[#38BA3C] to-[#56CF4B] text-white'
      : status === 'wrong'
        ? 'bg-[var(--banner)] text-[var(--ink)]'
        : 'bg-[var(--banner)] text-[var(--ink)]';

  return (
    <div className="w-full max-w-[960px] mx-auto px-3 pt-2 pb-8 space-y-3">
      {/* Top Trainer Bar with Iconic Orange Book Button ("Explicaciones") */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            speechNarrator.stop();
            onExit();
          }}
          className="p-2 -ml-1.5 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)] transition"
          aria-label="Volver"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center min-w-0 flex-1">
          <div className="flex items-center justify-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-[#C6283B] text-white text-[10px] font-black">
              {line.eco}
            </span>
            <h2 className="text-sm sm:text-base font-black truncate">{line.shortName}</h2>
          </div>
          <p className="text-[11px] text-[var(--ink-50)] truncate">{activeChunk.title}</p>
        </div>

        {/* Exact Lotus Chess Top-Right Orange Book Button ("Explicaciones") + Stockfish */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setInspectorFen(mode === 'study' ? studyPos.fen : fen)}
            className="w-9 h-9 rounded-full bg-[#2563EB]/12 text-[#2563EB] flex items-center justify-center hover:bg-[#2563EB]/20 transition"
            title="Inspector Stockfish 19 NNUE"
          >
            <Cpu className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setExplanationsOpen(true)}
            className="w-9 h-9 rounded-full lotus-btn-orange flex items-center justify-center transition active:scale-95"
            title="Explicaciones narradas paso a paso (espera Continuar)"
          >
            <BookOpen className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3-Tab Switcher */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--inset)]">
        {(
          [
            { id: 'briefing', label: 'Planes', icon: BookOpen },
            { id: 'study', label: 'Estudio 1–15', icon: Play },
            { id: 'drill', label: 'Práctica Lotus', icon: Dumbbell },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSwitchMode(tab.id)}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                active
                  ? 'bg-[var(--surface)] text-[#FF6600] shadow-xs'
                  : 'text-[var(--ink-70)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* MODE 1: BRIEFING ESTRATÉGICO */}
      {mode === 'briefing' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#C6283B] text-white p-4 space-y-2 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                Nivel {line.difficultyOrder ?? 1}/7 · {line.character}
              </span>
              {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) speechNarrator.stop();
                    else {
                      speechNarrator.speakText(
                        `${line.name}. ${line.plans.resumenPosicion} Planes de las Blancas: ${line.plans.planesBlancas.join(' ')} Planes de las Negras: ${line.plans.planesNegras.join(' ')}`,
                      );
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1"
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {isSpeaking ? 'Parar' : 'Escuchar'}
                </button>
              )}
            </div>
            <p className="text-sm leading-relaxed text-white/95">{line.plans.resumenPosicion}</p>
          </div>

          <div className="lotus-card rounded-2xl p-4 space-y-1.5">
            <div className="text-xs font-black uppercase tracking-wider text-[#FF6600]">
              Estructura de peones clave
            </div>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">{line.plans.estructuraPeones}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#f5f2ec] border border-[var(--border-strong)] flex items-center justify-center text-sm text-[#111820]">
                  ♔
                </span>
                <h3 className="text-sm font-black">Planes estratégicos · Blancas</h3>
              </div>
              <ul className="space-y-2">
                {line.plans.planesBlancas.map((plan, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--ink-70)] flex items-start gap-2 leading-snug">
                    <span className="w-5 h-5 rounded-full bg-[var(--inset)] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{plan}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#1a2229] flex items-center justify-center text-sm text-[#f6f4f1]">
                  ♚
                </span>
                <h3 className="text-sm font-black">Planes estratégicos · Negras (Tu bando)</h3>
              </div>
              <ul className="space-y-2">
                {line.plans.planesNegras.map((plan, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--ink-70)] flex items-start gap-2 leading-snug">
                    <span className="w-5 h-5 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{plan}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lotus-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#2F8D1B]">
              <Sparkles className="w-4 h-4" />
              Transición al medio juego (última posición de teoría)
            </div>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">{line.plans.transicionMedioJuego}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setExplanationsOpen(true)}
              className="py-3.5 px-4 rounded-2xl bg-[var(--surface)] border-2 border-[#FF6600] text-[#FF6600] text-sm font-black"
            >
              Ver Explicaciones paso a paso
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('drill');
                initDrillForChunk(activeChunk, 'guided');
              }}
              className="py-3.5 px-4 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              Empezar práctica Lotus
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: ESTUDIO JUGADA A JUGADA (MANUAL, NUNCA DESAPARECE) */}
      {mode === 'study' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            <ChessBoard
              fen={studyPos.fen}
              orientation={line.color}
              interactive={false}
              lastMove={studyPos.lastMove}
              onMove={() => {}}
            />

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  setStudyPlyCount(0);
                }}
                className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-70)]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  setStudyPlyCount((p) => Math.max(0, p - 1));
                }}
                disabled={studyPlyCount <= 0}
                className="flex-1 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold disabled:opacity-40 inline-flex items-center justify-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              <span className="px-3 text-xs font-black num-t text-[var(--ink-70)]">
                {studyPlyCount}/{line.plies.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  const next = Math.min(line.plies.length, studyPlyCount + 1);
                  setStudyPlyCount(next);
                  if (settings.voiceAutoPlay && settings.voiceNarrationEnabled && next > 0) {
                    const plyObj = line.plies[next - 1];
                    if (plyObj) speechNarrator.speakPly(plyObj, next - 1, false);
                  }
                }}
                disabled={studyPlyCount >= line.plies.length}
                className="flex-1 py-2.5 rounded-xl lotus-btn-orange text-xs font-bold disabled:opacity-40 inline-flex items-center justify-center gap-1"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {renderNarrationCard(currentStudyPly, studyPlyCount > 0 ? studyPlyCount - 1 : null)}

            <div className="lotus-card rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--ink-50)]">
                <span>Todas las jugadas ({line.plies.length} semijugadas)</span>
                <button
                  type="button"
                  onClick={() => onLaunchSparring(finalTheoryPos.fen, `${line.shortName} · Fin de teoría`, line.color)}
                  className="text-[#FF6600] hover:underline inline-flex items-center gap-1 normal-case"
                >
                  <Swords className="w-3 h-3" />
                  Jugar posición final
                </button>
              </div>
              <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto">
                {line.plies.map((p, idx) => {
                  const active = idx === studyPlyCount - 1;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        speechNarrator.stop();
                        setStudyPlyCount(idx + 1);
                      }}
                      className={`px-2 py-1 rounded-lg text-xs font-bold num-t transition ${
                        active
                          ? 'bg-[#FF6600] text-white shadow-xs'
                          : 'bg-[var(--inset)] text-[var(--ink-70)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}.` : ''}
                      {toSpanishSan(p.san)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: PRÁCTICA LOTUS (CLEAN FAST DRILL + MISTAKE COMPARE + ERROR REVIEW + RANDOM QUIZ) */}
      {mode === 'drill' && (
        <div className="max-w-[540px] mx-auto space-y-0">
          {/* Chunk selector pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
            {line.chunks.map((c) => {
              const selected = c.id === activeChunk.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectChunk(c)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                    selected
                      ? 'lotus-btn-orange border-transparent'
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
                  }`}
                >
                  {c.isFullLine ? '★ Línea completa' : `Bloque ${c.index + 1}`}
                </button>
              );
            })}
          </div>

          {/* Thin Lotus Orange Progress Bar */}
          <div className="w-full h-1.5 rounded-t-xl bg-[var(--orange-soft)] overflow-hidden">
            <div
              className="h-full bg-[#FF8500] transition-all duration-300"
              style={{ width: `${Math.max(5, pctProgress)}%` }}
            />
          </div>

          {/* Top Eval Strip — Splits into Side-by-Side Comparison on Mistake (Exact Lotus 17.56.49!) */}
          <div className="px-3 py-2 bg-[var(--surface)] border-x border-[var(--border)] flex items-center justify-between text-xs">
            {status === 'wrong' && wrongFeedback ? (
              <>
                <span>
                  Jugada del motor:{' '}
                  <strong className="num-t text-[#2F8D1B]">
                    {formatEval(wrongFeedback.expectedEvalCp)}
                  </strong>
                </span>
                <span>
                  Tu jugada:{' '}
                  <strong className="num-t text-[#E53935]">
                    {wrongFeedback.wrongEvalCp !== null ? formatEval(wrongFeedback.wrongEvalCp) : '...'}
                  </strong>
                </span>
              </>
            ) : (
              <>
                <span className="font-semibold text-[var(--ink-70)]">
                  Evaluación:{' '}
                  <strong className="num-t text-[var(--ink)]">
                    {formatEval(line.plies[Math.min(plyIndex, line.plies.length - 1)].evalCp)}
                  </strong>
                </span>
                <span className="text-[11px] font-black text-[#FF6600]">
                  {drillPhase === 'guided'
                    ? 'Paso 1/3 · Guiado'
                    : drillPhase === 'recall'
                      ? 'Paso 2/3 · Sin flechas'
                      : 'Paso 3/3 · Errores'}
                </span>
              </>
            )}
          </div>

          {/* Warm Wood Chessboard */}
          <div className="bg-[var(--surface)] border-x border-[var(--border)] px-1 pb-1">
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
                  : status === 'phase_done' || status === 'completed'
                    ? lastMove
                      ? { square: lastMove[1], kind: 'good' }
                      : null
                    : null
              }
              onMove={handleDrillMove}
            />
          </div>

          {/* Glued Full-Width Lotus Status Bar (Clean — NEVER auto-disappearing text walls!) */}
          <div
            className={`px-4 py-3 rounded-b-2xl text-center text-xs sm:text-sm font-bold transition-colors shadow-sm ${bannerClass}`}
          >
            {drillPhase === 'error_review' && status === 'prompt' ? (
              <span className="inline-flex items-center gap-1.5 text-[#E53935] font-black">
                <RefreshCw className="w-4 h-4" />
                Error anterior · Encuentra la jugada exacta
              </span>
            ) : status === 'wrong' && wrongFeedback ? (
              <span>
                <strong className="text-[#E53935]">{toSpanishSan(wrongFeedback.wrongSan)}</strong> es un error.{' '}
                <strong className="text-[#2F8D1B]">{toSpanishSan(wrongFeedback.expectedSan)}</strong> es mucho mejor.
              </span>
            ) : (
              bannerMessage
            )}
          </div>

          {/* Optional Manual-Pause Explanation Panel (only when user enabled Pause-to-Read) */}
          {status === 'waiting_continue' && pausedPly && (
            <div className="pt-3 space-y-2.5">
              {renderNarrationCard(pausedPly.ply, pausedPly.idx)}
              <button
                type="button"
                onClick={() => pendingContinueRef.current?.()}
                className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black"
              >
                Continuar
              </button>
            </div>
          )}

          {/* Lotus Progress Squares (hidden during wrong comparison for clean Lotus bottom buttons) */}
          {status !== 'wrong' && status !== 'waiting_continue' && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 py-3">
              {Array.from({ length: totalPlayerStepsInChunk }).map((_, idx) => {
                const done = idx < stepsCompleted;
                const current = idx === stepsCompleted && status === 'prompt';
                return (
                  <span
                    key={idx}
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md transition-all flex items-center justify-center ${
                      done
                        ? 'bg-[#42C946] text-white'
                        : current
                          ? 'bg-[#FF8500]/25 ring-2 ring-[#FF8500]'
                          : 'bg-[var(--banner)]'
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                  </span>
                );
              })}
            </div>
          )}

          {/* Bottom Lotus Action Bar */}
          {status !== 'waiting_continue' && (
            <div className="pt-2">
              {status === 'wrong' && wrongFeedback ? (
                /* EXACT Lotus 3-button error bar (17.56.49 00:35-01:25): 🔍 | [Wrong Move] | [Orange Correct Move] */
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExplanationsOpen(true)}
                    className="lotus-btn-peach w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    title="Ver explicación de esta jugada"
                  >
                    <BookOpen className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setInspectorFen(wrongFeedback.wrongFenAfter)}
                    className="flex-1 h-12 rounded-2xl bg-[var(--inset)] border border-[var(--border-strong)] text-sm font-black text-[var(--ink)] hover:opacity-90"
                    title="Analizar tu jugada con Stockfish 19"
                  >
                    {toSpanishSan(wrongFeedback.wrongSan)} (ver)
                  </button>

                  <button
                    type="button"
                    onClick={handleAcceptCorrectionMove}
                    className="flex-1 h-12 rounded-2xl lotus-btn-orange text-sm font-black"
                  >
                    {toSpanishSan(wrongFeedback.expectedSan)}
                  </button>
                </div>
              ) : status === 'phase_done' ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => initDrillForChunk(activeChunk, drillPhase === 'guided' ? 'guided' : 'recall')}
                    className="lotus-btn-peach w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    title="Repetir esta pasada"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleAdvancePhase}
                    className="flex-1 h-12 rounded-2xl lotus-btn-orange text-sm font-black"
                  >
                    {drillPhase === 'guided'
                      ? 'Continuar · Repetir sin flechas'
                      : drillPhase === 'recall' && failedPliesInRecall.length > 0
                        ? `Repasar ${failedPliesInRecall.length} error${failedPliesInRecall.length > 1 ? 'es' : ''}`
                        : 'Mini-test aleatorio final →'}
                  </button>
                </div>
              ) : status === 'completed' ? (
                <div className="space-y-2">
                  {nextChunk ? (
                    <button
                      type="button"
                      onClick={() => handleSelectChunk(nextChunk)}
                      className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black"
                    >
                      Siguiente: {nextChunk.title} →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchSparring(finalTheoryPos.fen, `${line.shortName} · Desde fin de teoría`, line.color)
                      }
                      className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black inline-flex items-center justify-center gap-2"
                    >
                      <Swords className="w-4 h-4" />
                      Jugar el medio juego vs. Stockfish 19
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setQuizOpen(true)}
                      className="py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold"
                    >
                      Repetir mini-test
                    </button>
                    <button
                      type="button"
                      onClick={onExit}
                      className="py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold"
                    >
                      Mapa ({savedMasterySteps}/10 · {lastCompletedInterval ?? 1}d)
                    </button>
                  </div>
                </div>
              ) : (
                /* Normal Prompt Bottom Bar: Peach Hint + Explanations Shortcut */
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const nextHint: 1 | 2 = hintLevel === 0 ? 1 : 2;
                      setHintLevel(nextHint);
                      if (expectedNow) {
                        setBannerMessage(
                          nextHint === 1
                            ? `Pista: mueve la pieza de ${expectedNow.from}`
                            : `Juega ${toSpanishSan(expectedNow.san)} (flecha verde)`,
                        );
                      }
                    }}
                    className="lotus-btn-peach w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition active:scale-95"
                    title="Mostrar pista"
                  >
                    <Search className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setExplanationsOpen(true)}
                    className="flex-1 h-12 rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-3 flex items-center justify-between text-xs font-bold text-[var(--ink-70)] hover:border-[#FF6600] transition"
                  >
                    <span className="truncate">¿Por qué esta jugada? Ver explicaciones</span>
                    <BookOpen className="w-4 h-4 text-[#FF6600] shrink-0 ml-2" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Full Lotus "Explicaciones" Modal (always waits for manual "Continuar") */}
      {explanationsOpen && (
        <ExplanationsModal
          line={line}
          initialPlyIndex={mode === 'study' ? Math.max(0, studyPlyCount - 1) : Math.max(0, plyIndex - 1)}
          settings={settings}
          onClose={() => setExplanationsOpen(false)}
        />
      )}

      {/* Final 4-Pill Randomized Flashcard Mini-Test */}
      {quizOpen && (
        <RandomQuizModal
          title={`Mini-test · ${line.shortName}`}
          subtitle={activeChunk.title}
          items={quizItems}
          settings={settings}
          newPositionsCount={totalPlayerStepsInChunk}
          masteryStepsAfter={Math.min(10, Math.max(2, initialEff.steps + (initialEff.cappedToday ? 0 : 2)))}
          onFinish={handleQuizFinished}
          onCancel={() => setQuizOpen(false)}
        />
      )}

      {/* Live Stockfish 19 Inspector Modal */}
      {inspectorFen && (
        <StockfishInspectorModal
          initialFen={inspectorFen}
          orientation={line.color}
          depth={settings.analysisDepth}
          title={`Stockfish 19 · ${line.shortName}`}
          onClose={() => setInspectorFen(null)}
        />
      )}
    </div>
  );
}
