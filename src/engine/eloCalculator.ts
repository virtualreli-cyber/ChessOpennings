import type { ChessComProfile, LichessProfile } from '../types/chess';

export interface RecommendedSparringElo {
  elo: number;
  sourceLabel: string;
  lichessAvg: number | null;
  chessComAvg: number | null;
}

function meanOfValid(values: Array<number | undefined>): number | null {
  const valid = values.filter((v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 300 && v <= 3500);
  if (valid.length === 0) return null;
  return Math.round(valid.reduce((s, v) => s + v, 0) / valid.length);
}

/**
 * Computes the user's natural default Sparring Elo against Stockfish 19 by averaging
 * their live ratings from Chess.com and Lichess so they train against an equal opponent.
 * - Uses Rapid / Blitz / Classical (or Daily) averages per platform (fallback primaryElo).
 * - Averages both platforms when both are linked; otherwise uses whichever is linked.
 * - Rounded cleanly to the nearest 50 Elo within Stockfish's realistic UCI range [800..2600].
 */
export function computeRecommendedSparringElo(
  lichessProfile: LichessProfile | null | undefined,
  chessComProfile: ChessComProfile | null | undefined,
): RecommendedSparringElo {
  const lichessAvg = lichessProfile
    ? (meanOfValid([
        lichessProfile.rapidElo,
        lichessProfile.blitzElo,
        lichessProfile.classicalElo,
      ]) ?? meanOfValid([lichessProfile.primaryElo]))
    : null;

  const chessComAvg = chessComProfile
    ? (meanOfValid([
        chessComProfile.rapidElo,
        chessComProfile.blitzElo,
        chessComProfile.dailyElo,
      ]) ?? meanOfValid([chessComProfile.primaryElo]))
    : null;

  let rawTarget = 1400;
  let sourceLabel = 'Nivel club por defecto';

  if (lichessAvg !== null && chessComAvg !== null) {
    rawTarget = Math.round((lichessAvg + chessComAvg) / 2);
    sourceLabel = `Media Lichess (${lichessAvg}) y Chess.com (${chessComAvg})`;
  } else if (lichessAvg !== null) {
    rawTarget = lichessAvg;
    sourceLabel = `Tu media de Lichess (${lichessAvg})`;
  } else if (chessComAvg !== null) {
    rawTarget = chessComAvg;
    sourceLabel = `Tu media de Chess.com (${chessComAvg})`;
  }

  const rounded50 = Math.round(rawTarget / 50) * 50;
  const clamped = Math.max(800, Math.min(2600, rounded50));

  return {
    elo: clamped,
    sourceLabel,
    lichessAvg,
    chessComAvg,
  };
}
