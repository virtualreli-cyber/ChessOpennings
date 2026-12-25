import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Crown,
  Dumbbell,
  Flame,
  Info,
  Play,
  Shield,
  Sparkles,
  Star,
} from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { CARO_KANN_REPERTOIRE } from '../data/openings/caroKann';
import { getPositionAtPly } from '../engine/chessNotation';
import {
  computeEffectiveMastery,
  computeLineMastery,
  computeLotusRank,
} from '../engine/srsEngine';
import type { AppSettings, ChunkProgress, OpeningLine, TheoryChunk } from '../types/chess';

interface OpeningsPathViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onOpenTrainer: (
    line: OpeningLine,
    chunk: TheoryChunk,
    mode: 'briefing' | 'study' | 'drill',
  ) => void;
  onLaunchMasterySession: (kind: 'mastery' | 'rank_test') => void;
}

const NODE_OFFSETS = ['translate-x-4', 'translate-x-9', 'translate-x-2', '-translate-x-3'];

/**
 * Circular SVG Lotus Mastery Ring around a course node (0/10 .. 10/10)
 * Green arc = current effective mastery; Orange alert arc = needs review / decaying.
 */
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
  const circumference = 2 * Math.PI * 36; // r=36 -> ~226.2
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

export function OpeningsPathView({
  settings,
  progressMap,
  onOpenTrainer,
  onLaunchMasterySession,
}: OpeningsPathViewProps) {
  const [subTab, setSubTab] = useState<'curso' | 'variantes' | 'planes'>('curso');
  const [selectedLineId, setSelectedLineId] = useState<string>(CARO_KANN_REPERTOIRE.lines[0].id);
  const [showMasteryInfo, setShowMasteryInfo] = useState(false);

  const selectedLine = useMemo(
    () =>
      CARO_KANN_REPERTOIRE.lines.find((l) => l.id === selectedLineId) ??
      CARO_KANN_REPERTOIRE.lines[0],
    [selectedLineId],
  );

  const nowMs = Date.now();

  const { masteredChunksCount, totalChunksCount, needsMasteryReviewCount, firstUnlearnedTarget } =
    useMemo(() => {
      let mastered = 0;
      let total = 0;
      let needsReview = 0;
      let nextTarget: { line: OpeningLine; chunk: TheoryChunk } | null = null;

      for (const line of CARO_KANN_REPERTOIRE.lines) {
        for (const chunk of line.chunks) {
          total += 1;
          const prog = progressMap.get(chunk.id);
          const eff = computeEffectiveMastery(prog, nowMs);
          if (eff.steps >= 2) mastered += 1;
          if (prog && (eff.needsReview || eff.steps < 10)) needsReview += 1;
          if (!prog && !nextTarget) {
            nextTarget = { line, chunk };
          }
        }
      }
      return {
        masteredChunksCount: mastered,
        totalChunksCount: total,
        needsMasteryReviewCount: needsReview,
        firstUnlearnedTarget:
          nextTarget ?? {
            line: CARO_KANN_REPERTOIRE.lines[0],
            chunk: CARO_KANN_REPERTOIRE.lines[0].chunks[0],
          },
      };
    }, [progressMap, nowMs]);

  const rankInfo = useMemo(() => computeLotusRank(masteredChunksCount), [masteredChunksCount]);

  const activeChunkIdx = useMemo(() => {
    const firstUnmastered = selectedLine.chunks.findIndex(
      (c) => computeEffectiveMastery(progressMap.get(c.id), nowMs).steps < 2,
    );
    return firstUnmastered === -1 ? selectedLine.chunks.length - 1 : firstUnmastered;
  }, [selectedLine, progressMap, nowMs]);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-2 pb-24 space-y-4">
      {/* Exact Lotus Top Sub-Tabs inside Opening: Curso | Variantes | Planes */}
      <div className="grid grid-cols-3 border-b border-[var(--border)]">
        {(
          [
            { id: 'curso', label: 'Curso' },
            { id: 'variantes', label: 'Variantes (7)' },
            { id: 'planes', label: 'Planes' },
          ] as const
        ).map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`py-2.5 text-xs sm:text-sm font-black border-b-2 transition ${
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

      {/* ================================================================= */}
      {/* SUB-TAB 1: CURSO (LOTUS PATH + 0/10 MASTERY RINGS + RANK TEST)    */}
      {/* ================================================================= */}
      {subTab === 'curso' && (
        <>
          {/* Lotus Rank Slider Card */}
          <div className="lotus-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-medium text-[var(--ink-50)]">Rango Actual</div>
                <div className="text-base font-black">{rankInfo.current.name}</div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-xs font-black num-t">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {settings.dailyStreak} {settings.dailyStreak === 1 ? 'día' : 'días'}
              </div>

              <div className="text-right">
                <div className="text-[11px] font-medium text-[var(--ink-50)]">Siguiente</div>
                <div className="text-base font-black text-[var(--ink-50)]">{rankInfo.next.name}</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-full text-white flex items-center justify-center shadow-sm shrink-0"
                style={{ backgroundColor: rankInfo.current.badgeColor }}
              >
                <Shield className="w-4 h-4" />
              </span>
              <div className="relative flex-1 h-2 rounded-full bg-[var(--inset)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#42C946] to-[#FF8500] transition-all duration-500"
                  style={{ width: `${Math.max(8, rankInfo.pct)}%` }}
                />
              </div>
              <span className="text-[11px] font-black text-[var(--ink-50)] num-t shrink-0">
                {masteredChunksCount}/{totalChunksCount}
              </span>
            </div>
          </div>

          {/* Exact Lotus Mastery Tooltip Callout (seen in video 17.56.47!) */}
          <div className="lotus-card rounded-2xl px-3.5 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full border-[3px] border-[#42C946] border-t-[#FF6600] flex items-center justify-center text-[#2F8D1B] shrink-0">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="text-xs leading-snug">
                <span className="font-bold text-[var(--ink)]">
                  El dominio (0/10 → 10/10) muestra cuánta confianza tienes en una línea.
                </span>{' '}
                <span className="text-[var(--ink-50)]">
                  Crece repasando en días distintos y baja si pasa tiempo sin practicarla.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowMasteryInfo((v) => !v)}
              className="p-1.5 rounded-lg bg-[var(--inset)] text-[var(--ink-50)] shrink-0"
              aria-label="Detalles de dominio"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>

          {showMasteryInfo && (
            <div className="rounded-2xl bg-[var(--inset)] px-4 py-3 text-xs text-[var(--ink-70)] space-y-1">
              <p>• <strong>Día 1:</strong> completar un bloque con su test final te da <strong>2/10</strong>.</p>
              <p>• <strong>Días seguidos/espaciados:</strong> cada nuevo día repasado sin errores suma <strong>+2/10</strong> (intervalos: 1d → 2d → 4d → 7d → 14d → 30d).</p>
              <p>• <strong>Decaimiento:</strong> si pasas de la fecha de repaso, el anillo se marca en <strong>naranja</strong> y el dominio desciende progresivamente hasta que lo repases.</p>
            </div>
          )}

          {/* Dynamic Rank Section Banner */}
          <div className={`rounded-2xl bg-gradient-to-r ${rankInfo.current.bannerGradient} text-white px-4 py-4 shadow-md space-y-1`}>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider uppercase text-white/85">
                {rankInfo.current.name.toUpperCase()} · CARO-KANN (ORDEN PROGRESIVO)
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-black">
                7 líneas · 1→7
              </span>
            </div>
            <h2 className="text-lg font-black">{rankInfo.current.tagline}</h2>
          </div>

          {/* 7 Lines Ordered from Easiest (1) to Hardest (7) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                Progresión: de más intuitiva (1) a más aguda (7)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CARO_KANN_REPERTOIRE.lines.map((line) => {
                const lm = computeLineMastery(line, progressMap, nowMs);
                const selected = line.id === selectedLine.id;
                return (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => setSelectedLineId(line.id)}
                    className={`text-left rounded-2xl p-3.5 border transition ${
                      selected
                        ? 'bg-[var(--surface)] border-[#FF6600] ring-2 ring-[#FF6600]/20 shadow-sm'
                        : 'lotus-card hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[var(--inset)] text-[var(--ink)] num-t">
                            Nivel {line.difficultyOrder}
                          </span>
                          <span className="text-[10px] font-bold text-[var(--ink-50)]">{line.eco}</span>
                          <span className="text-[10px] font-bold text-[#FF6600]">{line.difficulty}</span>
                        </div>
                        <div className="text-sm font-black mt-1 leading-tight">{line.shortName}</div>
                        <div className="text-[11px] text-[var(--ink-50)] mt-0.5 truncate">
                          {Math.ceil(line.plies.length / 2)} jugadas · {line.character}
                        </div>
                      </div>
                      <div
                        className={`w-11 h-11 rounded-full flex flex-col items-center justify-center text-[10px] font-black num-t shrink-0 border-2 ${
                          lm.needsReview
                            ? 'border-[#FF6600] text-[#FF6600] bg-[var(--orange-soft)]'
                            : lm.stepsOutOf10 >= 2
                              ? 'border-[#42C946] text-[#2F8D1B] bg-[#42C946]/10'
                              : 'border-[var(--border-strong)] text-[var(--ink-50)]'
                        }`}
                      >
                        <span>{lm.stepsOutOf10}/10</span>
                        {lm.decayedAny && <span className="text-[8px] leading-none">Repasar</span>}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Line Lotus Vertical Curved Node Path */}
          <div className="lotus-card rounded-3xl p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#C6283B] text-white text-[10px] font-black">
                    Nivel {selectedLine.difficultyOrder} · {selectedLine.eco}
                  </span>
                  <span className="text-xs font-bold text-[var(--ink-50)]">
                    {selectedLine.theoryEndLabel}
                  </span>
                </div>
                <h3 className="text-base font-black mt-1">{selectedLine.name}</h3>
                <p className="text-xs text-[var(--ink-70)] mt-0.5">{selectedLine.tagline}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenTrainer(selectedLine, selectedLine.chunks[0], 'briefing')}
                  className="px-3 py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#C6283B]" />
                  Planes
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTrainer(selectedLine, selectedLine.chunks[0], 'study')}
                  className="px-3 py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 text-[#FF6600]" />
                  Narración
                </button>
              </div>
            </div>

            <div className="relative py-4 flex flex-col items-center gap-5">
              {/* Decorative Lotus flower */}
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

                    <button
                      type="button"
                      onClick={() => onOpenTrainer(selectedLine, chunk, 'drill')}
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

                      <span className="text-[11px] font-black num-t text-[var(--ink-70)] -mt-1">
                        {eff.steps}/10
                        {eff.decayedSteps > 0 && (
                          <span className="text-[#FF6600] ml-1">(-{eff.decayedSteps})</span>
                        )}
                      </span>
                      <span className="mt-0.5 text-xs font-black text-center max-w-[190px] leading-tight">
                        {chunk.title}
                      </span>
                      <span className="text-[10px] text-[var(--ink-50)] text-center max-w-[200px]">
                        {chunk.subtitle}
                      </span>
                    </button>
                  </div>
                );
              })}

              {/* Exact Lotus Shield Node: Test de Rango */}
              <button
                type="button"
                onClick={() => onLaunchMasterySession('rank_test')}
                className="group flex flex-col items-center pt-2 focus:outline-none"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2FA934] to-[#46CE4B] text-white flex items-center justify-center shadow-lg ring-4 ring-[#42C946]/25 transition group-hover:scale-105">
                  <Shield className="w-8 h-8" />
                </div>
                <span className="mt-1.5 text-xs font-black text-[#2F8D1B]">
                  Test de Rango (Aleatorio)
                </span>
                <span className="text-[10px] text-[var(--ink-50)]">
                  Mezcla posiciones de tus líneas estudiadas
                </span>
              </button>
            </div>
          </div>

          {/* EXACT Lotus Floating Bottom Action Pills ("Mejora tu dominio" | "Aprende nuevas líneas") */}
          <div className="fixed bottom-16 inset-x-0 z-30 pointer-events-none px-3">
            <div className="max-w-[540px] mx-auto grid grid-cols-2 gap-2 pointer-events-auto">
              <button
                type="button"
                onClick={() => onLaunchMasterySession('mastery')}
                className="py-2.5 px-3 rounded-2xl lotus-btn-orange text-xs font-black shadow-lg inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Mejora tu dominio
                {needsMasteryReviewCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[10px] num-t">
                    {needsMasteryReviewCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenTrainer(firstUnlearnedTarget.line, firstUnlearnedTarget.chunk, 'drill')
                }
                className="py-2.5 px-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-black shadow-lg inline-flex items-center justify-center gap-1.5 transition active:scale-98"
              >
                <Star className="w-3.5 h-3.5 fill-current" />
                Aprende nuevas líneas
              </button>
            </div>
          </div>
        </>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 2: VARIANTES (EXACT LOTUS 2-COLUMN MINI-BOARDS GRID!)     */}
      {/* ================================================================= */}
      {subTab === 'variantes' && (
        <div className="space-y-3">
          <div className="px-1 text-xs text-[var(--ink-50)]">
            Las 7 variantes de la Defensa Caro-Kann ordenadas de menor a mayor dificultad. Pulsa cualquiera para entrenarla o estudiar sus planes.
          </div>

          <div className="grid grid-cols-2 gap-3">
            {CARO_KANN_REPERTOIRE.lines.map((line) => {
              const preview = getPositionAtPly(line.plies, line.previewPly ?? 10);
              const lm = computeLineMastery(line, progressMap, nowMs);
              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => {
                    setSelectedLineId(line.id);
                    onOpenTrainer(line, line.chunks[0], 'drill');
                  }}
                  className="lotus-card rounded-2xl p-2.5 text-left space-y-2 hover:border-[#FF6600] transition active:scale-98"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[var(--inset)] text-[var(--ink)] num-t">
                      {line.difficultyOrder}. {line.eco}
                    </span>
                    <span
                      className={`text-[10px] font-black num-t ${
                        lm.needsReview ? 'text-[#FF6600]' : 'text-[#2F8D1B]'
                      }`}
                    >
                      {lm.stepsOutOf10}/10
                    </span>
                  </div>

                  <div className="text-xs font-black leading-tight line-clamp-2 min-h-[2rem]">
                    {line.shortName}
                  </div>

                  <MiniBoardPreview
                    fen={preview.fen}
                    orientation="b"
                    lastMove={preview.lastMove}
                  />

                  <div className="flex items-center justify-between text-[10px] text-[var(--ink-50)] pt-0.5">
                    <span className="font-bold text-[#FF6600]">{line.difficulty}</span>
                    <span className="num-t">{Math.ceil(line.plies.length / 2)} jugadas</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 3: PLANES ESTRATÉGICOS COMPARADOS                         */}
      {/* ================================================================= */}
      {subTab === 'planes' && (
        <div className="space-y-3">
          {CARO_KANN_REPERTOIRE.lines.map((line) => (
            <div key={line.id} className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#C6283B] text-white mr-1.5">
                    Nivel {line.difficultyOrder} · {line.eco}
                  </span>
                  <span className="text-sm font-black">{line.shortName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTrainer(line, line.chunks[0], 'briefing')}
                  className="text-xs font-black text-[#FF6600] shrink-0"
                >
                  Abrir →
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
    </div>
  );
}
