import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Cpu,
  Database,
  ExternalLink,
  Link2,
  RefreshCw,
  Search,
  Square,
  Unlink,
} from 'lucide-react';
import { UnifiedLichessAnalyzer } from './UnifiedLichessAnalyzer';
import { AnalysisBoardView } from './AnalysisBoardView';
import { SaveCustomLineModal } from './SaveCustomLineModal';
import { parsePgnToMoves } from '../engine/customLines';
import { fetchLichessProfile, syncLichessGames } from '../services/lichessService';
import {
  fetchChessComProfile,
  syncChessComGames,
  type SyncProgressInfo,
} from '../services/chessComService';
import {
  getCachedLibrarySync,
  loadLibraryOnce,
  recomputeAndSaveMyGameSnapshot,
  refreshLibraryCache,
  setCachedGamesImmediate,
  subscribeLibraryUpdated,
} from '../services/gameLibraryCache';
import { analyzeLichessGameWithStockfish } from '../engine/gameAnalyzer';
import {
  buildSyncKey,
  clearImportedGamesForAccount,
  listImportedGames,
  loadGameSyncState,
  saveAnalyzedGame,
  saveGameSyncState,
  upsertImportedGames,
} from '../db/database';
import type {
  AnalyzedGameRecord,
  AppSettings,
  GamePlatform,
  GameSyncState,
  ImportedGameRecord,
  PieceColor,
  UserCustomLine,
} from '../types/chess';

interface LichessAnalysisViewProps {
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  externalPosition?: { fen: string; title: string; color: PieceColor; autoSparring?: boolean } | null;
  onClearExternal?: () => void;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
}

function formatShortDate(ms: number): string {
  const d = new Date(ms);
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: '2-digit' });
}

/**
 * Unified Lichess.org + Chess.com Account Sync + Local IndexedDB Persistence
 * + Lotus-style Stockfish 19 Post-Game Review + Free Analysis / Sparring.
 */
export function LichessAnalysisView({
  settings,
  onUpdateSettings,
  externalPosition,
  onClearExternal,
  onSaveCustomLine,
}: LichessAnalysisViewProps) {
  const [subTab, setSubTab] = useState<'games' | 'free'>(
    externalPosition ? 'free' : 'games',
  );
  const [saveGameTarget, setSaveGameTarget] = useState<{
    moves: Array<{ san: string; evalCp: number }>;
    color: PieceColor;
  } | null>(null);

  // Account linking inputs
  const [lichessInput, setLichessInput] = useState(settings.lichessProfile?.username ?? '');
  const [chessComInput, setChessComInput] = useState(settings.chessComProfile?.username ?? '');
  const [connectingPlatform, setConnectingPlatform] = useState<GamePlatform | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Locally persisted games + sync metadata (initialized synchronously from RAM cache — 0ms tab switch!)
  const initialLib = useMemo(() => getCachedLibrarySync(), []);
  const [storedGames, setStoredGames] = useState<ImportedGameRecord[]>(initialLib.storedGames);
  const [syncStates, setSyncStates] = useState<{
    lichess?: GameSyncState;
    chesscom?: GameSyncState;
  }>(initialLib.syncStates);
  const [savedAnalyses, setSavedAnalyses] = useState<Map<string, AnalyzedGameRecord>>(
    initialLib.savedAnalyses,
  );

  // Live incremental sync job
  const [syncProgress, setSyncProgress] = useState<SyncProgressInfo | null>(null);
  const syncAbortRef = useRef<AbortController | null>(null);

  // Filters over local database
  const [sourceFilter, setSourceFilter] = useState<'all' | GamePlatform>('all');
  const [colorFilter, setColorFilter] = useState<'all' | PieceColor>('all');
  const [resultFilter, setResultFilter] = useState<'all' | 'win' | 'loss' | 'draw'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(30);

  // Live Stockfish 19 analysis job
  const [analyzingGameId, setAnalyzingGameId] = useState<string | null>(null);
  const [analyzeProgress, setAnalyzeProgress] = useState<{ cur: number; tot: number }>({ cur: 0, tot: 1 });
  const analyzeAbortRef = useRef<AbortController | null>(null);

  // Active Unified Lichess-style Game Analyzer (integrates review + live SF19 + mistake drill in ONE!)
  const [reviewRecord, setReviewRecord] = useState<AnalyzedGameRecord | null>(null);

  useEffect(() => {
    if (externalPosition) setSubTab('free');
  }, [externalPosition]);

  const reloadLocalLibrary = useCallback(async (recomputeDiagnostics = false) => {
    const snap = recomputeDiagnostics
      ? await (async () => {
          await recomputeAndSaveMyGameSnapshot(undefined, settings);
          return getCachedLibrarySync();
        })()
      : await refreshLibraryCache(settings);

    setStoredGames(snap.storedGames);
    setSavedAnalyses(snap.savedAnalyses);
    setSyncStates(snap.syncStates);
  }, [settings]);

  // Read instantly from RAM cache (or once from IndexedDB if cold) + refresh only when new games arrive
  useEffect(() => {
    if (!getCachedLibrarySync().hydrated) {
      void loadLibraryOnce(settings).then((snap) => {
        setStoredGames(snap.storedGames);
        setSavedAnalyses(snap.savedAnalyses);
        setSyncStates(snap.syncStates);
      });
    }
    return subscribeLibraryUpdated(() => {
      const snap = getCachedLibrarySync();
      setStoredGames(snap.storedGames);
      setSavedAnalyses(snap.savedAnalyses);
      setSyncStates(snap.syncStates);
    });
  }, [settings]);

  const runPlatformSync = useCallback(
    async (platform: GamePlatform, username: string) => {
      syncAbortRef.current?.abort();
      const ctrl = new AbortController();
      syncAbortRef.current = ctrl;
      setStatusError(null);

      const lower = username.trim().toLowerCase();
      const prevSync = await loadGameSyncState(platform, lower);
      const syncedArchivesSet = new Set<string>(prevSync?.syncedArchives ?? []);
      let newestGameAt = prevSync?.newestGameAt ?? 0;

      try {
        if (platform === 'lichess') {
          const res = await syncLichessGames(username, prevSync, {
            signal: ctrl.signal,
            onBatch: async (batch) => {
              await upsertImportedGames(batch);
              for (const g of batch) {
                if (g.createdAt > newestGameAt) newestGameAt = g.createdAt;
              }
              const updated = await listImportedGames();
              setCachedGamesImmediate(updated);
              setStoredGames(updated);
            },
            onProgress: (info) => setSyncProgress(info),
          });
          newestGameAt = Math.max(newestGameAt, res.newestGameAt);
        } else {
          const res = await syncChessComGames(username, prevSync, {
            signal: ctrl.signal,
            onBatch: async (batch, completedArchiveUrl) => {
              await upsertImportedGames(batch);
              if (completedArchiveUrl) syncedArchivesSet.add(completedArchiveUrl);
              for (const g of batch) {
                if (g.createdAt > newestGameAt) newestGameAt = g.createdAt;
              }
              const updated = await listImportedGames();
              setCachedGamesImmediate(updated);
              setStoredGames(updated);
              // Persist archive checkpoint right away so stopping midway never loses progress!
              const platformCount = updated.filter(
                (g) => g.source === 'chesscom' && g.username === lower,
              ).length;
              await saveGameSyncState({
                key: buildSyncKey('chesscom', lower),
                source: 'chesscom',
                username: lower,
                lastSyncedAt: Date.now(),
                newestGameAt,
                syncedArchives: Array.from(syncedArchivesSet),
                totalStored: platformCount,
              });
            },
            onProgress: (info) => setSyncProgress(info),
          });
          newestGameAt = Math.max(newestGameAt, res.newestGameAt);
          for (const a of res.syncedArchives) syncedArchivesSet.add(a);
        }

        const allAfter = await listImportedGames({ source: platform, username: lower });
        await saveGameSyncState({
          key: buildSyncKey(platform, lower),
          source: platform,
          username: lower,
          lastSyncedAt: Date.now(),
          newestGameAt,
          syncedArchives: Array.from(syncedArchivesSet),
          totalStored: allAfter.length,
        });
        await reloadLocalLibrary(true);
      } catch (err) {
        if (!ctrl.signal.aborted) {
          setStatusError(
            err instanceof Error ? err.message : 'Error sincronizando partidas.',
          );
        }
      } finally {
        setSyncProgress(null);
      }
    },
    [reloadLocalLibrary],
  );

  const handleLinkLichess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lichessInput.trim()) return;
    setConnectingPlatform('lichess');
    setStatusError(null);
    try {
      const profile = await fetchLichessProfile(lichessInput.trim());
      await onUpdateSettings({ lichessProfile: profile });
      setConnectingPlatform(null);
      await runPlatformSync('lichess', profile.username);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'No se pudo vincular Lichess.');
      setConnectingPlatform(null);
    }
  };

  const handleLinkChessCom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chessComInput.trim()) return;
    setConnectingPlatform('chesscom');
    setStatusError(null);
    try {
      const profile = await fetchChessComProfile(chessComInput.trim());
      await onUpdateSettings({ chessComProfile: profile });
      setConnectingPlatform(null);
      await runPlatformSync('chesscom', profile.username);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : 'No se pudo vincular Chess.com.');
      setConnectingPlatform(null);
    }
  };

  const handleUnlink = async (platform: GamePlatform) => {
    if (platform === 'lichess' && settings.lichessProfile) {
      await clearImportedGamesForAccount('lichess', settings.lichessProfile.username);
      await onUpdateSettings({ lichessProfile: null });
      setLichessInput('');
    } else if (platform === 'chesscom' && settings.chessComProfile) {
      await clearImportedGamesForAccount('chesscom', settings.chessComProfile.username);
      await onUpdateSettings({ chessComProfile: null });
      setChessComInput('');
    }
    await reloadLocalLibrary(true);
  };

  const handleAnalyzeGame = async (game: ImportedGameRecord) => {
    const cached = savedAnalyses.get(game.id);
    if (cached) {
      setReviewRecord(cached);
      return;
    }

    analyzeAbortRef.current?.abort();
    const ctrl = new AbortController();
    analyzeAbortRef.current = ctrl;
    setAnalyzingGameId(game.id);
    setAnalyzeProgress({ cur: 0, tot: game.movesCount * 2 });

    try {
      const record = await analyzeLichessGameWithStockfish(game, {
        depth: 12,
        signal: ctrl.signal,
        onProgress: (cur, tot) => setAnalyzeProgress({ cur, tot }),
      });
      await saveAnalyzedGame(record);
      await reloadLocalLibrary(true);
      setReviewRecord(record);
    } catch (err) {
      if (!ctrl.signal.aborted) {
        setStatusError(
          err instanceof Error ? err.message : 'Error durante el análisis con Stockfish.',
        );
      }
    } finally {
      setAnalyzingGameId(null);
    }
  };

  const counts = useMemo(() => {
    let lichess = 0;
    let chesscom = 0;
    for (const g of storedGames) {
      if (g.source === 'lichess') lichess += 1;
      else if (g.source === 'chesscom') chesscom += 1;
    }
    return { all: storedGames.length, lichess, chesscom };
  }, [storedGames]);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return storedGames.filter((g) => {
      if (sourceFilter !== 'all' && g.source !== sourceFilter) return false;
      if (colorFilter !== 'all' && g.userColor !== colorFilter) return false;
      if (resultFilter !== 'all' && g.result !== resultFilter) return false;
      if (q) {
        const hay = `${g.openingName} ${g.openingEco} ${g.whiteName} ${g.blackName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [storedGames, sourceFilter, colorFilter, resultFilter, searchQuery]);

  // =========================================================================
  // UNIFIED LICHESS.ORG-EXACT GAME ANALYZER (No separate magnifying glass!)
  // =========================================================================
  if (reviewRecord) {
    return (
      <UnifiedLichessAnalyzer
        record={reviewRecord}
        depth={settings.analysisDepth}
        settings={settings}
        onSaveCustomLine={onSaveCustomLine}
        onClose={() => setReviewRecord(null)}
      />
    );
  }

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-2 pb-24 space-y-3.5">
      {/* Top Sub-tabs: Mis Partidas | Tablero Stockfish 19 */}
      <div className="grid grid-cols-2 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => setSubTab('games')}
          className={`py-2.5 text-xs sm:text-sm font-black border-b-2 transition ${
            subTab === 'games'
              ? 'border-[var(--ink)] text-[var(--ink)]'
              : 'border-transparent text-[var(--ink-50)]'
          }`}
        >
          Mis Partidas {counts.all > 0 && `(${counts.all})`}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('free')}
          className={`py-2.5 text-xs sm:text-sm font-black border-b-2 transition ${
            subTab === 'free'
              ? 'border-[var(--ink)] text-[var(--ink)]'
              : 'border-transparent text-[var(--ink-50)]'
          }`}
        >
          Tablero Stockfish 19
        </button>
      </div>

      {subTab === 'free' ? (
        <AnalysisBoardView
          settings={settings}
          externalPosition={externalPosition}
          onClearExternal={onClearExternal}
          onSaveCustomLine={onSaveCustomLine}
        />
      ) : (
        <div className="space-y-3.5">
          {/* Dual Account Connectors: Lichess.org + Chess.com */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* LICHESS CARD */}
            <div className="lotus-card rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-xl bg-[var(--ink)] text-[var(--surface)] flex items-center justify-center shrink-0 text-xs font-black">
                    ♞
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xs font-black truncate">Lichess.org</h2>
                    {settings.lichessProfile && (
                      <div className="text-[11px] font-bold text-[#FF6600] truncate">
                        {settings.lichessProfile.username}
                      </div>
                    )}
                  </div>
                </div>

                {settings.lichessProfile && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={Boolean(syncProgress)}
                      onClick={() =>
                        void runPlatformSync('lichess', settings.lichessProfile!.username)
                      }
                      className="px-2.5 py-1.5 rounded-xl bg-[var(--inset)] text-[11px] font-black inline-flex items-center gap-1 disabled:opacity-40"
                      title="Descargar solo partidas nuevas"
                    >
                      <RefreshCw
                        className={`w-3 h-3 ${syncProgress?.platform === 'lichess' ? 'animate-spin' : ''}`}
                      />
                      Nuevas
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(syncProgress)}
                      onClick={() => void handleUnlink('lichess')}
                      className="p-1.5 rounded-xl bg-[var(--inset)] text-[var(--ink-50)] hover:text-[#E53935]"
                      title="Desvincular Lichess"
                    >
                      <Unlink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {settings.lichessProfile ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-1.5 text-center">
                    {[
                      { label: 'Rápida', val: settings.lichessProfile.rapidElo },
                      { label: 'Blitz', val: settings.lichessProfile.blitzElo },
                      { label: 'Bullet', val: settings.lichessProfile.bulletElo },
                    ].map((it) => (
                      <div key={it.label} className="rounded-xl bg-[var(--inset)] py-1.5 px-1">
                        <div className="text-[9px] font-bold text-[var(--ink-50)]">{it.label}</div>
                        <div className="text-xs font-black num-t">{it.val ?? '—'}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[var(--ink-50)]">
                    <span className="inline-flex items-center gap-1 font-bold">
                      <Database className="w-3 h-3 text-[#2F8D1B]" />
                      {counts.lichess} guardadas
                    </span>
                    {syncStates.lichess?.lastSyncedAt && (
                      <span>Act. {formatShortDate(syncStates.lichess.lastSyncedAt)}</span>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLinkLichess} className="flex gap-1.5">
                  <input
                    type="text"
                    value={lichessInput}
                    onChange={(e) => setLichessInput(e.target.value)}
                    placeholder="Usuario Lichess"
                    className="flex-1 min-w-0 px-2.5 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-semibold focus:outline-none focus:border-[#FF6600]"
                  />
                  <button
                    type="submit"
                    disabled={connectingPlatform !== null || Boolean(syncProgress)}
                    className="px-3 py-2 rounded-xl lotus-btn-orange text-xs font-black shrink-0 disabled:opacity-50 inline-flex items-center gap-1"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    {connectingPlatform === 'lichess' ? '...' : 'Unir'}
                  </button>
                </form>
              )}
            </div>

            {/* CHESS.COM CARD */}
            <div className="lotus-card rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-xl bg-[#7FA650] text-white flex items-center justify-center shrink-0 text-xs font-black">
                    ♟
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xs font-black truncate">Chess.com</h2>
                    {settings.chessComProfile && (
                      <div className="text-[11px] font-bold text-[#2F8D1B] truncate">
                        {settings.chessComProfile.username}
                      </div>
                    )}
                  </div>
                </div>

                {settings.chessComProfile && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={Boolean(syncProgress)}
                      onClick={() =>
                        void runPlatformSync('chesscom', settings.chessComProfile!.username)
                      }
                      className="px-2.5 py-1.5 rounded-xl bg-[var(--inset)] text-[11px] font-black inline-flex items-center gap-1 disabled:opacity-40"
                      title="Descargar solo meses/partidas nuevas"
                    >
                      <RefreshCw
                        className={`w-3 h-3 ${syncProgress?.platform === 'chesscom' ? 'animate-spin' : ''}`}
                      />
                      Nuevas
                    </button>
                    <button
                      type="button"
                      disabled={Boolean(syncProgress)}
                      onClick={() => void handleUnlink('chesscom')}
                      className="p-1.5 rounded-xl bg-[var(--inset)] text-[var(--ink-50)] hover:text-[#E53935]"
                      title="Desvincular Chess.com"
                    >
                      <Unlink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {settings.chessComProfile ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-1.5 text-center">
                    {[
                      { label: 'Rápida', val: settings.chessComProfile.rapidElo },
                      { label: 'Blitz', val: settings.chessComProfile.blitzElo },
                      { label: 'Bullet', val: settings.chessComProfile.bulletElo },
                    ].map((it) => (
                      <div key={it.label} className="rounded-xl bg-[var(--inset)] py-1.5 px-1">
                        <div className="text-[9px] font-bold text-[var(--ink-50)]">{it.label}</div>
                        <div className="text-xs font-black num-t">{it.val ?? '—'}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[var(--ink-50)]">
                    <span className="inline-flex items-center gap-1 font-bold">
                      <Database className="w-3 h-3 text-[#2F8D1B]" />
                      {counts.chesscom} guardadas
                    </span>
                    {syncStates.chesscom?.lastSyncedAt && (
                      <span>Act. {formatShortDate(syncStates.chesscom.lastSyncedAt)}</span>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLinkChessCom} className="flex gap-1.5">
                  <input
                    type="text"
                    value={chessComInput}
                    onChange={(e) => setChessComInput(e.target.value)}
                    placeholder="Usuario Chess.com"
                    className="flex-1 min-w-0 px-2.5 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-semibold focus:outline-none focus:border-[#7FA650]"
                  />
                  <button
                    type="submit"
                    disabled={connectingPlatform !== null || Boolean(syncProgress)}
                    className="px-3 py-2 rounded-xl bg-[#4E8A31] hover:bg-[#3F7326] text-white text-xs font-black shrink-0 disabled:opacity-50 inline-flex items-center gap-1"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    {connectingPlatform === 'chesscom' ? '...' : 'Unir'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {statusError && (
            <div className="rounded-xl bg-[#E53935]/12 border border-[#E53935]/30 px-3 py-2 text-xs font-bold text-[#E53935]">
              {statusError}
            </div>
          )}

          {/* Live Incremental Sync Progress Banner */}
          {syncProgress && (
            <div className="rounded-2xl bg-gradient-to-r from-[#FF5500] to-[#FF8A1F] text-white p-3.5 space-y-2 shadow-md">
              <div className="flex items-center justify-between gap-2 text-xs font-black">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                  {syncProgress.statusLabel}
                </span>
                <button
                  type="button"
                  onClick={() => syncAbortRef.current?.abort()}
                  className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-[11px] font-black inline-flex items-center gap-1 shrink-0"
                >
                  <Square className="w-3 h-3 fill-current" />
                  Parar
                </button>
              </div>
              {syncProgress.totalSteps > 0 && (
                <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-200"
                    style={{
                      width: `${Math.min(100, Math.round((syncProgress.currentStep / syncProgress.totalSteps) * 100))}%`,
                    }}
                  />
                </div>
              )}
              <div className="text-[10px] text-white/90">
                Se guardan en tu dispositivo automáticamente para no volver a descargarlas.
              </div>
            </div>
          )}

          {/* Live Stockfish 19 Game Analysis Progress Banner */}
          {analyzingGameId && (
            <div className="rounded-2xl bg-[#1E62D0] text-white p-3.5 space-y-2 shadow-md">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 animate-pulse" />
                  Analizando partida con Stockfish 19 NNUE...
                </span>
                <span className="num-t">
                  {Math.min(
                    100,
                    Math.round((analyzeProgress.cur / Math.max(1, analyzeProgress.tot)) * 100),
                  )}
                  %
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-200"
                  style={{
                    width: `${Math.min(100, Math.round((analyzeProgress.cur / Math.max(1, analyzeProgress.tot)) * 100))}%`,
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => analyzeAbortRef.current?.abort()}
                className="text-[11px] font-bold underline text-white/85"
              >
                Cancelar análisis
              </button>
            </div>
          )}

          {/* Local Stored Games Library + Filters */}
          {counts.all > 0 && (
            <div className="space-y-2.5">
              {/* Platform Filter Pills */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--inset)]">
                {(
                  [
                    { id: 'all', label: `Todas (${counts.all})` },
                    { id: 'lichess', label: `Lichess (${counts.lichess})` },
                    { id: 'chesscom', label: `Chess.com (${counts.chesscom})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSourceFilter(tab.id);
                      setVisibleCount(30);
                    }}
                    className={`py-1.5 rounded-xl text-[11px] font-black transition ${
                      sourceFilter === tab.id
                        ? 'bg-[var(--surface)] text-[var(--ink)] shadow-2xs'
                        : 'text-[var(--ink-50)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search + Color + Result Filters */}
              <div className="flex flex-wrap items-center gap-1.5">
                <div className="relative flex-1 min-w-[170px]">
                  <Search className="w-3.5 h-3.5 text-[var(--ink-50)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(30);
                    }}
                    placeholder="Buscar apertura, ECO o rival..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-medium focus:outline-none focus:border-[#FF6600]"
                  />
                </div>

                <select
                  value={colorFilter}
                  onChange={(e) => {
                    setColorFilter(e.target.value as 'all' | PieceColor);
                    setVisibleCount(30);
                  }}
                  aria-label="Filtrar por color"
                  className="px-2.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold"
                >
                  <option value="all">Color</option>
                  <option value="w">♔ Blancas</option>
                  <option value="b">♚ Negras</option>
                </select>

                <select
                  value={resultFilter}
                  onChange={(e) => {
                    setResultFilter(e.target.value as 'all' | 'win' | 'loss' | 'draw');
                    setVisibleCount(30);
                  }}
                  aria-label="Filtrar por resultado"
                  className="px-2.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold"
                >
                  <option value="all">Resultado</option>
                  <option value="win">Victorias</option>
                  <option value="loss">Derrotas</option>
                  <option value="draw">Tablas</option>
                </select>
              </div>

              {/* Games List (Paginated cleanly for thousands of local games) */}
              <div className="space-y-2">
                {filteredGames.slice(0, visibleCount).map((g) => {
                  const analyzed = savedAnalyses.get(g.id);
                  const userAcc = analyzed
                    ? g.userColor === 'w'
                      ? analyzed.whiteAccuracy
                      : analyzed.blackAccuracy
                    : null;
                  return (
                    <div
                      key={g.id}
                      className="lotus-card rounded-2xl p-3 flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase ${
                              g.source === 'chesscom'
                                ? 'bg-[#7FA650]/20 text-[#3F7326] dark:text-[#9FD369]'
                                : 'bg-[var(--inset)] text-[var(--ink-70)]'
                            }`}
                          >
                            {g.source === 'chesscom' ? 'Chess.com' : 'Lichess'}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                              g.result === 'win'
                                ? 'bg-[#38BA3C]/15 text-[#2F8D1B]'
                                : g.result === 'loss'
                                  ? 'bg-[#E53935]/15 text-[#E53935]'
                                  : 'bg-[var(--inset)] text-[var(--ink-70)]'
                            }`}
                          >
                            {g.result === 'win' ? 'Victoria' : g.result === 'loss' ? 'Derrota' : 'Tablas'}
                          </span>
                          <span className="text-[10px] font-semibold text-[var(--ink-50)]">
                            {g.speed} · {g.userColor === 'w' ? '♔' : '♚'} · {formatShortDate(g.createdAt)}
                          </span>
                          <a
                            href={g.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[var(--ink-50)] hover:text-[#2563EB]"
                            title="Abrir partida original"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>

                        <div className="text-xs font-black truncate">
                          {g.whiteName} ({g.whiteRating ?? '?'}) vs {g.blackName} ({g.blackRating ?? '?'})
                        </div>

                        <div className="text-[11px] text-[var(--ink-50)] truncate">
                          {g.openingEco ? `${g.openingEco} · ` : ''}
                          {g.openingName}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {onSaveCustomLine && (
                          <button
                            type="button"
                            onClick={() => {
                              const parsed = parsePgnToMoves(g.pgn || g.openingMovesSan || '', 30);
                              if (parsed.moves.length >= 2) {
                                setSaveGameTarget({
                                  moves: parsed.moves,
                                  color: g.userColor,
                                });
                              }
                            }}
                            className="p-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-[var(--ink-70)] hover:text-[#FF6600]"
                            title="Guardar como línea propia"
                          >
                            <BookmarkPlus className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={Boolean(analyzingGameId)}
                          onClick={() => void handleAnalyzeGame(g)}
                          className={`px-3 py-2 rounded-xl text-xs font-black shrink-0 disabled:opacity-40 ${
                            analyzed ? 'bg-[#38BA3C] text-white' : 'lotus-btn-orange'
                          }`}
                        >
                          {analyzed ? `Ver (${userAcc}%)` : 'Analizar'}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {filteredGames.length > visibleCount && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 40)}
                    className="w-full py-2.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-xs font-black text-[var(--ink-70)] hover:border-[#FF6600] transition"
                  >
                    Mostrar más partidas ({filteredGames.length - visibleCount} restantes)
                  </button>
                )}

                {filteredGames.length === 0 && (
                  <div className="lotus-card rounded-2xl p-5 text-center text-xs text-[var(--ink-50)]">
                    No hay partidas que coincidan con esos filtros.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {saveGameTarget && onSaveCustomLine && (
        <SaveCustomLineModal
          moves={saveGameTarget.moves}
          defaultColor={saveGameTarget.color}
          origin="imported_game"
          initialCutPlies={Math.min(18, saveGameTarget.moves.length)}
          settings={settings}
          onSaved={onSaveCustomLine}
          onClose={() => setSaveGameTarget(null)}
        />
      )}
    </div>
  );
}
