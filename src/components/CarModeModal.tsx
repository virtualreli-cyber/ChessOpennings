import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Car,
  Check,
  Flame,
  Mic,
  MicOff,
  Pause,
  Play,
  Radio,
  RotateCcw,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import { useBackHandler } from '../engine/backNavigation';
import { soundEngine } from '../engine/soundEngine';
import { speechNarrator } from '../engine/speechNarrator';
import {
  generateVisTopicQuestion,
  getVisMixTopicMeta,
  type VisDrillChoice,
  type VisDrillId,
  type VisDrillQuestion,
  type VisMixTopicId,
} from '../engine/visualizationDrills';
import {
  CAR_MODE_DEFAULT_MIX_TOPICS,
  CAR_MODE_TOPICS,
  extractTranscriptAlternatives,
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  resolveMeaningfulVoiceInput,
  type BrowserSpeechRecognition,
} from '../engine/voiceAnswerParser';
import type { CompactPuzzlePack } from '../data/lichessPuzzles';

type CarModeOperation = 'radio' | 'voice';
type CarStage = 'ready' | 'speaking_q' | 'thinking' | 'listening' | 'speaking_a' | 'paused';
/** 0 = unlimited wait until a meaningful command or answer is recognized */
export type VoiceWaitOption = 10 | 20 | 30 | 0;

interface CarModeModalProps {
  puzzlePack: CompactPuzzlePack | null;
  initialTopics?: VisMixTopicId[];
  onSaveDrillSession?: (payload: {
    drillId: VisDrillId;
    score: number;
    bestStreak: number;
    mistakes: number;
    isTimedOrChallenge: boolean;
  }) => Promise<void>;
  onClose: () => void;
}

const PAUSE_OPTIONS: Array<{ value: number; label: string }> = [
  { value: 2, label: '2s' },
  { value: 3, label: '3s' },
  { value: 4, label: '4s' },
  { value: 6, label: '6s' },
  { value: 0, label: 'Ilimitado' },
];
const VOICE_WAIT_OPTIONS: Array<{ value: VoiceWaitOption; label: string }> = [
  { value: 10, label: '10s' },
  { value: 20, label: '20s' },
  { value: 30, label: '30s' },
  { value: 0, label: 'Ilimitado' },
];

function radioChoiceClasses(
  tone: VisDrillChoice['tone'],
  state: 'idle' | 'correct' | 'wrong' | 'dim',
): string {
  if (state === 'correct') return 'bg-[#16A34A] text-white border-[#15803D] shadow-md';
  if (state === 'wrong') return 'bg-[#DC2626] text-white border-[#B91C1C] shadow-md';
  if (state === 'dim') {
    return 'bg-[var(--inset)] text-[var(--ink-50)] border-[var(--border)] opacity-55';
  }
  switch (tone) {
    case 'light':
      return 'bg-[#FAF6EE] text-[#1E293B] border-[#D6CBB8] shadow-sm active:scale-[0.98]';
    case 'dark':
      return 'bg-[#1E293B] text-white border-[#0F172A] shadow-sm active:scale-[0.98]';
    case 'yes':
      return 'bg-[#16A34A] text-white border-[#15803D] shadow-sm active:scale-[0.98]';
    case 'no':
      return 'bg-[#DC2626] text-white border-[#B91C1C] shadow-sm active:scale-[0.98]';
    default:
      return 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] shadow-sm active:scale-[0.98]';
  }
}

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

/**
 * Hands-free Car Mode:
 * - Always opens in a calm setup screen (`ready`) and ONLY begins when the user taps "EMPEZAR".
 * - Multi-select custom mix of granular topics (e.g. Color + Diagonales del alfil + Saltos del caballo).
 * - Radio Mode (100% offline): speaks question → configurable pause → speaks answer (+ optional explanation).
 * - Voice Mode (optional): configurable wait time including "Ilimitado", seamlessly restarting
 *   SpeechRecognition and ignoring noise until a valid answer or command is detected.
 */
export function CarModeModal({
  puzzlePack,
  initialTopics,
  onSaveDrillSession,
  onClose,
}: CarModeModalProps) {
  const micSupported = isSpeechRecognitionSupported();
  const [operation, setOperation] = useState<CarModeOperation>('radio');
  const [selectedTopics, setSelectedTopics] = useState<VisMixTopicId[]>(() => {
    const valid = (initialTopics ?? []).filter((t) => CAR_MODE_TOPICS.includes(t));
    return valid.length > 0 ? valid : [...CAR_MODE_DEFAULT_MIX_TOPICS];
  });
  const [pauseSeconds, setPauseSeconds] = useState<number>(3);
  const [voiceWaitSeconds, setVoiceWaitSeconds] = useState<VoiceWaitOption>(0);
  const [briefExplanation, setBriefExplanation] = useState<boolean>(false);
  const [started, setStarted] = useState<boolean>(false);
  const [running, setRunning] = useState<boolean>(false);

  const [stage, setStage] = useState<CarStage>('ready');
  const [activeTopicId, setActiveTopicId] = useState<VisMixTopicId>(selectedTopics[0]);
  const [question, setQuestion] = useState<VisDrillQuestion>(() =>
    generateVisTopicQuestion(selectedTopics[0], { puzzlePack }),
  );
  const [revealed, setRevealed] = useState<boolean>(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [lastAnswerOk, setLastAnswerOk] = useState<boolean | null>(null);
  const [thinkPct, setThinkPct] = useState<number>(0);
  const [listenRemaining, setListenRemaining] = useState<number | null>(null);
  const [heardText, setHeardText] = useState<string>('');
  const [heardWasNoise, setHeardWasNoise] = useState<boolean>(false);
  const [micError, setMicError] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [mistakes, setMistakes] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  const runIdRef = useRef<number>(0);
  const activeRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);
  const lastKeyRef = useRef<string>('');
  const lastTopicRef = useRef<VisMixTopicId | null>(null);
  const savedRef = useRef<boolean>(false);

  const toggleTopic = (topicId: VisMixTopicId) => {
    setSelectedTopics((prev) => {
      if (prev.includes(topicId)) {
        if (prev.length === 1) return prev; // Keep at least 1 topic selected
        return prev.filter((t) => t !== topicId);
      }
      return [...prev, topicId];
    });
  };

  const pickNextTopic = useCallback((): VisMixTopicId => {
    if (selectedTopics.length === 1) return selectedTopics[0];
    const pool = selectedTopics.filter((t) => t !== lastTopicRef.current);
    const active = pool.length > 0 ? pool : selectedTopics;
    return active[Math.floor(Math.random() * active.length)];
  }, [selectedTopics]);

  const stopEverything = useCallback(() => {
    runIdRef.current += 1;
    speechNarrator.stop();
    if (activeRecRef.current) {
      try {
        activeRecRef.current.abort();
      } catch {
        // ignore
      }
      activeRecRef.current = null;
    }
  }, []);

  const persistIfPossible = useCallback(async () => {
    if (savedRef.current) return;
    if (!onSaveDrillSession || selectedTopics.length !== 1) return;
    if (score + mistakes === 0) return;
    savedRef.current = true;
    const onlyMeta = getVisMixTopicMeta(selectedTopics[0]);
    await onSaveDrillSession({
      drillId: onlyMeta.drillId,
      score,
      bestStreak,
      mistakes,
      isTimedOrChallenge: false,
    });
  }, [bestStreak, mistakes, onSaveDrillSession, score, selectedTopics]);

  const handleClose = useCallback(async () => {
    stopEverything();
    await persistIfPossible();
    onClose();
  }, [onClose, persistIfPossible, stopEverything]);

  useBackHandler(true, () => {
    void handleClose();
  });

  // Screen Wake Lock API so phone stays awake while session is active
  useEffect(() => {
    if (!started) return;
    let active = true;
    const acquireWakeLock = async () => {
      try {
        const nav = navigator as unknown as {
          wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
        };
        if (!nav.wakeLock || !active || document.hidden) return;
        wakeLockRef.current = await nav.wakeLock.request('screen');
      } catch {
        // Silently ignore if unsupported or denied
      }
    };
    void acquireWakeLock();
    const onVis = () => {
      if (!document.hidden) void acquireWakeLock();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVis);
      if (wakeLockRef.current) {
        void wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [started]);

  const sleepWithAbort = (
    ms: number,
    myRunId: number,
    onTick?: (pct: number) => void,
  ): Promise<boolean> =>
    new Promise((resolve) => {
      const start = Date.now();
      const step = () => {
        if (runIdRef.current !== myRunId) {
          resolve(false);
          return;
        }
        const elapsed = Date.now() - start;
        const pct = Math.min(100, (elapsed / Math.max(1, ms)) * 100);
        onTick?.(pct);
        if (elapsed >= ms) {
          resolve(true);
          return;
        }
        window.setTimeout(step, 80);
      };
      step();
    });

  /**
   * Keeps ONE continuous SpeechRecognition session open (no 10s stop/restart beeps!)
   * and evaluates each new finalized result in place. Ignores ambient noise and
   * unrelated words without closing the mic until:
   * - A meaningful command or valid answer for `currentQ` is recognized
   * - The finite wait timeout expires (never scheduled when `voiceWaitSeconds === 0`)
   * - The loop is aborted (`runIdRef` changes) or a fatal mic permission error occurs.
   *
   * If the browser/OS forcibly ends the continuous session after extended silence,
   * it restarts once automatically with adaptive backoff to avoid rapid beep loops.
   */
  const runContinuousMicSession = (
    myRunId: number,
    currentQ: VisDrillQuestion,
    remainingMs: number | null,
  ): Promise<
    | { kind: 'command'; command: 'pause' | 'repeat' | 'skip'; transcript: string }
    | { kind: 'answer'; choiceId: string; transcript: string }
    | { kind: 'timeout' }
    | { kind: 'ended'; durationMs: number; sawNoSpeech: boolean }
    | { kind: 'aborted' }
    | { kind: 'fatal'; error: string }
  > =>
    new Promise((resolve) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        resolve({
          kind: 'fatal',
          error: 'Tu navegador no soporta reconocimiento de voz.',
        });
        return;
      }

      const startedAt = Date.now();
      let settled = false;
      let sawNoSpeech = false;
      let processedCount = 0;
      let timeoutTimer: number | null = null;

      const finish = (
        outcome:
          | { kind: 'command'; command: 'pause' | 'repeat' | 'skip'; transcript: string }
          | { kind: 'answer'; choiceId: string; transcript: string }
          | { kind: 'timeout' }
          | { kind: 'ended'; durationMs: number; sawNoSpeech: boolean }
          | { kind: 'aborted' }
          | { kind: 'fatal'; error: string },
        stopMic: boolean,
      ) => {
        if (settled) return;
        settled = true;
        if (timeoutTimer !== null) {
          window.clearTimeout(timeoutTimer);
          timeoutTimer = null;
        }
        const cur = activeRecRef.current;
        if (cur === rec) activeRecRef.current = null;
        if (stopMic) {
          try {
            rec.stop();
          } catch {
            try {
              rec.abort();
            } catch {
              // ignore
            }
          }
        }
        resolve(outcome);
      };

      const rec = new Ctor();
      rec.lang = 'es-ES';
      rec.continuous = true;
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      activeRecRef.current = rec;

      // Only set a timeout when user chose a finite wait (10s / 20s / 30s).
      // In "Ilimitado" (remainingMs === null) the mic stays open continuously!
      if (remainingMs !== null) {
        timeoutTimer = window.setTimeout(() => {
          finish({ kind: 'timeout' }, true);
        }, Math.max(500, remainingMs));
      }

      rec.onresult = (ev) => {
        if (settled || runIdRef.current !== myRunId) return;
        const fromIdx = Math.max(ev.resultIndex ?? 0, processedCount);
        const alts = extractTranscriptAlternatives(ev, fromIdx);
        if (ev.results && ev.results.length > processedCount) {
          processedCount = ev.results.length;
        }
        if (alts.length === 0) return;

        const resolved = resolveMeaningfulVoiceInput(alts, currentQ);
        if (resolved.kind === 'command' || resolved.kind === 'answer') {
          setHeardText(resolved.transcript);
          setHeardWasNoise(false);
          finish(resolved, true);
          return;
        }
        // Ignore ambient noise / unrelated words WITHOUT closing the microphone
        setHeardText(resolved.transcript);
        setHeardWasNoise(true);
      };

      rec.onerror = (ev) => {
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          finish(
            {
              kind: 'fatal',
              error: 'Permiso de micrófono denegado.',
            },
            false,
          );
          return;
        }
        if (ev.error === 'audio-capture') {
          finish(
            {
              kind: 'fatal',
              error: 'No se detectó ningún micrófono disponible.',
            },
            false,
          );
          return;
        }
        if (ev.error === 'no-speech') {
          // Do NOT stop a continuous session on no-speech; wait for onend if the engine ends it.
          sawNoSpeech = true;
          return;
        }
        if (ev.error === 'aborted' && runIdRef.current !== myRunId) {
          finish({ kind: 'aborted' }, false);
        }
      };

      rec.onend = () => {
        if (runIdRef.current !== myRunId) {
          finish({ kind: 'aborted' }, false);
          return;
        }
        finish({ kind: 'ended', durationMs: Date.now() - startedAt, sawNoSpeech }, false);
      };

      try {
        if (runIdRef.current !== myRunId) {
          finish({ kind: 'aborted' }, false);
          return;
        }
        rec.start();
      } catch {
        finish({ kind: 'ended', durationMs: Date.now() - startedAt, sawNoSpeech: false }, false);
      }
    });

  const listenForMeaningfulSpeech = async (
    myRunId: number,
    currentQ: VisDrillQuestion,
  ): Promise<
    | { kind: 'command'; command: 'pause' | 'repeat' | 'skip'; transcript: string }
    | { kind: 'answer'; choiceId: string; transcript: string }
    | { kind: 'timeout' }
    | { kind: 'aborted' }
    | { kind: 'fatal'; error: string }
  > => {
    const unlimited = voiceWaitSeconds === 0;
    const deadline = unlimited ? Number.POSITIVE_INFINITY : Date.now() + voiceWaitSeconds * 1000;
    let countdownTimer: number | null = null;
    let consecutiveQuickEnds = 0;

    if (!unlimited) {
      setListenRemaining(voiceWaitSeconds);
      countdownTimer = window.setInterval(() => {
        const rem = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        setListenRemaining(rem);
      }, 250);
    } else {
      setListenRemaining(null);
    }

    try {
      while (runIdRef.current === myRunId) {
        const remainingMs = unlimited ? null : deadline - Date.now();
        if (remainingMs !== null && remainingMs <= 0) {
          return { kind: 'timeout' };
        }
        const outcome = await runContinuousMicSession(myRunId, currentQ, remainingMs);
        if (runIdRef.current !== myRunId || outcome.kind === 'aborted') {
          return { kind: 'aborted' };
        }
        if (outcome.kind !== 'ended') {
          return outcome;
        }
        // Only reached if the browser/OS forcibly closed the continuous session.
        // Back off when it closes quickly so Android/Chrome never rapid-chimes.
        if (outcome.durationMs < 2000) {
          consecutiveQuickEnds += 1;
        } else {
          consecutiveQuickEnds = 0;
        }
        const retryDelayMs = Math.min(2500, 350 + consecutiveQuickEnds * 600);
        const ok = await sleepWithAbort(retryDelayMs, myRunId);
        if (!ok) return { kind: 'aborted' };
      }
      return { kind: 'aborted' };
    } finally {
      if (countdownTimer !== null) {
        window.clearInterval(countdownTimer);
      }
      setListenRemaining(null);
    }
  };

  const startLoopFrom = useCallback(
    async (reuseQuestion?: VisDrillQuestion, reuseTopicId?: VisMixTopicId) => {
      stopEverything();
      const myRunId = runIdRef.current;

      let currentQ = reuseQuestion;
      let currentTopic = reuseTopicId;

      while (runIdRef.current === myRunId) {
        if (!currentQ) {
          currentTopic = pickNextTopic();
          lastTopicRef.current = currentTopic;
          currentQ = generateVisTopicQuestion(currentTopic, {
            excludeKey: lastKeyRef.current,
            sequencePlies: 4,
            puzzlePack,
          });
        }
        lastKeyRef.current = currentQ.key;
        if (currentTopic) setActiveTopicId(currentTopic);
        setQuestion(currentQ);
        setRevealed(false);
        setSelectedChoiceId(null);
        setLastAnswerOk(null);
        setThinkPct(0);
        setHeardText('');
        setHeardWasNoise(false);
        setStage('speaking_q');

        const spoke = await speechNarrator.speakTextAsync(currentQ.spokenPrompt, {
          forceSpeak: true,
        });
        if (runIdRef.current !== myRunId) return;
        if (!spoke) {
          const ok = await sleepWithAbort(1200, myRunId);
          if (!ok) return;
        }

        if (operation === 'voice' && micSupported) {
          // Small settle pause after TTS stops so mobile audio focus switches cleanly once
          const settledAudio = await sleepWithAbort(180, myRunId);
          if (!settledAudio) return;
          setStage('listening');
          const outcome = await listenForMeaningfulSpeech(myRunId, currentQ);
          if (runIdRef.current !== myRunId || outcome.kind === 'aborted') return;

          if (outcome.kind === 'fatal') {
            setMicError(outcome.error);
            setOperation('radio');
            setRunning(false);
            setStage('paused');
            return;
          }
          if (outcome.kind === 'command') {
            if (outcome.command === 'pause') {
              setRunning(false);
              setStage('paused');
              return;
            }
            if (outcome.command === 'repeat') {
              continue;
            }
            if (outcome.command === 'skip') {
              currentQ = undefined;
              continue;
            }
          }
          if (outcome.kind === 'answer') {
            const isOk = outcome.choiceId === currentQ.correctChoiceId;
            setRevealed(true);
            setStage('speaking_a');
            if (isOk) {
              soundEngine.playSuccess();
              setScore((s) => s + 1);
              setStreak((st) => {
                const next = st + 1;
                setBestStreak((b) => Math.max(b, next));
                return next;
              });
              const text = briefExplanation
                ? `¡Correcto! ${currentQ.spokenAnswer}.`
                : '¡Correcto!';
              await speechNarrator.speakTextAsync(text, { forceSpeak: true });
            } else {
              soundEngine.playError();
              setMistakes((m) => m + 1);
              setStreak(0);
              const text = briefExplanation
                ? `No, era ${currentQ.spokenAnswer}. ${currentQ.explanation}`
                : `No, era ${currentQ.spokenAnswer}.`;
              await speechNarrator.speakTextAsync(text, { forceSpeak: true });
            }
            if (runIdRef.current !== myRunId) return;
            const waited = await sleepWithAbort(1000, myRunId);
            if (!waited) return;
            currentQ = undefined;
            continue;
          }
          // Otherwise timeout → fall through to reveal the answer gently
        } else {
          // Radio Mode (100% offline; supports tapping buttons and unlimited wait)
          setStage('thinking');
          if (pauseSeconds === 0) {
            // Wait indefinitely until user taps an answer button, "Ver respuesta", "Siguiente", etc.
            return;
          }
          const completed = await sleepWithAbort(pauseSeconds * 1000, myRunId, setThinkPct);
          if (!completed) return;
        }

        // Reveal & speak answer automatically (Radio mode or finite Voice timeout)
        setRevealed(true);
        setThinkPct(100);
        setStage('speaking_a');
        const answerText = briefExplanation
          ? `${currentQ.spokenAnswer}. ${currentQ.explanation}`
          : currentQ.spokenAnswer;
        await speechNarrator.speakTextAsync(answerText, { forceSpeak: true });
        if (runIdRef.current !== myRunId) return;

        const gapOk = await sleepWithAbort(1200, myRunId);
        if (!gapOk) return;
        currentQ = undefined;
      }
    },
    [
      briefExplanation,
      micSupported,
      operation,
      pauseSeconds,
      pickNextTopic,
      puzzlePack,
      stopEverything,
      voiceWaitSeconds,
    ],
  );

  // Only drive the loop once the user has explicitly pressed "EMPEZAR"
  useEffect(() => {
    if (!started) {
      stopEverything();
      setStage('ready');
      return;
    }
    if (!running) {
      stopEverything();
      setStage('paused');
      return;
    }
    void startLoopFrom();
    return () => {
      stopEverything();
    };
  }, [started, running]);

  const handleStart = () => {
    setMicError('');
    setStarted(true);
    setRunning(true);
  };

  const handleToggleRun = () => {
    if (running) {
      stopEverything();
      setRunning(false);
      setStage('paused');
    } else {
      setRunning(true);
    }
  };

  const handleOpenConfig = () => {
    stopEverything();
    setRunning(false);
    setStarted(false);
    setStage('ready');
  };

  const handleRepeat = () => {
    if (!started) {
      setStarted(true);
      setRunning(true);
      return;
    }
    if (!running) setRunning(true);
    void startLoopFrom(question, activeTopicId);
  };

  const handleSkip = () => {
    if (!started) {
      setStarted(true);
      setRunning(true);
      return;
    }
    if (!running) setRunning(true);
    void startLoopFrom(undefined);
  };

  const handleRadioChoice = async (choiceId: string) => {
    if (operation !== 'radio' || revealed) return;
    stopEverything();
    const myRunId = runIdRef.current;
    const isOk = choiceId === question.correctChoiceId;
    setSelectedChoiceId(choiceId);
    setLastAnswerOk(isOk);
    setRevealed(true);
    setThinkPct(100);
    setStage('speaking_a');

    if (isOk) {
      soundEngine.playSuccess();
      setScore((s) => s + 1);
      setStreak((st) => {
        const next = st + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
      const text = briefExplanation
        ? `¡Correcto! ${question.spokenAnswer}.`
        : '¡Correcto!';
      await speechNarrator.speakTextAsync(text, { forceSpeak: true });
    } else {
      soundEngine.playError();
      setMistakes((m) => m + 1);
      setStreak(0);
      const text = briefExplanation
        ? `No, era ${question.spokenAnswer}. ${question.explanation}`
        : `No, era ${question.spokenAnswer}.`;
      await speechNarrator.speakTextAsync(text, { forceSpeak: true });
    }

    if (runIdRef.current !== myRunId) return;
    const waited = await sleepWithAbort(pauseSeconds === 0 ? 750 : 1000, myRunId);
    if (!waited || !running) return;
    void startLoopFrom(undefined);
  };

  const handleRevealRadioAnswer = async () => {
    if (operation !== 'radio' || revealed) return;
    stopEverything();
    const myRunId = runIdRef.current;
    setRevealed(true);
    setThinkPct(100);
    setStage('speaking_a');
    const answerText = briefExplanation
      ? `${question.spokenAnswer}. ${question.explanation}`
      : question.spokenAnswer;
    await speechNarrator.speakTextAsync(answerText, { forceSpeak: true });
    if (runIdRef.current !== myRunId) return;
    if (pauseSeconds !== 0 && running) {
      const gapOk = await sleepWithAbort(1100, myRunId);
      if (gapOk) void startLoopFrom(undefined);
    }
  };

  const activeTopicMeta = getVisMixTopicMeta(activeTopicId);
  const stageBadge =
    stage === 'speaking_q'
      ? 'Leyendo pregunta…'
      : stage === 'thinking'
        ? pauseSeconds === 0
          ? 'Tiempo ilimitado'
          : `Piensa… (${pauseSeconds}s)`
        : stage === 'listening'
          ? listenRemaining === null
            ? 'Escuchando · ilimitado'
            : `Escuchando… (${listenRemaining}s)`
          : stage === 'speaking_a'
            ? 'Respuesta'
            : stage === 'paused'
              ? 'En pausa'
              : 'Listo';

  return (
    <div
      className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] text-[var(--ink)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation"
      role="dialog"
      aria-modal="true"
    >
      {/* Adaptive Car Mode Header */}
      <header className="shrink-0 px-4 py-3 bg-[var(--surface)] border-b border-[var(--border)] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF8500] to-[#FF4E00] flex items-center justify-center shrink-0">
            <Car className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-black leading-tight">Modo Coche · Manos Libres</div>
            <div className="text-[11px] text-[var(--ink-70)] truncate">
              {selectedTopics.length === 1
                ? getVisMixTopicMeta(selectedTopics[0]).label
                : `${selectedTopics.length} tipos seleccionados`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {started && (
            <button
              type="button"
              onClick={handleOpenConfig}
              className="h-9 px-2.5 rounded-full bg-[var(--inset)] hover:brightness-95 text-[var(--ink-70)] text-[11px] font-black inline-flex items-center gap-1"
              title="Cambiar ejercicios o tiempo de voz"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Ajustar
            </button>
          )}
          <button
            type="button"
            onClick={() => void handleClose()}
            className="w-9 h-9 rounded-full bg-[var(--inset)] hover:brightness-95 text-[var(--ink-70)] flex items-center justify-center shrink-0"
            aria-label="Salir del Modo Coche"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {!started ? (
        /* SETUP / READY SCREEN — nothing starts until user taps EMPEZAR */
        <div className="flex-1 min-h-0 max-w-[560px] w-full mx-auto px-4 pt-3 pb-6 flex flex-col gap-3.5 overflow-y-auto">
          {/* Mode Switcher: Radio (100% offline) vs Voice Mic */}
          <div className="shrink-0 grid grid-cols-2 gap-2 rounded-2xl bg-[var(--inset)] p-1">
            <button
              type="button"
              onClick={() => {
                setMicError('');
                setOperation('radio');
              }}
              className={`h-12 rounded-xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 transition ${
                operation === 'radio'
                  ? 'bg-[#FF6600] text-white shadow'
                  : 'text-[var(--ink-70)] hover:text-[var(--ink)]'
              }`}
            >
              <Radio className="w-4 h-4" />
              Radio (Offline)
            </button>
            <button
              type="button"
              disabled={!micSupported}
              onClick={() => {
                setMicError('');
                setOperation('voice');
              }}
              className={`h-12 rounded-xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 transition disabled:opacity-40 ${
                operation === 'voice'
                  ? 'bg-[#16A34A] text-white shadow'
                  : 'text-[var(--ink-70)] hover:text-[var(--ink)]'
              }`}
            >
              {micSupported ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              Voz (Micrófono)
            </button>
          </div>

          {!micSupported && (
            <div className="shrink-0 rounded-xl bg-amber-500/15 border border-amber-500/30 px-3 py-2 text-[11.5px] font-semibold text-amber-800 dark:text-amber-200">
              Micrófono no disponible en este navegador.
            </div>
          )}

          {micError && (
            <div className="shrink-0 rounded-xl bg-rose-500/15 border border-rose-500/30 px-3 py-2 text-[11.5px] font-semibold text-rose-700 dark:text-rose-200">
              {micError}
            </div>
          )}

          {/* Multi-select topic picker */}
          <div className="lotus-card rounded-2xl border border-[var(--border)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                Tipos de ejercicio ({selectedTopics.length})
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedTopics([...CAR_MODE_DEFAULT_MIX_TOPICS])}
                  className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[10.5px] font-black text-[var(--ink-70)]"
                >
                  Básicos
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTopics([...CAR_MODE_TOPICS])}
                  className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[10.5px] font-black text-[var(--ink-70)]"
                >
                  Todos
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CAR_MODE_TOPICS.map((topicId) => {
                const m = getVisMixTopicMeta(topicId);
                const active = selectedTopics.includes(topicId);
                return (
                  <button
                    key={topicId}
                    type="button"
                    onClick={() => toggleTopic(topicId)}
                    className={`px-3 py-2 rounded-xl text-xs font-black border inline-flex items-center gap-1.5 transition active:scale-[0.98] ${
                      active
                        ? 'text-white border-transparent shadow-sm'
                        : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                    }`}
                    style={active ? { backgroundColor: m.accentColor } : undefined}
                  >
                    {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timing & explanation settings */}
          <div className="lotus-card rounded-2xl border border-[var(--border)] p-3.5 space-y-3">
            {operation === 'radio' ? (
              <div className="space-y-1.5">
                <div className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                  Tiempo para responder (Radio)
                </div>
                <div className="flex gap-1.5">
                  {PAUSE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPauseSeconds(opt.value)}
                      className={`h-10 rounded-xl text-xs font-black border transition whitespace-nowrap ${
                        opt.value === 0 ? 'flex-[1.7] min-w-[78px] px-2' : 'flex-1 px-1.5'
                      } ${
                        pauseSeconds === opt.value
                          ? 'bg-[#FF6600] text-white border-transparent shadow-sm'
                          : 'bg-[var(--inset)] text-[var(--ink-70)] border-transparent'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                  Tiempo para responder (Voz)
                </div>
                <div className="flex gap-1.5">
                  {VOICE_WAIT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setVoiceWaitSeconds(opt.value)}
                      className={`h-10 rounded-xl text-xs font-black border transition whitespace-nowrap ${
                        opt.value === 0 ? 'flex-[1.6] min-w-[78px] px-2' : 'flex-1 px-1.5'
                      } ${
                        voiceWaitSeconds === opt.value
                          ? 'bg-[#16A34A] text-white border-transparent shadow-sm'
                          : 'bg-[var(--inset)] text-[var(--ink-70)] border-transparent'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setBriefExplanation((v) => !v)}
              className={`w-full h-11 rounded-xl text-xs font-black border flex items-center justify-between px-3.5 transition ${
                briefExplanation
                  ? 'bg-[#4F46E5]/12 border-[#4F46E5]/35 text-[#4F46E5] dark:text-indigo-300'
                  : 'bg-[var(--inset)] border-transparent text-[var(--ink-70)]'
              }`}
            >
              <span>Explicación tras respuesta</span>
              <span className="uppercase">{briefExplanation ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleStart}
            className={`mt-auto shrink-0 w-full min-h-[84px] rounded-3xl text-2xl font-black inline-flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition text-white ${
              operation === 'voice'
                ? 'bg-gradient-to-r from-[#16A34A] to-[#22C55E]'
                : 'lotus-btn-orange'
            }`}
          >
            <Play className="w-7 h-7 fill-current" />
            EMPEZAR
          </button>
        </div>
      ) : (
        /* ACTIVE HANDS-FREE SESSION */
        <div className="flex-1 min-h-0 max-w-[560px] w-full mx-auto px-4 pt-3 pb-6 flex flex-col gap-3 overflow-y-auto">
          {micError && (
            <div className="shrink-0 rounded-xl bg-rose-500/15 border border-rose-500/30 px-3 py-2 text-[11.5px] font-semibold text-rose-700 dark:text-rose-200">
              {micError}
            </div>
          )}

          <div className="shrink-0 flex items-center justify-between px-1 text-xs font-black num-t">
            <div className="inline-flex items-center gap-3">
              <span className="text-[#16A34A]">✓ {score}</span>
              <span className="text-[#DC2626]">✗ {mistakes}</span>
              <span className="inline-flex items-center gap-0.5 text-[#FF6600]">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {streak}
              </span>
            </div>
            <span className="text-[11px] font-bold text-[var(--ink-50)]">
              {(operation === 'voice' ? voiceWaitSeconds : pauseSeconds) === 0
                ? 'Ilimitado'
                : `${operation === 'voice' ? voiceWaitSeconds : pauseSeconds}s`}
            </span>
          </div>

          {/* High-Contrast Stimulus Card */}
          <div className="flex-1 min-h-[170px] lotus-card rounded-3xl border border-[var(--border)] px-5 py-6 flex flex-col items-center justify-center text-center gap-3 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--inset)] text-xs font-black uppercase tracking-wider text-[var(--ink-70)]">
              {stage === 'listening' ? (
                <Mic className="w-3.5 h-3.5 text-[#16A34A] animate-pulse" />
              ) : (
                <Volume2
                  className={`w-3.5 h-3.5 ${
                    stage === 'speaking_q' || stage === 'speaking_a'
                      ? 'text-[#FF6600] animate-pulse'
                      : 'text-[var(--ink-50)]'
                  }`}
                />
              )}
              {stageBadge}
            </div>

            <span
              className="px-2.5 py-0.5 rounded-full text-[11px] font-black text-white"
              style={{ backgroundColor: activeTopicMeta.accentColor }}
            >
              {activeTopicMeta.label}
            </span>

            <div className="text-sm font-bold text-[var(--ink-70)]">{question.promptTitle}</div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--ink)] break-words">
              {question.promptHighlight}
            </div>

            {operation === 'radio' && stage === 'thinking' && pauseSeconds > 0 && (
              <div className="w-full max-w-[280px] h-2.5 rounded-full bg-[var(--inset)] overflow-hidden mt-1">
                <div
                  className="h-full bg-[#FF6600] transition-all duration-100 linear"
                  style={{ width: `${thinkPct}%` }}
                />
              </div>
            )}

            {heardText && operation === 'voice' && (
              <div
                className={`text-xs font-semibold ${
                  heardWasNoise ? 'text-[var(--ink-50)]' : 'text-[#16A34A]'
                }`}
              >
                {heardWasNoise
                  ? `Ignorado: «${heardText}»`
                  : `Oído: «${heardText}»`}
              </div>
            )}

            {revealed && (
              <div className="pt-2 space-y-1">
                <div
                  className={`text-2xl font-black ${
                    lastAnswerOk === false ? 'text-[#DC2626]' : 'text-[#16A34A]'
                  }`}
                >
                  → {question.spokenAnswer}
                </div>
                {briefExplanation && (
                  <p className="text-xs sm:text-sm text-[var(--ink-70)] max-w-[420px] leading-relaxed">
                    {question.explanation}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Radio Mode Giant Answer Buttons */}
          {operation === 'radio' && question.choices && question.choices.length > 0 && (
            <div className="shrink-0 grid grid-cols-2 gap-2.5">
              {question.choices.map((ch) => {
                let state: 'idle' | 'correct' | 'wrong' | 'dim' = 'idle';
                if (revealed) {
                  if (ch.id === question.correctChoiceId) state = 'correct';
                  else if (ch.id === selectedChoiceId) state = 'wrong';
                  else state = 'dim';
                }
                const isBinary = question.choices!.length === 2;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={revealed}
                    onClick={() => void handleRadioChoice(ch.id)}
                    className={`border-2 rounded-2xl px-3 flex flex-col items-center justify-center gap-0.5 transition ${
                      isBinary ? 'min-h-[88px] sm:min-h-[100px]' : 'min-h-[68px] sm:min-h-[76px]'
                    } ${radioChoiceClasses(ch.tone, state)}`}
                  >
                    <span className={`font-black leading-tight text-center ${isBinary ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base'}`}>
                      {ch.label}
                    </span>
                    {ch.sublabel && (
                      <span className="text-[10.5px] font-bold opacity-85 text-center">
                        {ch.sublabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Giant Hands-Free Ergonomic Controls */}
          <div className="shrink-0 space-y-2.5 pb-safe">
            {operation === 'radio' && pauseSeconds === 0 && !revealed ? (
              <button
                type="button"
                onClick={() => void handleRevealRadioAnswer()}
                className="w-full min-h-[64px] rounded-2xl lotus-btn-peach text-base font-black inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
              >
                Ver respuesta
              </button>
            ) : (
              <button
                type="button"
                onClick={handleToggleRun}
                className={`w-full min-h-[84px] sm:min-h-[96px] rounded-3xl text-2xl font-black inline-flex items-center justify-center gap-3 shadow-xl active:scale-[0.98] transition ${
                  running
                    ? 'bg-gradient-to-r from-[#DC2626] to-[#EA580C] text-white'
                    : 'bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white'
                }`}
              >
                {running ? (
                  <>
                    <Pause className="w-7 h-7 fill-current" />
                    PAUSAR
                  </>
                ) : (
                  <>
                    <Play className="w-7 h-7 fill-current" />
                    REANUDAR
                  </>
                )}
              </button>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleRepeat}
                className="min-h-[68px] rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:brightness-95 text-[var(--ink)] text-base font-black inline-flex items-center justify-center gap-2 active:scale-[0.98] transition shadow-sm"
              >
                <RotateCcw className="w-5 h-5" />
                Repetir
              </button>
              <button
                type="button"
                onClick={handleSkip}
                className="min-h-[68px] rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:brightness-95 text-[var(--ink)] text-base font-black inline-flex items-center justify-center gap-2 active:scale-[0.98] transition shadow-sm"
              >
                Siguiente
                <SkipForward className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
