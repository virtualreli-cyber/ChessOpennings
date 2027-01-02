import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Car,
  Flame,
  Mic,
  MicOff,
  Pause,
  Play,
  Radio,
  RotateCcw,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useBackHandler } from '../engine/backNavigation';
import { soundEngine } from '../engine/soundEngine';
import { speechNarrator } from '../engine/speechNarrator';
import {
  generateVisDrillQuestion,
  getVisDrillMeta,
  type VisDrillId,
  type VisDrillQuestion,
} from '../engine/visualizationDrills';
import {
  CAR_MODE_DRILL_IDS,
  CAR_MODE_MIX_POOL,
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  parseVoiceAnswerForQuestion,
  parseVoiceControlCommand,
  type BrowserSpeechRecognition,
} from '../engine/voiceAnswerParser';
import type { CompactPuzzlePack } from '../data/lichessPuzzles';

type CarModeOperation = 'radio' | 'voice';
type CarDrillSelection = 'mix' | VisDrillId;
type CarStage = 'idle' | 'speaking_q' | 'thinking' | 'listening' | 'speaking_a' | 'paused';

interface CarModeModalProps {
  puzzlePack: CompactPuzzlePack | null;
  onSaveDrillSession?: (payload: {
    drillId: VisDrillId;
    score: number;
    bestStreak: number;
    mistakes: number;
    isTimedOrChallenge: boolean;
  }) => Promise<void>;
  onClose: () => void;
}

const PAUSE_OPTIONS = [2, 3, 4, 6] as const;

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

/**
 * Hands-free Car Mode (Phase 3):
 * - Radio Mode (100% offline, default): Speaks question → configurable countdown → speaks answer (+ optional brief explanation) → advances automatically.
 * - Voice Mode (optional, requires browser SpeechRecognition): Speaks question → listens in Spanish for answer or command ("pausa", "repite", "siguiente") → gives spoken feedback → advances.
 * Includes Screen Wake Lock API and giant high-contrast controls.
 */
export function CarModeModal({
  puzzlePack,
  onSaveDrillSession,
  onClose,
}: CarModeModalProps) {
  const micSupported = isSpeechRecognitionSupported();
  const [operation, setOperation] = useState<CarModeOperation>('radio');
  const [selectedDrill, setSelectedDrill] = useState<CarDrillSelection>('mix');
  const [pauseSeconds, setPauseSeconds] = useState<number>(3);
  const [briefExplanation, setBriefExplanation] = useState<boolean>(true);
  const [running, setRunning] = useState<boolean>(true);

  const [stage, setStage] = useState<CarStage>('idle');
  const [question, setQuestion] = useState<VisDrillQuestion>(() =>
    generateVisDrillQuestion('square-color', { puzzlePack }),
  );
  const [revealed, setRevealed] = useState<boolean>(false);
  const [thinkPct, setThinkPct] = useState<number>(0);
  const [heardText, setHeardText] = useState<string>('');
  const [micError, setMicError] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [mistakes, setMistakes] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  const runIdRef = useRef<number>(0);
  const activeRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);
  const lastKeyRef = useRef<string>('');
  const savedRef = useRef<boolean>(false);

  const pickDrillId = useCallback((): VisDrillId => {
    if (selectedDrill !== 'mix') return selectedDrill;
    return CAR_MODE_MIX_POOL[Math.floor(Math.random() * CAR_MODE_MIX_POOL.length)];
  }, [selectedDrill]);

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
    if (!onSaveDrillSession || selectedDrill === 'mix') return;
    if (score + mistakes === 0) return;
    savedRef.current = true;
    await onSaveDrillSession({
      drillId: selectedDrill,
      score,
      bestStreak,
      mistakes,
      isTimedOrChallenge: false,
    });
  }, [bestStreak, mistakes, onSaveDrillSession, score, selectedDrill]);

  const handleClose = useCallback(async () => {
    stopEverything();
    await persistIfPossible();
    onClose();
  }, [onClose, persistIfPossible, stopEverything]);

  useBackHandler(true, () => {
    void handleClose();
  });

  // Screen Wake Lock API so phone stays awake while mounted
  useEffect(() => {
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
  }, []);

  const sleepWithAbort = (ms: number, myRunId: number, onTick?: (pct: number) => void): Promise<boolean> =>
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

  const listenOnce = (myRunId: number): Promise<{ transcript: string; error?: string }> =>
    new Promise((resolve) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        resolve({ transcript: '', error: 'Tu navegador no soporta reconocimiento de voz.' });
        return;
      }
      let settled = false;
      const done = (res: { transcript: string; error?: string }) => {
        if (settled) return;
        settled = true;
        activeRecRef.current = null;
        window.clearTimeout(timer);
        resolve(res);
      };

      const rec = new Ctor();
      rec.lang = 'es-ES';
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      activeRecRef.current = rec;

      const timer = window.setTimeout(() => {
        try {
          rec.stop();
        } catch {
          // ignore
        }
        done({ transcript: '' });
      }, 5500);

      rec.onresult = (ev) => {
        let best = '';
        if (ev.results && ev.results.length > 0) {
          const alts = ev.results[0];
          if (alts && alts.length > 0) {
            best = alts[0].transcript ?? '';
          }
        }
        done({ transcript: best });
      };
      rec.onerror = (ev) => {
        done({ transcript: '', error: ev.error === 'not-allowed' ? 'Permiso de micrófono denegado.' : '' });
      };
      rec.onend = () => {
        done({ transcript: '' });
      };

      try {
        if (runIdRef.current !== myRunId) {
          done({ transcript: '' });
          return;
        }
        rec.start();
      } catch {
        done({ transcript: '' });
      }
    });

  const startLoopFrom = useCallback(
    async (reuseQuestion?: VisDrillQuestion) => {
      stopEverything();
      const myRunId = runIdRef.current;

      let currentQ = reuseQuestion;
      while (runIdRef.current === myRunId) {
        if (!currentQ) {
          const nextDrill = pickDrillId();
          currentQ = generateVisDrillQuestion(nextDrill, {
            excludeKey: lastKeyRef.current,
            sequencePlies: 4,
            puzzlePack,
          });
        }
        lastKeyRef.current = currentQ.key;
        setQuestion(currentQ);
        setRevealed(false);
        setThinkPct(0);
        setHeardText('');
        setStage('speaking_q');

        const spoke = await speechNarrator.speakTextAsync(currentQ.spokenPrompt, {
          forceSpeak: true,
        });
        if (runIdRef.current !== myRunId) return;
        if (!spoke) {
          // Give brief visual reading time if TTS is unavailable
          const ok = await sleepWithAbort(1200, myRunId);
          if (!ok) return;
        }

        if (operation === 'voice' && micSupported) {
          setStage('listening');
          const res = await listenOnce(myRunId);
          if (runIdRef.current !== myRunId) return;
          if (res.error) setMicError(res.error);

          if (res.transcript) {
            setHeardText(res.transcript);
            const cmd = parseVoiceControlCommand(res.transcript);
            if (cmd === 'pause') {
              setRunning(false);
              setStage('paused');
              return;
            }
            if (cmd === 'repeat') {
              // Repeat same question immediately
              continue;
            }
            if (cmd === 'skip') {
              currentQ = undefined;
              continue;
            }

            const parsed = parseVoiceAnswerForQuestion(res.transcript, currentQ);
            if (parsed !== null) {
              const isOk = parsed === currentQ.correctChoiceId;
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
          }
        } else {
          // Radio Mode (100% offline auto-advance)
          setStage('thinking');
          const completed = await sleepWithAbort(pauseSeconds * 1000, myRunId, setThinkPct);
          if (!completed) return;
        }

        // Reveal & speak answer automatically (Radio mode or Voice timeout/unrecognized)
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
    [briefExplanation, micSupported, operation, pauseSeconds, pickDrillId, puzzlePack, stopEverything],
  );

  // Drive loop when running/mode/drill changes
  useEffect(() => {
    if (!running) {
      stopEverything();
      setStage('paused');
      return;
    }
    void startLoopFrom();
    return () => {
      stopEverything();
    };
    // Intentionally restart cleanly when operation/drill/running/pauseSeconds changes
  }, [running, operation, selectedDrill, pauseSeconds, briefExplanation]);

  const handleToggleRun = () => {
    if (running) {
      stopEverything();
      setRunning(false);
      setStage('paused');
    } else {
      setRunning(true);
    }
  };

  const handleRepeat = () => {
    if (!running) setRunning(true);
    void startLoopFrom(question);
  };

  const handleSkip = () => {
    if (!running) setRunning(true);
    void startLoopFrom(undefined);
  };

  const activeMeta = getVisDrillMeta(question.drillId);
  const stageBadge =
    stage === 'speaking_q'
      ? 'Leyendo pregunta…'
      : stage === 'thinking'
        ? `Piensa… (${pauseSeconds}s)`
        : stage === 'listening'
          ? 'Escuchando tu voz…'
          : stage === 'speaking_a'
            ? 'Respuesta'
            : stage === 'paused'
              ? 'En pausa'
              : 'Preparando…';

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
              {selectedDrill === 'mix' ? 'Mixto Coche (6 ejercicios)' : activeMeta.title}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleClose()}
          className="w-10 h-10 rounded-full bg-[var(--inset)] hover:brightness-95 text-[var(--ink-70)] flex items-center justify-center shrink-0"
          aria-label="Salir del Modo Coche"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      <div className="flex-1 min-h-0 max-w-[560px] w-full mx-auto px-4 pt-3 pb-6 flex flex-col gap-3 overflow-y-auto">
        {/* Mode Switcher: Radio (100% offline) vs Voice Mic */}
        <div className="shrink-0 grid grid-cols-2 gap-2 rounded-2xl bg-[var(--inset)] p-1">
          <button
            type="button"
            onClick={() => {
              setMicError('');
              setOperation('radio');
            }}
            className={`h-11 rounded-xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 transition ${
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
            className={`h-11 rounded-xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 transition disabled:opacity-40 ${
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
            Tu navegador no dispone de micrófono Web Speech. El Modo Radio funciona 100 % sin conexión.
          </div>
        )}

        {micError && (
          <div className="shrink-0 rounded-xl bg-rose-500/15 border border-rose-500/30 px-3 py-2 text-[11.5px] font-semibold text-rose-700 dark:text-rose-200">
            {micError}
          </div>
        )}

        {/* Drill & Pacing Controls */}
        <div className="shrink-0 flex flex-col gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedDrill('mix')}
              className={`px-3 py-1.5 rounded-xl text-[11.5px] font-black whitespace-nowrap border transition ${
                selectedDrill === 'mix'
                  ? 'bg-[#4F46E5] text-white border-transparent shadow-sm'
                  : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
              }`}
            >
              Mixto Coche
            </button>
            {CAR_MODE_DRILL_IDS.map((id) => {
              const m = getVisDrillMeta(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedDrill(id)}
                  className={`px-3 py-1.5 rounded-xl text-[11.5px] font-black whitespace-nowrap border transition ${
                    selectedDrill === id
                      ? 'bg-[#4F46E5] text-white border-transparent shadow-sm'
                      : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                  }`}
                >
                  {m.title}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            {operation === 'radio' ? (
              <div className="inline-flex items-center gap-1 bg-[var(--inset)] rounded-xl p-0.5">
                <span className="px-2 text-[11px] font-bold text-[var(--ink-70)]">Pausa:</span>
                {PAUSE_OPTIONS.map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setPauseSeconds(sec)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-black transition ${
                      pauseSeconds === sec
                        ? 'bg-[#FF6600] text-white'
                        : 'text-[var(--ink-70)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            ) : (
              <div className="inline-flex items-center gap-3 text-xs font-black num-t px-2">
                <span className="text-[#16A34A]">✓ {score}</span>
                <span className="text-[#DC2626]">✗ {mistakes}</span>
                <span className="inline-flex items-center gap-0.5 text-[#FF6600]">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  {streak}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setBriefExplanation((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-[11.5px] font-black border transition ${
                briefExplanation
                  ? 'bg-[#4F46E5]/12 border-[#4F46E5]/35 text-[#4F46E5] dark:text-indigo-300'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
              }`}
            >
              Explicación: {briefExplanation ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* High-Contrast Stimulus Card */}
        <div className="flex-1 min-h-[170px] lotus-card rounded-3xl border border-[var(--border)] px-5 py-6 flex flex-col items-center justify-center text-center gap-3 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--inset)] text-xs font-black uppercase tracking-wider text-[var(--ink-70)]">
            {stage === 'listening' ? (
              <Mic className="w-3.5 h-3.5 text-[#16A34A] animate-pulse" />
            ) : (
              <Volume2 className={`w-3.5 h-3.5 ${stage === 'speaking_q' || stage === 'speaking_a' ? 'text-[#FF6600] animate-pulse' : 'text-[var(--ink-50)]'}`} />
            )}
            {stageBadge}
          </div>

          <div className="text-sm font-bold text-[var(--ink-70)]">{question.promptTitle}</div>
          <div className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--ink)] break-words">
            {question.promptHighlight}
          </div>

          {operation === 'radio' && stage === 'thinking' && (
            <div className="w-full max-w-[280px] h-2.5 rounded-full bg-[var(--inset)] overflow-hidden mt-1">
              <div
                className="h-full bg-[#FF6600] transition-all duration-100 linear"
                style={{ width: `${thinkPct}%` }}
              />
            </div>
          )}

          {heardText && operation === 'voice' && (
            <div className="text-xs font-semibold text-[#16A34A]">
              Oído: «{heardText}»
            </div>
          )}

          {revealed && (
            <div className="pt-2 space-y-1">
              <div className="text-2xl font-black text-[#16A34A]">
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

        {/* Giant Hands-Free Ergonomic Controls */}
        <div className="shrink-0 space-y-2.5 pb-safe">
          <button
            type="button"
            onClick={handleToggleRun}
            className={`w-full min-h-[112px] sm:min-h-[124px] rounded-3xl text-2xl font-black inline-flex items-center justify-center gap-3 shadow-xl active:scale-[0.98] transition ${
              running
                ? 'bg-gradient-to-r from-[#DC2626] to-[#EA580C] text-white'
                : 'bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white'
            }`}
          >
            {running ? (
              <>
                <Pause className="w-8 h-8 fill-current" />
                PAUSAR
              </>
            ) : (
              <>
                <Play className="w-8 h-8 fill-current" />
                REANUDAR
              </>
            )}
          </button>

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
    </div>
  );
}
