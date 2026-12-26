import { UnifiedLichessAnalyzer } from './UnifiedLichessAnalyzer';
import type { PieceColor } from '../types/chess';

interface StockfishInspectorModalProps {
  initialFen: string;
  orientation: PieceColor;
  depth: number;
  openingName?: string;
  lineName?: string;
  onClose: () => void;
}

/**
 * Unified Lichess-style Stockfish 19 interactive analyzer wrapper used from
 * Opening Trainer, Puzzles, and anywhere in the app.
 */
export function StockfishInspectorModal({
  initialFen,
  orientation,
  depth,
  openingName = 'Análisis',
  lineName,
  onClose,
}: StockfishInspectorModalProps) {
  return (
    <UnifiedLichessAnalyzer
      initialFen={initialFen}
      initialOrientation={orientation}
      depth={depth}
      title={openingName}
      subtitle={lineName}
      onClose={onClose}
    />
  );
}
