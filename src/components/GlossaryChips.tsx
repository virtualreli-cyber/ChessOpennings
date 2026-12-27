import { useMemo, useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { findGlossaryTermsInText } from '../engine/chessGlossary';

interface GlossaryChipsProps {
  /** Combined Spanish text currently visible in the explanation card */
  text: string;
  /** Visual variant: 'light' on normal cards, 'onGreen' on green Plan slides */
  variant?: 'light' | 'onGreen';
}

/**
 * Automatically detects chess terminology inside any explanation and surfaces
 * clean, non-intrusive tappable chips ("¿Qué es clavada?") so beginners & amateurs
 * never get stuck on unexplained jargon.
 */
export function GlossaryChips({ text, variant = 'light' }: GlossaryChipsProps) {
  const terms = useMemo(() => findGlossaryTermsInText(text, 4), [text]);
  const [openKey, setOpenKey] = useState<string | null>(null);

  if (terms.length === 0) return null;

  const activeTerm = terms.find((t) => t.key === openKey) ?? null;

  return (
    <div className="space-y-1.5 pt-1">
      <div className="flex flex-wrap items-center gap-1">
        {terms.map((t) => {
          const selected = t.key === openKey;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setOpenKey(selected ? null : t.key)}
              className={`px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 transition ${
                variant === 'onGreen'
                  ? selected
                    ? 'bg-white text-[#1E7E22]'
                    : 'bg-white/20 text-white hover:bg-white/30'
                  : selected
                    ? 'bg-[#1E62D0] text-white'
                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-70)] hover:border-[#1E62D0]'
              }`}
            >
              <HelpCircle className="w-2.5 h-2.5 shrink-0" />
              <span>¿{t.label}?</span>
            </button>
          );
        })}
      </div>

      {activeTerm && (
        <div
          className={`rounded-xl px-3 py-2.5 text-[13.5px] leading-relaxed flex items-start justify-between gap-2 ${
            variant === 'onGreen'
              ? 'bg-black/25 text-white border border-white/25'
              : 'bg-[#1E62D0]/10 border border-[#1E62D0]/25 text-[var(--ink)]'
          }`}
        >
          <div>
            <strong className={variant === 'onGreen' ? 'text-amber-200' : 'text-[#1E62D0]'}>
              {activeTerm.label}:{' '}
            </strong>
            <span>{activeTerm.plainExplanation}</span>
          </div>
          <button
            type="button"
            onClick={() => setOpenKey(null)}
            className="p-0.5 rounded opacity-75 hover:opacity-100 shrink-0"
            aria-label="Cerrar glosario"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
