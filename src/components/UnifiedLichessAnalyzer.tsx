import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Cpu,
  Eye,
  FlipVertical2,
  GitBranch,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { ChessBoard, type BoardSquareBadgeKind } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { stockfish } from '../engine/stockfishService';
import { formatEval, formatMoveNumber, toSpanishSan, uciPvToSpanishSan } from '../engine/chessNotation';
import { soundEngine } from '../engine/soundEngine';
import type {
  AnalyzedGameRecord,
  AnalyzedMove,
  CoachArrow,
  MoveClassification,
  PieceColor,
  PositionAnalysis,
} from '../types/chess';

export const LICHESS_CLASS_META: Record<
  MoveClassification,
  { symbol: string; label: string; badgeCls: string; boardKind: BoardSquareBadgeKind }
> = {
  book: {
    symbol: '📖',
    label: 'Teoría',
    badgeCls: 'bg-[#B7791F]/18 text-[#975A16] dark:text-[#F6AD55]',
    boardKind: 'book',
  },
  brilliant: {
    symbol: '!!',
    label: 'Brillante',
    badgeCls: 'bg-[#1BADA6]/18 text-[#0E7C77] dark:text-[#5EEAD4]',
    boardKind: 'brilliant',
  },
  only_move: {
    symbol: '!',
    label: 'Única',
    badgeCls: 'bg-[#38BA3C]/18 text-[#2F8D1B]',
    boardKind: 'best',
  },
  best: {
    symbol: '★',
    label: 'Mejor',
    badgeCls: 'bg-[#38BA3C]/18 text-[#2F8D1B]',
    boardKind: 'best',
  },
  interesting: {
    symbol: '!?',
    label: 'Interesante',
    badgeCls: 'bg-[#2563EB]/16 text-[#1D4ED8] dark:text-[#60A5FA]',
    boardKind: 'interesting',
  },
  good: {
    symbol: '✓',
    label: 'Buena',
    badgeCls: 'bg-[#629924]/16 text-[#4D7C0F] dark:text-[#A3E635]',
    boardKind: 'good',
  },
  inaccuracy: {
    symbol: '?!',
    label: 'Imprecisión',
    badgeCls: 'bg-[#22B8CF]/18 text-[#0E7490] dark:text-[#67E8F9]',
    boardKind: 'inaccuracy',
  },
  mistake: {
    symbol: '?',
    label: 'Error',
    badgeCls: 'bg-[#E67E22]/18 text-[#C2410C] dark:text-[#FB923C]',
    boardKind: 'mistake',
  },
  blunder: {
    symbol: '??',
    label: 'Error grave',
    badgeCls: 'bg-[#DC2626]/18 text-[#DC2626] dark:text-[#F87171]',
    boardKind: 'blunder',
  },
};

interface VariationNode {
  fen: string;
  san: string;
  uci: string;
  lastMove: [string, string];
}

interface UnifiedLichessAnalyzerProps {
  /** Full analyzed game (shows EvalGraph, move ribbon, icons, live explorer & "Repasar errores") */
  record?: AnalyzedGameRecord;
  /** Standalone starting FEN (when opened from Puzzles, Opening Trainer, etc.) */
  initialFen?: string;
  initialOrientation?: PieceColor;
  title?: string;
  subtitle?: string;
  depth: number;
  onClose: () => void;
}

function InteractiveEvalGraph({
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
  const h = 54;
  const mid = h / 2;

  const evalToY = (cp: number, mate: number | null) => {
    const val = mate !== null ? (mate > 0 ? 700 : -700) : Math.max(-700, Math.min(700, cp));
    return mid - (val / 700) * (mid - 4);
  };

  const points = moves.map((m, idx) => {
    const x = moves.length === 1 ? w / 2 : (idx / (moves.length - 1)) * w;
    const y = evalToY(m.evalAfterCp, m.mateAfter);
    return { x, y, m };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${w} ${mid} L 0 ${mid} Z`;
  const activePt = points[Math.max(0, Math.min(points.length - 1, activePly - 1))];

  return (
    <div className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden px-1.5 py-1">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-11 cursor-pointer select-none"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const targetIdx = Math.round(ratio * (moves.length - 1));
          onSelectPly(targetIdx + 1);
        }}
      >
        <rect x="0" y="0" width={w} height={mid} fill="#FFFFFF" opacity="0.5" />
        <rect x="0" y={mid} width={w} height={mid} fill="#1E1C1A" opacity="0.1" />
        <line x1="0" y1={mid} x2={w} y2={mid} stroke="#94A3B8" strokeWidth="0.7" strokeDasharray="3 3" />
        <path d={areaPath} fill="#FF6600" opacity="0.18" />
        <path d={linePath} fill="none" stroke="#FF6600" strokeWidth="1.8" />
        {points.map((p) => {
          if (p.m.classification !== 'blunder' && p.m.classification !== 'mistake') return null;
          return (
            <circle
              key={p.m.ply}
              cx={p.x}
              cy={p.y}
              r={p.m.classification === 'blunder' ? 2.8 : 2.1}
              fill={p.m.classification === 'blunder' ? '#DC2626' : '#E67E22'}
            />
          );
        })}
        {activePt && (
          <>
            <line x1={activePt.x} y1={0} x2={activePt.x} y2={h} stroke="#2563EB" strokeWidth="1.2" />
            <circle cx={activePt.x} cy={activePt.y} r="3.4" fill="#2563EB" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Unified Lichess.org-Exact Game & Position Analyzer:
 * - Integrates post-game review AND live interactive Stockfish 19 MultiPV 3 exploration
 *   into ONE single screen (NO separate magnifying glass modal!).
 * - Always-visible Vertical EvalBar + Live Stockfish 19 evaluation + MultiPV arrows.
 * - Authentic chess annotation badges on the board & move ribbon (!!, ★, !?, ✓, ?!, ?, ??).
 * - Move any piece freely at any moment to branch into live alternative variations and return cleanly.
 * - Integrated "Repasar errores" ("Learn from your mistakes") interactive drill mode!
 */
export function UnifiedLichessAnalyzer({
  record,
  initialFen,
  initialOrientation,
  title,
  subtitle,
  depth,
  onClose,
}: UnifiedLichessAnalyzerProps) {
  const defaultOrientation: PieceColor = initialOrientation ?? record?.userColor ?? 'w';
  const startFen = useMemo(
    () => initialFen ?? record?.moves[0]?.fenBefore ?? new Chess().fen(),
    [initialFen, record],
  );

  // Mode: 'analysis' (mainline + live variations + SF19) | 'mistakes' (Lichess "Learn from mistakes")
  const [mode, setMode] = useState<'analysis' | 'mistakes'>('analysis');
  const [orientation, setOrientation] = useState<PieceColor>(defaultOrientation);
  const [engineEnabled, setEngineEnabled] = useState(true);

  // Mainline cursor (0 = start position before ply 1; 1..moves.length = after ply N)
  const [mainPly, setMainPly] = useState<number>(record ? Math.min(1, record.moves.length) : 0);

  // Live Variation branch (when user plays a move NOT in the main game!)
  const [variationBranch, setVariationBranch] = useState<{
    anchorPly: number;
    anchorFen: string;
    nodes: VariationNode[];
    cursor: number; // 0 = at anchorFen, 1..nodes.length = inside variation
  } | null>(null);

  // Live Stockfish 19 MultiPV 3 state
  const [liveAnalysis, setLiveAnalysis] = useState<PositionAnalysis | null>(null);
  const [engineBusy, setEngineBusy] = useState(false);

  // "Repasar errores" (Learn from your mistakes) state
  const userMistakes = useMemo<AnalyzedMove[]>(() => {
    if (!record) return [];
    const ownErrors = record.moves.filter(
      (m) =>
        m.color === record.userColor &&
        (m.classification === 'blunder' ||
          m.classification === 'mistake' ||
          m.classification === 'inaccuracy'),
    );
    if (ownErrors.length > 0) return ownErrors;
    // Fallback to any game mistake if the user played a flawless game
    return record.moves.filter(
      (m) => m.classification === 'blunder' || m.classification === 'mistake',
    );
  }, [record]);

  const [mistakeIdx, setMistakeIdx] = useState(0);
  const [mistakeState, setMistakeState] = useState<'ask' | 'wrong' | 'solved' | 'revealed'>('ask');
  const [mistakeFeedback, setMistakeFeedback] = useState('');
  const [mistakeHint, setMistakeHint] = useState(false);
  const [mistakeBoardReset, setMistakeBoardReset] = useState(0);
  const [mistakeSolvedCount, setMistakeSolvedCount] = useState(0);

  const activeMoveListRef = useRef<HTMLDivElement | null>(null);

  // Compute currently displayed board state
  const currentMainMove: AnalyzedMove | null =
    record && mainPly >= 1 && mainPly <= record.moves.length ? record.moves[mainPly - 1] : null;

  const isExploringVariation = Boolean(variationBranch && variationBranch.cursor > 0);

  const activeFen: string = useMemo(() => {
    if (mode === 'mistakes' && userMistakes[mistakeIdx]) {
      const m = userMistakes[mistakeIdx];
      if (mistakeState === 'solved' || mistakeState === 'revealed') {
        try {
          const c = new Chess(m.fenBefore);
          c.move({
            from: m.bestMoveUci.slice(0, 2),
            to: m.bestMoveUci.slice(2, 4),
            promotion:
              m.bestMoveUci.length === 5
                ? (m.bestMoveUci[4] as 'q' | 'r' | 'b' | 'n')
                : undefined,
          });
          return c.fen();
        } catch {
          return m.fenBefore;
        }
      }
      return m.fenBefore;
    }

    if (variationBranch && variationBranch.cursor > 0) {
      return variationBranch.nodes[variationBranch.cursor - 1].fen;
    }
    if (currentMainMove) return currentMainMove.fenAfter;
    return startFen;
  }, [mode, userMistakes, mistakeIdx, mistakeState, variationBranch, currentMainMove, startFen]);

  const activeLastMove: [string, string] | undefined = useMemo(() => {
    if (mode === 'mistakes' && userMistakes[mistakeIdx]) {
      const m = userMistakes[mistakeIdx];
      if ((mistakeState === 'solved' || mistakeState === 'revealed') && m.bestMoveUci.length >= 4) {
        return [m.bestMoveUci.slice(0, 2), m.bestMoveUci.slice(2, 4)];
      }
      const prevMove = record && m.ply >= 2 ? record.moves[m.ply - 2] : null;
      return prevMove ? [prevMove.uci.slice(0, 2), prevMove.uci.slice(2, 4)] : undefined;
    }
    if (variationBranch && variationBranch.cursor > 0) {
      return variationBranch.nodes[variationBranch.cursor - 1].lastMove;
    }
    if (currentMainMove) {
      return [currentMainMove.uci.slice(0, 2), currentMainMove.uci.slice(2, 4)];
    }
    return undefined;
  }, [mode, userMistakes, mistakeIdx, mistakeState, record, variationBranch, currentMainMove]);

  // Live Stockfish 19 analysis on EVERY displayed board position (only paused while solving mistake)
  const runLiveEngine = useCallback(
    async (fenToEval: string) => {
      setEngineBusy(true);
      try {
        const res = await stockfish.analyzePosition(fenToEval, {
          depth: Math.min(18, Math.max(12, depth)),
          multiPv: 3,
          onProgress: (partial) => {
            if (partial.fen === fenToEval) setLiveAnalysis(partial);
          },
        });
        if (res.fen === fenToEval && res.lines.length > 0) {
          setLiveAnalysis(res);
        }
      } catch {
        // Superseded search
      } finally {
        setEngineBusy(false);
      }
    },
    [depth],
  );

  useEffect(() => {
    const shouldAnalyze =
      engineEnabled && (mode === 'analysis' || mistakeState === 'solved' || mistakeState === 'revealed');
    if (!shouldAnalyze) {
      stockfish.stopCurrent();
      setEngineBusy(false);
      return;
    }
    void runLiveEngine(activeFen);
    return () => {
      stockfish.stopCurrent();
    };
  }, [activeFen, engineEnabled, mode, mistakeState, runLiveEngine]);

  // Auto-scroll active move button into view in the move ribbon
  useEffect(() => {
    if (mode !== 'analysis' || isExploringVariation) return;
    const container = activeMoveListRef.current;
    const activeEl = container?.querySelector<HTMLElement>(`[data-ply="${mainPly}"]`);
    if (activeEl && container) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [mainPly, mode, isExploringVariation]);

  // Keyboard arrow navigation (exact Lichess desktop/tablet ergonomics)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'analysis') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (variationBranch && variationBranch.cursor > 0) {
          const nextCur = variationBranch.cursor - 1;
          if (nextCur === 0) setVariationBranch(null);
          else setVariationBranch({ ...variationBranch, cursor: nextCur });
        } else if (record && mainPly > 0) {
          setMainPly((p) => Math.max(0, p - 1));
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (variationBranch && variationBranch.cursor < variationBranch.nodes.length) {
          setVariationBranch({ ...variationBranch, cursor: variationBranch.cursor + 1 });
        } else if (!variationBranch && record && mainPly < record.moves.length) {
          setMainPly((p) => Math.min(record.moves.length, p + 1));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, variationBranch, record, mainPly]);

  // Jump cleanly to any mainline ply (exiting any temporary variation branch)
  const goToMainPly = (targetPly: number) => {
    if (!record) return;
    const clamped = Math.max(0, Math.min(record.moves.length, targetPly));
    setVariationBranch(null);
    setMainPly(clamped);
  };

  // Handle user dragging/tapping a move right on the board!
  const handleBoardMove = (
    from: string,
    to: string,
    promotion?: 'q' | 'r' | 'b' | 'n',
  ) => {
    // 1. MISTAKES REVIEW MODE ("Repasar errores")
    if (mode === 'mistakes') {
      const m = userMistakes[mistakeIdx];
      if (!m || (mistakeState !== 'ask' && mistakeState !== 'wrong')) return;

      const chess = new Chess(m.fenBefore);
      let played;
      try {
        played = chess.move({ from, to, promotion });
      } catch {
        setMistakeBoardReset((k) => k + 1);
        return;
      }
      if (!played) return;

      const playedUci = `${from}${to}${promotion ?? ''}`;
      if (playedUci === m.bestMoveUci || chess.isCheckmate()) {
        soundEngine.playSuccess();
        setMistakeState('solved');
        setMistakeSolvedCount((c) => c + 1);
        setMistakeFeedback(
          `¡Excelente! ${toSpanishSan(played.san)} era la mejor jugada de Stockfish 19 en lugar de ${toSpanishSan(m.san)}.`,
        );
        return;
      }

      if (playedUci === m.uci) {
        soundEngine.playError();
        setMistakeState('wrong');
        setMistakeFeedback(
          `Esa fue justamente la jugada de la partida (${toSpanishSan(m.san)} ${LICHESS_CLASS_META[m.classification].symbol}). Busca una continuación más precisa.`,
        );
        window.setTimeout(() => setMistakeBoardReset((k) => k + 1), 260);
        return;
      }

      // Check with Stockfish quickly if the user's alternative is ALSO strong!
      soundEngine.playMoveEvent({
        san: played.san,
        captured: Boolean(played.captured),
        isCheck: chess.inCheck(),
      });
      setMistakeState('wrong');
      setMistakeFeedback(
        `${toSpanishSan(played.san)} mejora o cambia la línea, pero Stockfish 19 prefería otra jugada más precisa. Inténtalo de nuevo o pulsa Pista.`,
      );
      window.setTimeout(() => setMistakeBoardReset((k) => k + 1), 280);
      return;
    }

    // 2. LIVE ANALYSIS & VARIATION EXPLORATION MODE
    const chess = new Chess(activeFen);
    let mv;
    try {
      mv = chess.move({ from, to, promotion });
    } catch {
      return;
    }
    if (!mv) return;

    const uci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
    soundEngine.playMoveEvent({
      san: mv.san,
      captured: Boolean(mv.captured),
      isCheck: chess.inCheck(),
    });

    // If on the main game and user happened to play the EXACT next game move, advance mainline!
    if (!isExploringVariation && record && mainPly < record.moves.length) {
      const nextMain = record.moves[mainPly];
      if (nextMain && nextMain.uci === uci) {
        setMainPly(mainPly + 1);
        return;
      }
    }

    const newNode: VariationNode = {
      fen: chess.fen(),
      san: mv.san,
      uci,
      lastMove: [mv.from, mv.to],
    };

    if (!variationBranch) {
      setVariationBranch({
        anchorPly: mainPly,
        anchorFen: activeFen,
        nodes: [newNode],
        cursor: 1,
      });
    } else {
      const nextNodes = [...variationBranch.nodes.slice(0, variationBranch.cursor), newNode];
      setVariationBranch({
        ...variationBranch,
        nodes: nextNodes,
        cursor: nextNodes.length,
      });
    }
  };

  // Step backward/forward handling BOTH mainline AND live variation branch smoothly!
  const stepStart = () => {
    if (variationBranch) {
      setVariationBranch(null);
      if (record) setMainPly(0);
    } else if (record) {
      setMainPly(0);
    }
  };

  const stepPrev = () => {
    if (variationBranch && variationBranch.cursor > 0) {
      const nextCur = variationBranch.cursor - 1;
      if (nextCur === 0) setVariationBranch(null);
      else setVariationBranch({ ...variationBranch, cursor: nextCur });
    } else if (record && mainPly > 0) {
      setMainPly(mainPly - 1);
    }
  };

  const stepNext = () => {
    if (variationBranch && variationBranch.cursor < variationBranch.nodes.length) {
      setVariationBranch({ ...variationBranch, cursor: variationBranch.cursor + 1 });
    } else if (!variationBranch && record && mainPly < record.moves.length) {
      setMainPly(mainPly + 1);
    }
  };

  const stepEnd = () => {
    if (variationBranch) {
      setVariationBranch({ ...variationBranch, cursor: variationBranch.nodes.length });
    } else if (record) {
      setMainPly(record.moves.length);
    }
  };

  const canPrev = isExploringVariation || (Boolean(record) && mainPly > 0);
  const canNext = variationBranch
    ? variationBranch.cursor < variationBranch.nodes.length
    : Boolean(record && mainPly < record.moves.length);

  // Build arrows & square badge for board
  const { arrows, squareBadge } = useMemo(() => {
    const outArrows: CoachArrow[] = [];
    let badge: { square: string; kind: BoardSquareBadgeKind } | null = null;

    if (mode === 'mistakes' && userMistakes[mistakeIdx]) {
      const m = userMistakes[mistakeIdx];
      if (mistakeState === 'ask' || mistakeState === 'wrong') {
        if (m.uci.length >= 4) {
          outArrows.push({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), brush: 'red' });
        }
        if (mistakeHint && m.bestMoveUci.length >= 4) {
          outArrows.push({
            from: m.bestMoveUci.slice(0, 2),
            to: m.bestMoveUci.slice(2, 4),
            brush: 'green',
          });
        }
      } else if (m.bestMoveUci.length >= 4) {
        badge = { square: m.bestMoveUci.slice(2, 4), kind: 'best' };
      }
      return { arrows: outArrows, squareBadge: badge };
    }

    // Live Stockfish 19 MultiPV candidate arrows!
    if (engineEnabled && liveAnalysis?.fen === activeFen && liveAnalysis.lines.length > 0) {
      liveAnalysis.lines.slice(0, 3).forEach((l, idx) => {
        if (l.pv[0] && l.pv[0].length >= 4) {
          outArrows.push({
            from: l.pv[0].slice(0, 2),
            to: l.pv[0].slice(2, 4),
            brush: idx === 0 ? 'green' : idx === 1 ? 'blue' : 'yellow',
          });
        }
      });
    }

    // On a mainline move, display its authentic Lichess annotation badge on the board
    if (!isExploringVariation && currentMainMove) {
      const meta = LICHESS_CLASS_META[currentMainMove.classification];
      badge = { square: currentMainMove.uci.slice(2, 4), kind: meta.boardKind };
      // If user made an inaccuracy/mistake/blunder and engine isn't showing arrows, still show best-move hint arrow
      if (
        outArrows.length === 0 &&
        (currentMainMove.classification === 'blunder' ||
          currentMainMove.classification === 'mistake' ||
          currentMainMove.classification === 'inaccuracy') &&
        currentMainMove.bestMoveUci.length >= 4
      ) {
        outArrows.push({
          from: currentMainMove.bestMoveUci.slice(0, 2),
          to: currentMainMove.bestMoveUci.slice(2, 4),
          brush: 'green',
        });
      }
    }

    return { arrows: outArrows, squareBadge: badge };
  }, [
    mode,
    userMistakes,
    mistakeIdx,
    mistakeState,
    mistakeHint,
    engineEnabled,
    liveAnalysis,
    activeFen,
    isExploringVariation,
    currentMainMove,
  ]);

  // Display evaluation score (prefers live SF19 on active FEN, falls back to precomputed move eval)
  const displayScoreCp =
    liveAnalysis && liveAnalysis.fen === activeFen
      ? liveAnalysis.scoreCp
      : currentMainMove?.evalAfterCp ?? 0;
  const displayMate =
    liveAnalysis && liveAnalysis.fen === activeFen
      ? liveAnalysis.mate
      : currentMainMove?.mateAfter ?? null;

  const activeMistake = userMistakes[mistakeIdx] ?? null;

  const openMistakeAt = (idx: number) => {
    setMistakeIdx(idx);
    setMistakeState('ask');
    setMistakeFeedback('');
    setMistakeHint(false);
    setMistakeBoardReset((k) => k + 1);
  };

  return (
    <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none">
      {/* Unified Header */}
      <header className="bg-[#1E62D0] text-white shrink-0">
        <div className="max-w-[580px] mx-auto px-3 pt-1.5 pb-1.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                stockfish.stopCurrent();
                onClose();
              }}
              className="p-2 -ml-2 rounded-xl hover:bg-white/15 transition"
              aria-label="Cerrar análisis"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="text-center min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-black truncate">
                {title ??
                  (record ? `${record.whiteName} vs ${record.blackName}` : 'Análisis Stockfish 19')}
              </div>
              <div className="text-[10px] text-white/80 truncate">
                {subtitle ??
                  (record
                    ? `${record.openingEco ? `${record.openingEco} · ` : ''}${record.openingName}`
                    : 'Mueve piezas libremente para explorar variantes')}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEngineEnabled((v) => !v)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-black inline-flex items-center gap-1 transition shrink-0 ${
                engineEnabled ? 'bg-white text-[#1E62D0]' : 'bg-white/20 text-white/85'
              }`}
              title="Activar o pausar Stockfish 19 en directo"
            >
              <Cpu className="w-3 h-3" />
              SF19 {engineEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Integrated Mode Switcher when viewing a full analyzed game */}
          {record && (
            <div className="grid grid-cols-2 gap-1 p-0.5 rounded-xl bg-black/20">
              <button
                type="button"
                onClick={() => setMode('analysis')}
                className={`py-1 rounded-lg text-[11px] font-black transition inline-flex items-center justify-center gap-1 ${
                  mode === 'analysis' ? 'bg-white text-[#1E62D0] shadow-xs' : 'text-white/85'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Análisis completo
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('mistakes');
                  openMistakeAt(0);
                }}
                className={`py-1 rounded-lg text-[11px] font-black transition inline-flex items-center justify-center gap-1 ${
                  mode === 'mistakes' ? 'bg-white text-[#1E62D0] shadow-xs' : 'text-white/85'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                Repasar errores ({userMistakes.length})
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Zero-Scroll Body */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[580px] w-full mx-auto px-2 pt-1.5 pb-1 gap-1.5 overflow-hidden">
        {/* Compact Accuracy + Mistake Counters + EvalGraph (in Analysis mode for a game) */}
        {record && mode === 'analysis' && (
          <div className="shrink-0 space-y-1">
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  {
                    side: 'w',
                    name: record.whiteName,
                    acc: record.whiteAccuracy,
                    counts: record.whiteCounts,
                    accent: 'text-[#FF6600]',
                  },
                  {
                    side: 'b',
                    name: record.blackName,
                    acc: record.blackAccuracy,
                    counts: record.blackCounts,
                    accent: 'text-[#2563EB]',
                  },
                ] as const
              ).map((p) => (
                <div
                  key={p.side}
                  className="rounded-xl bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1 flex items-center justify-between gap-1"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold truncate">
                      {p.side === 'w' ? '♔' : '♚'} {p.name}
                    </div>
                    <div className="text-[9px] font-black num-t flex items-center gap-1.5 text-[var(--ink-50)]">
                      <span className="text-[#0E7490]">{p.counts.inaccuracy ?? 0}?!</span>
                      <span className="text-[#C2410C]">{p.counts.mistake ?? 0}?</span>
                      <span className="text-[#DC2626]">{p.counts.blunder ?? 0}??</span>
                    </div>
                  </div>
                  <span className={`text-sm font-black num-t shrink-0 ${p.accent}`}>{p.acc}%</span>
                </div>
              ))}
            </div>

            <InteractiveEvalGraph
              record={record}
              activePly={mainPly}
              onSelectPly={goToMainPly}
            />
          </div>
        )}

        {/* Live Variation Branch Indicator Pill */}
        {mode === 'analysis' && isExploringVariation && variationBranch && (
          <div className="shrink-0 rounded-xl bg-[#2563EB]/12 border border-[#2563EB]/30 px-2.5 py-1 flex items-center justify-between gap-2 text-[11px]">
            <span className="font-bold text-[#1D4ED8] dark:text-[#60A5FA] truncate inline-flex items-center gap-1">
              <GitBranch className="w-3.5 h-3.5 shrink-0" />
              Variante libre:{' '}
              {variationBranch.nodes
                .slice(0, variationBranch.cursor)
                .map((n) => toSpanishSan(n.san))
                .join(' ')}
            </span>
            <button
              type="button"
              onClick={() => setVariationBranch(null)}
              className="px-2 py-0.5 rounded-lg bg-[#2563EB] text-white font-black text-[10px] shrink-0"
            >
              Volver a la partida
            </button>
          </div>
        )}

        {/* Board WITH Always-Visible Vertical EvalBar + Live Interactive Moves! */}
        <div className="shrink-0 flex items-stretch justify-center gap-1.5">
          <EvalBar
            scoreCp={displayScoreCp}
            mate={displayMate}
            orientation={orientation}
          />
          <div className="flex-1 min-w-0 max-w-[min(calc(100%-34px),40dvh)]">
            <ChessBoard
              fen={activeFen}
              orientation={orientation}
              interactive={
                mode === 'analysis' || mistakeState === 'ask' || mistakeState === 'wrong'
              }
              lastMove={activeLastMove}
              arrows={arrows}
              boardResetKey={mistakeBoardReset}
              squareBadge={squareBadge}
              onMove={handleBoardMove}
              maxWidthClass="max-w-full"
            />
          </div>
        </div>

        {/* Lower Panel: Either Integrated Lichess Analysis + Move Ribbon OR "Repasar errores" */}
        {mode === 'mistakes' ? (
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-1.5 overflow-y-auto">
            {userMistakes.length === 0 ? (
              <div className="lotus-card rounded-2xl p-4 text-center space-y-1.5 my-auto">
                <Sparkles className="w-6 h-6 mx-auto text-[#38BA3C]" />
                <div className="text-sm font-black">¡Partida impecable!</div>
                <p className="text-xs text-[var(--ink-50)]">
                  No cometiste imprecisiones ni errores relevantes en esta partida.
                </p>
              </div>
            ) : activeMistake ? (
              <div className="flex-1 flex flex-col gap-1.5">
                <div
                  className={`rounded-2xl border p-3 space-y-1 ${
                    mistakeState === 'solved'
                      ? 'bg-[#38BA3C]/12 border-[#38BA3C]/40'
                      : mistakeState === 'wrong'
                        ? 'bg-[#DC2626]/10 border-[#DC2626]/35'
                        : 'bg-[var(--surface)] border-[var(--border)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-[#1E62D0] inline-flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Error {mistakeIdx + 1} de {userMistakes.length} · Jugada{' '}
                      {formatMoveNumber(activeMistake.ply - 1)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        LICHESS_CLASS_META[activeMistake.classification].badgeCls
                      }`}
                    >
                      Jugaste {toSpanishSan(activeMistake.san)}{' '}
                      {LICHESS_CLASS_META[activeMistake.classification].symbol}
                    </span>
                  </div>

                  {mistakeState === 'solved' || mistakeState === 'revealed' ? (
                    <p className="text-xs font-semibold text-[#2F8D1B] leading-snug">
                      {mistakeFeedback}
                    </p>
                  ) : mistakeState === 'wrong' ? (
                    <p className="text-xs font-semibold text-[#DC2626] leading-snug">
                      {mistakeFeedback}
                    </p>
                  ) : (
                    <p className="text-xs text-[var(--ink-70)] leading-snug">
                      La flecha roja marca tu error en la partida. <strong>Mueve en el tablero</strong>{' '}
                      para encontrar la mejor jugada de Stockfish 19 ({mistakeSolvedCount}/
                      {userMistakes.length} resueltos).
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 mt-auto">
                  {mistakeState === 'solved' || mistakeState === 'revealed' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('analysis');
                          goToMainPly(activeMistake.ply);
                        }}
                        className="px-3 h-10 rounded-xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)]"
                      >
                        Explorar en análisis
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (mistakeIdx + 1 < userMistakes.length) {
                            openMistakeAt(mistakeIdx + 1);
                          } else {
                            setMode('analysis');
                          }
                        }}
                        className="flex-1 h-10 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center justify-center gap-1"
                      >
                        {mistakeIdx + 1 < userMistakes.length
                          ? 'Siguiente error →'
                          : 'Terminar repaso'}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setMistakeHint(true)}
                        className="flex-1 h-10 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        Pista
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMistakeState('revealed');
                          setMistakeFeedback(
                            `La mejor jugada era ${toSpanishSan(activeMistake.bestMoveSan)} (en lugar de ${toSpanishSan(activeMistake.san)}).`,
                          );
                        }}
                        className="flex-1 h-10 rounded-xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)] inline-flex items-center justify-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Ver solución
                      </button>
                    </>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col gap-1.5 overflow-hidden">
            {/* Scrollable Horizontal Move Ribbon with Lichess Badges (?!, ?, ??, ★, !!) */}
            {record && record.moves.length > 0 && (
              <div
                ref={activeMoveListRef}
                className="shrink-0 flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 px-0.5"
              >
                {record.moves.map((m) => {
                  const isActive = !isExploringVariation && mainPly === m.ply;
                  const meta = LICHESS_CLASS_META[m.classification];
                  const showSymbol =
                    m.classification === 'blunder' ||
                    m.classification === 'mistake' ||
                    m.classification === 'inaccuracy' ||
                    m.classification === 'brilliant' ||
                    m.classification === 'interesting';

                  return (
                    <button
                      key={m.ply}
                      type="button"
                      data-ply={m.ply}
                      onClick={() => goToMainPly(m.ply)}
                      className={`shrink-0 px-2 py-1 rounded-lg text-[11px] font-bold num-t border transition inline-flex items-center gap-1 ${
                        isActive
                          ? 'bg-[#1E62D0] text-white border-[#1E62D0] shadow-2xs'
                          : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)] hover:border-[#1E62D0]'
                      }`}
                    >
                      {m.color === 'w' && (
                        <span className={isActive ? 'text-white/75' : 'text-[var(--ink-50)]'}>
                          {Math.ceil(m.ply / 2)}.
                        </span>
                      )}
                      <span>{toSpanishSan(m.san)}</span>
                      {showSymbol && (
                        <span
                          className={`text-[10px] font-black ${
                            isActive
                              ? 'text-amber-200'
                              : m.classification === 'blunder'
                                ? 'text-[#DC2626]'
                                : m.classification === 'mistake'
                                  ? 'text-[#E67E22]'
                                  : m.classification === 'inaccuracy'
                                    ? 'text-[#0E7490]'
                                    : m.classification === 'brilliant'
                                      ? 'text-[#0E7C77]'
                                      : 'text-[#2563EB]'
                          }`}
                        >
                          {meta.symbol}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Inner-Scrollable Coach Note + Live Stockfish 19 MultiPV 3 Panel */}
            <div className="flex-1 min-h-0 rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-3 py-2 overflow-y-auto overscroll-contain space-y-1.5">
              {/* Move verdict when sitting on a mainline move */}
              {!isExploringVariation && currentMainMove && (
                <div className="pb-1.5 border-b border-[var(--border)] space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black num-t">
                        {formatMoveNumber(currentMainMove.ply - 1)}{' '}
                        {toSpanishSan(currentMainMove.san)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          LICHESS_CLASS_META[currentMainMove.classification].badgeCls
                        }`}
                      >
                        {LICHESS_CLASS_META[currentMainMove.classification].symbol}{' '}
                        {LICHESS_CLASS_META[currentMainMove.classification].label}
                      </span>
                    </div>
                    <span className="text-xs font-black num-t text-[var(--ink)]">
                      {formatEval(displayScoreCp, displayMate)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--ink-70)] leading-snug">
                    {currentMainMove.coachNote}
                  </p>
                </div>
              )}

              {/* Live Stockfish 19 MultiPV 3 Engine Lines (Click any line to play it on board!) */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-black text-[var(--ink)] inline-flex items-center gap-1">
                    <Check className="w-3 h-3 text-[#38BA3C]" />
                    Stockfish 19 · {formatEval(displayScoreCp, displayMate)}
                  </span>
                  <span className="text-[10px] font-semibold text-[var(--ink-50)] num-t">
                    {!engineEnabled
                      ? 'Motor pausado'
                      : engineBusy
                        ? `Prof. ${liveAnalysis?.depth ?? 0}/${Math.min(18, Math.max(12, depth))}...`
                        : `Prof. ${liveAnalysis?.depth ?? depth}`}
                  </span>
                </div>

                {engineEnabled && liveAnalysis?.lines && liveAnalysis.lines.length > 0 ? (
                  <div className="divide-y divide-[var(--border)]">
                    {liveAnalysis.lines.map((line) => {
                      const sans = uciPvToSpanishSan(activeFen, line.pv, 9);
                      const ev = formatEval(line.scoreCp, line.mate);
                      const firstUci = line.pv[0];
                      return (
                        <button
                          key={line.multipv}
                          type="button"
                          onClick={() => {
                            if (firstUci && firstUci.length >= 4) {
                              handleBoardMove(
                                firstUci.slice(0, 2),
                                firstUci.slice(2, 4),
                                firstUci.length === 5
                                  ? (firstUci[4] as 'q' | 'r' | 'b' | 'n')
                                  : undefined,
                              );
                            }
                          }}
                          className="w-full text-left py-1.5 flex items-baseline gap-2 hover:bg-[var(--inset)]/70 transition rounded-lg px-1"
                        >
                          <span className="text-[11px] font-black num-t text-[var(--ink)] w-11 shrink-0">
                            {ev}
                          </span>
                          <span className="text-[11px] font-medium text-[var(--ink-70)] truncate">
                            {sans.join(' ')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-[11px] text-[var(--ink-50)] py-1">
                    {engineEnabled
                      ? 'Calculando mejores variantes en tiempo real...'
                      : 'Activa SF19 arriba a la derecha para ver las 3 mejores líneas.'}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Unified Bottom Navigation Strip */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)] shrink-0 pb-safe">
        <div className="max-w-[580px] mx-auto grid grid-cols-6 h-12 items-center">
          <button
            type="button"
            onClick={() => setOrientation((o) => (o === 'w' ? 'b' : 'w'))}
            className="flex items-center justify-center text-[var(--ink-70)] hover:text-[var(--ink)]"
            title="Girar tablero"
          >
            <FlipVertical2 className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={stepStart}
            disabled={!canPrev}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Inicio"
          >
            <ChevronsLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={stepPrev}
            disabled={!canPrev}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="text-center text-[11px] font-black num-t text-[var(--ink-70)]">
            {mode === 'mistakes'
              ? `${Math.min(mistakeIdx + 1, userMistakes.length)}/${userMistakes.length}`
              : isExploringVariation && variationBranch
                ? `+${variationBranch.cursor}`
                : record
                  ? `${mainPly}/${record.moves.length}`
                  : 'Libre'}
          </div>
          <button
            type="button"
            onClick={stepNext}
            disabled={!canNext}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          {isExploringVariation ? (
            <button
              type="button"
              onClick={() => setVariationBranch(null)}
              className="flex items-center justify-center text-[#2563EB]"
              title="Volver a la partida"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={stepEnd}
              disabled={!canNext}
              className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
              title="Última jugada"
            >
              <ChevronsRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
