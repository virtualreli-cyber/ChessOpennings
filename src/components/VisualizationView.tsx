import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  Car,
  Check,
  Crosshair,
  Eye,
  Grid2x2,
  Headphones,
  Infinity as InfinityIcon,
  Layers,
  ListOrdered,
  MapPin,
  Move,
  Palette,
  Shuffle,
  Swords,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import { FundamentalsView } from './FundamentalsView';
import { VisualizationGymModal, type GymPlayMode } from './VisualizationGymModal';
import { CarModeModal } from './CarModeModal';
import { VISUALIZATION_CHAPTERS } from '../data/visualization';
import { loadLichess12kPack, type CompactPuzzlePack } from '../data/lichessPuzzles';
import {
  extractVisDrillStats,
  VIS_DRILL_CATALOG,
  VIS_MIX_TOPICS,
  type VisDrillId,
  type VisDrillMeta,
  type VisMixTopicId,
} from '../engine/visualizationDrills';
import { CAR_MODE_DEFAULT_MIX_TOPICS } from '../engine/voiceAnswerParser';
import type { AppSettings, ChunkProgress } from '../types/chess';
import type { FundamentalLesson, FundamentalSection } from '../types/fundamentals';

interface VisualizationViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onCompleteLesson: (lesson: FundamentalLesson, section: FundamentalSection) => Promise<void>;
  onSaveDrillSession: (payload: {
    drillId: VisDrillId;
    score: number;
    bestStreak: number;
    mistakes: number;
    isTimedOrChallenge: boolean;
  }) => Promise<void>;
}

const DRILL_ICONS: Record<VisDrillId, typeof Eye> = {
  'square-color': Palette,
  'same-color': Layers,
  quadrants: Grid2x2,
  coordinates: MapPin,
  'piece-attack': Crosshair,
  'knight-distance': Move,
  'attack-relations': Swords,
  'position-memory': Brain,
  'move-sequence': ListOrdered,
  'blind-tactic': Zap,
};

const MEDAL_BADGE_STYLES = [
  'bg-[var(--inset)] text-[var(--ink-50)]',
  'bg-amber-700/15 text-amber-800 dark:text-amber-400',
  'bg-slate-400/20 text-slate-700 dark:text-slate-200',
  'bg-yellow-400/25 text-yellow-800 dark:text-yellow-300',
] as const;

const MEDAL_NAMES = ['—', 'Bronce', 'Plata', 'Oro'] as const;

/**
 * Sección completa de Visualización y Cálculo Mental:
 * - Gimnasio Infinito: 10 ejercicios automáticos offline sin IA con botones gigantes y medallas.
 * - Curso (8 Lecciones): 4 Capítulos · 8 Secciones · 24 Partes interactivas con estética Lotus.
 */
export function VisualizationView({
  settings,
  progressMap,
  onCompleteLesson,
  onSaveDrillSession,
}: VisualizationViewProps) {
  const [subTab, setSubTab] = useState<'gym' | 'course'>('gym');
  const [activeDrill, setActiveDrill] = useState<{
    drillId: VisDrillId;
    mode: GymPlayMode;
    topicPool?: VisMixTopicId[];
  } | null>(null);
  const [selectedMixTopics, setSelectedMixTopics] = useState<VisMixTopicId[]>([
    ...CAR_MODE_DEFAULT_MIX_TOPICS,
  ]);
  const [carModeOpen, setCarModeOpen] = useState(false);
  const [carModeInitialTopics, setCarModeInitialTopics] = useState<VisMixTopicId[] | undefined>(
    undefined,
  );
  const [puzzlePack, setPuzzlePack] = useState<CompactPuzzlePack | null>(null);

  const toggleMixTopic = (topicId: VisMixTopicId) => {
    setSelectedMixTopics((prev) => {
      if (prev.includes(topicId)) {
        if (prev.length === 1) return prev;
        return prev.filter((t) => t !== topicId);
      }
      return [...prev, topicId];
    });
  };

  useEffect(() => {
    let active = true;
    void loadLichess12kPack().then((pack) => {
      if (active && pack) setPuzzlePack(pack);
    });
    return () => {
      active = false;
    };
  }, []);

  const geometryDrills = VIS_DRILL_CATALOG.filter((d) => d.group === 'geometry');
  const realPosDrills = VIS_DRILL_CATALOG.filter((d) => d.group === 'real_positions');

  const renderDrillCard = (drill: VisDrillMeta) => {
    const Icon = DRILL_ICONS[drill.id];
    const stats = extractVisDrillStats(progressMap, drill.id);
    const medalLabel = MEDAL_NAMES[stats.medalTier];

    return (
      <div
        key={drill.id}
        className="lotus-card rounded-2xl p-3.5 space-y-3 border border-[var(--border)] shadow-sm"
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5 min-w-0">
            <div
              className="w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 shadow-sm"
              style={{ backgroundColor: drill.accentColor }}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black leading-snug text-[var(--ink)]">{drill.title}</h3>
              <p className="text-[12px] text-[var(--ink-70)] leading-snug">{drill.subtitle}</p>
            </div>
          </div>

          <span
            className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black ${MEDAL_BADGE_STYLES[stats.medalTier]}`}
          >
            {stats.medalTier > 0 ? <Trophy className="w-3 h-3" /> : <Award className="w-3 h-3" />}
            {medalLabel}
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-50)]">
          <span className="num-t">
            Récord: <strong className="text-[var(--ink)]">{stats.bestScore}</strong>
            {drill.modeKind === 'rounds5' ? '/5' : ''} · Racha: {stats.bestStreak}
          </span>
          <span className="num-t">
            Metas: {drill.medals[0]} / {drill.medals[1]} / {drill.medals[2]}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setActiveDrill({ drillId: drill.id, mode: 'infinite' })}
            className="h-10 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1.5 active:scale-[0.98] transition"
          >
            <InfinityIcon className="w-4 h-4" />
            Infinito
          </button>
          <button
            type="button"
            onClick={() => setActiveDrill({ drillId: drill.id, mode: 'challenge' })}
            className="h-10 rounded-xl text-white text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
            style={{ backgroundColor: drill.accentColor }}
          >
            <Timer className="w-3.5 h-3.5" />
            {drill.modeKind === 'timed60' ? 'Reto 60s' : 'Reto 5 rondas'}
          </button>
        </div>
      </div>
    );
  };

  const totalMedals = VIS_DRILL_CATALOG.reduce(
    (sum, d) => sum + extractVisDrillStats(progressMap, d.id).medalTier,
    0,
  );

  return (
    <div className="w-full pb-32">
      <div className="max-w-[680px] mx-auto px-3 pt-2.5 space-y-3">
        <div className="rounded-2xl bg-gradient-to-r from-[#3730A3] via-[#4F46E5] to-[#7C3AED] text-white px-4 py-3 shadow-sm space-y-1">
          <div className="flex items-center justify-between gap-2 text-[10.5px] font-black uppercase tracking-wider text-indigo-100">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              Visualización · 8 Lecciones + 10 Ejercicios Infinitos
            </span>
            <span className="inline-flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-full num-t">
              <Trophy className="w-3 h-3" />
              {totalMedals}/{VIS_DRILL_CATALOG.length * 3}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-black leading-snug">
            Entrena tu tablero mental sin conexión ni IA
          </h2>
          <p className="text-[13px] text-white/95 leading-relaxed">
            Curso de 8 lecciones, 10 ejercicios infinitos con botones gigantes y Modo Coche manos libres (radio offline y voz).
          </p>
        </div>

        {/* Internal tab switcher matching EndgamesView */}
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[var(--inset)] p-1">
          <button
            type="button"
            onClick={() => setSubTab('gym')}
            className={`h-10 rounded-xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 transition ${
              subTab === 'gym'
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
            }`}
          >
            <InfinityIcon className="w-4 h-4" />
            Gimnasio Infinito
          </button>
          <button
            type="button"
            onClick={() => setSubTab('course')}
            className={`h-10 rounded-xl text-xs sm:text-sm font-black inline-flex items-center justify-center gap-1.5 transition ${
              subTab === 'course'
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Curso (8 Lecciones)
          </button>
        </div>
      </div>

      {subTab === 'gym' ? (
        <div className="max-w-[680px] mx-auto px-3 pt-3 space-y-5">
          {/* Featured Car Mode Launch Card */}
          <button
            type="button"
            onClick={() => {
              setCarModeInitialTopics(selectedMixTopics);
              setCarModeOpen(true);
            }}
            className="w-full lotus-card rounded-2xl border border-[var(--border)] text-[var(--ink)] px-4 py-3.5 shadow-sm flex items-center justify-between gap-3 text-left active:scale-[0.99] transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF8500] to-[#FF4E00] flex items-center justify-center shrink-0 shadow">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-black leading-snug text-[var(--ink)]">
                  Modo Coche · Manos Libres
                </div>
                <div className="text-[12px] text-[var(--ink-70)] leading-snug">
                  Elige los tipos, pulsa Empezar y responde por radio offline o con tu voz (espera ilimitada).
                </div>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full lotus-btn-orange text-[11px] font-black">
              <Headphones className="w-3.5 h-3.5" />
              Abrir
            </span>
          </button>

          {/* Custom Multi-Select Mix Builder */}
          <section className="lotus-card rounded-2xl border border-[var(--border)] p-3.5 space-y-3 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
                  <Shuffle className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-black leading-snug text-[var(--ink)]">
                    Mezcla personalizada ({selectedMixTopics.length})
                  </h3>
                  <p className="text-[11.5px] text-[var(--ink-70)] leading-snug">
                    Combina solo los tipos que quieras (ej. color, alfil y caballo).
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedMixTopics([...CAR_MODE_DEFAULT_MIX_TOPICS])}
                  className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[10.5px] font-black text-[var(--ink-70)]"
                >
                  Básicos
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMixTopics(VIS_MIX_TOPICS.map((t) => t.id))}
                  className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[10.5px] font-black text-[var(--ink-70)]"
                >
                  Todos
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {VIS_MIX_TOPICS.map((topic) => {
                const active = selectedMixTopics.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => toggleMixTopic(topic.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11.5px] font-black border inline-flex items-center gap-1 transition active:scale-[0.98] ${
                      active
                        ? 'text-white border-transparent shadow-xs'
                        : 'bg-[var(--surface)] text-[var(--ink-70)] border-[var(--border)]'
                    }`}
                    style={active ? { backgroundColor: topic.accentColor } : undefined}
                  >
                    {active && <Check className="w-3 h-3" strokeWidth={3} />}
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveDrill({
                    drillId: VIS_MIX_TOPICS.find((t) => t.id === selectedMixTopics[0])?.drillId ?? 'square-color',
                    mode: 'infinite',
                    topicPool: [...selectedMixTopics],
                  })
                }
                className="h-10 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1 active:scale-[0.98] transition"
              >
                <InfinityIcon className="w-3.5 h-3.5" />
                Infinito
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveDrill({
                    drillId: VIS_MIX_TOPICS.find((t) => t.id === selectedMixTopics[0])?.drillId ?? 'square-color',
                    mode: 'challenge',
                    topicPool: [...selectedMixTopics],
                  })
                }
                className="h-10 rounded-xl bg-[#4F46E5] text-white text-xs font-black inline-flex items-center justify-center gap-1 shadow-sm active:scale-[0.98] transition"
              >
                <Timer className="w-3.5 h-3.5" />
                Reto 60s
              </button>
              <button
                type="button"
                onClick={() => {
                  setCarModeInitialTopics(selectedMixTopics);
                  setCarModeOpen(true);
                }}
                className="h-10 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center justify-center gap-1 active:scale-[0.98] transition"
              >
                <Car className="w-3.5 h-3.5" />
                Coche
              </button>
            </div>
          </section>

          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                Geometría infinita · 7 ejercicios
              </h3>
              <span className="text-[11px] font-bold text-[var(--ink-50)]">
                Infinito ∞ o Reto 60s
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {geometryDrills.map(renderDrillCard)}
            </div>
          </section>

          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                Posiciones reales · 3 ejercicios
              </h3>
              <span className="text-[11px] font-bold text-[var(--ink-50)]">
                {puzzlePack ? `${puzzlePack.puzzles.length.toLocaleString('es-ES')} puzzles` : '32 aperturas + puzzles'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {realPosDrills.map(renderDrillCard)}
            </div>
          </section>
        </div>
      ) : (
        <FundamentalsView
          settings={settings}
          progressMap={progressMap}
          chapters={VISUALIZATION_CHAPTERS}
          progressPrefix="vis"
          onCompleteLesson={onCompleteLesson}
        />
      )}

      {activeDrill && (
        <VisualizationGymModal
          drillId={activeDrill.drillId}
          initialMode={activeDrill.mode}
          topicPool={activeDrill.topicPool}
          stats={extractVisDrillStats(progressMap, activeDrill.drillId)}
          settings={settings}
          puzzlePack={puzzlePack}
          onSaveSession={onSaveDrillSession}
          onClose={() => setActiveDrill(null)}
        />
      )}

      {carModeOpen && (
        <CarModeModal
          puzzlePack={puzzlePack}
          initialTopics={carModeInitialTopics}
          onSaveDrillSession={onSaveDrillSession}
          onClose={() => setCarModeOpen(false)}
        />
      )}
    </div>
  );
}
