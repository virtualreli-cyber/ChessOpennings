import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crown,
  Dumbbell,
  GitBranch,
  Play,
  Shield,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { MasteryInfoModal, type MasteryInfoTarget } from './MasteryInfoModal';
import { TrapDrillModal, type TrapDrillItem } from './TrapDrillModal';
import { OpeningTreeClassModal } from './OpeningTreeClassModal';
import { getOpeningGuide } from '../data/openings/openingGuides';
import {
  loadOpeningEnrichment,
  type RepertoireEnrichmentMap,
} from '../data/openings/enrichmentLoader';
import { getPositionAtPly } from '../engine/chessNotation';
import { buildLineTaxonomy } from '../engine/openingTaxonomy';
import {
  computeDynamicFlashcardCount,
  computeEffectiveMastery,
  computeLineMastery,
  computeLotusRankByPositions,
  computeRepertoirePositionStats,
  getLineStudyStatus,
} from '../engine/srsEngine';
import type {
  AppSettings,
  ChunkProgress,
  OpeningLine,
  OpeningRepertoire,
  TheoryChunk,
  UserCustomLine,
} from '../types/chess';

interface OpeningsPathViewProps {
  repertoire: OpeningRepertoire;
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  favoriteLineIds?: string[];
  savedMasteryRemaining?: number;
  onOpenTrainer: (
    line: OpeningLine,
    chunk: TheoryChunk,
    openExplanations?: boolean,
  ) => void;
  onLaunchMasterySession: (kind: 'mastery' | 'rank_test', repertoireId: string) => void;
  onToggleFavoriteLine?: (lineId: string) => void;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
  onDeleteCustomLine?: (lineId: string) => void;
  onOpenSettings?: () => void;
}

const NODE_OFFSETS = ['translate-x-4', 'translate-x-9', 'translate-x-2', '-translate-x-3'];

function MasteryNodeRing({
  steps,
  needsReview,
  isActive,
  children,
}: {
  steps: number;
  needsReview: boolean;
  isActive: boolean;
  children: React.ReactNode;
}) {
  const circumference = 2 * Math.PI * 36;
  const filled = (Math.max(0, Math.min(10, steps)) / 10) * circumference;

  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <svg viewBox="0 0 80 80" className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
        <circle
          cx="40"
          cy="40"
          r="36"
          fill="none"
          stroke={isActive ? 'rgba(255,133,0,0.22)' : 'var(--inset)'}
          strokeWidth="4.5"
        />
        {steps > 0 && (
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="#42C946"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={`${filled} ${circumference}`}
          />
        )}
        {needsReview && (
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="#FF6600"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={`26 ${circumference}`}
            strokeDashoffset={-filled}
          />
        )}
      </svg>
      {children}
    </div>
  );
}

/**
 * Clean Lotus-style Opening Course View:
 * 1) Orange opening explanation card at the VERY TOP (above progression).
 * 2) Compact Rank + Unique Positions progression bar.
 * 3) Horizontal Lines Carousel with concise title & clear lateral scroll hint.
 * 4) Classic Lotus vertical winding node path directly below (nodes descending
 *    with INICIAR callout, Lotus flower SVG, clickable X/10 mastery badges, and
 *    circular Test de Rango shield).
 */
export function OpeningsPathView({
  repertoire,
  settings,
  progressMap,
  favoriteLineIds = [],
  savedMasteryRemaining = 0,
  onOpenTrainer,
  onLaunchMasterySession,
  onToggleFavoriteLine,
  onSaveCustomLine,
  onDeleteCustomLine,
  onOpenSettings,
}: OpeningsPathViewProps) {
  const [subTab, setSubTab] = useState<'curso' | 'variantes' | 'planes'>('curso');
  const [selectedLineId, setSelectedLineId] = useState<string>(repertoire.lines[0].id);
  const [masteryTarget, setMasteryTarget] = useState<MasteryInfoTarget | null>(null);
  const [enrichmentMap, setEnrichmentMap] = useState<RepertoireEnrichmentMap>({});
  const [trapDrillItems, setTrapDrillItems] = useState<TrapDrillItem[] | null>(null);
  const [treeModalConfig, setTreeModalConfig] = useState<{
    lineId?: string;
    plyIndex?: number;
  } | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const openingGuide = useMemo(() => getOpeningGuide(repertoire.id), [repertoire.id]);

  useEffect(() => {
    setSelectedLineId(repertoire.lines[0].id);
    let cancelled = false;
    void loadOpeningEnrichment(repertoire.id).then((map) => {
      if (!cancelled) setEnrichmentMap(map);
    });
    return () => {
      cancelled = true;
    };
  }, [repertoire.id, repertoire.lines]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  const selectedLine = useMemo(
    () => repertoire.lines.find((l) => l.id === selectedLineId) ?? repertoire.lines[0],
    [repertoire.lines, selectedLineId],
  );
  const selectedTaxonomy = useMemo(
    () => buildLineTaxonomy(selectedLine, repertoire.lines),
    [selectedLine, repertoire.lines],
  );

  const [nowMs] = useState(() => Date.now());

  const lineTrapItems = useMemo<TrapDrillItem[]>(() => {
    const lineEnrich = enrichmentMap[selectedLine.id];
    if (!lineEnrich?.plies) return [];
    const items: TrapDrillItem[] = [];
    for (const [plyStr, plyData] of Object.entries(lineEnrich.plies)) {
      const plyIndex = Number(plyStr);
      for (const sl of plyData.sidelines ?? []) {
        items.push({ id: `${selectedLine.id}:${plyIndex}:${sl.id}`, line: selectedLine, plyIndex, sideline: sl });
      }
    }
    return items;
  }, [enrichmentMap, selectedLine]);

  const repertoireTrapItems = useMemo<TrapDrillItem[]>(() => {
    const items: TrapDrillItem[] = [];
    for (const line of repertoire.lines) {
      const lineEnrich = enrichmentMap[line.id];
      if (!lineEnrich?.plies) continue;
      for (const [plyStr, plyData] of Object.entries(lineEnrich.plies)) {
        const plyIndex = Number(plyStr);
        for (const sl of plyData.sidelines ?? []) {
          items.push({ id: `${line.id}:${plyIndex}:${sl.id}`, line, plyIndex, sideline: sl });
        }
      }
    }
    return items;
  }, [enrichmentMap, repertoire.lines]);

  const positionStats = useMemo(
    () => computeRepertoirePositionStats(repertoire, progressMap, nowMs),
    [repertoire, progressMap, nowMs],
  );

  const rankInfo = useMemo(
    () => computeLotusRankByPositions(positionStats.learnedPositions, positionStats.totalPositions),
    [positionStats.learnedPositions, positionStats.totalPositions],
  );

  const dynamicCards = useMemo(
    () => computeDynamicFlashcardCount(positionStats.learnedPositions),
    [positionStats.learnedPositions],
  );

  const firstUnlearnedTarget = useMemo(() => {
    for (const line of repertoire.lines) {
      for (const chunk of line.chunks) {
        if (!progressMap.get(chunk.id)) {
          return { line, chunk };
        }
      }
    }
    return {
      line: repertoire.lines[0],
      chunk: repertoire.lines[0].chunks[0],
    };
  }, [repertoire.lines, progressMap]);

  const activeChunkIdx = useMemo(() => {
    const firstUnmastered = selectedLine.chunks.findIndex(
      (c) => computeEffectiveMastery(progressMap.get(c.id), nowMs).steps < 2,
    );
    return firstUnmastered === -1 ? selectedLine.chunks.length - 1 : firstUnmastered;
  }, [selectedLine, progressMap, nowMs]);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-1.5 pb-32 space-y-3">
      {/* Clean Top Sub-Tabs: Curso | Variantes | Planes (NO fixed line counts!) */}
      <div className="grid grid-cols-3 border-b border-[var(--border)]">
        {(
          [
            { id: 'curso', label: 'Curso' },
            { id: 'variantes', label: 'Variantes' },
            { id: 'planes', label: 'Planes' },
          ] as const
        ).map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`py-2 text-xs sm:text-sm font-black border-b-2 transition ${
                active
                  ? 'border-[var(--ink)] text-[var(--ink)]'
                  : 'border-transparent text-[var(--ink-50)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: CURSO */}
      {subTab === 'curso' && (
        <>
          {/* 1. Orange Opening Explanation Card AT THE VERY TOP + Primary Tree Button + Collapsible Guide */}
          <div className="rounded-2xl bg-gradient-to-r from-[#FF5500] to-[#FF8A1F] text-white px-4 py-3 shadow-sm space-y-2.5">
            <div className="space-y-0.5">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base sm:text-lg font-black leading-snug break-words">
                  {repertoire.name}
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-[11px] font-black shrink-0 mt-0.5">
                  {repertoire.color === 'w' ? '♔ Blancas' : '♚ Negras'}
                </span>
              </div>
              <p className="text-[13.5px] sm:text-sm text-white/95 leading-relaxed">
                {repertoire.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setTreeModalConfig({})}
                className="flex-1 min-w-[180px] py-2 px-3 rounded-xl bg-white text-[#D94A00] text-xs font-black shadow-xs inline-flex items-center justify-center gap-1.5 active:scale-98 transition"
              >
                <GitBranch className="w-4 h-4 shrink-0" />
                Estudiar apertura en Árbol
              </button>
              {openingGuide && (
                <button
                  type="button"
                  onClick={() => setShowGuide((v) => !v)}
                  className="py-2 px-3 rounded-xl bg-white/20 hover:bg-white/25 text-white text-xs font-black inline-flex items-center gap-1 transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Guía
                  {showGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              )}
            </div>

            {showGuide && openingGuide && (
              <div className="rounded-xl bg-black/18 border border-white/20 p-3 space-y-2 text-[12.5px] leading-relaxed text-white/95">
                {openingGuide.introduction.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <div className="rounded-lg bg-white/15 px-2.5 py-2 space-y-0.5">
                  <div className="text-[10.5px] font-black uppercase tracking-wider text-white">
                    ⭐ La regla de oro
                  </div>
                  <p>{openingGuide.goldenRule}</p>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[10.5px] font-black uppercase tracking-wider text-white">
                    🌳 Tronco común · {openingGuide.trunkMovesLabel}
                  </div>
                  <p>{openingGuide.trunkSummary}</p>
                </div>
              </div>
            )}
          </div>

          {/* 2. Compact Rank + Unique Positions Progression Card */}
          <div className="lotus-card rounded-2xl px-3.5 py-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-7 h-7 rounded-full text-white flex items-center justify-center shadow-xs shrink-0"
                  style={{ backgroundColor: rankInfo.current.badgeColor }}
                >
                  <Shield className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <span className="text-xs font-black">{rankInfo.current.name}</span>
                  {rankInfo.current.id !== rankInfo.next.id && (
                    <span className="text-[11px] font-semibold text-[var(--ink-50)]">
                      {' '}
                      → {rankInfo.next.name}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setMasteryTarget({
                    label: `${repertoire.name} (${positionStats.learnedPositions}/${positionStats.totalPositions} pos.)`,
                    steps: positionStats.avgMasterySteps,
                    needsReview: positionStats.needsReviewPositions > 0,
                  })
                }
                className="text-[11px] font-black text-[var(--ink-70)] hover:text-[#FF6600] num-t shrink-0"
                title="Ver detalle de posiciones y dominio"
              >
                {positionStats.learnedPositions}/{positionStats.totalPositions} posiciones
              </button>
            </div>

            <div className="relative h-2 rounded-full bg-[var(--inset)] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#42C946] to-[#FF8500] transition-all duration-500"
                style={{ width: `${Math.max(positionStats.learnedPositions > 0 ? 6 : 3, rankInfo.pctInRank)}%` }}
              />
            </div>
          </div>

          {/* 3. HORIZONTAL LINES CAROUSEL (with concise title + lateral scroll cue) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 px-0.5">
              <h3 className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)]">
                Líneas de la apertura
              </h3>
              <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--ink-50)]">
                <span>Desliza</span>
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  className="w-5 h-5 rounded-full bg-[var(--inset)] hover:bg-[var(--orange-soft)] hover:text-[#FF6600] flex items-center justify-center transition"
                  aria-label="Desplazar líneas a la izquierda"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  className="w-5 h-5 rounded-full bg-[var(--inset)] hover:bg-[var(--orange-soft)] hover:text-[#FF6600] flex items-center justify-center transition"
                  aria-label="Desplazar líneas a la derecha"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div
                ref={carouselRef}
                className="flex gap-2 overflow-x-auto no-scrollbar py-0.5 pr-6 -mx-0.5 px-0.5 snap-x"
              >
                {repertoire.lines.map((line) => {
                  const lm = computeLineMastery(line, progressMap, nowMs);
                  const studySt = getLineStudyStatus(line, progressMap);
                  const isSelected = line.id === selectedLine.id;
                  return (
                    <div
                      key={line.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedLineId(line.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLineId(line.id);
                        }
                      }}
                      className={`snap-start w-[162px] sm:w-[178px] shrink-0 rounded-2xl px-3 py-2.5 border transition cursor-pointer select-none flex flex-col justify-between gap-2 ${
                        isSelected
                          ? 'bg-[var(--orange-soft)] border-[#FF6600] shadow-xs'
                          : 'lotus-card hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div
                        className={`text-[13px] font-black leading-snug break-words flex items-start justify-between gap-1 ${
                          isSelected ? 'text-[#C2410C] dark:text-[#FF9436]' : 'text-[var(--ink)]'
                        }`}
                      >
                        <span className="min-w-0 flex items-center gap-1 flex-wrap">
                          <span>{line.shortName}</span>
                          {line.isCustomUserLine && (
                            <span className="px-1 py-0.2 rounded bg-[#7C3AED]/15 text-[#7C3AED] text-[9px] font-black">
                              Tuya
                            </span>
                          )}
                        </span>
                        <div className="flex items-center gap-0.5 shrink-0">
                          {onToggleFavoriteLine && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavoriteLine(line.id);
                              }}
                              className={`p-0.5 rounded transition ${
                                favoriteLineIds.includes(line.id)
                                  ? 'text-amber-500'
                                  : 'text-[var(--ink-50)]/60 hover:text-amber-500'
                              }`}
                              title="Marcar/desmarcar favorita"
                            >
                              <Star
                                className={`w-3.5 h-3.5 ${
                                  favoriteLineIds.includes(line.id) ? 'fill-current' : ''
                                }`}
                              />
                            </button>
                          )}
                          {studySt === 'completed' && (
                            <Check className="w-3.5 h-3.5 text-[#38BA3C] shrink-0" strokeWidth={3} />
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold text-[var(--ink-50)]">
                          {studySt === 'completed'
                            ? 'Completada'
                            : studySt === 'in_progress'
                              ? 'En curso'
                              : line.difficulty}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMasteryTarget({
                              label: line.shortName,
                              steps: lm.stepsOutOf10,
                              needsReview: lm.needsReview,
                              decayedSteps: lm.decayedAny ? 1 : 0,
                            });
                          }}
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-black num-t border transition ${
                            lm.needsReview
                              ? 'border-[#FF6600] text-[#FF6600] bg-[var(--surface)]'
                              : lm.stepsOutOf10 >= 2
                                ? 'border-[#42C946] text-[#2F8D1B] bg-[#42C946]/12'
                                : 'border-[var(--border-strong)] text-[var(--ink-50)] bg-[var(--surface)]'
                          }`}
                          title="Ver dominio de esta línea"
                        >
                          {lm.stepsOutOf10}/10
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Subtle right-edge fade cue signaling lateral scroll */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[var(--page)] to-transparent"
              />
            </div>
          </div>

          {/* 4. SELECTED LINE LOTUS VERTICAL WINDING NODE PATH */}
          <div className="lotus-card rounded-3xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-2 border-b border-[var(--border)] pb-2.5">
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] sm:text-base font-black leading-snug break-words">
                  {selectedLine.shortName}
                </h3>
                <p className="text-xs sm:text-[13px] text-[var(--ink-70)] leading-snug mt-0.5">
                  {selectedLine.character}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setTreeModalConfig({ lineId: selectedLine.id, plyIndex: 0 })}
                  className="px-2.5 py-1.5 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center gap-1"
                  title="Ver línea y ramificaciones en el Árbol"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Explicaciones</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenTrainer(selectedLine, selectedLine.chunks[activeChunkIdx], false)
                  }
                  className="px-3 py-1.5 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center gap-1"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Entrenar
                </button>
              </div>
            </div>

            {/* Inline Traps & Deviations Drill Trigger when curated traps exist for this line/opening */}
            {(lineTrapItems.length > 0 || repertoireTrapItems.length > 0) && (
              <div className="flex items-center gap-2 flex-wrap pt-0.5">
                {lineTrapItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setTrapDrillItems(lineTrapItems)}
                    className="px-3 py-1.5 rounded-xl bg-[#7C3AED]/12 border border-[#7C3AED]/30 text-[#6D28D9] dark:text-purple-300 text-xs font-black inline-flex items-center gap-1.5 active:scale-98 transition"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Celadas de esta línea ({lineTrapItems.length})
                  </button>
                )}
                {repertoireTrapItems.length > lineTrapItems.length && (
                  <button
                    type="button"
                    onClick={() => setTrapDrillItems(repertoireTrapItems)}
                    className="px-3 py-1.5 rounded-xl bg-[var(--inset)] text-[var(--ink-70)] text-xs font-black inline-flex items-center gap-1.5 active:scale-98 transition"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#FF6600]" />
                    Todas las celadas ({repertoireTrapItems.length})
                  </button>
                )}
              </div>
            )}

            {/* Hierarchical Taxonomy Breadcrumb (Broad -> Narrow -> ★ Exact Defining Move) */}
            {selectedTaxonomy.milestones.length > 0 && (
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
                {selectedTaxonomy.milestones.map((m, idx) => (
                  <div key={`${m.plyIndex}-${m.name}`} className="flex items-center gap-1 shrink-0">
                    {idx > 0 && (
                      <ChevronRight className="w-3 h-3 text-[var(--ink-50)] shrink-0" />
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                        m.isDefiningMove
                          ? 'bg-[#FF6600] text-white shadow-2xs'
                          : 'bg-[var(--inset)] text-[var(--ink-70)]'
                      }`}
                      title={`${m.levelLabel}: ${m.name}`}
                    >
                      {m.isDefiningMove && <Sparkles className="w-2.5 h-2.5 shrink-0" />}
                      <span className="num-t opacity-90">{m.moveLabel}</span>
                      <span>{m.name}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Classic Lotus Winding Vertical Node Path */}
            <div className="relative py-3 flex flex-col items-center gap-5">
              <svg
                viewBox="0 0 100 80"
                className="pointer-events-none absolute left-4 sm:left-10 top-14 w-20 h-16 opacity-85"
                aria-hidden="true"
              >
                <path d="M50 8 C58 24 58 42 50 54 C42 42 42 24 50 8 Z" fill="#FF9436" />
                <path d="M50 54 C36 46 24 34 22 18 C36 24 44 36 50 54 Z" fill="#F26F21" />
                <path d="M50 54 C64 46 76 34 78 18 C64 24 56 36 50 54 Z" fill="#F26F21" />
                <path d="M50 56 C34 54 18 46 10 34 C24 36 38 44 50 56 Z" fill="#FF8500" />
                <path d="M50 56 C66 54 82 46 90 34 C76 36 62 44 50 56 Z" fill="#FF8500" />
                <path d="M50 58 C42 66 30 68 24 62 C32 56 42 56 50 58 Z" fill="#7AC96E" />
                <path d="M50 58 C58 66 70 68 76 62 C68 56 58 56 50 58 Z" fill="#7AC96E" />
              </svg>

              {selectedLine.chunks.map((chunk, idx) => {
                const prog = progressMap.get(chunk.id);
                const eff = computeEffectiveMastery(prog, nowMs);
                const isCompleted = eff.steps >= 2;
                const isActive = idx === activeChunkIdx;
                const offsetClass = NODE_OFFSETS[idx % NODE_OFFSETS.length];

                return (
                  <div key={chunk.id} className={`relative flex items-center gap-3 ${offsetClass}`}>
                    {isActive && (
                      <div className="relative bg-[var(--surface)] border border-[var(--border-strong)] shadow-md rounded-xl px-3 py-1.5 text-[11px] font-black tracking-wide text-[#FF6600] uppercase">
                        INICIAR
                        <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[var(--surface)] border-r border-t border-[var(--border-strong)]" />
                      </div>
                    )}

                    <div className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => onOpenTrainer(selectedLine, chunk, false)}
                        className="group flex flex-col items-center focus:outline-none"
                      >
                        <MasteryNodeRing
                          steps={eff.steps}
                          needsReview={eff.needsReview}
                          isActive={isActive}
                        >
                          <div
                            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-md transition transform group-hover:scale-105 group-active:scale-95 ${
                              isActive
                                ? 'bg-gradient-to-br from-[#FF4E00] to-[#FF8E1F] text-white'
                                : isCompleted
                                  ? 'bg-[#42C946] text-white'
                                  : chunk.isFullLine
                                    ? 'bg-[#C6283B]/12 text-[#C6283B] border-2 border-[#C6283B]/35'
                                    : 'bg-[var(--inset)] text-[var(--ink-50)] border-2 border-[var(--border-strong)]'
                            }`}
                          >
                            {isCompleted && eff.steps >= 10 ? (
                              <Check className="w-7 h-7" strokeWidth={3} />
                            ) : chunk.isFullLine ? (
                              <Crown className="w-6 h-6" />
                            ) : idx === 0 ? (
                              <Star className="w-6 h-6 fill-current" />
                            ) : (
                              <Dumbbell className="w-6 h-6 -rotate-45" />
                            )}
                          </div>
                        </MasteryNodeRing>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setMasteryTarget({
                            label: `${selectedLine.shortName} · ${chunk.title}`,
                            steps: eff.steps,
                            needsReview: eff.needsReview,
                            decayedSteps: eff.decayedSteps,
                            cappedToday: eff.cappedToday,
                            consecutiveDays: prog?.consecutiveDays,
                          })
                        }
                        className={`-mt-1 px-2 py-0.5 rounded-full text-[11px] font-black num-t transition hover:opacity-80 ${
                          eff.needsReview
                            ? 'bg-[var(--orange-soft)] text-[#FF6600]'
                            : eff.steps >= 2
                              ? 'bg-[#42C946]/15 text-[#2F8D1B]'
                              : 'bg-[var(--inset)] text-[var(--ink-70)]'
                        }`}
                        title="Pulsar para ver cómo funciona el dominio"
                      >
                        {eff.steps}/10
                        {eff.decayedSteps > 0 && ` (-${eff.decayedSteps})`}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenTrainer(selectedLine, chunk, false)}
                        className="mt-0.5 text-xs font-black text-center max-w-[190px] leading-tight hover:text-[#FF6600] transition"
                      >
                        {chunk.title}
                      </button>
                      <span className="text-[10px] text-[var(--ink-50)] text-center max-w-[200px]">
                        {chunk.subtitle}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Classic Lotus Circular Rank Test Shield */}
              <button
                type="button"
                onClick={() => onLaunchMasterySession('rank_test', repertoire.id)}
                className="group flex flex-col items-center pt-2 focus:outline-none"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2FA934] to-[#46CE4B] text-white flex items-center justify-center shadow-lg ring-4 ring-[#42C946]/25 transition group-hover:scale-105">
                  <Shield className="w-8 h-8" />
                </div>
                <span className="mt-1.5 text-xs font-black text-[#2F8D1B]">
                  Test de Rango
                </span>
              </button>
            </div>
          </div>

          {/* Floating Bottom Action Pills */}
          <div className="fixed bottom-19 inset-x-0 z-30 pointer-events-none px-3">
            <div className="max-w-[540px] mx-auto grid grid-cols-2 gap-2 pointer-events-auto">
              <button
                type="button"
                onClick={() => onLaunchMasterySession('mastery', repertoire.id)}
                className="py-2.5 px-3 rounded-2xl lotus-btn-orange text-xs font-black shadow-lg inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {savedMasteryRemaining > 0 ? 'Continuar repaso' : 'Mejora tu dominio'}
                </span>
                <span className="px-1.5 rounded-full bg-white/25 text-[10px] num-t shrink-0">
                  {savedMasteryRemaining > 0 ? savedMasteryRemaining : dynamicCards.targetCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenTrainer(firstUnlearnedTarget.line, firstUnlearnedTarget.chunk, false)
                }
                className="py-2.5 px-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-black shadow-lg inline-flex items-center justify-center gap-1.5 transition active:scale-98"
              >
                <Star className="w-3.5 h-3.5 fill-current shrink-0" />
                <span className="truncate">Aprende nuevas líneas</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* SUB-TAB 2: VARIANTES (Clean miniatures: NO line numbers, NO "13 jugadas"!) */}
      {subTab === 'variantes' && (
        <div className="grid grid-cols-2 gap-3 pt-1">
          {repertoire.lines.map((line) => {
            const preview = getPositionAtPly(line.rawMoves ?? line.plies, line.previewPly ?? 10);
            const lm = computeLineMastery(line, progressMap, nowMs);
            const studySt = getLineStudyStatus(line, progressMap);
            return (
              <div
                key={line.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setSelectedLineId(line.id);
                  onOpenTrainer(line, line.chunks[0], false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLineId(line.id);
                    onOpenTrainer(line, line.chunks[0], false);
                  }
                }}
                className="lotus-card rounded-2xl p-2.5 text-left space-y-2 hover:border-[#FF6600] transition active:scale-98 cursor-pointer select-none"
              >
                <div className="flex items-start justify-between gap-1.5 min-h-[2rem]">
                  <div className="text-[13px] font-black leading-snug break-words flex items-start gap-1 flex-wrap">
                    {studySt === 'completed' && (
                      <Check className="w-3.5 h-3.5 text-[#38BA3C] shrink-0 mt-0.5" strokeWidth={3} />
                    )}
                    <span>{line.shortName}</span>
                    {line.isCustomUserLine && (
                      <span className="px-1 py-0.2 rounded bg-[#7C3AED]/15 text-[#7C3AED] text-[9px] font-black">
                        Tuya
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {onToggleFavoriteLine && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavoriteLine(line.id);
                        }}
                        className={`p-0.5 rounded transition ${
                          favoriteLineIds.includes(line.id)
                            ? 'text-amber-500'
                            : 'text-[var(--ink-50)]/60 hover:text-amber-500'
                        }`}
                        title="Marcar/desmarcar favorita"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            favoriteLineIds.includes(line.id) ? 'fill-current' : ''
                          }`}
                        />
                      </button>
                    )}
                    {line.isCustomUserLine && onDeleteCustomLine && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`¿Eliminar tu línea «${line.shortName}»?`)) {
                            onDeleteCustomLine(line.id);
                          }
                        }}
                        className="p-0.5 rounded text-[var(--ink-50)] hover:text-[#E53935]"
                        title="Eliminar línea propia"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMasteryTarget({
                        label: line.shortName,
                        steps: lm.stepsOutOf10,
                        needsReview: lm.needsReview,
                        decayedSteps: lm.decayedAny ? 1 : 0,
                      });
                    }}
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-black num-t shrink-0 ${
                      lm.needsReview
                        ? 'bg-[var(--orange-soft)] text-[#FF6600]'
                        : lm.stepsOutOf10 >= 2
                          ? 'bg-[#42C946]/15 text-[#2F8D1B]'
                          : 'bg-[var(--inset)] text-[var(--ink-50)]'
                    }`}
                    title="Ver dominio de esta variante"
                  >
                    {lm.stepsOutOf10}/10
                  </button>
                </div>

                <MiniBoardPreview
                  fen={preview.fen}
                  orientation={repertoire.color}
                  lastMove={preview.lastMove}
                />

                <div className="flex items-center justify-between text-[10px] pt-0.5">
                  <span className="font-bold text-[#FF6600]">{line.difficulty}</span>
                  <span className="font-semibold text-[var(--ink-50)]">{line.eco}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-TAB 3: PLANES */}
      {subTab === 'planes' && (
        <div className="space-y-3 pt-1">
          {repertoire.lines.map((line) => (
            <div key={line.id} className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black leading-snug break-words">{line.shortName}</span>
                <button
                  type="button"
                  onClick={() => setTreeModalConfig({ lineId: line.id, plyIndex: 0 })}
                  className="text-xs font-black text-[#FF6600] shrink-0"
                >
                  Explicaciones →
                </button>
              </div>
              <p className="text-xs text-[var(--ink-70)] leading-relaxed">
                <strong>♔ Blancas:</strong> {line.plans.planesBlancas[0]}
              </p>
              <p className="text-xs text-[var(--ink-70)] leading-relaxed">
                <strong>♚ Negras:</strong> {line.plans.planesNegras[0]}
              </p>
            </div>
          ))}
        </div>
      )}

      {masteryTarget && (
        <MasteryInfoModal target={masteryTarget} onClose={() => setMasteryTarget(null)} />
      )}

      {trapDrillItems && trapDrillItems.length > 0 && (
        <TrapDrillModal
          openingName={repertoire.name}
          items={trapDrillItems}
          onClose={() => setTrapDrillItems(null)}
        />
      )}

      {treeModalConfig && (
        <OpeningTreeClassModal
          repertoire={repertoire}
          settings={settings}
          progressMap={progressMap}
          initialLineId={treeModalConfig.lineId}
          initialPlyIndex={treeModalConfig.plyIndex}
          favoriteLineIds={favoriteLineIds}
          onToggleFavoriteLine={onToggleFavoriteLine}
          onSaveCustomLine={onSaveCustomLine}
          onClose={() => setTreeModalConfig(null)}
          onPracticeLine={(line) => {
            setTreeModalConfig(null);
            onOpenTrainer(line, line.chunks[0], false);
          }}
          onOpenSettings={onOpenSettings}
        />
      )}
    </div>
  );
}
