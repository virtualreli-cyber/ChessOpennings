import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  Check,
  GitBranch,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  Swords,
  Trash2,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChessBoard, type BoardVisibilityMode } from './ChessBoard';
import { BoardVisibilityBar } from './BoardVisibilityBar';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import { OpeningTreeClassModal } from './OpeningTreeClassModal';
import { buildRandomQuizItems, RandomQuizModal } from './RandomQuizModal';
import {
  formatEval,
  formatMoveNumber,
  getExpectedMoveUci,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import {
  deleteCustomOpeningMove,
  findMatchingCatalogLine,
  getCustomOpeningMove,
  saveCustomOpeningMove,
  type CatalogMoveMatch,
  type SavedCustomOpeningMove,
} from '../engine/openingAlternatives';
import { buildLineTaxonomy } from '../engine/openingTaxonomy';
import { findRepertoireById } from '../data/openings/repertoires';
import {
  buildRepertoireWithCustomLines,
  buildScratchRepertoire,
} from '../engine/customLines';
import {
  computeEffectiveMastery,
  computeNextSm2Progress,
  pickNextUnstudiedLine,
} from '../engine/srsEngine';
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
  UserCustomLine,
} from '../types/chess';

type DrillPhase = 'guided' | 'recall' | 'error_review';

interface WrongFeedback {
  wrongSan: string;
  wrongUci: string;
  wrongFrom: string;
  wrongTo: string;
  wrongFenAfter: string;
  wrongEvalCp: number | null;
  expectedSan: string;
  expectedEvalCp: number;
  isReasonableAlt: boolean;
  matchedCatalogLine: CatalogMoveMatch | null;
  savedAsPersonal: boolean;
}

interface CustomAltAccepted {
  move: SavedCustomOpeningMove;
  expectedSan: string;
  fenAfter: string;
}

interface OpeningTrainerViewProps {
  openingName?: string;
  line: OpeningLine;
  initialChunk: TheoryChunk;
  initialOpenExplanations?: boolean;
  existingProgress?: ChunkProgress;
  progressMap?: Map<string, ChunkProgress>;
  customLines?: UserCustomLine[];
  favoriteLineIds?: string[];
  settings: AppSettings;
  onExit: () => void;
  onProgressUpdated: () => Promise<void>;
  onStreakUpdated: (next: AppSettings) => void;
  onLaunchSparring: (fen: string, title: string, color: 'w' | 'b') => void;
  onSwitchLine?: (line: OpeningLine, openingName: string, chunk: TheoryChunk) => void;
  onToggleFavoriteLine?: (lineId: string) => void;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
  onOpenSettings?: () => void;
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
  progressMap,
  customLines = [],
  favoriteLineIds = [],
  settings,
  onExit,
  onProgressUpdated,
  onStreakUpdated,
  onLaunchSparring,
  onSwitchLine,
  onToggleFavoriteLine,
  onSaveCustomLine,
  onOpenSettings,
}: OpeningTrainerViewProps) {
  const [activeChunk, setActiveChunk] = useState<TheoryChunk>(initialChunk);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Overlays
  const [inspectorFen, setInspectorFen] = useState<string | null>(null);
  const [explanationsOpen, setExplanationsOpen] = useState(initialOpenExplanations);
  const [treeOpenAtRoot, setTreeOpenAtRoot] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [visibilityMode, setVisibilityMode] = useState<BoardVisibilityMode>('full');
  const [peekingBoard, setPeekingBoard] = useState(false);

  // Drill state (always synced to the currently active chunk!)
  const activeChunkProgress =
    progressMap?.get(activeChunk.id) ??
    (activeChunk.id === initialChunk.id ? existingProgress : undefined);
  const activeEff = computeEffectiveMastery(activeChunkProgress);
  const initialEff = computeEffectiveMastery(existingProgress);
  const [drillPhase, setDrillPhase] = useState<DrillPhase>(() =>
    initialEff.steps >= 2 ? 'recall' : 'guided',
  );
  const [plyIndex, setPlyIndex] = useState<number>(0);
  const [fen, setFen] = useState<string>(new Chess().fen());
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [status, setStatus] = useState<
    'prompt' | 'settled_ok' | 'waiting_continue' | 'wrong' | 'custom_alt' | 'phase_done' | 'completed'
  >('prompt');
  const [boardResetKey, setBoardResetKey] = useState<number>(0);
  const [bannerMessage, setBannerMessage] = useState<string>('');
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [stepsCompleted, setStepsCompleted] = useState<number>(0);
  const [sessionMistakes, setSessionMistakes] = useState<number>(0);
  const [failedPliesInRecall, setFailedPliesInRecall] = useState<number[]>([]);
  const [errorReviewQueue, setErrorReviewQueue] = useState<number[]>([]);
  const [wrongFeedback, setWrongFeedback] = useState<WrongFeedback | null>(null);
  const [customAltAccepted, setCustomAltAccepted] = useState<CustomAltAccepted | null>(null);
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
    const safeEndPly = Math.min(activeChunk.endPly, line.plies.length);
    let count = 0;
    for (let i = activeChunk.startPly; i < safeEndPly; i++) {
      if (isPlayerTurnAtPly(i)) count += 1;
    }
    return Math.max(1, count);
  }, [activeChunk, line.color, line.plies.length]);

  const initDrillForChunk = (chunk: TheoryChunk, phase: DrillPhase) => {
    clearTimers();
    speechNarrator.stop();
    pendingContinueRef.current = null;

    const safeEndPly = Math.min(chunk.endPly, line.plies.length);
    let startIdx = Math.min(chunk.startPly, safeEndPly);
    let pos = getPositionAtPly(line.plies, startIdx);
    if (startIdx < safeEndPly && !isPlayerTurnAtPly(startIdx)) {
      startIdx += 1;
      pos = getPositionAtPly(line.plies, startIdx);
    }

    setActiveChunk(chunk);
    setDrillPhase(phase);
    setPlyIndex(startIdx);
    setFen(pos.fen);
    setLastMove(pos.lastMove);
    setWrongFeedback(null);
    setCustomAltAccepted(null);
    setPausedPly(null);
    setBoardResetKey((k) => k + 1);
    setStepsCompleted(0);
    if (phase === 'guided') {
      setSessionMistakes(0);
      setFailedPliesInRecall([]);
    }

    // Defensive guard: never leave the board frozen if a chunk has no remaining player moves
    if (startIdx >= safeEndPly || !line.plies[startIdx]) {
      setHintLevel(0);
      setStatus('phase_done');
      setBannerMessage('¡Bloque listo!');
      return;
    }

    setStatus('prompt');
    setHintLevel(phase === 'guided' ? 2 : 0);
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
    setCustomAltAccepted(null);
    setPausedPly(null);

    const targetPly = queue[0];
    if (targetPly === undefined) {
      if (activeChunk.isFullLine) setQuizOpen(true);
      else void completeChunkProgress(sessionMistakes);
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
    const targetProg =
      progressMap?.get(chunk.id) ??
      (chunk.id === initialChunk.id ? existingProgress : undefined);
    const targetEff = computeEffectiveMastery(targetProg);
    initDrillForChunk(chunk, targetEff.steps >= 2 ? 'recall' : 'guided');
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
          setBannerMessage(
            activeChunk.isFullLine
              ? '¡Errores corregidos! Vamos al test final de la línea.'
              : '¡Errores corregidos! Bloque listo para completar.',
          );
        }, 720);
        timersRef.current.push(t);
      } else {
        const t = window.setTimeout(() => loadErrorReviewPosition(nextQueue), 780);
        timersRef.current.push(t);
      }
      return;
    }

    const safeEndPly = Math.min(activeChunk.endPly, line.plies.length);
    if (afterPlayerPly >= safeEndPly) {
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
    if (!oppPly) {
      soundEngine.playSuccess();
      setStatus('phase_done');
      setBannerMessage('¡Buen trabajo!');
      return;
    }
    if (!isPlayerTurnAtPly(afterPlayerPly)) {
      const t = window.setTimeout(() => {
        const oppChess = new Chess(playerFen);
        const oppMove = oppChess.move(oppPly.san);
        if (!oppMove) {
          setStatus('phase_done');
          setBannerMessage('¡Buen trabajo!');
          return;
        }

        soundEngine.playMoveEvent({
          san: oppMove.san,
          captured: Boolean(oppMove.captured),
          isCheck: oppChess.inCheck(),
        });

        const nextAfterOpp = afterPlayerPly + 1;
        setFen(oppChess.fen());
        setLastMove([oppMove.from, oppMove.to]);
        setPlyIndex(nextAfterOpp);

        if (nextAfterOpp >= safeEndPly || !line.plies[nextAfterOpp]) {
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
    const safeEndPly = Math.min(activeChunk.endPly, line.plies.length);
    const expectedPly = line.plies[plyIndex];
    if (!expectedPly || plyIndex >= safeEndPly) {
      soundEngine.playSuccess();
      setStatus('phase_done');
      setBannerMessage('¡Buen trabajo!');
      return;
    }

    const expected = getExpectedMoveUci(fen, expectedPly.san);
    if (!expected) return;

    const playedUci = `${from}${to}${promotion ?? ''}`;
    if (playedUci !== expected.uci) {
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

      // 1. Check if the user previously saved this exact move as their personal alternative!
      const savedAlt = getCustomOpeningMove(line.id, plyIndex);
      if (savedAlt && savedAlt.uci === playedUci) {
        soundEngine.playMoveEvent({
          san: wrongSan,
          captured: wrongSan.includes('x'),
          isCheck: wrongSan.includes('+'),
        });
        setCustomAltAccepted({
          move: savedAlt,
          expectedSan: expectedPly.san,
          fenAfter: wrongFenAfter,
        });
        setStatus('custom_alt');
        setBannerMessage(
          `✓ Tu jugada guardada (${toSpanishSan(savedAlt.san)}) aceptada en esta línea.`,
        );
        return;
      }

      // 2. Check if this move belongs to ANOTHER existing line in our 180-line catalog!
      const matchedCatalogLine = findMatchingCatalogLine({
        fen,
        playedUci,
        currentLineId: line.id,
        currentRepertoireId: line.repertoireId,
        preferredColor: line.color,
      });

      if (matchedCatalogLine) {
        soundEngine.playMoveEvent({
          san: wrongSan,
          captured: wrongSan.includes('x'),
          isCheck: wrongSan.includes('+'),
        });
      } else {
        soundEngine.playError();
        setSessionMistakes((m) => m + 1);
        if (drillPhase === 'recall') {
          setFailedPliesInRecall((prev) => (prev.includes(plyIndex) ? prev : [...prev, plyIndex]));
        }
      }

      setStatus('wrong');
      setWrongFeedback({
        wrongSan,
        wrongUci: playedUci,
        wrongFrom: from,
        wrongTo: to,
        wrongFenAfter,
        wrongEvalCp: null,
        expectedSan: expectedPly.san,
        expectedEvalCp: expectedPly.evalCp,
        isReasonableAlt: Boolean(matchedCatalogLine),
        matchedCatalogLine,
        savedAsPersonal: false,
      });

      if (!matchedCatalogLine) {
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
      }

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
                isReasonableAlt: Boolean(cur.matchedCatalogLine) || dropCp <= 55,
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

  const handleCancelWrongMove = () => {
    setWrongFeedback(null);
    setCustomAltAccepted(null);
    setStatus('prompt');
    setBoardResetKey((k) => k + 1);
    setBannerMessage('Elige otra jugada en el tablero');
  };

  const handleSavePersonalAlternative = () => {
    if (!wrongFeedback) return;
    saveCustomOpeningMove({
      lineId: line.id,
      plyIndex,
      fen,
      uci: wrongFeedback.wrongUci,
      san: wrongFeedback.wrongSan,
      evalCp: wrongFeedback.wrongEvalCp,
      savedAt: Date.now(),
    });
    setWrongFeedback((cur) => (cur ? { ...cur, savedAsPersonal: true } : null));
  };

  const handleAcceptCorrectionMove = () => {
    setCustomAltAccepted(null);
    const expectedPly = line.plies[plyIndex];
    if (!expectedPly) return;
    const exp = getExpectedMoveUci(fen, expectedPly.san);
    if (!exp) return;
    const promo = exp.uci.length === 5 ? (exp.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined;
    void applyCorrectMove(exp.from, exp.to, promo);
  };

  const completeChunkProgress = async (totalSessionMistakes: number) => {
    const now = Date.now();
    const nextProgress = computeNextSm2Progress({
      previous: activeChunkProgress,
      chunkId: activeChunk.id,
      lineId: line.id,
      repertoireId: line.repertoireId,
      mistakesInSession: totalSessionMistakes,
      nowMs: now,
    });

    await upsertChunkProgress(nextProgress);

    // Completing the full line refreshes all sub-chunks so they never decay and trap the line in "decayed"
    if (activeChunk.isFullLine) {
      const fullSteps = nextProgress.baseMasterySteps ?? Math.round(nextProgress.mastery / 10);
      for (const sub of line.chunks) {
        if (sub.isFullLine) continue;
        const subPrev = progressMap?.get(sub.id);
        const subEff = computeEffectiveMastery(subPrev, now);
        const syncedSteps = Math.max(subEff.steps, fullSteps);
        await upsertChunkProgress({
          chunkId: sub.id,
          lineId: line.id,
          repertoireId: line.repertoireId,
          repetitions: Math.max(subPrev?.repetitions ?? 0, 1),
          easeFactor: Math.max(subPrev?.easeFactor ?? 2.5, nextProgress.easeFactor),
          intervalDays: Math.max(subPrev?.intervalDays ?? 1, nextProgress.intervalDays),
          baseMasterySteps: syncedSteps,
          consecutiveDays: Math.max(subPrev?.consecutiveDays ?? 0, nextProgress.consecutiveDays ?? 0),
          lastMasteryDay: nextProgress.lastMasteryDay,
          mastery: syncedSteps * 10,
          mistakesTotal: subPrev?.mistakesTotal ?? 0,
          lastPracticedAt: now,
          nextReviewAt: Math.max(subPrev?.nextReviewAt ?? 0, nextProgress.nextReviewAt),
        });
      }
    }

    await onProgressUpdated();
    const updatedSettings = await touchDailyStreak(true);
    onStreakUpdated(updatedSettings);

    setSavedMasterySteps(nextProgress.baseMasterySteps ?? Math.round(nextProgress.mastery / 10));
    setLastCompletedInterval(nextProgress.intervalDays);
    setStatus('completed');
    setBannerMessage(
      `${activeChunk.isFullLine ? '¡Línea completada!' : '¡Bloque completado!'} Dominio: ${nextProgress.baseMasterySteps ?? 2}/10 · Repaso en ${nextProgress.intervalDays}d.`,
    );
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
    // Mini-test ONLY at the end of the entire line (not after intermediate blocks!)
    if (activeChunk.isFullLine) {
      setQuizOpen(true);
    } else {
      void completeChunkProgress(sessionMistakes);
    }
  };

  const handleQuizFinished = async (quizStats: {
    totalAttempts: number;
    correctFirstTry: number;
    accuracyPct: number;
    mistakesCount: number;
  }) => {
    setQuizOpen(false);
    await completeChunkProgress(sessionMistakes + quizStats.mistakesCount);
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
  const activeRepertoire = useMemo(() => {
    const base = findRepertoireById(line.repertoireId);
    if (base) return buildRepertoireWithCustomLines(base, customLines);
    if (line.isCustomUserLine) return buildScratchRepertoire(line.color, customLines);
    return undefined;
  }, [line.repertoireId, line.isCustomUserLine, line.color, customLines]);
  const lineTaxonomy = useMemo(() => {
    const siblings = activeRepertoire?.lines ?? [];
    return buildLineTaxonomy(line, siblings);
  }, [line, activeRepertoire]);
  const nextRecommendedLine = useMemo(() => {
    if (!activeRepertoire) return null;
    const map = progressMap ?? new Map<string, ChunkProgress>();
    return pickNextUnstudiedLine(activeRepertoire, map, line.id);
  }, [activeRepertoire, progressMap, line.id]);

  const quizItems = useMemo(
    () =>
      buildRandomQuizItems(
        [{ line, startPly: activeChunk.startPly, endPly: activeChunk.endPly, chunkId: activeChunk.id }],
        5,
      ),
    [line, activeChunk],
  );

  const bannerIsGreen =
    status === 'phase_done' ||
    status === 'completed' ||
    status === 'settled_ok' ||
    status === 'custom_alt';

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
            <h2 className="text-sm sm:text-[15px] font-black leading-tight break-words">
              {openingName}
            </h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug break-words">
              {line.shortName} · <strong className="text-[#FF6600] num-t">★ {lineTaxonomy.definingMoveLabel}</strong> ·{' '}
              {activeChunk.isFullLine ? 'Completa' : `B${activeChunk.index + 1}`}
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
                  {wrongFeedback.wrongEvalCp !== null ? (
                    formatEval(wrongFeedback.wrongEvalCp)
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[var(--ink-50)]">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Analizando…
                    </span>
                  )}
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
        <div className="px-2 pb-1 shrink-0">
          <BoardVisibilityBar
            mode={visibilityMode}
            onChange={setVisibilityMode}
            onPeekChange={setPeekingBoard}
          />
        </div>
        <div className="px-1 sm:px-2 shrink-0 flex justify-center">
          <ChessBoard
            fen={fen}
            orientation={line.color}
            interactive={status === 'prompt'}
            lastMove={lastMove}
            arrows={drillArrows}
            hintSquare={drillHintSquare}
            boardResetKey={boardResetKey}
            visibilityMode={peekingBoard ? 'full' : visibilityMode}
            squareBadge={
              status === 'wrong' && wrongFeedback
                ? {
                    square: wrongFeedback.wrongTo,
                    kind: wrongFeedback.matchedCatalogLine
                      ? 'interesting'
                      : wrongFeedback.isReasonableAlt
                        ? 'inaccuracy'
                        : 'wrong',
                  }
                : status === 'settled_ok' ||
                    status === 'custom_alt' ||
                    status === 'phase_done' ||
                    status === 'completed'
                  ? lastMove
                    ? { square: lastMove[1], kind: 'good' }
                    : null
                  : null
            }
            onMove={handleDrillMove}
            maxWidthClass="max-w-[min(100%,44dvh)]"
          />
        </div>

        {/* Glued Full-Width Lotus Status Bar */}
        <div
          className={`mt-1.5 mx-1 sm:mx-2 px-3 py-2.5 rounded-xl text-center text-[13.5px] sm:text-sm font-bold leading-snug shrink-0 transition-colors ${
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
            wrongFeedback.wrongEvalCp === null && !wrongFeedback.matchedCatalogLine ? (
              <span className="inline-flex items-center gap-1.5 text-[#2563EB] font-black">
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                Analizando tu jugada ({toSpanishSan(wrongFeedback.wrongSan)}) con Stockfish 19…
              </span>
            ) : wrongFeedback.matchedCatalogLine ? (
              <span>
                <strong className="text-[#2563EB]">{toSpanishSan(wrongFeedback.wrongSan)}</strong> pertenece a otra línea existente:{' '}
                <strong>{wrongFeedback.matchedCatalogLine.line.shortName}</strong>.
              </span>
            ) : wrongFeedback.isReasonableAlt ? (
              <span>
                <strong className="text-[#FF6600]">{toSpanishSan(wrongFeedback.wrongSan)}</strong> es jugable, pero esta línea sigue con{' '}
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

        {/* Middle flexible area: Paused Explanation, Cross-Line Jump / Personal Alt Card, OR Lotus Progress Squares */}
        <div className="flex-1 min-h-0 flex flex-col justify-center px-3 overflow-y-auto">
          {status === 'custom_alt' && customAltAccepted ? (
            <div className="rounded-2xl bg-[#38BA3C]/10 border border-[#38BA3C]/35 p-3 space-y-2 my-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-[#2F8D1B] inline-flex items-center gap-1">
                  <BookmarkCheck className="w-4 h-4" />
                  Alternativa personal guardada
                </span>
                <button
                  type="button"
                  onClick={() => {
                    deleteCustomOpeningMove(line.id, plyIndex);
                    handleCancelWrongMove();
                  }}
                  className="text-[10px] font-bold text-[#DC2626] inline-flex items-center gap-0.5 hover:underline"
                >
                  <Trash2 className="w-3 h-3" />
                  Olvidar
                </button>
              </div>
              <p className="text-[13px] text-[var(--ink-70)] leading-relaxed">
                Aceptada sin penalización. Puedes explorar tu posición con Stockfish 19 o seguir la rama principal con{' '}
                <strong>{toSpanishSan(customAltAccepted.expectedSan)}</strong>.
              </p>
            </div>
          ) : status === 'wrong' && wrongFeedback ? (
            <div className="space-y-1.5 my-1">
              {wrongFeedback.matchedCatalogLine && onSwitchLine && (
                <div className="rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/30 p-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10px] font-black uppercase tracking-wider text-[#2563EB] inline-flex items-center gap-1">
                      <GitBranch className="w-3 h-3" />
                      Línea existente detectada
                    </div>
                    <div className="text-[13px] font-black leading-snug break-words">
                      {wrongFeedback.matchedCatalogLine.line.shortName}
                    </div>
                    <div className="text-xs text-[var(--ink-50)] leading-snug break-words">
                      {wrongFeedback.matchedCatalogLine.repertoireName}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const m = wrongFeedback.matchedCatalogLine!;
                      onSwitchLine(m.line, m.repertoireName, m.chunk);
                    }}
                    className="px-3 py-2 rounded-xl bg-[#2563EB] text-white text-[11px] font-black shrink-0 shadow-xs"
                  >
                    Saltar a esa línea →
                  </button>
                </div>
              )}

              {wrongFeedback.isReasonableAlt && (
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-2 flex items-center justify-between gap-2">
                  {wrongFeedback.savedAsPersonal ? (
                    <span className="text-[11px] font-bold text-[#2F8D1B] inline-flex items-center gap-1.5">
                      <BookmarkCheck className="w-4 h-4 shrink-0" />
                      Guardada para futuras sesiones en esta línea.
                    </span>
                  ) : (
                    <>
                      <span className="text-[11px] text-[var(--ink-70)] leading-snug">
                        ¿Prefieres jugar <strong>{toSpanishSan(wrongFeedback.wrongSan)}</strong> aquí?
                      </span>
                      <button
                        type="button"
                        onClick={handleSavePersonalAlternative}
                        className="px-2.5 py-1.5 rounded-lg lotus-btn-peach text-[11px] font-black inline-flex items-center gap-1 shrink-0"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        Guardar para mí
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ) : status === 'waiting_continue' && pausedPly ? (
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
              <p className="text-[14.5px] leading-relaxed text-[var(--ink)] font-medium">
                {pausedPly.ply.narracion}
              </p>
              {pausedPly.ply.realThreat && (
                <p className="text-[13.5px] text-[#C6283B] leading-relaxed font-semibold">
                  Amenaza: {pausedPly.ply.realThreat}
                </p>
              )}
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
        ) : status === 'custom_alt' && customAltAccepted ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCancelWrongMove}
              className="px-3 h-11 rounded-2xl bg-[var(--inset)] text-xs font-black text-[var(--ink-70)] inline-flex items-center gap-1 shrink-0"
              title="Cancelar y elegir otra jugada"
            >
              <Undo2 className="w-4 h-4" />
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => setInspectorFen(customAltAccepted.fenAfter)}
              className="flex-1 h-11 rounded-2xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1"
            >
              <Search className="w-3.5 h-3.5" />
              Analizar {toSpanishSan(customAltAccepted.move.san)}
            </button>
            <button
              type="button"
              onClick={handleAcceptCorrectionMove}
              className="flex-1 h-11 rounded-2xl lotus-btn-orange text-xs font-black"
            >
              Seguir {toSpanishSan(customAltAccepted.expectedSan)}
            </button>
          </div>
        ) : status === 'wrong' && wrongFeedback ? (
          /* Cancel & retry + Explore played move in Unified Lichess Analyzer + Follow official line move */
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCancelWrongMove}
              className="px-3 h-11 rounded-2xl bg-[var(--inset)] text-xs font-black text-[var(--ink-70)] inline-flex items-center justify-center gap-1 shrink-0"
              title="Cancelar y probar otra jugada"
            >
              <Undo2 className="w-4 h-4" />
              Cancelar
            </button>

            <button
              type="button"
              onClick={() => setInspectorFen(wrongFeedback.wrongFenAfter)}
              className="flex-1 h-11 rounded-2xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1"
              title="Analizar tu jugada en el analizador Lichess"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              {toSpanishSan(wrongFeedback.wrongSan)}
            </button>

            <button
              type="button"
              onClick={handleAcceptCorrectionMove}
              className="flex-1 h-11 rounded-2xl lotus-btn-orange text-xs font-black"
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
                  : activeChunk.isFullLine
                    ? 'Test final de la línea'
                    : 'Completar bloque'}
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
            ) : nextRecommendedLine && onSwitchLine ? (
              <button
                type="button"
                onClick={() =>
                  onSwitchLine(
                    nextRecommendedLine,
                    activeRepertoire?.name ?? openingName,
                    nextRecommendedLine.chunks[0],
                  )
                }
                className="w-full h-11 rounded-2xl lotus-btn-orange text-sm font-black"
              >
                Siguiente línea pendiente: {nextRecommendedLine.shortName} →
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

            {activeChunk.isFullLine && activeRepertoire && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTreeOpenAtRoot(true)}
                  className="py-2 rounded-xl bg-[#2563EB]/12 text-[#1D4ED8] dark:text-blue-300 text-xs font-black inline-flex items-center justify-center gap-1"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  Inicio del árbol
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onLaunchSparring(
                      finalTheoryPos.fen,
                      `${line.shortName} · Fin de teoría`,
                      line.color,
                    )
                  }
                  className="py-2 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1"
                >
                  <Swords className="w-3.5 h-3.5" />
                  Jugar vs SF19
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {activeChunk.isFullLine ? (
                <button
                  type="button"
                  onClick={() => setQuizOpen(true)}
                  className="py-2 rounded-xl bg-[var(--inset)] text-xs font-bold"
                >
                  Repetir test final
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => initDrillForChunk(activeChunk, 'recall')}
                  className="py-2 rounded-xl bg-[var(--inset)] text-xs font-bold"
                >
                  Repetir bloque
                </button>
              )}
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

      {/* Unified Opening Tree (default learning view — opened from top-right Book icon or end-of-line) */}
      {(explanationsOpen || treeOpenAtRoot) && activeRepertoire && (
        <OpeningTreeClassModal
          repertoire={activeRepertoire}
          settings={settings}
          progressMap={progressMap}
          initialLineId={treeOpenAtRoot ? undefined : line.id}
          initialPlyIndex={treeOpenAtRoot ? undefined : Math.max(0, plyIndex - 1)}
          favoriteLineIds={favoriteLineIds}
          onToggleFavoriteLine={onToggleFavoriteLine}
          onSaveCustomLine={onSaveCustomLine}
          onClose={() => {
            setExplanationsOpen(false);
            setTreeOpenAtRoot(false);
          }}
          onPracticeLine={(targetLine) => {
            setExplanationsOpen(false);
            setTreeOpenAtRoot(false);
            if (targetLine.id !== line.id && onSwitchLine) {
              onSwitchLine(targetLine, activeRepertoire.name, targetLine.chunks[0]);
            }
          }}
          onOpenSettings={onOpenSettings}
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
            Math.max(2, activeEff.steps + (activeEff.cappedToday ? 0 : 2)),
          )}
          customLines={customLines}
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
