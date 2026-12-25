import { parseLichessApiPuzzle } from '../data/lichessPuzzles';
import type { LichessGameSummary, LichessProfile, LichessPuzzle } from '../types/chess';

const LICHESS_BASE = 'https://lichess.org/api';

/**
 * Fetches a public Lichess user profile (no API token required).
 */
export async function fetchLichessProfile(username: string): Promise<LichessProfile> {
  const clean = username.trim();
  if (!clean) throw new Error('Introduce un nombre de usuario de Lichess.');

  const res = await fetch(`${LICHESS_BASE}/user/${encodeURIComponent(clean)}`, {
    headers: { Accept: 'application/json' },
  });

  if (res.status === 404) {
    throw new Error(`No existe ningún usuario de Lichess llamado "${clean}".`);
  }
  if (!res.ok) {
    throw new Error(`Error al conectar con Lichess (HTTP ${res.status}).`);
  }

  const data = (await res.json()) as {
    username: string;
    perfs?: {
      rapid?: { rating?: number; games?: number };
      blitz?: { rating?: number; games?: number };
      bullet?: { rating?: number; games?: number };
      classical?: { rating?: number; games?: number };
      puzzle?: { rating?: number; games?: number };
    };
    count?: { all?: number };
  };

  const rapid = data.perfs?.rapid?.rating;
  const blitz = data.perfs?.blitz?.rating;
  const classical = data.perfs?.classical?.rating;
  const bullet = data.perfs?.bullet?.rating;
  const primaryElo = rapid ?? blitz ?? classical ?? bullet ?? 1500;

  return {
    username: data.username,
    primaryElo,
    rapidElo: rapid,
    blitzElo: blitz,
    bulletElo: bullet,
    classicalElo: classical,
    puzzleElo: data.perfs?.puzzle?.rating,
    totalGames: data.count?.all,
    linkedAt: Date.now(),
  };
}

/**
 * Fetches recent public standard games of a Lichess user in NDJSON format with full PGN and opening names.
 */
export async function fetchLichessRecentGames(
  username: string,
  max = 25,
): Promise<LichessGameSummary[]> {
  const clean = username.trim();
  if (!clean) return [];

  const url = `${LICHESS_BASE}/games/user/${encodeURIComponent(clean)}?max=${max}&pgnInJson=true&opening=true&clocks=false&evals=false&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence`;
  const res = await fetch(url, {
    headers: { Accept: 'application/x-ndjson' },
  });

  if (!res.ok) {
    throw new Error(`No se pudieron descargar las partidas de ${clean} (HTTP ${res.status}).`);
  }

  const text = await res.text();
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const lowerUser = clean.toLowerCase();
  const games: LichessGameSummary[] = [];

  for (const line of lines) {
    try {
      const g = JSON.parse(line) as {
        id: string;
        rated?: boolean;
        speed?: string;
        createdAt?: number;
        winner?: 'white' | 'black';
        moves?: string;
        pgn?: string;
        opening?: { eco?: string; name?: string };
        players?: {
          white?: { user?: { name?: string }; rating?: number };
          black?: { user?: { name?: string }; rating?: number };
        };
      };

      if (!g.pgn || !g.moves || g.moves.trim().length < 5) continue;

      const whiteName = g.players?.white?.user?.name ?? 'Anónimo';
      const blackName = g.players?.black?.user?.name ?? 'Anónimo';
      const userColor: 'w' | 'b' = whiteName.toLowerCase() === lowerUser ? 'w' : 'b';

      let result: 'win' | 'loss' | 'draw' = 'draw';
      if (g.winner === 'white') result = userColor === 'w' ? 'win' : 'loss';
      else if (g.winner === 'black') result = userColor === 'b' ? 'win' : 'loss';

      const movesCount = Math.ceil(g.moves.trim().split(/\s+/).length / 2);

      games.push({
        id: g.id,
        url: `https://lichess.org/${g.id}`,
        speed: g.speed ?? 'rapid',
        rated: Boolean(g.rated),
        createdAt: g.createdAt ?? Date.now(),
        whiteName,
        whiteRating: g.players?.white?.rating,
        blackName,
        blackRating: g.players?.black?.rating,
        userColor,
        result,
        openingName: g.opening?.name ?? 'Apertura sin clasificar',
        openingEco: g.opening?.eco ?? '',
        pgn: g.pgn,
        movesCount,
      });
    } catch {
      // Skip malformed line
    }
  }

  return games;
}

/**
 * Fetches today's official Lichess Daily Puzzle live.
 */
export async function fetchLichessDailyPuzzle(): Promise<LichessPuzzle | null> {
  try {
    const res = await fetch(`${LICHESS_BASE}/puzzle/daily`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return parseLichessApiPuzzle(data);
  } catch {
    return null;
  }
}

/**
 * Fetches a fresh batch of live authentic puzzles from Lichess.org for any theme angle.
 */
export async function fetchLichessLiveBatch(
  angle = 'mix',
  nb = 12,
): Promise<LichessPuzzle[]> {
  try {
    const res = await fetch(
      `${LICHESS_BASE}/puzzle/batch/${encodeURIComponent(angle)}?nb=${nb}`,
      { headers: { Accept: 'application/json' } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { puzzles?: unknown[] };
    const out: LichessPuzzle[] = [];
    for (const item of data.puzzles ?? []) {
      const parsed = parseLichessApiPuzzle(
        item as Parameters<typeof parseLichessApiPuzzle>[0],
        angle,
      );
      if (parsed) out.push(parsed);
    }
    return out;
  } catch {
    return [];
  }
}
