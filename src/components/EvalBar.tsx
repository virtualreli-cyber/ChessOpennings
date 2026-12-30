import { formatEval } from '../engine/chessNotation';
import type { PieceColor } from '../types/chess';

interface EvalBarProps {
  scoreCp: number;
  mate?: number | null;
  orientation?: PieceColor;
  compact?: boolean;
  slim?: boolean;
}

/**
 * Smooth Stockfish evaluation bar (white fill vs dark fill).
 * Normalized using logistic win-expectancy curve so +/- 500cp maps cleanly.
 */
export function EvalBar({ scoreCp, mate = null, orientation = 'w', compact = false, slim = false }: EvalBarProps) {
  let whitePct = 50;
  if (mate !== null) {
    whitePct = mate > 0 ? 100 : 0;
  } else {
    const clamped = Math.max(-900, Math.min(900, scoreCp));
    whitePct = Math.round(50 + 50 * (2 / (1 + Math.exp(-0.0042 * clamped)) - 1));
    whitePct = Math.max(4, Math.min(96, whitePct));
  }

  const label = formatEval(scoreCp, mate);
  const shortLabel =
    mate !== null
      ? label
      : `${scoreCp >= 0 ? '+' : ''}${(scoreCp / 100).toFixed(1)}`;
  const topIsWhite = orientation === 'b';

  if (compact) {
    return (
      <div className="w-full space-y-1">
        <div className="h-2.5 w-full rounded-full overflow-hidden bg-[#1e242b] border border-[var(--border)] flex">
          <div
            className="h-full bg-[#f5f2ec] transition-all duration-300"
            style={{ width: `${whitePct}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${slim ? 'w-5 sm:w-6' : 'w-7 sm:w-8'} self-stretch rounded-lg overflow-hidden border border-[var(--border-strong)] bg-[#1e242b] flex flex-col shrink-0 select-none`}
      title={`Evaluación Stockfish 19: ${label}`}
    >
      <div
        className="w-full transition-all duration-300"
        style={{
          height: `${topIsWhite ? whitePct : 100 - whitePct}%`,
          backgroundColor: topIsWhite ? '#f5f2ec' : '#1e242b',
        }}
      />
      <div
        className="w-full flex-1 transition-all duration-300"
        style={{
          backgroundColor: topIsWhite ? '#1e242b' : '#f5f2ec',
        }}
      />
      <span
        className={`absolute inset-x-0 text-center ${slim ? 'text-[7.5px]' : 'text-[9px]'} font-black num-t leading-none py-1 tracking-tighter ${
          whitePct >= 50
            ? topIsWhite
              ? 'top-0.5 text-[#111820]'
              : 'bottom-0.5 text-[#111820]'
            : topIsWhite
              ? 'bottom-0.5 text-[#f6f4f1]'
              : 'top-0.5 text-[#f6f4f1]'
        }`}
      >
        {shortLabel}
      </span>
    </div>
  );
}
