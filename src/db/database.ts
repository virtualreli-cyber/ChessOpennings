import Dexie, { type Table } from 'dexie';
import {
  DEFAULT_SETTINGS,
  type AnalyzedGameRecord,
  type AppSettings,
  type ChunkProgress,
  type GamePlatform,
  type GameSyncState,
  type ImportedGameRecord,
  type MistakeRecord,
  type SavedQuizSession,
  type SolvedPuzzleRecord,
  type UserCustomLine,
} from '../types/chess';

import type { MyGameReport } from '../engine/myGameAnalyzer';

export interface CachedMyGameSnapshot {
  key: 'mygame-v1';
  computedAt: number;
  totalGames: number;
  analyzedCount: number;
  countsByColor: Record<'all' | 'w' | 'b', { combined: number; lichess: number; chesscom: number }>;
  reports: Record<string, MyGameReport>;
}

class ChessOpenningsDB extends Dexie {
  settings!: Table<AppSettings, 'singleton'>;
  chunkProgress!: Table<ChunkProgress, string>;
  mistakes!: Table<MistakeRecord, string>;
  analyzedGames!: Table<AnalyzedGameRecord, string>;
  solvedPuzzles!: Table<SolvedPuzzleRecord, string>;
  importedGames!: Table<ImportedGameRecord, string>;
  gameSyncState!: Table<GameSyncState, string>;
  savedQuizSessions!: Table<SavedQuizSession, string>;
  cachedReports!: Table<CachedMyGameSnapshot, string>;
  customLines!: Table<UserCustomLine, string>;

  constructor() {
    super('ChessOpenningsDB_v1');
    this.version(1).stores({
      settings: 'id',
      chunkProgress: 'chunkId, lineId, repertoireId, nextReviewAt, mastery',
      mistakes: 'id, lineId, chunkId, resolved, updatedAt',
    });
    this.version(2).stores({
      settings: 'id',
      chunkProgress: 'chunkId, lineId, repertoireId, nextReviewAt, mastery',
      mistakes: 'id, lineId, chunkId, resolved, updatedAt',
      analyzedGames: 'id, analyzedAt',
      solvedPuzzles: 'puzzleId, solvedAt',
    });
    this.version(3).stores({
      settings: 'id',
      chunkProgress: 'chunkId, lineId, repertoireId, nextReviewAt, mastery',
      mistakes: 'id, lineId, chunkId, resolved, updatedAt',
      analyzedGames: 'id, source, analyzedAt',
      solvedPuzzles: 'puzzleId, solvedAt',
      importedGames: 'id, source, username, createdAt, [source+username], openingEco, result',
      gameSyncState: 'key, source',
      savedQuizSessions: 'scopeKey, updatedAt',
    });
    this.version(4).stores({
      settings: 'id',
      chunkProgress: 'chunkId, lineId, repertoireId, nextReviewAt, mastery',
      mistakes: 'id, lineId, chunkId, resolved, updatedAt',
      analyzedGames: 'id, source, analyzedAt',
      solvedPuzzles: 'puzzleId, solvedAt',
      importedGames: 'id, source, username, createdAt, [source+username], openingEco, result',
      gameSyncState: 'key, source',
      savedQuizSessions: 'scopeKey, updatedAt',
      cachedReports: 'key',
    });
    this.version(5).stores({
      settings: 'id',
      chunkProgress: 'chunkId, lineId, repertoireId, nextReviewAt, mastery',
      mistakes: 'id, lineId, chunkId, resolved, updatedAt',
      analyzedGames: 'id, source, analyzedAt',
      solvedPuzzles: 'puzzleId, solvedAt',
      importedGames: 'id, source, username, createdAt, [source+username], openingEco, result',
      gameSyncState: 'key, source',
      savedQuizSessions: 'scopeKey, updatedAt',
      cachedReports: 'key',
      customLines: 'id, repertoireId, color, updatedAt',
    });
  }
}

export const db = new ChessOpenningsDB();

function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export async function loadSettings(): Promise<AppSettings> {
  const found = await db.settings.get('singleton');
  if (!found) {
    await db.settings.put(DEFAULT_SETTINGS);
    return DEFAULT_SETTINGS;
  }
  return { ...DEFAULT_SETTINGS, ...found };
}

export async function saveSettings(
  partial: Partial<AppSettings>,
  options?: { preserveTimestamps?: boolean },
): Promise<AppSettings> {
  const current = await loadSettings();
  const now = Date.now();
  const autoStamps: Partial<AppSettings> = {};
  if (!options?.preserveTimestamps) {
    const aiChanged =
      'aiProvider' in partial ||
      'geminiApiKey' in partial ||
      'geminiModel' in partial ||
      'groqApiKey' in partial ||
      'groqModel' in partial;
    if (aiChanged && partial.aiConfigUpdatedAt === undefined) {
      autoStamps.aiConfigUpdatedAt = now;
    }
    if ('lichessProfile' in partial && partial.lichessProfileUpdatedAt === undefined) {
      autoStamps.lichessProfileUpdatedAt = now;
    }
    if ('chessComProfile' in partial && partial.chessComProfileUpdatedAt === undefined) {
      autoStamps.chessComProfileUpdatedAt = now;
    }
    if ('activeRepertoireIds' in partial && partial.activeRepertoiresUpdatedAt === undefined) {
      autoStamps.activeRepertoiresUpdatedAt = now;
    }
    if ('favoriteLineIds' in partial && partial.favoriteLinesUpdatedAt === undefined) {
      autoStamps.favoriteLinesUpdatedAt = now;
    }
  }
  const next: AppSettings = { ...current, ...partial, ...autoStamps, id: 'singleton' };
  await db.settings.put(next);
  return next;
}

export async function touchDailyStreak(incrementDrills = true): Promise<AppSettings> {
  const current = await loadSettings();
  const today = todayKey();
  let dailyStreak = current.dailyStreak;

  if (current.lastPracticeDay !== today) {
    dailyStreak = current.lastPracticeDay === yesterdayKey() ? current.dailyStreak + 1 : 1;
  }

  const bestStreak = Math.max(current.bestStreak ?? 0, dailyStreak);
  const existingDays = Array.isArray(current.practiceDays) ? current.practiceDays : [];
  const practiceDays = existingDays.includes(today)
    ? existingDays
    : [...existingDays, today].slice(-365);

  return saveSettings({
    dailyStreak,
    bestStreak,
    practiceDays,
    lastPracticeDay: today,
    totalDrillsCompleted: current.totalDrillsCompleted + (incrementDrills ? 1 : 0),
  });
}

export async function loadAllChunkProgress(): Promise<ChunkProgress[]> {
  return db.chunkProgress.toArray();
}

export async function upsertChunkProgress(record: ChunkProgress): Promise<void> {
  await db.chunkProgress.put(record);
}

export async function recordMistake(params: {
  lineId: string;
  lineName: string;
  chunkId: string;
  plyIndex: number;
  fen: string;
  expectedSan: string;
  wrongSan: string;
}): Promise<void> {
  const id = `${params.lineId}:${params.plyIndex}`;
  const existing = await db.mistakes.get(id);
  await db.mistakes.put({
    id,
    lineId: params.lineId,
    lineName: params.lineName,
    chunkId: params.chunkId,
    plyIndex: params.plyIndex,
    fen: params.fen,
    expectedSan: params.expectedSan,
    lastWrongSan: params.wrongSan,
    failCount: (existing?.failCount ?? 0) + 1,
    resolved: false,
    updatedAt: Date.now(),
  });
}

export async function resolveMistake(lineId: string, plyIndex: number): Promise<void> {
  const id = `${lineId}:${plyIndex}`;
  const existing = await db.mistakes.get(id);
  if (existing && !existing.resolved) {
    await db.mistakes.put({ ...existing, resolved: true, updatedAt: Date.now() });
  }
}

export async function listUnresolvedMistakes(limit = 20): Promise<MistakeRecord[]> {
  const all = await db.mistakes.orderBy('updatedAt').reverse().toArray();
  return all.filter((m) => !m.resolved).slice(0, limit);
}

export async function saveAnalyzedGame(record: AnalyzedGameRecord): Promise<void> {
  await db.analyzedGames.put(record);
}

export async function listAnalyzedGames(limit = 200): Promise<AnalyzedGameRecord[]> {
  return db.analyzedGames.orderBy('analyzedAt').reverse().limit(limit).toArray();
}

export async function recordSolvedPuzzle(record: SolvedPuzzleRecord): Promise<void> {
  await db.solvedPuzzles.put(record);
}

export async function listSolvedPuzzleIds(): Promise<Set<string>> {
  const all = await db.solvedPuzzles.toArray();
  return new Set(all.filter((r) => r.solved).map((r) => r.puzzleId));
}

// ============================================================================
// PERSISTENT IMPORTED GAMES (Lichess + Chess.com) & INCREMENTAL SYNC STATE
// ============================================================================

export function buildSyncKey(source: GamePlatform, username: string): string {
  return `${source}:${username.trim().toLowerCase()}`;
}

export async function upsertImportedGames(games: ImportedGameRecord[]): Promise<void> {
  if (games.length === 0) return;
  await db.importedGames.bulkPut(games);
}

export async function listImportedGames(filter?: {
  source?: GamePlatform;
  username?: string;
}): Promise<ImportedGameRecord[]> {
  let rows: ImportedGameRecord[];
  if (filter?.source && filter?.username) {
    rows = await db.importedGames
      .where('[source+username]')
      .equals([filter.source, filter.username.trim().toLowerCase()])
      .toArray();
  } else if (filter?.source) {
    rows = await db.importedGames.where('source').equals(filter.source).toArray();
  } else {
    rows = await db.importedGames.toArray();
  }
  return rows.sort((a, b) => b.createdAt - a.createdAt);
}

export async function countImportedGamesBySource(): Promise<{
  total: number;
  lichess: number;
  chesscom: number;
}> {
  const [lichess, chesscom] = await Promise.all([
    db.importedGames.where('source').equals('lichess').count(),
    db.importedGames.where('source').equals('chesscom').count(),
  ]);
  return { total: lichess + chesscom, lichess, chesscom };
}

export async function clearImportedGamesForAccount(
  source: GamePlatform,
  username: string,
): Promise<void> {
  const lower = username.trim().toLowerCase();
  await db.importedGames.where('[source+username]').equals([source, lower]).delete();
  await db.gameSyncState.delete(buildSyncKey(source, lower));
}

export async function loadGameSyncState(
  source: GamePlatform,
  username: string,
): Promise<GameSyncState | undefined> {
  return db.gameSyncState.get(buildSyncKey(source, username));
}

export async function saveGameSyncState(state: GameSyncState): Promise<void> {
  await db.gameSyncState.put(state);
}

// ============================================================================
// PERSISTENT IN-PROGRESS FLASHCARD QUIZ SESSIONS ("Mejora tu dominio")
// ============================================================================

export async function loadCachedMyGameSnapshot(): Promise<CachedMyGameSnapshot | undefined> {
  return db.cachedReports.get('mygame-v1');
}

export async function saveCachedMyGameSnapshot(snapshot: CachedMyGameSnapshot): Promise<void> {
  await db.cachedReports.put(snapshot);
}

export async function clearCachedMyGameSnapshot(): Promise<void> {
  await db.cachedReports.delete('mygame-v1');
}

export async function loadSavedQuizSession(
  scopeKey: string,
): Promise<SavedQuizSession | undefined> {
  return db.savedQuizSessions.get(scopeKey);
}

export async function listSavedQuizSessions(): Promise<SavedQuizSession[]> {
  return db.savedQuizSessions.toArray();
}

export async function saveQuizSession(session: SavedQuizSession): Promise<void> {
  await db.savedQuizSessions.put(session);
}

export async function deleteQuizSession(scopeKey: string): Promise<void> {
  const existing = await db.savedQuizSessions.get(scopeKey);
  if (!existing) return;
  // Soft-delete tombstone (remainingRefs: []) so cloud sync does not resurrect finished/discarded sessions
  await db.savedQuizSessions.put({
    ...existing,
    remainingRefs: [],
    updatedAt: Date.now(),
  });
}

// ============================================================================
// USER CUSTOM LINES (from scratch, derived from tree, imported game or PGN)
// ============================================================================

export async function listCustomLines(): Promise<UserCustomLine[]> {
  const rows = await db.customLines.toArray();
  return rows.filter((r) => !r.deletedAt).sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function listAllCustomLinesForSync(): Promise<UserCustomLine[]> {
  const rows = await db.customLines.toArray();
  return rows.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function getCustomLine(id: string): Promise<UserCustomLine | undefined> {
  const row = await db.customLines.get(id);
  return row && !row.deletedAt ? row : undefined;
}

export async function upsertCustomLine(line: UserCustomLine): Promise<void> {
  await db.customLines.put(line);
}

export async function deleteCustomLine(id: string): Promise<void> {
  const existing = await db.customLines.get(id);
  if (!existing) return;
  const now = Date.now();
  await db.customLines.put({ ...existing, deletedAt: now, updatedAt: now });
}

export async function exportLocalBackupJson(): Promise<string> {
  const [settings, chunkProgress, mistakes, savedQuizSessions, solvedPuzzles, customLines] =
    await Promise.all([
      loadSettings(),
      db.chunkProgress.toArray(),
      db.mistakes.toArray(),
      db.savedQuizSessions.toArray(),
      db.solvedPuzzles.toArray(),
      listCustomLines(),
    ]);
  return JSON.stringify(
    {
      app: 'Chess Opening',
      version: 2,
      exportedAt: new Date().toISOString(),
      settings,
      chunkProgress,
      mistakes,
      savedQuizSessions,
      solvedPuzzles,
      customLines,
    },
    null,
    2,
  );
}

export async function importLocalBackupJson(rawJson: string): Promise<{ restoredChunks: number }> {
  const data = JSON.parse(rawJson) as {
    app?: string;
    settings?: Partial<AppSettings>;
    chunkProgress?: ChunkProgress[];
    mistakes?: MistakeRecord[];
    savedQuizSessions?: SavedQuizSession[];
    solvedPuzzles?: SolvedPuzzleRecord[];
    customLines?: UserCustomLine[];
  };
  if (data.app !== 'Chess Opening' && data.app !== 'ChessOpennings') {
    throw new Error('El archivo no es una copia de seguridad válida de Chess Opening.');
  }
  if (data.settings) await saveSettings(data.settings);
  if (Array.isArray(data.chunkProgress) && data.chunkProgress.length > 0) {
    await db.chunkProgress.bulkPut(data.chunkProgress);
  }
  if (Array.isArray(data.mistakes) && data.mistakes.length > 0) {
    await db.mistakes.bulkPut(data.mistakes);
  }
  if (Array.isArray(data.savedQuizSessions) && data.savedQuizSessions.length > 0) {
    await db.savedQuizSessions.bulkPut(data.savedQuizSessions);
  }
  if (Array.isArray(data.solvedPuzzles) && data.solvedPuzzles.length > 0) {
    await db.solvedPuzzles.bulkPut(data.solvedPuzzles);
  }
  if (Array.isArray(data.customLines) && data.customLines.length > 0) {
    await db.customLines.bulkPut(data.customLines);
  }
  return { restoredChunks: data.chunkProgress?.length ?? 0 };
}

export async function resetAllProgress(): Promise<void> {
  await db.chunkProgress.clear();
  await db.mistakes.clear();
  await db.solvedPuzzles.clear();
  await db.savedQuizSessions.clear();
  await saveSettings({
    dailyStreak: 0,
    bestStreak: 0,
    practiceDays: [],
    lastPracticeDay: null,
    totalDrillsCompleted: 0,
    puzzleRating: 1500,
    puzzlesSolvedCount: 0,
    progressResetAt: Date.now(),
  });
}
