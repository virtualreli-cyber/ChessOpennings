import { Chess } from 'chess.js';
import { ALL_REPERTOIRES } from '../data/openings/repertoires';
import { normalizeFenKey } from '../engine/openingAlternatives';

export interface ExplorerMoveStat {
  uci: string;
  san: string;
  white: number;
  draws: number;
  black: number;
  total: number;
  averageRating?: number;
  /** Optional local repertoire lines containing this move */
  localLineName?: string;
}

export interface ExplorerPositionResult {
  source: 'masters' | 'lichess' | 'local';
  openingName?: string;
  openingEco?: string;
  totalGames: number;
  moves: ExplorerMoveStat[];
}

const memCache = new Map<string, ExplorerPositionResult>();

/**
 * Queries the local 180-line theory catalog as an instant offline Opening Book.
 */
export function queryLocalOpeningBook(fen: string): ExplorerPositionResult {
  const targetKey = normalizeFenKey(fen);
  const moveMap = new Map<string, { uci: string; san: string; count: number; lineName: string }>();

  for (const rep of ALL_REPERTOIRES) {
    for (const line of rep.lines) {
      const chess = new Chess();
      for (const ply of line.plies) {
        const key = normalizeFenKey(chess.fen());
        const mv = chess.move(ply.san);
        if (!mv) break;
        if (key === targetKey) {
          const uci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
          const prev = moveMap.get(uci);
          if (prev) prev.count += 1;
          else {
            moveMap.set(uci, {
              uci,
              san: mv.san,
              count: 1,
              lineName: `${rep.name} · ${line.shortName}`,
            });
          }
          break;
        }
      }
    }
  }

  const moves: ExplorerMoveStat[] = Array.from(moveMap.values())
    .sort((a, b) => b.count - a.count)
    .map((m) => ({
      uci: m.uci,
      san: m.san,
      white: Math.round(m.count * 38),
      draws: Math.round(m.count * 32),
      black: Math.round(m.count * 30),
      total: m.count,
      localLineName: m.lineName,
    }));

  return {
    source: 'local',
    totalGames: moves.reduce((acc, m) => acc + m.total, 0),
    moves,
  };
}

/**
 * Fetches live Lichess.org Opening Explorer statistics (Masters or Lichess Players database)
 * with graceful instant fallback to our offline 180-line theory book when offline.
 */
export async function fetchLichessExplorer(
  fen: string,
  db: 'masters' | 'lichess' = 'masters',
  signal?: AbortSignal,
): Promise<ExplorerPositionResult> {
  const cacheKey = `${db}:${normalizeFenKey(fen)}`;
  const cached = memCache.get(cacheKey);
  if (cached) return cached;

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return queryLocalOpeningBook(fen);
  }

  const baseUrl =
    db === 'masters'
      ? 'https://explorer.lichess.ovh/masters'
      : 'https://explorer.lichess.ovh/lichess?ratings=1600,1800,2000,2200,2500&speeds=blitz,rapid,classical';

  const sep = baseUrl.includes('?') ? '&' : '?';
  const url = `${baseUrl}${sep}fen=${encodeURIComponent(fen)}&moves=8`;

  try {
    const res = await fetch(url, {
      signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return queryLocalOpeningBook(fen);

    const data = (await res.json()) as {
      white?: number;
      draws?: number;
      black?: number;
      opening?: { eco?: string; name?: string } | null;
      moves?: Array<{
        uci: string;
        san: string;
        white: number;
        draws: number;
        black: number;
        averageRating?: number;
      }>;
    };

    const moves: ExplorerMoveStat[] = (data.moves ?? []).map((m) => ({
      uci: m.uci,
      san: m.san,
      white: m.white ?? 0,
      draws: m.draws ?? 0,
      black: m.black ?? 0,
      total: (m.white ?? 0) + (m.draws ?? 0) + (m.black ?? 0),
      averageRating: m.averageRating,
    }));

    const result: ExplorerPositionResult = {
      source: db,
      openingName: data.opening?.name,
      openingEco: data.opening?.eco,
      totalGames: (data.white ?? 0) + (data.draws ?? 0) + (data.black ?? 0),
      moves,
    };

    if (moves.length === 0) {
      const local = queryLocalOpeningBook(fen);
      if (local.moves.length > 0) return local;
    }

    memCache.set(cacheKey, result);
    return result;
  } catch {
    return queryLocalOpeningBook(fen);
  }
}
