import { formatMoveNumber, getPositionAtPly, toSpanishSan } from './chessNotation';
import type { OpeningLine } from '../types/chess';

export interface QuizPositionItem {
  id: string;
  line: OpeningLine;
  plyIndex: number;
  prevFen?: string;
  fen: string;
  lastMove?: [string, string];
  opponentLastMoveLabel?: string;
  expectedSan: string;
  expectedEvalCp: number;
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
    prevFen: prevPos?.fen,
    fen: pos.fen,
    lastMove: pos.lastMove,
    opponentLastMoveLabel,
    expectedSan: moves[plyIndex].san,
    expectedEvalCp: moves[plyIndex].evalCp,
  };
}

const RECENT_QUIZ_KEY = 'chessopennings_recent_mastery_ids_v1';

export function loadRecentMasteryPositionIds(): Set<string> {
  try {
    const raw = localStorage.getItem(RECENT_QUIZ_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

export function recordRecentMasteryPositionIds(ids: string[]): void {
  try {
    const prev = Array.from(loadRecentMasteryPositionIds());
    const merged = [...prev.filter((id) => !ids.includes(id)), ...ids].slice(-120);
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

export function buildRandomQuizItems(
  sources: Array<{ line: OpeningLine; startPly: number; endPly: number }>,
  maxCount: number,
  avoidRecentIds?: Set<string>,
): QuizPositionItem[] {
  const pool: QuizPositionItem[] = [];
  const seenPositionKeys = new Set<string>();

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
      if (seenPositionKeys.has(posKey)) continue;
      seenPositionKeys.add(posKey);

      const prevPos = ply > 0 ? getPositionAtPly(moves, ply - 1) : undefined;
      const opponentLastMoveLabel =
        ply > 0
          ? `${formatMoveNumber(ply - 1)} ${toSpanishSan(moves[ply - 1].san)}`
          : undefined;

      pool.push({
        id: `${src.line.id}:${ply}`,
        line: src.line,
        plyIndex: ply,
        prevFen: prevPos?.fen,
        fen: pos.fen,
        lastMove: pos.lastMove,
        opponentLastMoveLabel,
        expectedSan: moves[ply].san,
        expectedEvalCp: moves[ply].evalCp,
      });
    }
  }

  const target = Math.max(1, Math.min(maxCount, pool.length));
  if (avoidRecentIds && avoidRecentIds.size > 0) {
    const fresh = shuffleArray(pool.filter((item) => !avoidRecentIds.has(item.id)));
    const seen = shuffleArray(pool.filter((item) => avoidRecentIds.has(item.id)));
    return [...fresh, ...seen].slice(0, target);
  }

  return shuffleArray(pool).slice(0, target);
}
