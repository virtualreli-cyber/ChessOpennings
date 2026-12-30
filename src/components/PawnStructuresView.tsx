import { Layers } from 'lucide-react';
import { FundamentalsView } from './FundamentalsView';
import { PAWN_STRUCTURE_CHAPTERS } from '../data/pawns';
import type { AppSettings, ChunkProgress } from '../types/chess';
import type { FundamentalLesson, FundamentalSection } from '../types/fundamentals';

interface PawnStructuresViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onCompleteLesson: (lesson: FundamentalLesson, section: FundamentalSection) => Promise<void>;
}

/**
 * Dedicated Complete Pawn Structures Course (6 Chapters · 12 Sections · 48 Lessons)
 * built for amateurs with visual arrows, colored squares, animated multi-move demos,
 * interactive glossary chips, and cloud-synced Lotus progression.
 */
export function PawnStructuresView({
  settings,
  progressMap,
  onCompleteLesson,
}: PawnStructuresViewProps) {
  return (
    <div className="w-full">
      <div className="max-w-[680px] mx-auto px-3 pt-2.5">
        <div className="rounded-2xl bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] text-white px-4 py-3 shadow-sm space-y-0.5">
          <div className="flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-wider text-amber-100">
            <Layers className="w-3.5 h-3.5" />
            Curso Completo · 5 Capítulos · 20 Estructuras · 22 Secciones
          </div>
          <h2 className="text-base sm:text-lg font-black leading-snug">
            Estructuras de Peones: el arnés de toda la partida
          </h2>
          <p className="text-[13.5px] text-white/95 leading-relaxed">
            Esqueletos interactivos en doble orientación, planes modelo con todas las piezas, rupturas, cambios clave y 66 ejercicios prácticos.
          </p>
        </div>
      </div>

      <FundamentalsView
        settings={settings}
        progressMap={progressMap}
        chapters={PAWN_STRUCTURE_CHAPTERS}
        progressPrefix="pawn"
        onCompleteLesson={onCompleteLesson}
      />
    </div>
  );
}
