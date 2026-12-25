import { useMemo } from 'react';
import { Chess, type PieceSymbol } from 'chess.js';
import type { PieceColor } from '../types/chess';

interface MiniBoardPreviewProps {
  fen: string;
  orientation?: PieceColor;
  lastMove?: [string, string];
}

/**
 * Crisp solid Staunton SVG vector piece silhouettes (20x20 cell coordinate box).
 * White pieces render pure solid #FFFFFF with dark outline (#1A1D22) so they are
 * 100% solid and unmistakable on both light and dark squares across every OS.
 */
function PieceGlyph({ type, color }: { type: PieceSymbol; color: PieceColor }) {
  const fill = color === 'w' ? '#FFFFFF' : '#1B1F24';
  const stroke = color === 'w' ? '#1B1F24' : '#111418';
  const detail = color === 'w' ? '#1B1F24' : '#F3F4F6';
  const sw = color === 'w' ? 1.15 : 0.7;

  switch (type) {
    case 'p':
      return (
        <g fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <circle cx="10" cy="6.2" r="2.6" />
          <path d="M7.6 9.3 C8.2 10.6 7.4 12.8 6.0 14.5 L14.0 14.5 C12.6 12.8 11.8 10.6 12.4 9.3 Z" />
          <rect x="4.8" y="14.5" width="10.4" height="2.4" rx="1.0" />
        </g>
      );
    case 'r':
      return (
        <g fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <path d="M5.2 4.3 L7.4 4.3 L7.4 6.1 L9.0 6.1 L9.0 4.3 L11.0 4.3 L11.0 6.1 L12.6 6.1 L12.6 4.3 L14.8 4.3 L14.8 8.0 L13.4 9.1 L13.4 13.8 L15.2 15.0 L15.2 17.0 L4.8 17.0 L4.8 15.0 L6.6 13.8 L6.6 9.1 L5.2 8.0 Z" />
          <line x1="6.8" y1="9.1" x2="13.2" y2="9.1" stroke={detail} strokeWidth="0.7" />
        </g>
      );
    case 'n':
      return (
        <g fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <path d="M5.2 16.9 L15.0 16.9 L14.8 14.8 C14.5 11.5 13.8 7.6 11.5 5.4 L10.3 4.0 L9.4 5.5 C7.5 6.3 5.5 8.1 5.0 10.2 C4.8 11.1 5.7 11.7 6.8 11.3 L8.7 10.4 C8.4 12.0 6.8 13.6 5.2 15.0 Z" />
          <circle cx="8.3" cy="7.7" r="0.75" fill={detail} stroke="none" />
        </g>
      );
    case 'b':
      return (
        <g fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <circle cx="10" cy="3.8" r="1.35" />
          <path d="M10 5.4 C7.1 7.3 6.2 10.4 7.4 13.4 L12.6 13.4 C13.8 10.4 12.9 7.3 10 5.4 Z" />
          <path d="M5.0 16.8 C6.8 15.6 13.2 15.6 15.0 16.8 L14.4 14.3 L5.6 14.3 Z" />
          <path d="M10 8.0 L10 11.2 M8.5 9.6 L11.5 9.6" stroke={detail} strokeWidth="0.85" />
        </g>
      );
    case 'q':
      return (
        <g fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <circle cx="4.2" cy="6.2" r="1.2" />
          <circle cx="7.1" cy="4.6" r="1.2" />
          <circle cx="10.0" cy="3.8" r="1.25" />
          <circle cx="12.9" cy="4.6" r="1.2" />
          <circle cx="15.8" cy="6.2" r="1.2" />
          <path d="M4.6 7.5 L6.4 14.2 L13.6 14.2 L15.4 7.5 L12.4 10.5 L10.0 5.4 L7.6 10.5 Z" />
          <rect x="5.3" y="14.4" width="9.4" height="2.5" rx="1.0" />
        </g>
      );
    case 'k':
      return (
        <g fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
          <path d="M10 2.6 L10 5.8 M8.3 4.1 L11.7 4.1" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M10 6.4 C7.7 5.7 4.8 7.2 5.2 10.3 C5.5 12.2 6.6 13.4 6.8 14.3 L13.2 14.3 C13.4 13.4 14.5 12.2 14.8 10.3 C15.2 7.2 12.3 5.7 10 6.4 Z" />
          <rect x="5.4" y="14.5" width="9.2" height="2.4" rx="1.0" />
          <line x1="10" y1="6.8" x2="10" y2="13.6" stroke={detail} strokeWidth="0.75" />
        </g>
      );
  }
}

/**
 * Crisp 8x8 SVG miniature chessboard matching Lotus Chess's opening cards,
 * with solid vector Staunton white & black pieces.
 */
export function MiniBoardPreview({
  fen,
  orientation = 'b',
  lastMove,
}: MiniBoardPreviewProps) {
  const squares = useMemo(() => {
    const chess = new Chess(fen);
    const board = chess.board();
    const cells: Array<{
      x: number;
      y: number;
      isDark: boolean;
      isLast: boolean;
      piece: { type: PieceSymbol; color: PieceColor } | null;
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
          piece: piece ? { type: piece.type, color: piece.color } : null,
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
          {sq.piece && (
            <g transform={`translate(${sq.x}, ${sq.y})`}>
              <PieceGlyph type={sq.piece.type} color={sq.piece.color} />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
