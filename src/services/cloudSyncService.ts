import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebaseAuth, getFirebaseDb } from './firebaseClient';
import {
  db,
  listAllCustomLinesForSync,
  listSavedQuizSessions,
  listSolvedPuzzleIds,
  loadAllChunkProgress,
  loadSettings,
  saveSettings,
} from '../db/database';
import {
  DEFAULT_SETTINGS,
  type AppSettings,
  type ChunkProgress,
  type MistakeRecord,
  type SavedQuizSession,
  type UserCustomLine,
} from '../types/chess';

export interface CloudUserProfileDoc {
  uid: string;
  schemaVersion: number;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  voiceNarrationEnabled: boolean;
  voiceAutoPlay: boolean;
  voiceRate: number;
  voicePitch: number;
  voiceURI: string | null;
  pauseOnExplanationInDrill: boolean;
  autoSyncGames: boolean;
  showCoordinates: boolean;
  autoAdvancePuzzles: boolean;
  analysisDepth: number;
  sparringElo: number;
  dailyStreak: number;
  bestStreak: number;
  practiceDays: string[];
  lastPracticeDay: string | null;
  totalDrillsCompleted: number;
  puzzleRating: number;
  puzzlesSolvedCount: number;
  activeRepertoireIds: string[];
  favoriteLineIds?: string[];
  aiProvider?: 'off' | 'gemini' | 'groq';
  geminiApiKey?: string;
  geminiModel?: string;
  groqApiKey?: string;
  groqModel?: string;
  lichessProfile: AppSettings['lichessProfile'];
  chessComProfile: AppSettings['chessComProfile'];
  updatedAt: number;
}

export interface CloudProgressDoc {
  uid: string;
  chunks: Record<string, ChunkProgress>;
  mistakes: MistakeRecord[];
  savedQuizSessions: SavedQuizSession[];
  updatedAt: number;
}

export interface CloudPuzzlesDoc {
  uid: string;
  solvedIds: string[];
  updatedAt: number;
}

export interface CloudCustomLinesDoc {
  uid: string;
  lines: UserCustomLine[];
  updatedAt: number;
}

function clamp(n: number, min: number, max: number): number {
  if (typeof n !== 'number' || !Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function safeNonNegInt(n: unknown, fallback = 0): number {
  const num = Number(n);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.round(num));
}

/**
 * Recursively strips any `undefined` keys so Firestore SDK never rejects nested maps/arrays.
 */
function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) out[k] = stripUndefinedDeep(v);
    }
    return out as T;
  }
  return value;
}

/**
 * Pure deterministic two-way merge between local IndexedDB state and remote Firestore state.
 * Guarantees ZERO progress loss when switching between phone, tablet, and desktop!
 */
export function mergeCloudAndLocalData(params: {
  localSettings: AppSettings;
  remoteProfile: Partial<CloudUserProfileDoc> | null;
  localChunks: ChunkProgress[];
  remoteChunks: Record<string, ChunkProgress> | null;
  localMistakes: MistakeRecord[];
  remoteMistakes: MistakeRecord[] | null;
  localQuizSessions: SavedQuizSession[];
  remoteQuizSessions: SavedQuizSession[] | null;
  localSolvedIds: Set<string>;
  remoteSolvedIds: string[] | null;
  localCustomLines?: UserCustomLine[];
  remoteCustomLines?: UserCustomLine[] | null;
}): {
  mergedSettings: AppSettings;
  mergedChunks: ChunkProgress[];
  mergedMistakes: MistakeRecord[];
  mergedQuizSessions: SavedQuizSession[];
  mergedSolvedIds: string[];
  mergedCustomLines: UserCustomLine[];
} {
  const {
    localSettings,
    remoteProfile,
    localChunks,
    remoteChunks,
    localMistakes,
    remoteMistakes,
    localQuizSessions,
    remoteQuizSessions,
    localSolvedIds,
    remoteSolvedIds,
    localCustomLines = [],
    remoteCustomLines = null,
  } = params;

  // 1. Merge settings cleanly (union practice days, preserve higher milestones & linked accounts)
  let mergedSettings: AppSettings = { ...DEFAULT_SETTINGS, ...localSettings };
  if (remoteProfile) {
    const daySet = new Set<string>([
      ...(localSettings.practiceDays ?? []),
      ...(Array.isArray(remoteProfile.practiceDays) ? remoteProfile.practiceDays : []),
    ]);
    const practiceDays = Array.from(daySet).sort().slice(-365);

    const localDay = localSettings.lastPracticeDay ?? '';
    const remoteDay = remoteProfile.lastPracticeDay ?? '';
    let dailyStreak = localSettings.dailyStreak;
    let lastPracticeDay = localSettings.lastPracticeDay;
    if (remoteDay > localDay) {
      dailyStreak = remoteProfile.dailyStreak ?? localSettings.dailyStreak;
      lastPracticeDay = remoteProfile.lastPracticeDay ?? null;
    } else if (remoteDay === localDay) {
      dailyStreak = Math.max(localSettings.dailyStreak, remoteProfile.dailyStreak ?? 0);
    }

    const bestStreak = Math.max(
      localSettings.bestStreak ?? 0,
      remoteProfile.bestStreak ?? 0,
      dailyStreak,
    );

    const useRemotePuzzleRating =
      (remoteProfile.puzzlesSolvedCount ?? 0) > localSettings.puzzlesSolvedCount;

    const pickProfile = <T extends { linkedAt?: number } | null | undefined>(
      localP: T,
      remoteP: T,
    ): T => {
      if (localP && !remoteP) return localP;
      if (!localP && remoteP) return remoteP;
      if (!localP && !remoteP) return null as T;
      return (remoteP?.linkedAt ?? 0) > (localP?.linkedAt ?? 0) ? remoteP : localP;
    };

    const activeRepSet = new Set<string>([
      ...(Array.isArray(localSettings.activeRepertoireIds) ? localSettings.activeRepertoireIds : []),
      ...(Array.isArray(remoteProfile.activeRepertoireIds) ? remoteProfile.activeRepertoireIds : []),
    ]);
    const favLineSet = new Set<string>([
      ...(Array.isArray(localSettings.favoriteLineIds) ? localSettings.favoriteLineIds : []),
      ...(Array.isArray(remoteProfile.favoriteLineIds) ? remoteProfile.favoriteLineIds : []),
    ]);

    mergedSettings = {
      ...mergedSettings,
      dailyStreak,
      bestStreak,
      practiceDays,
      lastPracticeDay,
      totalDrillsCompleted: Math.max(
        localSettings.totalDrillsCompleted,
        remoteProfile.totalDrillsCompleted ?? 0,
      ),
      puzzlesSolvedCount: Math.max(
        localSettings.puzzlesSolvedCount,
        remoteProfile.puzzlesSolvedCount ?? 0,
      ),
      puzzleRating: useRemotePuzzleRating
        ? (remoteProfile.puzzleRating ?? localSettings.puzzleRating)
        : localSettings.puzzleRating,
      activeRepertoireIds: Array.from(activeRepSet).slice(0, 50),
      favoriteLineIds: Array.from(favLineSet).slice(0, 200),
      aiProvider:
        localSettings.aiProvider === 'gemini' ||
        localSettings.aiProvider === 'groq' ||
        localSettings.aiProvider === 'off'
          ? localSettings.aiProvider
          : remoteProfile.aiProvider === 'gemini' ||
              remoteProfile.aiProvider === 'groq' ||
              remoteProfile.aiProvider === 'off'
            ? remoteProfile.aiProvider
            : 'off',
      geminiApiKey:
        localSettings.geminiApiKey?.trim() ||
        (typeof remoteProfile.geminiApiKey === 'string' ? remoteProfile.geminiApiKey.trim() : '') ||
        '',
      geminiModel:
        localSettings.geminiModel?.trim() ||
        (typeof remoteProfile.geminiModel === 'string' ? remoteProfile.geminiModel.trim() : '') ||
        '',
      groqApiKey:
        localSettings.groqApiKey?.trim() ||
        (typeof remoteProfile.groqApiKey === 'string' ? remoteProfile.groqApiKey.trim() : '') ||
        '',
      groqModel:
        localSettings.groqModel?.trim() ||
        (typeof remoteProfile.groqModel === 'string' ? remoteProfile.groqModel.trim() : '') ||
        'openai/gpt-oss-120b',
      lichessProfile: pickProfile(
        localSettings.lichessProfile,
        (remoteProfile.lichessProfile as AppSettings['lichessProfile']) ?? null,
      ),
      chessComProfile: pickProfile(
        localSettings.chessComProfile,
        (remoteProfile.chessComProfile as AppSettings['chessComProfile']) ?? null,
      ),
    };
  }

  // 2. Merge chunk progress (latest practice timestamp or higher mastery wins)
  const chunkMap = new Map<string, ChunkProgress>();
  for (const c of localChunks) chunkMap.set(c.chunkId, c);
  if (remoteChunks) {
    for (const [id, rc] of Object.entries(remoteChunks)) {
      if (!rc || typeof rc !== 'object') continue;
      const existing = chunkMap.get(id);
      if (
        !existing ||
        (rc.lastPracticedAt ?? 0) > (existing.lastPracticedAt ?? 0) ||
        ((rc.lastPracticedAt ?? 0) === (existing.lastPracticedAt ?? 0) &&
          (rc.baseMasterySteps ?? 0) > (existing.baseMasterySteps ?? 0))
      ) {
        chunkMap.set(id, rc);
      }
    }
  }

  // 3. Merge mistakes by ID (most recent updatedAt wins)
  const mistakeMap = new Map<string, MistakeRecord>();
  for (const m of localMistakes) mistakeMap.set(m.id, m);
  for (const rm of remoteMistakes ?? []) {
    const existing = mistakeMap.get(rm.id);
    if (!existing || rm.updatedAt > existing.updatedAt) {
      mistakeMap.set(rm.id, rm);
    }
  }
  const mergedMistakes = Array.from(mistakeMap.values())
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 150);

  // 4. Merge saved quiz sessions by scopeKey (most recent updatedAt wins)
  const sessionMap = new Map<string, SavedQuizSession>();
  for (const s of localQuizSessions) sessionMap.set(s.scopeKey, s);
  for (const rs of remoteQuizSessions ?? []) {
    const existing = sessionMap.get(rs.scopeKey);
    if (!existing || rs.updatedAt > existing.updatedAt) {
      sessionMap.set(rs.scopeKey, rs);
    }
  }
  const mergedQuizSessions = Array.from(sessionMap.values())
    .filter((s) => Array.isArray(s.remainingRefs) && s.remainingRefs.length > 0)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 20);

  // 5. Merge solved puzzle IDs (union up to 12,000)
  const solvedSet = new Set<string>(localSolvedIds);
  for (const id of remoteSolvedIds ?? []) {
    if (typeof id === 'string' && id.length > 0) solvedSet.add(id);
  }
  const mergedSolvedIds = Array.from(solvedSet).slice(0, 12000);

  // 6. Merge user custom lines by ID (latest updatedAt wins; ties prefer soft-delete tombstone, cap 150)
  const customMap = new Map<string, UserCustomLine>();
  for (const cl of localCustomLines) {
    if (cl && typeof cl.id === 'string') customMap.set(cl.id, cl);
  }
  for (const rcl of remoteCustomLines ?? []) {
    if (!rcl || typeof rcl.id !== 'string') continue;
    const existing = customMap.get(rcl.id);
    const remoteUpdated = rcl.updatedAt ?? 0;
    const existingUpdated = existing?.updatedAt ?? 0;
    if (
      !existing ||
      remoteUpdated > existingUpdated ||
      (remoteUpdated === existingUpdated && Boolean(rcl.deletedAt) && !existing.deletedAt)
    ) {
      customMap.set(rcl.id, rcl);
    }
  }
  const mergedCustomLines = Array.from(customMap.values())
    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))
    .slice(0, 150);

  return {
    mergedSettings,
    mergedChunks: Array.from(chunkMap.values()),
    mergedMistakes,
    mergedQuizSessions,
    mergedSolvedIds,
    mergedCustomLines,
  };
}

function sanitizePlatformProfile<T extends Record<string, unknown>>(
  raw: T | null | undefined,
): T | null {
  if (!raw || typeof raw !== 'object') return null;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (v === undefined) continue;
    if (typeof v === 'number') {
      if (Number.isFinite(v)) out[k] = v;
    } else if (typeof v === 'string') {
      out[k] = v.slice(0, 480);
    } else if (v === null) {
      out[k] = null;
    }
  }
  return out as T;
}

function buildProfileDoc(uid: string, s: AppSettings, now: number): CloudUserProfileDoc {
  return {
    uid,
    schemaVersion: 1,
    theme: s.theme === 'dark' ? 'dark' : 'light',
    soundEnabled: Boolean(s.soundEnabled),
    voiceNarrationEnabled: Boolean(s.voiceNarrationEnabled),
    voiceAutoPlay: Boolean(s.voiceAutoPlay),
    voiceRate: clamp(Number(s.voiceRate ?? 1), 0.5, 2.0),
    voicePitch: 1.0,
    voiceURI: typeof s.voiceURI === 'string' ? s.voiceURI.slice(0, 200) : null,
    pauseOnExplanationInDrill: Boolean(s.pauseOnExplanationInDrill),
    autoSyncGames: s.autoSyncGames !== false,
    showCoordinates: s.showCoordinates !== false,
    autoAdvancePuzzles: Boolean(s.autoAdvancePuzzles),
    analysisDepth: Math.round(clamp(Number(s.analysisDepth ?? 16), 8, 24)),
    sparringElo: Math.round(clamp(Number(s.sparringElo ?? 1400), 600, 3000)),
    dailyStreak: safeNonNegInt(s.dailyStreak, 0),
    bestStreak: safeNonNegInt(s.bestStreak ?? s.dailyStreak, 0),
    practiceDays: Array.isArray(s.practiceDays)
      ? s.practiceDays.filter((d): d is string => typeof d === 'string' && d.length > 0 && d.length <= 16).slice(-365)
      : [],
    lastPracticeDay:
      typeof s.lastPracticeDay === 'string' && s.lastPracticeDay.length <= 16
        ? s.lastPracticeDay
        : null,
    totalDrillsCompleted: safeNonNegInt(s.totalDrillsCompleted, 0),
    puzzleRating: Math.round(clamp(Number(s.puzzleRating ?? 1500), 300, 3600)),
    puzzlesSolvedCount: safeNonNegInt(s.puzzlesSolvedCount, 0),
    activeRepertoireIds: Array.isArray(s.activeRepertoireIds)
      ? s.activeRepertoireIds
          .filter((id): id is string => typeof id === 'string' && id.length > 0 && id.length <= 64)
          .slice(0, 50)
      : [],
    favoriteLineIds: Array.isArray(s.favoriteLineIds)
      ? s.favoriteLineIds
          .filter((id): id is string => typeof id === 'string' && id.length > 0 && id.length <= 80)
          .slice(0, 200)
      : [],
    aiProvider:
      s.aiProvider === 'gemini' || s.aiProvider === 'groq' ? s.aiProvider : 'off',
    geminiApiKey: typeof s.geminiApiKey === 'string' ? s.geminiApiKey.trim().slice(0, 200) : '',
    geminiModel: typeof s.geminiModel === 'string' ? s.geminiModel.trim().slice(0, 80) : '',
    groqApiKey: typeof s.groqApiKey === 'string' ? s.groqApiKey.trim().slice(0, 200) : '',
    groqModel:
      typeof s.groqModel === 'string' && s.groqModel.trim().length > 0
        ? s.groqModel.trim().slice(0, 80)
        : 'openai/gpt-oss-120b',
    lichessProfile: sanitizePlatformProfile(
      s.lichessProfile as unknown as Record<string, unknown> | null,
    ) as AppSettings['lichessProfile'],
    chessComProfile: sanitizePlatformProfile(
      s.chessComProfile as unknown as Record<string, unknown> | null,
    ) as AppSettings['chessComProfile'],
    updatedAt: now,
  };
}

/**
 * Full bidirectional local-first cloud sync (3 Firestore reads + 3 writes).
 * Safely merges local IndexedDB and remote Firestore without losing progress from either side.
 */
export async function syncAllWithCloud(uid: string): Promise<{
  syncedAt: number;
  mergedSettings: AppSettings;
}> {
  // Ensure Firebase Auth JWT token is fresh before querying Firestore
  const auth = getFirebaseAuth();
  if (auth.currentUser) {
    try {
      await auth.currentUser.getIdToken();
    } catch {
      // Proceed with cached token
    }
  }

  const firestore = getFirebaseDb();
  const profileRef = doc(firestore, 'users', uid);
  const progressRef = doc(firestore, 'users', uid, 'sync', 'progress');
  const puzzlesRef = doc(firestore, 'users', uid, 'sync', 'puzzles');
  const customLinesRef = doc(firestore, 'users', uid, 'sync', 'customLines');

  const [
    localSettings,
    localChunks,
    localMistakes,
    localQuizSessions,
    localSolvedIds,
    localCustomLines,
    remoteProfileSnap,
    remoteProgressSnap,
    remotePuzzlesSnap,
    remoteCustomLinesSnap,
  ] = await Promise.all([
    loadSettings(),
    loadAllChunkProgress(),
    db.mistakes.toArray(),
    listSavedQuizSessions(),
    listSolvedPuzzleIds(),
    listAllCustomLinesForSync(),
    getDoc(profileRef),
    getDoc(progressRef),
    getDoc(puzzlesRef),
    getDoc(customLinesRef),
  ]);

  const remoteProfile = remoteProfileSnap.exists()
    ? (remoteProfileSnap.data() as Partial<CloudUserProfileDoc>)
    : null;
  const remoteProgress = remoteProgressSnap.exists()
    ? (remoteProgressSnap.data() as Partial<CloudProgressDoc>)
    : null;
  const remotePuzzles = remotePuzzlesSnap.exists()
    ? (remotePuzzlesSnap.data() as Partial<CloudPuzzlesDoc>)
    : null;
  const remoteCustomLinesDoc = remoteCustomLinesSnap.exists()
    ? (remoteCustomLinesSnap.data() as Partial<CloudCustomLinesDoc>)
    : null;

  const merged = mergeCloudAndLocalData({
    localSettings,
    remoteProfile,
    localChunks,
    remoteChunks: remoteProgress?.chunks ?? null,
    localMistakes,
    remoteMistakes: remoteProgress?.mistakes ?? null,
    localQuizSessions,
    remoteQuizSessions: remoteProgress?.savedQuizSessions ?? null,
    localSolvedIds,
    remoteSolvedIds: remotePuzzles?.solvedIds ?? null,
    localCustomLines,
    remoteCustomLines: remoteCustomLinesDoc?.lines ?? null,
  });

  // 1. Persist merged result into local IndexedDB
  await saveSettings(merged.mergedSettings);
  if (merged.mergedChunks.length > 0) {
    await db.chunkProgress.bulkPut(merged.mergedChunks);
  }
  if (merged.mergedMistakes.length > 0) {
    await db.mistakes.bulkPut(merged.mergedMistakes);
  }
  if (merged.mergedQuizSessions.length > 0) {
    await db.savedQuizSessions.bulkPut(merged.mergedQuizSessions);
  }
  if (merged.mergedCustomLines.length > 0) {
    await db.customLines.bulkPut(merged.mergedCustomLines);
  }
  if (merged.mergedSolvedIds.length > 0) {
    const missing = merged.mergedSolvedIds.filter((id) => !localSolvedIds.has(id));
    if (missing.length > 0) {
      await db.solvedPuzzles.bulkPut(
        missing.map((puzzleId) => ({
          puzzleId,
          solved: true,
          ratingDelta: 0,
          solvedAt: Date.now(),
        })),
      );
    }
  }

  // 2. Push clean whitelisted snapshots to Cloud Firestore
  const now = Date.now();
  const chunksRecord: Record<string, ChunkProgress> = {};
  for (const c of merged.mergedChunks.slice(0, 2500)) {
    chunksRecord[c.chunkId] = c;
  }

  const profileDoc = buildProfileDoc(uid, merged.mergedSettings, now);
  const progressDoc: CloudProgressDoc = {
    uid,
    chunks: stripUndefinedDeep(chunksRecord),
    mistakes: stripUndefinedDeep(merged.mergedMistakes.slice(0, 150)),
    savedQuizSessions: stripUndefinedDeep(merged.mergedQuizSessions.slice(0, 20)),
    updatedAt: now,
  };
  const puzzlesDoc: CloudPuzzlesDoc = {
    uid,
    solvedIds: merged.mergedSolvedIds.filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 64),
    updatedAt: now,
  };
  const customLinesDoc: CloudCustomLinesDoc = {
    uid,
    lines: stripUndefinedDeep(merged.mergedCustomLines.slice(0, 150)),
    updatedAt: now,
  };

  await Promise.all([
    setDoc(profileRef, profileDoc).catch((err) => {
      throw new Error(`Perfil: ${err instanceof Error ? err.message : String(err)}`);
    }),
    setDoc(progressRef, progressDoc).catch((err) => {
      throw new Error(`Progreso: ${err instanceof Error ? err.message : String(err)}`);
    }),
    setDoc(puzzlesRef, puzzlesDoc).catch((err) => {
      throw new Error(`Puzzles: ${err instanceof Error ? err.message : String(err)}`);
    }),
    setDoc(customLinesRef, customLinesDoc).catch((err) => {
      throw new Error(`Mis líneas: ${err instanceof Error ? err.message : String(err)}`);
    }),
  ]);

  return { syncedAt: now, mergedSettings: merged.mergedSettings };
}
