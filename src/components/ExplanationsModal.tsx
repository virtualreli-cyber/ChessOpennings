import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  CornerUpLeft,
  GitBranch,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { GlossaryChips } from './GlossaryChips';
import {
  formatEval,
  formatMoveNumber,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import {
  analyzeFinalBoardPresentState,
  buildLineTaxonomy,
} from '../engine/openingTaxonomy';
import {
  buildAmateurPlanDiagnostics,
  buildOpeningMoveVisuals,
} from '../engine/moveVisuals';
import { findOpeningLineById, findRepertoireById } from '../data/openings/repertoires';
import {
  loadOpeningEnrichment,
  type CuratedLineEnrichment,
} from '../data/openings/enrichmentLoader';
import { speechNarrator } from '../engine/speechNarrator';
import { useBackHandler } from '../engine/backNavigation';
import type {
  AppSettings,
  CoachArrow,
  OpeningLine,
  PlySideline,
  ZoneSquare,
} from '../types/chess';
import type { BoardSquareHighlight } from '../types/fundamentals';

interface ExplanationsModalProps {
  openingName?: string;
  line: OpeningLine;
  initialPlyIndex?: number;
  settings: AppSettings;
  onClose: () => void;
}

/**
 * Pixel-accurate STATIC (zero-zoom, zero-pull-scroll) Lotus Chess "Explicaciones" modal:
 * - Closes ONLY with top-right ✕ button.
 * - Outer window is 100% locked/static (`fixed inset-0 h-dvh w-screen overflow-hidden overscroll-none`).
 * - Long text scrolls smoothly ONLY inside the glued explanation card without moving the board or buttons.
 * - Upgraded 3-slide green "El plan" finale with highlighted pawn structure squares & strategic arrows
 *   exactly like Lotus Chess!
 */
export function ExplanationsModal({
  openingName = 'Defensa Caro-Kann',
  line,
  initialPlyIndex = 0,
  settings,
  onClose,
}: ExplanationsModalProps) {
  // 0..plies-1: each move | plies: Structure | plies+1: White Plan | plies+2: Black Plan + Transition
  const totalSteps = line.plies.length + 3;
  const [step, setStep] = useState<number>(
    Math.max(0, Math.min(totalSteps - 1, initialPlyIndex)),
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [enrichment, setEnrichment] = useState<CuratedLineEnrichment | null>(null);
  // Inline Detour / Sideline viewer state (stays anchored to exact main-line ply!)
  const [activeSideline, setActiveSideline] = useState<PlySideline | null>(null);
  const [sidelineStepIdx, setSidelineStepIdx] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    void loadOpeningEnrichment(line.repertoireId).then((map) => {
      if (!cancelled) setEnrichment(map[line.id] ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [line.id, line.repertoireId]);

  useBackHandler(true, () => {
    speechNarrator.stop();
    if (activeSideline) {
      setActiveSideline(null);
      setSidelineStepIdx(0);
      return;
    }
    onClose();
  });

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechNarrator.stop();
    };
  }, []);

  const isStructureSlide = step === line.plies.length;
  const isPlanWhite = step === line.plies.length + 1;
  const isPlanBlack = step === line.plies.length + 2;
  const isPlanSlide = isStructureSlide || isPlanWhite || isPlanBlack;

  const plyCount = isPlanSlide ? line.plies.length : step + 1;
  const prevBoardPos = useMemo(
    () => getPositionAtPly(line.plies, Math.max(0, plyCount - 1)),
    [line.plies, plyCount],
  );
  const boardPos = useMemo(
    () => getPositionAtPly(line.plies, plyCount),
    [line.plies, plyCount],
  );
  const finalPos = useMemo(
    () => getPositionAtPly(line.plies, line.plies.length),
    [line.plies],
  );
  const planDiagnostics = useMemo(
    () => buildAmateurPlanDiagnostics(finalPos.fen),
    [finalPos.fen],
  );
  const presentSnapshot = useMemo(
    () => analyzeFinalBoardPresentState(finalPos.fen),
    [finalPos.fen],
  );
  const taxonomy = useMemo(() => {
    const siblings = findRepertoireById(line.repertoireId)?.lines ?? [];
    return buildLineTaxonomy(line, siblings);
  }, [line]);

  const rawCurrentPly = !isPlanSlide ? line.plies[step] : null;
  const plyOverride = !isPlanSlide ? enrichment?.plies?.[step] : undefined;
  const currentPly = useMemo(() => {
    if (!rawCurrentPly) return null;
    if (!plyOverride) return rawCurrentPly;
    return {
      ...rawCurrentPly,
      narracion: plyOverride.narracion ?? rawCurrentPly.narracion,
      realThreat: plyOverride.realThreat ?? rawCurrentPly.realThreat,
      visualArrows: plyOverride.visualArrows ?? rawCurrentPly.visualArrows,
      visualSquares: plyOverride.visualSquares ?? rawCurrentPly.visualSquares,
      zoneSquares: plyOverride.zoneSquares ?? rawCurrentPly.zoneSquares,
      sidelines: plyOverride.sidelines ?? rawCurrentPly.sidelines,
    };
  }, [rawCurrentPly, plyOverride]);

  const effectivePlans = useMemo(
    () => ({
      ...line.plans,
      ...(enrichment?.plans ?? {}),
    }),
    [line.plans, enrichment?.plans],
  );
  const planVisuals = enrichment?.planVisuals ?? line.planVisuals;

  // Build step-by-step frames when inspecting an inline Sideline / Trap detour
  const sidelineFrames = useMemo(() => {
    if (!activeSideline || isPlanSlide) return null;
    const startFen = activeSideline.replacesMainPly ? prevBoardPos.fen : boardPos.fen;
    const basePlyNumber = activeSideline.replacesMainPly ? step : step + 1;
    const chess = new Chess(startFen);
    const frames: Array<{
      fen: string;
      lastMove?: [string, string];
      moveLabel: string;
      explanation: string;
      arrows: CoachArrow[];
      highlights: BoardSquareHighlight[];
      zones: ZoneSquare[];
      isTrigger: boolean;
    }> = [];

    try {
      const trig = chess.move(activeSideline.triggerSan);
      if (!trig) return null;
      const trigBrush: CoachArrow['brush'] =
        activeSideline.verdict === 'mala' || activeSideline.verdict === 'trampa'
          ? 'red'
          : activeSideline.verdict === 'imprecisa'
            ? 'yellow'
            : 'blue';
      frames.push({
        fen: chess.fen(),
        lastMove: [trig.from, trig.to],
        moveLabel: `${formatMoveNumber(basePlyNumber)} ${toSpanishSan(trig.san)}`,
        explanation: activeSideline.whyTempting,
        arrows: [{ from: trig.from, to: trig.to, brush: trigBrush }],
        highlights: [{ square: trig.to, brush: trigBrush }],
        zones: [],
        isTrigger: true,
      });

      let curPly = basePlyNumber + 1;
      for (const st of activeSideline.steps) {
        const mv = chess.move(st.san);
        if (!mv) break;
        const autoArrows: CoachArrow[] =
          st.arrows && st.arrows.length > 0
            ? st.arrows
            : [{ from: mv.from, to: mv.to, brush: mv.color === line.color ? 'green' : 'yellow' }];
        frames.push({
          fen: chess.fen(),
          lastMove: [mv.from, mv.to],
          moveLabel: `${formatMoveNumber(curPly)} ${toSpanishSan(mv.san)}`,
          explanation: st.explanation,
          arrows: autoArrows,
          highlights: st.highlightSquares ?? [{ square: mv.to, brush: mv.color === line.color ? 'green' : 'yellow' }],
          zones: st.zoneSquares ?? [],
          isTrigger: false,
        });
        curPly += 1;
      }
    } catch {
      return null;
    }
    return frames;
  }, [activeSideline, isPlanSlide, prevBoardPos.fen, boardPos.fen, step, line.color]);

  const activeSidelineFrame =
    sidelineFrames && sidelineFrames.length > 0
      ? sidelineFrames[Math.min(sidelineStepIdx, sidelineFrames.length - 1)]
      : null;

  const activeMilestone = !isPlanSlide
    ? taxonomy.milestones.find((m) => m.plyIndex === step) ?? null
    : null;
  const progressPct = Math.round(((step + 1) / totalSteps) * 100);

  const presentStructureText = useMemo(() => {
    const raw = effectivePlans.estructuraPeones.trim();
    const cleaned = raw.replace(/^Tras\s+[^,.;]+(?:,\s*|\s+(?:queda|surgen|se\s+forma|las\s+Blancas|las\s+Negras)\s+)/i, (match) => {
      if (/queda/i.test(match)) return 'En el tablero queda ';
      if (/surgen/i.test(match)) return 'En el tablero surgen ';
      if (/se\s+forma/i.test(match)) return 'En el tablero hay ';
      return '';
    });
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }, [effectivePlans.estructuraPeones]);

  const { arrows, highlightSquares, zoneSquares } = useMemo<{
    arrows: CoachArrow[];
    highlightSquares: BoardSquareHighlight[];
    zoneSquares: ZoneSquare[];
  }>(() => {
    if (activeSidelineFrame) {
      return {
        arrows: activeSidelineFrame.arrows,
        highlightSquares: activeSidelineFrame.highlights,
        zoneSquares: activeSidelineFrame.zones,
      };
    }
    if (isStructureSlide) {
      return {
        arrows: planVisuals?.structureArrows ?? [],
        highlightSquares:
          planVisuals?.structureHighlights ??
          [
            ...planDiagnostics.structureSquares,
            ...planDiagnostics.whitePlanHighlights,
            ...planDiagnostics.blackPlanHighlights,
          ].slice(0, 8),
        zoneSquares: planVisuals?.structureZones ?? [],
      };
    }
    if (isPlanWhite) {
      return {
        arrows: planVisuals?.whiteArrows ?? planDiagnostics.whitePlanArrows,
        highlightSquares: planVisuals?.whiteHighlights ?? planDiagnostics.whitePlanHighlights,
        zoneSquares: planVisuals?.whiteZones ?? [],
      };
    }
    if (isPlanBlack) {
      return {
        arrows: planVisuals?.blackArrows ?? planDiagnostics.blackPlanArrows,
        highlightSquares: planVisuals?.blackHighlights ?? planDiagnostics.blackPlanHighlights,
        zoneSquares: planVisuals?.blackZones ?? [],
      };
    }
    // Prefer curated visuals synchronized 1:1 with the explanation text!
    if (
      currentPly &&
      ((currentPly.visualArrows && currentPly.visualArrows.length > 0) ||
        (currentPly.visualSquares && currentPly.visualSquares.length > 0) ||
        (currentPly.zoneSquares && currentPly.zoneSquares.length > 0))
    ) {
      return {
        arrows: currentPly.visualArrows ?? [],
        highlightSquares: currentPly.visualSquares ?? [],
        zoneSquares: currentPly.zoneSquares ?? [],
      };
    }
    if (!boardPos.lastMove) return { arrows: [], highlightSquares: [], zoneSquares: [] };
    const fallback = buildOpeningMoveVisuals({
      fenBefore: prevBoardPos.fen,
      fenAfter: boardPos.fen,
      from: boardPos.lastMove[0],
      to: boardPos.lastMove[1],
      moverColor: step % 2 === 0 ? 'w' : 'b',
    });
    return { ...fallback, zoneSquares: [] };
  }, [
    activeSidelineFrame,
    isStructureSlide,
    isPlanWhite,
    isPlanBlack,
    planVisuals,
    planDiagnostics,
    currentPly,
    boardPos.lastMove,
    boardPos.fen,
    prevBoardPos.fen,
    step,
  ]);

  const toggleVoice = () => {
    if (!settings.voiceNarrationEnabled || !speechNarrator.isSupported()) return;
    if (isSpeaking) {
      speechNarrator.stop();
      return;
    }
    if (currentPly) {
      speechNarrator.speakPly(currentPly, step, true);
    } else if (isStructureSlide) {
      speechNarrator.speakText(
        `Posición actual en ${line.shortName}. ${presentSnapshot.summaryBullets.join(' ')} ${presentStructureText}`,
      );
    } else if (isPlanWhite) {
      speechNarrator.speakText(
        `Plan futuro de las Blancas: ${line.plans.planesBlancas.join(' ')}`,
      );
    } else {
      speechNarrator.speakText(
        `Plan futuro de las Negras: ${line.plans.planesNegras.join(' ')}`,
      );
    }
  };

  useEffect(() => {
    speechNarrator.stop();
    if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
      if (currentPly) speechNarrator.speakPly(currentPly, step, false);
      else if (isStructureSlide) speechNarrator.speakText(`Posición actual. ${presentStructureText}`);
      else if (isPlanWhite) speechNarrator.speakText(`Plan futuro de las Blancas. ${line.plans.planesBlancas[0]}`);
      else if (isPlanBlack) speechNarrator.speakText(`Plan futuro de las Negras. ${line.plans.planesNegras[0]}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <div className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation">
      {/* Static Compact Header (Opening + Exact Line + Close X only) */}
      <header className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="w-10 text-[11px] font-black text-[var(--ink-50)] num-t">
            {step + 1}/{totalSteps}
          </div>
          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm sm:text-[15px] font-black leading-tight break-words">
              Explicaciones · {openingName}
            </h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug break-words">
              {line.shortName} ({line.eco})
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              onClose();
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--inset)]"
            aria-label="Cerrar explicaciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4px Lotus Progress Bar */}
        <div className="w-full h-1 rounded-full bg-[var(--inset)] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              isPlanSlide ? 'bg-[#38BA3C]' : 'bg-[#FF7A00]'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Hierarchical Opening Taxonomy Breadcrumb Strip (Broadest -> Exact Defining Move!) */}
        {taxonomy.milestones.length > 0 && (
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pt-0.5 pb-0.5">
            {taxonomy.milestones.map((m, idx) => {
              const isCurrent = !isPlanSlide && step === m.plyIndex;
              return (
                <div key={`${m.plyIndex}-${m.name}`} className="flex items-center gap-1 shrink-0">
                  {idx > 0 && <ChevronRight className="w-3 h-3 text-[var(--ink-50)] shrink-0" />}
                  <button
                    type="button"
                    onClick={() => setStep(m.plyIndex)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black transition inline-flex items-center gap-1 ${
                      m.isDefiningMove
                        ? isCurrent
                          ? 'bg-[#FF6600] text-white shadow-xs ring-2 ring-[#FF6600]/35'
                          : 'bg-[var(--orange-soft)] text-[#FF6600] border border-[#FF6600]/45'
                        : isCurrent
                          ? 'bg-[#1E62D0] text-white shadow-xs'
                          : 'bg-[var(--inset)] text-[var(--ink-70)] hover:text-[var(--ink)]'
                    }`}
                    title={`${m.levelLabel}: ${m.name} (${m.moveLabel})`}
                  >
                    {m.isDefiningMove && <Sparkles className="w-2.5 h-2.5 shrink-0" />}
                    <span className="num-t opacity-85">{m.moveLabel}</span>
                    <span>{m.name}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Single-line Eval + Jump-to-Plan + Voice Row */}
        <div className="flex items-center justify-between text-xs pt-0.5 gap-2">
          <span className="text-[var(--ink-70)]">
            Evaluación:{' '}
            <strong className="num-t text-[var(--ink)]">
              {formatEval(currentPly ? currentPly.evalCp : line.plies[line.plies.length - 1].evalCp)}
            </strong>
          </span>

          <div className="flex items-center gap-1.5">
            {!isPlanSlide && (
              <button
                type="button"
                onClick={() => setStep(line.plies.length)}
                className="px-2.5 py-0.5 rounded-full bg-[#38BA3C]/15 text-[#2F8D1B] text-[11px] font-black"
              >
                Ir al plan
              </button>
            )}

            {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
              <button
                type="button"
                onClick={toggleVoice}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-black inline-flex items-center gap-1 transition ${
                  isSpeaking ? 'bg-[#FF6600] text-white' : 'lotus-btn-peach'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                {isSpeaking ? 'Parar' : 'Escuchar'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Static Board + Inner-Scrollable Glued Text Card (Board stays pixel-locked even inside detours!) */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto overflow-hidden">
        <div className="px-1 sm:px-2 shrink-0 flex justify-center">
          <ChessBoard
            fen={activeSidelineFrame ? activeSidelineFrame.fen : boardPos.fen}
            orientation={line.color}
            interactive={false}
            lastMove={
              activeSidelineFrame
                ? activeSidelineFrame.lastMove
                : isPlanSlide
                  ? undefined
                  : boardPos.lastMove
            }
            arrows={arrows}
            highlightSquares={highlightSquares}
            zoneSquares={zoneSquares}
            onMove={() => {}}
            maxWidthClass="max-w-[min(100%,42dvh)]"
          />
        </div>

        {/* Compact Amateur Visual Color Legend */}
        <div className="shrink-0 mx-2 mt-1 flex items-center justify-center gap-3 flex-wrap text-[10px] font-bold text-[var(--ink-50)]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#3b9a3e]" />
            {isPlanSlide ? 'Plan / expansión' : 'Jugada / idea'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#d63333]" />
            {isPlanSlide ? 'Debilidad / objetivo' : 'Ataque / trampa'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
            Ruptura / línea
          </span>
        </div>

        {/* ONLY THIS INNER BOX SCROLLS when explanation text is long! */}
        <div
          className={`flex-1 min-h-0 mt-1.5 mx-1 sm:mx-2 rounded-2xl overflow-y-auto overscroll-contain touch-pan-y px-3.5 py-2.5 transition-colors ${
            activeSideline
              ? 'bg-[#7C3AED]/10 border border-[#7C3AED]/35 text-[var(--ink)]'
              : isPlanSlide
                ? 'bg-[#38BA3C] text-white shadow-inner'
                : 'bg-[var(--banner)] text-[var(--ink)]'
          }`}
        >
          {activeSideline && activeSidelineFrame && sidelineFrames ? (
            <div className="space-y-2.5 select-text">
              <div className="px-2.5 py-1.5 rounded-xl bg-[#7C3AED] text-white flex items-center justify-between gap-2 shadow-2xs">
                <div className="min-w-0 flex items-center gap-1.5">
                  {activeSideline.kind === 'trap_avoid' || activeSideline.kind === 'trap_punish' ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-300" />
                  ) : (
                    <GitBranch className="w-3.5 h-3.5 shrink-0 text-purple-200" />
                  )}
                  <span className="text-xs font-black leading-tight break-words">
                    Desvío · {activeSideline.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    speechNarrator.stop();
                    setActiveSideline(null);
                    setSidelineStepIdx(0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white text-[#6D28D9] text-[11px] font-black inline-flex items-center gap-1 shrink-0 active:scale-95 transition"
                >
                  <CornerUpLeft className="w-3 h-3" />
                  Volver a la línea
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#7C3AED] text-white text-xs font-black num-t">
                    {activeSidelineFrame.moveLabel}
                  </span>
                  <span className="text-xs font-black text-[#6D28D9] dark:text-purple-300">
                    Paso {sidelineStepIdx + 1} de {sidelineFrames.length}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10.5px] font-black uppercase ${
                    activeSideline.verdict === 'mala' || activeSideline.verdict === 'trampa'
                      ? 'bg-[#E53935]/15 text-[#C6283B]'
                      : activeSideline.verdict === 'imprecisa'
                        ? 'bg-amber-500/18 text-amber-700 dark:text-amber-300'
                        : 'bg-[#38BA3C]/15 text-[#2F8D1B]'
                  }`}
                >
                  {activeSideline.verdict === 'trampa'
                    ? 'Celada táctica'
                    : activeSideline.verdict === 'mala'
                      ? 'Error castigado'
                      : activeSideline.verdict === 'imprecisa'
                        ? 'Imprecisa'
                        : 'Alternativa jugable'}
                </span>
              </div>

              <p className="text-[15px] font-medium leading-relaxed text-[var(--ink)]">
                {activeSidelineFrame.explanation}
              </p>

              {activeSideline.transposesToLineId && (() => {
                const target = findOpeningLineById(activeSideline.transposesToLineId);
                return target ? (
                  <div className="rounded-xl bg-[#2563EB]/10 border border-[#2563EB]/30 px-3 py-2 text-[13px] font-bold text-[#1E62D0] dark:text-blue-300">
                    🔀 Esta alternativa transpone a la línea <strong>{target.shortName}</strong> ({target.eco}).
                  </div>
                ) : null;
              })()}

              <div className="rounded-xl bg-[var(--orange-soft)] border border-[#FF6600]/30 px-3 py-2 text-[13.5px] leading-relaxed">
                <strong className="text-[#FF6600]">Qué recordar:</strong> {activeSideline.memoryRule}
              </div>

              <GlossaryChips text={`${activeSidelineFrame.explanation} ${activeSideline.memoryRule}`} />
            </div>
          ) : currentPly ? (
            <div className="space-y-2 select-text">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-black num-t ${
                      step % 2 === 0
                        ? 'bg-white text-[#111820] border border-[var(--border)]'
                        : 'bg-[#1a2229] text-white'
                    }`}
                  >
                    {formatMoveNumber(step)} {toSpanishSan(currentPly.san)}
                  </span>
                  <span className="text-[11px] font-bold text-[var(--ink-50)]">
                    {step % 2 === 0 ? 'Blancas' : 'Negras'}
                  </span>
                </div>

                {activeMilestone && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black inline-flex items-center gap-1 ${
                      activeMilestone.isDefiningMove
                        ? 'bg-[#FF6600] text-white'
                        : 'bg-[#1E62D0]/15 text-[#1E62D0] dark:text-[#60A5FA]'
                    }`}
                  >
                    {activeMilestone.isDefiningMove && <Sparkles className="w-3 h-3" />}
                    {activeMilestone.isDefiningMove
                      ? `Define esta línea · ${activeMilestone.name}`
                      : `${activeMilestone.levelLabel}: ${activeMilestone.name}`}
                  </span>
                )}
              </div>

              {/* Milestone box explaining what branch this exact move enters */}
              {activeMilestone && (
                <div
                  className={`rounded-xl px-3 py-2 text-[13.5px] leading-relaxed font-semibold ${
                    activeMilestone.isDefiningMove
                      ? 'bg-[#FF6600]/12 border border-[#FF6600]/35 text-[var(--ink)]'
                      : 'bg-[#1E62D0]/10 border border-[#1E62D0]/25 text-[var(--ink)]'
                  }`}
                >
                  {activeMilestone.description}
                </div>
              )}

              {/* Single clear, non-redundant move explanation */}
              <p className="text-[15px] font-medium leading-relaxed text-[var(--ink)]">
                {currentPly.narracion}
              </p>

              {/* Show concrete tactical threat ONLY when the move genuinely threatens/checks/pins */}
              {currentPly.realThreat && (
                <div className="flex items-start gap-2 rounded-xl bg-[#C6283B]/10 border border-[#C6283B]/25 px-3 py-2 text-[13.5px] leading-relaxed">
                  <Zap className="w-4 h-4 text-[#C6283B] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#C6283B]">Amenaza concreta: </strong>
                    <span className="text-[var(--ink)]">{currentPly.realThreat}</span>
                  </div>
                </div>
              )}

              {/* Inline Sidelines & Traps chips (explore without EVER losing your place in the main line!) */}
              {currentPly.sidelines && currentPly.sidelines.length > 0 && (
                <div className="pt-1 space-y-1.5">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)]">
                    Celadas y alternativas en este punto (toca para ver sin salirte de la línea)
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {currentPly.sidelines.map((sl) => {
                      const isTrap = sl.kind === 'trap_avoid' || sl.kind === 'trap_punish';
                      return (
                        <button
                          key={sl.id}
                          type="button"
                          onClick={() => {
                            speechNarrator.stop();
                            setActiveSideline(sl);
                            setSidelineStepIdx(0);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl border transition active:scale-99 flex items-center justify-between gap-2 ${
                            sl.kind === 'trap_avoid'
                              ? 'bg-[#E53935]/10 border-[#E53935]/35 text-[#B91C1C] dark:text-red-300'
                              : sl.kind === 'trap_punish'
                                ? 'bg-[#FF6600]/12 border-[#FF6600]/35 text-[#C2410C] dark:text-orange-300'
                                : 'bg-[#7C3AED]/10 border-[#7C3AED]/30 text-[#6D28D9] dark:text-purple-300'
                          }`}
                        >
                          <div className="min-w-0 flex items-center gap-2">
                            {sl.kind === 'trap_avoid' ? (
                              <ShieldAlert className="w-4 h-4 shrink-0" />
                            ) : isTrap ? (
                              <AlertTriangle className="w-4 h-4 shrink-0" />
                            ) : (
                              <GitBranch className="w-4 h-4 shrink-0" />
                            )}
                            <span className="text-xs sm:text-[13px] font-black leading-snug break-words">
                              {sl.title}
                            </span>
                          </div>
                          <span className="text-[11px] font-black shrink-0 inline-flex items-center gap-0.5 opacity-90">
                            Ver ({sl.steps.length + 1} jug.)
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tappable Amateur Glossary Chips ("¿Qué es clavada / fianchetto...?") */}
              <GlossaryChips
                text={`${activeMilestone?.description ?? ''} ${currentPly.narracion} ${currentPly.realThreat ?? ''}`}
              />
            </div>
          ) : isStructureSlide ? (
            <div className="space-y-2.5 text-white select-text">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  El plan · 1/3 · Qué hay ahora en el tablero
                </span>
                {planVisuals?.linkedPawnStructureLabel && (
                  <span className="text-[11px] font-black bg-black/22 px-2.5 py-0.5 rounded-full">
                    🧱 {planVisuals.linkedPawnStructureLabel}
                  </span>
                )}
              </div>
              <p className="text-[14.5px] font-bold leading-relaxed">{presentStructureText}</p>
              <ul className="space-y-1.5 text-[14px] leading-relaxed text-white/95 pt-1 border-t border-white/25">
                {presentSnapshot.summaryBullets.map((b, i) => (
                  <li key={i} className="bg-black/12 rounded-xl px-3 py-2">
                    • {b}
                  </li>
                ))}
                {planDiagnostics.amateurWeaknesses.map((w, i) => (
                  <li key={`w-${i}`} className="bg-[#991B1B]/45 border border-white/20 rounded-xl px-3 py-2">
                    🎯 <strong>Debilidad en rojo:</strong> {w}
                  </li>
                ))}
              </ul>
              {planVisuals?.rememberSummary && (
                <div className="bg-black/25 border border-white/30 rounded-xl px-3 py-2 text-[14px] leading-relaxed">
                  ⭐ <strong>Qué recordar:</strong> {planVisuals.rememberSummary}
                </div>
              )}
              <GlossaryChips
                variant="onGreen"
                text={`${presentStructureText} ${presentSnapshot.summaryBullets.join(' ')} ${planDiagnostics.amateurWeaknesses.join(' ')}`}
              />
            </div>
          ) : isPlanWhite ? (
            <div className="space-y-2.5 text-white select-text">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  El plan · 2/3 · Blancas en adelante (flechas verdes)
                </span>
              </div>
              <div className="bg-black/18 border border-white/20 rounded-xl px-3 py-2 text-[14px] leading-relaxed">
                🧭 {planDiagnostics.whiteExpansionHint}
              </div>
              <ul className="space-y-2 text-[14.5px] leading-relaxed font-medium">
                {effectivePlans.planesBlancas.map((p, i) => (
                  <li key={i} className="bg-black/12 rounded-xl px-3 py-2">
                    <strong>{i + 1}.</strong> {p}
                  </li>
                ))}
              </ul>
              <GlossaryChips
                variant="onGreen"
                text={`${planDiagnostics.whiteExpansionHint} ${effectivePlans.planesBlancas.join(' ')}`}
              />
            </div>
          ) : (
            <div className="space-y-2.5 text-white select-text">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full">
                  El plan · 3/3 · Negras en adelante (flechas naranjas)
                </span>
              </div>
              <div className="bg-black/18 border border-white/20 rounded-xl px-3 py-2 text-[14px] leading-relaxed">
                🧭 {planDiagnostics.blackExpansionHint}
              </div>
              <ul className="space-y-2 text-[14.5px] leading-relaxed font-medium">
                {effectivePlans.planesNegras.map((p, i) => (
                  <li key={i} className="bg-black/12 rounded-xl px-3 py-2">
                    <strong>{i + 1}.</strong> {p}
                  </li>
                ))}
              </ul>
              {planVisuals?.rememberSummary && (
                <div className="bg-black/25 border border-white/30 rounded-xl px-3 py-2 text-[14px] leading-relaxed">
                  ⭐ <strong>Qué recordar:</strong> {planVisuals.rememberSummary}
                </div>
              )}
              <GlossaryChips
                variant="onGreen"
                text={`${planDiagnostics.blackExpansionHint} ${effectivePlans.planesNegras.join(' ')}`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Static Pinned Bottom Bar: steps inside active detour OR main line */}
      <footer className="max-w-[540px] w-full mx-auto px-3 py-2.5 pb-safe shrink-0 flex items-center gap-2.5">
        {activeSideline && sidelineFrames ? (
          <>
            <button
              type="button"
              onClick={() => setSidelineStepIdx((s) => Math.max(0, s - 1))}
              disabled={sidelineStepIdx === 0}
              className="w-12 h-11 rounded-2xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] disabled:opacity-35 transition active:scale-95 shrink-0"
              aria-label="Paso anterior del desvío"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (sidelineStepIdx < sidelineFrames.length - 1) {
                  setSidelineStepIdx((s) => s + 1);
                } else {
                  setActiveSideline(null);
                  setSidelineStepIdx(0);
                }
              }}
              className="flex-1 h-11 rounded-2xl bg-[#7C3AED] text-white text-sm font-black shadow-md transition active:scale-98"
            >
              {sidelineStepIdx < sidelineFrames.length - 1
                ? `Siguiente jugada del desvío (${sidelineStepIdx + 2}/${sidelineFrames.length})`
                : '↩ Volver a la línea principal'}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="w-12 h-11 rounded-2xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] disabled:opacity-35 transition active:scale-95 shrink-0"
              aria-label="Anterior"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (step < totalSteps - 1) setStep((s) => s + 1);
                else {
                  speechNarrator.stop();
                  onClose();
                }
              }}
              className={`flex-1 h-11 rounded-2xl text-sm font-black transition active:scale-98 ${
                step === totalSteps - 1
                  ? 'bg-[#38BA3C] text-white shadow-md'
                  : 'lotus-btn-orange'
              }`}
            >
              {step === totalSteps - 1 ? 'Terminar' : 'Continuar'}
            </button>
          </>
        )}
      </footer>
    </div>
  );
}
