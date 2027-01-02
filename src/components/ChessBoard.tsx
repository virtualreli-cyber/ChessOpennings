import { useEffect, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Config } from 'chessground/config';
import type { Key } from 'chessground/types';
import type { DrawShape } from 'chessground/draw';
import { BookOpen, Check, X } from 'lucide-react';
import { sanitizeBoardArrows } from '../engine/boardArrows';
import type { CoachArrow, PieceColor, ZoneSquare } from '../types/chess';

export type BoardVisibilityMode = 'full' | 'faded' | 'disks' | 'empty' | 'blind';

export type BoardSquareBadgeKind =
  | 'book'
  | 'good'
  | 'wrong'
  | 'brilliant'
  | 'best'
  | 'interesting'
  | 'inaccuracy'
  | 'mistake'
  | 'blunder';

interface ChessBoardProps {
  fen: string;
  orientation: PieceColor;
  interactive: boolean;
  lastMove?: [string, string];
  arrows?: CoachArrow[];
  hintSquare?: string | null;
  highlightRingSquare?: string | null;
  highlightSquares?: Array<{ square: string; brush: 'green' | 'red' | 'blue' | 'yellow' }>;
  /** Soft translucent square fills for expansion zones, open files, and structural bases */
  zoneSquares?: ZoneSquare[];
  boardResetKey?: number;
  squareBadge?: { square: string; kind: BoardSquareBadgeKind } | null;
  onMove: (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => void;
  maxWidthClass?: string;
  visibilityMode?: BoardVisibilityMode;
}

interface PendingPromotion {
  from: string;
  to: string;
  color: PieceColor;
}

function computeLegalDests(fen: string): Map<Key, Key[]> {
  const chess = new Chess(fen);
  const dests = new Map<Key, Key[]>();
  const moves = chess.moves({ verbose: true });

  for (const m of moves) {
    const from = m.from as Key;
    const to = m.to as Key;
    const list = dests.get(from) ?? [];
    if (!list.includes(to)) {
      list.push(to);
      dests.set(from, list);
    }
  }
  return dests;
}

const PROMO_PIECES: Array<{ code: 'q' | 'r' | 'b' | 'n'; label: string; symbolW: string; symbolB: string }> = [
  { code: 'q', label: 'Dama', symbolW: '♕', symbolB: '♛' },
  { code: 'r', label: 'Torre', symbolW: '♖', symbolB: '♜' },
  { code: 'b', label: 'Alfil', symbolW: '♗', symbolB: '♝' },
  { code: 'n', label: 'Caballo', symbolW: '♘', symbolB: '♞' },
];

function squareToPercent(square: string, orientation: PieceColor): { left: number; top: number } {
  const file = square.charCodeAt(0) - 'a'.charCodeAt(0); // 0..7
  const rank = Number(square[1]) - 1; // 0..7
  const col = orientation === 'w' ? file : 7 - file;
  const row = orientation === 'w' ? 7 - rank : rank;
  return {
    left: (col + 1) * 12.5,
    top: row * 12.5,
  };
}

const SQ_RE = /^[a-h][1-8]$/;

const ZONE_PRIORITY: Record<ZoneSquare['tone'], number> = {
  red: 5,
  green: 4,
  yellow: 3,
  blue: 2,
  purple: 1,
};

function buildCustomHighlightMap(zoneSquares: ZoneSquare[]): Map<Key, string> {
  const best = new Map<Key, ZoneSquare['tone']>();
  for (const z of zoneSquares) {
    if (!SQ_RE.test(z.square)) continue;
    const key = z.square as Key;
    const existing = best.get(key);
    if (!existing || (ZONE_PRIORITY[z.tone] ?? 0) > (ZONE_PRIORITY[existing] ?? 0)) {
      best.set(key, z.tone);
    }
  }
  const custom = new Map<Key, string>();
  for (const [k, tone] of best.entries()) {
    custom.set(k, `cg-zone-${tone}`);
  }
  return custom;
}

export function ChessBoard({
  fen,
  orientation,
  interactive,
  lastMove,
  arrows = [],
  hintSquare = null,
  highlightRingSquare = null,
  highlightSquares = [],
  zoneSquares = [],
  boardResetKey = 0,
  squareBadge = null,
  onMove,
  maxWidthClass = 'max-w-[500px]',
  visibilityMode = 'full',
}: ChessBoardProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<Api | null>(null);
  const onMoveRef = useRef(onMove);
  const fenRef = useRef(fen);
  const [pendingPromo, setPendingPromo] = useState<PendingPromotion | null>(null);
  const [cancelBump, setCancelBump] = useState<number>(0);

  onMoveRef.current = onMove;
  fenRef.current = fen;

  // Clear any open promotion dialog if the board position/interactivity changes externally
  useEffect(() => {
    setPendingPromo(null);
  }, [fen, interactive, boardResetKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const api = Chessground(el, {
      fen,
      orientation: orientation === 'w' ? 'white' : 'black',
      addDimensionsCssVarsTo: wrapperRef.current ?? undefined,
      coordinates: true,
      animation: { enabled: true, duration: 170 },
      highlight: { lastMove: true, check: true },
      draggable: {
        enabled: true,
        distance: 2,
        autoDistance: false,
        showGhost: true,
        deleteOnDropOff: false,
      },
      selectable: { enabled: true },
      drawable: {
        enabled: true,
        visible: true,
        brushes: {
          green: { key: 'g', color: '#3b9a3e', opacity: 0.92, lineWidth: 10 },
          red: { key: 'r', color: '#d63333', opacity: 0.92, lineWidth: 10 },
          blue: { key: 'b', color: '#2563eb', opacity: 0.9, lineWidth: 10 },
          yellow: { key: 'y', color: '#ff8500', opacity: 0.92, lineWidth: 9 },
        },
      },
      movable: {
        free: false,
        showDests: true,
        events: {
          after: (orig: Key, dest: Key) => {
            const chess = new Chess(fenRef.current);
            const piece = chess.get(orig as Square);
            const isPromotion =
              piece?.type === 'p' &&
              ((piece.color === 'w' && dest[1] === '8') || (piece.color === 'b' && dest[1] === '1'));

            if (isPromotion && piece) {
              setPendingPromo({ from: orig, to: dest, color: piece.color });
              return;
            }
            onMoveRef.current(orig, dest);
          },
        },
      },
    });

    apiRef.current = api;

    let rafId = requestAnimationFrame(() => api.redrawAll());
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => api.redrawAll());
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      api.destroy();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    const api = apiRef.current;
    if (!api) return;

    const chess = new Chess(fen);
    const turnColor = chess.turn() === 'w' ? 'white' : 'black';
    const validArrows = sanitizeBoardArrows(fen, arrows);
    const shapes: DrawShape[] = validArrows.map((a) => ({
      orig: a.from as Key,
      dest: a.to as Key,
      brush: a.brush,
    }));

    if (hintSquare && SQ_RE.test(hintSquare)) {
      shapes.push({ orig: hintSquare as Key, brush: 'yellow' });
    }
    if (highlightRingSquare && SQ_RE.test(highlightRingSquare)) {
      shapes.push({ orig: highlightRingSquare as Key, brush: 'red' });
    }
    const seenCircles = new Set<string>();
    for (const hs of highlightSquares) {
      if (!SQ_RE.test(hs.square)) continue;
      const circleKey = `${hs.square}:${hs.brush}`;
      if (seenCircles.has(circleKey)) continue;
      seenCircles.add(circleKey);
      shapes.push({ orig: hs.square as Key, brush: hs.brush });
    }

    const customHighlights = buildCustomHighlightMap(zoneSquares);

    const config: Config = {
      fen,
      orientation: orientation === 'w' ? 'white' : 'black',
      turnColor,
      check: chess.inCheck(),
      lastMove: lastMove ? [lastMove[0] as Key, lastMove[1] as Key] : undefined,
      highlight: {
        lastMove: true,
        check: true,
        custom: customHighlights,
      },
      movable: {
        free: false,
        color: interactive ? turnColor : undefined,
        dests: interactive ? computeLegalDests(fen) : new Map(),
        showDests: true,
      },
      drawable: {
        autoShapes: shapes,
      },
    };

    api.set(config);
  }, [
    fen,
    orientation,
    interactive,
    lastMove,
    arrows,
    hintSquare,
    highlightRingSquare,
    highlightSquares,
    zoneSquares,
    boardResetKey,
    cancelBump,
  ]);

  const handlePromoPick = (promo: 'q' | 'r' | 'b' | 'n') => {
    if (!pendingPromo) return;
    const { from, to } = pendingPromo;
    setPendingPromo(null);
    onMove(from, to, promo);
  };

  const handlePromoCancel = () => {
    setPendingPromo(null);
    // Increment cancelBump so the full sync useEffect restores the pawn to the 7th/2nd rank
    // and restores turnColor, movable.dests, lastMove, and check state in Chessground.
    setCancelBump((b) => b + 1);
  };

  const badgePos = squareBadge ? squareToPercent(squareBadge.square, orientation) : null;

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full ${maxWidthClass} mx-auto aspect-square select-none touch-none overflow-hidden shadow-md rounded-xl`}
    >
      <div
        ref={containerRef}
        className={`w-full h-full cg-wrap lotus-board ${
          visibilityMode !== 'full' ? `vis-mode-${visibilityMode}` : ''
        }`}
      />

      {visibilityMode === 'blind' && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span className="px-3 py-1 rounded-full bg-[var(--surface)]/90 border border-[var(--border)] text-[11px] font-black text-[var(--ink-70)] shadow-sm">
            Modo ciego
          </span>
        </div>
      )}

      {squareBadge && badgePos && (
        <div
          className="pointer-events-none absolute top-0 left-0 z-20"
          style={{ width: 'var(---cg-width, 100%)', height: 'var(---cg-height, 100%)' }}
        >
          <div
            className={`absolute w-6 h-6 -translate-x-1/2 -translate-y-1/4 rounded-full flex items-center justify-center shadow-md border-2 border-white font-black text-[10px] leading-none ${
              squareBadge.kind === 'book'
                ? 'bg-[#B7791F] text-white'
                : squareBadge.kind === 'brilliant'
                  ? 'bg-[#1BADA6] text-white'
                  : squareBadge.kind === 'best' || squareBadge.kind === 'good'
                    ? 'bg-[#38BA3C] text-white'
                    : squareBadge.kind === 'interesting'
                      ? 'bg-[#2563EB] text-white'
                      : squareBadge.kind === 'inaccuracy'
                        ? 'bg-[#22B8CF] text-white'
                        : squareBadge.kind === 'mistake'
                          ? 'bg-[#E67E22] text-white'
                          : 'bg-[#E53935] text-white'
            }`}
            style={{ left: `${Math.min(96, Math.max(4, badgePos.left))}%`, top: `${Math.max(4, badgePos.top + 3)}%` }}
          >
            {squareBadge.kind === 'book' ? (
              <BookOpen className="w-3 h-3" />
            ) : squareBadge.kind === 'good' ? (
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
            ) : squareBadge.kind === 'wrong' ? (
              <X className="w-3.5 h-3.5" strokeWidth={3} />
            ) : squareBadge.kind === 'brilliant' ? (
              '!!'
            ) : squareBadge.kind === 'best' ? (
              '★'
            ) : squareBadge.kind === 'interesting' ? (
              '!?'
            ) : squareBadge.kind === 'inaccuracy' ? (
              '?!'
            ) : squareBadge.kind === 'mistake' ? (
              '?'
            ) : (
              '??'
            )}
          </div>
        </div>
      )}

      {pendingPromo && (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          onClick={handlePromoCancel}
        >
          <div
            className="lotus-card rounded-2xl p-4 w-full max-w-[280px]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-center text-sm font-bold mb-3">Elige coronación</p>
            <div className="grid grid-cols-4 gap-2">
              {PROMO_PIECES.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => handlePromoPick(p.code)}
                  className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] border border-[var(--border)] transition active:scale-95"
                >
                  <span className="text-3xl leading-none">
                    {pendingPromo.color === 'w' ? p.symbolW : p.symbolB}
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--ink-70)]">{p.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
