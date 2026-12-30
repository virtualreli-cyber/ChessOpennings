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

const ZONE_FILL: Record<ZoneSquare['tone'], { bg: string; ring: string }> = {
  green: { bg: 'rgba(56, 186, 60, 0.24)', ring: 'rgba(47, 141, 27, 0.55)' },
  red: { bg: 'rgba(229, 57, 53, 0.24)', ring: 'rgba(198, 40, 59, 0.6)' },
  blue: { bg: 'rgba(37, 99, 235, 0.22)', ring: 'rgba(37, 99, 235, 0.5)' },
  yellow: { bg: 'rgba(255, 160, 0, 0.26)', ring: 'rgba(217, 119, 6, 0.65)' },
  purple: { bg: 'rgba(147, 51, 234, 0.22)', ring: 'rgba(126, 34, 206, 0.55)' },
};

function squareBoxPercent(square: string, orientation: PieceColor): { left: number; top: number } | null {
  if (!/^[a-h][1-8]$/.test(square)) return null;
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  const col = orientation === 'w' ? file : 7 - file;
  const row = orientation === 'w' ? 7 - rank : rank;
  return { left: col * 12.5, top: row * 12.5 };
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
}: ChessBoardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<Api | null>(null);
  const onMoveRef = useRef(onMove);
  const fenRef = useRef(fen);
  const [pendingPromo, setPendingPromo] = useState<PendingPromotion | null>(null);

  onMoveRef.current = onMove;
  fenRef.current = fen;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const api = Chessground(el, {
      fen,
      orientation: orientation === 'w' ? 'white' : 'black',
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

    let rafId = 0;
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

    if (hintSquare) {
      shapes.push({ orig: hintSquare as Key, brush: 'yellow' });
    }
    if (highlightRingSquare) {
      shapes.push({ orig: highlightRingSquare as Key, brush: 'red' });
    }
    for (const hs of highlightSquares) {
      shapes.push({ orig: hs.square as Key, brush: hs.brush });
    }

    const config: Config = {
      fen,
      orientation: orientation === 'w' ? 'white' : 'black',
      turnColor,
      check: chess.inCheck(),
      lastMove: lastMove ? [lastMove[0] as Key, lastMove[1] as Key] : undefined,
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
    boardResetKey,
  ]);

  const handlePromoPick = (promo: 'q' | 'r' | 'b' | 'n') => {
    if (!pendingPromo) return;
    const { from, to } = pendingPromo;
    setPendingPromo(null);
    onMove(from, to, promo);
  };

  const handlePromoCancel = () => {
    setPendingPromo(null);
    apiRef.current?.set({ fen });
  };

  const badgePos = squareBadge ? squareToPercent(squareBadge.square, orientation) : null;

  return (
    <div className={`relative w-full ${maxWidthClass} mx-auto aspect-square select-none touch-none overflow-hidden shadow-md rounded-xl`}>
      <div ref={containerRef} className="w-full h-full cg-wrap lotus-board" />

      {zoneSquares.length > 0 && (
        <div className="pointer-events-none absolute inset-0 z-[5]">
          {zoneSquares.map((z, idx) => {
            const box = squareBoxPercent(z.square, orientation);
            if (!box) return null;
            const style = ZONE_FILL[z.tone] ?? ZONE_FILL.blue;
            return (
              <div
                key={`${z.square}-${z.tone}-${idx}`}
                className="absolute"
                style={{
                  left: `${box.left}%`,
                  top: `${box.top}%`,
                  width: '12.5%',
                  height: '12.5%',
                  backgroundColor: style.bg,
                  boxShadow: `inset 0 0 0 2px ${style.ring}`,
                }}
              />
            );
          })}
        </div>
      )}

      {squareBadge && badgePos && (
        <div
          className={`pointer-events-none absolute z-20 w-6 h-6 -translate-x-1/2 -translate-y-1/4 rounded-full flex items-center justify-center shadow-md border-2 border-white font-black text-[10px] leading-none ${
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
