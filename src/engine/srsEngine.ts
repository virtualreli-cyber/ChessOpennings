import type { ChunkProgress, OpeningLine } from '../types/chess';

export interface LotusRank {
  id: string;
  name: string;
  minMasteredChunks: number;
  badgeColor: string;
}

export const LOTUS_RANKS: LotusRank[] = [
  { id: 'starter', name: 'Iniciado', minMasteredChunks: 0, badgeColor: '#C6283B' },
  { id: 'apprentice', name: 'Aprendiz', minMasteredChunks: 4, badgeColor: '#FF6600' },
  { id: 'club', name: 'Jugador de Club', minMasteredChunks: 9, badgeColor: '#E69F00' },
  { id: 'advanced', name: 'Avanzado', minMasteredChunks: 15, badgeColor: '#2F8D1B' },
  { id: 'master', name: 'Maestro Caro-Kann', minMasteredChunks: 22, badgeColor: '#2563EB' },
  { id: 'legend', name: 'Leyenda', minMasteredChunks: 28, badgeColor: '#7C3AED' },
];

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

/**
 * Pure deterministic SM-2 spaced repetition update for a completed drill chunk.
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

  // Map mistakes to SM-2 quality grade (0..5)
  const quality =
    mistakesInSession === 0 ? 5 : mistakesInSession === 1 ? 4 : mistakesInSession === 2 ? 3 : 2;

  const prevEf = previous?.easeFactor ?? 2.5;
  const nextEf = Math.max(
    1.3,
    Number((prevEf + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2)),
  );

  let repetitions: number;
  let intervalDays: number;

  if (quality < 3) {
    repetitions = 1;
    intervalDays = 1;
  } else {
    repetitions = (previous?.repetitions ?? 0) + 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 4;
    else intervalDays = Math.max(4, Math.round((previous?.intervalDays ?? 4) * nextEf));
  }

  const gain = mistakesInSession === 0 ? 50 : mistakesInSession === 1 ? 35 : 22;
  const mastery = Math.min(100, Math.max(previous?.mastery ?? 0, (previous?.mastery ?? 0) + gain));

  return {
    chunkId,
    lineId,
    repertoireId,
    repetitions,
    easeFactor: nextEf,
    intervalDays,
    mastery,
    mistakesTotal: (previous?.mistakesTotal ?? 0) + mistakesInSession,
    lastPracticedAt: now,
    nextReviewAt: now + intervalDays * 86_400_000,
  };
}

/**
 * Computes mastery percentage (0..100) for an entire opening line across its chunks.
 */
export function computeLineMastery(
  line: OpeningLine,
  progressMap: Map<string, ChunkProgress>,
): number {
  if (line.chunks.length === 0) return 0;
  let sum = 0;
  for (const chunk of line.chunks) {
    sum += progressMap.get(chunk.id)?.mastery ?? 0;
  }
  return Math.round(sum / line.chunks.length);
}

/**
 * Builds the Lotus-style Daily Workout queue:
 * 1) Due SRS reviews (nextReviewAt <= now)
 * 2) Lowest-mastery practiced chunks with mistakes
 * 3) Next unlearned chunk in the repertoire
 */
export function buildDailyWorkoutQueue(
  lines: OpeningLine[],
  progressMap: Map<string, ChunkProgress>,
  nowMs = Date.now(),
): Array<{ line: OpeningLine; chunk: OpeningLine['chunks'][number]; reason: 'due' | 'reinforce' | 'next' }> {
  const due: Array<{ line: OpeningLine; chunk: OpeningLine['chunks'][number]; reason: 'due'; sortKey: number }> = [];
  const reinforce: Array<{ line: OpeningLine; chunk: OpeningLine['chunks'][number]; reason: 'reinforce'; sortKey: number }> = [];
  const nextNew: Array<{ line: OpeningLine; chunk: OpeningLine['chunks'][number]; reason: 'next' }> = [];

  for (const line of lines) {
    for (const chunk of line.chunks) {
      const prog = progressMap.get(chunk.id);
      if (!prog) {
        if (nextNew.length < 3) {
          nextNew.push({ line, chunk, reason: 'next' });
        }
      } else if (prog.nextReviewAt <= nowMs) {
        due.push({ line, chunk, reason: 'due', sortKey: prog.nextReviewAt });
      } else if (prog.mastery < 85 || prog.mistakesTotal > 0) {
        reinforce.push({ line, chunk, reason: 'reinforce', sortKey: prog.mastery });
      }
    }
  }

  due.sort((a, b) => a.sortKey - b.sortKey);
  reinforce.sort((a, b) => a.sortKey - b.sortKey);

  return [
    ...due.slice(0, 4).map(({ line, chunk, reason }) => ({ line, chunk, reason })),
    ...reinforce.slice(0, 2).map(({ line, chunk, reason }) => ({ line, chunk, reason })),
    ...nextNew.slice(0, 3),
  ].slice(0, 6);
}
