import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Cpu,
  ExternalLink,
  Link2,
  RefreshCw,
  Search,
  Unlink,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import { AnalysisBoardView } from './AnalysisBoardView';
import {
  fetchLichessProfile,
  fetchLichessRecentGames,
} from '../services/lichessService';
import { analyzeLichessGameWithStockfish } from '../engine/gameAnalyzer';
import { listAnalyzedGames, saveAnalyzedGame } from '../db/database';
import { formatEval, formatMoveNumber, toSpanishSan } from '../engine/chessNotation';
import type {
  AnalyzedGameRecord,
  AppSettings,
  CoachArrow,
  LichessGameSummary,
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

/**
 * Lichess Account Integration + Lotus-style Stockfish 19 Game Review + Free Analysis / Sparring.
 */
export function LichessAnalysisView({
  settings,
  onUpdateSettings,
  externalPosition,
  onClearExternal,
}: LichessAnalysisViewProps) {
  const [subTab, setSubTab] = useState<'lichess' | 'free'>(
    externalPosition ? 'free' : 'lichess',
  );
  const [usernameInput, setUsernameInput] = useState(settings.lichessProfile?.username ?? '');
  const [connecting, setConnecting] = useState(false);
  const [connectError, setConnectError] = useState<string | null>(null);

  const [games, setGames] = useState<LichessGameSummary[]>([]);
  const [loadingGames, setLoadingGames] = useState(false);
  const [savedAnalyses, setSavedAnalyses] = useState<Map<string, AnalyzedGameRecord>>(new Map());

  // Live Stockfish 19 analysis job state
  const [analyzingGameId, setAnalyzingGameId] = useState<string | null>(null);
  const [analyzeProgress, setAnalyzeProgress] = useState<{ cur: number; tot: number }>({ cur: 0, tot: 1 });
  const abortRef = useRef<AbortController | null>(null);

  // Active Game Review viewer
  const [reviewRecord, setReviewRecord] = useState<AnalyzedGameRecord | null>(null);
  const [reviewPly, setReviewPly] = useState<number>(1);
  const [inspectorFen, setInspectorFen] = useState<string | null>(null);

  useEffect(() => {
    if (externalPosition) setSubTab('free');
  }, [externalPosition]);

  const loadSavedAnalyses = useCallback(async () => {
    const list = await listAnalyzedGames(30);
    const map = new Map<string, AnalyzedGameRecord>();
    for (const r of list) map.set(r.id, r);
    setSavedAnalyses(map);
  }, []);

  const refreshLichessGames = useCallback(async (username: string) => {
    setLoadingGames(true);
    setConnectError(null);
    try {
      const list = await fetchLichessRecentGames(username, 25);
      setGames(list);
    } catch (err) {
      setConnectError(err instanceof Error ? err.message : 'Error cargando partidas de Lichess.');
    } finally {
      setLoadingGames(false);
    }
  }, []);

  useEffect(() => {
    void loadSavedAnalyses();
    if (settings.lichessProfile?.username) {
      void refreshLichessGames(settings.lichessProfile.username);
    }
  }, [loadSavedAnalyses, refreshLichessGames, settings.lichessProfile?.username]);

  const handleLinkAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    setConnecting(true);
    setConnectError(null);
    try {
      const profile = await fetchLichessProfile(usernameInput.trim());
      await onUpdateSettings({ lichessProfile: profile });
      await refreshLichessGames(profile.username);
    } catch (err) {
      setConnectError(err instanceof Error ? err.message : 'No se pudo vincular la cuenta.');
    } finally {
      setConnecting(false);
    }
  };

  const handleAnalyzeGame = async (game: LichessGameSummary) => {
    const cached = savedAnalyses.get(game.id);
    if (cached) {
      setReviewRecord(cached);
      setReviewPly(1);
      return;
    }

    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setAnalyzingGameId(game.id);
    setAnalyzeProgress({ cur: 0, tot: game.movesCount * 2 });

    try {
      const record = await analyzeLichessGameWithStockfish(game, {
        depth: 12,
        signal: ctrl.signal,
        onProgress: (cur, tot) => setAnalyzeProgress({ cur, tot }),
      });
      await saveAnalyzedGame(record);
      await loadSavedAnalyses();
      setReviewRecord(record);
      setReviewPly(1);
    } catch (err) {
      if (!ctrl.signal.aborted) {
        setConnectError(err instanceof Error ? err.message : 'Error durante el análisis con Stockfish.');
      }
    } finally {
      setAnalyzingGameId(null);
    }
  };

  // =========================================================================
  // FULL-SCREEN ZERO-SCROLL LOTUS POST-GAME REVIEW VIEWER
  // =========================================================================
  if (reviewRecord) {
    const mv = reviewRecord.moves[Math.max(0, Math.min(reviewRecord.moves.length - 1, reviewPly - 1))];
    const clsMeta = mv ? CLASS_META[mv.classification] : CLASS_META.book;
    const arrows: CoachArrow[] = [];
    if (mv) {
      if (
        (mv.classification === 'blunder' || mv.classification === 'mistake' || mv.classification === 'inaccuracy') &&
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
        {/* Compact Header */}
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

        {/* Zero-Scroll Body */}
        <div className="flex-1 min-h-0 flex flex-col max-w-[560px] w-full mx-auto px-2 gap-1.5 overflow-hidden">
          {/* Compact Lotus Accuracy Strip */}
          <div className="grid grid-cols-2 gap-2 shrink-0">
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold truncate">♔ {reviewRecord.whiteName}</span>
              <span className="text-sm font-black text-[#FF6600] num-t">{reviewRecord.whiteAccuracy}%</span>
            </div>
            <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-3 py-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold truncate">♚ {reviewRecord.blackName}</span>
              <span className="text-sm font-black text-[#2563EB] num-t">{reviewRecord.blackAccuracy}%</span>
            </div>
          </div>

          {/* Interactive Eval Graph */}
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

          {/* Move Coach Note */}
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

        {/* Navigation Footer */}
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
    <div className="w-full max-w-[680px] mx-auto px-3 pt-2 pb-24 space-y-4">
      {/* Top Sub-tabs: Mis Partidas Lichess | Stockfish Libre & Sparring */}
      <div className="grid grid-cols-2 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => setSubTab('lichess')}
          className={`py-2.5 text-xs sm:text-sm font-black border-b-2 transition ${
            subTab === 'lichess'
              ? 'border-[var(--ink)] text-[var(--ink)]'
              : 'border-transparent text-[var(--ink-50)]'
          }`}
        >
          Partidas Lichess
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
        <div className="space-y-4">
          {/* Account Linker Card */}
          <div className="lotus-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-[var(--orange-soft)] text-[#FF6600] flex items-center justify-center">
                  <Link2 className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="text-sm font-black">Cuenta de Lichess.org</h2>
                  <p className="text-[11px] text-[var(--ink-50)]">
                    Importa tus partidas públicas y analízalas localmente con Stockfish 19
                  </p>
                </div>
              </div>

              {settings.lichessProfile && (
                <button
                  type="button"
                  onClick={() => {
                    void onUpdateSettings({ lichessProfile: null });
                    setGames([]);
                    setUsernameInput('');
                  }}
                  className="p-2 rounded-xl bg-[var(--inset)] text-[var(--ink-50)] hover:text-[#E53935]"
                  title="Desvincular cuenta"
                >
                  <Unlink className="w-4 h-4" />
                </button>
              )}
            </div>

            {settings.lichessProfile ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-[var(--inset)] px-3.5 py-2.5">
                  <div>
                    <div className="text-sm font-black">{settings.lichessProfile.username}</div>
                    <div className="text-[11px] text-[var(--ink-50)]">
                      {settings.lichessProfile.totalGames ?? 0} partidas totales en Lichess
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void refreshLichessGames(settings.lichessProfile!.username)}
                    disabled={loadingGames}
                    className="px-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold inline-flex items-center gap-1"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingGames ? 'animate-spin' : ''}`} />
                    Actualizar
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: 'Rápida', val: settings.lichessProfile.rapidElo },
                    { label: 'Blitz', val: settings.lichessProfile.blitzElo },
                    { label: 'Bullet', val: settings.lichessProfile.bulletElo },
                    { label: 'Puzzles', val: settings.lichessProfile.puzzleElo },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-[var(--inset)] py-2 px-1">
                      <div className="text-[10px] font-bold text-[var(--ink-50)]">{item.label}</div>
                      <div className="text-xs font-black num-t mt-0.5">{item.val ?? '—'}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleLinkAccount} className="flex gap-2">
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Tu usuario de Lichess (ej. MagnusCarlsen)"
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-semibold focus:outline-none focus:border-[#FF6600]"
                />
                <button
                  type="submit"
                  disabled={connecting}
                  className="px-4 py-2.5 rounded-xl lotus-btn-orange text-xs font-black shrink-0 disabled:opacity-50"
                >
                  {connecting ? 'Buscando...' : 'Vincular'}
                </button>
              </form>
            )}

            {connectError && (
              <p className="text-xs font-semibold text-[#E53935]">{connectError}</p>
            )}
          </div>

          {/* Live Analysis Progress Banner */}
          {analyzingGameId && (
            <div className="rounded-2xl bg-[#1E62D0] text-white p-4 space-y-2 shadow-md">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 animate-pulse" />
                  Analizando partida con Stockfish 19 NNUE...
                </span>
                <span className="num-t">
                  {Math.min(100, Math.round((analyzeProgress.cur / Math.max(1, analyzeProgress.tot)) * 100))}%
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
                onClick={() => abortRef.current?.abort()}
                className="text-[11px] font-bold underline text-white/85"
              >
                Cancelar análisis
              </button>
            </div>
          )}

          {/* Games List */}
          {settings.lichessProfile && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                  Últimas partidas ({games.length})
                </h3>
              </div>

              {loadingGames && games.length === 0 ? (
                <div className="lotus-card rounded-2xl p-6 text-center text-xs text-[var(--ink-50)]">
                  Descargando partidas desde Lichess.org...
                </div>
              ) : (
                games.map((g) => {
                  const analyzed = savedAnalyses.get(g.id);
                  const userAcc = analyzed
                    ? g.userColor === 'w'
                      ? analyzed.whiteAccuracy
                      : analyzed.blackAccuracy
                    : null;
                  return (
                    <div
                      key={g.id}
                      className="lotus-card rounded-2xl p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              g.result === 'win'
                                ? 'bg-[#38BA3C]/15 text-[#2F8D1B]'
                                : g.result === 'loss'
                                  ? 'bg-[#E53935]/15 text-[#E53935]'
                                  : 'bg-[var(--inset)] text-[var(--ink-70)]'
                            }`}
                          >
                            {g.result === 'win' ? 'Victoria' : g.result === 'loss' ? 'Derrota' : 'Tablas'}
                          </span>
                          <span className="text-[10px] font-bold uppercase text-[var(--ink-50)]">
                            {g.speed} · {g.userColor === 'w' ? '♔ Blancas' : '♚ Negras'}
                          </span>
                          <a
                            href={g.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[var(--ink-50)] hover:text-[#2563EB]"
                            title="Abrir en Lichess"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>

                        <div className="text-xs font-black truncate">
                          {g.whiteName} ({g.whiteRating ?? '?'}) vs {g.blackName} ({g.blackRating ?? '?'})
                        </div>

                        <div className="text-[11px] text-[var(--ink-50)] truncate">
                          {g.openingEco} {g.openingName} · {g.movesCount} jugadas
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={Boolean(analyzingGameId)}
                        onClick={() => void handleAnalyzeGame(g)}
                        className={`px-3 py-2 rounded-xl text-xs font-black shrink-0 disabled:opacity-40 ${
                          analyzed
                            ? 'bg-[#38BA3C] text-white'
                            : 'lotus-btn-orange'
                        }`}
                      >
                        {analyzed ? `Ver (${userAcc}%)` : 'Analizar'}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
