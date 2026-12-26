import { Chess } from 'chess.js';
import { stockfish } from './stockfishService';
import { formatEval, toSpanishSan } from './chessNotation';
import type {
  AnalyzedGameRecord,
  AnalyzedMove,
  ImportedGameRecord,
  LichessGameSummary,
  MoveClassification,
  PieceColor,
} from '../types/chess';

export function evalToWinPercent(
  scoreCpWhite: number,
  mateWhite: number | null,
  perspective: PieceColor,
): number {
  const sign = perspective === 'w' ? 1 : -1;
  if (mateWhite !== null) {
    const signedMate = mateWhite * sign;
    return signedMate >= 0 ? 100 : 0;
  }
  const signedCp = Math.max(-1500, Math.min(1500, scoreCpWhite * sign));
  const win = 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * signedCp)) - 1);
  return Math.max(0, Math.min(100, win));
}

export function moveAccuracyFromLoss(winPercentLoss: number): number {
  const loss = Math.max(0, winPercentLoss);
  const acc = 103.1668 * Math.exp(-0.04354 * loss) - 3.1669;
  return Math.max(0, Math.min(100, acc));
}

export function classifyAnalyzedMove(params: {
  ply: number;
  winPercentLoss: number;
  isTopMove: boolean;
  allowsForcedMate: boolean;
  missedForcedMate: boolean;
  isSacrificeOrTactical?: boolean;
  winAfter?: number;
}): MoveClassification {
  const {
    ply,
    winPercentLoss,
    isTopMove,
    allowsForcedMate,
    missedForcedMate,
    isSacrificeOrTactical = false,
    winAfter = 50,
  } = params;
  if (allowsForcedMate) return 'blunder';
  if (missedForcedMate && winPercentLoss > 18) return 'blunder';
  if (ply <= 8 && winPercentLoss <= 3.5) return 'book';
  if (isTopMove && isSacrificeOrTactical && winAfter >= 58) return 'brilliant';
  if (isTopMove || winPercentLoss <= 2.2) return 'best';
  if (isSacrificeOrTactical && winPercentLoss <= 6.5) return 'interesting';
  if (winPercentLoss <= 7.5) return 'good';
  if (winPercentLoss <= 14.0) return 'inaccuracy';
  if (winPercentLoss <= 23.0) return 'mistake';
  return 'blunder';
}

function emptyCounts(): Record<MoveClassification, number> {
  return {
    book: 0,
    brilliant: 0,
    only_move: 0,
    best: 0,
    interesting: 0,
    good: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0,
  };
}

function uciToSingleSan(fen: string, uci: string): string {
  if (!uci || uci.length < 4) return '';
  try {
    const c = new Chess(fen);
    const mv = c.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
    });
    return mv ? mv.san : '';
  } catch {
    return '';
  }
}

function buildMoveCoachNote(
  classification: MoveClassification,
  san: string,
  bestSan: string,
  evalAfterCp: number,
  mateAfter: number | null,
): string {
  const spSan = toSpanishSan(san);
  const spBest = toSpanishSan(bestSan);
  const ev = formatEval(evalAfterCp, mateAfter);

  switch (classification) {
    case 'book':
      return `${spSan} es teoría sólida de apertura (${ev}).`;
    case 'brilliant':
      return `¡Brillante (!!)! ${spSan} es un recurso táctico de élite (${ev}).`;
    case 'best':
    case 'only_move':
      return `¡Excelente (!)! ${spSan} es la mejor jugada de Stockfish 19 (${ev}).`;
    case 'interesting':
      return `Jugada interesante (!?): ${spSan} plantea problemas prácticos (${ev}).${spBest && spBest !== spSan ? ` Stockfish prefería ${spBest}.` : ''}`;
    case 'good':
      return `${spSan} es una buena jugada práctica (${ev}).${spBest && spBest !== spSan ? ` Stockfish prefería ligeramente ${spBest}.` : ''}`;
    case 'inaccuracy':
      return `Imprecisión (?!): ${spSan} pierde algo de precisión (${ev}). Era mejor ${spBest || 'la línea del motor'}.`;
    case 'mistake':
      return `Error (?): ${spSan} cede ventaja importante (${ev}). La mejor continuación era ${spBest}.`;
    case 'blunder':
      return `Error grave (??): ${spSan} cambia drásticamente la partida (${ev}). Había que jugar ${spBest}.`;
  }
}

/**
 * Full deterministic move-by-move game analysis powered by local Stockfish 19 NNUE.
 * Supports both Lichess.org and Chess.com PGNs cleanly.
 */
export async function analyzeLichessGameWithStockfish(
  game: ImportedGameRecord | LichessGameSummary,
  options: {
    depth?: number;
    onProgress?: (current: number, total: number) => void;
    signal?: AbortSignal;
  } = {},
): Promise<AnalyzedGameRecord> {
  const depth = options.depth ?? 12;
  const loader = new Chess();
  try {
    loader.loadPgn(game.pgn);
  } catch {
    // Strip Chess.com clock annotations or exotic headers and retry cleanly
    const cleanedPgn = game.pgn.replace(/\{[^}]*\}/g, ' ').replace(/\r\n/g, '\n');
    loader.loadPgn(cleanedPgn);
  }
  const history = loader.history({ verbose: true });

  const replay = new Chess();
  const positions: Array<{
    ply: number;
    color: PieceColor;
    san: string;
    uci: string;
    fenBefore: string;
    fenAfter: string;
  }> = [];

  for (let i = 0; i < history.length; i++) {
    const h = history[i];
    const fenBefore = replay.fen();
    const mv = replay.move(h.san);
    if (!mv) break;
    positions.push({
      ply: i + 1,
      color: mv.color,
      san: mv.san,
      uci: `${mv.from}${mv.to}${mv.promotion ?? ''}`,
      fenBefore,
      fenAfter: replay.fen(),
    });
  }

  // Evaluate each position FEN sequentially with Stockfish 19 (reusing eval(fenAfter) as next eval(fenBefore)!)
  const totalSteps = positions.length + 1;
  options.onProgress?.(0, totalSteps);

  const evals: Array<{ scoreCp: number; mate: number | null; bestMove: string }> = [];
  const startFen = positions[0]?.fenBefore ?? new Chess().fen();

  if (options.signal?.aborted) throw new Error('Análisis cancelado');
  const firstRes = await stockfish.analyzePosition(startFen, { depth, multiPv: 1 });
  evals.push({ scoreCp: firstRes.scoreCp, mate: firstRes.mate, bestMove: firstRes.bestMove });
  options.onProgress?.(1, totalSteps);

  for (let i = 0; i < positions.length; i++) {
    if (options.signal?.aborted) throw new Error('Análisis cancelado');
    const res = await stockfish.analyzePosition(positions[i].fenAfter, { depth, multiPv: 1 });
    evals.push({ scoreCp: res.scoreCp, mate: res.mate, bestMove: res.bestMove });
    options.onProgress?.(i + 2, totalSteps);
  }

  const analyzedMoves: AnalyzedMove[] = [];
  const whiteCounts = emptyCounts();
  const blackCounts = emptyCounts();

  for (let i = 0; i < positions.length; i++) {
    const pos = positions[i];
    const before = evals[i];
    const after = evals[i + 1];

    const winBefore = evalToWinPercent(before.scoreCp, before.mate, pos.color);
    const winAfter = evalToWinPercent(after.scoreCp, after.mate, pos.color);
    const winLoss = Math.max(0, Number((winBefore - winAfter).toFixed(2)));

    const isTopMove = before.bestMove === pos.uci;
    const allowsForcedMate =
      after.mate !== null &&
      ((pos.color === 'w' && after.mate < 0) || (pos.color === 'b' && after.mate > 0)) &&
      before.mate === null;
    const missedForcedMate =
      before.mate !== null &&
      ((pos.color === 'w' && before.mate > 0) || (pos.color === 'b' && before.mate < 0)) &&
      after.mate === null;

    const isSacrificeOrTactical =
      pos.san.includes('+') || pos.san.includes('#') || pos.san.includes('x');

    const classification = classifyAnalyzedMove({
      ply: pos.ply,
      winPercentLoss: winLoss,
      isTopMove,
      allowsForcedMate,
      missedForcedMate,
      isSacrificeOrTactical,
      winAfter,
    });

    if (pos.color === 'w') whiteCounts[classification] += 1;
    else blackCounts[classification] += 1;

    const bestSan = uciToSingleSan(pos.fenBefore, before.bestMove);
    const coachNote = buildMoveCoachNote(
      classification,
      pos.san,
      bestSan,
      after.scoreCp,
      after.mate,
    );

    analyzedMoves.push({
      ply: pos.ply,
      color: pos.color,
      san: pos.san,
      uci: pos.uci,
      fenBefore: pos.fenBefore,
      fenAfter: pos.fenAfter,
      evalBeforeCp: before.scoreCp,
      mateBefore: before.mate,
      evalAfterCp: after.scoreCp,
      mateAfter: after.mate,
      bestMoveUci: before.bestMove,
      bestMoveSan: bestSan,
      winPercentLoss: winLoss,
      classification,
      coachNote,
    });
  }

  const calcAcc = (color: PieceColor): number => {
    const subset = analyzedMoves.filter((m) => m.color === color);
    if (subset.length === 0) return 100;
    const avg = subset.reduce((s, m) => s + moveAccuracyFromLoss(m.winPercentLoss), 0) / subset.length;
    return Math.round(avg * 10) / 10;
  };

  return {
    id: game.id,
    source: 'source' in game ? game.source : 'lichess',
    whiteName: game.whiteName,
    whiteRating: game.whiteRating,
    blackName: game.blackName,
    blackRating: game.blackRating,
    userColor: game.userColor,
    result: game.result,
    openingName: game.openingName,
    openingEco: game.openingEco,
    pgn: game.pgn,
    whiteAccuracy: calcAcc('w'),
    blackAccuracy: calcAcc('b'),
    whiteCounts,
    blackCounts,
    moves: analyzedMoves,
    analyzedAt: Date.now(),
    depth,
  };
}
