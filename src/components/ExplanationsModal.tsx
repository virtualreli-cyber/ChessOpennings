import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  ShieldAlert,
  Sparkles,
  Target,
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
  line: OpeningLine;
  initialPlyIndex?: number; // 0-based ply index to start viewing
  settings: AppSettings;
  onClose: () => void;
}

/**
 * Exact Lotus Chess "Explicaciones" step-by-step modal (seen in video 22.34.49 at 01:46-02:46):
 * - Walks move by move through BOTH White and Black with full narration, Sentido, Amenaza & Intención.
 * - Ends with dedicated green "El plan" slides (Structure + White plan + Black plan + Middlegame transition).
 * - NEVER disappears on its own: always waits for the user to tap "Continuar" or "←".
 */
export function ExplanationsModal({
  line,
  initialPlyIndex = 0,
  settings,
  onClose,
}: ExplanationsModalProps) {
  // Steps: 0..line.plies.length-1 are individual plies, then 2 final "El plan" slides
  const totalSteps = line.plies.length + 2;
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

  const isPlanWhiteSlide = step === line.plies.length;
  const isPlanBlackSlide = step === line.plies.length + 1;
  const isPlanSlide = isPlanWhiteSlide || isPlanBlackSlide;

  const plyCountToRender = isPlanSlide ? line.plies.length : step + 1;
  const boardPos = useMemo(
    () => getPositionAtPly(line.plies, plyCountToRender),
    [line.plies, plyCountToRender],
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

  const speakCurrentSlide = () => {
    if (!settings.voiceNarrationEnabled || !speechNarrator.isSupported()) return;
    if (isSpeaking) {
      speechNarrator.stop();
      return;
    }
    if (currentPly) {
      speechNarrator.speakPly(currentPly, step, true);
    } else if (isPlanWhiteSlide) {
      speechNarrator.speakText(
        `El plan en ${line.shortName}. Estructura: ${line.plans.estructuraPeones} Planes de las Blancas: ${line.plans.planesBlancas.join(' ')}`,
      );
    } else if (isPlanBlackSlide) {
      speechNarrator.speakText(
        `Planes estratégicos de las Negras: ${line.plans.planesNegras.join(' ')} Transición al medio juego: ${line.plans.transicionMedioJuego}`,
      );
    }
  };

  useEffect(() => {
    speechNarrator.stop();
    if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
      if (currentPly) {
        speechNarrator.speakPly(currentPly, step, false);
      } else if (isPlanWhiteSlide) {
        speechNarrator.speakText(`El plan de las Blancas. ${line.plans.planesBlancas[0]}`);
      } else if (isPlanBlackSlide) {
        speechNarrator.speakText(`Tu plan con Negras. ${line.plans.planesNegras[0]}`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="fixed inset-0 z-50 bg-[var(--page)] flex flex-col">
      {/* Top Bar matching Lotus Explicaciones */}
      <div className="max-w-[680px] w-full mx-auto px-3 pt-3 pb-2 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="w-9" />
          <div className="text-center">
            <h2 className="text-base font-black">Explicaciones</h2>
            <p className="text-[11px] text-[var(--ink-50)]">
              {line.shortName} · {isPlanSlide ? 'El plan estratégico' : `Jugada ${step + 1} de ${line.plies.length}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              onClose();
            }}
            className="w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--ink-70)] hover:text-[var(--ink)]"
            aria-label="Cerrar explicaciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orange Lotus progress bar (turns green on final Plan slides!) */}
        <div className="w-full h-1.5 rounded-full bg-[var(--inset)] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              isPlanSlide ? 'bg-[#42C946]' : 'bg-[#FF8500]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Eval + Voice button row */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <span className="font-semibold text-[var(--ink-70)]">
            Evaluación:{' '}
            <strong className="num-t text-[var(--ink)]">
              {formatEval(currentPly ? currentPly.evalCp : line.plies[line.plies.length - 1].evalCp)}
            </strong>
          </span>

          {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
            <button
              type="button"
              onClick={speakCurrentSlide}
              className={`px-3 py-1 rounded-xl text-xs font-black inline-flex items-center gap-1.5 transition ${
                isSpeaking ? 'bg-[#FF6600] text-white' : 'lotus-btn-peach'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isSpeaking ? 'Parar voz' : 'Escuchar'}
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Middle: Board + Glued Explanation Panel */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="max-w-[680px] mx-auto space-y-0">
          <div className="max-w-[440px] mx-auto">
            <ChessBoard
              fen={boardPos.fen}
              orientation={line.color}
              interactive={false}
              lastMove={boardPos.lastMove}
              arrows={arrows}
              onMove={() => {}}
              maxWidthClass="max-w-[440px]"
            />
          </div>

          {/* Glued Explanation Card (Green header for "El plan", clean neutral card for plies) */}
          <div className="mt-2">
            {currentPly ? (
              <div className="lotus-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-black num-t ${
                      step % 2 === 0
                        ? 'bg-[#f5f2ec] text-[#111820] border border-[var(--border-strong)]'
                        : 'bg-[#1a2229] text-[#f6f4f1]'
                    }`}
                  >
                    {formatMoveNumber(step)} {toSpanishSan(currentPly.san)}
                  </span>
                  <span className="text-xs font-bold text-[var(--ink-50)]">
                    {step % 2 === 0 ? 'Jugada de las Blancas' : 'Jugada de las Negras'}
                  </span>
                </div>

                <p className="text-sm font-semibold leading-relaxed text-[var(--ink)]">
                  {currentPly.narracion}
                </p>

                <div className="space-y-1.5">
                  <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2 text-xs">
                    <Compass className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-black text-[#2563EB]">Sentido: </span>
                      <span className="text-[var(--ink-70)]">{currentPly.sentido}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2 text-xs">
                    <ShieldAlert className="w-4 h-4 text-[#C6283B] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-black text-[#C6283B]">Amenaza: </span>
                      <span className="text-[var(--ink-70)]">{currentPly.amenaza}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2 text-xs">
                    <Target className="w-4 h-4 text-[#2F8D1B] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-black text-[#2F8D1B]">Intención: </span>
                      <span className="text-[var(--ink-70)]">{currentPly.intencion}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : isPlanWhiteSlide ? (
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#38BA3C]/30">
                <div className="bg-gradient-to-r from-[#2FA934] to-[#46CE4B] text-white px-4 py-2.5 flex items-center gap-2 font-black text-sm">
                  <Sparkles className="w-4 h-4" />
                  El plan · Estructura y objetivo de las Blancas
                </div>
                <div className="bg-[var(--surface)] p-4 space-y-3 text-xs sm:text-sm">
                  <p className="text-[var(--ink)] font-medium leading-relaxed">
                    <strong>Estructura:</strong> {line.plans.estructuraPeones}
                  </p>
                  <div className="space-y-1.5">
                    <div className="text-xs font-black uppercase text-[var(--ink-50)]">
                      ♔ Planes estratégicos de las Blancas
                    </div>
                    {line.plans.planesBlancas.map((p, i) => (
                      <div key={i} className="rounded-xl bg-[var(--inset)] px-3 py-2 text-xs text-[var(--ink-70)]">
                        <strong>{i + 1}.</strong> {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden shadow-md border border-[#38BA3C]/30">
                <div className="bg-gradient-to-r from-[#2FA934] to-[#46CE4B] text-white px-4 py-2.5 flex items-center gap-2 font-black text-sm">
                  <Sparkles className="w-4 h-4" />
                  El plan · Tu estrategia con Negras y medio juego
                </div>
                <div className="bg-[var(--surface)] p-4 space-y-3 text-xs sm:text-sm">
                  <div className="space-y-1.5">
                    <div className="text-xs font-black uppercase text-[#FF6600]">
                      ♚ Planes estratégicos de las Negras
                    </div>
                    {line.plans.planesNegras.map((p, i) => (
                      <div key={i} className="rounded-xl bg-[var(--inset)] px-3 py-2 text-xs text-[var(--ink-70)]">
                        <strong>{i + 1}.</strong> {p}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-[var(--ink-70)] leading-relaxed pt-1 border-t border-[var(--border)]">
                    <strong className="text-[#2F8D1B]">Transición al medio juego:</strong>{' '}
                    {line.plans.transicionMedioJuego}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Sticky Lotus Bar: ← Back + Orange "Continuar" (always manual!) */}
      <div className="border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md px-3 py-3 pb-safe">
        <div className="max-w-[680px] mx-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="w-12 h-12 rounded-2xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] disabled:opacity-35 transition active:scale-95 shrink-0"
            aria-label="Jugada anterior"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (step < totalSteps - 1) {
                setStep((s) => s + 1);
              } else {
                speechNarrator.stop();
                onClose();
              }
            }}
            className={`flex-1 h-12 rounded-2xl text-sm font-black transition active:scale-98 ${
              step === totalSteps - 1
                ? 'bg-[#42C946] text-white shadow-md'
                : 'lotus-btn-orange'
            }`}
          >
            {step === totalSteps - 1 ? 'Terminar explicaciones' : 'Continuar'}
          </button>
        </div>
      </div>
    </div>
  );
}
