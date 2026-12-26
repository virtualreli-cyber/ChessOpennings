import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Crown,
  Dumbbell,
  Play,
  Shield,
  Sparkles,
  Star,
} from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { MasteryInfoModal, type MasteryInfoTarget } from './MasteryInfoModal';
import { getPositionAtPly } from '../engine/chessNotation';
import {
  computeDynamicFlashcardCount,
  computeEffectiveMastery,
  computeLineMastery,
  computeLotusRankByPositions,
  computeRepertoirePositionStats,
} from '../engine/srsEngine';
import type {
  ChunkProgress,
  OpeningLine,
  OpeningRepertoire,
  TheoryChunk,
} from '../types/chess';

interface OpeningsPathViewProps {
  repertoire: OpeningRepertoire;
  progressMap: Map<string, ChunkProgress>;
  savedMasteryRemaining?: number;
  onOpenTrainer: (
    line: OpeningLine,
    chunk: TheoryChunk,
    openExplanations?: boolean,
  ) => void;
  onLaunchMasterySession: (kind: 'mastery' | 'rank_test', repertoireId: string) => void;
}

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
  const circumference = 2 * Math.PI * 29;
  const filled = (Math.max(0, Math.min(10, steps)) / 10) * circumference;

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg viewBox="0 0 66 66" className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
        <circle
          cx="33"
          cy="33"
          r="29"
          fill="none"
          stroke={isActive ? 'rgba(255,133,0,0.24)' : 'var(--inset)'}
          strokeWidth="4"
        />
        {steps > 0 && (
          <circle
            cx="33"
            cy="33"
            r="29"
            fill="none"
            stroke="#42C946"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${filled} ${circumference}`}
          />
        )}
        {needsReview && (
          <circle
            cx="33"
            cy="33"
            r="29"
            fill="none"
            stroke="#FF6600"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`22 ${circumference}`}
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
 * 3) Simultaneous Horizontal Line Selector + Live Line Progression Grid directly below
 *    (so tapping any line immediately updates the progression icons in the same viewport!).
 * 4) No fixed line numbers, no redundant explanatory blocks, no "13 jugadas" on miniatures.
 * 5) Mastery explanation opens on demand whenever tapping any X/10 mastery badge/icon.
 */
export function OpeningsPathView({
  repertoire,
  progressMap,
  savedMasteryRemaining = 0,
  onOpenTrainer,
  onLaunchMasterySession,
}: OpeningsPathViewProps) {
  const [subTab, setSubTab] = useState<'curso' | 'variantes' | 'planes'>('curso');
  const [selectedLineId, setSelectedLineId] = useState<string>(repertoire.lines[0].id);
  const [masteryTarget, setMasteryTarget] = useState<MasteryInfoTarget | null>(null);

  useEffect(() => {
    setSelectedLineId(repertoire.lines[0].id);
  }, [repertoire.id, repertoire.lines]);

  const selectedLine = useMemo(
    () => repertoire.lines.find((l) => l.id === selectedLineId) ?? repertoire.lines[0],
    [repertoire.lines, selectedLineId],
  );

  const nowMs = Date.now();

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
          {/* 1. Orange Opening Explanation Card AT THE VERY TOP */}
          <div className="rounded-2xl bg-gradient-to-r from-[#FF5500] to-[#FF8A1F] text-white px-4 py-3 shadow-sm space-y-0.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-black leading-tight truncate">{repertoire.name}</h2>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-black shrink-0">
                {repertoire.color === 'w' ? '♔ Blancas' : '♚ Negras'}
              </span>
            </div>
            <p className="text-xs text-white/90 leading-snug">{repertoire.tagline}</p>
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

          {/* 3. SIMULTANEOUS LINE SELECTOR (Horizontal strip directly above progression!) */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-0.5 px-0.5 snap-x">
            {repertoire.lines.map((line) => {
              const lm = computeLineMastery(line, progressMap, nowMs);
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
                  className={`snap-start w-[144px] sm:w-[158px] shrink-0 rounded-2xl px-3 py-2 border transition cursor-pointer select-none flex flex-col justify-between gap-1.5 ${
                    isSelected
                      ? 'bg-[var(--orange-soft)] border-[#FF6600] shadow-xs'
                      : 'lotus-card hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div
                    className={`text-xs font-black leading-tight line-clamp-2 min-h-[2rem] ${
                      isSelected ? 'text-[#C2410C] dark:text-[#FF9436]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {line.shortName}
                  </div>

                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-bold text-[var(--ink-50)]">
                      {line.difficulty}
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

          {/* 4. LIVE SELECTED LINE PROGRESSION (Always visible simultaneously below line strip!) */}
          <div className="lotus-card rounded-3xl p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-black leading-tight truncate">
                  {selectedLine.shortName}
                </h3>
                <p className="text-[11px] text-[var(--ink-50)] truncate mt-0.5">
                  {selectedLine.character}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenTrainer(selectedLine, selectedLine.chunks[0], true)}
                  className="px-2.5 py-1.5 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center gap-1"
                  title="Ver explicaciones y plan"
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

            {/* Compact 2x2 Interactive Lotus Progression Nodes (All 4 visible at once!) */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {selectedLine.chunks.map((chunk, idx) => {
                const prog = progressMap.get(chunk.id);
                const eff = computeEffectiveMastery(prog, nowMs);
                const isCompleted = eff.steps >= 2;
                const isActive = idx === activeChunkIdx;

                return (
                  <div
                    key={chunk.id}
                    className={`relative rounded-2xl p-2.5 flex flex-col items-center text-center transition border ${
                      isActive
                        ? 'bg-[var(--orange-soft)]/50 border-[#FF6600]/45'
                        : 'bg-[var(--inset)]/45 border-transparent'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute -top-2 left-2.5 px-2 py-0.5 rounded-full bg-[#FF6600] text-white text-[9px] font-black uppercase tracking-wider shadow-xs">
                        Siguiente
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenTrainer(selectedLine, chunk, false)}
                      className="group focus:outline-none"
                    >
                      <MasteryNodeRing
                        steps={eff.steps}
                        needsReview={eff.needsReview}
                        isActive={isActive}
                      >
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center shadow-sm transition transform group-hover:scale-105 group-active:scale-95 ${
                            isActive
                              ? 'bg-gradient-to-br from-[#FF4E00] to-[#FF8E1F] text-white'
                              : isCompleted
                                ? 'bg-[#42C946] text-white'
                                : chunk.isFullLine
                                  ? 'bg-[#C6283B]/14 text-[#C6283B] border-2 border-[#C6283B]/35'
                                  : 'bg-[var(--surface)] text-[var(--ink-50)] border-2 border-[var(--border-strong)]'
                          }`}
                        >
                          {isCompleted && eff.steps >= 10 ? (
                            <Check className="w-5 h-5" strokeWidth={3} />
                          ) : chunk.isFullLine ? (
                            <Crown className="w-5 h-5" />
                          ) : idx === 0 ? (
                            <Star className="w-5 h-5 fill-current" />
                          ) : (
                            <Dumbbell className="w-5 h-5 -rotate-45" />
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
                      className={`mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-black num-t transition hover:opacity-80 ${
                        eff.needsReview
                          ? 'bg-[var(--orange-soft)] text-[#FF6600]'
                          : eff.steps >= 2
                            ? 'bg-[#42C946]/15 text-[#2F8D1B]'
                            : 'bg-[var(--surface)] text-[var(--ink-50)]'
                      }`}
                      title="Pulsar para ver cómo funciona el dominio"
                    >
                      {eff.steps}/10
                      {eff.decayedSteps > 0 && ` (-${eff.decayedSteps})`}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenTrainer(selectedLine, chunk, false)}
                      className="mt-1 text-xs font-black leading-tight hover:text-[#FF6600] transition"
                    >
                      {chunk.title}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Compact Rank Test Bar */}
            <button
              type="button"
              onClick={() => onLaunchMasterySession('rank_test', repertoire.id)}
              className="w-full rounded-2xl bg-[#42C946]/12 hover:bg-[#42C946]/18 border border-[#42C946]/30 px-3.5 py-2.5 flex items-center justify-between gap-2 transition"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2FA934] to-[#46CE4B] text-white flex items-center justify-center shadow-xs shrink-0">
                  <Shield className="w-4 h-4" />
                </span>
                <span className="text-xs font-black text-[#2F8D1B]">Test de Rango</span>
              </div>
              <span className="text-[11px] font-black text-[#2F8D1B]">Iniciar →</span>
            </button>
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
            const preview = getPositionAtPly(line.plies, line.previewPly ?? 10);
            const lm = computeLineMastery(line, progressMap, nowMs);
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
                  <div className="text-xs font-black leading-tight line-clamp-2">
                    {line.shortName}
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
                <span className="text-sm font-black truncate">{line.shortName}</span>
                <button
                  type="button"
                  onClick={() => onOpenTrainer(line, line.chunks[0], true)}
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
    </div>
  );
}
