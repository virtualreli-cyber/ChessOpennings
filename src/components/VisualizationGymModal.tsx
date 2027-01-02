import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Eye,
  Flame,
  Play,
  RefreshCw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { useBackHandler } from '../engine/backNavigation';
import { soundEngine } from '../engine/soundEngine';
import { speechNarrator } from '../engine/speechNarrator';
import {
  computeDrillMedal,
  FILES,
  generateVisDrillQuestion,
  generateVisTopicQuestion,
  getVisDrillMeta,
  getVisMixTopicMeta,
  isDarkSquare,
  type SlidingOrKnightPiece,
  type VisDrillChoice,
  type VisDrillId,
  type VisDrillQuestion,
  type VisDrillStats,
  type VisMiniBoardPiece,
  type VisMixTopicId,
} from '../engine/visualizationDrills';
import type { CompactPuzzlePack } from '../data/lichessPuzzles';
import type { AppSettings, PieceColor } from '../types/chess';

export type GymPlayMode = 'infinite' | 'challenge';

interface VisualizationGymModalProps {
  drillId: VisDrillId;
  initialMode: GymPlayMode;
  /** Optional custom multi-topic pool (e.g. Color + Diagonales del alfil + Saltos del caballo). */
  topicPool?: VisMixTopicId[];
  stats: VisDrillStats;
  settings: AppSettings;
  puzzlePack: CompactPuzzlePack | null;
  onSaveSession: (payload: {
    drillId: VisDrillId;
    score: number;
    bestStreak: number;
    mistakes: number;
    isTimedOrChallenge: boolean;
  }) => Promise<void>;
  onClose: () => void;
}

const PIECE_GLYPH: Record<'k' | 'q' | 'r' | 'b' | 'n' | 'p', { w: string; b: string }> = {
  k: { w: '♔', b: '♚' },
  q: { w: '♕', b: '♛' },
  r: { w: '♖', b: '♜' },
  b: { w: '♗', b: '♝' },
  n: { w: '♘', b: '♞' },
  p: { w: '♙', b: '♟' },
};

const MEDAL_LABELS = ['Sin medalla', 'Bronce', 'Plata', 'Oro'] as const;
const MEDAL_COLORS = [
  'text-[var(--ink-50)]',
  'text-amber-700 dark:text-amber-500',
  'text-slate-500 dark:text-slate-300',
  'text-yellow-500',
] as const;

interface GeometryBoardProps {
  orientation: PieceColor;
  interactive?: boolean;
  showEdgeCoords?: boolean;
  pieces?: VisMiniBoardPiece[];
  highlights?: Array<{ square: string; tone: 'green' | 'red' | 'blue' | 'amber' }>;
  path?: string[];
  tappedResult?: { square: string; ok: boolean; expected?: string } | null;
  onTapSquare?: (sq: string) => void;
}

function GeometryMiniBoard({
  orientation,
  interactive = false,
  showEdgeCoords = false,
  pieces = [],
  highlights = [],
  path = [],
  tappedResult = null,
  onTapSquare,
}: GeometryBoardProps) {
  const rankOrder = orientation === 'w' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const fileOrder =
    orientation === 'w'
      ? [0, 1, 2, 3, 4, 5, 6, 7]
      : [7, 6, 5, 4, 3, 2, 1, 0];

  const pieceMap = useMemo(() => {
    const m = new Map<string, VisMiniBoardPiece>();
    for (const p of pieces) m.set(p.square, p);
    return m;
  }, [pieces]);

  const highlightMap = useMemo(() => {
    const m = new Map<string, 'green' | 'red' | 'blue' | 'amber'>();
    for (const h of highlights) m.set(h.square, h.tone);
    return m;
  }, [highlights]);

  const pathIndexMap = useMemo(() => {
    const m = new Map<string, number>();
    path.forEach((sq, idx) => m.set(sq, idx));
    return m;
  }, [path]);

  return (
    <div className="w-full max-w-[min(100%,380px,46dvh)] mx-auto aspect-square rounded-2xl overflow-hidden shadow-md border-2 border-[var(--border)] select-none">
      <div className="grid grid-cols-8 grid-rows-8 w-full h-full">
        {rankOrder.map((rankNum, rIdx) =>
          fileOrder.map((fileIdx, cIdx) => {
            const sq = `${FILES[fileIdx]}${rankNum}`;
            const dark = isDarkSquare(sq);
            const hl = highlightMap.get(sq);
            const p = pieceMap.get(sq);
            const pathIdx = pathIndexMap.get(sq);
            const isTapped = tappedResult?.square === sq;
            const isExpected = tappedResult && !tappedResult.ok && tappedResult.expected === sq;

            let bg = dark ? '#7C8BA1' : '#F1EDE6';
            if (isTapped) bg = tappedResult.ok ? '#22C55E' : '#EF4444';
            else if (isExpected) bg = '#22C55E';
            else if (hl === 'green') bg = '#22C55E';
            else if (hl === 'red') bg = '#EF4444';
            else if (hl === 'blue') bg = '#3B82F6';
            else if (hl === 'amber') bg = '#F59E0B';
            else if (pathIdx !== undefined && pathIdx > 0) bg = '#6366F1';

            return (
              <button
                key={sq}
                type="button"
                disabled={!interactive}
                onClick={() => onTapSquare?.(sq)}
                aria-label={interactive ? `Casilla ${sq}` : sq}
                style={{ backgroundColor: bg }}
                className={`relative flex items-center justify-center transition-colors ${
                  interactive ? 'active:brightness-90 cursor-pointer' : 'cursor-default'
                }`}
              >
                {p && (
                  <span
                    className={`text-[clamp(18px,5.2vw,30px)] leading-none font-bold drop-shadow-sm ${
                      p.color === 'w' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {PIECE_GLYPH[p.piece][p.color]}
                  </span>
                )}
                {!p && pathIdx !== undefined && pathIdx > 0 && (
                  <span className="w-5 h-5 rounded-full bg-white/95 text-indigo-700 text-[10px] font-black flex items-center justify-center shadow">
                    {pathIdx}
                  </span>
                )}
                {showEdgeCoords && cIdx === 0 && (
                  <span
                    className={`absolute top-0.5 left-0.5 text-[9px] font-black leading-none ${
                      hl || isTapped || isExpected || dark ? 'text-white/90' : 'text-slate-700/80'
                    }`}
                  >
                    {rankNum}
                  </span>
                )}
                {showEdgeCoords && rIdx === 7 && (
                  <span
                    className={`absolute bottom-0.5 right-0.5 text-[9px] font-black leading-none ${
                      hl || isTapped || isExpected || dark ? 'text-white/90' : 'text-slate-700/80'
                    }`}
                  >
                    {FILES[fileIdx]}
                  </span>
                )}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}

function choiceButtonClasses(tone: VisDrillChoice['tone'], state: 'idle' | 'correct' | 'wrong' | 'dim'): string {
  if (state === 'correct') {
    return 'bg-[#16A34A] text-white border-[#15803D] shadow-lg scale-[1.01]';
  }
  if (state === 'wrong') {
    return 'bg-[#DC2626] text-white border-[#B91C1C] shadow-lg';
  }
  if (state === 'dim') {
    return 'bg-[var(--inset)] text-[var(--ink-50)] border-[var(--border)] opacity-55';
  }
  switch (tone) {
    case 'light':
      return 'bg-[#FAF6EE] text-[#1E293B] border-[#D6CBB8] shadow-md hover:brightness-97 active:scale-[0.98]';
    case 'dark':
      return 'bg-[#1E293B] text-white border-[#0F172A] shadow-md hover:brightness-110 active:scale-[0.98]';
    case 'yes':
      return 'bg-[#16A34A] text-white border-[#15803D] shadow-md hover:brightness-105 active:scale-[0.98]';
    case 'no':
      return 'bg-[#DC2626] text-white border-[#B91C1C] shadow-md hover:brightness-105 active:scale-[0.98]';
    default:
      return 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] shadow-sm hover:border-[#4F46E5] active:scale-[0.98]';
  }
}

export function VisualizationGymModal({
  drillId,
  initialMode,
  topicPool,
  stats,
  settings,
  puzzlePack,
  onSaveSession,
  onClose,
}: VisualizationGymModalProps) {
  const isMixMode = Boolean(topicPool && topicPool.length > 1);
  const meta = useMemo(() => getVisDrillMeta(drillId), [drillId]);
  const [mode] = useState<GymPlayMode>(initialMode);
  const [started, setStarted] = useState<boolean>(false);

  // Drill-specific options
  const [orientation, setOrientation] = useState<PieceColor>('w');
  const [showEdgeCoords, setShowEdgeCoords] = useState<boolean>(true);
  const [pieceFilter, setPieceFilter] = useState<'mix' | SlidingOrKnightPiece>('mix');
  const [memoryTier, setMemoryTier] = useState<'light' | 'medium' | 'full'>('light');
  const [sequencePlies, setSequencePlies] = useState<4 | 6 | 8>(6);

  // Audio toggle local (defaults to user's voiceNarrationEnabled)
  const [audioEnabled, setAudioEnabled] = useState<boolean>(
    settings.voiceNarrationEnabled && settings.voiceAutoPlay,
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  const effectiveModeKind = isMixMode ? 'timed60' : meta.modeKind;
  const headerTitle = isMixMode
    ? `Mezcla (${topicPool!.length} tipos)`
    : meta.title;
  const headerAccent = isMixMode ? '#4F46E5' : meta.accentColor;

  // Session counters
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [roundIdx, setRoundIdx] = useState(1);
  const [timeLeft, setTimeLeft] = useState(effectiveModeKind === 'timed60' ? 60 : 0);
  const [finished, setFinished] = useState(false);
  const [savedOnce, setSavedOnce] = useState(false);

  // Current question state
  const recentMistakesRef = useRef<string[]>([]);
  const lastTopicRef = useRef<VisMixTopicId | null>(null);

  const buildNextQuestion = useCallback(
    (overrides?: {
      orientation?: PieceColor;
      pieceFilter?: 'mix' | SlidingOrKnightPiece;
      memoryTier?: 'light' | 'medium' | 'full';
      sequencePlies?: 4 | 6 | 8;
      excludeKey?: string;
    }): { q: VisDrillQuestion; topicId: VisMixTopicId | null } => {
      const commonOpts = {
        orientation: overrides?.orientation ?? orientation,
        pieceFilter: overrides?.pieceFilter ?? pieceFilter,
        memoryTier: overrides?.memoryTier ?? memoryTier,
        sequencePlies: overrides?.sequencePlies ?? sequencePlies,
        recentMistakeKeys: recentMistakesRef.current,
        excludeKey: overrides?.excludeKey,
        puzzlePack,
      };
      if (topicPool && topicPool.length > 0) {
        const candidates =
          topicPool.length > 1
            ? topicPool.filter((t) => t !== lastTopicRef.current)
            : topicPool;
        const pool = candidates.length > 0 ? candidates : topicPool;
        const picked = pool[Math.floor(Math.random() * pool.length)];
        lastTopicRef.current = picked;
        return { q: generateVisTopicQuestion(picked, commonOpts), topicId: picked };
      }
      return { q: generateVisDrillQuestion(drillId, commonOpts), topicId: null };
    },
    [drillId, memoryTier, orientation, pieceFilter, puzzlePack, sequencePlies, topicPool],
  );

  const initialBundle = useMemo(() => {
    if (topicPool && topicPool.length > 0) {
      const first = topicPool[Math.floor(Math.random() * topicPool.length)];
      return { q: generateVisTopicQuestion(first, { puzzlePack }), topicId: first as VisMixTopicId | null };
    }
    return {
      q: generateVisDrillQuestion(drillId, {
        orientation: 'w',
        pieceFilter: 'mix',
        memoryTier: 'light',
        sequencePlies: 6,
        puzzlePack,
      }),
      topicId: null as VisMixTopicId | null,
    };
    // Intentionally initialize once per modal mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [question, setQuestion] = useState<VisDrillQuestion>(initialBundle.q);
  const [activeTopicId, setActiveTopicId] = useState<VisMixTopicId | null>(initialBundle.topicId);
  const [phase, setPhase] = useState<'memorize' | 'answer' | 'feedback'>(() =>
    initialBundle.q.memorizeSeconds && initialBundle.q.previewFen ? 'memorize' : 'answer',
  );
  const [memorizeLeft, setMemorizeLeft] = useState<number>(initialBundle.q.memorizeSeconds ?? 0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [lastAnswerOk, setLastAnswerOk] = useState<boolean | null>(null);
  const [tappedResult, setTappedResult] = useState<{
    square: string;
    ok: boolean;
    expected?: string;
  } | null>(null);
  const [showBoardCheck, setShowBoardCheck] = useState(false);

  const autoNextTimerRef = useRef<number | null>(null);
  const clearAutoNext = () => {
    if (autoNextTimerRef.current) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  };

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      clearAutoNext();
      speechNarrator.stop();
    };
  }, []);

  const persistIfNeeded = useCallback(
    async (finalScore: number, finalStreak: number, finalMistakes: number) => {
      if (savedOnce || isMixMode) return;
      if (finalScore + finalMistakes === 0) return;
      setSavedOnce(true);
      await onSaveSession({
        drillId,
        score: finalScore,
        bestStreak: finalStreak,
        mistakes: finalMistakes,
        isTimedOrChallenge: mode === 'challenge',
      });
    },
    [drillId, isMixMode, mode, onSaveSession, savedOnce],
  );

  const handleCloseSafe = useCallback(async () => {
    clearAutoNext();
    speechNarrator.stop();
    await persistIfNeeded(score, bestStreak, mistakes);
    onClose();
  }, [bestStreak, mistakes, onClose, persistIfNeeded, score]);

  useBackHandler(true, () => {
    void handleCloseSafe();
  });

  const loadNextQuestion = useCallback(
    (overrides?: {
      orientation?: PieceColor;
      pieceFilter?: 'mix' | SlidingOrKnightPiece;
      memoryTier?: 'light' | 'medium' | 'full';
      sequencePlies?: 4 | 6 | 8;
    }) => {
      clearAutoNext();
      speechNarrator.stop();
      const { q, topicId } = buildNextQuestion({
        ...overrides,
        excludeKey: question.key,
      });
      setQuestion(q);
      setActiveTopicId(topicId);
      setSelectedChoiceId(null);
      setLastAnswerOk(null);
      setTappedResult(null);
      setShowBoardCheck(false);
      if (q.memorizeSeconds && q.memorizeSeconds > 0 && q.previewFen) {
        setPhase('memorize');
        setMemorizeLeft(q.memorizeSeconds);
      } else {
        setPhase('answer');
        setMemorizeLeft(0);
      }
    },
    [buildNextQuestion, question.key],
  );

  // Speak question when entering answer phase (only after user pressed "EMPEZAR")
  useEffect(() => {
    if (!started || finished || phase !== 'answer' || !audioEnabled) return;
    if (!speechNarrator.isSupported()) return;
    speechNarrator.speakText(question.spokenPrompt);
  }, [audioEnabled, finished, phase, question.key, question.spokenPrompt, started]);

  // Countdown for 60s challenge mode (only after user pressed "EMPEZAR")
  useEffect(() => {
    if (!started || finished || mode !== 'challenge' || effectiveModeKind !== 'timed60') return;
    if (timeLeft <= 0) {
      setFinished(true);
      soundEngine.playSuccess();
      void persistIfNeeded(score, bestStreak, mistakes);
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [bestStreak, effectiveModeKind, finished, mistakes, mode, persistIfNeeded, score, started, timeLeft]);

  // Countdown for memorize phase (only after user pressed "EMPEZAR")
  useEffect(() => {
    if (!started || finished || phase !== 'memorize') return;
    if (memorizeLeft <= 0) {
      setPhase('answer');
      return;
    }
    const id = window.setTimeout(() => setMemorizeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [finished, memorizeLeft, phase, started]);

  const advanceAfterFeedback = useCallback(() => {
    clearAutoNext();
    if (mode === 'challenge' && effectiveModeKind === 'rounds5' && roundIdx >= 5) {
      setFinished(true);
      soundEngine.playSuccess();
      void persistIfNeeded(score, bestStreak, mistakes);
      return;
    }
    setRoundIdx((r) => r + 1);
    loadNextQuestion();
  }, [bestStreak, effectiveModeKind, loadNextQuestion, mistakes, mode, persistIfNeeded, roundIdx, score]);

  const registerOutcome = useCallback(
    (ok: boolean, choiceId?: string, tapSq?: string) => {
      if (phase !== 'answer' || finished) return;
      if (choiceId !== undefined) setSelectedChoiceId(choiceId);
      setLastAnswerOk(ok);
      if (tapSq !== undefined) {
        setTappedResult({
          square: tapSq,
          ok,
          expected: question.targetSquare,
        });
      }

      if (ok) {
        soundEngine.playSuccess();
        try {
          navigator.vibrate?.(18);
        } catch {
          // ignore
        }
        const nextScore = score + 1;
        const nextStreak = streak + 1;
        const nextBestStreak = Math.max(bestStreak, nextStreak);
        setScore(nextScore);
        setStreak(nextStreak);
        setBestStreak(nextBestStreak);

        // Remove mastered mistake key if present
        recentMistakesRef.current = recentMistakesRef.current.filter((k) => k !== question.key);

        if (mode === 'challenge' && effectiveModeKind === 'timed60') {
          setPhase('feedback');
          autoNextTimerRef.current = window.setTimeout(() => {
            setRoundIdx((r) => r + 1);
            loadNextQuestion();
          }, 340);
          return;
        }
      } else {
        soundEngine.playError();
        try {
          navigator.vibrate?.([30, 40, 30]);
        } catch {
          // ignore
        }
        setMistakes((m) => m + 1);
        setStreak(0);
        if (!recentMistakesRef.current.includes(question.key)) {
          recentMistakesRef.current = [...recentMistakesRef.current.slice(-11), question.key];
        }
        if (audioEnabled && speechNarrator.isSupported()) {
          speechNarrator.speakText(`${question.spokenAnswer}. ${question.explanation}`);
        }
      }

      setPhase('feedback');
    },
    [audioEnabled, bestStreak, effectiveModeKind, finished, loadNextQuestion, mode, phase, question, score, streak],
  );

  const handleRestart = () => {
    clearAutoNext();
    speechNarrator.stop();
    setScore(0);
    setMistakes(0);
    setStreak(0);
    setBestStreak(0);
    setRoundIdx(1);
    setTimeLeft(effectiveModeKind === 'timed60' ? 60 : 0);
    setFinished(false);
    setSavedOnce(false);
    setStarted(true);
    loadNextQuestion();
  };

  // READY / START SCREEN — exercises NEVER start automatically before tapping EMPEZAR
  if (!started) {
    return (
      <div
        className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation"
        role="dialog"
        aria-modal="true"
      >
        <header className="shrink-0 bg-[var(--surface)] border-b border-[var(--border)]">
          <div className="max-w-[560px] mx-auto px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[10.5px] font-black uppercase tracking-wider text-[var(--ink-50)]">
                {mode === 'infinite'
                  ? 'Modo Infinito ∞'
                  : effectiveModeKind === 'timed60'
                    ? 'Reto 60 segundos'
                    : 'Reto 5 rondas'}
              </div>
              <h2 className="text-base font-black leading-tight truncate">{headerTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => void handleCloseSafe()}
              className="w-9 h-9 rounded-full bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center shrink-0"
              aria-label="Cerrar ejercicio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 max-w-[560px] w-full mx-auto px-4 pt-5 pb-6 flex flex-col gap-4 overflow-y-auto justify-center">
          <div className="lotus-card rounded-3xl border border-[var(--border)] p-6 text-center space-y-3 shadow-sm">
            <div
              className="w-16 h-16 mx-auto rounded-2xl text-white flex items-center justify-center shadow-md"
              style={{ backgroundColor: headerAccent }}
            >
              <Play className="w-8 h-8 fill-current ml-0.5" />
            </div>
            <h3 className="text-xl font-black text-[var(--ink)]">{headerTitle}</h3>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">
              {isMixMode
                ? 'Te saldrán preguntas aleatorias únicamente de los tipos que has seleccionado.'
                : meta.subtitle}
            </p>

            {isMixMode && topicPool && (
              <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                {topicPool.map((tId) => {
                  const tm = getVisMixTopicMeta(tId);
                  return (
                    <span
                      key={tId}
                      className="px-2.5 py-1 rounded-full text-[11px] font-black text-white"
                      style={{ backgroundColor: tm.accentColor }}
                    >
                      {tm.label}
                    </span>
                  );
                })}
              </div>
            )}

            {!isMixMode && (
              <div className="flex items-center justify-center gap-3 text-xs font-bold text-[var(--ink-50)] pt-1 num-t">
                <span>Récord: {stats.bestScore}{meta.modeKind === 'rounds5' ? '/5' : ''}</span>
                <span>·</span>
                <span>Metas: {meta.medals[0]} / {meta.medals[1]} / {meta.medals[2]}</span>
              </div>
            )}
          </div>

          {/* Drill-specific options before starting */}
          {!isMixMode && drillId === 'coordinates' && (
            <div className="lotus-card rounded-2xl border border-[var(--border)] p-3 flex items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-[var(--inset)] p-0.5 text-xs font-black">
                {(['w', 'b'] as const).map((side) => (
                  <button
                    key={side}
                    type="button"
                    onClick={() => setOrientation(side)}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      orientation === side
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                        : 'text-[var(--ink-50)]'
                    }`}
                  >
                    {side === 'w' ? '♔ Blancas' : '♚ Negras'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowEdgeCoords((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-black border transition ${
                  showEdgeCoords
                    ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                    : 'bg-[var(--surface)] text-[var(--ink-50)] border-[var(--border)]'
                }`}
              >
                {showEdgeCoords ? 'Pistas: ON' : 'Pistas: OFF'}
              </button>
            </div>
          )}

          {!isMixMode && drillId === 'piece-attack' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {(
                [
                  { id: 'mix', label: 'Mixto' },
                  { id: 'b', label: 'Alfil' },
                  { id: 'n', label: 'Caballo' },
                  { id: 'r', label: 'Torre' },
                  { id: 'q', label: 'Dama' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPieceFilter(opt.id)}
                  className={`flex-1 px-3 py-2 rounded-xl text-xs font-black whitespace-nowrap border transition ${
                    pieceFilter === opt.id
                      ? 'bg-[#7C3AED] text-white border-transparent'
                      : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {!isMixMode && drillId === 'position-memory' && (
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'light', label: 'Pocas (4–12)' },
                  { id: 'medium', label: 'Medio (13–22)' },
                  { id: 'full', label: 'Completa (23+)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMemoryTier(opt.id)}
                  className={`flex-1 px-2 py-2 rounded-xl text-[11px] font-black border transition ${
                    memoryTier === opt.id
                      ? 'bg-[#D97706] text-white border-transparent'
                      : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {!isMixMode && drillId === 'move-sequence' && (
            <div className="flex items-center gap-1.5">
              {([4, 6, 8] as const).map((plies) => (
                <button
                  key={plies}
                  type="button"
                  onClick={() => setSequencePlies(plies)}
                  className={`flex-1 px-2 py-2 rounded-xl text-xs font-black border transition ${
                    sequencePlies === plies
                      ? 'bg-[#EA580C] text-white border-transparent'
                      : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                  }`}
                >
                  {plies} semijugadas
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setAudioEnabled((v) => !v)}
            className={`w-full h-11 rounded-2xl border px-4 text-xs font-black flex items-center justify-between transition ${
              audioEnabled
                ? 'lotus-btn-peach border-transparent'
                : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              Lectura automática por voz
            </span>
            <span>{audioEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const { q, topicId } = buildNextQuestion();
              setQuestion(q);
              setActiveTopicId(topicId);
              setPhase(q.memorizeSeconds && q.previewFen ? 'memorize' : 'answer');
              setMemorizeLeft(q.memorizeSeconds ?? 0);
              setStarted(true);
            }}
            className="w-full min-h-[72px] rounded-3xl text-white text-xl font-black inline-flex items-center justify-center gap-2.5 shadow-lg active:scale-[0.98] transition"
            style={{ backgroundColor: headerAccent }}
          >
            <Play className="w-6 h-6 fill-current" />
            EMPEZAR
          </button>
        </div>
      </div>
    );
  }

  // Summary screen
  if (finished) {
    const total = score + mistakes;
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
    const sessionMedal = computeDrillMedal(drillId, score);
    const bestEver = Math.max(stats.bestScore, score);
    const isNewRecord = score > stats.bestScore;
    const nextTarget =
      sessionMedal === 0
        ? meta.medals[0]
        : sessionMedal === 1
          ? meta.medals[1]
          : sessionMedal === 2
            ? meta.medals[2]
            : meta.medals[2];
    const pct = Math.min(100, Math.round((score / Math.max(1, nextTarget)) * 100));

    return (
      <div
        className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex items-center justify-center p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
      >
        <div className="lotus-card max-w-[420px] w-full rounded-3xl p-6 text-center space-y-5 shadow-xl">
          <div
            className="w-20 h-20 mx-auto rounded-full text-white flex items-center justify-center shadow-lg"
            style={{ backgroundColor: meta.accentColor }}
          >
            {sessionMedal >= 1 ? <Trophy className="w-10 h-10" /> : <Award className="w-10 h-10" />}
          </div>

          <div className="space-y-1.5">
            {isNewRecord && (
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#42C946]/15 text-[#2F8D1B] text-xs font-black">
                <Sparkles className="w-3.5 h-3.5" />
                ¡Nuevo récord personal!
              </div>
            )}
            <h2 className="text-xl font-black">{meta.title}</h2>
            <p className={`text-sm font-black ${MEDAL_COLORS[sessionMedal]}`}>
              Medalla: {MEDAL_LABELS[sessionMedal]}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-[var(--inset)] p-3">
              <div className="text-[10px] font-black uppercase text-[var(--ink-50)]">Aciertos</div>
              <div className="text-xl font-black num-t">{score}</div>
            </div>
            <div className="rounded-2xl bg-[var(--inset)] p-3">
              <div className="text-[10px] font-black uppercase text-[var(--ink-50)]">Precisión</div>
              <div className="text-xl font-black num-t">{accuracy}%</div>
            </div>
            <div className="rounded-2xl bg-[var(--inset)] p-3">
              <div className="text-[10px] font-black uppercase text-[var(--ink-50)]">Mejor racha</div>
              <div className="text-xl font-black num-t">{bestStreak}</div>
            </div>
          </div>

          <div className="space-y-1.5 text-left">
            <div className="flex justify-between text-[11px] font-bold text-[var(--ink-70)]">
              <span>Progreso hacia siguiente medalla</span>
              <span className="num-t">
                {score} / {nextTarget} (Récord: {bestEver})
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[var(--inset)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${pct}%`, backgroundColor: meta.accentColor }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleRestart}
              className="py-3.5 rounded-2xl lotus-btn-peach text-sm font-black inline-flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" />
              Repetir
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3.5 rounded-2xl text-white text-sm font-black shadow-md"
              style={{ backgroundColor: meta.accentColor }}
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isBinary = question.inputKind === 'binary';
  const isQuad = question.inputKind === 'quad';
  const isBoardTap = question.inputKind === 'board_tap';
  const isTimedChallenge = mode === 'challenge' && effectiveModeKind === 'timed60';
  const isRoundsChallenge = mode === 'challenge' && effectiveModeKind === 'rounds5';
  const activeTopicMeta = activeTopicId ? getVisMixTopicMeta(activeTopicId) : null;
  const activeAccent = activeTopicMeta?.accentColor ?? meta.accentColor;

  const hasMiniPreview = Boolean(
    question.miniBoardPieces &&
      question.miniBoardHighlightSquares &&
      question.miniBoardHighlightSquares.length > 0,
  );
  const hasFullPreview = Boolean(question.previewFen);

  return (
    <div
      className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation"
      role="dialog"
      aria-modal="true"
    >
      {/* Compact Header */}
      <header className="shrink-0 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[560px] mx-auto px-3 py-2 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-wider text-[var(--ink-50)]">
              <span>{headerTitle}</span>
              <span>·</span>
              <span>
                {mode === 'infinite'
                  ? 'Infinito ∞'
                  : isTimedChallenge
                    ? `Reto ${timeLeft}s`
                    : `Ronda ${roundIdx}/5`}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-black num-t mt-0.5">
              <span className="text-[#16A34A]">✓ {score}</span>
              <span className="text-[#DC2626]">✗ {mistakes}</span>
              <span className="inline-flex items-center gap-0.5 text-[#FF6600]">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {streak}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isTimedChallenge && (
              <span
                className={`px-2.5 py-1 rounded-full text-sm font-black num-t ${
                  timeLeft <= 10
                    ? 'bg-[#DC2626]/15 text-[#DC2626] animate-pulse'
                    : 'bg-[var(--inset)] text-[var(--ink)]'
                }`}
              >
                {timeLeft}s
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                const next = !audioEnabled;
                setAudioEnabled(next);
                if (!next) speechNarrator.stop();
                else if (phase === 'answer' && speechNarrator.isSupported()) {
                  speechNarrator.speakText(question.spokenPrompt);
                }
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                audioEnabled ? 'lotus-btn-peach' : 'bg-[var(--inset)] text-[var(--ink-50)]'
              }`}
              title={audioEnabled ? 'Silenciar audio automático' : 'Activar lectura por voz'}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => void handleCloseSafe()}
              className="w-9 h-9 rounded-full bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center"
              aria-label="Cerrar ejercicio"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Timed progress bar */}
        {isTimedChallenge && (
          <div className="h-1 w-full bg-[var(--inset)]">
            <div
              className="h-full transition-all duration-1000 linear"
              style={{
                width: `${(timeLeft / 60) * 100}%`,
                backgroundColor: timeLeft <= 10 ? '#DC2626' : meta.accentColor,
              }}
            />
          </div>
        )}
        {isRoundsChallenge && (
          <div className="h-1 w-full bg-[var(--inset)]">
            <div
              className="h-full transition-all"
              style={{
                width: `${(Math.min(5, roundIdx) / 5) * 100}%`,
                backgroundColor: meta.accentColor,
              }}
            />
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 max-w-[560px] w-full mx-auto px-3 pt-2.5 pb-6 flex flex-col gap-2.5 overflow-y-auto">
        {/* Drill-specific filter chips */}
        {!isMixMode && drillId === 'coordinates' && (
          <div className="shrink-0 flex items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-[var(--inset)] p-0.5 text-xs font-black">
              {(['w', 'b'] as const).map((side) => (
                <button
                  key={side}
                  type="button"
                  onClick={() => {
                    setOrientation(side);
                    loadNextQuestion({ orientation: side });
                  }}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    orientation === side
                      ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                      : 'text-[var(--ink-50)]'
                  }`}
                >
                  {side === 'w' ? '♔ Blancas' : '♚ Negras'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowEdgeCoords((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-black border transition ${
                showEdgeCoords
                  ? 'bg-[#4F46E5]/10 text-[#4F46E5] border-[#4F46E5]/30'
                  : 'bg-[var(--surface)] text-[var(--ink-50)] border-[var(--border)]'
              }`}
            >
              {showEdgeCoords ? 'Pistas: ON' : 'Pistas: OFF'}
            </button>
          </div>
        )}

        {!isMixMode && drillId === 'piece-attack' && (
          <div className="shrink-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {(
              [
                { id: 'mix', label: 'Mixto' },
                { id: 'b', label: 'Alfil' },
                { id: 'n', label: 'Caballo' },
                { id: 'r', label: 'Torre' },
                { id: 'q', label: 'Dama' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPieceFilter(opt.id);
                  loadNextQuestion({ pieceFilter: opt.id });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap border transition ${
                  pieceFilter === opt.id
                    ? 'bg-[#7C3AED] text-white border-transparent'
                    : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {!isMixMode && drillId === 'position-memory' && (
          <div className="shrink-0 flex items-center gap-1.5">
            {(
              [
                { id: 'light', label: 'Pocas (4–12)' },
                { id: 'medium', label: 'Medio (13–22)' },
                { id: 'full', label: 'Completa (23+)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setMemoryTier(opt.id);
                  loadNextQuestion({ memoryTier: opt.id });
                }}
                className={`flex-1 px-2 py-1.5 rounded-xl text-[11px] font-black border transition ${
                  memoryTier === opt.id
                    ? 'bg-[#D97706] text-white border-transparent'
                    : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {!isMixMode && drillId === 'move-sequence' && (
          <div className="shrink-0 flex items-center gap-1.5">
            {([4, 6, 8] as const).map((plies) => (
              <button
                key={plies}
                type="button"
                onClick={() => {
                  setSequencePlies(plies);
                  loadNextQuestion({ sequencePlies: plies });
                }}
                className={`flex-1 px-2 py-1.5 rounded-xl text-xs font-black border transition ${
                  sequencePlies === plies
                    ? 'bg-[#EA580C] text-white border-transparent'
                    : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                }`}
              >
                {plies} semijugadas
              </button>
            ))}
          </div>
        )}

        {/* MEMORIZE PHASE (position-memory / blind-tactic) */}
        {phase === 'memorize' && question.previewFen && (
          <div className="flex-1 min-h-0 flex flex-col justify-center gap-2.5">
            <div className="text-center space-y-0.5">
              <div className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                Memoriza la posición ({memorizeLeft}s)
              </div>
              {question.promptSubtext && (
                <div className="text-xs font-bold text-[var(--ink-70)]">
                  {question.promptSubtext}
                </div>
              )}
            </div>

            <ChessBoard
              fen={question.previewFen}
              orientation={question.previewOrientation ?? 'w'}
              interactive={false}
              lastMove={question.previewLastMove}
              onMove={() => {}}
              maxWidthClass="max-w-[min(100%,44dvh)]"
            />

            <button
              type="button"
              onClick={() => setPhase('answer')}
              className="w-full h-14 rounded-2xl text-white text-base font-black shadow-md active:scale-[0.98] transition"
              style={{ backgroundColor: meta.accentColor }}
            >
              ¡Listo, ocultar y responder!
            </button>
          </div>
        )}

        {/* ANSWER & FEEDBACK PHASES */}
        {phase !== 'memorize' && (
          <>
            {/* Top visual stimulus or board */}
            {isBoardTap ? (
              <div className="flex-1 min-h-0 flex flex-col justify-center gap-2">
                <div className="text-center space-y-0.5">
                  <div className="text-xs font-bold text-[var(--ink-70)]">
                    {question.promptTitle}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      {question.promptHighlight}
                    </span>
                    <button
                      type="button"
                      onClick={() => speechNarrator.speakText(question.spokenPrompt)}
                      className="w-10 h-10 rounded-full lotus-btn-peach flex items-center justify-center"
                      aria-label="Repetir casilla en voz alta"
                    >
                      <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-pulse' : ''}`} />
                    </button>
                  </div>
                </div>

                <GeometryMiniBoard
                  orientation={orientation}
                  interactive={phase === 'answer'}
                  showEdgeCoords={showEdgeCoords}
                  tappedResult={tappedResult}
                  onTapSquare={(sq) => {
                    const ok = sq === question.targetSquare;
                    registerOutcome(ok, undefined, sq);
                  }}
                />
              </div>
            ) : showBoardCheck && phase === 'feedback' ? (
              <div className="shrink-0">
                {hasFullPreview && question.previewFen ? (
                  <ChessBoard
                    fen={question.previewFen}
                    orientation={question.previewOrientation ?? 'w'}
                    interactive={false}
                    lastMove={question.previewLastMove}
                    arrows={question.previewArrows ?? []}
                    highlightSquares={question.previewHighlights ?? []}
                    onMove={() => {}}
                    maxWidthClass="max-w-[min(100%,38dvh)]"
                  />
                ) : hasMiniPreview ? (
                  <GeometryMiniBoard
                    orientation="w"
                    showEdgeCoords
                    pieces={question.miniBoardPieces}
                    highlights={question.miniBoardHighlightSquares}
                    path={question.miniBoardPath}
                  />
                ) : null}
              </div>
            ) : (
              <div className="flex-1 min-h-0 flex flex-col justify-center">
                <div className="lotus-card rounded-3xl px-4 py-5 sm:py-7 text-center space-y-2.5 shadow-sm">
                  {activeTopicMeta && (
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-black text-white"
                      style={{ backgroundColor: activeTopicMeta.accentColor }}
                    >
                      {activeTopicMeta.label}
                    </span>
                  )}
                  <div className="text-xs sm:text-sm font-bold text-[var(--ink-70)]">
                    {question.promptTitle}
                  </div>
                  <div
                    className="text-4xl sm:text-5xl font-black tracking-tight leading-tight break-words"
                    style={{ color: activeAccent }}
                  >
                    {question.promptHighlight}
                  </div>
                  {question.promptSubtext && (
                    <div className="text-xs font-bold text-[var(--ink-50)]">
                      {question.promptSubtext}
                    </div>
                  )}

                  {question.sequenceMovesEs && question.sequenceMovesEs.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                      {question.sequenceMovesEs.map((mv, idx) => (
                        <span
                          key={`${idx}-${mv}`}
                          className="px-2.5 py-1 rounded-xl bg-[var(--inset)] text-xs sm:text-sm font-black num-t"
                        >
                          {mv}
                        </span>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => speechNarrator.speakText(question.spokenPrompt)}
                    className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-full lotus-btn-peach text-xs font-black"
                  >
                    <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                    {question.sequenceMovesEs ? 'Escuchar secuencia' : 'Escuchar'}
                  </button>
                </div>
              </div>
            )}

            {/* Feedback Banner */}
            {phase === 'feedback' && !(isTimedChallenge && lastAnswerOk) && (
              <div
                className={`shrink-0 rounded-2xl border p-3 space-y-1.5 ${
                  lastAnswerOk
                    ? 'bg-[#38BA3C]/10 border-[#38BA3C]/40'
                    : 'bg-[#E53935]/10 border-[#E53935]/40'
                }`}
              >
                <div
                  className={`text-sm font-black flex items-center gap-1.5 ${
                    lastAnswerOk ? 'text-[#2F8D1B]' : 'text-[#DC2626]'
                  }`}
                >
                  {lastAnswerOk ? <Check className="w-4 h-4" strokeWidth={3} /> : <X className="w-4 h-4" strokeWidth={3} />}
                  {lastAnswerOk ? '¡Correcto!' : `Incorrecto · era ${question.spokenAnswer}`}
                </div>
                <p className="text-[13.5px] leading-snug text-[var(--ink)]">{question.explanation}</p>
                {(hasFullPreview || hasMiniPreview) && !isBoardTap && (
                  <button
                    type="button"
                    onClick={() => setShowBoardCheck((v) => !v)}
                    className="mt-1 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[11px] font-black text-[var(--ink-70)]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {showBoardCheck ? 'Ocultar tablero' : 'Ver en tablero'}
                  </button>
                )}
              </div>
            )}

            {/* GIANT ANSWER BUTTONS */}
            {(isBinary || isQuad) && question.choices && (
              <div className="shrink-0 pt-1">
                <div
                  className={`grid gap-2.5 ${
                    isBinary ? 'grid-cols-2' : 'grid-cols-2'
                  }`}
                >
                  {question.choices.map((ch) => {
                    let btnState: 'idle' | 'correct' | 'wrong' | 'dim' = 'idle';
                    if (phase === 'feedback') {
                      if (ch.id === question.correctChoiceId) btnState = 'correct';
                      else if (ch.id === selectedChoiceId) btnState = 'wrong';
                      else btnState = 'dim';
                    }
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        disabled={phase !== 'answer'}
                        onClick={() =>
                          registerOutcome(ch.id === question.correctChoiceId, ch.id)
                        }
                        className={`border-2 rounded-3xl flex flex-col items-center justify-center gap-0.5 px-3 transition ${
                          isBinary
                            ? 'min-h-[116px] sm:min-h-[132px]'
                            : 'min-h-[78px] sm:min-h-[90px]'
                        } ${choiceButtonClasses(ch.tone, btnState)}`}
                      >
                        <span
                          className={`font-black leading-tight text-center ${
                            isBinary ? 'text-2xl sm:text-3xl tracking-wide' : 'text-base sm:text-lg'
                          }`}
                        >
                          {ch.label}
                        </span>
                        {ch.sublabel && (
                          <span className="text-[11px] font-bold opacity-85 text-center">
                            {ch.sublabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Footer Next button when waiting in feedback */}
            {phase === 'feedback' && !(isTimedChallenge && lastAnswerOk) && (
              <button
                type="button"
                onClick={advanceAfterFeedback}
                className="shrink-0 w-full h-14 rounded-2xl text-white text-base font-black shadow-md inline-flex items-center justify-center gap-2 active:scale-[0.98] transition"
                style={{ backgroundColor: lastAnswerOk ? '#16A34A' : meta.accentColor }}
              >
                {isRoundsChallenge && roundIdx >= 5 ? (
                  <>
                    Ver resultado
                    <Trophy className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Siguiente
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
