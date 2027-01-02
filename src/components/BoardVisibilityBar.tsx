import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import type { BoardVisibilityMode } from './ChessBoard';

interface BoardVisibilityBarProps {
  mode: BoardVisibilityMode;
  onChange: (mode: BoardVisibilityMode) => void;
  onPeekChange?: (peeking: boolean) => void;
}

const MODES: Array<{ id: BoardVisibilityMode; label: string }> = [
  { id: 'full', label: 'Normal' },
  { id: 'faded', label: 'Atenuado' },
  { id: 'disks', label: 'Discos' },
  { id: 'empty', label: 'Vacío' },
  { id: 'blind', label: 'Ciego' },
];

/**
 * Compact single-row gradual board visibility selector (Full → Faded → Disks → Empty → Blind)
 * inspired by progressive blindfold training. Includes a temporary "Espiar" button when obscured.
 */
export function BoardVisibilityBar({
  mode,
  onChange,
  onPeekChange,
}: BoardVisibilityBarProps) {
  const [peeking, setPeeking] = useState(false);
  const peekTimerRef = useRef<number | null>(null);

  const clearPeekTimer = () => {
    if (peekTimerRef.current) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearPeekTimer();
  }, []);

  const setPeek = (next: boolean) => {
    clearPeekTimer();
    setPeeking(next);
    onPeekChange?.(next);
  };

  const triggerTimedPeek = () => {
    setPeek(true);
    peekTimerRef.current = window.setTimeout(() => {
      setPeeking(false);
      onPeekChange?.(false);
      peekTimerRef.current = null;
    }, 2000);
  };

  return (
    <div className="flex items-center justify-between gap-1.5 w-full">
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0">
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setPeek(false);
                onChange(m.id);
              }}
              className={`px-2 py-1 rounded-lg text-[10.5px] font-black whitespace-nowrap border transition shrink-0 ${
                active
                  ? 'bg-[#4F46E5] text-white border-transparent shadow-xs'
                  : 'bg-[var(--surface)] text-[var(--ink-50)] border-[var(--border)] hover:text-[var(--ink)]'
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {mode !== 'full' && (
        <button
          type="button"
          onClick={triggerTimedPeek}
          className={`shrink-0 px-2.5 py-1 rounded-lg text-[10.5px] font-black inline-flex items-center gap-1 border transition ${
            peeking
              ? 'bg-[#FF6600] text-white border-transparent'
              : 'lotus-btn-peach border-transparent'
          }`}
          title="Toca para espiar el tablero 2 segundos"
        >
          <Eye className="w-3 h-3" />
          {peeking ? 'Viendo…' : 'Espiar'}
        </button>
      )}
    </div>
  );
}
