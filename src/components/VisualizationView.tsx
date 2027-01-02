import { Eye } from 'lucide-react';
import { FundamentalsView } from './FundamentalsView';
import { VISUALIZATION_CHAPTERS } from '../data/visualization';
import type { AppSettings, ChunkProgress } from '../types/chess';
import type { FundamentalLesson, FundamentalSection } from '../types/fundamentals';

interface VisualizationViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onCompleteLesson: (lesson: FundamentalLesson, section: FundamentalSection) => Promise<void>;
}

/**
 * Curso completo de Visualización y Cálculo Mental (4 Capítulos · 8 Secciones · 24 Lecciones)
 * basado en el método progresivo de 8 lecciones con estética Lotus y narración por voz.
 */
export function VisualizationView({
  settings,
  progressMap,
  onCompleteLesson,
}: VisualizationViewProps) {
  return (
    <div className="w-full">
      <div className="max-w-[680px] mx-auto px-3 pt-2.5">
        <div className="rounded-2xl bg-gradient-to-r from-[#3730A3] via-[#4F46E5] to-[#7C3AED] text-white px-4 py-3 shadow-sm space-y-1">
          <div className="flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-wider text-indigo-100">
            <Eye className="w-3.5 h-3.5" />
            Método de Visualización · 4 Capítulos · 8 Lecciones · 24 Partes interactivas
          </div>
          <h2 className="text-base sm:text-lg font-black leading-snug">
            Visualización y Cálculo Mental: entrena el tablero en tu cabeza
          </h2>
          <p className="text-[13.5px] text-white/95 leading-relaxed">
            Aprende paso a paso desde el color de las casillas hasta la táctica a ciegas, con narración por voz en teoría, práctica y desafíos.
          </p>
          <p className="text-[11px] font-bold text-indigo-100/95 pt-0.5">
            Próxima fase: ejercicios infinitos automáticos y Modo Coche manos libres.
          </p>
        </div>
      </div>

      <FundamentalsView
        settings={settings}
        progressMap={progressMap}
        chapters={VISUALIZATION_CHAPTERS}
        progressPrefix="vis"
        onCompleteLesson={onCompleteLesson}
      />
    </div>
  );
}
