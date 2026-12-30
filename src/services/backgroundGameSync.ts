import {
  buildSyncKey,
  listImportedGames,
  loadGameSyncState,
  saveGameSyncState,
  upsertImportedGames,
} from '../db/database';
import { fetchLichessProfile, syncLichessGames } from './lichessService';
import { fetchChessComProfile, syncChessComGames } from './chessComService';
import { recomputeAndSaveMyGameSnapshot } from './gameLibraryCache';
import type { AppSettings, ChessComProfile, LichessProfile } from '../types/chess';

const MIN_AUTO_SYNC_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes cooldown between automatic checks

type GamesChangedListener = () => void;
const listeners = new Set<GamesChangedListener>();

export function subscribeBackgroundGamesUpdated(listener: GamesChangedListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyGamesUpdated() {
  for (const l of listeners) l();
}

let activeSyncPromise: Promise<{
  newGamesCount: number;
  updatedLichessProfile?: LichessProfile;
  updatedChessComProfile?: ChessComProfile;
}> | null = null;

/**
 * Quietly refreshes linked Lichess and Chess.com profiles + incrementally downloads
 * ONLY newly played games in the background when the app opens.
 * - Skips silently if offline or synced within the last 5 minutes (unless `force` is true).
 * - Never blocks UI; notifies subscribed views when new games arrive.
 */
export async function runBackgroundGameSync(
  settings: AppSettings,
  options: { force?: boolean } = {},
): Promise<{
  newGamesCount: number;
  updatedLichessProfile?: LichessProfile;
  updatedChessComProfile?: ChessComProfile;
}> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { newGamesCount: 0 };
  }
  if (!settings.autoSyncGames && !options.force) {
    return { newGamesCount: 0 };
  }
  if (!settings.lichessProfile && !settings.chessComProfile) {
    return { newGamesCount: 0 };
  }

  if (activeSyncPromise) return activeSyncPromise;

  activeSyncPromise = (async () => {
    let newGamesCount = 0;
    let updatedLichessProfile: LichessProfile | undefined;
    let updatedChessComProfile: ChessComProfile | undefined;
    const now = Date.now();

    // 1. Lichess incremental background sync + live Elo refresh
    if (settings.lichessProfile?.username) {
      const username = settings.lichessProfile.username;
      const lower = username.toLowerCase();
      const prevSync = await loadGameSyncState('lichess', lower);
      const due =
        options.force ||
        !prevSync ||
        now - prevSync.lastSyncedAt >= MIN_AUTO_SYNC_INTERVAL_MS;

      if (due) {
        try {
          // Refresh live ratings so default Sparring Elo stays matched to current rating!
          const freshProfile = await fetchLichessProfile(username);
          updatedLichessProfile = {
            ...freshProfile,
            linkedAt: settings.lichessProfile.linkedAt || freshProfile.linkedAt,
          };
        } catch {
          // Non-fatal; keep existing profile
        }

        try {
          let newestGameAt = prevSync?.newestGameAt ?? 0;
          const res = await syncLichessGames(username, prevSync, {
            // If first-ever background sync without prior sync state, limit softly to 300 newest
            // so startup stays lightweight (user can pull full history from Analizar anytime).
            maxGames: prevSync && prevSync.newestGameAt > 0 ? undefined : 300,
            onBatch: async (batch) => {
              await upsertImportedGames(batch);
              for (const g of batch) {
                if (g.createdAt > newestGameAt) newestGameAt = g.createdAt;
              }
            },
          });
          newGamesCount += res.totalFetched;
          newestGameAt = Math.max(newestGameAt, res.newestGameAt);
          const stored = await listImportedGames({ source: 'lichess', username: lower });
          await saveGameSyncState({
            key: buildSyncKey('lichess', lower),
            source: 'lichess',
            username: lower,
            lastSyncedAt: Date.now(),
            newestGameAt,
            syncedArchives: prevSync?.syncedArchives ?? [],
            totalStored: stored.length,
          });
          if (res.totalFetched > 0) {
            await recomputeAndSaveMyGameSnapshot(undefined, settings);
            notifyGamesUpdated();
          }
        } catch {
          // Silent background failure
        }
      }
    }

    // 2. Chess.com incremental background sync + live Elo refresh
    if (settings.chessComProfile?.username) {
      const username = settings.chessComProfile.username;
      const lower = username.toLowerCase();
      const prevSync = await loadGameSyncState('chesscom', lower);
      const due =
        options.force ||
        !prevSync ||
        now - prevSync.lastSyncedAt >= MIN_AUTO_SYNC_INTERVAL_MS;

      if (due) {
        try {
          const freshProfile = await fetchChessComProfile(username);
          updatedChessComProfile = {
            ...freshProfile,
            linkedAt: settings.chessComProfile.linkedAt || freshProfile.linkedAt,
          };
        } catch {
          // Non-fatal
        }

        try {
          const syncedSet = new Set<string>(prevSync?.syncedArchives ?? []);
          let newestGameAt = prevSync?.newestGameAt ?? 0;
          const res = await syncChessComGames(username, prevSync, {
            onBatch: async (batch, completedArchiveUrl) => {
              await upsertImportedGames(batch);
              if (completedArchiveUrl) syncedSet.add(completedArchiveUrl);
              for (const g of batch) {
                if (g.createdAt > newestGameAt) newestGameAt = g.createdAt;
              }
            },
          });
          newGamesCount += res.totalFetched;
          newestGameAt = Math.max(newestGameAt, res.newestGameAt);
          for (const a of res.syncedArchives) syncedSet.add(a);
          const stored = await listImportedGames({ source: 'chesscom', username: lower });
          await saveGameSyncState({
            key: buildSyncKey('chesscom', lower),
            source: 'chesscom',
            username: lower,
            lastSyncedAt: Date.now(),
            newestGameAt,
            syncedArchives: Array.from(syncedSet),
            totalStored: stored.length,
          });
          if (res.totalFetched > 0) {
            await recomputeAndSaveMyGameSnapshot(undefined, settings);
            notifyGamesUpdated();
          }
        } catch {
          // Silent background failure
        }
      }
    }

    return { newGamesCount, updatedLichessProfile, updatedChessComProfile };
  })();

  try {
    return await activeSyncPromise;
  } finally {
    activeSyncPromise = null;
  }
}
