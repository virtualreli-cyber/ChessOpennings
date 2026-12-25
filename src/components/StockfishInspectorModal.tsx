import { useCallback, useEffect, useState } from 'react';
import { Chess } from 'chess.js';
import { Cpu, RotateCcw, Undo2, X } from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { stockfish } from '../engine/stockfishService';
import { formatEval, toSpanishSan, uciPvToSpanishSan } from '../engine/chessNotation';
import { soundEngine } from '../engine/soundEngine';
import type { CoachArrow, PieceColor, PositionAnalysis } from '../types/chess';

interface StockfishInspectorModalProps {
  initialFen: string;
  orientation: PieceColor;
  depth: number;
  title?: string;
  onClose: () => void;
}

/**
 * Live Stockfish 19 NNUE Inspector modal launched from any drill position
 * without losing your active learning progress.
 */
export function StockfishInspectorModal({
  initialFen,
  orientation,
  depth,
  title = 'Inspector Stockfish 19 NNUE',
  onClose,
}: StockfishInspectorModalProps) {
  const [historyFens, setHistoryFens] = useState<string[]>([initialFen]);
  const [historyMoves, setHistoryMoves] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [analysis, setAnalysis] = useState<PositionAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  const currentFen = historyFens[historyFens.length - 1];

  const runAnalysis = useCallback(
    async (fen: string) => {
      setLoading(true);
      try {
        const res = await stockfish.analyzePosition(fen, {
          depth,
          multiPv: 3,
          onProgress: (partial) => setAnalysis(partial),
        });
        if (res.fen === fen && res.lines.length > 0) {
          setAnalysis(res);
        }
      } catch {
        // Keep last valid state
      } finally {
        setLoading(false);
      }
    },
    [depth],
  );

  useEffect(() => {
    void runAnalysis(currentFen);
    return () => {
      stockfish.stopCurrent();
    };
  }, [currentFen, runAnalysis]);

  const handleMove = (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    const chess = new Chess(currentFen);
    try {
      const mv = chess.move({ from, to, promotion });
      if (!mv) return;
      soundEngine.playMoveEvent({
        san: mv.san,
        captured: Boolean(mv.captured),
        isCheck: chess.inCheck(),
      });
      setHistoryFens((prev) => [...prev, chess.fen()]);
      setHistoryMoves((prev) => [...prev, toSpanishSan(mv.san)]);
      setLastMove([mv.from, mv.to]);
    } catch {
      // Strictly ignore any invalid move
    }
  };

  const handleUndo = () => {
    if (historyFens.length <= 1) return;
    setHistoryFens((prev) => prev.slice(0, -1));
    setHistoryMoves((prev) => prev.slice(0, -1));
    setLastMove(undefined);
  };

  const handleReset = () => {
    setHistoryFens([initialFen]);
    setHistoryMoves([]);
    setLastMove(undefined);
  };

  const bestArrows: CoachArrow[] =
    analysis?.bestMove && analysis.bestMove.length >= 4
      ? [
          {
            from: analysis.bestMove.slice(0, 2),
            to: analysis.bestMove.slice(2, 4),
            brush: 'blue',
          },
        ]
      : [];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
      <div className="lotus-card w-full max-w-[580px] max-h-[94dvh] overflow-y-auto rounded-3xl p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[#2563EB]/12 text-[#2563EB] flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-black">{title}</h3>
              <p className="text-[11px] text-[var(--ink-50)] num-t">
                {loading
                  ? `Calculando profundidad ${analysis?.depth ?? 0}/${depth}...`
                  : `Profundidad ${analysis?.depth ?? depth} · MultiPV 3`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-[var(--inset)] text-[var(--ink-70)] hover:text-[var(--ink)]"
            aria-label="Cerrar inspector"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Board + Eval Bar */}
        <div className="flex items-stretch gap-2">
          <EvalBar
            scoreCp={analysis?.scoreCp ?? 0}
            mate={analysis?.mate ?? null}
            orientation={orientation}
          />
          <div className="flex-1 min-w-0">
            <ChessBoard
              fen={currentFen}
              orientation={orientation}
              interactive={true}
              lastMove={lastMove}
              arrows={bestArrows}
              onMove={handleMove}
              maxWidthClass="max-w-[440px]"
            />
          </div>
        </div>

        {/* Sandbox move breadcrumb + Controls */}
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs text-[var(--ink-50)] truncate">
            {historyMoves.length === 0
              ? 'Mueve libremente piezas para explorar variantes'
              : `Exploración: ${historyMoves.join(' ')}`}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyFens.length <= 1}
              className="px-2.5 py-1.5 rounded-xl bg-[var(--inset)] text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1"
            >
              <Undo2 className="w-3.5 h-3.5" />
              Atrás
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={historyFens.length <= 1}
              className="px-2.5 py-1.5 rounded-xl bg-[var(--inset)] text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Origen
            </button>
          </div>
        </div>

        {/* MultiPV 3 Engine Lines */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-50)]">
            Mejores continuaciones (Stockfish 19 NNUE)
          </div>
          {analysis?.lines && analysis.lines.length > 0 ? (
            analysis.lines.map((line) => {
              const sanLine = uciPvToSpanishSan(currentFen, line.pv, 7);
              const evalStr = formatEval(line.scoreCp, line.mate);
              const isWhiteAdv = line.mate !== null ? line.mate > 0 : line.scoreCp >= 0;
              return (
                <div
                  key={line.multipv}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--inset)] text-xs"
                >
                  <span
                    className={`px-2 py-0.5 rounded-md font-black num-t shrink-0 ${
                      isWhiteAdv
                        ? 'bg-[#f5f2ec] text-[#111820] border border-[var(--border)]'
                        : 'bg-[#1e242b] text-[#f6f4f1]'
                    }`}
                  >
                    {evalStr}
                  </span>
                  <span className="font-semibold truncate">{sanLine.join(' ')}</span>
                </div>
              );
            })
          ) : (
            <div className="px-3 py-2.5 rounded-xl bg-[var(--inset)] text-xs text-[var(--ink-50)]">
              Analizando posición con Stockfish 19...
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl lotus-btn-orange text-sm font-bold"
        >
          Volver al entrenamiento
        </button>
      </div>
    </div>
  );
}
