import { useMemo, useState } from 'react';
import { BookmarkPlus, Sparkles, X } from 'lucide-react';
import {
  formatMovesPreviewSpanish,
  parsePgnToMoves,
  suggestCustomLineName,
} from '../engine/customLines';
import { findRepertoireById } from '../data/openings/repertoires';
import { useBackHandler } from '../engine/backNavigation';
import {
  resolveAiProvider,
  type AppSettings,
  type PieceColor,
  type UserCustomLine,
} from '../types/chess';

interface SaveCustomLineModalProps {
  /** Pre-loaded sequence from move 0 (optional if allowPgnPaste is true) */
  moves?: Array<{ san: string; evalCp: number }>;
  allowPgnPaste?: boolean;
  defaultColor: PieceColor;
  defaultRepertoireId?: string;
  origin: UserCustomLine['origin'];
  baseLineId?: string;
  /** Default cut length (plies) when importing a full game */
  initialCutPlies?: number;
  settings: AppSettings;
  onSaved: (saved: UserCustomLine, trainNow: boolean) => Promise<void> | void;
  onClose: () => void;
}

/**
 * Unified modal to save a personal opening line from:
 * - Any point in the Opening Tree (derived, trap, or «¿Y si...?» Stockfish branch)
 * - Creating from move 0
 * - Importing a real game (Lichess/Chess.com / «Mi juego» / «Analizar») with a move-cut slider
 * - Pasting a short PGN (accepts both Spanish and English SAN)
 */
export function SaveCustomLineModal({
  moves: propMoves = [],
  allowPgnPaste = false,
  defaultColor,
  defaultRepertoireId,
  origin,
  baseLineId,
  initialCutPlies,
  settings,
  onSaved,
  onClose,
}: SaveCustomLineModalProps) {
  useBackHandler(true, onClose);

  const [pgnText, setPgnText] = useState('');
  const [color, setColor] = useState<PieceColor>(defaultColor);

  const parsedPgn = useMemo(
    () => (allowPgnPaste ? parsePgnToMoves(pgnText, 30) : { moves: propMoves }),
    [allowPgnPaste, pgnText, propMoves],
  );
  const availableMoves = allowPgnPaste ? parsedPgn.moves : propMoves;
  const maxPlies = Math.min(30, availableMoves.length);

  const [cutPlies, setCutPlies] = useState<number>(() => {
    if (origin === 'imported_game' && propMoves.length > 0) {
      const def = initialCutPlies ?? Math.min(18, propMoves.length);
      return Math.max(2, Math.min(30, Math.min(def, propMoves.length)));
    }
    return Math.max(2, Math.min(30, propMoves.length));
  });

  const effectiveCut =
    origin === 'imported_game' && maxPlies >= 2
      ? Math.max(2, Math.min(cutPlies, maxPlies))
      : maxPlies;
  const finalMoves = useMemo(
    () => availableMoves.slice(0, effectiveCut),
    [availableMoves, effectiveCut],
  );

  const linkedRep =
    defaultRepertoireId && !defaultRepertoireId.startsWith('custom-')
      ? findRepertoireById(defaultRepertoireId)
      : undefined;

  const [targetRepId, setTargetRepId] = useState<string>(
    linkedRep ? linkedRep.id : defaultColor === 'w' ? 'custom-white' : 'custom-black',
  );
  const [name, setName] = useState<string>(() =>
    suggestCustomLineName(
      finalMoves.length > 0 ? finalMoves : propMoves.slice(0, 8),
      linkedRep?.name,
    ),
  );
  const [saving, setSaving] = useState(false);

  const geminiActive =
    resolveAiProvider(settings) === 'gemini' && Boolean(settings.geminiApiKey?.trim());

  const hasColorMove = finalMoves.some((_, i) =>
    color === 'w' ? i % 2 === 0 : i % 2 !== 0,
  );
  const canSave = finalMoves.length >= 2 && hasColorMove && name.trim().length > 0 && !saving;

  const handleConfirm = async (trainNow: boolean) => {
    if (!canSave) return;
    setSaving(true);
    try {
      const now = Date.now();
      const trimmedName = name.trim();
      const resolvedRepId =
        targetRepId === 'custom'
          ? color === 'w'
            ? 'custom-white'
            : 'custom-black'
          : targetRepId;

      const customLine: UserCustomLine = {
        id: `usr-${now}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmedName,
        shortName: trimmedName,
        color,
        repertoireId: resolvedRepId,
        origin,
        ...(baseLineId ? { baseLineId } : {}),
        moves: finalMoves,
        createdAt: now,
        updatedAt: now,
      };
      await onSaved(customLine, trainNow);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        className="lotus-card rounded-3xl w-full max-w-[460px] max-h-[90dvh] overflow-y-auto p-4 space-y-3.5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-black flex items-center gap-1.5">
              <BookmarkPlus className="w-4 h-4 text-[#FF6600]" />
              {allowPgnPaste ? 'Importar línea desde PGN' : 'Guardar línea propia'}
            </h3>
            <p className="text-[11px] text-[var(--ink-50)]">
              Se guarda solo para ti (y en tu cuenta si sincronizas con Google).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Optional PGN Paste Input */}
        {allowPgnPaste && (
          <div className="space-y-1">
            <label className="text-[11px] font-black text-[var(--ink-70)]">
              Pega las jugadas (acepta notación española o inglesa)
            </label>
            <textarea
              value={pgnText}
              onChange={(e) => setPgnText(e.target.value)}
              rows={4}
              placeholder="Ej.: 1.e4 c5 2.Cf3 d6 3.d4 cxd4 4.Cxd4 Cf6 5.Cc3 a6"
              className="w-full rounded-xl bg-[var(--inset)] border border-[var(--border)] px-3 py-2 text-xs font-mono outline-none focus:border-[#FF6600]"
            />
            {parsedPgn.error && pgnText.trim().length > 0 && (
              <p className="text-[11px] font-semibold text-[#C2410C] dark:text-amber-300">
                {parsedPgn.error}
              </p>
            )}
          </div>
        )}

        {/* Cut slider when saving from a full imported game */}
        {origin === 'imported_game' && maxPlies > 2 && (
          <div className="space-y-1.5 rounded-xl bg-[var(--inset)]/70 p-3">
            <div className="flex items-center justify-between text-[11px] font-black">
              <span>Guardar desde jugada 0 hasta:</span>
              <span className="text-[#FF6600] num-t">
                Jugada {Math.ceil(effectiveCut / 2)} ({effectiveCut} semijug.)
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={maxPlies}
              step={1}
              value={effectiveCut}
              onChange={(e) => setCutPlies(Number(e.target.value))}
              className="w-full accent-[#FF6600]"
            />
          </div>
        )}

        {/* Live Spanish Moves Preview */}
        {finalMoves.length >= 2 && (
          <div className="rounded-xl bg-[var(--banner)] px-3 py-2 text-xs font-mono leading-relaxed text-[var(--ink)]">
            <div className="text-[10px] font-sans font-black uppercase tracking-wider text-[var(--ink-50)] mb-0.5">
              Secuencia ({finalMoves.length} semijugadas)
            </div>
            {formatMovesPreviewSpanish(finalMoves, 30)}
          </div>
        )}

        {/* Name Input */}
        <div className="space-y-1">
          <label className="text-[11px] font-black text-[var(--ink-70)]">
            Nombre de tu línea
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            placeholder="Ej.: Mi trampa contra la Italiana"
            className="w-full rounded-xl bg-[var(--inset)] border border-[var(--border)] px-3 py-2 text-xs font-semibold outline-none focus:border-[#FF6600]"
          />
        </div>

        {/* Color Selector */}
        <div className="space-y-1">
          <div className="text-[11px] font-black text-[var(--ink-70)]">
            Entrenar jugando con:
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'w', label: '♔ Blancas' },
                { id: 'b', label: '♚ Negras' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setColor(opt.id);
                  if (!linkedRep) {
                    setTargetRepId(opt.id === 'w' ? 'custom-white' : 'custom-black');
                  }
                }}
                className={`py-2 rounded-xl text-xs font-black border transition ${
                  color === opt.id
                    ? 'bg-[#FF6600] text-white border-transparent'
                    : 'bg-[var(--inset)]/60 text-[var(--ink-70)] border-[var(--border)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Where to store selector */}
        {linkedRep && (
          <div className="space-y-1">
            <div className="text-[11px] font-black text-[var(--ink-70)]">Dónde guardarla:</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setTargetRepId(linkedRep.id)}
                className={`py-2 px-2 rounded-xl text-[11px] font-black border transition ${
                  targetRepId === linkedRep.id
                    ? 'bg-[var(--orange-soft)] border-[#FF6600] text-[#FF6600]'
                    : 'bg-[var(--inset)]/60 border-[var(--border)] text-[var(--ink-70)]'
                }`}
              >
                En {linkedRep.name}
              </button>
              <button
                type="button"
                onClick={() => setTargetRepId('custom')}
                className={`py-2 px-2 rounded-xl text-[11px] font-black border transition ${
                  targetRepId === 'custom'
                    ? 'bg-[var(--orange-soft)] border-[#FF6600] text-[#FF6600]'
                    : 'bg-[var(--inset)]/60 border-[var(--border)] text-[var(--ink-70)]'
                }`}
              >
                Solo en «Mis líneas»
              </button>
            </div>
          </div>
        )}

        {/* Narration hint */}
        <div className="rounded-xl bg-[#2563EB]/8 border border-[#2563EB]/20 px-3 py-2 text-[11px] text-[var(--ink-70)] flex items-start gap-2 leading-snug">
          <Sparkles className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
          <span>
            {geminiActive
              ? 'Las jugadas comunes heredan la teoría curada y Gemini narrará las nuevas automáticamente en segundo plano.'
              : 'Las jugadas comunes heredan la teoría curada. Si activas Gemini en Ajustes podrás narrar las jugadas nuevas cuando quieras.'}
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            disabled={!canSave}
            onClick={() => void handleConfirm(false)}
            className="h-11 rounded-2xl bg-[var(--inset)] text-xs font-black text-[var(--ink)] disabled:opacity-40"
          >
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
          <button
            type="button"
            disabled={!canSave}
            onClick={() => void handleConfirm(true)}
            className="h-11 rounded-2xl lotus-btn-orange text-xs font-black disabled:opacity-40"
          >
            Guardar y entrenar
          </button>
        </div>
      </div>
    </div>
  );
}
