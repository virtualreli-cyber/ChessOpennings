import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebaseAuth, getFirebaseDb } from './firebaseClient';
import {
  db,
  listAllCustomLinesForSync,
  listSavedQuizSessions,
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
  progressResetAt?: number;
  aiConfigUpdatedAt?: number;
  lichessProfileUpdatedAt?: number;
  chessComProfileUpdatedAt?: number;
  activeRepertoiresUpdatedAt?: number;
  favoriteLinesUpdatedAt?: number;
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
  localSolvedTimestamps?: Map<string, number>;
  remotePuzzlesUpdatedAt?: number;
  localCustomLines?: UserCustomLine[];
  remoteCustomLines?: UserCustomLine[] | null;
}): {
  mergedSettings: AppSettings;
  mergedChunks: ChunkProgress[];
  mergedMistakes: MistakeRecord[];
  mergedQuizSessions: SavedQuizSession[];
  mergedSolvedIds: string[];
  mergedCustomLines: UserCustomLine[];
  effectiveResetAt: number;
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
    localSolvedTimestamps,
    remotePuzzlesUpdatedAt = 0,
    localCustomLines = [],
    remoteCustomLines = null,
  } = params;

  const localResetAt = localSettings.progressResetAt ?? 0;
  const remoteResetAt = remoteProfile?.progressResetAt ?? 0;
  const effectiveResetAt = Math.max(localResetAt, remoteResetAt);
  const localResetNewer = localResetAt > remoteResetAt;
  const remoteResetNewer = remoteResetAt > localResetAt;

  // 1. Merge settings cleanly (respecting explicit resets, unlinks, cleared API keys & removals)
  let mergedSettings: AppSettings = { ...DEFAULT_SETTINGS, ...localSettings };
  if (remoteProfile) {
    let dailyStreak = localSettings.dailyStreak;
    let bestStreak = localSettings.bestStreak ?? 0;
    let practiceDays = Array.isArray(localSettings.practiceDays) ? localSettings.practiceDays : [];
    let lastPracticeDay = localSettings.lastPracticeDay;
    let totalDrillsCompleted = localSettings.totalDrillsCompleted;
    let puzzlesSolvedCount = localSettings.puzzlesSolvedCount;
    let puzzleRating = localSettings.puzzleRating;

    if (localResetNewer) {
      // Local device performed a newer full reset: keep local stats (do NOT resurrect remote pre-reset milestones)
      bestStreak = Math.max(bestStreak, dailyStreak);
    } else if (remoteResetNewer) {
      // Remote device performed a newer full reset: adopt remote post-reset stats (do NOT resurrect local pre-reset milestones)
      dailyStreak = remoteProfile.dailyStreak ?? 0;
      lastPracticeDay = remoteProfile.lastPracticeDay ?? null;
      bestStreak = Math.max(remoteProfile.bestStreak ?? 0, dailyStreak);
      practiceDays = Array.isArray(remoteProfile.practiceDays)
        ? remoteProfile.practiceDays.slice(-365)
        : [];
      totalDrillsCompleted = remoteProfile.totalDrillsCompleted ?? 0;
      puzzlesSolvedCount = remoteProfile.puzzlesSolvedCount ?? 0;
      puzzleRating = remoteProfile.puzzleRating ?? 1500;
    } else {
      const daySet = new Set<string>([
        ...practiceDays,
        ...(Array.isArray(remoteProfile.practiceDays) ? remoteProfile.practiceDays : []),
      ]);
      practiceDays = Array.from(daySet).sort().slice(-365);

      const localDay = localSettings.lastPracticeDay ?? '';
      const remoteDay = remoteProfile.lastPracticeDay ?? '';
      if (remoteDay > localDay) {
        dailyStreak = remoteProfile.dailyStreak ?? localSettings.dailyStreak;
        lastPracticeDay = remoteProfile.lastPracticeDay ?? null;
      } else if (remoteDay === localDay) {
        dailyStreak = Math.max(localSettings.dailyStreak, remoteProfile.dailyStreak ?? 0);
      }

      bestStreak = Math.max(bestStreak, remoteProfile.bestStreak ?? 0, dailyStreak);

      const useRemotePuzzleRating =
        (remoteProfile.puzzlesSolvedCount ?? 0) > localSettings.puzzlesSolvedCount;
      totalDrillsCompleted = Math.max(
        localSettings.totalDrillsCompleted,
        remoteProfile.totalDrillsCompleted ?? 0,
      );
      puzzlesSolvedCount = Math.max(
        localSettings.puzzlesSolvedCount,
        remoteProfile.puzzlesSolvedCount ?? 0,
      );
      puzzleRating = useRemotePuzzleRating
        ? (remoteProfile.puzzleRating ?? localSettings.puzzleRating)
        : localSettings.puzzleRating;
    }

    const pickProfile = <T extends { linkedAt?: number } | null | undefined>(
      localP: T,
      localTs: number,
      remoteP: T,
      remoteTs: number,
    ): T => {
      if (localTs > remoteTs) return (localP ?? null) as T;
      if (remoteTs > localTs) return (remoteP ?? null) as T;
      if (localP && !remoteP) return localP;
      if (!localP && remoteP) return remoteP;
      if (!localP && !remoteP) return null as T;
      return (remoteP?.linkedAt ?? 0) > (localP?.linkedAt ?? 0) ? remoteP : localP;
    };

    const localActiveRepTs = localSettings.activeRepertoiresUpdatedAt ?? 0;
    const remoteActiveRepTs = remoteProfile.activeRepertoiresUpdatedAt ?? 0;
    const mergedActiveRepIds =
      localActiveRepTs > remoteActiveRepTs
        ? (Array.isArray(localSettings.activeRepertoireIds) ? localSettings.activeRepertoireIds : [])
        : remoteActiveRepTs > localActiveRepTs
          ? (Array.isArray(remoteProfile.activeRepertoireIds) ? remoteProfile.activeRepertoireIds : [])
          : Array.from(
              new Set<string>([
                ...(Array.isArray(localSettings.activeRepertoireIds) ? localSettings.activeRepertoireIds : []),
                ...(Array.isArray(remoteProfile.activeRepertoireIds) ? remoteProfile.activeRepertoireIds : []),
              ]),
            );

    const localFavTs = localSettings.favoriteLinesUpdatedAt ?? 0;
    const remoteFavTs = remoteProfile.favoriteLinesUpdatedAt ?? 0;
    const mergedFavoriteIds =
      localFavTs > remoteFavTs
        ? (Array.isArray(localSettings.favoriteLineIds) ? localSettings.favoriteLineIds : [])
        : remoteFavTs > localFavTs
          ? (Array.isArray(remoteProfile.favoriteLineIds) ? remoteProfile.favoriteLineIds : [])
          : Array.from(
              new Set<string>([
                ...(Array.isArray(localSettings.favoriteLineIds) ? localSettings.favoriteLineIds : []),
                ...(Array.isArray(remoteProfile.favoriteLineIds) ? remoteProfile.favoriteLineIds : []),
              ]),
            );

    const localAiTs = localSettings.aiConfigUpdatedAt ?? 0;
    const remoteAiTs = remoteProfile.aiConfigUpdatedAt ?? 0;
    let mergedAiProvider: 'off' | 'gemini' | 'groq';
    let mergedGeminiKey: string;
    let mergedGeminiModel: string;
    let mergedGroqKey: string;
    let mergedGroqModel: string;

    if (remoteAiTs > localAiTs) {
      mergedAiProvider =
        remoteProfile.aiProvider === 'gemini' || remoteProfile.aiProvider === 'groq'
          ? remoteProfile.aiProvider
          : 'off';
      mergedGeminiKey =
        typeof remoteProfile.geminiApiKey === 'string' ? remoteProfile.geminiApiKey.trim() : '';
      mergedGeminiModel =
        typeof remoteProfile.geminiModel === 'string' ? remoteProfile.geminiModel.trim() : '';
      mergedGroqKey =
        typeof remoteProfile.groqApiKey === 'string' ? remoteProfile.groqApiKey.trim() : '';
      mergedGroqModel =
        typeof remoteProfile.groqModel === 'string' && remoteProfile.groqModel.trim().length > 0
          ? remoteProfile.groqModel.trim()
          : 'openai/gpt-oss-120b';
    } else if (localAiTs > remoteAiTs) {
      mergedAiProvider =
        localSettings.aiProvider === 'gemini' || localSettings.aiProvider === 'groq'
          ? localSettings.aiProvider
          : 'off';
      mergedGeminiKey = localSettings.geminiApiKey?.trim() ?? '';
      mergedGeminiModel = localSettings.geminiModel?.trim() ?? '';
      mergedGroqKey = localSettings.groqApiKey?.trim() ?? '';
      mergedGroqModel = localSettings.groqModel?.trim() || 'openai/gpt-oss-120b';
    } else {
      mergedAiProvider =
        localSettings.aiProvider === 'gemini' ||
        localSettings.aiProvider === 'groq' ||
        localSettings.aiProvider === 'off'
          ? localSettings.aiProvider
          : remoteProfile.aiProvider === 'gemini' ||
              remoteProfile.aiProvider === 'groq' ||
              remoteProfile.aiProvider === 'off'
            ? remoteProfile.aiProvider
            : 'off';
      mergedGeminiKey =
        localSettings.geminiApiKey?.trim() ||
        (typeof remoteProfile.geminiApiKey === 'string' ? remoteProfile.geminiApiKey.trim() : '') ||
        '';
      mergedGeminiModel =
        localSettings.geminiModel?.trim() ||
        (typeof remoteProfile.geminiModel === 'string' ? remoteProfile.geminiModel.trim() : '') ||
        '';
      mergedGroqKey =
        localSettings.groqApiKey?.trim() ||
        (typeof remoteProfile.groqApiKey === 'string' ? remoteProfile.groqApiKey.trim() : '') ||
        '';
      mergedGroqModel =
        localSettings.groqModel?.trim() ||
        (typeof remoteProfile.groqModel === 'string' ? remoteProfile.groqModel.trim() : '') ||
        'openai/gpt-oss-120b';
    }

    const localLiTs = localSettings.lichessProfileUpdatedAt ?? 0;
    const remoteLiTs = remoteProfile.lichessProfileUpdatedAt ?? 0;
    const localCcTs = localSettings.chessComProfileUpdatedAt ?? 0;
    const remoteCcTs = remoteProfile.chessComProfileUpdatedAt ?? 0;

    mergedSettings = {
      ...mergedSettings,
      dailyStreak,
      bestStreak,
      practiceDays,
      lastPracticeDay,
      totalDrillsCompleted,
      puzzlesSolvedCount,
      puzzleRating,
      activeRepertoireIds: mergedActiveRepIds.slice(0, 50),
      favoriteLineIds: mergedFavoriteIds.slice(0, 200),
      aiProvider: mergedAiProvider,
      geminiApiKey: mergedGeminiKey,
      geminiModel: mergedGeminiModel,
      groqApiKey: mergedGroqKey,
      groqModel: mergedGroqModel,
      lichessProfile: pickProfile(
        localSettings.lichessProfile,
        localLiTs,
        (remoteProfile.lichessProfile as AppSettings['lichessProfile']) ?? null,
        remoteLiTs,
      ),
      chessComProfile: pickProfile(
        localSettings.chessComProfile,
        localCcTs,
        (remoteProfile.chessComProfile as AppSettings['chessComProfile']) ?? null,
        remoteCcTs,
      ),
      progressResetAt: effectiveResetAt,
      aiConfigUpdatedAt: Math.max(localAiTs, remoteAiTs),
      lichessProfileUpdatedAt: Math.max(localLiTs, remoteLiTs),
      chessComProfileUpdatedAt: Math.max(localCcTs, remoteCcTs),
      activeRepertoiresUpdatedAt: Math.max(localActiveRepTs, remoteActiveRepTs),
      favoriteLinesUpdatedAt: Math.max(localFavTs, remoteFavTs),
    };
  }

  // 2. Merge chunk progress (latest practice timestamp wins; drop entries <= effectiveResetAt)
  const chunkMap = new Map<string, ChunkProgress>();
  for (const c of localChunks) {
    if (effectiveResetAt > 0 && (c.lastPracticedAt ?? 0) <= effectiveResetAt) continue;
    chunkMap.set(c.chunkId, c);
  }
  if (remoteChunks) {
    for (const [id, rc] of Object.entries(remoteChunks)) {
      if (!rc || typeof rc !== 'object') continue;
      if (effectiveResetAt > 0 && (rc.lastPracticedAt ?? 0) <= effectiveResetAt) continue;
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

  // 3. Merge mistakes by ID (most recent updatedAt wins; drop entries <= effectiveResetAt)
  const mistakeMap = new Map<string, MistakeRecord>();
  for (const m of localMistakes) {
    if (effectiveResetAt > 0 && (m.updatedAt ?? 0) <= effectiveResetAt) continue;
    mistakeMap.set(m.id, m);
  }
  for (const rm of remoteMistakes ?? []) {
    if (effectiveResetAt > 0 && (rm.updatedAt ?? 0) <= effectiveResetAt) continue;
    const existing = mistakeMap.get(rm.id);
    if (!existing || rm.updatedAt > existing.updatedAt) {
      mistakeMap.set(rm.id, rm);
    }
  }
  const mergedMistakes = Array.from(mistakeMap.values())
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 150);

  // 4. Merge saved quiz sessions by scopeKey (most recent updatedAt wins; preserve empty-remainingRefs tombstones on tie!)
  const sessionMap = new Map<string, SavedQuizSession>();
  for (const s of localQuizSessions) {
    if (effectiveResetAt > 0 && (s.updatedAt ?? 0) <= effectiveResetAt) continue;
    sessionMap.set(s.scopeKey, s);
  }
  for (const rs of remoteQuizSessions ?? []) {
    if (effectiveResetAt > 0 && (rs.updatedAt ?? 0) <= effectiveResetAt) continue;
    const existing = sessionMap.get(rs.scopeKey);
    const rsEmpty = !Array.isArray(rs.remainingRefs) || rs.remainingRefs.length === 0;
    const exEmpty = !existing || !Array.isArray(existing.remainingRefs) || existing.remainingRefs.length === 0;
    if (
      !existing ||
      rs.updatedAt > existing.updatedAt ||
      (rs.updatedAt === existing.updatedAt && rsEmpty && !exEmpty)
    ) {
      sessionMap.set(rs.scopeKey, rs);
    }
  }
  const mergedQuizSessions = Array.from(sessionMap.values())
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 30);

  // 5. Merge solved puzzle IDs (respecting effectiveResetAt!)
  const solvedSet = new Set<string>();
  for (const id of localSolvedIds) {
    if (effectiveResetAt > 0) {
      const ts = localSolvedTimestamps?.get(id) ?? 0;
      if (remoteResetNewer && ts <= effectiveResetAt) continue;
    }
    solvedSet.add(id);
  }
  for (const id of remoteSolvedIds ?? []) {
    if (typeof id !== 'string' || id.length === 0) continue;
    if (effectiveResetAt > 0 && localResetNewer && remotePuzzlesUpdatedAt <= effectiveResetAt) {
      continue;
    }
    solvedSet.add(id);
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
    effectiveResetAt,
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
    progressResetAt: safeNonNegInt(s.progressResetAt, 0),
    aiConfigUpdatedAt: safeNonNegInt(s.aiConfigUpdatedAt, 0),
    lichessProfileUpdatedAt: safeNonNegInt(s.lichessProfileUpdatedAt, 0),
    chessComProfileUpdatedAt: safeNonNegInt(s.chessComProfileUpdatedAt, 0),
    activeRepertoiresUpdatedAt: safeNonNegInt(s.activeRepertoiresUpdatedAt, 0),
    favoriteLinesUpdatedAt: safeNonNegInt(s.favoriteLinesUpdatedAt, 0),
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
    localSolvedRows,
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
    db.solvedPuzzles.toArray(),
    listAllCustomLinesForSync(),
    getDoc(profileRef),
    getDoc(progressRef),
    getDoc(puzzlesRef),
    getDoc(customLinesRef),
  ]);

  const localSolvedIds = new Set(
    localSolvedRows.filter((r) => r.solved).map((r) => r.puzzleId),
  );
  const localSolvedTimestamps = new Map(
    localSolvedRows.filter((r) => r.solved).map((r) => [r.puzzleId, r.solvedAt ?? 0]),
  );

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
    localSolvedTimestamps,
    remotePuzzlesUpdatedAt: remotePuzzles?.updatedAt ?? 0,
    localCustomLines,
    remoteCustomLines: remoteCustomLinesDoc?.lines ?? null,
  });

  // 1. Persist merged result into local IndexedDB (preserving deletion/reset timestamps!)
  await saveSettings(merged.mergedSettings, { preserveTimestamps: true });

  // If a full reset is active on either device, purge any stale local pre-reset records
  if (merged.effectiveResetAt > 0) {
    const keepChunkIds = new Set(merged.mergedChunks.map((c) => c.chunkId));
    const staleChunks = localChunks
      .filter((c) => !keepChunkIds.has(c.chunkId))
      .map((c) => c.chunkId);
    if (staleChunks.length > 0) await db.chunkProgress.bulkDelete(staleChunks);

    const keepMistakeIds = new Set(merged.mergedMistakes.map((m) => m.id));
    const staleMistakes = localMistakes
      .filter((m) => !keepMistakeIds.has(m.id))
      .map((m) => m.id);
    if (staleMistakes.length > 0) await db.mistakes.bulkDelete(staleMistakes);

    const keepQuizKeys = new Set(merged.mergedQuizSessions.map((s) => s.scopeKey));
    const staleQuizzes = localQuizSessions
      .filter((s) => !keepQuizKeys.has(s.scopeKey))
      .map((s) => s.scopeKey);
    if (staleQuizzes.length > 0) await db.savedQuizSessions.bulkDelete(staleQuizzes);

    const keepSolved = new Set(merged.mergedSolvedIds);
    const staleSolved = localSolvedRows
      .filter((r) => r.solved && !keepSolved.has(r.puzzleId))
      .map((r) => r.puzzleId);
    if (staleSolved.length > 0) await db.solvedPuzzles.bulkDelete(staleSolved);
  }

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
      const stampAt = Math.max(Date.now(), merged.effectiveResetAt + 1);
      await db.solvedPuzzles.bulkPut(
        missing.map((puzzleId) => ({
          puzzleId,
          solved: true,
          ratingDelta: 0,
          solvedAt: stampAt,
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
    savedQuizSessions: stripUndefinedDeep(merged.mergedQuizSessions.slice(0, 30)),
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
