import { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { GlossaryChips } from './GlossaryChips';
import { formatMoveNumber, getPositionAtPly, toSpanishSan } from '../engine/chessNotation';
import { soundEngine } from '../engine/soundEngine';
import { useBackHandler } from '../engine/backNavigation';
import type { OpeningLine, PlySideline } from '../types/chess';

export interface TrapDrillItem {
  id: string;
  line: OpeningLine;
  plyIndex: number;
  sideline: PlySideline;
}

interface TrapDrillModalProps {
  openingName: string;
  items: TrapDrillItem[];
  onClose: () => void;
}

/**
 * Interactive "Celadas y Desvíos" training modal (zero-scroll mobile layout):
 * - Plays up to the exact deviation point and executes the opponent's tricky move (or asks you
 *   to avoid a tempting blunder in `trap_avoid`).
 * - ZERO hints or arrows shown before answering ("nada de chivar").
 * - After answering (or on mistake), lets you step through the 2-4 move narrated refutation!
 */
export function TrapDrillModal({ openingName, items, onClose }: TrapDrillModalProps) {
  useBackHandler(true, onClose);

  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<'ask' | 'correct' | 'wrong'>('ask');
  const [refuteStep, setRefuteStep] = useState(0);
  const [wrongSan, setWrongSan] = useState('');
  const [wrongSq, setWrongSq] = useState<string | null>(null);
  const [goodSq, setGoodSq] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [finished, setFinished] = useState(false);

  const current = items[idx];

  // Build exact board state for the active drill question + refutation playback
  const drillState = useMemo(() => {
    if (!current) return null;
    const { line, plyIndex, sideline } = current;
    const basePlyCount = sideline.replacesMainPly ? plyIndex : plyIndex + 1;
    const basePos = getPositionAtPly(line.rawMoves ?? line.plies, basePlyCount);
    const chess = new Chess(basePos.fen);

    // Determine whether this is a rival deviation (opponent plays triggerSan, user plays steps[0])
    // or an own blunder to avoid (user is on move at basePos, must NOT play triggerSan, must play main line move!)
    const isOwnTrapAvoid = sideline.kind === 'trap_avoid' && sideline.deviator === line.color;

    if (isOwnTrapAvoid) {
      const mainMoveSan = (line.rawMoves ?? line.plies)[plyIndex]?.san ?? '';
      // Build refutation playback starting from triggerSan -> sideline.steps
      const replayChess = new Chess(basePos.fen);
      const replayFrames: Array<{
        fen: string;
        lastMove?: [string, string];
        san: string;
        explanation: string;
        arrows: typeof sideline.steps[0]['arrows'];
        highlights: typeof sideline.steps[0]['highlightSquares'];
        zones: typeof sideline.steps[0]['zoneSquares'];
      }> = [];
      try {
        const trig = replayChess.move(sideline.triggerSan);
        if (trig) {
          replayFrames.push({
            fen: replayChess.fen(),
            lastMove: [trig.from, trig.to],
            san: trig.san,
            explanation: sideline.whyTempting,
            arrows: [{ from: trig.from, to: trig.to, brush: 'red' }],
            highlights: [{ square: trig.to, brush: 'red' }],
            zones: [],
          });
        }
        for (const st of sideline.steps) {
          const mv = replayChess.move(st.san);
          if (!mv) break;
          replayFrames.push({
            fen: replayChess.fen(),
            lastMove: [mv.from, mv.to],
            san: mv.san,
            explanation: st.explanation,
            arrows: st.arrows,
            highlights: st.highlightSquares,
            zones: st.zoneSquares,
          });
        }
      } catch {
        // ignore invalid replay edge cases
      }

      return {
        isOwnTrapAvoid: true,
        askFen: basePos.fen,
        askLastMove: basePos.lastMove,
        expectedSan: mainMoveSan,
        blunderSan: sideline.triggerSan,
        triggerLabel: `${formatMoveNumber(plyIndex)} ${toSpanishSan(sideline.triggerSan)}`,
        replayFrames,
      };
    }

    // Rival deviation: opponent plays triggerSan -> user must play steps[0].san!
    let trigLastMove = basePos.lastMove;
    try {
      const mv = chess.move(sideline.triggerSan);
      if (mv) trigLastMove = [mv.from, mv.to];
    } catch {
      return null;
    }
    const askFen = chess.fen();
    const expectedSan = sideline.steps[0]?.san ?? '';

    const replayChess = new Chess(askFen);
    const replayFrames: Array<{
      fen: string;
      lastMove?: [string, string];
      san: string;
      explanation: string;
      arrows: typeof sideline.steps[0]['arrows'];
      highlights: typeof sideline.steps[0]['highlightSquares'];
      zones: typeof sideline.steps[0]['zoneSquares'];
    }> = [];
    for (const st of sideline.steps) {
      try {
        const mv = replayChess.move(st.san);
        if (!mv) break;
        replayFrames.push({
          fen: replayChess.fen(),
          lastMove: [mv.from, mv.to],
          san: mv.san,
          explanation: st.explanation,
          arrows: st.arrows,
          highlights: st.highlightSquares,
          zones: st.zoneSquares,
        });
      } catch {
        break;
      }
    }

    return {
      isOwnTrapAvoid: false,
      askFen,
      askLastMove: trigLastMove,
      expectedSan,
      blunderSan: '',
      triggerLabel: `${formatMoveNumber(basePlyCount)} ${toSpanishSan(sideline.triggerSan)}`,
      replayFrames,
    };
  }, [current]);

  const handleMove = (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    if (!drillState || phase !== 'ask') return;
    const chess = new Chess(drillState.askFen);
    const mv = chess.move({ from, to, promotion });
    if (!mv) return;

    if (mv.san === drillState.expectedSan) {
      soundEngine.playSuccess();
      setGoodSq(mv.to);
      setWrongSq(null);
      setScore((s) => ({ right: s.right + 1, total: s.total + 1 }));
      setPhase('correct');
      setRefuteStep(0);
    } else {
      soundEngine.playError();
      setWrongSan(mv.san);
      setWrongSq(mv.to);
      setGoodSq(null);
      setScore((s) => ({ right: s.right, total: s.total + 1 }));
      setPhase('wrong');
      setRefuteStep(0);
    }
  };

  const goNext = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      setPhase('ask');
      setRefuteStep(0);
      setWrongSan('');
      setWrongSq(null);
      setGoodSq(null);
      setResetKey((k) => k + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished || !current || !drillState) {
    return (
      <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex items-center justify-center p-4">
        <div className="lotus-card max-w-[420px] w-full rounded-3xl p-6 text-center space-y-4 shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#38BA3C]/15 text-[#2F8D1B] flex items-center justify-center">
            <Sparkles className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-black">Entrenamiento de celadas completado</h2>
          <p className="text-sm text-[var(--ink-70)] leading-relaxed">
            Has acertado <strong className="text-[#2F8D1B]">{score.right}</strong> de{' '}
            <strong>{Math.max(score.total, items.length)}</strong> situaciones críticas de{' '}
            <strong>{openingName}</strong>.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setIdx(0);
                setPhase('ask');
                setRefuteStep(0);
                setScore({ right: 0, total: 0 });
                setFinished(false);
              }}
              className="flex-1 py-3 rounded-2xl bg-[var(--inset)] text-xs font-black inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-4 h-4" />
              Repetir
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl lotus-btn-orange text-xs font-black"
            >
              Volver al curso
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeFrame =
    phase !== 'ask' && drillState.replayFrames.length > 0
      ? drillState.replayFrames[Math.min(refuteStep, drillState.replayFrames.length - 1)]
      : null;

  const displayFen =
    phase === 'ask'
      ? drillState.askFen
      : activeFrame
        ? activeFrame.fen
        : drillState.askFen;
  const displayLastMove =
    phase === 'ask' ? drillState.askLastMove : activeFrame?.lastMove;
  // ZERO hints/arrows in 'ask' phase ("nada de chivar")!
  const displayArrows = phase === 'ask' ? [] : activeFrame?.arrows ?? [];
  const displayHighlights = phase === 'ask' ? [] : activeFrame?.highlights ?? [];
  const displayZones = phase === 'ask' ? [] : activeFrame?.zones ?? [];

  return (
    <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation">
      <header className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-black text-[var(--ink-50)] num-t">
            {idx + 1}/{items.length}
          </div>
          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm font-black leading-tight break-words">
              Celadas y desvíos · {openingName}
            </h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug break-words">
              {current.line.shortName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--inset)]"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full h-1 rounded-full bg-[var(--inset)] overflow-hidden">
          <div
            className="h-full bg-[#FF6600] transition-all duration-300"
            style={{ width: `${Math.round(((idx + 1) / items.length) * 100)}%` }}
          />
        </div>
      </header>

      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto px-2 gap-2 overflow-hidden">
        <div className="shrink-0">
          <ChessBoard
            fen={displayFen}
            orientation={current.line.color}
            interactive={phase === 'ask'}
            lastMove={displayLastMove}
            arrows={displayArrows}
            highlightSquares={displayHighlights}
            zoneSquares={displayZones}
            boardResetKey={resetKey}
            squareBadge={
              phase === 'correct' && goodSq
                ? { square: goodSq, kind: 'good' }
                : phase === 'wrong' && wrongSq
                  ? { square: wrongSq, kind: 'wrong' }
                  : null
            }
            onMove={handleMove}
            maxWidthClass="max-w-[min(100%,42dvh)]"
          />
        </div>

        <div
          className={`flex-1 min-h-0 rounded-2xl border p-3.5 overflow-y-auto overscroll-contain touch-pan-y space-y-2 select-text ${
            phase === 'correct'
              ? 'bg-[#38BA3C]/10 border-[#38BA3C]/40'
              : phase === 'wrong'
                ? 'bg-[#E53935]/8 border-[#E53935]/40'
                : 'bg-[var(--surface)] border-[var(--border)]'
          }`}
        >
          {phase === 'ask' ? (
            <>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FF6600]/15 text-[#FF6600] text-xs font-black">
                {drillState.isOwnTrapAvoid ? (
                  <>
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Evita caer en la trampa
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    El rival se desvía con {drillState.triggerLabel}
                  </>
                )}
              </div>
              <p className="text-[15px] font-bold text-[var(--ink)] leading-relaxed">
                {drillState.isOwnTrapAvoid
                  ? `¡Ojo! Una jugada muy tentadora aquí es ${toSpanishSan(drillState.blunderSan)}, pero cae en una celada. Encuentra la jugada segura de la línea.`
                  : `El rival acaba de jugar ${drillState.triggerLabel}. ¿Cómo castigas este desvío o respondes con precisión?`}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className={`text-sm font-black inline-flex items-center gap-1 ${
                    phase === 'correct' ? 'text-[#2F8D1B]' : 'text-[#E53935]'
                  }`}
                >
                  {phase === 'correct' ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={3} />
                      ¡Exacto! {toSpanishSan(drillState.expectedSan)}
                    </>
                  ) : (
                    <>
                      <X className="w-4 h-4" strokeWidth={3} />
                      {toSpanishSan(wrongSan)} no es la mejor · Era {toSpanishSan(drillState.expectedSan)}
                    </>
                  )}
                </span>
                {drillState.replayFrames.length > 1 && (
                  <span className="px-2 py-0.5 rounded-full bg-[var(--inset)] text-[11px] font-black text-[var(--ink-70)] num-t">
                    Paso {refuteStep + 1}/{drillState.replayFrames.length}
                  </span>
                )}
              </div>

              <div className="text-xs font-black text-[#FF6600]">{current.sideline.title}</div>

              {activeFrame && (
                <div className="space-y-1.5">
                  <div className="inline-flex px-2 py-0.5 rounded-md bg-[var(--inset)] text-xs font-black num-t">
                    {toSpanishSan(activeFrame.san)}
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-[var(--ink)] font-medium">
                    {activeFrame.explanation}
                  </p>
                  <GlossaryChips text={activeFrame.explanation} />
                </div>
              )}

              <div className="rounded-xl bg-[var(--orange-soft)] border border-[#FF6600]/25 px-3 py-2 text-[13.5px] leading-relaxed">
                <strong className="text-[#FF6600]">Regla clave:</strong> {current.sideline.memoryRule}
              </div>
            </>
          )}
        </div>
      </div>

      <footer className="max-w-[540px] w-full mx-auto px-3 py-2.5 pb-safe shrink-0 flex items-center gap-2">
        {phase === 'ask' ? (
          <div className="w-full text-center text-xs font-bold text-[var(--ink-50)] py-2">
            Mueve una pieza en el tablero para responder
          </div>
        ) : (
          <>
            {drillState.replayFrames.length > 1 && (
              <button
                type="button"
                disabled={refuteStep === 0}
                onClick={() => setRefuteStep((s) => Math.max(0, s - 1))}
                className="w-11 h-11 rounded-2xl bg-[var(--inset)] flex items-center justify-center disabled:opacity-35 shrink-0"
                aria-label="Paso anterior"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}

            {refuteStep + 1 < drillState.replayFrames.length ? (
              <button
                type="button"
                onClick={() => setRefuteStep((s) => s + 1)}
                className="flex-1 h-11 rounded-2xl lotus-btn-peach text-sm font-black inline-flex items-center justify-center gap-1.5"
              >
                Ver por qué ({refuteStep + 2}/{drillState.replayFrames.length})
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={goNext}
                className="flex-1 h-11 rounded-2xl lotus-btn-orange text-sm font-black inline-flex items-center justify-center gap-1.5"
              >
                {idx + 1 < items.length ? 'Siguiente celada' : 'Finalizar'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </>
        )}
      </footer>
    </div>
  );
}
