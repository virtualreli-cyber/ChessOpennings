import { useMemo } from 'react';
import { Chess } from 'chess.js';
import type { PieceColor } from '../types/chess';

interface MiniBoardPreviewProps {
  fen: string;
  orientation?: PieceColor;
  lastMove?: [string, string];
}

const PIECE_UNICODE: Record<string, string> = {
  wp: '♙',
  wn: '♘',
  wb: '♗',
  wr: '♖',
  wq: '♕',
  wk: '♔',
  bp: '♟',
  bn: '♞',
  bb: '♝',
  br: '♜',
  bq: '♛',
  bk: '♚',
};

/**
 * Lightweight, crisp 8x8 SVG miniature chessboard matching Lotus Chess's
 * 2-column "Variantes" preview cards without instantiating extra Chessground canvases.
 */
export function MiniBoardPreview({
  fen,
  orientation = 'b',
  lastMove,
}: MiniBoardPreviewProps) {
  const squares = useMemo(() => {
    const chess = new Chess(fen);
    const board = chess.board(); // [rank 8..1][file a..h]
    const cells: Array<{
      x: number;
      y: number;
      isDark: boolean;
      isLast: boolean;
      glyph: string | null;
      isWhitePiece: boolean;
    }> = [];

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const piece = board[r][f];
        const fileChar = String.fromCharCode('a'.charCodeAt(0) + f);
        const rankNum = 8 - r;
        const sq = `${fileChar}${rankNum}`;
        const drawCol = orientation === 'w' ? f : 7 - f;
        const drawRow = orientation === 'w' ? r : 7 - r;
        const isDark = (r + f) % 2 === 1;
        const isLast = Boolean(lastMove && (lastMove[0] === sq || lastMove[1] === sq));

        cells.push({
          x: drawCol * 20,
          y: drawRow * 20,
          isDark,
          isLast,
          glyph: piece ? PIECE_UNICODE[`${piece.color}${piece.type}`] ?? null : null,
          isWhitePiece: piece?.color === 'w',
        });
      }
    }
    return cells;
  }, [fen, orientation, lastMove]);

  return (
    <svg
      viewBox="0 0 160 160"
      className="w-full aspect-square rounded-xl overflow-hidden border border-[var(--border)] shadow-2xs select-none"
      aria-hidden="true"
    >
      {squares.map((sq, idx) => (
        <g key={idx}>
          <rect
            x={sq.x}
            y={sq.y}
            width="20"
            height="20"
            fill={sq.isLast ? '#95B567' : sq.isDark ? '#AA8362' : '#ECD9B9'}
          />
          {sq.glyph && (
            <text
              x={sq.x + 10}
              y={sq.y + 15.2}
              textAnchor="middle"
              fontSize="15.5"
              fill={sq.isWhitePiece ? '#FFFFFF' : '#15191F'}
              stroke={sq.isWhitePiece ? '#1E2329' : '#FFFFFF'}
              strokeWidth={sq.isWhitePiece ? '0.65' : '0.2'}
              paintOrder="stroke"
            >
              {sq.glyph}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
