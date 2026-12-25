import { Sparkles } from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { BLACK_REPERTOIRES, WHITE_REPERTOIRES } from '../data/openings/repertoires';
import { getPositionAtPly } from '../engine/chessNotation';
import { computeEffectiveMastery } from '../engine/srsEngine';
import type { ChunkProgress, OpeningRepertoire } from '../types/chess';

interface OpeningsHomeViewProps {
  progressMap: Map<string, ChunkProgress>;
  onOpenRepertoire: (repertoireId: string) => void;
  onLaunchQuickMastery: () => void;
}

const COVER_PLY_BY_OPENING: Record<string, number> = {
  italian: 5, // 1.e4 e5 2.Nf3 Nc6 3.Bc4
  spanish: 5, // 1.e4 e5 2.Nf3 Nc6 3.Bb5
  london: 3,  // 1.d4 d5 2.Bf4
  'caro-kann': 4, // 1.e4 c6 2.d4 d5
  sicilian: 2, // 1.e4 c5
  french: 4, // 1.e4 e6 2.d4 d5
};

function computeRepertoireMastery(
  rep: OpeningRepertoire,
  progressMap: Map<string, ChunkProgress>,
  nowMs: number,
): { avgSteps: number; needsReview: boolean } {
  let sum = 0;
  let total = 0;
  let needsReview = false;
  for (const line of rep.lines) {
    for (const c of line.chunks) {
      total += 1;
      const eff = computeEffectiveMastery(progressMap.get(c.id), nowMs);
      sum += eff.steps;
      if (eff.needsReview) needsReview = true;
    }
  }
  return { avgSteps: Math.round(sum / Math.max(1, total)), needsReview };
}

/**
 * Exact Lotus Chess Openings Home Screen (Blancas & Negras carousels):
 * Displays ONLY general openings (never sub-lines), each with crisp solid SVG pieces!
 */
export function OpeningsHomeView({
  progressMap,
  onOpenRepertoire,
  onLaunchQuickMastery,
}: OpeningsHomeViewProps) {
  const nowMs = Date.now();

  const renderCard = (rep: OpeningRepertoire) => {
    const coverPly = COVER_PLY_BY_OPENING[rep.id] ?? 4;
    const preview = getPositionAtPly(rep.lines[0].plies, coverPly);
    const stats = computeRepertoireMastery(rep, progressMap, nowMs);
    const shortTitle = rep.name
      .replace(/^Apertura\s+/i, '')
      .replace(/^Defensa\s+/i, '')
      .replace(/^Sistema\s+/i, 'Londres · ')
      .replace(/^Londres · Londres$/i, 'Sistema Londres');

    return (
      <button
        key={rep.id}
        type="button"
        onClick={() => onOpenRepertoire(rep.id)}
        className="w-[152px] sm:w-[172px] shrink-0 lotus-card rounded-2xl p-2.5 text-center space-y-2 hover:border-[#FF6600] transition active:scale-98"
      >
        <div className="flex items-center justify-between text-[10px] font-black">
          <span className="px-1.5 py-0.5 rounded bg-[var(--inset)] text-[var(--ink-70)]">
            {rep.lines.length} líneas
          </span>
          <span
            className={`num-t ${
              stats.needsReview
                ? 'text-[#FF6600]'
                : stats.avgSteps > 0
                  ? 'text-[#2F8D1B]'
                  : 'text-[var(--ink-50)]'
            }`}
          >
            {stats.avgSteps}/10
          </span>
        </div>

        <div className="text-sm font-black truncate">{shortTitle}</div>

        <MiniBoardPreview
          fen={preview.fen}
          orientation={rep.color}
          lastMove={preview.lastMove}
        />
      </button>
    );
  };

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-24 space-y-5">
      {/* Section: BLANCAS (General Openings Only) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-base font-black tracking-tight">Blancas</h2>
          <button
            type="button"
            onClick={onLaunchQuickMastery}
            className="text-xs font-black text-[#FF6600] inline-flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Mejora tu dominio
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {WHITE_REPERTOIRES.map(renderCard)}
        </div>
      </section>

      {/* Section: NEGRAS (General Openings Only) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-base font-black tracking-tight">Negras</h2>
          <span className="text-[11px] font-semibold text-[var(--ink-50)]">
            30 variantes · Stockfish 19
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {BLACK_REPERTOIRES.map(renderCard)}
        </div>
      </section>
    </div>
  );
}
