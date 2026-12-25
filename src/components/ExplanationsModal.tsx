import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import {
  formatEval,
  formatMoveNumber,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import { speechNarrator } from '../engine/speechNarrator';
import type { AppSettings, CoachArrow, OpeningLine } from '../types/chess';

interface ExplanationsModalProps {
  openingName?: string;
  line: OpeningLine;
  initialPlyIndex?: number;
  settings: AppSettings;
  onClose: () => void;
}

/**
 * Deterministically derives clean Lotus-style board shapes for the 3 final green "El plan" slides:
 * 1) Central pawn structure squares highlighted in green/orange
 * 2) White's key strategic arrows (green) — active pieces / pawn breaks
 * 3) Black's key strategic arrows (yellow/orange) — counterplay / pieces
 */
function buildPlanVisuals(fen: string): {
  structureSquares: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  whiteArrows: CoachArrow[];
  blackArrows: CoachArrow[];
} {
  const chess = new Chess(fen);
  const board = chess.board();
  const structureSquares: Array<{ square: string; brush: 'green' | 'yellow' }> = [];
  const whiteArrows: CoachArrow[] = [];
  const blackArrows: CoachArrow[] = [];

  // Highlight central pawns (files c, d, e, f on ranks 3-6)
  for (let r = 0; r < 8; r++) {
    for (let f = 2; f <= 5; f++) {
      const p = board[r][f];
      if (p?.type === 'p') {
        const sq = `${String.fromCharCode(97 + f)}${8 - r}`;
        structureSquares.push({ square: sq, brush: p.color === 'w' ? 'green' : 'yellow' });
      }
    }
  }

  // Derive 2-3 illustrative arrows per color from legal active piece/pawn pushes
  const collectArrowsForColor = (color: 'w' | 'b', brush: 'green' | 'yellow'): CoachArrow[] => {
    const parts = fen.split(' ');
    parts[1] = color;
    parts[3] = '-';
    try {
      const c = new Chess(parts.join(' '));
      const moves = c.moves({ verbose: true });
      const scored = moves
        .filter((m) => m.piece !== 'k')
        .map((m) => {
          let score = 0;
          const fileIdx = m.to.charCodeAt(0) - 97;
          const rankNum = Number(m.to[1]);
          if (fileIdx >= 2 && fileIdx <= 5 && rankNum >= 3 && rankNum <= 6) score += 4;
          if (m.piece === 'r' && (fileIdx === 2 || fileIdx === 3 || fileIdx === 4)) score += 3;
          if (m.piece === 'p' && (fileIdx === 2 || fileIdx === 3 || fileIdx === 4 || fileIdx === 5)) score += 3;
          if (m.captured) score += 2;
          return { m, score };
        })
        .sort((a, b) => b.score - a.score);

      const usedFrom = new Set<string>();
      const out: CoachArrow[] = [];
      for (const item of scored) {
        if (usedFrom.has(item.m.from)) continue;
        usedFrom.add(item.m.from);
        out.push({ from: item.m.from, to: item.m.to, brush });
        if (out.length >= 3) break;
      }
      return out;
    } catch {
      return [];
    }
  };

  whiteArrows.push(...collectArrowsForColor('w', 'green'));
  blackArrows.push(...collectArrowsForColor('b', 'yellow'));

  return { structureSquares, whiteArrows, blackArrows };
}

/**
 * Pixel-accurate STATIC (zero-zoom, zero-pull-scroll) Lotus Chess "Explicaciones" modal:
 * - Closes ONLY with top-right ✕ button.
 * - Outer window is 100% locked/static (`fixed inset-0 h-dvh w-screen overflow-hidden overscroll-none`).
 * - Long text scrolls smoothly ONLY inside the glued explanation card without moving the board or buttons.
 * - Upgraded 3-slide green "El plan" finale with highlighted pawn structure squares & strategic arrows
 *   exactly like Lotus Chess!
 */
export function ExplanationsModal({
  openingName = 'Defensa Caro-Kann',
  line,
  initialPlyIndex = 0,
  settings,
  onClose,
}: ExplanationsModalProps) {
  // 0..plies-1: each move | plies: Structure | plies+1: White Plan | plies+2: Black Plan + Transition
  const totalSteps = line.plies.length + 3;
  const [step, setStep] = useState<number>(
    Math.max(0, Math.min(totalSteps - 1, initialPlyIndex)),
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechNarrator.stop();
    };
  }, []);

  const isStructureSlide = step === line.plies.length;
  const isPlanWhite = step === line.plies.length + 1;
  const isPlanBlack = step === line.plies.length + 2;
  const isPlanSlide = isStructureSlide || isPlanWhite || isPlanBlack;

  const plyCount = isPlanSlide ? line.plies.length : step + 1;
  const boardPos = useMemo(
    () => getPositionAtPly(line.plies, plyCount),
    [line.plies, plyCount],
  );
  const planVisuals = useMemo(
    () => buildPlanVisuals(getPositionAtPly(line.plies, line.plies.length).fen),
    [line.plies],
  );

  const currentPly = !isPlanSlide ? line.plies[step] : null;
  const progressPct = Math.round(((step + 1) / totalSteps) * 100);

  const arrows: CoachArrow[] = useMemo(() => {
    if (isStructureSlide) return [];
    if (isPlanWhite) return planVisuals.whiteArrows;
    if (isPlanBlack) return planVisuals.blackArrows;
    if (!boardPos.lastMove) return [];
    return [
      {
        from: boardPos.lastMove[0],
        to: boardPos.lastMove[1],
        brush: step % 2 === 0 ? 'yellow' : 'green',
      },
    ];
  }, [isStructureSlide, isPlanWhite, isPlanBlack, planVisuals, boardPos.lastMove, step]);

  const highlightSquares = isStructureSlide ? planVisuals.structureSquares : [];

  const toggleVoice = () => {
    if (!settings.voiceNarrationEnabled || !speechNarrator.isSupported()) return;
    if (isSpeaking) {
      speechNarrator.stop();
      return;
    }
    if (currentPly) {
      speechNarrator.speakPly(currentPly, step, true);
    } else if (isStructureSlide) {
      speechNarrator.speakText(
        `El plan en ${line.shortName}. ${line.plans.resumenPosicion} Estructura de peones: ${line.plans.estructuraPeones}`,
      );
    } else if (isPlanWhite) {
      speechNarrator.speakText(
        `Planes estratégicos de las Blancas: ${line.plans.planesBlancas.join(' ')}`,
      );
    } else {
      speechNarrator.speakText(
        `Planes estratégicos de las Negras: ${line.plans.planesNegras.join(' ')} ${line.plans.transicionMedioJuego}`,
      );
    }
  };

  useEffect(() => {
    speechNarrator.stop();
    if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
      if (currentPly) speechNarrator.speakPly(currentPly, step, false);
      else if (isStructureSlide) speechNarrator.speakText(`El plan. ${line.plans.estructuraPeones}`);
      else if (isPlanWhite) speechNarrator.speakText(`Plan de las Blancas. ${line.plans.planesBlancas[0]}`);
      else if (isPlanBlack) speechNarrator.speakText(`Plan de las Negras. ${line.plans.planesNegras[0]}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation">
      {/* Static Compact Header (Opening + Exact Line + Close X only) */}
      <header className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="w-10 text-[11px] font-black text-[var(--ink-50)] num-t">
            {step + 1}/{totalSteps}
          </div>
          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm font-black leading-tight truncate">
              Explicaciones · {openingName}
            </h2>
            <p className="text-[11px] text-[var(--ink-50)] truncate">
              {line.shortName} ({line.eco})
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              onClose();
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--inset)]"
            aria-label="Cerrar explicaciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4px Lotus Progress Bar */}
        <div className="w-full h-1 rounded-full bg-[var(--inset)] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              isPlanSlide ? 'bg-[#38BA3C]' : 'bg-[#FF7A00]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Single-line Eval + Jump-to-Plan + Voice Row */}
        <div className="flex items-center justify-between text-xs pt-0.5 gap-2">
          <span className="text-[var(--ink-70)]">
            Evaluación:{' '}
            <strong className="num-t text-[var(--ink)]">
              {formatEval(currentPly ? currentPly.evalCp : line.plies[line.plies.length - 1].evalCp)}
            </strong>
          </span>

          <div className="flex items-center gap-1.5">
            {!isPlanSlide && (
              <button
                type="button"
                onClick={() => setStep(line.plies.length)}
                className="px-2.5 py-0.5 rounded-full bg-[#38BA3C]/15 text-[#2F8D1B] text-[11px] font-black"
              >
                Ir al plan
              </button>
            )}

            {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
              <button
                type="button"
                onClick={toggleVoice}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-black inline-flex items-center gap-1 transition ${
                  isSpeaking ? 'bg-[#FF6600] text-white' : 'lotus-btn-peach'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                {isSpeaking ? 'Parar' : 'Escuchar'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Static Board + Inner-Scrollable Glued Text Card */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto overflow-hidden">
        <div className="px-1 sm:px-2 shrink-0 flex justify-center">
          <ChessBoard
            fen={boardPos.fen}
            orientation={line.color}
            interactive={false}
            lastMove={isPlanSlide ? undefined : boardPos.lastMove}
            arrows={arrows}
            highlightSquares={highlightSquares}
            onMove={() => {}}
            maxWidthClass="max-w-[min(100%,45dvh)]"
          />
        </div>

        {/* ONLY THIS INNER BOX SCROLLS when explanation text is long! */}
        <div
          className={`flex-1 min-h-0 mt-1.5 mx-1 sm:mx-2 rounded-2xl overflow-y-auto overscroll-contain touch-pan-y px-3.5 py-2.5 transition-colors ${
            isPlanSlide
              ? 'bg-[#38BA3C] text-white shadow-inner'
              : 'bg-[var(--banner)] text-[var(--ink)]'
          }`}
        >
          {currentPly ? (
            <div className="space-y-2 select-text">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-md text-[11px] font-black num-t ${
                    step % 2 === 0
                      ? 'bg-white text-[#111820] border border-[var(--border)]'
                      : 'bg-[#1a2229] text-white'
                  }`}
                >
                  {formatMoveNumber(step)} {toSpanishSan(currentPly.san)}
                </span>
                <span className="text-[11px] font-bold text-[var(--ink-50)]">
                  {step % 2 === 0 ? 'Jugada de las Blancas' : 'Jugada de las Negras'}
                </span>
              </div>

              <p className="text-[13px] font-semibold leading-snug text-[var(--ink)]">
                {currentPly.narracion}
              </p>

              <div className="space-y-1 text-[11.5px] leading-snug pt-1 border-t border-[var(--border)]">
                <div>
                  <strong className="text-[#2563EB]">Sentido: </strong>
                  <span className="text-[var(--ink-70)]">{currentPly.sentido}</span>
                </div>
                <div>
                  <strong className="text-[#C6283B]">Amenaza: </strong>
                  <span className="text-[var(--ink-70)]">{currentPly.amenaza}</span>
                </div>
                <div>
                  <strong className="text-[#2F8D1B]">Intención: </strong>
                  <span className="text-[var(--ink-70)]">{currentPly.intencion}</span>
                </div>
              </div>
            </div>
          ) : isStructureSlide ? (
            <div className="space-y-2 text-white select-text">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                  El plan · 1/3 · Estructura clave
                </span>
                <span className="text-[10px] font-bold text-white/85">Peones marcados en tablero</span>
              </div>
              <p className="text-[13px] font-bold leading-snug">{line.plans.resumenPosicion}</p>
              <p className="text-xs leading-snug text-white/95 pt-1 border-t border-white/25">
                <strong>Estructura de peones:</strong> {line.plans.estructuraPeones}
              </p>
            </div>
          ) : isPlanWhite ? (
            <div className="space-y-2 text-white select-text">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                  El plan · 2/3 · Blancas (flechas verdes)
                </span>
              </div>
              <ul className="space-y-1.5 text-xs leading-snug font-medium">
                {line.plans.planesBlancas.map((p, i) => (
                  <li key={i} className="bg-black/10 rounded-xl px-2.5 py-1.5">
                    <strong>{i + 1}.</strong> {p}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-2 text-white select-text">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                  El plan · 3/3 · Negras (flechas naranjas)
                </span>
              </div>
              <ul className="space-y-1.5 text-xs leading-snug font-medium">
                {line.plans.planesNegras.map((p, i) => (
                  <li key={i} className="bg-black/10 rounded-xl px-2.5 py-1.5">
                    <strong>{i + 1}.</strong> {p}
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-snug font-semibold pt-1.5 border-t border-white/25">
                <strong>Medio juego:</strong> {line.plans.transicionMedioJuego}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Static Pinned Bottom Bar: ← Back + Wide Orange Continuar */}
      <footer className="max-w-[540px] w-full mx-auto px-3 py-2.5 pb-safe shrink-0 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="w-12 h-11 rounded-2xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] disabled:opacity-35 transition active:scale-95 shrink-0"
          aria-label="Anterior"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            if (step < totalSteps - 1) setStep((s) => s + 1);
            else {
              speechNarrator.stop();
              onClose();
            }
          }}
          className={`flex-1 h-11 rounded-2xl text-sm font-black transition active:scale-98 ${
            step === totalSteps - 1
              ? 'bg-[#38BA3C] text-white shadow-md'
              : 'lotus-btn-orange'
          }`}
        >
          {step === totalSteps - 1 ? 'Terminar' : 'Continuar'}
        </button>
      </footer>
    </div>
  );
}
