import { formatMoveNumber, getPositionAtPly, toSpanishSan } from './chessNotation';
import type { OpeningLine } from '../types/chess';

export interface QuizPositionItem {
  id: string;
  line: OpeningLine;
  plyIndex: number;
  sourceChunkId?: string;
  sourceRepertoireId?: string;
  prevFen?: string;
  fen: string;
  lastMove?: [string, string];
  opponentLastMoveLabel?: string;
  expectedSan: string;
  expectedEvalCp: number;
}

export interface QuizPositionPriority {
  failCount: number;
  needsReview: boolean;
  masterySteps: number;
  lastPracticedAt: number;
}

export interface QuizProgressSnapshot {
  remainingQueue: QuizPositionItem[];
  errorIds: string[];
  doubtIds: string[];
  correctCount: number;
  totalAttempts: number;
  totalMistakes: number;
  initialCount: number;
}

export function hydrateQuizItemFromRef(
  line: OpeningLine,
  plyIndex: number,
  sourceChunkId?: string,
): QuizPositionItem | null {
  const moves = line.rawMoves ?? line.plies;
  if (plyIndex < 0 || plyIndex >= moves.length) return null;
  const pos = getPositionAtPly(moves, plyIndex);
  const prevPos = plyIndex > 0 ? getPositionAtPly(moves, plyIndex - 1) : undefined;
  const opponentLastMoveLabel =
    plyIndex > 0
      ? `${formatMoveNumber(plyIndex - 1)} ${toSpanishSan(moves[plyIndex - 1].san)}`
      : undefined;
  return {
    id: `${line.id}:${plyIndex}`,
    line,
    plyIndex,
    sourceChunkId,
    sourceRepertoireId: line.repertoireId,
    prevFen: prevPos?.fen,
    fen: pos.fen,
    lastMove: pos.lastMove,
    opponentLastMoveLabel,
    expectedSan: moves[plyIndex].san,
    expectedEvalCp: moves[plyIndex].evalCp,
  };
}

const RECENT_QUIZ_KEY = 'chessopennings_recent_mastery_ids_v1';

export function loadRecentMasteryPositionList(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_QUIZ_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as unknown;
    return Array.isArray(arr) ? arr.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function loadRecentMasteryPositionIds(): Set<string> {
  return new Set(loadRecentMasteryPositionList());
}

export function recordRecentMasteryPositionIds(ids: string[]): void {
  try {
    const prev = loadRecentMasteryPositionList();
    const incoming = new Set(ids);
    const merged = [...prev.filter((id) => !incoming.has(id)), ...ids].slice(-120);
    localStorage.setItem(RECENT_QUIZ_KEY, JSON.stringify(merged));
  } catch {
    // ignore storage edge cases
  }
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function comparePriorityMeta(
  a: QuizPositionPriority | undefined,
  b: QuizPositionPriority | undefined,
): number {
  const af = a?.failCount ?? 0;
  const bf = b?.failCount ?? 0;
  if (af !== bf) return bf - af;
  const ao = a?.needsReview ? 1 : 0;
  const bo = b?.needsReview ? 1 : 0;
  if (ao !== bo) return bo - ao;
  const as = a?.masterySteps ?? 5;
  const bs = b?.masterySteps ?? 5;
  if (as !== bs) return as - bs;
  return (a?.lastPracticedAt ?? 0) - (b?.lastPracticedAt ?? 0);
}

export function buildRandomQuizItems(
  sources: Array<{ line: OpeningLine; startPly: number; endPly: number; chunkId?: string }>,
  maxCount: number,
  avoidRecentIds?: Set<string> | string[],
  priorityMap?: Map<string, QuizPositionPriority>,
): QuizPositionItem[] {
  const pool: QuizPositionItem[] = [];
  const indexByPosKey = new Map<string, number>();

  for (const src of sources) {
    const moves = src.line.rawMoves ?? src.line.plies;
    for (let ply = src.startPly; ply < src.endPly && ply < moves.length; ply++) {
      const isWhite = ply % 2 === 0;
      const isPlayer =
        (src.line.color === 'w' && isWhite) || (src.line.color === 'b' && !isWhite);
      if (!isPlayer) continue;
      if (ply <= 1 && src.endPly > 4) continue;

      const pos = getPositionAtPly(moves, ply);
      const posKey = pos.fen.split(' ').slice(0, 4).join(' ');
      const id = `${src.line.id}:${ply}`;
      const existingIdx = indexByPosKey.get(posKey);
      if (existingIdx !== undefined) {
        // Keep whichever source has higher priority (e.g., unresolved mistake or overdue chunk)
        if (priorityMap) {
          const existingItem = pool[existingIdx];
          if (comparePriorityMeta(priorityMap.get(id), priorityMap.get(existingItem.id)) < 0) {
            const prevPos = ply > 0 ? getPositionAtPly(moves, ply - 1) : undefined;
            const opponentLastMoveLabel =
              ply > 0
                ? `${formatMoveNumber(ply - 1)} ${toSpanishSan(moves[ply - 1].san)}`
                : undefined;
            pool[existingIdx] = {
              id,
              line: src.line,
              plyIndex: ply,
              sourceChunkId: src.chunkId,
              sourceRepertoireId: src.line.repertoireId,
              prevFen: prevPos?.fen,
              fen: pos.fen,
              lastMove: pos.lastMove,
              opponentLastMoveLabel,
              expectedSan: moves[ply].san,
              expectedEvalCp: moves[ply].evalCp,
            };
          }
        }
        continue;
      }

      const prevPos = ply > 0 ? getPositionAtPly(moves, ply - 1) : undefined;
      const opponentLastMoveLabel =
        ply > 0
          ? `${formatMoveNumber(ply - 1)} ${toSpanishSan(moves[ply - 1].san)}`
          : undefined;

      indexByPosKey.set(posKey, pool.length);
      pool.push({
        id,
        line: src.line,
        plyIndex: ply,
        sourceChunkId: src.chunkId,
        sourceRepertoireId: src.line.repertoireId,
        prevFen: prevPos?.fen,
        fen: pos.fen,
        lastMove: pos.lastMove,
        opponentLastMoveLabel,
        expectedSan: moves[ply].san,
        expectedEvalCp: moves[ply].evalCp,
      });
    }
  }

  if (pool.length === 0) return [];
  const target = Math.max(1, Math.min(maxCount, pool.length));

  // Dynamic recency window: never freeze/exhaust small pools (cap at 65% of available pool)
  const poolIdSet = new Set(pool.map((it) => it.id));
  const recentCap = Math.max(0, Math.min(pool.length - 1, Math.floor(pool.length * 0.65)));
  let recentWindow = new Set<string>();
  if (avoidRecentIds && recentCap > 0) {
    const ordered = Array.isArray(avoidRecentIds)
      ? avoidRecentIds
      : Array.from(avoidRecentIds);
    const relevant = ordered.filter((id) => poolIdSet.has(id));
    recentWindow = new Set(relevant.slice(-recentCap));
  }

  if (!priorityMap || priorityMap.size === 0) {
    if (recentWindow.size > 0) {
      const fresh = shuffleArray(pool.filter((item) => !recentWindow.has(item.id)));
      const seen = shuffleArray(pool.filter((item) => recentWindow.has(item.id)));
      return [...fresh, ...seen].slice(0, target);
    }
    return shuffleArray(pool).slice(0, target);
  }

  // Smart tiered prioritization with shuffle inside each tier for healthy variety:
  // 0) Unresolved mistakes (always surface first, ordered by failCount)
  // 1) Fresh + overdue (needsReview)
  // 2) Fresh + remaining (bucketed by mastery steps, then oldest lastPracticedAt)
  // 3) Recently seen fallback (overdue -> lowest mastery -> oldest practiced)
  const mistakesTier: QuizPositionItem[] = [];
  const freshDueTier: QuizPositionItem[] = [];
  const freshOtherTier: QuizPositionItem[] = [];
  const recentTier: QuizPositionItem[] = [];

  for (const item of shuffleArray(pool)) {
    const meta = priorityMap.get(item.id);
    if ((meta?.failCount ?? 0) > 0) {
      mistakesTier.push(item);
    } else if (!recentWindow.has(item.id)) {
      if (meta?.needsReview) freshDueTier.push(item);
      else freshOtherTier.push(item);
    } else {
      recentTier.push(item);
    }
  }

  mistakesTier.sort((a, b) => (priorityMap.get(b.id)?.failCount ?? 0) - (priorityMap.get(a.id)?.failCount ?? 0));
  freshDueTier.sort((a, b) => {
    const ma = priorityMap.get(a.id);
    const mb = priorityMap.get(b.id);
    const ba = Math.floor((ma?.masterySteps ?? 5) / 2);
    const bb = Math.floor((mb?.masterySteps ?? 5) / 2);
    if (ba !== bb) return ba - bb;
    return (ma?.lastPracticedAt ?? 0) - (mb?.lastPracticedAt ?? 0);
  });
  freshOtherTier.sort((a, b) => {
    const ma = priorityMap.get(a.id);
    const mb = priorityMap.get(b.id);
    const ba = Math.floor((ma?.masterySteps ?? 5) / 2);
    const bb = Math.floor((mb?.masterySteps ?? 5) / 2);
    if (ba !== bb) return ba - bb;
    return (ma?.lastPracticedAt ?? 0) - (mb?.lastPracticedAt ?? 0);
  });
  recentTier.sort((a, b) => comparePriorityMeta(priorityMap.get(a.id), priorityMap.get(b.id)));

  return [...mistakesTier, ...freshDueTier, ...freshOtherTier, ...recentTier].slice(0, target);
}
