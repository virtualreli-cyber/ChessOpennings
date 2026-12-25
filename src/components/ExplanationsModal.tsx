import { useEffect, useMemo, useState } from 'react';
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
 * Pixel-accurate zero-scroll Lotus Chess "Explicaciones" modal (from video 23.29.05 rows 2-5):
 * - Always displays Opening Name + Line Name at the top.
 * - Full-width board + glued Lotus explanation strip (soft gray for moves, solid bright green for "El plan").
 * - Keeps our richer, developed coaching text + compact Sentido / Amenaza / Intención breakdown.
 * - NEVER disappears on its own: always waits for manual ← or orange "Continuar".
 * - Fits cleanly in 100dvh on mobile with ZERO outer page scrolling.
 */
export function ExplanationsModal({
  openingName = 'Defensa Caro-Kann',
  line,
  initialPlyIndex = 0,
  settings,
  onClose,
}: ExplanationsModalProps) {
  const totalSteps = line.plies.length + 2; // all plies + 2 green "El plan" slides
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

  const isPlanWhite = step === line.plies.length;
  const isPlanBlack = step === line.plies.length + 1;
  const isPlanSlide = isPlanWhite || isPlanBlack;

  const plyCount = isPlanSlide ? line.plies.length : step + 1;
  const boardPos = useMemo(
    () => getPositionAtPly(line.plies, plyCount),
    [line.plies, plyCount],
  );
  const currentPly = !isPlanSlide ? line.plies[step] : null;
  const progressPct = Math.round(((step + 1) / totalSteps) * 100);

  const arrows: CoachArrow[] = useMemo(() => {
    if (isPlanSlide || !boardPos.lastMove) return [];
    return [
      {
        from: boardPos.lastMove[0],
        to: boardPos.lastMove[1],
        brush: step % 2 === 0 ? 'yellow' : 'green',
      },
    ];
  }, [isPlanSlide, boardPos.lastMove, step]);

  const toggleVoice = () => {
    if (!settings.voiceNarrationEnabled || !speechNarrator.isSupported()) return;
    if (isSpeaking) {
      speechNarrator.stop();
      return;
    }
    if (currentPly) {
      speechNarrator.speakPly(currentPly, step, true);
    } else if (isPlanWhite) {
      speechNarrator.speakText(
        `El plan en ${line.shortName}. Estructura: ${line.plans.estructuraPeones} Planes de las Blancas: ${line.plans.planesBlancas.join(' ')}`,
      );
    } else {
      speechNarrator.speakText(
        `Planes de las Negras: ${line.plans.planesNegras.join(' ')} ${line.plans.transicionMedioJuego}`,
      );
    }
  };

  useEffect(() => {
    speechNarrator.stop();
    if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
      if (currentPly) speechNarrator.speakPly(currentPly, step, false);
      else if (isPlanWhite) speechNarrator.speakText(`El plan de las Blancas. ${line.plans.planesBlancas[0]}`);
      else if (isPlanBlack) speechNarrator.speakText(`Tu plan con Negras. ${line.plans.planesNegras[0]}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="fixed inset-0 z-50 h-dvh bg-[var(--page)] flex flex-col overflow-hidden">
      {/* Compact Header (Always showing Opening + Line) */}
      <div className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="w-8 text-[11px] font-black text-[var(--ink-50)] num-t">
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
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--inset)]"
            aria-label="Cerrar explicaciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Exact 4px Lotus Progress Bar */}
        <div className="w-full h-1 rounded-full bg-[var(--inset)] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              isPlanSlide ? 'bg-[#38BA3C]' : 'bg-[#FF7A00]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Single-line Eval + Voice row */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <span className="text-[var(--ink-70)]">
            Evaluación:{' '}
            <strong className="num-t text-[var(--ink)]">
              {formatEval(currentPly ? currentPly.evalCp : line.plies[line.plies.length - 1].evalCp)}
            </strong>
          </span>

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

      {/* Zero-scroll Main Stack: Board + Glued Lotus Explanation Strip */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto">
        <div className="px-1 sm:px-2 shrink-0 flex justify-center">
          <ChessBoard
            fen={boardPos.fen}
            orientation={line.color}
            interactive={false}
            lastMove={boardPos.lastMove}
            arrows={arrows}
            onMove={() => {}}
            maxWidthClass="max-w-[min(100%,45dvh)]"
          />
        </div>

        {/* Glued Lotus Explanation Box (fills remaining space cleanly without outer scroll!) */}
        <div
          className={`flex-1 min-h-0 mt-1.5 mx-1 sm:mx-2 rounded-2xl overflow-y-auto px-3.5 py-2.5 transition-colors ${
            isPlanSlide
              ? 'bg-[#38BA3C] text-white shadow-inner'
              : 'bg-[var(--banner)] text-[var(--ink)]'
          }`}
        >
          {currentPly ? (
            <div className="space-y-2">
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
                  {step % 2 === 0 ? 'Blancas' : 'Negras'}
                </span>
              </div>

              <p className="text-[13px] font-semibold leading-snug text-[var(--ink)]">
                {currentPly.narracion}
              </p>

              <div className="space-y-1 text-[11.5px] leading-snug pt-0.5 border-t border-[var(--border)]">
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
          ) : isPlanWhite ? (
            <div className="space-y-1.5 text-white">
              <div className="text-xs font-black uppercase tracking-wider text-white/85">
                El plan · Estructura y objetivo de las Blancas
              </div>
              <p className="text-xs leading-snug font-medium text-white/95">
                {line.plans.estructuraPeones}
              </p>
              <ul className="space-y-1 text-xs leading-snug pt-1">
                {line.plans.planesBlancas.map((p, i) => (
                  <li key={i}>• {p}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-1.5 text-white">
              <div className="text-xs font-black uppercase tracking-wider text-white/85">
                El plan · Tu estrategia con Negras y medio juego
              </div>
              <ul className="space-y-1 text-xs leading-snug">
                {line.plans.planesNegras.map((p, i) => (
                  <li key={i}>• {p}</li>
                ))}
              </ul>
              <p className="text-xs leading-snug font-semibold pt-1 border-t border-white/25">
                {line.plans.transicionMedioJuego}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pinned Exact Lotus Bottom Bar: ← Back + Wide Orange Continuar */}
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
