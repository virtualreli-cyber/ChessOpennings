import { useMemo, useState } from 'react';
import { GitBranch, Search, Sparkles, Cpu } from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { OpeningTreeClassModal } from './OpeningTreeClassModal';
import { ALL_REPERTOIRES } from '../data/openings/repertoires';
import { getPositionAtPly } from '../engine/chessNotation';
import type { AppSettings, OpeningLine, OpeningRepertoire } from '../types/chess';

interface OpeningTreeHubViewProps {
  settings: AppSettings;
  onPracticeLine: (line: OpeningLine) => void;
  onOpenSettings: () => void;
}

const previewCache = new Map<string, { fen: string; lastMove?: [string, string] }>();

function getOpeningPreview(rep: OpeningRepertoire) {
  const cached = previewCache.get(rep.id);
  if (cached) return cached;
  const moves = rep.lines[0].rawMoves ?? rep.lines[0].plies;
  const pos = getPositionAtPly(moves, Math.min(4, moves.length));
  previewCache.set(rep.id, pos);
  return pos;
}

/**
 * Dedicated separate section ("Árbol") to explore ALL 32 openings as interactive
 * trunk → fork → trap → recursive Stockfish 19 «¿Y si...?» classes without altering
 * the classic Lotus line trainer.
 */
export function OpeningTreeHubView({
  settings,
  onPracticeLine,
  onOpenSettings,
}: OpeningTreeHubViewProps) {
  const [colorFilter, setColorFilter] = useState<'all' | 'w' | 'b'>('all');
  const [search, setSearch] = useState('');
  const [selectedRep, setSelectedRep] = useState<OpeningRepertoire | null>(null);

  const hasGroq = Boolean(settings.groqApiKey?.trim());

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_REPERTOIRES.filter((r) => {
      if (colorFilter !== 'all' && r.color !== colorFilter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.ecoRange.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q)
      );
    });
  }, [colorFilter, search]);

  const whiteCount = useMemo(() => ALL_REPERTOIRES.filter((r) => r.color === 'w').length, []);
  const blackCount = useMemo(() => ALL_REPERTOIRES.filter((r) => r.color === 'b').length, []);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-2.5 pb-24 space-y-3">
      {/* Intro Hero Card */}
      <div className="lotus-card rounded-2xl p-4 space-y-2 border-l-4 border-l-[#FF6600]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-black flex items-center gap-1.5">
              <GitBranch className="w-4 h-4 text-[#FF6600]" />
              Clase en árbol (estilo Luisón)
            </h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug mt-0.5">
              Empieza desde el tronco común, recorre cada bifurcación y celada, y{' '}
              <strong>mueve cualquier pieza libremente</strong> para ver qué responde Stockfish 19.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black transition ${
            hasGroq
              ? 'bg-[#38BA3C]/12 text-[#2F8D1B]'
              : 'bg-[var(--inset)] text-[var(--ink-70)] hover:text-[#FF6600]'
          }`}
        >
          {hasGroq ? (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              Coach IA Groq activo (con respaldo Stockfish offline)
            </>
          ) : (
            <>
              <Cpu className="w-3.5 h-3.5 text-[#2563EB]" />
              Stockfish 19 Offline · Añadir IA Groq opcional →
            </>
          )}
        </button>
      </div>

      {/* Filter Pills + Search */}
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: 'all', label: `Todas (${ALL_REPERTOIRES.length})` },
              { id: 'w', label: `Blancas (${whiteCount})` },
              { id: 'b', label: `Negras (${blackCount})` },
            ] as const
          ).map((f) => {
            const active = colorFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setColorFilter(f.id)}
                className={`py-2 rounded-xl text-xs font-black border transition ${
                  active
                    ? 'bg-[#FF6600] text-white border-transparent'
                    : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[var(--ink-50)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar apertura (Francesa, Italiana, Caro-Kann, ECO…)"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-semibold outline-none focus:border-[#FF6600]"
          />
        </div>
      </div>

      {/* Openings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filtered.map((rep) => {
          const preview = getOpeningPreview(rep);
          return (
            <button
              key={rep.id}
              type="button"
              onClick={() => setSelectedRep(rep)}
              className="lotus-card rounded-2xl p-2.5 flex items-center gap-3 text-left hover:border-[#FF6600]/50 active:scale-[0.99] transition"
            >
              <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden border border-[var(--border)]">
                <MiniBoardPreview
                  fen={preview.fen}
                  orientation={rep.color}
                  lastMove={preview.lastMove}
                />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-[13px] font-black leading-tight text-[var(--ink)]">
                  {rep.name}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold">
                  <span
                    className={`px-1.5 py-0.5 rounded-md ${
                      rep.color === 'w'
                        ? 'bg-[var(--inset)] text-[var(--ink)]'
                        : 'bg-[#1E293B] text-white'
                    }`}
                  >
                    {rep.color === 'w' ? 'Blancas' : 'Negras'}
                  </span>
                  <span className="text-[var(--ink-50)]">{rep.ecoRange}</span>
                  <span className="text-[#FF6600]">{rep.lines.length} líneas</span>
                </div>
                <p className="text-[11px] text-[var(--ink-50)] line-clamp-1">
                  {rep.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="lotus-card rounded-2xl p-6 text-center text-xs font-bold text-[var(--ink-50)]">
          No hay aperturas que coincidan con «{search}».
        </div>
      )}

      {selectedRep && (
        <OpeningTreeClassModal
          repertoire={selectedRep}
          settings={settings}
          onClose={() => setSelectedRep(null)}
          onPracticeLine={(line) => {
            setSelectedRep(null);
            onPracticeLine(line);
          }}
        />
      )}
    </div>
  );
}
