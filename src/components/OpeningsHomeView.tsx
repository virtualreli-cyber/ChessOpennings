import { useMemo } from 'react';
import { Lock, Plus, Sparkles } from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { CARO_KANN_REPERTOIRE } from '../data/openings/caroKann';
import { getPositionAtPly } from '../engine/chessNotation';
import { computeEffectiveMastery } from '../engine/srsEngine';
import type { ChunkProgress, OpeningLine } from '../types/chess';

interface OpeningsHomeViewProps {
  progressMap: Map<string, ChunkProgress>;
  onOpenCaroKannCourse: (initialLineId?: string) => void;
  onLaunchQuickMastery: () => void;
}

const UPCOMING_WHITE = [
  {
    id: 'london',
    name: 'Sistema Londres',
    fen: 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR b KQkq - 0 3',
    lastMove: ['c1', 'f4'] as [string, string],
  },
  {
    id: 'italian',
    name: 'Italiana',
    fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
    lastMove: ['f1', 'c4'] as [string, string],
  },
  {
    id: 'queens-gambit',
    name: 'Gambito de Dama',
    fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2',
    lastMove: ['c2', 'c4'] as [string, string],
  },
];

/**
 * Exact Lotus Chess Openings Home Screen (from video 23.27.45 row 1, minus Christmas banner!):
 * Clean "Negras" and "Blancas" horizontal miniature-board card shelves.
 */
export function OpeningsHomeView({
  progressMap,
  onOpenCaroKannCourse,
  onLaunchQuickMastery,
}: OpeningsHomeViewProps) {
  const nowMs = Date.now();

  const caroStats = useMemo(() => {
    let totalSteps = 0;
    let totalChunks = 0;
    let needsReview = 0;
    for (const line of CARO_KANN_REPERTOIRE.lines) {
      for (const c of line.chunks) {
        totalChunks += 1;
        const eff = computeEffectiveMastery(progressMap.get(c.id), nowMs);
        totalSteps += eff.steps;
        if (eff.needsReview) needsReview += 1;
      }
    }
    return {
      avgSteps: Math.round(totalSteps / Math.max(1, totalChunks)),
      needsReview,
    };
  }, [progressMap, nowMs]);

  const caroMainPreview = getPositionAtPly(CARO_KANN_REPERTOIRE.lines[1].plies, 4);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-24 space-y-5">
      {/* Section: NEGRAS (Active Caro-Kann Repertoire + Quick Line Cards) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-base font-black tracking-tight">Negras</h2>
          <button
            type="button"
            onClick={onLaunchQuickMastery}
            className="text-xs font-black text-[#FF6600] inline-flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Mejora tu dominio
          </button>
        </div>

        {/* Horizontal Lotus Card Shelf */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {/* Primary Caro-Kann Repertoire Card */}
          <button
            type="button"
            onClick={() => onOpenCaroKannCourse()}
            className="w-[154px] shrink-0 lotus-card rounded-2xl p-2.5 text-center space-y-2 border-2 border-[#FF6600]/80 hover:border-[#FF6600] transition active:scale-98"
          >
            <div className="flex items-center justify-between text-[10px] font-black">
              <span className="px-1.5 py-0.5 rounded bg-[var(--orange-soft)] text-[#FF6600]">
                7 líneas
              </span>
              <span className="num-t text-[#2F8D1B]">{caroStats.avgSteps}/10</span>
            </div>
            <div className="text-sm font-black truncate">Caro-Kann</div>
            <MiniBoardPreview
              fen={caroMainPreview.fen}
              orientation="b"
              lastMove={caroMainPreview.lastMove}
            />
          </button>

          {/* Direct access cards for the 7 ordered Caro-Kann lines */}
          {CARO_KANN_REPERTOIRE.lines.map((line: OpeningLine) => {
            const prev = getPositionAtPly(line.plies, line.previewPly ?? 10);
            return (
              <button
                key={line.id}
                type="button"
                onClick={() => onOpenCaroKannCourse(line.id)}
                className="w-[144px] shrink-0 lotus-card rounded-2xl p-2.5 text-center space-y-2 hover:border-[#FF6600] transition active:scale-98"
              >
                <div className="flex items-center justify-between text-[10px] font-bold text-[var(--ink-50)]">
                  <span>Niv. {line.difficultyOrder}</span>
                  <span>{line.eco}</span>
                </div>
                <div className="text-xs font-black truncate">{line.shortName}</div>
                <MiniBoardPreview
                  fen={prev.fen}
                  orientation="b"
                  lastMove={prev.lastMove}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Section: BLANCAS (Lotus Shelf — upcoming repertoires) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-base font-black tracking-tight">Blancas</h2>
          <span className="text-[11px] font-semibold text-[var(--ink-50)]">
            Próximas aperturas
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {UPCOMING_WHITE.map((item) => (
            <div
              key={item.id}
              className="w-[144px] shrink-0 lotus-card rounded-2xl p-2.5 text-center space-y-2 opacity-75"
            >
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-[var(--ink-50)]">
                <Lock className="w-3 h-3" />
                Próximamente
              </div>
              <div className="text-xs font-black truncate">{item.name}</div>
              <MiniBoardPreview
                fen={item.fen}
                orientation="w"
                lastMove={item.lastMove}
              />
            </div>
          ))}

          {/* Exact Lotus "+ Añadir apertura" placeholder card */}
          <button
            type="button"
            onClick={() => onOpenCaroKannCourse()}
            className="w-[144px] shrink-0 lotus-card rounded-2xl p-3 flex flex-col items-center justify-center gap-2 text-center hover:border-[#FF6600] transition"
          >
            <div className="text-xs font-black text-[var(--ink-70)]">Explorar curso</div>
            <div className="w-12 h-12 rounded-2xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)]">
              <Plus className="w-6 h-6" />
            </div>
            <div className="text-[10px] text-[var(--ink-50)]">Caro-Kann completo</div>
          </button>
        </div>
      </section>
    </div>
  );
}
