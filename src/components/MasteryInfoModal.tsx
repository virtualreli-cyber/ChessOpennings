import { Calendar, Flame, Star, TrendingDown, X } from 'lucide-react';
import { useBackHandler } from '../engine/backNavigation';

export interface MasteryInfoTarget {
  label: string;
  steps: number;
  needsReview?: boolean;
  decayedSteps?: number;
  cappedToday?: boolean;
  consecutiveDays?: number;
}

interface MasteryInfoModalProps {
  target: MasteryInfoTarget;
  onClose: () => void;
}

/**
 * Compact static popover/modal explaining the Lotus 0/10 -> 10/10 mastery system
 * triggered ONLY when tapping a mastery ring/icon.
 */
export function MasteryInfoModal({ target, onClose }: MasteryInfoModalProps) {
  useBackHandler(true, onClose);
  const circumference = 2 * Math.PI * 32;
  const filled = (Math.max(0, Math.min(10, target.steps)) / 10) * circumference;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 overscroll-none"
      onClick={onClose}
    >
      <div
        className="lotus-card max-w-[380px] w-full rounded-3xl p-5 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-black uppercase tracking-wider text-[#FF6600]">
              Nivel de dominio
            </div>
            <h3 className="text-base font-black leading-snug break-words mt-0.5">{target.label}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[var(--inset)] flex items-center justify-center text-[var(--ink-70)] shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 bg-[var(--inset)] rounded-2xl p-3.5">
          <div className="relative w-18 h-18 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 76 76" className="w-full h-full -rotate-90">
              <circle cx="38" cy="38" r="32" fill="none" stroke="var(--border-strong)" strokeWidth="6" />
              {target.steps > 0 && (
                <circle
                  cx="38"
                  cy="38"
                  r="32"
                  fill="none"
                  stroke={target.needsReview ? '#FF6600' : '#42C946'}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${filled} ${circumference}`}
                />
              )}
            </svg>
            <span className="absolute text-base font-black num-t">
              {target.steps}/10
            </span>
          </div>

          <div className="text-xs text-[var(--ink-70)] space-y-1">
            {target.steps === 0 ? (
              <p>Aún no has completado este bloque. Al terminarlo subirás a <strong>2/10</strong>.</p>
            ) : target.needsReview ? (
              <p className="text-[#FF6600] font-bold">
                Pendiente de repaso
                {target.decayedSteps && target.decayedSteps > 0
                  ? ` (-${target.decayedSteps} por inactividad)`
                  : ''}
                . Repásalo para recuperar y subir tu dominio.
              </p>
            ) : target.cappedToday ? (
              <p>
                Ya has sumado dominio hoy. Vuelve <strong>mañana</strong> para subir otro escalón (+2/10).
              </p>
            ) : (
              <p>
                Dominio activo{target.consecutiveDays ? ` (${target.consecutiveDays} días consolidados)` : ''}.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2 text-xs text-[var(--ink-70)]">
          <div className="flex items-start gap-2.5">
            <Star className="w-4 h-4 text-[#42C946] shrink-0 mt-0.5 fill-current" />
            <span>
              <strong>Día 1 (2/10):</strong> se desbloquea al completar la línea y su mini-test.
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span>
              <strong>Crece en días distintos:</strong> cada nuevo día repasado sin fallos suma <strong>+2/10</strong> hasta alcanzar <strong>10/10</strong>.
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <TrendingDown className="w-4 h-4 text-[#FF6600] shrink-0 mt-0.5" />
            <span>
              <strong>Curva de olvido:</strong> si pasan días sin repasar, el anillo pasa a naranja y baja gradualmente hasta que lo refresques.
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-2xl lotus-btn-orange text-xs font-black inline-flex items-center justify-center gap-1.5"
        >
          <Flame className="w-3.5 h-3.5 fill-current" />
          Entendido
        </button>
      </div>
    </div>
  );
}
