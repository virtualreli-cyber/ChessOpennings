import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Cpu,
  Database,
  ExternalLink,
  Link2,
  RefreshCw,
  Search,
  Square,
  Unlink,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import { AnalysisBoardView } from './AnalysisBoardView';
import { fetchLichessProfile, syncLichessGames } from '../services/lichessService';
import {
  fetchChessComProfile,
  syncChessComGames,
  type SyncProgressInfo,
} from '../services/chessComService';
import { subscribeBackgroundGamesUpdated } from '../services/backgroundGameSync';
import { analyzeLichessGameWithStockfish } from '../engine/gameAnalyzer';
import {
  buildSyncKey,
  clearImportedGamesForAccount,
  listAnalyzedGames,
  listImportedGames,
  loadGameSyncState,
  saveAnalyzedGame,
  saveGameSyncState,
  upsertImportedGames,
} from '../db/database';
import { formatEval, formatMoveNumber, toSpanishSan } from '../engine/chessNotation';
import type {
  AnalyzedGameRecord,
  AppSettings,
  CoachArrow,
  GamePlatform,
  GameSyncState,
  ImportedGameRecord,
  MoveClassification,
  PieceColor,
} from '../types/chess';

interface LichessAnalysisViewProps {
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  externalPosition?: { fen: string; title: string; color: PieceColor; autoSparring?: boolean } | null;
  onClearExternal?: () => void;
}

const CLASS_META: Record<MoveClassification, { label: string; color: string; bg: string }> = {
  book: { label: 'Libro', color: '#B7791F', bg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300' },
  only_move: { label: 'Única', color: '#0284C7', bg: 'bg-sky-500/15 text-sky-700' },
  best: { label: 'Mejor', color: '#2F8D1B', bg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' },
  good: { label: 'Buena', color: '#42C946', bg: 'bg-green-500/15 text-green-700 dark:text-green-300' },
  inaccuracy: { label: 'Imprecisión', color: '#D97706', bg: 'bg-amber-500/15 text-amber-700' },
  mistake: { label: 'Error', color: '#EA580C', bg: 'bg-orange-500/15 text-orange-700' },
  blunder: { label: 'Blunder', color: '#E53935', bg: 'bg-red-500/15 text-red-600' },
};

function EvalGraph({
  record,
  activePly,
  onSelectPly,
}: {
  record: AnalyzedGameRecord;
  activePly: number;
  onSelectPly: (ply: number) => void;
}) {
  const moves = record.moves;
  if (moves.length === 0) return null;

  const w = 320;
  const h = 58;
  const pts = moves.map((m, idx) => {
    const x = (idx / Math.max(1, moves.length - 1)) * w;
    const clamped =
      m.mateAfter !== null
        ? m.mateAfter > 0
          ? 700
          : -700
        : Math.max(-700, Math.min(700, m.evalAfterCp));
    const y = h / 2 - (clamped / 700) * (h / 2 - 4);
    return { x, y, ply: m.ply, cls: m.classification };
  });

  const areaPath =
    `M 0 ${h / 2} ` +
    pts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
    ` L ${w} ${h / 2} Z`;
  const linePath = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const activePt = pts[Math.max(0, Math.min(pts.length - 1, activePly - 1))];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-14 rounded-xl bg-[#1E242B] border border-[var(--border)] cursor-pointer select-none"
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const rel = (e.clientX - rect.left) / rect.width;
        const idx = Math.max(0, Math.min(moves.length - 1, Math.round(rel * (moves.length - 1))));
        onSelectPly(moves[idx].ply);
      }}
    >
      <line x1="0" y1={h / 2} x2={w} y2={h / 2} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
      <path d={areaPath} fill="rgba(246,244,241,0.75)" />
      <path d={linePath} fill="none" stroke="#FF8500" strokeWidth="1.8" />
      {pts
        .filter((p) => p.cls === 'blunder' || p.cls === 'mistake')
        .map((p) => (
          <circle
            key={p.ply}
            cx={p.x}
            cy={p.y}
            r="2.4"
            fill={p.cls === 'blunder' ? '#E53935' : '#FF8500'}
          />
        ))}
      {activePt && (
        <line
          x1={activePt.x}
          y1="0"
          x2={activePt.x}
          y2={h}
          stroke="#38BDF8"
          strokeWidth="1.8"
        />
      )}
    </svg>
  );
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
}: LichessAnalysisViewProps) {
  const [subTab, setSubTab] = useState<'games' | 'free'>(
    externalPosition ? 'free' : 'games',
  );

  // Account linking inputs
  const [lichessInput, setLichessInput] = useState(settings.lichessProfile?.username ?? '');
  const [chessComInput, setChessComInput] = useState(settings.chessComProfile?.username ?? '');
  const [connectingPlatform, setConnectingPlatform] = useState<GamePlatform | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Locally persisted games + sync metadata (NEVER reloads unnecessarily!)
  const [storedGames, setStoredGames] = useState<ImportedGameRecord[]>([]);
  const [syncStates, setSyncStates] = useState<{
    lichess?: GameSyncState;
    chesscom?: GameSyncState;
  }>({});
  const [savedAnalyses, setSavedAnalyses] = useState<Map<string, AnalyzedGameRecord>>(new Map());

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

  // Active Game Review viewer
  const [reviewRecord, setReviewRecord] = useState<AnalyzedGameRecord | null>(null);
  const [reviewPly, setReviewPly] = useState<number>(1);
  const [inspectorFen, setInspectorFen] = useState<string | null>(null);

  useEffect(() => {
    if (externalPosition) setSubTab('free');
  }, [externalPosition]);

  const reloadLocalLibrary = useCallback(async () => {
    const [games, analyses, liSync, ccSync] = await Promise.all([
      listImportedGames(),
      listAnalyzedGames(500),
      settings.lichessProfile?.username
        ? loadGameSyncState('lichess', settings.lichessProfile.username)
        : Promise.resolve(undefined),
      settings.chessComProfile?.username
        ? loadGameSyncState('chesscom', settings.chessComProfile.username)
        : Promise.resolve(undefined),
    ]);

    setStoredGames(games);
    const map = new Map<string, AnalyzedGameRecord>();
    for (const r of analyses) map.set(r.id, r);
    setSavedAnalyses(map);
    setSyncStates({ lichess: liSync, chesscom: ccSync });
  }, [settings.lichessProfile?.username, settings.chessComProfile?.username]);

  // Read instantly from local device IndexedDB on mount + auto-refresh when background sync saves new games
  useEffect(() => {
    void reloadLocalLibrary();
    return subscribeBackgroundGamesUpdated(() => {
      void reloadLocalLibrary();
    });
  }, [reloadLocalLibrary]);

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
        await reloadLocalLibrary();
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
    await reloadLocalLibrary();
  };

  const handleAnalyzeGame = async (game: ImportedGameRecord) => {
    const cached = savedAnalyses.get(game.id);
    if (cached) {
      setReviewRecord(cached);
      setReviewPly(1);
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
      await reloadLocalLibrary();
      setReviewRecord(record);
      setReviewPly(1);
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
  // FULL-SCREEN ZERO-SCROLL LOTUS POST-GAME REVIEW VIEWER (WITH EVALBAR!)
  // =========================================================================
  if (reviewRecord) {
    const mv =
      reviewRecord.moves[Math.max(0, Math.min(reviewRecord.moves.length - 1, reviewPly - 1))];
    const clsMeta = mv ? CLASS_META[mv.classification] : CLASS_META.book;
    const arrows: CoachArrow[] = [];
    if (mv) {
      if (
        (mv.classification === 'blunder' ||
          mv.classification === 'mistake' ||
          mv.classification === 'inaccuracy') &&
        mv.bestMoveUci.length >= 4
      ) {
        arrows.push({
          from: mv.bestMoveUci.slice(0, 2),
          to: mv.bestMoveUci.slice(2, 4),
          brush: 'green',
        });
      }
    }

    return (
      <div className="fixed inset-0 z-50 h-dvh bg-[var(--page)] flex flex-col overflow-hidden">
        <header className="max-w-[560px] w-full mx-auto px-3 pt-2 pb-1.5 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setReviewRecord(null)}
            className="p-2 -ml-2 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0 flex-1">
            <div className="text-xs font-black truncate">
              {reviewRecord.whiteName} vs {reviewRecord.blackName}
            </div>
            <div className="text-[10px] text-[var(--ink-50)] truncate">
              {reviewRecord.openingEco} {reviewRecord.openingName}
            </div>
          </div>

          <button
            type="button"
            onClick={() => mv && setInspectorFen(mv.fenAfter)}
            className="lotus-btn-peach w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            title="Abrir Análisis Stockfish 19"
          >
            <Search className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 min-h-0 flex flex-col max-w-[560px] w-full mx-auto px-2 gap-1.5 overflow-hidden">
          <div className="grid grid-cols-2 gap-2 shrink-0">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold truncate">♔ {reviewRecord.whiteName}</span>
              <span className="text-sm font-black text-[#FF6600] num-t">
                {reviewRecord.whiteAccuracy}%
              </span>
            </div>
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold truncate">♚ {reviewRecord.blackName}</span>
              <span className="text-sm font-black text-[#2563EB] num-t">
                {reviewRecord.blackAccuracy}%
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <EvalGraph
              record={reviewRecord}
              activePly={reviewPly}
              onSelectPly={(p) => setReviewPly(p)}
            />
          </div>

          {/* Board WITH Vertical EvalBar Always Visible */}
          <div className="shrink-0 flex items-stretch justify-center gap-1.5">
            {mv && (
              <>
                <EvalBar
                  scoreCp={mv.evalAfterCp}
                  mate={mv.mateAfter}
                  orientation={reviewRecord.userColor}
                />
                <div className="flex-1 min-w-0 max-w-[min(calc(100%-34px),42dvh)]">
                  <ChessBoard
                    fen={mv.fenAfter}
                    orientation={reviewRecord.userColor}
                    interactive={false}
                    lastMove={[mv.uci.slice(0, 2), mv.uci.slice(2, 4)]}
                    arrows={arrows}
                    squareBadge={{
                      square: mv.uci.slice(2, 4),
                      kind:
                        mv.classification === 'blunder' || mv.classification === 'mistake'
                          ? 'wrong'
                          : mv.classification === 'book'
                            ? 'book'
                            : 'good',
                    }}
                    onMove={() => {}}
                    maxWidthClass="max-w-full"
                  />
                </div>
              </>
            )}
          </div>

          {mv && (
            <div className="flex-1 min-h-0 rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-3 py-2 overflow-y-auto space-y-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-black num-t">
                    {formatMoveNumber(mv.ply - 1)} {toSpanishSan(mv.san)}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${clsMeta.bg}`}>
                    {clsMeta.label}
                  </span>
                </div>
                <span className="text-xs font-black num-t text-[var(--ink-70)]">
                  {formatEval(mv.evalAfterCp, mv.mateAfter)}
                </span>
              </div>
              <p className="text-xs text-[var(--ink-70)] leading-snug">{mv.coachNote}</p>
            </div>
          )}
        </div>

        <footer className="border-t border-[var(--border)] bg-[var(--surface)] shrink-0 pb-safe">
          <div className="max-w-[560px] mx-auto grid grid-cols-5 h-12 items-center">
            <button
              type="button"
              onClick={() => setReviewPly(1)}
              disabled={reviewPly <= 1}
              className="flex items-center justify-center disabled:opacity-30"
            >
              <ChevronsLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setReviewPly((p) => Math.max(1, p - 1))}
              disabled={reviewPly <= 1}
              className="flex items-center justify-center disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center text-xs font-black num-t text-[var(--ink-70)]">
              {reviewPly}/{reviewRecord.moves.length}
            </div>
            <button
              type="button"
              onClick={() => setReviewPly((p) => Math.min(reviewRecord.moves.length, p + 1))}
              disabled={reviewPly >= reviewRecord.moves.length}
              className="flex items-center justify-center disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setReviewPly(reviewRecord.moves.length)}
              disabled={reviewPly >= reviewRecord.moves.length}
              className="flex items-center justify-center disabled:opacity-30"
            >
              <ChevronsRight className="w-5 h-5" />
            </button>
          </div>
        </footer>

        {inspectorFen && (
          <StockfishInspectorModal
            initialFen={inspectorFen}
            orientation={reviewRecord.userColor}
            depth={settings.analysisDepth}
            openingName={reviewRecord.openingName}
            lineName={`${reviewRecord.whiteName} vs ${reviewRecord.blackName}`}
            onClose={() => setInspectorFen(null)}
          />
        )}
      </div>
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
    </div>
  );
}
