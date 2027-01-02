import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowRight,
  Calendar,
  Check,
  Cpu,
  ExternalLink,
  Eye,
  Filter,
  RefreshCw,
  X,
} from 'lucide-react';
import { ChessBoard, type BoardVisibilityMode } from './ChessBoard';
import { BoardVisibilityBar } from './BoardVisibilityBar';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import {
  BUNDLED_LICHESS_PUZZLES,
  countThemeIn12kPack,
  loadLichess12kPack,
  pickNextLichessPuzzle,
  PUZZLE_THEME_FILTERS,
  translateLichessTheme,
} from '../data/lichessPuzzles';
import { fetchLichessDailyPuzzle } from '../services/lichessService';
import { listSolvedPuzzleIds, recordSolvedPuzzle } from '../db/database';
import { soundEngine } from '../engine/soundEngine';
import type { AppSettings, CoachArrow, LichessPuzzle, PieceColor } from '../types/chess';

interface LichessPuzzlesViewProps {
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => Promise<void>;
}

/**
 * Exact Lichess.org Puzzle Experience powered by 12,000+ real verified Lichess puzzles:
 * - On wrong move: flashes red briefly and cleanly REVERTS piece back to previous position so user can try again!
 * - Zero theme spoilers during play (themes revealed ONLY after solving or showing solution).
 * - Automatic opponent setup move & multi-move replies.
 * - Real Elo matchmaking across 600..2700+ and 20+ Lichess themes + live Daily Puzzle.
 */
export function LichessPuzzlesView({
  settings,
  onUpdateSettings,
}: LichessPuzzlesViewProps) {
  const [pack12k, setPack12k] = useState<Awaited<ReturnType<typeof loadLichess12kPack>>>(null);
  const [extraPool, setExtraPool] = useState<LichessPuzzle[]>(BUNDLED_LICHESS_PUZZLES);
  const [themeKey, setThemeKey] = useState<string>('mix');
  const [themePickerOpen, setThemePickerOpen] = useState(false);
  const [solvedIds, setSolvedIds] = useState<Set<string>>(new Set());
  const [loadingLive, setLoadingLive] = useState(false);

  const [puzzle, setPuzzle] = useState<LichessPuzzle | null>(null);
  const [fen, setFen] = useState<string>(new Chess().fen());
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [status, setStatus] = useState<'animating_setup' | 'playing' | 'wrong' | 'solved' | 'failed'>('playing');
  const [hadMistake, setHadMistake] = useState(false);
  const [lastDelta, setLastDelta] = useState<number | null>(null);
  const [statusText, setStatusText] = useState('');
  const [hintArrow, setHintArrow] = useState<CoachArrow[]>([]);
  const [wrongBadgeSq, setWrongBadgeSq] = useState<string | null>(null);
  const [boardResetKey, setBoardResetKey] = useState<number>(0);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [visibilityMode, setVisibilityMode] = useState<BoardVisibilityMode>('full');
  const [peekingBoard, setPeekingBoard] = useState(false);

  const timerRef = useRef<number | null>(null);
  const revertTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (revertTimerRef.current !== null) {
      window.clearTimeout(revertTimerRef.current);
      revertTimerRef.current = null;
    }
  };

  useEffect(() => {
    void listSolvedPuzzleIds().then((ids) => setSolvedIds(ids));
    void loadLichess12kPack().then((loaded) => {
      if (loaded) setPack12k(loaded);
    });
    return () => clearTimers();
  }, []);

  const orientation: PieceColor = useMemo(() => {
    if (!puzzle) return 'w';
    return puzzle.fen.split(' ')[1] === 'b' ? 'b' : 'w';
  }, [puzzle]);

  const startPuzzle = useCallback((target: LichessPuzzle) => {
    clearTimers();
    setPuzzle(target);
    setStepIndex(0);
    setHadMistake(false);
    setLastDelta(null);
    setHintArrow([]);
    setWrongBadgeSq(null);

    setFen(target.preSetupFen);
    setLastMove(undefined);
    setBoardResetKey((k) => k + 1);
    setStatus('animating_setup');
    const playerTurn = target.fen.split(' ')[1] === 'b' ? 'Negras' : 'Blancas';
    setStatusText('Preparando posición...');

    timerRef.current = window.setTimeout(() => {
      const from = target.setupUci.slice(0, 2);
      const to = target.setupUci.slice(2, 4);
      soundEngine.playMove();
      setFen(target.fen);
      setLastMove([from, to]);
      setStatus('playing');
      setStatusText(`Tu turno · Encuentra la mejor jugada para ${playerTurn}`);
    }, 360);
  }, []);

  const loadNextPuzzle = useCallback(
    (overrideTheme?: string) => {
      const activeTheme = overrideTheme ?? themeKey;
      const exclude = new Set(solvedIds);
      if (puzzle) exclude.add(puzzle.id);

      const next = pickNextLichessPuzzle({
        pack: pack12k,
        fallbackPool: extraPool,
        themeKey: activeTheme,
        userRating: settings.puzzleRating,
        excludeIds: exclude,
      });
      if (next) startPuzzle(next);
    },
    [extraPool, pack12k, puzzle, settings.puzzleRating, solvedIds, startPuzzle, themeKey],
  );

  useEffect(() => {
    if (!puzzle) {
      const first = pickNextLichessPuzzle({
        pack: pack12k,
        fallbackPool: extraPool,
        themeKey: 'mix',
        userRating: settings.puzzleRating,
        excludeIds: solvedIds,
      });
      if (first) startPuzzle(first);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const computeEloDelta = (puzzleRating: number, win: boolean): number => {
    const expected = 1 / (1 + Math.pow(10, (puzzleRating - settings.puzzleRating) / 400));
    const raw = Math.round(28 * ((win ? 1 : 0) - expected));
    return win ? Math.max(4, raw) : Math.min(-4, raw);
  };

  const applyRatingOutcome = async (target: LichessPuzzle, solvedClean: boolean) => {
    if (lastDelta !== null) return;
    const delta = computeEloDelta(target.rating, solvedClean);
    const nextRating = Math.max(600, settings.puzzleRating + delta);
    setLastDelta(delta);

    await recordSolvedPuzzle({
      puzzleId: target.id,
      solved: solvedClean,
      ratingDelta: delta,
      solvedAt: Date.now(),
    });
    if (solvedClean) {
      setSolvedIds((prev) => new Set(prev).add(target.id));
    }
    await onUpdateSettings({
      puzzleRating: nextRating,
      puzzlesSolvedCount: settings.puzzlesSolvedCount + (solvedClean ? 1 : 0),
    });
  };

  const handlePlayerMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    if (!puzzle || (status !== 'playing' && status !== 'wrong')) return;
    const expectedUci = puzzle.solution[stepIndex];
    if (!expectedUci) return;

    const playedUci = `${from}${to}${promotion ?? ''}`;
    const chess = new Chess(fen);
    let mv;
    try {
      mv = chess.move({ from, to, promotion });
    } catch {
      setBoardResetKey((k) => k + 1);
      return;
    }
    if (!mv) {
      setBoardResetKey((k) => k + 1);
      return;
    }

    const isExactMatch = playedUci === expectedUci || chess.isCheckmate();

    if (!isExactMatch) {
      soundEngine.playError();
      setHadMistake(true);
      setStatus('wrong');
      setWrongBadgeSq(to);
      setStatusText('Esa no es la jugada · Inténtalo de nuevo');

      // ALWAYS revert piece cleanly back to previous position after brief 240ms visual feedback!
      if (revertTimerRef.current !== null) window.clearTimeout(revertTimerRef.current);
      revertTimerRef.current = window.setTimeout(() => {
        setBoardResetKey((k) => k + 1);
        setWrongBadgeSq(null);
      }, 240);

      if (!hadMistake) {
        await applyRatingOutcome(puzzle, false);
      }
      return;
    }

    // Correct tactical move -> keep piece settled!
    soundEngine.playMoveEvent({
      san: mv.san,
      captured: Boolean(mv.captured),
      isCheck: chess.inCheck(),
    });

    const afterPlayerFen = chess.fen();
    const nextIdx = stepIndex + 1;
    setFen(afterPlayerFen);
    setLastMove([mv.from, mv.to]);
    setStepIndex(nextIdx);
    setHintArrow([]);
    setWrongBadgeSq(null);

    if (nextIdx >= puzzle.solution.length || chess.isCheckmate()) {
      soundEngine.playSuccess();
      setStatus('solved');
      setStatusText(hadMistake ? '¡Completado! (con error previo)' : '¡Éxito! Solución perfecta');
      if (!hadMistake) {
        await applyRatingOutcome(puzzle, true);
      }
      if (settings.autoAdvancePuzzles) {
        timerRef.current = window.setTimeout(() => {
          void loadNextPuzzle();
        }, 1050);
      }
      return;
    }

    // Opponent auto-reply
    setStatus('animating_setup');
    setStatusText('¡Buen movimiento! ¡Sigue así!');

    const oppUci = puzzle.solution[nextIdx];
    timerRef.current = window.setTimeout(() => {
      const oppChess = new Chess(afterPlayerFen);
      const oppMv = oppChess.move({
        from: oppUci.slice(0, 2),
        to: oppUci.slice(2, 4),
        promotion: oppUci.length === 5 ? (oppUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });
      if (!oppMv) return;
      soundEngine.playMoveEvent({
        san: oppMv.san,
        captured: Boolean(oppMv.captured),
        isCheck: oppChess.inCheck(),
      });
      setFen(oppChess.fen());
      setLastMove([oppMv.from, oppMv.to]);
      setStepIndex(nextIdx + 1);
      setStatus('playing');
      setStatusText('¡Buen movimiento! Encuentra la continuación');
    }, 420);
  };

  const handleRevealSolution = async () => {
    if (!puzzle || status === 'solved' || status === 'failed') return;
    clearTimers();
    setHadMistake(true);
    setWrongBadgeSq(null);
    await applyRatingOutcome(puzzle, false);

    const expectedUci = puzzle.solution[stepIndex];
    if (expectedUci && expectedUci.length >= 4) {
      setHintArrow([{ from: expectedUci.slice(0, 2), to: expectedUci.slice(2, 4), brush: 'green' }]);
      const chess = new Chess(fen);
      try {
        const mv = chess.move({
          from: expectedUci.slice(0, 2),
          to: expectedUci.slice(2, 4),
          promotion: expectedUci.length === 5 ? (expectedUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        if (mv) {
          setFen(chess.fen());
          setLastMove([mv.from, mv.to]);
        }
      } catch {
        // ignore
      }
    }
    setStatus('failed');
    setStatusText('Solución mostrada · Puedes analizarla con Stockfish 19');
  };

  const handleFetchDailyLichess = async () => {
    setLoadingLive(true);
    setThemePickerOpen(false);
    try {
      const daily = await fetchLichessDailyPuzzle();
      if (daily) {
        setExtraPool((prev) => (prev.some((p) => p.id === daily.id) ? prev : [daily, ...prev]));
        startPuzzle(daily);
      }
    } finally {
      setLoadingLive(false);
    }
  };

  const activeFilterLabel =
    PUZZLE_THEME_FILTERS.find((f) => f.key === themeKey)?.label ?? 'Todos mezclados';

  const totalPuzzlesAvailable = pack12k ? pack12k.puzzles.length : extraPool.length;
  const isFinished = status === 'solved' || status === 'failed';

  return (
    <div className="h-[calc(100dvh-116px)] max-w-[540px] w-full mx-auto flex flex-col overflow-hidden overscroll-none px-2 pt-1.5">
      {/* Compact Lichess Top Bar: Rating + Delta | Theme Selector */}
      <div className="flex items-center justify-between gap-2 pb-1.5 shrink-0 px-1">
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-[var(--ink-50)]">Elo</span>
            <span className="text-sm font-black num-t">{settings.puzzleRating}</span>
            {lastDelta !== null && (
              <span
                className={`text-xs font-black num-t ${
                  lastDelta >= 0 ? 'text-[#2F8D1B]' : 'text-[#E53935]'
                }`}
              >
                {lastDelta >= 0 ? `+${lastDelta}` : lastDelta}
              </span>
            )}
          </div>
          {puzzle && isFinished && (
            <span className="text-[11px] font-bold text-[var(--ink-50)] num-t">
              Puzzle {puzzle.rating}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              void onUpdateSettings({ autoAdvancePuzzles: !settings.autoAdvancePuzzles })
            }
            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black inline-flex items-center gap-1 transition shrink-0 ${
              settings.autoAdvancePuzzles
                ? 'bg-[#38BA3C]/15 border-[#38BA3C]/45 text-[#2F8D1B]'
                : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-50)]'
            }`}
            title="Pasar automáticamente al siguiente puzzle al resolverlo"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                settings.autoAdvancePuzzles ? 'bg-[#38BA3C]' : 'bg-[var(--ink-50)]/40'
              }`}
            />
            <span>Auto: {settings.autoAdvancePuzzles ? 'Activo' : 'No'}</span>
          </button>

          <button
            type="button"
            onClick={() => setThemePickerOpen(true)}
            className="px-2.5 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-black inline-flex items-center gap-1.5 hover:border-[#FF6600] transition"
          >
            <Filter className="w-3.5 h-3.5 text-[#FF6600]" />
            <span className="max-w-[105px] truncate">{activeFilterLabel}</span>
            {loadingLive && <RefreshCw className="w-3 h-3 animate-spin text-[var(--ink-50)]" />}
          </button>
        </div>
      </div>

      {/* Zero-scroll Chessboard with guaranteed wrong-move revert via boardResetKey */}
      <div className="shrink-0 mb-1.5">
        <BoardVisibilityBar
          mode={visibilityMode}
          onChange={setVisibilityMode}
          onPeekChange={setPeekingBoard}
        />
      </div>
      <div className="shrink-0 flex justify-center">
        <ChessBoard
          fen={fen}
          orientation={orientation}
          interactive={status === 'playing' || status === 'wrong'}
          lastMove={lastMove}
          arrows={hintArrow}
          boardResetKey={boardResetKey}
          visibilityMode={peekingBoard ? 'full' : visibilityMode}
          squareBadge={
            status === 'solved' && lastMove
              ? { square: lastMove[1], kind: 'good' }
              : wrongBadgeSq
                ? { square: wrongBadgeSq, kind: 'wrong' }
                : null
          }
          onMove={handlePlayerMove}
          maxWidthClass="max-w-[min(100%,48dvh)]"
        />
      </div>

      {/* Glued Lichess Verdict Banner */}
      <div
        className={`mt-1.5 px-3 py-2.5 rounded-xl text-center text-xs sm:text-sm font-bold shrink-0 transition-colors ${
          status === 'solved'
            ? 'bg-[#38BA3C] text-white'
            : status === 'wrong' || status === 'failed'
              ? 'bg-[#E53935] text-white'
              : 'bg-[var(--banner)] text-[var(--ink)]'
        }`}
      >
        {statusText}
      </div>

      {/* Bottom Area (Themes revealed ONLY after solving/failing!) */}
      <div className="flex-1 min-h-0 flex flex-col justify-between pt-2 pb-1 overflow-y-auto">
        {isFinished && puzzle ? (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1">
              {puzzle.themes.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-full bg-[var(--inset)] text-[10px] font-bold text-[var(--ink-70)]"
                >
                  {translateLichessTheme(t)}
                </span>
              ))}
              <a
                href={`https://lichess.org/training/${puzzle.id}`}
                target="_blank"
                rel="noreferrer"
                className="ml-auto text-[10px] font-bold text-[#2563EB] inline-flex items-center gap-0.5 hover:underline"
              >
                Lichess #{puzzle.id}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  clearTimers();
                  setInspectorOpen(true);
                }}
                className="px-3.5 h-11 rounded-2xl bg-[#1E62D0]/12 text-[#1E62D0] text-xs font-black inline-flex items-center gap-1.5 shrink-0"
              >
                <Cpu className="w-4 h-4" />
                Stockfish
              </button>

              <button
                type="button"
                onClick={() => loadNextPuzzle()}
                className="flex-1 h-11 rounded-2xl lotus-btn-orange text-sm font-black inline-flex items-center justify-center gap-1.5"
              >
                Siguiente puzzle
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 mt-auto">
            <button
              type="button"
              onClick={handleRevealSolution}
              disabled={status === 'animating_setup'}
              className="px-3.5 h-10 rounded-2xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)] inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Eye className="w-4 h-4" />
              Ver solución
            </button>

            <span className="text-[11px] font-semibold text-[var(--ink-50)] num-t">
              {totalPuzzlesAvailable.toLocaleString('es-ES')} puzzles Lichess
            </span>

            <button
              type="button"
              onClick={() => loadNextPuzzle()}
              className="px-3 h-10 rounded-2xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)]"
            >
              Saltar
            </button>
          </div>
        )}
      </div>

      {/* Theme Selector Modal */}
      {themePickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-3"
          onClick={() => setThemePickerOpen(false)}
        >
          <div
            className="lotus-card w-full max-w-[460px] max-h-[82dvh] rounded-3xl p-4 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <div>
                <h3 className="text-sm font-black">
                  Temas ({totalPuzzlesAvailable.toLocaleString('es-ES')} puzzles Lichess.org)
                </h3>
                <p className="text-[11px] text-[var(--ink-50)]">
                  El tema nunca se revela mientras resuelves
                </p>
              </div>
              <button
                type="button"
                onClick={() => setThemePickerOpen(false)}
                className="p-1.5 rounded-xl bg-[var(--inset)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain py-2.5 space-y-1.5">
              <button
                type="button"
                onClick={() => void handleFetchDailyLichess()}
                className="w-full text-left px-3 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF4E00] to-[#FF8A1F] text-white flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <div>
                    <div className="text-xs font-black">Puzzle del Día oficial de Lichess.org</div>
                    <div className="text-[10px] text-white/85">Descarga directa en tiempo real</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>

              {PUZZLE_THEME_FILTERS.map((f) => {
                const active = f.key === themeKey;
                const count = countThemeIn12kPack(pack12k, f.key);
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setThemeKey(f.key);
                      setThemePickerOpen(false);
                      loadNextPuzzle(f.key);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-2xl flex items-center justify-between transition ${
                      active
                        ? 'bg-[var(--orange-soft)] border border-[#FF6600]'
                        : 'bg-[var(--inset)] hover:opacity-90'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-black">{f.label}</div>
                      <div className="text-[10px] text-[var(--ink-50)] truncate">{f.description}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
                        {count.toLocaleString('es-ES')}
                      </span>
                      {active && <Check className="w-4 h-4 text-[#FF6600]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {inspectorOpen && puzzle && (
        <StockfishInspectorModal
          initialFen={fen}
          orientation={orientation}
          depth={settings.analysisDepth}
          openingName="Puzzle Lichess.org"
          lineName={`#${puzzle.id} (${puzzle.rating})`}
          onClose={() => setInspectorOpen(false)}
        />
      )}
    </div>
  );
}
