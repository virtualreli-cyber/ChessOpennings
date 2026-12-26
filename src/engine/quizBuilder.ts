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

export function buildRandomQuizItems(
  sources: Array<{ line: OpeningLine; startPly: number; endPly: number }>,
  maxCount: number,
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
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, Math.max(1, Math.min(maxCount, shuffled.length)));
}
