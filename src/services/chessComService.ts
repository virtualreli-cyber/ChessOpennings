import type { ChessComProfile, GameSyncState, ImportedGameRecord, PieceColor } from '../types/chess';

const CHESSCOM_BASE = 'https://api.chess.com/pub';

/**
 * Extracts a clean opening name and ECO code from a Chess.com PGN string and/or ECOUrl.
 */
export function parseChessComOpening(
  pgn: string,
  ecoUrlField?: string,
): { openingEco: string; openingName: string } {
  const ecoMatch = pgn.match(/\[ECO\s+"([^"]+)"\]/);
  const openingTagMatch = pgn.match(/\[Opening\s+"([^"]+)"\]/);
  const ecoUrlMatch = ecoUrlField || pgn.match(/\[ECOUrl\s+"([^"]+)"\]/)?.[1] || '';

  const openingEco = ecoMatch?.[1]?.trim() ?? '';

  if (openingTagMatch?.[1]?.trim()) {
    return { openingEco, openingName: openingTagMatch[1].trim() };
  }

  if (ecoUrlMatch) {
    const slug = ecoUrlMatch.split('/openings/')[1]?.split('?')[0] ?? '';
    if (slug) {
      // Trim trailing move sequence like "-3...Bf5-4.h4"
      const cleaned = slug
        .replace(/-\d+\.{1,3}[A-Za-z0-9+#=-].*$/, '')
        .replace(/-/g, ' ')
        .trim();
      if (cleaned.length >= 3) {
        return { openingEco, openingName: cleaned };
      }
    }
  }

  return { openingEco, openingName: openingEco ? `Apertura ${openingEco}` : 'Apertura sin clasificar' };
}

/**
 * Fast regex extraction of the first N SAN half-moves from a raw PGN string
 * (strips headers, clock comments `{...}`, NAGs, move numbers, and result tokens).
 */
export function extractOpeningMovesSanFromPgn(pgn: string, maxPlies = 24): {
  openingMovesSan: string;
  totalPlies: number;
} {
  // Remove PGN header lines `[Tag "Value"]`
  const body = pgn
    .replace(/^\[[^\]]*\]\s*$/gm, ' ')
    .replace(/\{[^}]*\}/g, ' ') // strip {[%clk ...]} comments
    .replace(/\([^)]*\)/g, ' ') // strip variations if any
    .replace(/\$\d+/g, ' ')
    .replace(/\d+\.{1,3}/g, ' ') // strip move numbers like 1. or 3...
    .replace(/\b(1-0|0-1|1\/2-1\/2|\*)\b/g, ' ')
    .trim();

  if (!body) return { openingMovesSan: '', totalPlies: 0 };
  const tokens = body.split(/\s+/).filter(Boolean);
  return {
    openingMovesSan: tokens.slice(0, maxPlies).join(' '),
    totalPlies: tokens.length,
  };
}

/**
 * Fetches public Chess.com player profile + ratings (no API token required).
 */
export async function fetchChessComProfile(username: string): Promise<ChessComProfile> {
  const clean = username.trim();
  if (!clean) throw new Error('Introduce un nombre de usuario de Chess.com.');
  const lower = clean.toLowerCase();

  // Chess.com PubAPI recommends strictly serial requests (unlimited serial vs 429 on parallel bursts)
  const profileRes = await fetchWithRetry(`${CHESSCOM_BASE}/player/${encodeURIComponent(lower)}`);
  if (profileRes.status === 404) {
    throw new Error(`No existe ningún usuario de Chess.com llamado "${clean}".`);
  }
  if (!profileRes.ok) {
    throw new Error(`Error al conectar con Chess.com (HTTP ${profileRes.status}).`);
  }

  const statsRes = await fetchWithRetry(`${CHESSCOM_BASE}/player/${encodeURIComponent(lower)}/stats`);

  const profileData = (await profileRes.json()) as {
    username?: string;
    avatar?: string;
  };

  let rapidElo: number | undefined;
  let blitzElo: number | undefined;
  let bulletElo: number | undefined;
  let dailyElo: number | undefined;
  let puzzleElo: number | undefined;
  let totalGames = 0;

  if (statsRes.ok) {
    const stats = (await statsRes.json()) as {
      chess_rapid?: { last?: { rating?: number }; record?: { win?: number; loss?: number; draw?: number } };
      chess_blitz?: { last?: { rating?: number }; record?: { win?: number; loss?: number; draw?: number } };
      chess_bullet?: { last?: { rating?: number }; record?: { win?: number; loss?: number; draw?: number } };
      chess_daily?: { last?: { rating?: number }; record?: { win?: number; loss?: number; draw?: number } };
      tactics?: { highest?: { rating?: number } };
    };

    rapidElo = stats.chess_rapid?.last?.rating;
    blitzElo = stats.chess_blitz?.last?.rating;
    bulletElo = stats.chess_bullet?.last?.rating;
    dailyElo = stats.chess_daily?.last?.rating;
    puzzleElo = stats.tactics?.highest?.rating;

    for (const bucket of [stats.chess_rapid, stats.chess_blitz, stats.chess_bullet, stats.chess_daily]) {
      if (bucket?.record) {
        totalGames +=
          (bucket.record.win ?? 0) + (bucket.record.loss ?? 0) + (bucket.record.draw ?? 0);
      }
    }
  }

  const primaryElo = rapidElo ?? blitzElo ?? bulletElo ?? dailyElo ?? 1200;

  return {
    username: profileData.username ?? clean,
    avatar: profileData.avatar,
    primaryElo,
    rapidElo,
    blitzElo,
    bulletElo,
    dailyElo,
    puzzleElo,
    totalGames: totalGames > 0 ? totalGames : undefined,
    linkedAt: Date.now(),
  };
}

interface RawChessComGame {
  url?: string;
  uuid?: string;
  pgn?: string;
  time_class?: string;
  rated?: boolean;
  rules?: string;
  end_time?: number;
  eco?: string;
  white?: { username?: string; rating?: number; result?: string };
  black?: { username?: string; rating?: number; result?: string };
}

function mapChessComResult(rawResult?: string): 'win' | 'loss' | 'draw' {
  if (!rawResult) return 'draw';
  if (rawResult === 'win') return 'win';
  const draws = new Set([
    'agreed',
    'repetition',
    'stalemate',
    'insufficient',
    '50move',
    'timevsinsufficient',
  ]);
  return draws.has(rawResult) ? 'draw' : 'loss';
}

export function normalizeChessComGame(
  raw: RawChessComGame,
  lowerUser: string,
): ImportedGameRecord | null {
  if (raw.rules && raw.rules !== 'chess') return null; // standard chess only
  if (!raw.pgn || raw.pgn.trim().length < 20) return null;

  const { openingMovesSan, totalPlies } = extractOpeningMovesSanFromPgn(raw.pgn, 24);
  if (totalPlies < 2) return null;

  const whiteName = raw.white?.username ?? 'Anónimo';
  const blackName = raw.black?.username ?? 'Anónimo';
  const userColor: PieceColor = whiteName.toLowerCase() === lowerUser ? 'w' : 'b';
  const userSide = userColor === 'w' ? raw.white : raw.black;
  const result = mapChessComResult(userSide?.result);

  const { openingEco, openingName } = parseChessComOpening(raw.pgn, raw.eco);
  const rawId =
    raw.uuid ||
    raw.url?.split('/').filter(Boolean).pop() ||
    `${raw.end_time ?? Date.now()}-${whiteName}-${blackName}`;

  return {
    id: `chesscom:${rawId}`,
    source: 'chesscom',
    username: lowerUser,
    url: raw.url ?? 'https://www.chess.com',
    speed: raw.time_class ?? 'rapid',
    rated: Boolean(raw.rated),
    createdAt: (raw.end_time ?? Math.floor(Date.now() / 1000)) * 1000,
    whiteName,
    whiteRating: raw.white?.rating,
    blackName,
    blackRating: raw.black?.rating,
    userColor,
    result,
    openingName,
    openingEco,
    pgn: raw.pgn,
    openingMovesSan,
    movesCount: Math.ceil(totalPlies / 2),
  };
}

function getCurrentMonthArchiveSuffix(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  return `/${y}/${m}`;
}

async function fetchWithRetry(url: string, signal?: AbortSignal): Promise<Response> {
  let attempt = 0;
  while (attempt < 3) {
    const res = await fetch(url, { headers: { Accept: 'application/json' }, signal });
    if (res.status !== 429) return res;
    attempt += 1;
    await new Promise((r) => setTimeout(r, 900 * attempt));
  }
  return fetch(url, { headers: { Accept: 'application/json' }, signal });
}

export interface SyncProgressInfo {
  platform: 'lichess' | 'chesscom';
  fetchedGames: number;
  currentStep: number;
  totalSteps: number;
  statusLabel: string;
}

/**
 * Incrementally syncs ALL Chess.com monthly archives for `username`.
 * - Past completed months already in `prevSync.syncedArchives` are SKIPPED (zero redundant downloads!).
 * - Current month is always checked for brand-new games.
 * - Persists batch-by-batch newest-first via `onBatch` so interrupting midway keeps everything downloaded!
 */
export async function syncChessComGames(
  username: string,
  prevSync: GameSyncState | undefined,
  options: {
    signal?: AbortSignal;
    onBatch: (games: ImportedGameRecord[], completedArchiveUrl?: string) => Promise<void>;
    onProgress?: (info: SyncProgressInfo) => void;
  },
): Promise<{
  totalFetched: number;
  newestGameAt: number;
  syncedArchives: string[];
}> {
  const lower = username.trim().toLowerCase();
  const archivesRes = await fetchWithRetry(
    `${CHESSCOM_BASE}/player/${encodeURIComponent(lower)}/games/archives`,
    options.signal,
  );
  if (!archivesRes.ok) {
    throw new Error(`No se pudo leer el historial de Chess.com (HTTP ${archivesRes.status}).`);
  }

  const archivesData = (await archivesRes.json()) as { archives?: string[] };
  const allArchives = archivesData.archives ?? [];
  const currentSuffix = getCurrentMonthArchiveSuffix();
  const syncedSet = new Set<string>(prevSync?.syncedArchives ?? []);

  // Only fetch archives not yet completed, PLUS current month to pick up new games!
  const toFetch = allArchives
    .filter((url) => !syncedSet.has(url) || url.endsWith(currentSuffix))
    .reverse(); // newest month first

  let totalFetched = 0;
  let newestGameAt = prevSync?.newestGameAt ?? 0;

  if (toFetch.length === 0) {
    return {
      totalFetched: 0,
      newestGameAt,
      syncedArchives: Array.from(syncedSet),
    };
  }

  for (let i = 0; i < toFetch.length; i++) {
    if (options.signal?.aborted) break;
    const archiveUrl = toFetch[i];
    const monthTag = archiveUrl.split('/').slice(-2).join('/');

    options.onProgress?.({
      platform: 'chesscom',
      fetchedGames: totalFetched,
      currentStep: i + 1,
      totalSteps: toFetch.length,
      statusLabel: `Chess.com · mes ${monthTag} (${i + 1}/${toFetch.length})`,
    });

    const res = await fetchWithRetry(archiveUrl, options.signal);
    if (!res.ok) continue;

    const payload = (await res.json()) as { games?: RawChessComGame[] };
    const normalized: ImportedGameRecord[] = [];
    for (const raw of payload.games ?? []) {
      const g = normalizeChessComGame(raw, lower);
      if (g) {
        normalized.push(g);
        if (g.createdAt > newestGameAt) newestGameAt = g.createdAt;
      }
    }

    totalFetched += normalized.length;
    const isCompletedPastMonth = !archiveUrl.endsWith(currentSuffix);
    if (isCompletedPastMonth) syncedSet.add(archiveUrl);

    await options.onBatch(normalized, isCompletedPastMonth ? archiveUrl : undefined);

    options.onProgress?.({
      platform: 'chesscom',
      fetchedGames: totalFetched,
      currentStep: i + 1,
      totalSteps: toFetch.length,
      statusLabel: `Chess.com · ${totalFetched} partidas sincronizadas (${i + 1}/${toFetch.length} meses)`,
    });

    if (i < toFetch.length - 1 && !options.signal?.aborted) {
      await new Promise((r) => setTimeout(r, 110));
    }
  }

  return {
    totalFetched,
    newestGameAt,
    syncedArchives: Array.from(syncedSet),
  };
}
