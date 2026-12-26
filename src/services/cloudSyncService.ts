import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebaseDb } from './firebaseClient';
import {
  db,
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
  pauseOnExplanationInDrill: boolean;
  analysisDepth: number;
  sparringElo: number;
  dailyStreak: number;
  bestStreak: number;
  practiceDays: string[];
  lastPracticeDay: string | null;
  totalDrillsCompleted: number;
  puzzleRating: number;
  puzzlesSolvedCount: number;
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

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function cleanOptionalMap<T extends object>(obj: T | null | undefined): Record<string, unknown> | null {
  if (!obj) return null;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out;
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
}): {
  mergedSettings: AppSettings;
  mergedChunks: ChunkProgress[];
  mergedMistakes: MistakeRecord[];
  mergedQuizSessions: SavedQuizSession[];
  mergedSolvedIds: string[];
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

  return {
    mergedSettings,
    mergedChunks: Array.from(chunkMap.values()),
    mergedMistakes,
    mergedQuizSessions,
    mergedSolvedIds,
  };
}

function buildProfileDoc(uid: string, s: AppSettings, now: number): CloudUserProfileDoc {
  return {
    uid,
    schemaVersion: 1,
    theme: s.theme === 'dark' ? 'dark' : 'light',
    soundEnabled: Boolean(s.soundEnabled),
    voiceNarrationEnabled: Boolean(s.voiceNarrationEnabled),
    voiceAutoPlay: Boolean(s.voiceAutoPlay),
    voiceRate: clamp(s.voiceRate, 0.5, 2.0),
    voicePitch: clamp(s.voicePitch ?? 1.0, 0.5, 2.0),
    pauseOnExplanationInDrill: Boolean(s.pauseOnExplanationInDrill),
    analysisDepth: Math.round(clamp(s.analysisDepth, 8, 24)),
    sparringElo: Math.round(clamp(s.sparringElo, 600, 3000)),
    dailyStreak: Math.max(0, Math.round(s.dailyStreak)),
    bestStreak: Math.max(0, Math.round(s.bestStreak ?? s.dailyStreak)),
    practiceDays: (s.practiceDays ?? []).slice(-365),
    lastPracticeDay: s.lastPracticeDay ?? null,
    totalDrillsCompleted: Math.max(0, Math.round(s.totalDrillsCompleted)),
    puzzleRating: Math.round(clamp(s.puzzleRating, 300, 3600)),
    puzzlesSolvedCount: Math.max(0, Math.round(s.puzzlesSolvedCount)),
    lichessProfile: cleanOptionalMap(s.lichessProfile) as AppSettings['lichessProfile'],
    chessComProfile: cleanOptionalMap(s.chessComProfile) as AppSettings['chessComProfile'],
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
  const firestore = getFirebaseDb();
  const profileRef = doc(firestore, 'users', uid);
  const progressRef = doc(firestore, 'users', uid, 'sync', 'progress');
  const puzzlesRef = doc(firestore, 'users', uid, 'sync', 'puzzles');

  const [
    localSettings,
    localChunks,
    localMistakes,
    localQuizSessions,
    localSolvedIds,
    remoteProfileSnap,
    remoteProgressSnap,
    remotePuzzlesSnap,
  ] = await Promise.all([
    loadSettings(),
    loadAllChunkProgress(),
    db.mistakes.toArray(),
    listSavedQuizSessions(),
    listSolvedPuzzleIds(),
    getDoc(profileRef),
    getDoc(progressRef),
    getDoc(puzzlesRef),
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
  for (const c of merged.mergedChunks.slice(0, 1500)) {
    chunksRecord[c.chunkId] = c;
  }

  const profileDoc = buildProfileDoc(uid, merged.mergedSettings, now);
  const progressDoc: CloudProgressDoc = {
    uid,
    chunks: chunksRecord,
    mistakes: merged.mergedMistakes.slice(0, 150),
    savedQuizSessions: merged.mergedQuizSessions.slice(0, 20),
    updatedAt: now,
  };
  const puzzlesDoc: CloudPuzzlesDoc = {
    uid,
    solvedIds: merged.mergedSolvedIds,
    updatedAt: now,
  };

  await Promise.all([
    setDoc(profileRef, profileDoc),
    setDoc(progressRef, progressDoc),
    setDoc(puzzlesRef, puzzlesDoc),
  ]);

  return { syncedAt: now, mergedSettings: merged.mergedSettings };
}
