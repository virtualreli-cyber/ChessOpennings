import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BookmarkPlus,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  Eye,
  FlipVertical2,
  GitBranch,
  Lightbulb,
  List,
  Menu,
  RotateCcw,
  Settings2,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import { ChessBoard, type BoardSquareBadgeKind } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { SaveCustomLineModal } from './SaveCustomLineModal';
import { stockfish } from '../engine/stockfishService';
import { useBackHandler } from '../engine/backNavigation';
import {
  formatEval,
  formatMoveNumber,
  toSpanishSan,
  uciPvToSpanishSan,
} from '../engine/chessNotation';
import {
  fetchLichessExplorer,
  type ExplorerPositionResult,
} from '../services/lichessExplorerService';
import { soundEngine } from '../engine/soundEngine';
import type {
  AnalyzedGameRecord,
  AnalyzedMove,
  AppSettings,
  CoachArrow,
  MoveClassification,
  PieceColor,
  PositionAnalysis,
  UserCustomLine,
} from '../types/chess';

export const LICHESS_CLASS_META: Record<
  MoveClassification,
  { symbol: string; label: string; textCls: string; badgeCls: string; boardKind: BoardSquareBadgeKind }
> = {
  book: {
    symbol: '📖',
    label: 'Teoría',
    textCls: 'text-[#B7791F]',
    badgeCls: 'bg-[#B7791F]/18 text-[#975A16] dark:text-[#F6AD55]',
    boardKind: 'book',
  },
  brilliant: {
    symbol: '!!',
    label: 'Brillante',
    textCls: 'text-[#1BADA6]',
    badgeCls: 'bg-[#1BADA6]/18 text-[#0E7C77] dark:text-[#5EEAD4]',
    boardKind: 'brilliant',
  },
  only_move: {
    symbol: '!',
    label: 'Única',
    textCls: 'text-[#38BA3C]',
    badgeCls: 'bg-[#38BA3C]/18 text-[#2F8D1B]',
    boardKind: 'best',
  },
  best: {
    symbol: '★',
    label: 'Mejor',
    textCls: 'text-[#38BA3C]',
    badgeCls: 'bg-[#38BA3C]/18 text-[#2F8D1B]',
    boardKind: 'best',
  },
  interesting: {
    symbol: '!?',
    label: 'Interesante',
    textCls: 'text-[#2563EB]',
    badgeCls: 'bg-[#2563EB]/16 text-[#1D4ED8] dark:text-[#60A5FA]',
    boardKind: 'interesting',
  },
  good: {
    symbol: '✓',
    label: 'Buena',
    textCls: 'text-[#629924]',
    badgeCls: 'bg-[#629924]/16 text-[#4D7C0F] dark:text-[#A3E635]',
    boardKind: 'good',
  },
  inaccuracy: {
    symbol: '?!',
    label: 'Imprecisión',
    textCls: 'text-[#22B8CF]',
    badgeCls: 'bg-[#22B8CF]/18 text-[#0E7490] dark:text-[#67E8F9]',
    boardKind: 'inaccuracy',
  },
  mistake: {
    symbol: '?',
    label: 'Error',
    textCls: 'text-[#E67E22]',
    badgeCls: 'bg-[#E67E22]/18 text-[#C2410C] dark:text-[#FB923C]',
    boardKind: 'mistake',
  },
  blunder: {
    symbol: '??',
    label: 'Error grave',
    textCls: 'text-[#DC2626]',
    badgeCls: 'bg-[#DC2626]/18 text-[#DC2626] dark:text-[#F87171]',
    boardKind: 'blunder',
  },
};

interface VariationNode {
  fen: string;
  san: string;
  uci: string;
  lastMove: [string, string];
  plyNumber: number; // 0-based ply count from root
}

interface UnifiedLichessAnalyzerProps {
  record?: AnalyzedGameRecord;
  initialFen?: string;
  initialOrientation?: PieceColor;
  title?: string;
  subtitle?: string;
  depth: number;
  settings?: AppSettings;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
  /** When embedded inside a page tab instead of a full-screen modal */
  embedded?: boolean;
  onClose?: () => void;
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
  const h = 58;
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
    <div className="w-full bg-[#262421] border border-white/10 rounded-xl overflow-hidden px-1.5 py-1">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-13 cursor-pointer select-none"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          const targetIdx = Math.round(ratio * (moves.length - 1));
          onSelectPly(targetIdx + 1);
        }}
      >
        <rect x="0" y="0" width={w} height={mid} fill="#FFFFFF" opacity="0.16" />
        <rect x="0" y={mid} width={w} height={mid} fill="#000000" opacity="0.25" />
        <line x1="0" y1={mid} x2={w} y2={mid} stroke="#888" strokeWidth="0.7" strokeDasharray="3 3" />
        <path d={areaPath} fill="#D9D6D0" opacity="0.45" />
        <path d={linePath} fill="none" stroke="#F0ECE6" strokeWidth="1.5" />
        {points.map((p) => {
          if (
            p.m.classification !== 'blunder' &&
            p.m.classification !== 'mistake' &&
            p.m.classification !== 'inaccuracy'
          ) {
            return null;
          }
          return (
            <circle
              key={p.m.ply}
              cx={p.x}
              cy={p.y}
              r={p.m.classification === 'blunder' ? 2.8 : p.m.classification === 'mistake' ? 2.2 : 1.7}
              fill={
                p.m.classification === 'blunder'
                  ? '#DC2626'
                  : p.m.classification === 'mistake'
                    ? '#E67E22'
                    : '#22B8CF'
              }
            />
          );
        })}
        {activePt && (
          <>
            <line x1={activePt.x} y1={0} x2={activePt.x} y2={h} stroke="#38BDF8" strokeWidth="1.4" />
            <circle cx={activePt.x} cy={activePt.y} r="3.4" fill="#38BDF8" />
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Computes a FEN with the side-to-move flipped (null move) for Lichess's iconic
 * "Show threat" feature — returns null if the side to move is currently in check.
 */
function buildThreatFen(fen: string): string | null {
  try {
    const cur = new Chess(fen);
    if (cur.inCheck() || cur.isGameOver()) return null;
    const parts = fen.split(' ');
    parts[1] = parts[1] === 'w' ? 'b' : 'w';
    parts[3] = '-';
    const flipped = parts.join(' ');
    const probe = new Chess(flipped);
    if (probe.inCheck()) return null;
    return flipped;
  } catch {
    return null;
  }
}

/**
 * Lichess.org-Faithful Analysis Board & Post-Game Review:
 * - Authentic Lichess dark engine bar ABOVE the board with green ON/OFF switch, live eval badge,
 *   clickable MultiPV lines (tap ANY move in a line to play up to it!), Show Threat (⚡), and
 *   engine settings popover (lines 1/2/3/5, depth 14/16/18/20, arrows toggle).
 * - Always-visible Vertical EvalBar + authentic board badges (!!, ★, !?, ✓, ?!, ?, ??).
 * - Move list with pairs + indented interactive sub-variations when testing alternative moves.
 * - Live Lichess Opening Explorer (Masters / Lichess / Offline 180-line Book) with W/D/B bars.
 * - Integrated Computer Summary & "Aprender de tus errores" interactive mistake drill!
 */
export function UnifiedLichessAnalyzer({
  record,
  initialFen,
  initialOrientation,
  title,
  subtitle,
  depth,
  settings,
  onSaveCustomLine,
  embedded = false,
  onClose,
}: UnifiedLichessAnalyzerProps) {
  const defaultOrientation: PieceColor = initialOrientation ?? record?.userColor ?? 'w';
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  useBackHandler(Boolean(onClose), () => {
    onClose?.();
  });
  const [rootFen, setRootFen] = useState<string>(
    () => initialFen ?? record?.moves[0]?.fenBefore ?? new Chess().fen(),
  );

  // Sync incoming FEN when parent updates external position
  useEffect(() => {
    if (initialFen) {
      setRootFen(initialFen);
      setVariationBranch(null);
      setMainPly(0);
    }
  }, [initialFen]);

  // View mode: 'analysis' | 'mistakes'
  const [mode, setMode] = useState<'analysis' | 'mistakes'>('analysis');
  const [bottomTab, setBottomTab] = useState<'moves' | 'book' | 'report'>('moves');
  const [orientation, setOrientation] = useState<PieceColor>(defaultOrientation);

  // Authentic Lichess Engine Controls
  const [engineEnabled, setEngineEnabled] = useState(true);
  const [multiPvCount, setMultiPvCount] = useState<number>(3);
  const [engineDepth, setEngineDepth] = useState<number>(Math.min(20, Math.max(14, depth)));
  const [showEngineArrows, setShowEngineArrows] = useState(true);
  const [showThreat, setShowThreat] = useState(false);
  const [threatBestMove, setThreatBestMove] = useState<string | null>(null);
  const [engineSettingsOpen, setEngineSettingsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);

  // Custom FEN/PGN loader inside menu/report
  const [fenDraft, setFenDraft] = useState('');
  const [fenError, setFenError] = useState<string | null>(null);

  // Mainline cursor (0 = start position before ply 1; 1..moves.length = after ply N)
  const [mainPly, setMainPly] = useState<number>(record ? Math.min(1, record.moves.length) : 0);

  // Live Variation branch (when user plays moves outside the main game, or on free board!)
  const [variationBranch, setVariationBranch] = useState<{
    anchorPly: number;
    anchorFen: string;
    nodes: VariationNode[];
    cursor: number;
  } | null>(null);

  // Live Stockfish 19 MultiPV state
  const [liveAnalysis, setLiveAnalysis] = useState<PositionAnalysis | null>(null);
  const [engineBusy, setEngineBusy] = useState(false);

  // Lichess Opening Explorer state
  const [explorerDb, setExplorerDb] = useState<'masters' | 'lichess'>('masters');
  const [explorerData, setExplorerData] = useState<ExplorerPositionResult | null>(null);
  const [explorerLoading, setExplorerLoading] = useState(false);

  // Build exact sequence from ply 0 (supports mainline + live explored variation branch)
  const sequenceToSave = useMemo<Array<{ san: string; evalCp: number }>>(() => {
    const base: Array<{ san: string; evalCp: number }> = [];
    if (record) {
      const cut = variationBranch ? variationBranch.anchorPly : mainPly;
      for (let i = 0; i < Math.min(cut, record.moves.length); i++) {
        base.push({ san: record.moves[i].san, evalCp: record.moves[i].evalAfterCp });
      }
    }
    if (variationBranch) {
      for (let i = 0; i <= variationBranch.cursor; i++) {
        const node = variationBranch.nodes[i];
        if (!node) break;
        base.push({ san: node.san, evalCp: 0 });
      }
    }
    return base;
  }, [record, mainPly, variationBranch]);

  // "Aprender de tus errores" state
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

  const movesContainerRef = useRef<HTMLDivElement | null>(null);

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
    return rootFen;
  }, [mode, userMistakes, mistakeIdx, mistakeState, variationBranch, currentMainMove, rootFen]);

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

  // Live Stockfish 19 MultiPV + optional Lichess "Show threat" calculation
  const runLiveEngine = useCallback(
    async (fenToEval: string) => {
      setEngineBusy(true);
      setThreatBestMove(null);
      try {
        const res = await stockfish.analyzePosition(fenToEval, {
          depth: engineDepth,
          multiPv: multiPvCount,
          onProgress: (partial) => {
            if (partial.fen === fenToEval) setLiveAnalysis(partial);
          },
        });
        if (res.fen === fenToEval && res.lines.length > 0) {
          setLiveAnalysis(res);
        }

        // If Lichess "Show threat" (⚡) is ON, compute what the opponent threatens if they moved right now!
        if (showThreat) {
          const threatFen = buildThreatFen(fenToEval);
          if (threatFen) {
            const threatRes = await stockfish.analyzePosition(threatFen, {
              depth: Math.min(13, engineDepth),
              multiPv: 1,
            });
            if (threatRes.bestMove && threatRes.bestMove.length >= 4) {
              setThreatBestMove(threatRes.bestMove);
            }
          }
        }
      } catch {
        // Superseded search
      } finally {
        setEngineBusy(false);
      }
    },
    [engineDepth, multiPvCount, showThreat],
  );

  useEffect(() => {
    const shouldAnalyze =
      engineEnabled && (mode === 'analysis' || mistakeState === 'solved' || mistakeState === 'revealed');
    if (!shouldAnalyze) {
      stockfish.stopCurrent();
      setEngineBusy(false);
      setThreatBestMove(null);
      return;
    }
    void runLiveEngine(activeFen);
    return () => {
      stockfish.stopCurrent();
    };
  }, [activeFen, engineEnabled, mode, mistakeState, runLiveEngine]);

  // Fetch Lichess Opening Explorer when Book tab is open
  useEffect(() => {
    if (bottomTab !== 'book' || mode !== 'analysis') return;
    const ctrl = new AbortController();
    setExplorerLoading(true);
    void fetchLichessExplorer(activeFen, explorerDb, ctrl.signal)
      .then((res) => {
        if (!ctrl.signal.aborted) setExplorerData(res);
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setExplorerLoading(false);
      });
    return () => ctrl.abort();
  }, [activeFen, bottomTab, explorerDb, mode]);

  // Auto-scroll active move into view
  useEffect(() => {
    if (mode !== 'analysis' || bottomTab !== 'moves') return;
    const container = movesContainerRef.current;
    const selector = isExploringVariation
      ? `[data-var-idx="${(variationBranch?.cursor ?? 1) - 1}"]`
      : `[data-ply="${mainPly}"]`;
    const activeEl = container?.querySelector<HTMLElement>(selector);
    if (activeEl && container) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [mainPly, mode, bottomTab, isExploringVariation, variationBranch?.cursor]);

  // Keyboard arrow navigation (exact Lichess desktop/tablet ergonomics)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'analysis') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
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
      } else if (e.key === 'f' || e.key === 'F') {
        setOrientation((o) => (o === 'w' ? 'b' : 'w'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, variationBranch, record, mainPly]);

  const goToMainPly = (targetPly: number) => {
    if (!record) return;
    const clamped = Math.max(0, Math.min(record.moves.length, targetPly));
    setVariationBranch(null);
    setMainPly(clamped);
  };

  /**
   * Plays a sequence of 1..N UCI moves from the current board position (exact Lichess PV click!).
   */
  const playUciSequence = (ucis: string[]) => {
    if (ucis.length === 0 || mode !== 'analysis') return;
    const chess = new Chess(activeFen);
    const added: VariationNode[] = [];
    const basePlyNumber = isExploringVariation && variationBranch
      ? variationBranch.anchorPly + variationBranch.cursor
      : mainPly;

    for (let i = 0; i < ucis.length; i++) {
      const u = ucis[i];
      if (!u || u.length < 4) break;
      try {
        const mv = chess.move({
          from: u.slice(0, 2),
          to: u.slice(2, 4),
          promotion: u.length === 5 ? (u[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        if (!mv) break;
        added.push({
          fen: chess.fen(),
          san: mv.san,
          uci: `${mv.from}${mv.to}${mv.promotion ?? ''}`,
          lastMove: [mv.from, mv.to],
          plyNumber: basePlyNumber + i,
        });
      } catch {
        break;
      }
    }

    if (added.length === 0) return;

    const lastAdded = added[added.length - 1];
    soundEngine.playMoveEvent({
      san: lastAdded.san,
      captured: lastAdded.san.includes('x'),
      isCheck: chess.inCheck(),
    });

    // If playing a single move that matches the exact next mainline move, advance mainline!
    if (added.length === 1 && !isExploringVariation && record && mainPly < record.moves.length) {
      const nextMain = record.moves[mainPly];
      if (nextMain && nextMain.uci === added[0].uci) {
        setMainPly(mainPly + 1);
        return;
      }
    }

    if (!variationBranch) {
      setVariationBranch({
        anchorPly: mainPly,
        anchorFen: activeFen,
        nodes: added,
        cursor: added.length,
      });
    } else {
      const nextNodes = [...variationBranch.nodes.slice(0, variationBranch.cursor), ...added];
      setVariationBranch({
        ...variationBranch,
        nodes: nextNodes,
        cursor: nextNodes.length,
      });
    }
  };

  const handleBoardMove = (
    from: string,
    to: string,
    promotion?: 'q' | 'r' | 'b' | 'n',
  ) => {
    // 1. MISTAKES REVIEW MODE ("Aprender de tus errores")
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
          `¡Correcto! ${toSpanishSan(played.san)} era la mejor continuación en lugar de ${toSpanishSan(m.san)}.`,
        );
        return;
      }

      if (playedUci === m.uci) {
        soundEngine.playError();
        setMistakeState('wrong');
        setMistakeFeedback(
          `Esa fue la jugada de la partida (${toSpanishSan(m.san)} ${LICHESS_CLASS_META[m.classification].symbol}). Busca otra jugada más precisa.`,
        );
        window.setTimeout(() => setMistakeBoardReset((k) => k + 1), 260);
        return;
      }

      soundEngine.playError();
      setMistakeState('wrong');
      setMistakeFeedback(
        `${toSpanishSan(played.san)} no es la mejor aquí. Inténtalo de nuevo o pulsa Pista.`,
      );
      window.setTimeout(() => setMistakeBoardReset((k) => k + 1), 260);
      return;
    }

    // 2. LIVE ANALYSIS & VARIATIONS
    playUciSequence([`${from}${to}${promotion ?? ''}`]);
  };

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

  // Build arrows & board badge (authentic Lichess style: Blue primary PV1, subtle PV2/PV3, Red Threat!)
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

    // Lichess "Show threat" red arrow
    if (showThreat && threatBestMove && threatBestMove.length >= 4) {
      outArrows.push({
        from: threatBestMove.slice(0, 2),
        to: threatBestMove.slice(2, 4),
        brush: 'red',
      });
    }

    // Live Stockfish 19 MultiPV arrows (Blue primary like Lichess!)
    if (engineEnabled && showEngineArrows && liveAnalysis?.fen === activeFen && liveAnalysis.lines.length > 0) {
      liveAnalysis.lines.slice(0, Math.min(3, multiPvCount)).forEach((l, idx) => {
        if (l.pv[0] && l.pv[0].length >= 4) {
          outArrows.push({
            from: l.pv[0].slice(0, 2),
            to: l.pv[0].slice(2, 4),
            brush: idx === 0 ? 'blue' : idx === 1 ? 'green' : 'yellow',
          });
        }
      });
    }

    if (!isExploringVariation && currentMainMove) {
      const meta = LICHESS_CLASS_META[currentMainMove.classification];
      badge = { square: currentMainMove.uci.slice(2, 4), kind: meta.boardKind };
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
          brush: 'blue',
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
    showThreat,
    threatBestMove,
    engineEnabled,
    showEngineArrows,
    liveAnalysis,
    activeFen,
    multiPvCount,
    isExploringVariation,
    currentMainMove,
  ]);

  const displayScoreCp =
    liveAnalysis && liveAnalysis.fen === activeFen
      ? liveAnalysis.scoreCp
      : currentMainMove?.evalAfterCp ?? 0;
  const displayMate =
    liveAnalysis && liveAnalysis.fen === activeFen
      ? liveAnalysis.mate
      : currentMainMove?.mateAfter ?? null;
  const isWhiteWinning = displayMate !== null ? displayMate > 0 : displayScoreCp >= 0;

  const activeMistake = userMistakes[mistakeIdx] ?? null;

  const openMistakeAt = (idx: number) => {
    setMistakeIdx(idx);
    setMistakeState('ask');
    setMistakeFeedback('');
    setMistakeHint(false);
    setMistakeBoardReset((k) => k + 1);
  };

  const handleCopyText = (val: string, label: string) => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(val);
      setCopiedNotice(label);
      window.setTimeout(() => setCopiedNotice(null), 1600);
    }
    setMenuOpen(false);
  };

  const handleLoadCustomFen = () => {
    setFenError(null);
    const trimmed = fenDraft.trim();
    if (!trimmed) return;
    try {
      const c = new Chess(trimmed);
      setRootFen(c.fen());
      setVariationBranch(null);
      setMainPly(0);
      setFenDraft('');
      setMenuOpen(false);
    } catch {
      setFenError('FEN no válido. Revisa la cadena e inténtalo de nuevo.');
    }
  };

  // Group mainline moves into White/Black full-move pairs (exact Lichess move table!)
  const movePairs = useMemo(() => {
    if (!record) return [];
    const pairs: Array<{ moveNum: number; white?: AnalyzedMove; black?: AnalyzedMove }> = [];
    for (let i = 0; i < record.moves.length; i += 2) {
      pairs.push({
        moveNum: Math.floor(i / 2) + 1,
        white: record.moves[i],
        black: record.moves[i + 1],
      });
    }
    return pairs;
  }, [record]);

  const wrapperClass = embedded
    ? 'w-full max-w-[580px] mx-auto flex flex-col bg-[var(--page)] rounded-2xl overflow-hidden border border-[var(--border)] shadow-sm'
    : 'fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none';

  return (
    <div className={wrapperClass}>
      {/* =====================================================================
          AUTHENTIC LICHESS DARK ENGINE HEADER BAR (ABOVE THE BOARD!)
      ===================================================================== */}
      <header className="bg-[#262421] text-[#EDECE9] border-b border-white/10 shrink-0">
        <div className="max-w-[580px] mx-auto px-2.5 py-1.5 space-y-1">
          {/* Row 1: Back + Title/Eval + Green Lichess Switch + Threat + Settings */}
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              {!embedded && onClose && (
                <button
                  type="button"
                  onClick={() => {
                    stockfish.stopCurrent();
                    onClose();
                  }}
                  className="p-1.5 -ml-1 rounded-lg hover:bg-white/10 transition shrink-0"
                  aria-label="Cerrar análisis"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}

              {/* Classic Lichess Green Engine Switch */}
              <button
                type="button"
                role="switch"
                aria-checked={engineEnabled}
                onClick={() => setEngineEnabled((v) => !v)}
                className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${
                  engineEnabled ? 'bg-[#629924]' : 'bg-[#4B4844]'
                }`}
                title="Activar/desactivar Stockfish 19 local"
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    engineEnabled ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>

              {/* Big Lichess Eval Badge */}
              <span
                className={`px-2 py-0.5 rounded font-black text-xs num-t shrink-0 ${
                  isWhiteWinning
                    ? 'bg-[#F0ECE6] text-[#1A1917]'
                    : 'bg-[#121110] text-[#F0ECE6] border border-white/15'
                }`}
              >
                {formatEval(displayScoreCp, displayMate)}
              </span>

              <div className="min-w-0">
                <div className="text-[11px] font-black leading-tight truncate">
                  {title ??
                    (record
                      ? `${record.whiteName} vs ${record.blackName}`
                      : 'Stockfish 19 · NNUE')}
                </div>
                <div className="text-[9.5px] text-white/65 leading-tight truncate num-t">
                  {engineEnabled
                    ? `SF 19 · prof. ${liveAnalysis?.depth ?? 0}/${engineDepth}${engineBusy ? '…' : ''}`
                    : subtitle ?? 'Motor pausado'}
                </div>
              </div>
            </div>

            {/* Right Quick Tools: Save line, Threat (⚡), Mistakes drill, Engine Settings (⚙) */}
            <div className="flex items-center gap-1 shrink-0">
              {onSaveCustomLine && settings && sequenceToSave.length >= 2 && (
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(true)}
                  className="px-2 py-1 rounded-lg bg-[#FF6600] text-white text-[10px] font-black inline-flex items-center gap-1"
                  title="Guardar esta secuencia desde jugada 0 como línea propia"
                >
                  <BookmarkPlus className="w-3 h-3" />
                  <span className="hidden sm:inline">Guardar</span>
                </button>
              )}

              {record && userMistakes.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (mode === 'mistakes') setMode('analysis');
                    else {
                      setMode('mistakes');
                      openMistakeAt(0);
                    }
                  }}
                  className={`px-2 py-1 rounded-lg text-[10px] font-black inline-flex items-center gap-1 transition ${
                    mode === 'mistakes'
                      ? 'bg-[#FF6600] text-white'
                      : 'bg-white/10 text-white/85 hover:bg-white/15'
                  }`}
                  title="Aprender de tus errores"
                >
                  <Target className="w-3 h-3" />
                  <span>{userMistakes.length}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowThreat((v) => !v)}
                className={`p-1.5 rounded-lg transition ${
                  showThreat
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-white/10 text-white/75 hover:bg-white/15'
                }`}
                title="Mostrar amenaza del rival (como en Lichess)"
              >
                <Zap className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setEngineSettingsOpen((v) => !v)}
                className={`p-1.5 rounded-lg transition ${
                  engineSettingsOpen
                    ? 'bg-[#3893E8] text-white'
                    : 'bg-white/10 text-white/75 hover:bg-white/15'
                }`}
                title="Ajustes del motor (MultiPV, profundidad, flechas)"
              >
                <Settings2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Collapsible Lichess Engine Settings Bar */}
          {engineSettingsOpen && (
            <div className="rounded-xl bg-[#1A1816] border border-white/10 p-2.5 space-y-2 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/75 font-bold">Líneas simultáneas (MultiPV)</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setMultiPvCount(n)}
                      className={`w-7 py-0.5 rounded font-black num-t ${
                        multiPvCount === n
                          ? 'bg-[#629924] text-white'
                          : 'bg-white/10 text-white/75'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/75 font-bold">Profundidad Stockfish</span>
                <div className="flex items-center gap-1">
                  {[14, 16, 18, 20].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setEngineDepth(d)}
                      className={`px-2 py-0.5 rounded font-black num-t ${
                        engineDepth === d
                          ? 'bg-[#629924] text-white'
                          : 'bg-white/10 text-white/75'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/75 font-bold">Flechas de mejor jugada</span>
                <button
                  type="button"
                  onClick={() => setShowEngineArrows((v) => !v)}
                  className={`px-2.5 py-0.5 rounded font-black ${
                    showEngineArrows ? 'bg-[#3893E8] text-white' : 'bg-white/10 text-white/60'
                  }`}
                >
                  {showEngineArrows ? 'Visibles' : 'Ocultas'}
                </button>
              </div>
            </div>
          )}

          {/* Row 2: Live Clickable MultiPV Lines RIGHT ABOVE THE BOARD (Exact Lichess!) */}
          {mode === 'analysis' && engineEnabled && (
            <div className="divide-y divide-white/8 bg-[#1E1C1A] rounded-lg px-2 py-0.5">
              {liveAnalysis && liveAnalysis.fen === activeFen && liveAnalysis.lines.length > 0 ? (
                liveAnalysis.lines.slice(0, multiPvCount).map((line) => {
                  const sans = uciPvToSpanishSan(activeFen, line.pv, 8);
                  const ev = formatEval(line.scoreCp, line.mate);
                  const pvWhite = line.mate !== null ? line.mate > 0 : line.scoreCp >= 0;
                  return (
                    <div
                      key={line.multipv}
                      className="flex items-center gap-1.5 py-0.5 overflow-x-auto no-scrollbar text-[11px]"
                    >
                      <span
                        className={`px-1.5 py-0.2 rounded font-black num-t text-[10px] shrink-0 ${
                          pvWhite
                            ? 'bg-[#F0ECE6] text-[#1A1917]'
                            : 'bg-[#302E2B] text-[#F0ECE6]'
                        }`}
                      >
                        {ev}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {sans.map((san, mvIdx) => (
                          <button
                            key={mvIdx}
                            type="button"
                            onClick={() => playUciSequence(line.pv.slice(0, mvIdx + 1))}
                            className="px-1 rounded hover:bg-white/15 text-[#DAD7D0] hover:text-white font-semibold transition"
                            title="Pulsa para jugar esta secuencia en el tablero"
                          >
                            {san}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-1 text-[10.5px] text-white/55">
                  Calculando mejores líneas con Stockfish 19…
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* =====================================================================
          MAIN BODY: BOARD + EVALBAR + LICHESS TABS (JUGADAS | LIBRO | INFORME)
      ===================================================================== */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[580px] w-full mx-auto px-2 pt-1.5 pb-1 gap-1.5 overflow-hidden">
        {copiedNotice && (
          <div className="shrink-0 rounded-lg bg-[#629924] text-white text-center text-[11px] font-black py-1">
            ✓ {copiedNotice} copiado al portapapeles
          </div>
        )}

        {/* Board WITH Always-Visible Vertical EvalBar */}
        <div className="shrink-0 flex items-stretch justify-center gap-1.5">
          <EvalBar scoreCp={displayScoreCp} mate={displayMate} orientation={orientation} />
          <div className="flex-1 min-w-0 max-w-[min(calc(100%-34px),44dvh)]">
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

        {/* Lower Panel: Either "Aprender de tus errores" OR Lichess 3-Tab Panel */}
        {mode === 'mistakes' ? (
          <div className="flex-1 min-h-0 flex flex-col justify-between gap-1.5 overflow-y-auto">
            {userMistakes.length === 0 ? (
              <div className="lotus-card rounded-2xl p-4 text-center space-y-1.5 my-auto">
                <Sparkles className="w-6 h-6 mx-auto text-[#38BA3C]" />
                <div className="text-sm font-black">¡Partida impecable!</div>
                <p className="text-xs text-[var(--ink-50)]">
                  No se detectaron imprecisiones ni errores relevantes.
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
                    <span className="text-[11px] font-black text-[#FF6600] inline-flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Aprender de tus errores · {mistakeIdx + 1}/{userMistakes.length} (Jugada{' '}
                      {formatMoveNumber(activeMistake.ply - 1)})
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        LICHESS_CLASS_META[activeMistake.classification].badgeCls
                      }`}
                    >
                      {toSpanishSan(activeMistake.san)}{' '}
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
                      La flecha roja señala tu jugada de la partida. <strong>Mueve en el tablero</strong>{' '}
                      para encontrar la mejor continuación ({mistakeSolvedCount}/{userMistakes.length}{' '}
                      resueltos).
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
                        Ver en análisis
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
                        className="flex-1 h-10 rounded-xl lotus-btn-orange text-xs font-black"
                      >
                        {mistakeIdx + 1 < userMistakes.length
                          ? 'Siguiente error →'
                          : 'Finalizar repaso'}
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
                            `La mejor jugada era ${toSpanishSan(activeMistake.bestMoveSan)} en lugar de ${toSpanishSan(activeMistake.san)}.`,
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
          <div className="flex-1 min-h-0 flex flex-col gap-1 overflow-hidden">
            {/* Compact Lichess Sub-Tabs: Jugadas | Libro de aperturas | Informe */}
            <div className="shrink-0 grid grid-cols-3 gap-1 p-0.5 rounded-xl bg-[var(--inset)] text-[11px] font-black">
              <button
                type="button"
                onClick={() => setBottomTab('moves')}
                className={`py-1 rounded-lg inline-flex items-center justify-center gap-1 transition ${
                  bottomTab === 'moves'
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-2xs'
                    : 'text-[var(--ink-50)]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                Jugadas
              </button>
              <button
                type="button"
                onClick={() => setBottomTab('book')}
                className={`py-1 rounded-lg inline-flex items-center justify-center gap-1 transition ${
                  bottomTab === 'book'
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-2xs'
                    : 'text-[var(--ink-50)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Explorador
              </button>
              <button
                type="button"
                onClick={() => setBottomTab('report')}
                className={`py-1 rounded-lg inline-flex items-center justify-center gap-1 transition ${
                  bottomTab === 'report'
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-2xs'
                    : 'text-[var(--ink-50)]'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                {record ? 'Informe' : 'FEN'}
              </button>
            </div>

            {/* TAB 1: LICHESS MOVE NOTATION LIST + INDENTED SUB-VARIATION TREE */}
            {bottomTab === 'moves' && (
              <div
                ref={movesContainerRef}
                className="flex-1 min-h-0 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2 overflow-y-auto overscroll-contain space-y-1.5"
              >
                {/* Current mainline move coach note (if sitting on a game move) */}
                {!isExploringVariation && currentMainMove && (
                  <div className="rounded-lg bg-[var(--inset)] px-2.5 py-1.5 flex items-center justify-between gap-2 text-[11px]">
                    <div className="min-w-0">
                      <span
                        className={`inline-block px-1.5 py-0.2 rounded font-black text-[10px] mr-1.5 ${
                          LICHESS_CLASS_META[currentMainMove.classification].badgeCls
                        }`}
                      >
                        {LICHESS_CLASS_META[currentMainMove.classification].symbol}{' '}
                        {LICHESS_CLASS_META[currentMainMove.classification].label}
                      </span>
                      <span className="text-[var(--ink-70)]">{currentMainMove.coachNote}</span>
                    </div>
                  </div>
                )}

                {/* Indented Interactive Sub-Variation Pill (exact Lichess variation box!) */}
                {variationBranch && variationBranch.nodes.length > 0 && (
                  <div className="rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/30 px-2.5 py-1.5 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span className="font-black text-[#1D4ED8] dark:text-[#60A5FA] inline-flex items-center gap-1">
                        <GitBranch className="w-3 h-3" />
                        {record ? 'Variante de análisis' : 'Jugadas exploradas'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setVariationBranch(null)}
                        className="font-black text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                      >
                        {record ? 'Volver a la partida' : 'Limpiar'}
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 text-xs num-t">
                      {variationBranch.nodes.map((n, idx) => {
                        const active = variationBranch.cursor === idx + 1;
                        return (
                          <button
                            key={idx}
                            type="button"
                            data-var-idx={idx}
                            onClick={() =>
                              setVariationBranch({ ...variationBranch, cursor: idx + 1 })
                            }
                            className={`px-1.5 py-0.5 rounded font-bold transition ${
                              active
                                ? 'bg-[#2563EB] text-white'
                                : 'text-[var(--ink-70)] hover:bg-[var(--inset)]'
                            }`}
                          >
                            {n.plyNumber % 2 === 0 ? `${Math.floor(n.plyNumber / 2) + 1}. ` : ''}
                            {toSpanishSan(n.san)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Lichess-style Two-Column Move List */}
                {record && movePairs.length > 0 ? (
                  <div className="divide-y divide-[var(--border)]/60 text-xs num-t">
                    {movePairs.map((pair) => (
                      <div key={pair.moveNum} className="grid grid-cols-[32px_1fr_1fr] items-center">
                        <span className="text-[10.5px] font-bold text-[var(--ink-50)] pl-1">
                          {pair.moveNum}.
                        </span>
                        {[pair.white, pair.black].map((m, sideIdx) => {
                          if (!m) return <div key={sideIdx} />;
                          const isActive = !isExploringVariation && mainPly === m.ply;
                          const meta = LICHESS_CLASS_META[m.classification];
                          const showSym =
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
                              className={`text-left px-2 py-1 rounded font-bold transition flex items-center justify-between ${
                                isActive
                                  ? 'bg-[#3893E8] text-white'
                                  : 'text-[var(--ink)] hover:bg-[var(--inset)]'
                              }`}
                            >
                              <span>
                                {toSpanishSan(m.san)}
                                {showSym && (
                                  <span
                                    className={`ml-1 font-black ${
                                      isActive ? 'text-amber-200' : meta.textCls
                                    }`}
                                  >
                                    {meta.symbol}
                                  </span>
                                )}
                              </span>
                              <span
                                className={`text-[9.5px] font-semibold ${
                                  isActive ? 'text-white/80' : 'text-[var(--ink-50)]'
                                }`}
                              >
                                {formatEval(m.evalAfterCp, m.mateAfter)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                ) : (
                  !variationBranch && (
                    <div className="py-4 text-center text-xs text-[var(--ink-50)] space-y-1">
                      <p className="font-bold text-[var(--ink-70)]">
                        Mueve cualquier pieza o toca una jugada de las líneas de Stockfish 19 arriba.
                      </p>
                      <p className="text-[11px]">
                        Usa ⚡ para ver qué amenaza el rival y la pestaña Explorador para consultar el libro de Maestros.
                      </p>
                    </div>
                  )
                )}
              </div>
            )}

            {/* TAB 2: LICHESS OPENING EXPLORER (MASTERS / LICHESS / LOCAL BOOK) */}
            {bottomTab === 'book' && (
              <div className="flex-1 min-h-0 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2 overflow-y-auto overscroll-contain space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[11px] font-black truncate">
                    {explorerData?.openingName
                      ? `${explorerData.openingEco ? `${explorerData.openingEco} · ` : ''}${explorerData.openingName}`
                      : explorerData?.source === 'local'
                        ? 'Libro local (180 líneas)'
                        : 'Explorador de Aperturas Lichess'}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {(['masters', 'lichess'] as const).map((db) => (
                      <button
                        key={db}
                        type="button"
                        onClick={() => setExplorerDb(db)}
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
                          explorerDb === db
                            ? 'bg-[#629924] text-white'
                            : 'bg-[var(--inset)] text-[var(--ink-50)]'
                        }`}
                      >
                        {db === 'masters' ? 'Maestros' : 'Lichess'}
                      </button>
                    ))}
                  </div>
                </div>

                {explorerLoading ? (
                  <div className="py-4 text-center text-xs text-[var(--ink-50)]">
                    Consultando base de aperturas…
                  </div>
                ) : explorerData && explorerData.moves.length > 0 ? (
                  <div className="divide-y divide-[var(--border)]/60">
                    {explorerData.moves.map((m) => {
                      const tot = Math.max(1, m.total);
                      const wPct = Math.round((m.white / tot) * 100);
                      const dPct = Math.round((m.draws / tot) * 100);
                      const bPct = Math.max(0, 100 - wPct - dPct);
                      return (
                        <button
                          key={m.uci}
                          type="button"
                          onClick={() => playUciSequence([m.uci])}
                          className="w-full py-1.5 px-1.5 hover:bg-[var(--inset)] rounded-lg grid grid-cols-[54px_56px_1fr] items-center gap-2 text-xs transition"
                        >
                          <span className="font-black text-left num-t">
                            {toSpanishSan(m.san)}
                          </span>
                          <span className="text-[10px] font-semibold text-[var(--ink-50)] text-right num-t">
                            {m.total >= 1000
                              ? `${(m.total / 1000).toFixed(1)}k`
                              : m.total}
                          </span>
                          <div className="h-4 rounded overflow-hidden flex text-[9px] font-black num-t border border-[var(--border)]">
                            <div
                              style={{ width: `${wPct}%` }}
                              className="bg-[#F2EFEA] text-[#1A1917] flex items-center justify-center overflow-hidden"
                            >
                              {wPct >= 18 ? `${wPct}%` : ''}
                            </div>
                            <div
                              style={{ width: `${dPct}%` }}
                              className="bg-[#8E8C88] text-white flex items-center justify-center overflow-hidden"
                            >
                              {dPct >= 18 ? `${dPct}%` : ''}
                            </div>
                            <div
                              style={{ width: `${bPct}%` }}
                              className="bg-[#2D2B29] text-white flex items-center justify-center overflow-hidden"
                            >
                              {bPct >= 18 ? `${bPct}%` : ''}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-4 text-center text-xs text-[var(--ink-50)]">
                    Sin partidas registradas en esta posición (fuera de teoría).
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: COMPUTER SUMMARY + EVAL GRAPH (OR FEN LOADER ON FREE BOARD) */}
            {bottomTab === 'report' && (
              <div className="flex-1 min-h-0 rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5 overflow-y-auto overscroll-contain space-y-2">
                {record ? (
                  <>
                    <InteractiveEvalGraph
                      record={record}
                      activePly={mainPly}
                      onSelectPly={(p) => {
                        goToMainPly(p);
                        setBottomTab('moves');
                      }}
                    />

                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          {
                            label: `♔ ${record.whiteName}`,
                            acc: record.whiteAccuracy,
                            c: record.whiteCounts,
                          },
                          {
                            label: `♚ ${record.blackName}`,
                            acc: record.blackAccuracy,
                            c: record.blackCounts,
                          },
                        ] as const
                      ).map((side) => (
                        <div
                          key={side.label}
                          className="rounded-xl bg-[var(--inset)] p-2 space-y-1 text-[11px]"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-black truncate">{side.label}</span>
                            <span className="font-black text-[#FF6600] num-t">{side.acc}%</span>
                          </div>
                          <div className="grid grid-cols-3 text-center text-[10px] font-black num-t">
                            <span className="text-[#0E7490]">{side.c.inaccuracy ?? 0} ?!</span>
                            <span className="text-[#C2410C]">{side.c.mistake ?? 0} ?</span>
                            <span className="text-[#DC2626]">{side.c.blunder ?? 0} ??</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {userMistakes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('mistakes');
                          openMistakeAt(0);
                        }}
                        className="w-full py-2.5 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center justify-center gap-1.5"
                      >
                        <Target className="w-4 h-4" />
                        Aprender de tus errores ({userMistakes.length})
                      </button>
                    )}
                  </>
                ) : (
                  <div className="space-y-2">
                    <div className="text-xs font-black">Cargar posición FEN</div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={fenDraft}
                        onChange={(e) => setFenDraft(e.target.value)}
                        placeholder="Pega un FEN válido..."
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-[var(--inset)] border border-[var(--border)] text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleLoadCustomFen}
                        className="px-3 py-1.5 rounded-lg bg-[#629924] text-white text-xs font-black"
                      >
                        Cargar
                      </button>
                    </div>
                    {fenError && <p className="text-[11px] font-bold text-[#DC2626]">{fenError}</p>}
                    <div className="flex items-center justify-between gap-2 text-[10.5px] bg-[var(--inset)] rounded-lg px-2.5 py-1.5">
                      <span className="truncate font-mono text-[var(--ink-70)]">{activeFen}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(activeFen, 'FEN')}
                        className="text-[#3893E8] font-black inline-flex items-center gap-1 shrink-0"
                      >
                        <Copy className="w-3 h-3" />
                        Copiar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* =====================================================================
          LICHESS BOTTOM NAVIGATION & TOOLS STRIP
      ===================================================================== */}
      <footer className="relative border-t border-[var(--border)] bg-[var(--surface)] shrink-0 pb-safe">
        {menuOpen && (
          <div className="absolute bottom-13 left-2 right-2 max-w-[320px] rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] shadow-xl p-2 space-y-1 z-30 text-xs">
            <div className="flex items-center justify-between px-2 py-1 border-b border-[var(--border)]">
              <span className="font-black">Herramientas de análisis</span>
              <button type="button" onClick={() => setMenuOpen(false)}>
                <X className="w-4 h-4 text-[var(--ink-50)]" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => handleCopyText(activeFen, 'FEN')}
              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[var(--inset)] font-bold flex items-center gap-2"
            >
              <Copy className="w-3.5 h-3.5" />
              Copiar FEN actual
            </button>
            {record?.pgn && (
              <button
                type="button"
                onClick={() => handleCopyText(record.pgn, 'PGN')}
                className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[var(--inset)] font-bold flex items-center gap-2"
              >
                <Check className="w-3.5 h-3.5" />
                Copiar PGN de la partida
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setOrientation((o) => (o === 'w' ? 'b' : 'w'));
                setMenuOpen(false);
              }}
              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[var(--inset)] font-bold flex items-center gap-2"
            >
              <FlipVertical2 className="w-3.5 h-3.5" />
              Girar tablero
            </button>
            <button
              type="button"
              onClick={() => {
                setRootFen(new Chess().fen());
                setVariationBranch(null);
                setMainPly(0);
                setMenuOpen(false);
              }}
              className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[var(--inset)] font-bold flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Posición inicial
            </button>
          </div>
        )}

        <div className="max-w-[580px] mx-auto grid grid-cols-6 h-12 items-center">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center justify-center text-[var(--ink-70)] hover:text-[var(--ink)]"
            title="Menú de herramientas"
          >
            <Menu className="w-5 h-5" />
          </button>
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
          <button
            type="button"
            onClick={stepNext}
            disabled={!canNext}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={stepEnd}
            disabled={!canNext}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Final"
          >
            <ChevronsRight className="w-5 h-5" />
          </button>
        </div>
      </footer>

      {saveModalOpen && onSaveCustomLine && settings && sequenceToSave.length >= 2 && (
        <SaveCustomLineModal
          moves={sequenceToSave}
          defaultColor={record?.userColor ?? orientation}
          origin="imported_game"
          initialCutPlies={Math.min(30, sequenceToSave.length)}
          settings={settings}
          onSaved={onSaveCustomLine}
          onClose={() => setSaveModalOpen(false)}
        />
      )}
    </div>
  );
}
