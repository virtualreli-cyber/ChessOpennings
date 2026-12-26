import Dexie, { type Table } from 'dexie';
import {
  DEFAULT_SETTINGS,
  type AnalyzedGameRecord,
  type AppSettings,
  type ChunkProgress,
  type MistakeRecord,
  type SolvedPuzzleRecord,
} from '../types/chess';

class ChessOpenningsDB extends Dexie {
  settings!: Table<AppSettings, 'singleton'>;
  chunkProgress!: Table<ChunkProgress, string>;
  mistakes!: Table<MistakeRecord, string>;
  analyzedGames!: Table<AnalyzedGameRecord, string>;
  solvedPuzzles!: Table<SolvedPuzzleRecord, string>;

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

export async function saveSettings(partial: Partial<AppSettings>): Promise<AppSettings> {
  const current = await loadSettings();
  const next: AppSettings = { ...current, ...partial, id: 'singleton' };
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

export async function listAnalyzedGames(limit = 30): Promise<AnalyzedGameRecord[]> {
  return db.analyzedGames.orderBy('analyzedAt').reverse().limit(limit).toArray();
}

export async function recordSolvedPuzzle(record: SolvedPuzzleRecord): Promise<void> {
  await db.solvedPuzzles.put(record);
}

export async function listSolvedPuzzleIds(): Promise<Set<string>> {
  const all = await db.solvedPuzzles.toArray();
  return new Set(all.filter((r) => r.solved).map((r) => r.puzzleId));
}

export async function resetAllProgress(): Promise<void> {
  await db.chunkProgress.clear();
  await db.mistakes.clear();
  await db.solvedPuzzles.clear();
  await saveSettings({
    dailyStreak: 0,
    bestStreak: 0,
    practiceDays: [],
    lastPracticeDay: null,
    totalDrillsCompleted: 0,
    puzzleRating: 1500,
    puzzlesSolvedCount: 0,
  });
}
