import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Dumbbell,
  Lightbulb,
  Play,
  RotateCcw,
  RefreshCw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { GlossaryChips } from './GlossaryChips';
import { toSpanishSan } from '../engine/chessNotation';
import { buildOpeningMoveVisuals } from '../engine/moveVisuals';
import { explainGuidedPracticeMistake } from '../engine/practiceFeedback';
import { soundEngine } from '../engine/soundEngine';
import { speechNarrator } from '../engine/speechNarrator';
import { useBackHandler } from '../engine/backNavigation';
import type { AppSettings, CoachArrow } from '../types/chess';
import type { FundamentalLesson, FundamentalSection } from '../types/fundamentals';

interface FundamentalLessonModalProps {
  section: FundamentalSection;
  lesson: FundamentalLesson;
  accentColor: string;
  settings: AppSettings;
  nextItemPreview?: {
    title: string;
    sectionNumber: number;
    sectionTitle: string;
    kind: FundamentalLesson['kind'];
  } | null;
  onComplete: () => Promise<void>;
  onAdvanceNext?: () => void;
  onClose: () => void;
}

/**
 * Static Zero-Scroll (100dvh) Interactive Fundamentals Lesson Player:
 * - Theory Mode: Step-by-step interactive board with arrows, highlighted squares,
 *   inner-scrolling explanation text, optional voice narration, and "Continuar" button.
 * - Guided Practice / Challenge Mode: Deterministic chess.js exercises where wrong moves
 *   revert cleanly and explain WHY the specific move fails (hanging piece, bad trade,
 *   missed mate, stalemate, or tailored pedagogical mistake feedback), plus optional hint arrow.
 */
export function FundamentalLessonModal({
  section,
  lesson,
  accentColor,
  settings,
  nextItemPreview = null,
  onComplete,
  onAdvanceNext,
  onClose,
}: FundamentalLessonModalProps) {
  const isTheory = lesson.kind === 'theory';
  const theorySteps = lesson.theorySteps ?? [];
  const exercises = lesson.exercises ?? [];

  // Shared UI state
  const [finished, setFinished] = useState(false);
  const [advancingNext, setAdvancingNext] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useBackHandler(true, () => {
    speechNarrator.stop();
    onClose();
  });

  // Theory stepper state (with animated multi-move demoMoves sub-step!)
  const [theoryIdx, setTheoryIdx] = useState(0);
  const [demoIdx, setDemoIdx] = useState(0);
  const [skeletonFlipped, setSkeletonFlipped] = useState(false);

  // Guided practice state
  const [exIdx, setExIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [fen, setFen] = useState<string>(exercises[0]?.fen ?? new Chess().fen());
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(exercises[0]?.lastMove);
  const [boardResetKey, setBoardResetKey] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [practiceState, setPracticeState] = useState<'ask' | 'wrong' | 'step_ok' | 'ex_done'>('ask');
  const [feedbackTitle, setFeedbackTitle] = useState<string>('');
  const [feedbackText, setFeedbackText] = useState<string>('');
  const [prevStepSummary, setPrevStepSummary] = useState<{
    praise: string;
    oppReplySan?: string;
  } | null>(null);
  const [wrongBadgeSq, setWrongBadgeSq] = useState<string | null>(null);
  const [goodBadgeSq, setGoodBadgeSq] = useState<string | null>(null);
  const [wrongArrow, setWrongArrow] = useState<CoachArrow | null>(null);
  const [mistakesCount, setMistakesCount] = useState(0);

  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      clearTimer();
      speechNarrator.stop();
    };
  }, []);

  // Compute current Theory Board state including animated multi-move demoMoves!
  const currentTheory = theorySteps[theoryIdx];
  const theoryDemoState = useMemo(() => {
    if (!currentTheory) return null;
    const demos = currentTheory.demoMoves ?? [];
    const clampedIdx = Math.max(0, Math.min(demoIdx, demos.length));
    if (clampedIdx === 0) {
      return {
        fen: currentTheory.fen,
        lastMove: currentTheory.lastMove,
        arrows: currentTheory.arrows ?? [],
        highlightSquares: currentTheory.highlightSquares ?? [],
        zoneSquares: currentTheory.zoneSquares ?? [],
        activeDemoMove: null as null | { sanEs: string; caption: string; stepNum: number; total: number },
        totalDemos: demos.length,
        demoIdx: 0,
      };
    }

    const chess = new Chess(currentTheory.fen);
    let prevStepFen = currentTheory.fen;
    let last: [string, string] | undefined = currentTheory.lastMove;
    let lastSanEs = '';
    let lastMover: 'w' | 'b' = 'w';
    for (let i = 0; i < clampedIdx; i++) {
      const dm = demos[i];
      if (!dm || dm.uci.length < 4) break;
      try {
        prevStepFen = chess.fen();
        const mv = chess.move({
          from: dm.uci.slice(0, 2),
          to: dm.uci.slice(2, 4),
          promotion: dm.uci.length === 5 ? (dm.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        if (mv) {
          last = [mv.from, mv.to];
          lastSanEs = toSpanishSan(mv.san);
          lastMover = mv.color;
        }
      } catch {
        break;
      }
    }
    const activeDemo = demos[clampedIdx - 1];
    // Always guarantee rich visual arrows & highlights even if a demoMove omitted manual arrows!
    const autoVisuals =
      last && ((!activeDemo?.arrows || activeDemo.arrows.length === 0) || (!activeDemo?.highlightSquares || activeDemo.highlightSquares.length === 0))
        ? buildOpeningMoveVisuals({
            fenBefore: prevStepFen,
            fenAfter: chess.fen(),
            from: last[0],
            to: last[1],
            moverColor: lastMover,
          })
        : null;

    return {
      fen: chess.fen(),
      lastMove: last,
      arrows:
        activeDemo?.arrows && activeDemo.arrows.length > 0
          ? activeDemo.arrows
          : autoVisuals?.arrows ?? [],
      highlightSquares:
        activeDemo?.highlightSquares && activeDemo.highlightSquares.length > 0
          ? activeDemo.highlightSquares
          : autoVisuals?.highlightSquares ?? [],
      zoneSquares: activeDemo?.zoneSquares ?? currentTheory.zoneSquares ?? [],
      activeDemoMove: activeDemo
        ? {
            sanEs: lastSanEs,
            caption: activeDemo.caption,
            stepNum: clampedIdx,
            total: demos.length,
          }
        : null,
      totalDemos: demos.length,
      demoIdx: clampedIdx,
    };
  }, [currentTheory, demoIdx]);

  // Auto-read theory explanation or animated move caption if voiceAutoPlay is enabled
  useEffect(() => {
    if (isTheory && currentTheory && settings.voiceNarrationEnabled && settings.voiceAutoPlay && !finished) {
      if (theoryDemoState?.activeDemoMove) {
        speechNarrator.speakText(theoryDemoState.activeDemoMove.caption);
      } else {
        speechNarrator.speakText(`${currentTheory.headline}. ${currentTheory.explanation}`);
      }
    }
  }, [
    isTheory,
    currentTheory,
    theoryDemoState?.activeDemoMove?.stepNum,
    settings.voiceNarrationEnabled,
    settings.voiceAutoPlay,
    finished,
  ]);

  const handleTheoryStepForward = () => {
    speechNarrator.stop();
    if (!currentTheory) return;
    const demos = currentTheory.demoMoves ?? [];
    if (demoIdx < demos.length) {
      // Play crisp move sound for the newly animated piece!
      const chess = new Chess(theoryDemoState?.fen ?? currentTheory.fen);
      const nextDm = demos[demoIdx];
      if (nextDm && nextDm.uci.length >= 4) {
        try {
          const mv = chess.move({
            from: nextDm.uci.slice(0, 2),
            to: nextDm.uci.slice(2, 4),
            promotion:
              nextDm.uci.length === 5 ? (nextDm.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
          });
          if (mv) {
            soundEngine.playMoveEvent({
              san: mv.san,
              captured: Boolean(mv.captured),
              isCheck: chess.inCheck(),
            });
          }
        } catch {
          // ignore
        }
      }
      setDemoIdx((d) => d + 1);
      return;
    }

    if (theoryIdx + 1 < theorySteps.length) {
      setTheoryIdx((i) => i + 1);
      setDemoIdx(0);
    } else {
      void handleFinishLesson();
    }
  };

  const handleTheoryStepBack = () => {
    speechNarrator.stop();
    if (demoIdx > 0) {
      setDemoIdx((d) => Math.max(0, d - 1));
      return;
    }
    if (theoryIdx > 0) {
      setTheoryIdx((i) => Math.max(0, i - 1));
      setDemoIdx(0);
    }
  };

  const currentExercise = exercises[exIdx];
  const currentPracticeStep = currentExercise?.steps[stepIdx];

  // Auto-read practice/challenge prompt & feedback when voiceAutoPlay is enabled
  useEffect(() => {
    if (isTheory || !currentExercise || !settings.voiceNarrationEnabled || !settings.voiceAutoPlay || finished) {
      return;
    }
    if (practiceState === 'ask' && stepIdx === 0) {
      speechNarrator.speakText(currentExercise.prompt);
    } else if (practiceState === 'wrong' && feedbackText) {
      speechNarrator.speakText(feedbackText);
    } else if (practiceState === 'ex_done' && feedbackText) {
      speechNarrator.speakText(feedbackText);
    }
  }, [
    isTheory,
    currentExercise,
    exIdx,
    stepIdx,
    practiceState,
    feedbackText,
    settings.voiceNarrationEnabled,
    settings.voiceAutoPlay,
    finished,
  ]);

  const loadExercise = (nextIdx: number) => {
    clearTimer();
    const ex = exercises[nextIdx];
    if (!ex) return;
    setExIdx(nextIdx);
    setStepIdx(0);
    setFen(ex.fen);
    setLastMove(ex.lastMove);
    setBoardResetKey((k) => k + 1);
    setShowHint(false);
    setPracticeState('ask');
    setFeedbackTitle('');
    setFeedbackText('');
    setPrevStepSummary(null);
    setWrongBadgeSq(null);
    setGoodBadgeSq(null);
    setWrongArrow(null);
  };

  const handleFinishLesson = async () => {
    speechNarrator.stop();
    soundEngine.playSuccess();
    await onComplete();
    // NEVER auto-advance without explicit button click! Wait for user to tap Next or Exit.
    if (onAdvanceNext && nextItemPreview) {
      setAdvancingNext(true);
    } else {
      setFinished(true);
    }
  };

  const handlePracticeMove = (
    from: string,
    to: string,
    promotion?: 'q' | 'r' | 'b' | 'n',
  ) => {
    if (!currentExercise || !currentPracticeStep || practiceState === 'step_ok' || practiceState === 'ex_done') {
      return;
    }

    const chess = new Chess(fen);
    let playedMv;
    try {
      playedMv = chess.move({ from, to, promotion });
    } catch {
      return;
    }
    if (!playedMv) return;

    const uci = `${from}${to}${promotion ?? ''}`;
    const isCorrect = currentPracticeStep.acceptedUcis.includes(uci);

    if (!isCorrect) {
      soundEngine.playError();
      setMistakesCount((m) => m + 1);
      const diagnosis = explainGuidedPracticeMistake({
        fenBefore: fen,
        from,
        to,
        promotion,
        step: currentPracticeStep,
      });

      setPracticeState('wrong');
      setFeedbackTitle(`No es ${diagnosis.playedSanEs}`);
      setFeedbackText(diagnosis.reason);
      setWrongBadgeSq(to);
      setGoodBadgeSq(null);
      setWrongArrow({ from, to, brush: 'red' });

      // Revert the piece cleanly back to its original square so user can try again immediately!
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        setBoardResetKey((k) => k + 1);
        setWrongBadgeSq(null);
      }, 280);
      return;
    }

    // CORRECT MOVE! Keep piece settled on its new square!
    soundEngine.playMoveEvent({
      san: playedMv.san,
      captured: Boolean(playedMv.captured),
      isCheck: chess.inCheck(),
    });

    const afterPlayerFen = chess.fen();
    setFen(afterPlayerFen);
    setLastMove([playedMv.from, playedMv.to]);
    setGoodBadgeSq(playedMv.to);
    setWrongBadgeSq(null);
    setWrongArrow(null);
    setShowHint(false);
    setFeedbackTitle('¡Excelente jugada!');
    setFeedbackText(currentPracticeStep.praise);

    const hasNextStep = stepIdx + 1 < currentExercise.steps.length;
    if (hasNextStep && currentPracticeStep.opponentReplyUci) {
      setPracticeState('step_ok');
      const replyUci = currentPracticeStep.opponentReplyUci;
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        let oppMv = null;
        const oppChess = new Chess(afterPlayerFen);
        try {
          oppMv = oppChess.move({
            from: replyUci.slice(0, 2),
            to: replyUci.slice(2, 4),
            promotion:
              replyUci.length === 5
                ? (replyUci[4] as 'q' | 'r' | 'b' | 'n')
                : undefined,
          });
        } catch {
          oppMv = null;
        }
        if (oppMv) {
          soundEngine.playMoveEvent({
            san: oppMv.san,
            captured: Boolean(oppMv.captured),
            isCheck: oppChess.inCheck(),
          });
          setFen(oppChess.fen());
          setLastMove([oppMv.from, oppMv.to]);
          setPrevStepSummary({
            praise: currentPracticeStep.praise,
            oppReplySan: toSpanishSan(oppMv.san),
          });
        } else {
          setPrevStepSummary({ praise: currentPracticeStep.praise });
        }
        setGoodBadgeSq(null);
        setStepIdx((s) => s + 1);
        setPracticeState('ask');
      }, 650);
    } else if (hasNextStep) {
      setPracticeState('step_ok');
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        setPrevStepSummary({ praise: currentPracticeStep.praise });
        setGoodBadgeSq(null);
        setStepIdx((s) => s + 1);
        setPracticeState('ask');
      }, 650);
    } else {
      soundEngine.playSuccess();
      setPracticeState('ex_done');
    }
  };

  // =========================================================================
  // AUTO-ADVANCE TRANSITION BETWEEN LESSON PARTS (Progress already saved!)
  // =========================================================================
  if (advancingNext && nextItemPreview && onAdvanceNext) {
    const nextKindLabel =
      nextItemPreview.kind === 'theory'
        ? 'Teoría interactiva'
        : nextItemPreview.kind === 'challenge'
          ? 'Desafío guiado'
          : 'Práctica guiada';

    return (
      <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col items-center justify-center p-5 overflow-hidden overscroll-none">
        <div className="lotus-card max-w-[420px] w-full rounded-3xl p-6 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#38BA3C] text-white flex items-center justify-center shadow-lg">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#42C946]/15 text-[#2F8D1B] text-[11px] font-black">
              <Sparkles className="w-3.5 h-3.5" />
              Parte completada y guardada
            </div>
            <h2 className="text-base font-black text-[var(--ink-70)]">{lesson.title}</h2>
          </div>

          <div className="rounded-2xl bg-[var(--inset)] p-3.5 text-left space-y-1">
            <div className="text-[10px] font-black uppercase tracking-wider text-[var(--ink-50)]">
              Siguiente paso disponible · {nextKindLabel}
            </div>
            <div className="text-sm font-black leading-snug" style={{ color: accentColor }}>
              {nextItemPreview.title}
            </div>
            <div className="text-[11px] text-[var(--ink-50)]">
              Sección {nextItemPreview.sectionNumber} · {nextItemPreview.sectionTitle}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                clearTimer();
                onClose();
              }}
              className="py-3 rounded-2xl bg-[var(--inset)] text-[var(--ink-70)] text-xs font-black"
            >
              Volver a la ruta
            </button>
            <button
              type="button"
              onClick={() => {
                clearTimer();
                onAdvanceNext();
              }}
              className="py-3 rounded-2xl text-white text-xs font-black shadow-md inline-flex items-center justify-center gap-1"
              style={{ backgroundColor: accentColor }}
            >
              Siguiente lección
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // FINAL COURSE COMPLETION SCREEN
  // =========================================================================
  if (finished) {
    return (
      <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col items-center justify-center p-5 overflow-hidden overscroll-none">
        <div className="lotus-card max-w-[420px] w-full rounded-3xl p-6 text-center space-y-5 shadow-xl">
          <div
            className="w-20 h-20 mx-auto rounded-full text-white flex items-center justify-center shadow-lg"
            style={{ backgroundColor: accentColor }}
          >
            {lesson.kind === 'challenge' ? (
              <Trophy className="w-10 h-10" />
            ) : (
              <CheckCircle2 className="w-10 h-10" />
            )}
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#42C946]/15 text-[#2F8D1B] text-xs font-black">
              <Sparkles className="w-3.5 h-3.5" />
              ¡Lección completada!
            </div>
            <h2 className="text-xl font-black">{lesson.title}</h2>
            <p className="text-xs text-[var(--ink-70)]">
              Sección {section.number} · {section.title}
            </p>
          </div>

          {!isTheory && (
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-[var(--inset)] p-3">
                <div className="text-[10px] font-black uppercase text-[var(--ink-50)]">
                  Ejercicios
                </div>
                <div className="text-lg font-black num-t">{exercises.length}</div>
              </div>
              <div className="rounded-2xl bg-[var(--inset)] p-3">
                <div className="text-[10px] font-black uppercase text-[var(--ink-50)]">
                  Fallos corregidos
                </div>
                <div className="text-lg font-black num-t">{mistakesCount}</div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl text-white text-sm font-black shadow-md"
            style={{ backgroundColor: accentColor }}
          >
            Continuar ruta
          </button>
        </div>
      </div>
    );
  }

  // Progress bar metrics
  const totalSteps = isTheory ? theorySteps.length : exercises.length;
  const currentNumber = isTheory ? theoryIdx + 1 : exIdx + 1;
  const pct = Math.round((currentNumber / Math.max(1, totalSteps)) * 100);

  // Build arrows & highlights for board (ensure hint arrow matches a legal accepted move in current fen)
  const practiceArrows: CoachArrow[] = [];
  if (!isTheory) {
    if (wrongArrow && practiceState === 'wrong') practiceArrows.push(wrongArrow);
    if (showHint && currentPracticeStep) {
      let resolvedHint: CoachArrow | null = null;
      const tryUci = (from: string, to: string, promo?: 'q' | 'r' | 'b' | 'n') => {
        try {
          const probe = new Chess(fen);
          return Boolean(probe.move({ from, to, promotion: promo }));
        } catch {
          return false;
        }
      };
      if (
        currentPracticeStep.hintArrow &&
        tryUci(currentPracticeStep.hintArrow.from, currentPracticeStep.hintArrow.to)
      ) {
        resolvedHint = currentPracticeStep.hintArrow;
      } else {
        const legalAlt = currentPracticeStep.acceptedUcis.find(
          (u) =>
            u.length >= 4 &&
            tryUci(
              u.slice(0, 2),
              u.slice(2, 4),
              u.length === 5 ? (u[4] as 'q' | 'r' | 'b' | 'n') : undefined,
            ),
        );
        if (legalAlt) {
          resolvedHint = {
            from: legalAlt.slice(0, 2),
            to: legalAlt.slice(2, 4),
            brush: 'green',
          };
        }
      }
      if (resolvedHint) practiceArrows.push(resolvedHint);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation"
      role="dialog"
      aria-modal="true"
    >
      {/* Static Top Header */}
      <header className="shrink-0 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[540px] mx-auto px-3 pt-2 pb-2 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-8 h-8 rounded-xl text-white flex items-center justify-center shrink-0"
                style={{ backgroundColor: accentColor }}
              >
                {isTheory ? (
                  <BookOpen className="w-4 h-4" />
                ) : lesson.kind === 'challenge' ? (
                  <Trophy className="w-4 h-4" />
                ) : (
                  <Dumbbell className="w-4 h-4" />
                )}
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)] leading-tight break-words">
                  Sección {section.number} · {section.title}
                </div>
                <h2 className="text-sm sm:text-[15px] font-black leading-snug break-words">
                  {lesson.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {settings.voiceNarrationEnabled &&
                speechNarrator.isSupported() &&
                ((isTheory && currentTheory) || (!isTheory && currentExercise)) && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) {
                        speechNarrator.stop();
                        return;
                      }
                      if (isTheory && currentTheory) {
                        if (theoryDemoState?.activeDemoMove) {
                          speechNarrator.speakText(theoryDemoState.activeDemoMove.caption);
                        } else {
                          speechNarrator.speakText(
                            `${currentTheory.headline}. ${currentTheory.explanation}`,
                          );
                        }
                      } else if (currentExercise) {
                        if ((practiceState === 'wrong' || practiceState === 'ex_done') && feedbackText) {
                          speechNarrator.speakText(feedbackText);
                        } else {
                          speechNarrator.speakText(currentExercise.prompt);
                        }
                      }
                    }}
                    className="w-8 h-8 rounded-full lotus-btn-peach flex items-center justify-center"
                    title={isTheory ? 'Narrar explicación' : 'Narrar ejercicio o feedback'}
                  >
                    {isSpeaking ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                )}

              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  onClose();
                }}
                className="w-8 h-8 rounded-full bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center"
                aria-label="Cerrar lección"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-[var(--inset)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: accentColor }}
              />
            </div>
            <span className="text-[10px] font-black text-[var(--ink-50)] num-t">
              {currentNumber}/{totalSteps}
            </span>
          </div>
        </div>
      </header>

      {/* Main Zero-Scroll Body */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto px-2 py-2 gap-2 overflow-hidden">
        {isTheory && currentTheory && theoryDemoState ? (
          <>
            {/* Interactive Animated Theory Board — pixel-locked vertical position across all slides! */}
            <div className="shrink-0">
              <ChessBoard
                fen={theoryDemoState.fen}
                orientation={
                  currentTheory.isSkeletonSlide && skeletonFlipped
                    ? currentTheory.orientation === 'w'
                      ? 'b'
                      : 'w'
                    : currentTheory.orientation
                }
                interactive={false}
                lastMove={theoryDemoState.lastMove}
                arrows={theoryDemoState.arrows}
                highlightSquares={theoryDemoState.highlightSquares}
                zoneSquares={theoryDemoState.zoneSquares}
                onMove={() => {}}
                maxWidthClass="max-w-[min(100%,43dvh)]"
              />
            </div>

            {/* Inner-Scrollable Didactic Explanation Box (Skeleton controls & legend live INSIDE so board NEVER jumps!) */}
            <div className="flex-1 min-h-0 rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-3.5 overflow-y-auto overscroll-contain touch-pan-y space-y-2 select-text">
              {currentTheory.isSkeletonSlide && (
                <div className="rounded-xl bg-[var(--orange-soft)]/70 border border-[#FF6600]/25 px-2.5 py-1.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#B45309] dark:text-amber-400">
                      Esqueleto ({(skeletonFlipped ? (currentTheory.orientation === 'w' ? 'b' : 'w') : currentTheory.orientation) === 'w' ? '♔ Blancas' : '♚ Negras'})
                    </span>
                    <button
                      type="button"
                      onClick={() => setSkeletonFlipped((v) => !v)}
                      className="px-2.5 py-0.5 rounded-full bg-[#FF6600] text-white text-[11px] font-black inline-flex items-center gap-1 active:scale-95 transition"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Girar tablero
                    </button>
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap text-[10px] font-bold text-[var(--ink-70)]">
                    <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-amber-500" />Peones clave</span>
                    <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#2563EB]" />Ruptura / col.</span>
                    <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#38BA3C]" />Casilla fuerte</span>
                    <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-[#E53935]" />Agujero</span>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-[15px] sm:text-base font-black leading-snug" style={{ color: accentColor }}>
                  {currentTheory.headline}
                </h3>
                {theoryDemoState.totalDemos > 0 && (
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="px-2 py-0.5 rounded-full bg-[var(--inset)] text-[10px] font-black text-[var(--ink-70)] num-t inline-flex items-center gap-1">
                      <Play className="w-2.5 h-2.5 fill-current" />
                      {theoryDemoState.demoIdx === 0
                        ? `Secuencia · ${theoryDemoState.totalDemos} jugadas`
                        : `Jugada ${theoryDemoState.demoIdx}/${theoryDemoState.totalDemos}`}
                    </span>
                    {theoryDemoState.demoIdx > 0 && (
                      <button
                        type="button"
                        onClick={() => setDemoIdx(0)}
                        className="p-1 rounded-full bg-[var(--inset)] text-[var(--ink-50)] hover:text-[var(--ink)]"
                        title="Ver secuencia desde el inicio"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {theoryDemoState.activeDemoMove ? (
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--orange-soft)] text-[#FF6600] text-[13px] font-black num-t">
                    Movimiento {theoryDemoState.activeDemoMove.stepNum}:{' '}
                    {theoryDemoState.activeDemoMove.sanEs}
                  </div>
                  <p className="text-[15px] text-[var(--ink)] font-medium leading-relaxed">
                    {theoryDemoState.activeDemoMove.caption}
                  </p>
                  <GlossaryChips text={theoryDemoState.activeDemoMove.caption} />
                </div>
              ) : (
                <>
                  <p className="text-[15px] text-[var(--ink)] leading-relaxed">
                    {currentTheory.explanation}
                  </p>
                  {currentTheory.tip && (
                    <div className="rounded-xl bg-[var(--orange-soft)] border border-[#FF6600]/25 px-3 py-2.5 text-[14px] leading-relaxed text-[var(--ink)]">
                      <strong className="text-[#FF6600]">Clave:</strong> {currentTheory.tip}
                    </div>
                  )}
                  <GlossaryChips
                    text={`${currentTheory.headline} ${currentTheory.explanation} ${currentTheory.tip ?? ''}`}
                  />
                </>
              )}
            </div>
          </>
        ) : currentExercise && currentPracticeStep ? (
          <>
            {/* Interactive Guided Practice Board */}
            <div className="shrink-0">
              <ChessBoard
                fen={fen}
                orientation={currentExercise.orientation}
                interactive={practiceState === 'ask' || practiceState === 'wrong'}
                lastMove={lastMove}
                arrows={practiceArrows}
                highlightSquares={currentPracticeStep.highlightSquares ?? []}
                boardResetKey={boardResetKey}
                squareBadge={
                  goodBadgeSq
                    ? { square: goodBadgeSq, kind: 'good' }
                    : wrongBadgeSq
                      ? { square: wrongBadgeSq, kind: 'wrong' }
                      : null
                }
                onMove={handlePracticeMove}
                maxWidthClass="max-w-[min(100%,44dvh)]"
              />
            </div>

            {/* Guided Prompt / Specific Error Feedback Box (Inner-scrollable!) */}
            <div
              className={`flex-1 min-h-0 rounded-2xl border p-3.5 overflow-y-auto overscroll-contain touch-pan-y space-y-1.5 select-text transition-colors ${
                practiceState === 'wrong'
                  ? 'bg-[#E53935]/8 border-[#E53935]/40'
                  : practiceState === 'ex_done' || practiceState === 'step_ok'
                    ? 'bg-[#38BA3C]/10 border-[#38BA3C]/40'
                    : 'bg-[var(--surface)] border-[var(--border)]'
              }`}
            >
              {practiceState === 'wrong' ? (
                <>
                  <div className="text-sm font-black text-[#E53935]">{feedbackTitle}</div>
                  <p className="text-[14.5px] text-[var(--ink)] leading-relaxed">{feedbackText}</p>
                  <GlossaryChips text={feedbackText} />
                </>
              ) : practiceState === 'ex_done' || practiceState === 'step_ok' ? (
                <>
                  <div className="text-sm font-black text-[#2F8D1B] inline-flex items-center gap-1">
                    <Check className="w-4 h-4" strokeWidth={3} />
                    {feedbackTitle}
                  </div>
                  <p className="text-[14.5px] text-[var(--ink)] leading-relaxed">{feedbackText}</p>
                  <GlossaryChips text={feedbackText} />
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)]">
                      Tu turno ({currentExercise.orientation === 'w' ? '♔ Blancas' : '♚ Negras'})
                    </div>
                    {currentExercise.steps.length > 1 && (
                      <span className="px-2 py-0.5 rounded-full bg-[var(--inset)] text-[11px] font-black text-[var(--ink-70)] num-t">
                        Jugada {stepIdx + 1} de {currentExercise.steps.length}
                      </span>
                    )}
                  </div>
                  {stepIdx > 0 && prevStepSummary ? (
                    <div className="space-y-1.5">
                      <div className="rounded-xl bg-[#38BA3C]/10 border border-[#38BA3C]/30 px-2.5 py-1.5 text-[13.5px] leading-relaxed text-[var(--ink)]">
                        <strong className="text-[#2F8D1B]">✓ Jugada anterior: </strong>
                        {prevStepSummary.praise}
                      </div>
                      <p className="text-[15px] font-bold text-[var(--ink)] leading-relaxed">
                        {prevStepSummary.oppReplySan
                          ? `El rival responde ${prevStepSummary.oppReplySan}. Ahora completa la idea encontrando la continuación precisa:`
                          : 'Ahora remata el plan con la siguiente jugada precisa:'}
                      </p>
                      <GlossaryChips text={prevStepSummary.praise} />
                    </div>
                  ) : (
                    <>
                      <p className="text-[15px] font-bold text-[var(--ink)] leading-relaxed">
                        {currentExercise.prompt}
                      </p>
                      <GlossaryChips text={currentExercise.prompt} />
                    </>
                  )}
                </>
              )}
            </div>
          </>
        ) : null}
      </div>

      {/* Pinned Bottom Action Bar */}
      <footer className="shrink-0 bg-[var(--surface)] border-t border-[var(--border)] pb-safe">
        <div className="max-w-[540px] mx-auto px-3 py-2.5 flex items-center gap-2">
          {isTheory ? (
            <>
              <button
                type="button"
                disabled={theoryIdx === 0 && demoIdx === 0}
                onClick={handleTheoryStepBack}
                className="w-11 h-11 rounded-2xl bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center disabled:opacity-35 shrink-0"
                aria-label="Paso anterior"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleTheoryStepForward}
                className="flex-1 h-11 rounded-2xl text-white text-sm font-black inline-flex items-center justify-center gap-1.5 shadow-sm"
                style={{ backgroundColor: accentColor }}
              >
                {theoryDemoState && demoIdx < theoryDemoState.totalDemos ? (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    {demoIdx === 0
                      ? `Ver secuencia (1/${theoryDemoState.totalDemos})`
                      : `Siguiente jugada (${demoIdx + 1}/${theoryDemoState.totalDemos})`}
                  </>
                ) : theoryIdx + 1 < theorySteps.length ? (
                  <>
                    Continuar
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Completar teoría
                    <Check className="w-4 h-4" strokeWidth={3} />
                  </>
                )}
              </button>
            </>
          ) : practiceState === 'ex_done' ? (
            <button
              type="button"
              onClick={() => {
                if (exIdx + 1 < exercises.length) {
                  loadExercise(exIdx + 1);
                } else {
                  void handleFinishLesson();
                }
              }}
              className="w-full h-11 rounded-2xl bg-[#38BA3C] text-white text-sm font-black inline-flex items-center justify-center gap-1.5 shadow-sm"
            >
              {exIdx + 1 < exercises.length ? (
                <>
                  Siguiente ejercicio
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  Finalizar práctica
                  <Check className="w-4 h-4" strokeWidth={3} />
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="w-full h-11 rounded-2xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1.5"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Pista mostrada en el tablero' : 'Ver pista en el tablero'}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
