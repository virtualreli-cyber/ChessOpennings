import {
  countImportedGamesBySource,
  loadAllChunkProgress,
  listAnalyzedGames,
  listImportedGames,
  loadCachedMyGameSnapshot,
  loadGameSyncState,
  saveCachedMyGameSnapshot,
  type CachedMyGameSnapshot,
} from '../db/database';
import {
  buildMyGameReport,
  type DiagnosticScope,
  type MyGameReport,
} from '../engine/myGameAnalyzer';
import type {
  AnalyzedGameRecord,
  AppSettings,
  ChunkProgress,
  GameSyncState,
  ImportedGameRecord,
  PieceColor,
} from '../types/chess';

export interface LibrarySnapshot {
  storedGames: ImportedGameRecord[];
  savedAnalyses: Map<string, AnalyzedGameRecord>;
  syncStates: {
    lichess?: GameSyncState;
    chesscom?: GameSyncState;
  };
  hydrated: boolean;
}

let memGames: ImportedGameRecord[] = [];
let memAnalyzedMap: Map<string, AnalyzedGameRecord> = new Map();
let memSyncStates: { lichess?: GameSyncState; chesscom?: GameSyncState } = {};
let memLibraryHydrated = false;
let memLibraryPromise: Promise<LibrarySnapshot> | null = null;

let memMyGameSnapshot: CachedMyGameSnapshot | null = null;
let memSnapshotPromise: Promise<CachedMyGameSnapshot> | null = null;

type LibraryListener = () => void;
const listeners = new Set<LibraryListener>();

export function subscribeLibraryUpdated(listener: LibraryListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyLibraryUpdated() {
  for (const l of listeners) l();
}

export function getCachedLibrarySync(): LibrarySnapshot {
  return {
    storedGames: memGames,
    savedAnalyses: memAnalyzedMap,
    syncStates: memSyncStates,
    hydrated: memLibraryHydrated,
  };
}

export function getCachedMyGameSnapshotSync(): {
  snapshot: CachedMyGameSnapshot | null;
  hydrated: boolean;
} {
  return {
    snapshot: memMyGameSnapshot,
    hydrated: memMyGameSnapshot !== null,
  };
}

async function readSyncStates(settings?: AppSettings): Promise<{
  lichess?: GameSyncState;
  chesscom?: GameSyncState;
}> {
  const [liSync, ccSync] = await Promise.all([
    settings?.lichessProfile?.username
      ? loadGameSyncState('lichess', settings.lichessProfile.username)
      : Promise.resolve(memSyncStates.lichess),
    settings?.chessComProfile?.username
      ? loadGameSyncState('chesscom', settings.chessComProfile.username)
      : Promise.resolve(memSyncStates.chesscom),
  ]);
  return { lichess: liSync, chesscom: ccSync };
}

/**
 * Loads the persisted Lichess/Chess.com library from IndexedDB into RAM ONCE per session.
 * Subsequent tab switches read synchronously via `getCachedLibrarySync()` in 0ms.
 */
export async function loadLibraryOnce(settings?: AppSettings): Promise<LibrarySnapshot> {
  if (memLibraryHydrated) {
    return getCachedLibrarySync();
  }
  if (memLibraryPromise) return memLibraryPromise;

  memLibraryPromise = (async () => {
    const [games, analyses, syncStates] = await Promise.all([
      listImportedGames(),
      listAnalyzedGames(500),
      readSyncStates(settings),
    ]);
    memGames = games;
    const map = new Map<string, AnalyzedGameRecord>();
    for (const a of analyses) map.set(a.id, a);
    memAnalyzedMap = map;
    memSyncStates = syncStates;
    memLibraryHydrated = true;
    return getCachedLibrarySync();
  })();

  try {
    return await memLibraryPromise;
  } finally {
    memLibraryPromise = null;
  }
}

/**
 * Explicitly refreshes the RAM library cache after games/analyses were mutated in IndexedDB
 * (new sync, account unlink, or completed Stockfish analysis).
 */
export async function refreshLibraryCache(settings?: AppSettings): Promise<LibrarySnapshot> {
  const [games, analyses, syncStates] = await Promise.all([
    listImportedGames(),
    listAnalyzedGames(500),
    readSyncStates(settings),
  ]);
  memGames = games;
  const map = new Map<string, AnalyzedGameRecord>();
  for (const a of analyses) map.set(a.id, a);
  memAnalyzedMap = map;
  memSyncStates = syncStates;
  memLibraryHydrated = true;
  notifyLibraryUpdated();
  return getCachedLibrarySync();
}

/**
 * Updates only the in-memory games list immediately during streaming sync batches,
 * without waiting to rebuild diagnostics until sync completes.
 */
export function setCachedGamesImmediate(games: ImportedGameRecord[]): void {
  memGames = games;
  memLibraryHydrated = true;
}

function computeSnapshotFromMemory(
  games: ImportedGameRecord[],
  analyzedMap: Map<string, AnalyzedGameRecord>,
  progressMap: Map<string, ChunkProgress>,
): CachedMyGameSnapshot {
  const countColors = (color: 'all' | PieceColor) => {
    let lichess = 0;
    let chesscom = 0;
    for (const g of games) {
      if (color !== 'all' && g.userColor !== color) continue;
      if (g.source === 'lichess') lichess += 1;
      else if (g.source === 'chesscom') chesscom += 1;
    }
    return { combined: lichess + chesscom, lichess, chesscom };
  };

  const countsByColor: CachedMyGameSnapshot['countsByColor'] = {
    all: countColors('all'),
    w: countColors('w'),
    b: countColors('b'),
  };

  const scopes: DiagnosticScope[] = ['combined', 'lichess', 'chesscom'];
  const colors: Array<'all' | PieceColor> = ['all', 'w', 'b'];
  const reports: Record<string, MyGameReport> = {};

  for (const s of scopes) {
    for (const c of colors) {
      reports[`${s}:${c}`] = buildMyGameReport({
        games,
        analyzedMap,
        progressMap,
        scope: s,
        colorFilter: c,
      });
    }
  }

  return {
    key: 'mygame-v1',
    computedAt: Date.now(),
    totalGames: games.length,
    analyzedCount: analyzedMap.size,
    countsByColor,
    reports,
  };
}

/**
 * Explicitly recomputes all 9 precomputed «Mi juego» reports from IndexedDB,
 * persists the snapshot in `db.cachedReports`, updates RAM cache, and notifies views.
 * Call ONLY when new games are downloaded, an account is unlinked, or a game analysis is saved.
 */
export async function recomputeAndSaveMyGameSnapshot(
  progressMap?: Map<string, ChunkProgress>,
  settings?: AppSettings,
): Promise<CachedMyGameSnapshot> {
  const [games, analyses, syncStates, pList] = await Promise.all([
    listImportedGames(),
    listAnalyzedGames(500),
    readSyncStates(settings),
    progressMap ? Promise.resolve(null) : loadAllChunkProgress(),
  ]);

  memGames = games;
  const analyzedMap = new Map<string, AnalyzedGameRecord>();
  for (const a of analyses) analyzedMap.set(a.id, a);
  memAnalyzedMap = analyzedMap;
  memSyncStates = syncStates;
  memLibraryHydrated = true;

  const pMap =
    progressMap ??
    (() => {
      const m = new Map<string, ChunkProgress>();
      for (const p of pList ?? []) m.set(p.chunkId, p);
      return m;
    })();

  const snapshot = computeSnapshotFromMemory(games, analyzedMap, pMap);
  memMyGameSnapshot = snapshot;
  await saveCachedMyGameSnapshot(snapshot);
  notifyLibraryUpdated();
  return snapshot;
}

/**
 * Reads the precomputed «Mi juego» snapshot from RAM or IndexedDB WITHOUT re-analyzing games.
 * Only builds & persists once if no snapshot exists yet (or DB game count changed externally).
 */
export async function loadOrBuildMyGameSnapshot(
  progressMap: Map<string, ChunkProgress>,
): Promise<CachedMyGameSnapshot> {
  if (memMyGameSnapshot) return memMyGameSnapshot;
  if (memSnapshotPromise) return memSnapshotPromise;

  memSnapshotPromise = (async () => {
    const [stored, counts] = await Promise.all([
      loadCachedMyGameSnapshot(),
      countImportedGamesBySource(),
    ]);

    if (stored && stored.totalGames === counts.total) {
      memMyGameSnapshot = stored;
      return stored;
    }

    // First-time build or migration: compute once and persist in IndexedDB forever
    return recomputeAndSaveMyGameSnapshot(progressMap);
  })();

  try {
    return await memSnapshotPromise;
  } finally {
    memSnapshotPromise = null;
  }
}
