import type { ChunkProgress, OpeningLine } from '../types/chess';

export interface LotusRank {
  id: string;
  name: string;
  minMasteredChunks: number;
  badgeColor: string;
  bannerGradient: string;
  tagline: string;
}

export const LOTUS_RANKS: LotusRank[] = [
  {
    id: 'inicial',
    name: 'Inicial',
    minMasteredChunks: 0,
    badgeColor: '#2563EB',
    bannerGradient: 'from-[#FF5500] to-[#FF8A1F]',
    tagline: 'Aprende las primeras líneas fundamentales de la Caro-Kann',
  },
  {
    id: 'principiante',
    name: 'Principiante',
    minMasteredChunks: 4,
    badgeColor: '#42C946',
    bannerGradient: 'from-[#2FA934] to-[#46CE4B]',
    tagline: 'Consolida Dos Caballos y el Sistema Short',
  },
  {
    id: 'novato',
    name: 'Novato',
    minMasteredChunks: 9,
    badgeColor: '#0EA5E9',
    bannerGradient: 'from-[#0284C7] to-[#38BDF8]',
    tagline: 'Domina Panov-Botvinnik y la Variante Clásica',
  },
  {
    id: 'habil',
    name: 'Hábil',
    minMasteredChunks: 15,
    badgeColor: '#D97706',
    bannerGradient: 'from-[#D97706] to-[#F59E0B]',
    tagline: 'Controla Tartakower y las respuestas tácticas',
  },
  {
    id: 'maestro',
    name: 'Maestro',
    minMasteredChunks: 22,
    badgeColor: '#C6283B',
    bannerGradient: 'from-[#B91C1C] to-[#E11D48]',
    tagline: 'Enfrenta Fantasía y el Ataque Tal hasta el fin de teoría',
  },
  {
    id: 'leyenda',
    name: 'Leyenda',
    minMasteredChunks: 28,
    badgeColor: '#7C3AED',
    bannerGradient: 'from-[#6D28D9] to-[#9333EA]',
    tagline: 'Repertorio Caro-Kann completo al máximo nivel',
  },
];

export function formatDayKey(timestampMs: number): string {
  const d = new Date(timestampMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function computeLotusRank(masteredChunks: number): {
  current: LotusRank;
  next: LotusRank;
  pct: number;
} {
  let currentIdx = 0;
  for (let i = 0; i < LOTUS_RANKS.length; i++) {
    if (masteredChunks >= LOTUS_RANKS[i].minMasteredChunks) {
      currentIdx = i;
    }
  }
  const current = LOTUS_RANKS[currentIdx];
  const next = LOTUS_RANKS[Math.min(LOTUS_RANKS.length - 1, currentIdx + 1)];
  if (current.id === next.id) {
    return { current, next, pct: 100 };
  }
  const span = Math.max(1, next.minMasteredChunks - current.minMasteredChunks);
  const pct = Math.min(100, Math.round(((masteredChunks - current.minMasteredChunks) / span) * 100));
  return { current, next, pct };
}

export interface EffectiveMastery {
  /** Current effective score on Lotus 0..10 scale after any time decay */
  steps: number;
  /** Peak stored steps before decay */
  storedSteps: number;
  /** How many steps decayed due to missed reviews */
  decayedSteps: number;
  /** Days past nextReviewAt (0 if not overdue) */
  daysOverdue: number;
  /** True when due for review or decaying (shows orange alert arc on node ring) */
  needsReview: boolean;
  /** True when already practiced today and cannot step up further until tomorrow */
  cappedToday: boolean;
}

/**
 * Exact Lotus Chess mastery + forgetting-curve decay model:
 * - Mastery is measured on a 0/10 .. 10/10 ring.
 * - Grows ONLY across distinct days ("Crece con el tiempo"), max +2/10 per day.
 * - Decays automatically if unreviewed past `nextReviewAt`:
 *   - Immediately overdue (>= 0d past nextReviewAt): ring flags orange (`needsReview = true`).
 *   - Every 2 full days overdue past review date: drops -1/10 (down to floor 0/10 if abandoned).
 */
export function computeEffectiveMastery(
  progress: ChunkProgress | undefined,
  nowMs = Date.now(),
): EffectiveMastery {
  if (!progress) {
    return {
      steps: 0,
      storedSteps: 0,
      decayedSteps: 0,
      daysOverdue: 0,
      needsReview: false,
      cappedToday: false,
    };
  }

  const storedSteps =
    typeof progress.baseMasterySteps === 'number'
      ? Math.max(0, Math.min(10, progress.baseMasterySteps))
      : Math.max(0, Math.min(10, Math.round((progress.mastery ?? 0) / 10)));

  const today = formatDayKey(nowMs);
  const cappedToday = progress.lastMasteryDay === today && storedSteps < 10;

  if (nowMs <= progress.nextReviewAt) {
    return {
      steps: storedSteps,
      storedSteps,
      decayedSteps: 0,
      daysOverdue: 0,
      needsReview: false,
      cappedToday,
    };
  }

  const overdueMs = nowMs - progress.nextReviewAt;
  const daysOverdue = Math.floor(overdueMs / 86_400_000);
  // Grace of 1 day with orange warning, then -1/10 every 2 days unreviewed
  const decay = daysOverdue >= 1 ? Math.min(storedSteps, Math.floor((daysOverdue + 1) / 2)) : 0;
  const effective = Math.max(0, storedSteps - decay);

  return {
    steps: effective,
    storedSteps,
    decayedSteps: decay,
    daysOverdue,
    needsReview: true,
    cappedToday: false,
  };
}

/**
 * Exact interval schedule matching Lotus-style multi-day mastery ladder (0/10 -> 10/10).
 */
function intervalDaysForSteps(steps: number, repetitions: number): number {
  if (steps <= 2) return 1;
  if (steps <= 4) return 2;
  if (steps <= 6) return 4;
  if (steps <= 8) return 7;
  return repetitions >= 7 ? 30 : 14;
}

/**
 * Updates Lotus mastery + SM-2 spacing after a completed session.
 * Enforces multi-day growth:
 * - Same day: can restore decayed mastery or reach initial 2/10, but cannot grind straight to 10/10.
 * - New distinct day: clean session (<=1 mistake) gains +2/10; 2+ mistakes gains +1/10 (or holds if >=4 mistakes).
 */
export function computeNextSm2Progress(params: {
  previous?: ChunkProgress;
  chunkId: string;
  lineId: string;
  repertoireId: string;
  mistakesInSession: number;
  nowMs?: number;
}): ChunkProgress {
  const { previous, chunkId, lineId, repertoireId, mistakesInSession } = params;
  const now = params.nowMs ?? Date.now();
  const today = formatDayKey(now);

  const eff = computeEffectiveMastery(previous, now);
  const quality =
    mistakesInSession === 0 ? 5 : mistakesInSession === 1 ? 4 : mistakesInSession === 2 ? 3 : 2;

  const prevEf = previous?.easeFactor ?? 2.5;
  const nextEf = Math.max(
    1.3,
    Number((prevEf + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2)),
  );

  const isSameDay = previous?.lastMasteryDay === today;
  let nextSteps = eff.steps;
  let consecutiveDays = previous?.consecutiveDays ?? 0;
  let lastMasteryDay = previous?.lastMasteryDay ?? null;

  if (!previous) {
    // First-ever completion of this chunk -> starts at 2/10 (or 1/10 if many mistakes), grows on future days!
    nextSteps = mistakesInSession <= 1 ? 2 : 1;
    consecutiveDays = 1;
    lastMasteryDay = today;
  } else if (isSameDay) {
    // Practicing again on the same day: can improve from 1/10 -> 2/10 or recover mistakes,
    // but cannot jump beyond today's earned cap!
    if (mistakesInSession === 0 && eff.steps < 2) {
      nextSteps = 2;
    } else {
      nextSteps = eff.steps;
    }
  } else {
    // New distinct calendar day!
    if (mistakesInSession <= 1) {
      nextSteps = Math.min(10, eff.steps + 2);
      consecutiveDays = eff.decayedSteps > 0 ? 1 : consecutiveDays + 1;
      lastMasteryDay = today;
    } else if (mistakesInSession <= 3) {
      nextSteps = Math.min(10, eff.steps + 1);
      consecutiveDays = Math.max(1, consecutiveDays);
      lastMasteryDay = today;
    } else {
      // Too many mistakes -> stays at current decayed level, needs retry tomorrow
      nextSteps = Math.max(1, eff.steps);
      consecutiveDays = 0;
      lastMasteryDay = today;
    }
  }

  const repetitions = (previous?.repetitions ?? 0) + 1;
  const intervalDays =
    quality < 3 ? 1 : intervalDaysForSteps(nextSteps, repetitions);

  return {
    chunkId,
    lineId,
    repertoireId,
    repetitions,
    easeFactor: nextEf,
    intervalDays,
    baseMasterySteps: nextSteps,
    consecutiveDays,
    lastMasteryDay,
    mastery: nextSteps * 10,
    mistakesTotal: (previous?.mistakesTotal ?? 0) + mistakesInSession,
    lastPracticedAt: now,
    nextReviewAt: now + intervalDays * 86_400_000,
  };
}

/**
 * Computes average effective mastery (0..100) for an entire opening line including time decay.
 */
export function computeLineMastery(
  line: OpeningLine,
  progressMap: Map<string, ChunkProgress>,
  nowMs = Date.now(),
): { pct: number; stepsOutOf10: number; needsReview: boolean; decayedAny: boolean } {
  if (line.chunks.length === 0) {
    return { pct: 0, stepsOutOf10: 0, needsReview: false, decayedAny: false };
  }
  let sumSteps = 0;
  let needsReview = false;
  let decayedAny = false;
  for (const chunk of line.chunks) {
    const eff = computeEffectiveMastery(progressMap.get(chunk.id), nowMs);
    sumSteps += eff.steps;
    if (eff.needsReview) needsReview = true;
    if (eff.decayedSteps > 0) decayedAny = true;
  }
  const avgSteps = sumSteps / line.chunks.length;
  return {
    pct: Math.round(avgSteps * 10),
    stepsOutOf10: Math.round(avgSteps),
    needsReview,
    decayedAny,
  };
}

/**
 * Builds the Lotus-style Daily Workout queue prioritizing:
 * 1) Decayed / overdue SRS chunks ("Mejora tu dominio")
 * 2) Low-mastery practiced chunks ready for a new day's step-up
 * 3) Next unlearned chunk in difficulty order
 */
export function buildDailyWorkoutQueue(
  lines: OpeningLine[],
  progressMap: Map<string, ChunkProgress>,
  nowMs = Date.now(),
): Array<{
  line: OpeningLine;
  chunk: OpeningLine['chunks'][number];
  reason: 'decayed' | 'due' | 'reinforce' | 'next';
  effectiveSteps: number;
}> {
  const decayed: Array<{
    line: OpeningLine;
    chunk: OpeningLine['chunks'][number];
    reason: 'decayed';
    effectiveSteps: number;
    sortKey: number;
  }> = [];
  const due: Array<{
    line: OpeningLine;
    chunk: OpeningLine['chunks'][number];
    reason: 'due';
    effectiveSteps: number;
    sortKey: number;
  }> = [];
  const reinforce: Array<{
    line: OpeningLine;
    chunk: OpeningLine['chunks'][number];
    reason: 'reinforce';
    effectiveSteps: number;
    sortKey: number;
  }> = [];
  const nextNew: Array<{
    line: OpeningLine;
    chunk: OpeningLine['chunks'][number];
    reason: 'next';
    effectiveSteps: number;
  }> = [];

  for (const line of lines) {
    for (const chunk of line.chunks) {
      const prog = progressMap.get(chunk.id);
      if (!prog) {
        if (nextNew.length < 3) {
          nextNew.push({ line, chunk, reason: 'next', effectiveSteps: 0 });
        }
        continue;
      }
      const eff = computeEffectiveMastery(prog, nowMs);
      if (eff.decayedSteps > 0) {
        decayed.push({
          line,
          chunk,
          reason: 'decayed',
          effectiveSteps: eff.steps,
          sortKey: -eff.daysOverdue,
        });
      } else if (eff.needsReview) {
        due.push({
          line,
          chunk,
          reason: 'due',
          effectiveSteps: eff.steps,
          sortKey: prog.nextReviewAt,
        });
      } else if (eff.steps < 10 && !eff.cappedToday) {
        reinforce.push({
          line,
          chunk,
          reason: 'reinforce',
          effectiveSteps: eff.steps,
          sortKey: eff.steps,
        });
      }
    }
  }

  decayed.sort((a, b) => a.sortKey - b.sortKey);
  due.sort((a, b) => a.sortKey - b.sortKey);
  reinforce.sort((a, b) => a.sortKey - b.sortKey);

  return [
    ...decayed.slice(0, 3).map(({ line, chunk, reason, effectiveSteps }) => ({ line, chunk, reason, effectiveSteps })),
    ...due.slice(0, 3).map(({ line, chunk, reason, effectiveSteps }) => ({ line, chunk, reason, effectiveSteps })),
    ...reinforce.slice(0, 2).map(({ line, chunk, reason, effectiveSteps }) => ({ line, chunk, reason, effectiveSteps })),
    ...nextNew.slice(0, 3),
  ].slice(0, 6);
}
