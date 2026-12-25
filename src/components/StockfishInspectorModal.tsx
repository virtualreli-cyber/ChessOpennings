import { useCallback, useEffect, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FlipVertical2,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { stockfish } from '../engine/stockfishService';
import { formatEval, uciPvToSpanishSan } from '../engine/chessNotation';
import { soundEngine } from '../engine/soundEngine';
import type { CoachArrow, PieceColor, PositionAnalysis } from '../types/chess';

interface StockfishInspectorModalProps {
  initialFen: string;
  orientation: PieceColor;
  depth: number;
  openingName?: string;
  lineName?: string;
  onClose: () => void;
}

/**
 * Exact Lotus Chess Blue-Header Stockfish 19 "Análisis" screen (seen in video 23.27.45 part 2 row 4):
 * - Zero-scroll 100dvh mobile-first layout
 * - Royal blue header (#1E62D0) with Back arrow and "Análisis"
 * - Big crisp evaluation number directly above board
 * - Top 2-3 candidate GREEN arrows rendered live on the board
 * - "Stockfish 19" | "Profundidad X" + 3 clean single-line MultiPV rows
 * - Bottom navigation strip: Flip | << | < | > | >>
 */
export function StockfishInspectorModal({
  initialFen,
  orientation: initialOrientation,
  depth,
  openingName = 'Defensa Caro-Kann',
  lineName,
  onClose,
}: StockfishInspectorModalProps) {
  const [fens, setFens] = useState<string[]>([initialFen]);
  const [lastMoves, setLastMoves] = useState<Array<[string, string] | undefined>>([undefined]);
  const [cursor, setCursor] = useState(0);
  const [orientation, setOrientation] = useState<PieceColor>(initialOrientation);
  const [analysis, setAnalysis] = useState<PositionAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  const currentFen = fens[cursor];
  const currentLastMove = lastMoves[cursor];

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
        // Ignore superseded search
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

  const applyMove = (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    const chess = new Chess(currentFen);
    try {
      const mv = chess.move({ from, to, promotion });
      if (!mv) return;
      soundEngine.playMoveEvent({
        san: mv.san,
        captured: Boolean(mv.captured),
        isCheck: chess.inCheck(),
      });
      const nextFens = [...fens.slice(0, cursor + 1), chess.fen()];
      const nextLast = [...lastMoves.slice(0, cursor + 1), [mv.from, mv.to] as [string, string]];
      setFens(nextFens);
      setLastMoves(nextLast);
      setCursor(nextFens.length - 1);
    } catch {
      // Strictly reject illegal moves
    }
  };

  // Render top 3 candidate arrows directly on board (just like Lotus Chess!)
  const candidateArrows: CoachArrow[] = (analysis?.lines ?? [])
    .slice(0, 3)
    .filter((l) => l.pv[0] && l.pv[0].length >= 4)
    .map((l, idx) => ({
      from: l.pv[0].slice(0, 2),
      to: l.pv[0].slice(2, 4),
      brush: idx === 0 ? 'green' : idx === 1 ? 'blue' : 'yellow',
    }));

  const evalText = formatEval(analysis?.scoreCp ?? 0, analysis?.mate ?? null);

  return (
    <div className="fixed inset-0 z-50 h-dvh bg-[var(--page)] flex flex-col overflow-hidden">
      {/* Exact Lotus Royal Blue Top Header */}
      <header className="bg-[#1E62D0] text-white shrink-0">
        <div className="max-w-[560px] mx-auto px-3 h-12 flex items-center justify-between">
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

          <div className="text-center min-w-0 flex-1 px-2">
            <div className="text-base font-bold leading-tight">Análisis</div>
            {lineName && (
              <div className="text-[10px] text-white/80 truncate">
                {openingName} · {lineName}
              </div>
            )}
          </div>

          <div className="w-9" />
        </div>
      </header>

      {/* Main Zero-Scroll Body */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[560px] w-full mx-auto">
        {/* Big Clean Eval Number Above Board (Exact Lotus!) */}
        <div className="px-3 py-1.5 flex items-center justify-between shrink-0">
          <span className="text-lg font-black num-t tracking-tight text-[var(--ink)]">
            {evalText}
          </span>
          <span className="text-[11px] font-semibold text-[var(--ink-50)]">
            Mueve piezas libremente para explorar
          </span>
        </div>

        {/* Full-Width Responsive Board WITH Vertical EvalBar (Always Visible!) */}
        <div className="px-1.5 sm:px-2 shrink-0 flex items-stretch justify-center gap-1.5">
          <EvalBar
            scoreCp={analysis?.scoreCp ?? 0}
            mate={analysis?.mate ?? null}
            orientation={orientation}
          />
          <div className="flex-1 min-w-0 max-w-[min(calc(100%-34px),48dvh)]">
            <ChessBoard
              fen={currentFen}
              orientation={orientation}
              interactive={true}
              lastMove={currentLastMove}
              arrows={candidateArrows}
              onMove={applyMove}
              maxWidthClass="max-w-full"
            />
          </div>
        </div>

        {/* Stockfish 19 MultiPV 3 Engine Lines Strip (Exact Lotus!) */}
        <div className="flex-1 min-h-0 flex flex-col px-3 pt-2 pb-1 overflow-y-auto">
          <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[var(--border)] shrink-0">
            <span className="font-black text-[var(--ink)]">Stockfish 19</span>
            <span className="text-[11px] font-semibold text-[var(--ink-50)] num-t">
              {loading
                ? `Profundidad ${analysis?.depth ?? 0}/${depth}...`
                : `Profundidad ${analysis?.depth ?? depth}`}
            </span>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {analysis?.lines && analysis.lines.length > 0 ? (
              analysis.lines.map((line) => {
                const sans = uciPvToSpanishSan(currentFen, line.pv, 10);
                const ev = formatEval(line.scoreCp, line.mate);
                const firstUci = line.pv[0];
                return (
                  <button
                    key={line.multipv}
                    type="button"
                    onClick={() => {
                      if (firstUci && firstUci.length >= 4) {
                        applyMove(
                          firstUci.slice(0, 2),
                          firstUci.slice(2, 4),
                          firstUci.length === 5 ? (firstUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                        );
                      }
                    }}
                    className="w-full text-left py-2 flex items-baseline gap-2.5 hover:bg-[var(--inset)]/70 transition rounded-lg px-1"
                  >
                    <span className="text-xs font-black num-t text-[var(--ink)] w-11 shrink-0">
                      {ev}
                    </span>
                    <span className="text-xs font-medium text-[var(--ink-70)] truncate">
                      {sans.join(' ')}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="py-4 text-center text-xs text-[var(--ink-50)]">
                Calculando mejores líneas con Stockfish 19 NNUE...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Exact Lotus Bottom Navigation Bar: Flip | << | < | > | >> */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)] shrink-0 pb-safe">
        <div className="max-w-[560px] mx-auto grid grid-cols-5 h-12">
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
            onClick={() => setCursor(0)}
            disabled={cursor === 0}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Inicio"
          >
            <ChevronsLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setCursor((c) => Math.max(0, c - 1))}
            disabled={cursor === 0}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Jugada anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setCursor((c) => Math.min(fens.length - 1, c + 1))}
            disabled={cursor >= fens.length - 1}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Jugada siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setCursor(fens.length - 1)}
            disabled={cursor >= fens.length - 1}
            className="flex items-center justify-center text-[var(--ink-70)] disabled:opacity-30"
            title="Última jugada"
          >
            <ChevronsRight className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
