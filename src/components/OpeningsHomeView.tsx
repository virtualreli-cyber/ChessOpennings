import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { MasteryInfoModal, type MasteryInfoTarget } from './MasteryInfoModal';
import { BLACK_REPERTOIRES, WHITE_REPERTOIRES } from '../data/openings/repertoires';
import { getPositionAtPly } from '../engine/chessNotation';
import { computeRepertoirePositionStats } from '../engine/srsEngine';
import type { ChunkProgress, OpeningRepertoire } from '../types/chess';

interface OpeningsHomeViewProps {
  progressMap: Map<string, ChunkProgress>;
  savedQuizRemainingGlobal?: number;
  onOpenRepertoire: (repertoireId: string) => void;
  onLaunchQuickMastery: () => void;
}

const COVER_PLY_BY_OPENING: Record<string, number> = {
  italian: 5, // 1.e4 e5 2.Nf3 Nc6 3.Bc4
  spanish: 5, // 1.e4 e5 2.Nf3 Nc6 3.Bb5
  london: 3, // 1.d4 d5 2.Bf4
  'caro-kann': 4, // 1.e4 c6 2.d4 d5
  sicilian: 2, // 1.e4 c5
  french: 4, // 1.e4 e6 2.d4 d5
};

/**
 * Clean Lotus Chess Openings Home Screen (Blancas & Negras carousels):
 * - Displays ONLY general openings (zero sub-lines, zero fixed line counts, zero clutter).
 * - Shows unique learned positions + clickable X/10 mastery badge.
 */
export function OpeningsHomeView({
  progressMap,
  savedQuizRemainingGlobal = 0,
  onOpenRepertoire,
  onLaunchQuickMastery,
}: OpeningsHomeViewProps) {
  const [masteryTarget, setMasteryTarget] = useState<MasteryInfoTarget | null>(null);
  const nowMs = Date.now();

  const renderCard = (rep: OpeningRepertoire) => {
    const coverPly = COVER_PLY_BY_OPENING[rep.id] ?? 4;
    const preview = getPositionAtPly(rep.lines[0].plies, coverPly);
    const stats = computeRepertoirePositionStats(rep, progressMap, nowMs);
    const shortTitle = rep.name
      .replace(/^Apertura\s+/i, '')
      .replace(/^Defensa\s+/i, '')
      .replace(/^Sistema\s+/i, 'Londres · ')
      .replace(/^Londres · Londres$/i, 'Sistema Londres');

    return (
      <div
        key={rep.id}
        role="button"
        tabIndex={0}
        onClick={() => onOpenRepertoire(rep.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenRepertoire(rep.id);
          }
        }}
        className="w-[152px] sm:w-[172px] shrink-0 lotus-card rounded-2xl p-2.5 text-center space-y-2 hover:border-[#FF6600] transition active:scale-98 cursor-pointer select-none"
      >
        <div className="flex items-center justify-between gap-1 text-[10px] font-black">
          <span className="text-[var(--ink-50)] num-t">
            {stats.learnedPositions}/{stats.totalPositions} pos.
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMasteryTarget({
                label: rep.name,
                steps: stats.avgMasterySteps,
                needsReview: stats.needsReviewPositions > 0,
              });
            }}
            className={`px-1.5 py-0.5 rounded-md num-t transition hover:opacity-80 ${
              stats.needsReviewPositions > 0
                ? 'bg-[var(--orange-soft)] text-[#FF6600]'
                : stats.avgMasterySteps > 0
                  ? 'bg-[#42C946]/15 text-[#2F8D1B]'
                  : 'bg-[var(--inset)] text-[var(--ink-50)]'
            }`}
            title="Ver información de dominio"
          >
            {stats.avgMasterySteps}/10
          </button>
        </div>

        <div className="text-sm font-black truncate">{shortTitle}</div>

        <MiniBoardPreview
          fen={preview.fen}
          orientation={rep.color}
          lastMove={preview.lastMove}
        />
      </div>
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
            {savedQuizRemainingGlobal > 0
              ? `Continuar repaso (${savedQuizRemainingGlobal})`
              : 'Mejora tu dominio'}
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
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {BLACK_REPERTOIRES.map(renderCard)}
        </div>
      </section>

      {masteryTarget && (
        <MasteryInfoModal target={masteryTarget} onClose={() => setMasteryTarget(null)} />
      )}
    </div>
  );
}
