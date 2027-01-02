import { Chess } from 'chess.js';
import type { ChunkProgress, OpeningLine, OpeningRepertoire } from '../types/chess';

export interface LotusRank {
  id: string;
  name: string;
  minMasteredChunks: number;
  minPct: number;
  badgeColor: string;
  bannerGradient: string;
  tagline: string;
}

export const LOTUS_RANKS: LotusRank[] = [
  {
    id: 'inicial',
    name: 'Inicial',
    minMasteredChunks: 0,
    minPct: 0,
    badgeColor: '#2563EB',
    bannerGradient: 'from-[#FF5500] to-[#FF8A1F]',
    tagline: 'Empieza a dominar las primeras posiciones clave de la apertura',
  },
  {
    id: 'principiante',
    name: 'Principiante',
    minMasteredChunks: 4,
    minPct: 15,
    badgeColor: '#42C946',
    bannerGradient: 'from-[#2FA934] to-[#46CE4B]',
    tagline: 'Ya reconoces las estructuras y respuestas principales',
  },
  {
    id: 'novato',
    name: 'Novato',
    minMasteredChunks: 9,
    minPct: 35,
    badgeColor: '#0EA5E9',
    bannerGradient: 'from-[#0284C7] to-[#38BDF8]',
    tagline: 'Controlas los esquemas centrales y sus planes típicos',
  },
  {
    id: 'habil',
    name: 'Hábil',
    minMasteredChunks: 15,
    minPct: 55,
    badgeColor: '#D97706',
    bannerGradient: 'from-[#D97706] to-[#F59E0B]',
    tagline: 'Respondes con precisión a líneas secundarias y tácticas',
  },
  {
    id: 'maestro',
    name: 'Maestro',
    minMasteredChunks: 22,
    minPct: 80,
    badgeColor: '#C6283B',
    bannerGradient: 'from-[#B91C1C] to-[#E11D48]',
    tagline: 'Dominas las variantes críticas hasta el fin de teoría',
  },
  {
    id: 'leyenda',
    name: 'Leyenda',
    minMasteredChunks: 28,
    minPct: 95,
    badgeColor: '#7C3AED',
    bannerGradient: 'from-[#6D28D9] to-[#9333EA]',
    tagline: 'Repertorio completo dominado al máximo nivel',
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

export interface RepertoirePositionStats {
  totalPositions: number;
  learnedPositions: number;
  masteredPositions: number;
  needsReviewPositions: number;
  avgMasterySteps: number;
  pctLearned: number;
}

const repertoirePosCache = new Map<string, Map<string, string[]>>();

function normalizePositionFen(fen: string): string {
  return fen.split(' ').slice(0, 4).join(' ');
}

/**
 * Deterministically indexes every UNIQUE decision position (normalized FEN before player's move)
 * across all lines of a repertoire, mapping each position to the chunk IDs that cover it.
 * Matches Lotus Chess's exact concept of "posiciones conocidas".
 */
function getRepertoirePositionIndex(repertoire: OpeningRepertoire): Map<string, string[]> {
  const cacheKey = `${repertoire.id}:${repertoire.lines.length}`;
  const cached = repertoirePosCache.get(cacheKey);
  if (cached) return cached;

  const posMap = new Map<string, Set<string>>();

  for (const line of repertoire.lines) {
    const moves = line.rawMoves ?? line.plies;
    const chess = new Chess();
    for (let ply = 0; ply < moves.length; ply++) {
      const turnColor = ply % 2 === 0 ? 'w' : 'b';
      if (turnColor === line.color) {
        const key = normalizePositionFen(chess.fen());
        let chunkSet = posMap.get(key);
        if (!chunkSet) {
          chunkSet = new Set<string>();
          posMap.set(key, chunkSet);
        }
        for (const chunk of line.chunks) {
          if (ply >= chunk.startPly && ply < chunk.endPly) {
            chunkSet.add(chunk.id);
          }
        }
      }
      try {
        chess.move(moves[ply].san);
      } catch {
        break;
      }
    }
  }

  const finalized = new Map<string, string[]>();
  for (const [k, set] of posMap.entries()) {
    finalized.set(k, Array.from(set));
  }
  repertoirePosCache.set(cacheKey, finalized);
  return finalized;
}

export function computeRepertoirePositionStats(
  repertoire: OpeningRepertoire,
  progressMap: Map<string, ChunkProgress>,
  nowMs = Date.now(),
): RepertoirePositionStats {
  const index = getRepertoirePositionIndex(repertoire);
  const totalPositions = index.size;
  if (totalPositions === 0) {
    return {
      totalPositions: 0,
      learnedPositions: 0,
      masteredPositions: 0,
      needsReviewPositions: 0,
      avgMasterySteps: 0,
      pctLearned: 0,
    };
  }

  let learnedPositions = 0;
  let masteredPositions = 0;
  let needsReviewPositions = 0;
  let sumSteps = 0;

  for (const chunkIds of index.values()) {
    let bestSteps = 0;
    let hasPracticed = false;
    let hasFreshPracticed = false;
    let anyOverdue = false;

    for (const cid of chunkIds) {
      const prog = progressMap.get(cid);
      if (!prog) continue;
      hasPracticed = true;
      const eff = computeEffectiveMastery(prog, nowMs);
      if (eff.steps > bestSteps) bestSteps = eff.steps;
      if (eff.needsReview) {
        anyOverdue = true;
      } else if (prog.repetitions > 0) {
        hasFreshPracticed = true;
      }
    }

    sumSteps += bestSteps;
    if (bestSteps >= 2) learnedPositions += 1;
    if (bestSteps >= 8) masteredPositions += 1;
    if (hasPracticed && anyOverdue && !hasFreshPracticed) needsReviewPositions += 1;
  }

  return {
    totalPositions,
    learnedPositions,
    masteredPositions,
    needsReviewPositions,
    avgMasterySteps: Math.round(sumSteps / totalPositions),
    pctLearned: Math.round((learnedPositions / totalPositions) * 100),
  };
}

export function computeGlobalPositionStats(
  repertoires: OpeningRepertoire[],
  progressMap: Map<string, ChunkProgress>,
  nowMs = Date.now(),
): RepertoirePositionStats {
  let totalPositions = 0;
  let learnedPositions = 0;
  let masteredPositions = 0;
  let needsReviewPositions = 0;
  let weightedSum = 0;

  for (const rep of repertoires) {
    const s = computeRepertoirePositionStats(rep, progressMap, nowMs);
    totalPositions += s.totalPositions;
    learnedPositions += s.learnedPositions;
    masteredPositions += s.masteredPositions;
    needsReviewPositions += s.needsReviewPositions;
    weightedSum += s.avgMasterySteps * s.totalPositions;
  }

  return {
    totalPositions,
    learnedPositions,
    masteredPositions,
    needsReviewPositions,
    avgMasterySteps: totalPositions > 0 ? Math.round(weightedSum / totalPositions) : 0,
    pctLearned: totalPositions > 0 ? Math.round((learnedPositions / totalPositions) * 100) : 0,
  };
}

/**
 * Computes Lotus rank proportionally to unique positions learned in an opening (0% -> 95%+),
 * scaling cleanly whether an opening has 5 lines or 40 lines.
 */
export function computeLotusRankByPositions(
  learnedPositions: number,
  totalPositions: number,
): {
  current: LotusRank;
  next: LotusRank;
  pctInRank: number;
  overallPct: number;
  nextRankPositionsNeeded: number;
} {
  const safeTotal = Math.max(1, totalPositions);
  const overallPct = Math.min(100, (learnedPositions / safeTotal) * 100);

  let currentIdx = 0;
  for (let i = 0; i < LOTUS_RANKS.length; i++) {
    if (overallPct >= LOTUS_RANKS[i].minPct) {
      currentIdx = i;
    }
  }
  const current = LOTUS_RANKS[currentIdx];
  const next = LOTUS_RANKS[Math.min(LOTUS_RANKS.length - 1, currentIdx + 1)];

  if (current.id === next.id) {
    return {
      current,
      next,
      pctInRank: 100,
      overallPct: Math.round(overallPct),
      nextRankPositionsNeeded: safeTotal,
    };
  }

  const span = Math.max(1, next.minPct - current.minPct);
  const pctInRank = Math.min(100, Math.max(0, Math.round(((overallPct - current.minPct) / span) * 100)));
  const nextRankPositionsNeeded = Math.ceil((next.minPct / 100) * safeTotal);

  return {
    current,
    next,
    pctInRank,
    overallPct: Math.round(overallPct),
    nextRankPositionsNeeded,
  };
}

/**
 * Dynamic flashcard session sizing for "Mejora tu dominio":
 * - Floor: 8 flashcards (up to 80 learned positions)
 * - 80..250 positions: ~10% of learned positions (8..25 cards)
 * - 251..600 positions: gently tapers from 10% down to ~6.8% (25..41 cards)
 * - 600+ positions: tapers to ~4-5% capped at 50 flashcards per session
 */
export function computeDynamicFlashcardCount(learnedPositions: number): {
  targetCount: number;
  pctOfLearned: number;
} {
  const n = Math.max(0, learnedPositions);
  let targetCount = 8;
  if (n <= 80) {
    targetCount = 8;
  } else if (n <= 250) {
    targetCount = Math.round(n * 0.1);
  } else if (n <= 600) {
    targetCount = Math.round(25 + (n - 250) * 0.045);
  } else {
    targetCount = Math.min(50, Math.round(41 + (n - 600) * 0.02));
  }
  const pctOfLearned = n > 0 ? Math.min(100, Math.round((targetCount / n) * 100)) : 100;
  return { targetCount, pctOfLearned };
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
  const fullChunk = line.chunks.find((c) => c.isFullLine);
  const fullProg = fullChunk ? progressMap.get(fullChunk.id) : undefined;
  if (fullProg && fullProg.repetitions > 0) {
    const eff = computeEffectiveMastery(fullProg, nowMs);
    return {
      pct: Math.round(eff.steps * 10),
      stepsOutOf10: eff.steps,
      needsReview: eff.needsReview,
      decayedAny: eff.decayedSteps > 0,
    };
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
 * Builds the Lotus-style Daily Workout queue grouped strictly BY COMPLETE LINE (never split into
 * individual block cards!). Studying any line from the Daily queue always practices the whole line.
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
    const fullChunk = line.chunks.find((c) => c.isFullLine) ?? line.chunks[0];
    if (!fullChunk) continue;

    const practicedProgs = line.chunks
      .map((c) => progressMap.get(c.id))
      .filter((p): p is ChunkProgress => Boolean(p && p.repetitions > 0));

    if (practicedProgs.length === 0) {
      if (nextNew.length < 3) {
        nextNew.push({ line, chunk: fullChunk, reason: 'next', effectiveSteps: 0 });
      }
      continue;
    }

    const lineMastery = computeLineMastery(line, progressMap, nowMs);
    let maxOverdue = 0;
    let earliestReview = Number.POSITIVE_INFINITY;
    let anyUncapped = false;

    for (const prog of practicedProgs) {
      const eff = computeEffectiveMastery(prog, nowMs);
      if (eff.decayedSteps > 0 && eff.daysOverdue > maxOverdue) {
        maxOverdue = eff.daysOverdue;
      }
      if (eff.needsReview && prog.nextReviewAt < earliestReview) {
        earliestReview = prog.nextReviewAt;
      }
      if (eff.steps < 10 && !eff.cappedToday) {
        anyUncapped = true;
      }
    }

    if (lineMastery.decayedAny) {
      decayed.push({
        line,
        chunk: fullChunk,
        reason: 'decayed',
        effectiveSteps: lineMastery.stepsOutOf10,
        sortKey: -maxOverdue,
      });
    } else if (lineMastery.needsReview) {
      due.push({
        line,
        chunk: fullChunk,
        reason: 'due',
        effectiveSteps: lineMastery.stepsOutOf10,
        sortKey: earliestReview,
      });
    } else if (lineMastery.stepsOutOf10 < 10 && anyUncapped) {
      reinforce.push({
        line,
        chunk: fullChunk,
        reason: 'reinforce',
        effectiveSteps: lineMastery.stepsOutOf10,
        sortKey: lineMastery.stepsOutOf10,
      });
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

// ============================================================================
// LINE / BRANCH STUDY STATUS HELPERS (Tree Progress Badges & Recommendations)
// ============================================================================

export type LineStudyStatus = 'completed' | 'in_progress' | 'unstarted';

/**
 * Classifies a line's study state:
 * - 'completed': full-line final test (`isFullLine`) has been practiced at least once.
 * - 'in_progress': at least one chunk has been started, but final test is not yet completed.
 * - 'unstarted': no chunk in the line has been practiced yet.
 */
export function getLineStudyStatus(
  line: OpeningLine,
  progressMap: Map<string, ChunkProgress>,
): LineStudyStatus {
  const fullChunk = line.chunks.find((c) => c.isFullLine);
  if (fullChunk) {
    const fp = progressMap.get(fullChunk.id);
    if (fp && (fp.repetitions > 0 || (fp.baseMasterySteps ?? 0) >= 2)) {
      return 'completed';
    }
  }
  for (const c of line.chunks) {
    const p = progressMap.get(c.id);
    if (p && (p.repetitions > 0 || (p.baseMasterySteps ?? 0) > 0)) {
      return 'in_progress';
    }
  }
  return 'unstarted';
}

export interface BranchStudySummary {
  status: LineStudyStatus;
  completedCount: number;
  inProgressCount: number;
  unstartedCount: number;
  totalCount: number;
  avgMasterySteps: number;
  needsReview: boolean;
}

/**
 * Aggregates study status & average 0..10 mastery across any tree node/edge's `lineIds`.
 */
export function computeBranchStudySummary(
  lineIds: string[],
  linesById: Map<string, OpeningLine>,
  progressMap: Map<string, ChunkProgress>,
  nowMs = Date.now(),
): BranchStudySummary {
  let completedCount = 0;
  let inProgressCount = 0;
  let unstartedCount = 0;
  let sumSteps = 0;
  let totalCount = 0;
  let needsReview = false;

  for (const id of lineIds) {
    const line = linesById.get(id);
    if (!line) continue;
    totalCount += 1;
    const st = getLineStudyStatus(line, progressMap);
    if (st === 'completed') completedCount += 1;
    else if (st === 'in_progress') inProgressCount += 1;
    else unstartedCount += 1;

    const lm = computeLineMastery(line, progressMap, nowMs);
    sumSteps += lm.stepsOutOf10;
    if (lm.needsReview) needsReview = true;
  }

  const status: LineStudyStatus =
    totalCount > 0 && completedCount === totalCount
      ? 'completed'
      : completedCount === 0 && inProgressCount === 0
        ? 'unstarted'
        : 'in_progress';

  return {
    status,
    completedCount,
    inProgressCount,
    unstartedCount,
    totalCount,
    avgMasterySteps: totalCount > 0 ? Math.round(sumSteps / totalCount) : 0,
    needsReview,
  };
}

/**
 * Picks the MOST BASIC (lowest `difficultyOrder`) line in a repertoire that has not yet
 * completed its full-line final test.
 */
export function pickNextUnstudiedLine(
  repertoire: OpeningRepertoire,
  progressMap: Map<string, ChunkProgress>,
  excludeLineId?: string,
): OpeningLine | null {
  const sorted = [...repertoire.lines].sort(
    (a, b) => (a.difficultyOrder ?? 99) - (b.difficultyOrder ?? 99),
  );
  for (const line of sorted) {
    if (excludeLineId && line.id === excludeLineId) continue;
    if (getLineStudyStatus(line, progressMap) !== 'completed') {
      return line;
    }
  }
  return null;
}
