import { parseLichessApiPuzzle } from '../data/lichessPuzzles';
import type {
  GameSyncState,
  ImportedGameRecord,
  LichessGameSummary,
  LichessProfile,
  LichessPuzzle,
} from '../types/chess';
import type { SyncProgressInfo } from './chessComService';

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

interface RawLichessNdjsonGame {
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
}

export function normalizeLichessGame(
  g: RawLichessNdjsonGame,
  lowerUser: string,
): ImportedGameRecord | null {
  if (!g.pgn || !g.moves || g.moves.trim().length < 5) return null;

  const whiteName = g.players?.white?.user?.name ?? 'Anónimo';
  const blackName = g.players?.black?.user?.name ?? 'Anónimo';
  const userColor: 'w' | 'b' = whiteName.toLowerCase() === lowerUser ? 'w' : 'b';

  let result: 'win' | 'loss' | 'draw' = 'draw';
  if (g.winner === 'white') result = userColor === 'w' ? 'win' : 'loss';
  else if (g.winner === 'black') result = userColor === 'b' ? 'win' : 'loss';

  const moveTokens = g.moves.trim().split(/\s+/);
  const movesCount = Math.ceil(moveTokens.length / 2);

  return {
    id: `lichess:${g.id}`,
    source: 'lichess',
    username: lowerUser,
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
    openingMovesSan: moveTokens.slice(0, 24).join(' '),
    movesCount,
  };
}

/**
 * Streams and incrementally syncs ALL standard games for a Lichess user in NDJSON format.
 * - Subsequent syncs automatically send `since=<newestGameAt + 1>` so ONLY new games are fetched.
 * - First sync streams full history newest-first, persisting in batches of 50 to IndexedDB!
 */
export async function syncLichessGames(
  username: string,
  prevSync: GameSyncState | undefined,
  options: {
    maxGames?: number;
    signal?: AbortSignal;
    onBatch: (games: ImportedGameRecord[]) => Promise<void>;
    onProgress?: (info: SyncProgressInfo) => void;
  },
): Promise<{ totalFetched: number; newestGameAt: number }> {
  const clean = username.trim();
  const lower = clean.toLowerCase();
  if (!clean) return { totalFetched: 0, newestGameAt: prevSync?.newestGameAt ?? 0 };

  const params = new URLSearchParams({
    pgnInJson: 'true',
    opening: 'true',
    clocks: 'false',
    evals: 'false',
    perfType: 'ultraBullet,bullet,blitz,rapid,classical,correspondence',
  });

  if (prevSync && prevSync.newestGameAt > 0) {
    params.set('since', String(prevSync.newestGameAt + 1));
  }
  if (options.maxGames && options.maxGames > 0) {
    params.set('max', String(options.maxGames));
  }

  options.onProgress?.({
    platform: 'lichess',
    fetchedGames: 0,
    currentStep: 0,
    totalSteps: 0,
    statusLabel:
      prevSync && prevSync.newestGameAt > 0
        ? 'Lichess · comprobando partidas nuevas...'
        : 'Lichess · descargando historial completo...',
  });

  const url = `${LICHESS_BASE}/games/user/${encodeURIComponent(clean)}?${params.toString()}`;
  const res = await fetch(url, {
    headers: { Accept: 'application/x-ndjson' },
    signal: options.signal,
  });

  if (!res.ok) {
    throw new Error(`No se pudieron descargar las partidas de ${clean} (HTTP ${res.status}).`);
  }

  let totalFetched = 0;
  let newestGameAt = prevSync?.newestGameAt ?? 0;
  let batch: ImportedGameRecord[] = [];

  const flushBatch = async () => {
    if (batch.length === 0) return;
    const toSave = batch;
    batch = [];
    await options.onBatch(toSave);
    options.onProgress?.({
      platform: 'lichess',
      fetchedGames: totalFetched,
      currentStep: totalFetched,
      totalSteps: 0,
      statusLabel: `Lichess · ${totalFetched} partidas guardadas en el dispositivo`,
    });
  };

  const processLine = async (rawLine: string) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;
    try {
      const parsed = JSON.parse(trimmed) as RawLichessNdjsonGame;
      const g = normalizeLichessGame(parsed, lower);
      if (g) {
        totalFetched += 1;
        if (g.createdAt > newestGameAt) newestGameAt = g.createdAt;
        batch.push(g);
        if (batch.length >= 50) {
          await flushBatch();
        }
      }
    } catch {
      // Skip malformed line
    }
  };

  if (res.body && typeof res.body.getReader === 'function') {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    try {
      while (true) {
        if (options.signal?.aborted) {
          await reader.cancel();
          break;
        }
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          await processLine(line);
        }
      }
      if (buffer.trim()) {
        await processLine(buffer);
      }
    } finally {
      await flushBatch();
    }
  } else {
    const text = await res.text();
    for (const line of text.split('\n')) {
      if (options.signal?.aborted) break;
      await processLine(line);
    }
    await flushBatch();
  }

  return { totalFetched, newestGameAt };
}

/**
 * Legacy helper returning recent Lichess games as LichessGameSummary[].
 */
export async function fetchLichessRecentGames(
  username: string,
  max = 25,
): Promise<LichessGameSummary[]> {
  const out: LichessGameSummary[] = [];
  await syncLichessGames(username, undefined, {
    maxGames: max,
    onBatch: async (batch) => {
      for (const g of batch) {
        out.push({
          id: g.id,
          url: g.url,
          speed: g.speed,
          rated: g.rated,
          createdAt: g.createdAt,
          whiteName: g.whiteName,
          whiteRating: g.whiteRating,
          blackName: g.blackName,
          blackRating: g.blackRating,
          userColor: g.userColor,
          result: g.result,
          openingName: g.openingName,
          openingEco: g.openingEco,
          pgn: g.pgn,
          movesCount: g.movesCount,
        });
      }
    },
  });
  return out;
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
