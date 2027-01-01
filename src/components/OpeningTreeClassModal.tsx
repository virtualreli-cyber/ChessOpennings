import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkPlus,
  Check,
  ChevronRight,
  Circle,
  CornerUpLeft,
  Cpu,
  Dumbbell,
  GitBranch,
  Loader2,
  ShieldAlert,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { GlossaryChips } from './GlossaryChips';
import { SaveCustomLineModal } from './SaveCustomLineModal';
import {
  formatEval,
  formatMoveNumber,
  toSpanishSan,
} from '../engine/chessNotation';
import {
  buildOpeningTree,
  findChildEdgeByUci,
  findSidelineByUci,
  getTreePath,
  type OpeningTree,
  type OpeningTreeSidelineRef,
} from '../engine/openingTree';
import {
  analyzeWhatIfMove,
  resolveWhatIfForMode,
  saveCachedWhatIfBranch,
  type WhatIfBranch,
} from '../engine/whatIfEngine';
import {
  computeBranchStudySummary,
  type LineStudyStatus,
} from '../engine/srsEngine';
import { getOpeningGuide } from '../data/openings/openingGuides';
import {
  analyzeFinalBoardPresentState,
  getTaxonomyMilestonesForSanPath,
} from '../engine/openingTaxonomy';
import {
  buildAmateurPlanDiagnostics,
  buildOpeningMoveVisuals,
} from '../engine/moveVisuals';
import { sanitizeBoardArrows } from '../engine/boardArrows';
import {
  loadOpeningEnrichment,
  type RepertoireEnrichmentMap,
} from '../data/openings/enrichmentLoader';
import {
  enhanceWhatIfWithGroq,
  filterVisualsToMentionedSquares,
} from '../services/groqNarratorService';
import { enhanceWhatIfWithGemini } from '../services/geminiNarratorService';
import { speechNarrator } from '../engine/speechNarrator';
import { soundEngine } from '../engine/soundEngine';
import { useBackHandler } from '../engine/backNavigation';
import {
  resolveAiProvider,
  type AppSettings,
  type ChunkProgress,
  type CoachArrow,
  type OpeningLine,
  type OpeningRepertoire,
  type UserCustomLine,
  type ZoneSquare,
} from '../types/chess';
import type { BoardSquareHighlight } from '../types/fundamentals';

interface OpeningTreeClassModalProps {
  repertoire: OpeningRepertoire;
  settings: AppSettings;
  progressMap?: Map<string, ChunkProgress>;
  initialLineId?: string;
  initialPlyIndex?: number;
  isScratchMode?: boolean;
  favoriteLineIds?: string[];
  onToggleFavoriteLine?: (lineId: string) => void;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
  onClose: () => void;
  onPracticeLine: (line: OpeningLine) => void;
  onOpenSettings?: () => void;
}

interface SidelineState {
  anchorNodeId: string;
  ref: OpeningTreeSidelineRef;
  stepIdx: number; // -1 = trigger move, 0..steps.length-1 = narrated follow-up steps
}

interface WhatIfFrame {
  branch: WhatIfBranch;
  stepIdx: number; // 0 = trigger deviated move, 1..steps.length-1 = Stockfish replies
  originNodeId: string;
  /** Exact move sequence from ply 0 leading INTO this branch (for recursive Save Line) */
  prefixMovesFromRoot: Array<{ san: string; evalCp: number }>;
}

function verdictBadgeClass(verdict: string): string {
  switch (verdict) {
    case 'buena':
      return 'bg-[#38BA3C]/15 text-[#2F8D1B] border-[#38BA3C]/40';
    case 'igualdad':
      return 'bg-[#2563EB]/12 text-[#2563EB] border-[#2563EB]/30';
    case 'imprecisa':
      return 'bg-[#FF6600]/12 text-[#C24E00] border-[#FF6600]/35';
    case 'error':
    case 'grave_error':
    case 'mala':
      return 'bg-[#E53935]/12 text-[#E53935] border-[#E53935]/35';
    default:
      return 'bg-[var(--inset)] text-[var(--ink-70)] border-[var(--border)]';
  }
}

function sidelineKindMeta(kind: OpeningTreeSidelineRef['sideline']['kind']) {
  if (kind === 'trap_punish') {
    return { label: 'Castigar trampa', cls: 'bg-[#38BA3C]/12 text-[#2F8D1B] border-[#38BA3C]/35', icon: Zap };
  }
  if (kind === 'trap_avoid') {
    return { label: 'Trampa a evitar', cls: 'bg-[#E53935]/10 text-[#E53935] border-[#E53935]/30', icon: ShieldAlert };
  }
  if (kind === 'own_alt') {
    return { label: 'Alternativa propia', cls: 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/30', icon: GitBranch };
  }
  return { label: 'Desvío típico', cls: 'bg-[#FF6600]/10 text-[#C24E00] border-[#FF6600]/30', icon: AlertTriangle };
}

function studyStatusBadge(status: LineStudyStatus) {
  if (status === 'completed') {
    return {
      label: 'Estudiada',
      dotCls: 'bg-[#38BA3C]',
      cls: 'bg-[#38BA3C]/15 text-[#2F8D1B] border-[#38BA3C]/35',
    };
  }
  if (status === 'in_progress') {
    return {
      label: 'En curso',
      dotCls: 'bg-[#FF8500]',
      cls: 'bg-[#FF8500]/15 text-[#C24E00] dark:text-[#FF9E44] border-[#FF8500]/35',
    };
  }
  return {
    label: 'Nueva',
    dotCls: 'bg-[#2563EB]/75',
    cls: 'bg-[#2563EB]/10 text-[#1D4ED8] dark:text-blue-300 border-[#2563EB]/25',
  };
}

/**
 * Unified Interactive Opening Tree ("Estilo Luisón") — the default way to learn,
 * explore branches/traps, inspect opening guides, and test any «¿Y si...?» move
 * with Stockfish 19 + optional Gemini/Groq narration.
 */
export function OpeningTreeClassModal({
  repertoire,
  settings,
  progressMap,
  initialLineId,
  initialPlyIndex,
  isScratchMode = false,
  favoriteLineIds = [],
  onToggleFavoriteLine,
  onSaveCustomLine,
  onClose,
  onPracticeLine,
  onOpenSettings,
}: OpeningTreeClassModalProps) {
  const [enrichmentMap, setEnrichmentMap] = useState<RepertoireEnrichmentMap | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string>('root');
  const [didInitNode, setDidInitNode] = useState<boolean>(false);
  const [activeSideline, setActiveSideline] = useState<SidelineState | null>(null);
  const [whatIfStack, setWhatIfStack] = useState<WhatIfFrame[]>([]);
  // 0 = tree move, 1 = El plan 1/3 (Estructura), 2 = El plan 2/3 (Blancas), 3 = El plan 3/3 (Negras)
  const [planSlide, setPlanSlide] = useState<0 | 1 | 2 | 3>(0);
  const [isAnalyzingWhatIf, setIsAnalyzingWhatIf] = useState(false);
  const [aiPendingBranchId, setAiPendingBranchId] = useState<string | null>(null);
  const [whatIfError, setWhatIfError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [boardResetKey, setBoardResetKey] = useState(0);
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  const analysisSeqRef = useRef(0);
  const textBoxRef = useRef<HTMLDivElement | null>(null);
  const breadcrumbScrollRef = useRef<HTMLDivElement | null>(null);

  const activeAiProvider = resolveAiProvider(settings);
  const safeProgressMap = useMemo(
    () => progressMap ?? new Map<string, ChunkProgress>(),
    [progressMap],
  );
  const linesById = useMemo(
    () => new Map(repertoire.lines.map((l) => [l.id, l])),
    [repertoire.lines],
  );
  const openingGuide = useMemo(() => getOpeningGuide(repertoire.id), [repertoire.id]);
  const [nowMs] = useState(() => Date.now());

  useEffect(() => {
    setDidInitNode(false);
    setCurrentNodeId('root');
    let cancelled = false;
    void loadOpeningEnrichment(repertoire.id).then((map) => {
      if (!cancelled) setEnrichmentMap(map);
    });
    return () => {
      cancelled = true;
    };
  }, [repertoire.id]);

  const tree: OpeningTree | null = useMemo(() => {
    if (!enrichmentMap) return null;
    return buildOpeningTree(repertoire, enrichmentMap);
  }, [repertoire, enrichmentMap]);

  // Position at the exact requested line & ply when launched from a line or trainer
  useEffect(() => {
    if (!tree || didInitNode) return;
    setDidInitNode(true);
    if (initialLineId && typeof initialPlyIndex === 'number' && initialPlyIndex >= 0) {
      const targetLine = linesById.get(initialLineId);
      if (targetLine) {
        let cursor = 'root';
        const limit = Math.min(initialPlyIndex, targetLine.plies.length - 1);
        for (let i = 0; i <= limit; i++) {
          const san = targetLine.plies[i].san;
          const nextId = cursor === 'root' ? san : `${cursor}/${san}`;
          if (tree.nodes[nextId]) cursor = nextId;
          else break;
        }
        setCurrentNodeId(cursor);
      }
    }
  }, [tree, didInitNode, initialLineId, initialPlyIndex, linesById]);

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechNarrator.stop();
    };
  }, []);

  // Scroll narrative card back to top on every step change
  useEffect(() => {
    textBoxRef.current?.scrollTo({ top: 0 });
    speechNarrator.stop();
  }, [
    currentNodeId,
    planSlide,
    activeSideline?.ref.id,
    activeSideline?.stepIdx,
    whatIfStack.length,
    whatIfStack[whatIfStack.length - 1]?.stepIdx,
  ]);

  useBackHandler(true, () => {
    speechNarrator.stop();
    if (whatIfStack.length > 0) {
      setWhatIfStack((prev) => prev.slice(0, -1));
      setWhatIfError(null);
      return;
    }
    if (activeSideline) {
      setActiveSideline(null);
      return;
    }
    if (planSlide > 0) {
      setPlanSlide((p) => (p - 1) as 0 | 1 | 2 | 3);
      return;
    }
    onClose();
  });

  const currentNode = tree?.nodes[currentNodeId] ?? tree?.nodes.root ?? null;
  const pathNodes = useMemo(
    () => (tree ? getTreePath(tree, currentNodeId) : []),
    [tree, currentNodeId],
  );
  const pathSans = useMemo(
    () => pathNodes.filter((n) => n.plyIndex >= 0 && n.san).map((n) => n.san!),
    [pathNodes],
  );
  const taxonomyMilestones = useMemo(
    () => getTaxonomyMilestonesForSanPath(pathSans),
    [pathSans],
  );
  const activeMilestone = useMemo(() => {
    if (!currentNode || currentNode.plyIndex < 0) return null;
    return taxonomyMilestones.find((m) => m.plyIndex === currentNode.plyIndex) ?? null;
  }, [currentNode, taxonomyMilestones]);

  // Active What-If frame (top of recursive stack), strictly respecting current AI provider mode
  const rawTopWhatIf = whatIfStack.length > 0 ? whatIfStack[whatIfStack.length - 1] : null;
  const topWhatIf = useMemo(() => {
    if (!rawTopWhatIf) return null;
    const branchProvider = rawTopWhatIf.branch.aiEnhanced?.provider ?? 'groq';
    const allowAiOverlay =
      activeAiProvider !== 'off' &&
      Boolean(rawTopWhatIf.branch.aiEnhanced) &&
      branchProvider === activeAiProvider;
    return {
      ...rawTopWhatIf,
      branch: resolveWhatIfForMode(rawTopWhatIf.branch, allowAiOverlay),
    };
  }, [rawTopWhatIf, activeAiProvider]);
  const topWhatIfStep = topWhatIf ? topWhatIf.branch.steps[topWhatIf.stepIdx] : null;

  // Pick best line to train directly from the current tree node (prefers unstarted/in-progress)
  const trainableLine = useMemo(() => {
    if (!currentNode) return repertoire.lines[0] ?? null;
    const candidates = currentNode.lineIds
      .map((id) => linesById.get(id))
      .filter((l): l is OpeningLine => Boolean(l))
      .sort((a, b) => (a.difficultyOrder ?? 99) - (b.difficultyOrder ?? 99));
    if (candidates.length === 1) return candidates[0];
    if (initialLineId) {
      const focused = candidates.find((c) => c.id === initialLineId);
      if (focused) return focused;
    }
    const pending = candidates.find((c) => {
      const sum = computeBranchStudySummary([c.id], linesById, safeProgressMap, nowMs);
      return sum.status !== 'completed';
    });
    return pending ?? candidates[0] ?? repertoire.lines[0] ?? null;
  }, [currentNode, linesById, initialLineId, safeProgressMap, nowMs, repertoire.lines]);

  // Sibling branches at the same move so user can hop between variations without stepping back
  const siblingEdges = useMemo(() => {
    if (!tree || !currentNode || !currentNode.parentId) return [];
    const parent = tree.nodes[currentNode.parentId];
    if (!parent || parent.children.length <= 1) return [];
    return parent.children.filter((c) => c.targetNodeId !== currentNode.id);
  }, [tree, currentNode]);

  // Exact legal move sequence from ply 0 up to the currently displayed position (for "Guardar línea")
  const currentSequenceMoves = useMemo<Array<{ san: string; evalCp: number }>>(() => {
    let raw: Array<{ san: string; evalCp: number }> = [];
    if (topWhatIf) {
      raw = [...topWhatIf.prefixMovesFromRoot];
      for (let i = 0; i <= topWhatIf.stepIdx; i++) {
        const st = topWhatIf.branch.steps[i];
        if (!st) break;
        raw.push({ san: st.san, evalCp: topWhatIf.branch.evalAfterCp });
      }
    } else {
      raw = pathNodes
        .filter((n) => n.plyIndex >= 0 && n.san)
        .map((n) => ({ san: n.san!, evalCp: n.evalCp }));
      if (activeSideline) {
        if (activeSideline.ref.sideline.replacesMainPly && raw.length > 0) {
          raw = raw.slice(0, -1);
        }
        raw.push({ san: activeSideline.ref.sideline.triggerSan, evalCp: 0 });
        for (let i = 0; i <= activeSideline.stepIdx; i++) {
          const st = activeSideline.ref.sideline.steps[i];
          if (!st) break;
          raw.push({ san: st.san, evalCp: 0 });
        }
      }
    }

    // Deterministically validate sequence from move 0 with chess.js
    const chess = new Chess();
    const valid: Array<{ san: string; evalCp: number }> = [];
    for (const m of raw) {
      try {
        const mv = chess.move(m.san);
        if (!mv) break;
        valid.push({ san: mv.san, evalCp: m.evalCp });
      } catch {
        break;
      }
    }
    return valid;
  }, [topWhatIf, pathNodes, activeSideline]);

  const singleFocusedLine = useMemo(() => {
    if (topWhatIf || activeSideline || !currentNode) return null;
    if (currentNode.endingLine) return currentNode.endingLine;
    if (currentNode.lineIds.length === 1) return linesById.get(currentNode.lineIds[0]) ?? null;
    return null;
  }, [topWhatIf, activeSideline, currentNode, linesById]);

  const rootStudySummary = useMemo(
    () =>
      computeBranchStudySummary(
        repertoire.lines.map((l) => l.id),
        linesById,
        safeProgressMap,
        nowMs,
      ),
    [repertoire.lines, linesById, safeProgressMap, nowMs],
  );

  const isPlanSlide = !topWhatIf && !activeSideline && Boolean(currentNode?.endingLine) && planSlide > 0;

  // Auto-scroll breadcrumb strip so the active/latest move is ALWAYS visible
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const container = breadcrumbScrollRef.current;
      if (!container) return;
      const activeEl = container.querySelector<HTMLElement>('[data-breadcrumb-active="true"]');
      if (!activeEl) return;
      const allChips = container.querySelectorAll<HTMLElement>('[data-breadcrumb-chip="true"]');
      const isLast = allChips.length > 0 && allChips[allChips.length - 1] === activeEl;
      if (isLast) {
        container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
      } else {
        activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [currentNodeId, pathNodes.length, activeSideline?.ref.id, whatIfStack.length, isPlanSlide]);
  const isStructureSlide = isPlanSlide && planSlide === 1;
  const isPlanWhite = isPlanSlide && planSlide === 2;
  const isPlanBlack = isPlanSlide && planSlide === 3;

  // Dynamic expanding header subtitle reflecting the exact branch/line being studied
  const dynamicSubtitle = useMemo(() => {
    const lineCount = currentNode?.lineIds.length ?? repertoire.lines.length;
    const isSingleLine = lineCount === 1 && currentNode?.lineNames[0];
    const endingEco = currentNode?.endingLine?.eco;
    const repLower = repertoire.name.toLowerCase();

    // Keep meaningful named sub-branches that add specificity beyond the opening title
    const subNames: string[] = [];
    for (const m of taxonomyMilestones) {
      if (m.level === 'tronco') continue;
      const mLower = m.name.toLowerCase();
      if (repLower.includes(mLower) || mLower.includes(repLower)) continue;
      if (!subNames.some((s) => s.toLowerCase() === mLower)) {
        subNames.push(m.name);
      }
    }

    let base = '';
    if (isSingleLine) {
      const exactName = currentNode!.lineNames[0];
      const ecoPart = endingEco ? ` (${endingEco})` : '';
      const lastBranch = subNames[subNames.length - 1];
      if (lastBranch && !exactName.toLowerCase().includes(lastBranch.toLowerCase())) {
        base = `${lastBranch} · ${exactName}${ecoPart}`;
      } else {
        base = `${exactName}${ecoPart}`;
      }
    } else if (subNames.length > 0) {
      const tail = subNames.slice(-2).join(' · ');
      base = `${tail} · ${lineCount} líneas`;
    } else if (currentNodeId === 'root' || (currentNode && (tree?.trunkPathNodeIds.includes(currentNodeId) ?? false))) {
      base = `Tronco común · ${lineCount} líneas (${repertoire.ecoRange})`;
    } else {
      base = `${lineCount} ${lineCount === 1 ? 'línea' : 'líneas'} (${repertoire.ecoRange})`;
    }

    if (topWhatIf) {
      return `${base} · ¿Y si ${topWhatIf.branch.triggerSanEs}?`;
    }
    if (activeSideline) {
      return `${base} · Desvío ${toSpanishSan(activeSideline.ref.sideline.triggerSan)}`;
    }
    if (isPlanSlide) {
      return `${base} · El plan (${planSlide}/3)`;
    }
    return base;
  }, [
    currentNode,
    currentNodeId,
    repertoire.name,
    repertoire.lines.length,
    repertoire.ecoRange,
    taxonomyMilestones,
    tree?.trunkPathNodeIds,
    topWhatIf,
    activeSideline,
    isPlanSlide,
    planSlide,
  ]);

  // Compute sideline board state when active
  const sidelineFrame = useMemo(() => {
    if (!activeSideline) return null;
    const ch = new Chess(activeSideline.ref.baseFen);
    const trig = ch.move(activeSideline.ref.sideline.triggerSan);
    if (!trig) return null;
    const trigBrush: CoachArrow['brush'] =
      activeSideline.ref.sideline.verdict === 'mala' || activeSideline.ref.sideline.verdict === 'trampa'
        ? 'red'
        : activeSideline.ref.sideline.verdict === 'imprecisa'
          ? 'yellow'
          : 'blue';

    let fen = ch.fen();
    let lastMove: [string, string] = [trig.from, trig.to];
    let headline = `${formatMoveNumber(activeSideline.ref.plyIndex + (activeSideline.ref.sideline.replacesMainPly ? 0 : 1))} ${toSpanishSan(trig.san)}`;
    let explanation = activeSideline.ref.sideline.whyTempting;
    let arrows: CoachArrow[] = [{ from: trig.from, to: trig.to, brush: trigBrush }];
    let highlights: BoardSquareHighlight[] = [{ square: trig.to, brush: trigBrush }];
    let zones: ZoneSquare[] = [{ square: trig.to, tone: trigBrush }];

    if (activeSideline.stepIdx >= 0) {
      const targetIdx = Math.min(activeSideline.stepIdx, activeSideline.ref.sideline.steps.length - 1);
      for (let i = 0; i <= targetIdx; i++) {
        const st = activeSideline.ref.sideline.steps[i];
        const mv = ch.move(st.san);
        if (!mv) break;
        fen = ch.fen();
        lastMove = [mv.from, mv.to];
        if (i === targetIdx) {
          const plyNo =
            activeSideline.ref.plyIndex +
            (activeSideline.ref.sideline.replacesMainPly ? 0 : 1) +
            1 +
            i;
          headline = `${formatMoveNumber(plyNo)} ${toSpanishSan(mv.san)}`;
          explanation = st.explanation;
          arrows =
            st.arrows && st.arrows.length > 0
              ? st.arrows
              : [{ from: mv.from, to: mv.to, brush: mv.color === repertoire.color ? 'green' : 'yellow' }];
          highlights =
            st.highlightSquares ?? [{ square: mv.to, brush: mv.color === repertoire.color ? 'green' : 'yellow' }];
          zones = st.zoneSquares ?? [];
        }
      }
    }

    return { fen, lastMove, headline, explanation, arrows, highlights, zones };
  }, [activeSideline, repertoire.color]);

  // End-of-line plan diagnostics & visuals (identical to ExplanationsModal)
  const endingLine = currentNode?.endingLine ?? null;
  const endingEnrichment = currentNode?.endingEnrichment;
  const effectivePlans = useMemo(
    () =>
      endingLine
        ? {
            ...endingLine.plans,
            ...(endingEnrichment?.plans ?? {}),
          }
        : null,
    [endingLine, endingEnrichment],
  );
  const planVisuals = endingEnrichment?.planVisuals ?? endingLine?.planVisuals;
  const planDiagnostics = useMemo(
    () => (endingLine && currentNode ? buildAmateurPlanDiagnostics(currentNode.fen) : null),
    [endingLine, currentNode],
  );
  const presentSnapshot = useMemo(
    () => (endingLine && currentNode ? analyzeFinalBoardPresentState(currentNode.fen) : null),
    [endingLine, currentNode],
  );
  const presentStructureText = useMemo(() => {
    if (!effectivePlans) return '';
    const raw = effectivePlans.estructuraPeones.trim();
    const cleaned = raw.replace(
      /^Tras\s+[^,.;]+(?:,\s*|\s+(?:queda|surgen|se\s+forma|las\s+Blancas|las\s+Negras)\s+)/i,
      (match) => {
        if (/queda/i.test(match)) return 'En el tablero queda ';
        if (/surgen/i.test(match)) return 'En el tablero surgen ';
        if (/se\s+forma/i.test(match)) return 'En el tablero hay ';
        return '';
      },
    );
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }, [effectivePlans]);

  // Unified current view properties (What-If > Sideline > Plan Slides > Opening Tree Node)
  const displayFen = topWhatIfStep
    ? topWhatIfStep.fenAfter
    : sidelineFrame
      ? sidelineFrame.fen
      : currentNode?.fen ?? new Chess().fen();

  const displayLastMove: [string, string] | undefined = topWhatIfStep
    ? [topWhatIfStep.from, topWhatIfStep.to]
    : sidelineFrame
      ? sidelineFrame.lastMove
      : isPlanSlide
        ? undefined
        : currentNode?.from && currentNode?.to
          ? [currentNode.from, currentNode.to]
          : undefined;

  const displayEvalCp = topWhatIf
    ? topWhatIf.branch.evalAfterCp
    : currentNode?.evalCp ?? 20;
  const displayMate = topWhatIf ? topWhatIf.branch.mateAfter : null;

  const { displayArrows, displayHighlights, displayZones } = useMemo<{
    displayArrows: CoachArrow[];
    displayHighlights: BoardSquareHighlight[];
    displayZones: ZoneSquare[];
  }>(() => {
    if (topWhatIfStep) {
      return {
        displayArrows: sanitizeBoardArrows(topWhatIfStep.fenAfter, topWhatIfStep.arrows),
        displayHighlights: topWhatIfStep.highlightSquares,
        displayZones: topWhatIfStep.zoneSquares ?? [],
      };
    }
    if (sidelineFrame) {
      return {
        displayArrows: sanitizeBoardArrows(sidelineFrame.fen, sidelineFrame.arrows),
        displayHighlights: sidelineFrame.highlights,
        displayZones: sidelineFrame.zones,
      };
    }
    if (isStructureSlide && planDiagnostics) {
      return {
        displayArrows: sanitizeBoardArrows(displayFen, planVisuals?.structureArrows ?? []),
        displayHighlights:
          planVisuals?.structureHighlights ??
          [
            ...planDiagnostics.structureSquares,
            ...planDiagnostics.whitePlanHighlights,
            ...planDiagnostics.blackPlanHighlights,
          ].slice(0, 8),
        displayZones: planVisuals?.structureZones ?? [],
      };
    }
    if (isPlanWhite && planDiagnostics) {
      return {
        displayArrows: sanitizeBoardArrows(
          displayFen,
          planVisuals?.whiteArrows ?? planDiagnostics.whitePlanArrows,
        ),
        displayHighlights: planVisuals?.whiteHighlights ?? planDiagnostics.whitePlanHighlights,
        displayZones: planVisuals?.whiteZones ?? [],
      };
    }
    if (isPlanBlack && planDiagnostics) {
      return {
        displayArrows: sanitizeBoardArrows(
          displayFen,
          planVisuals?.blackArrows ?? planDiagnostics.blackPlanArrows,
        ),
        displayHighlights: planVisuals?.blackHighlights ?? planDiagnostics.blackPlanHighlights,
        displayZones: planVisuals?.blackZones ?? [],
      };
    }
    if (
      currentNode &&
      ((currentNode.visualArrows && currentNode.visualArrows.length > 0) ||
        (currentNode.visualSquares && currentNode.visualSquares.length > 0) ||
        (currentNode.zoneSquares && currentNode.zoneSquares.length > 0))
    ) {
      return {
        displayArrows: sanitizeBoardArrows(displayFen, currentNode.visualArrows ?? []),
        displayHighlights: currentNode.visualSquares ?? [],
        displayZones: currentNode.zoneSquares ?? [],
      };
    }
    if (currentNode?.parentId && currentNode.from && currentNode.to && tree) {
      const parent = tree.nodes[currentNode.parentId];
      if (parent) {
        const fallback = buildOpeningMoveVisuals({
          fenBefore: parent.fen,
          fenAfter: currentNode.fen,
          from: currentNode.from,
          to: currentNode.to,
          moverColor: currentNode.plyIndex % 2 === 0 ? 'w' : 'b',
        });
        return {
          displayArrows: sanitizeBoardArrows(displayFen, fallback.arrows),
          displayHighlights: fallback.highlightSquares,
          displayZones: [],
        };
      }
    }
    return { displayArrows: [], displayHighlights: [], displayZones: [] };
  }, [
    topWhatIfStep,
    sidelineFrame,
    isStructureSlide,
    isPlanWhite,
    isPlanBlack,
    planDiagnostics,
    planVisuals,
    currentNode,
    displayFen,
    tree,
  ]);

  // Trigger recursive Stockfish 19 «¿Y si...?» analysis (works from ANY mode!)
  const launchWhatIf = async (params: {
    fenBefore: string;
    from: string;
    to: string;
    promotion?: 'q' | 'r' | 'b' | 'n';
    baselineEvalCp: number;
    originNodeId: string;
    parentBranchId: string | null;
  }) => {
    const seq = ++analysisSeqRef.current;
    setWhatIfError(null);
    setIsAnalyzingWhatIf(true);
    setPlanSlide(0);

    try {
      const branch = await analyzeWhatIfMove({
        fenBefore: params.fenBefore,
        from: params.from,
        to: params.to,
        promotion: params.promotion,
        baselineEvalCp: params.baselineEvalCp,
        depth: settings.analysisDepth,
        parentBranchId: params.parentBranchId,
      });

      if (seq !== analysisSeqRef.current) return;
      if (!branch) {
        setBoardResetKey((k) => k + 1);
        setWhatIfError('No se pudo analizar esa jugada.');
        return;
      }

      soundEngine.playMoveEvent({
        san: branch.triggerSan,
        captured: branch.triggerSan.includes('x'),
        isCheck: branch.triggerSan.includes('+'),
      });

      const isOnlineNow = typeof navigator === 'undefined' || navigator.onLine !== false;
      const canCallGemini =
        activeAiProvider === 'gemini' && Boolean(settings.geminiApiKey?.trim()) && isOnlineNow;
      const canCallGroq =
        activeAiProvider === 'groq' && Boolean(settings.groqApiKey?.trim()) && isOnlineNow;
      const branchProvider = branch.aiEnhanced?.provider ?? 'groq';
      const needsAiUpgrade =
        (canCallGemini && (!branch.aiEnhanced || branchProvider !== 'gemini')) ||
        (canCallGroq && (!branch.aiEnhanced || branchProvider !== 'groq'));

      if (needsAiUpgrade) {
        setAiPendingBranchId(branch.id);
      }

      const prefixSnapshot = currentSequenceMoves.map((m) => ({ ...m }));
      setWhatIfStack((prev) => [
        ...prev,
        {
          branch,
          stepIdx: 0,
          originNodeId: params.originNodeId,
          prefixMovesFromRoot: prefixSnapshot,
        },
      ]);

      // Optional non-blocking AI narrative + synchronized 1:1 visuals upgrade (Gemini or Groq)
      if (needsAiUpgrade) {
        const providerToUse: 'gemini' | 'groq' = canCallGemini ? 'gemini' : 'groq';
        const aiPromise =
          providerToUse === 'gemini'
            ? enhanceWhatIfWithGemini(
                branch,
                settings.geminiApiKey,
                settings.geminiModel,
                repertoire.name,
                repertoire.color,
              )
            : enhanceWhatIfWithGroq(
                branch,
                settings.groqApiKey,
                settings.groqModel,
                repertoire.name,
                repertoire.color,
              );

        void aiPromise
          .then((ai) => {
            if (!ai) return;
            const detSummary = branch.deterministicSummary ?? branch.summary;
            const upgradedBranch: WhatIfBranch = {
              ...branch,
              deterministicSummary: detSummary,
              summary: ai.summary,
              aiEnhanced: {
                provider: providerToUse,
                modelUsed: ai.modelUsed,
                fromCache: ai.fromCache,
              },
              steps: branch.steps.map((st, idx) => {
                const detExpl = st.deterministicExplanation ?? st.explanation;
                const detArrows = st.deterministicArrows ?? st.arrows;
                const detHighlights = st.deterministicHighlights ?? st.highlightSquares;
                const detZones = st.deterministicZones ?? st.zoneSquares;
                const nextText = ai.stepExplanations[idx] ?? detExpl;
                const synced = filterVisualsToMentionedSquares(
                  nextText,
                  ai.stepVisuals?.[idx],
                  {
                    ...st,
                    arrows: detArrows,
                    highlightSquares: detHighlights,
                    zoneSquares: detZones,
                  },
                );
                return {
                  ...st,
                  deterministicExplanation: detExpl,
                  deterministicArrows: detArrows,
                  deterministicHighlights: detHighlights,
                  deterministicZones: detZones,
                  explanation: nextText,
                  arrows: synced.arrows,
                  highlightSquares: synced.highlightSquares,
                  zoneSquares: synced.zoneSquares,
                };
              }),
            };
            saveCachedWhatIfBranch(upgradedBranch);
            setWhatIfStack((prev) =>
              prev.map((frame) =>
                frame.branch.id === branch.id
                  ? { ...frame, branch: upgradedBranch }
                  : frame,
              ),
            );
          })
          .finally(() => {
            setAiPendingBranchId((cur) => (cur === branch.id ? null : cur));
          });
      }
    } catch {
      if (seq === analysisSeqRef.current) {
        setBoardResetKey((k) => k + 1);
        setWhatIfError('Error ejecutando Stockfish 19. Intenta otra jugada.');
      }
    } finally {
      if (seq === analysisSeqRef.current) {
        setIsAnalyzingWhatIf(false);
      }
    }
  };

  // Interactive board move handler (tree nav -> sideline jump -> recursive Stockfish What-If!)
  const handleBoardMove = (
    from: string,
    to: string,
    promotion?: 'q' | 'r' | 'b' | 'n',
  ) => {
    if (isAnalyzingWhatIf || !tree || !currentNode) return;
    const uci = `${from}${to}${promotion ?? ''}`;

    // 1. Inside a Stockfish What-If branch: advance if matching next PV step, else recurse!
    if (topWhatIf) {
      const nextStep = topWhatIf.branch.steps[topWhatIf.stepIdx + 1];
      if (nextStep && nextStep.uci === uci) {
        soundEngine.playMoveEvent({
          san: nextStep.san,
          captured: nextStep.san.includes('x'),
          isCheck: nextStep.san.includes('+'),
        });
        setWhatIfStack((prev) =>
          prev.map((f, i) =>
            i === prev.length - 1 ? { ...f, stepIdx: f.stepIdx + 1 } : f,
          ),
        );
        return;
      }
      void launchWhatIf({
        fenBefore: displayFen,
        from,
        to,
        promotion,
        baselineEvalCp: topWhatIf.branch.evalAfterCp,
        originNodeId: topWhatIf.originNodeId,
        parentBranchId: topWhatIf.branch.id,
      });
      return;
    }

    // 2. Inside a curated Sideline/Trap: advance if matching next step, else recurse with Stockfish!
    if (activeSideline) {
      const nextSl = activeSideline.ref.sideline.steps[activeSideline.stepIdx + 1];
      if (nextSl) {
        const probe = new Chess(displayFen);
        const mv = (() => {
          try {
            return probe.move({ from, to, promotion });
          } catch {
            return null;
          }
        })();
        if (mv && mv.san === nextSl.san) {
          soundEngine.playMoveEvent({
            san: mv.san,
            captured: Boolean(mv.captured),
            isCheck: probe.inCheck(),
          });
          setActiveSideline({ ...activeSideline, stepIdx: activeSideline.stepIdx + 1 });
          return;
        }
      }
      void launchWhatIf({
        fenBefore: displayFen,
        from,
        to,
        promotion,
        baselineEvalCp: currentNode.evalCp,
        originNodeId: activeSideline.anchorNodeId,
        parentBranchId: null,
      });
      return;
    }

    // 3. Inside Opening Tree: match theoretical child edge -> match curated sideline -> else Stockfish What-If!
    const childEdge = findChildEdgeByUci(tree, currentNode.id, uci);
    if (childEdge) {
      soundEngine.playMoveEvent({
        san: childEdge.san,
        captured: childEdge.san.includes('x'),
        isCheck: childEdge.san.includes('+'),
      });
      setWhatIfError(null);
      setPlanSlide(0);
      setCurrentNodeId(childEdge.targetNodeId);
      return;
    }

    const sidelineRef = findSidelineByUci(tree, currentNode.id, uci);
    if (sidelineRef) {
      soundEngine.playMoveEvent({
        san: sidelineRef.sideline.triggerSan,
        captured: sidelineRef.sideline.triggerSan.includes('x'),
        isCheck: sidelineRef.sideline.triggerSan.includes('+'),
      });
      setWhatIfError(null);
      setPlanSlide(0);
      setActiveSideline({ anchorNodeId: currentNode.id, ref: sidelineRef, stepIdx: -1 });
      return;
    }

    void launchWhatIf({
      fenBefore: currentNode.fen,
      from,
      to,
      promotion,
      baselineEvalCp: currentNode.evalCp,
      originNodeId: currentNode.id,
      parentBranchId: null,
    });
  };

  // Bottom bar navigation (step-by-step Next / Prev — matches ExplanationsModal!)
  const canGoPrev = topWhatIf
    ? true
    : activeSideline
      ? true
      : isPlanSlide
        ? true
        : Boolean(currentNode?.parentId);

  const canGoNext = topWhatIf
    ? topWhatIf.stepIdx < topWhatIf.branch.steps.length - 1
    : activeSideline
      ? activeSideline.stepIdx < activeSideline.ref.sideline.steps.length - 1
      : isPlanSlide
        ? true
        : Boolean((currentNode && currentNode.children.length > 0) || endingLine);

  const handlePrev = () => {
    setWhatIfError(null);
    if (topWhatIf) {
      if (topWhatIf.stepIdx > 0) {
        setWhatIfStack((prev) =>
          prev.map((f, i) =>
            i === prev.length - 1 ? { ...f, stepIdx: f.stepIdx - 1 } : f,
          ),
        );
      } else {
        setWhatIfStack((prev) => prev.slice(0, -1));
      }
      return;
    }
    if (activeSideline) {
      if (activeSideline.stepIdx >= 0) {
        setActiveSideline({ ...activeSideline, stepIdx: activeSideline.stepIdx - 1 });
      } else {
        setActiveSideline(null);
      }
      return;
    }
    if (planSlide > 0) {
      setPlanSlide((p) => (p - 1) as 0 | 1 | 2 | 3);
      return;
    }
    if (currentNode?.parentId) {
      setCurrentNodeId(currentNode.parentId);
    }
  };

  const handleNext = () => {
    setWhatIfError(null);
    if (topWhatIf) {
      if (topWhatIf.stepIdx < topWhatIf.branch.steps.length - 1) {
        const nextSt = topWhatIf.branch.steps[topWhatIf.stepIdx + 1];
        soundEngine.playMoveEvent({
          san: nextSt.san,
          captured: nextSt.san.includes('x'),
          isCheck: nextSt.san.includes('+'),
        });
        setWhatIfStack((prev) =>
          prev.map((f, i) =>
            i === prev.length - 1 ? { ...f, stepIdx: f.stepIdx + 1 } : f,
          ),
        );
      }
      return;
    }
    if (activeSideline) {
      if (activeSideline.stepIdx < activeSideline.ref.sideline.steps.length - 1) {
        setActiveSideline({ ...activeSideline, stepIdx: activeSideline.stepIdx + 1 });
      } else {
        setActiveSideline(null);
      }
      return;
    }
    if (endingLine && planSlide < 3) {
      if (planSlide === 0 && currentNode && currentNode.children.length > 0) {
        const nextEdge = currentNode.children[0];
        soundEngine.playMoveEvent({
          san: nextEdge.san,
          captured: nextEdge.san.includes('x'),
          isCheck: nextEdge.san.includes('+'),
        });
        setCurrentNodeId(nextEdge.targetNodeId);
      } else {
        setPlanSlide((p) => (p + 1) as 0 | 1 | 2 | 3);
      }
      return;
    }
    if (endingLine && planSlide === 3) {
      speechNarrator.stop();
      onClose();
      onPracticeLine(endingLine);
      return;
    }
    if (currentNode && currentNode.children.length > 0) {
      const nextEdge = currentNode.children[0];
      soundEngine.playMoveEvent({
        san: nextEdge.san,
        captured: nextEdge.san.includes('x'),
        isCheck: nextEdge.san.includes('+'),
      });
      setCurrentNodeId(nextEdge.targetNodeId);
    }
  };

  // Current headline & speech text
  const currentHeadline = topWhatIfStep
    ? `${formatMoveNumber(topWhatIfStep.plyIndex)} ${topWhatIfStep.sanEs}`
    : sidelineFrame
      ? sidelineFrame.headline
      : currentNode && currentNode.plyIndex >= 0 && currentNode.san
        ? `${formatMoveNumber(currentNode.plyIndex)} ${toSpanishSan(currentNode.san)}`
        : `Tronco de ${repertoire.name}`;

  const currentSpeechText = topWhatIfStep
    ? topWhatIfStep.explanation
    : sidelineFrame
      ? sidelineFrame.explanation
      : isStructureSlide
        ? `Posición actual. ${presentStructureText}`
        : isPlanWhite && effectivePlans
          ? `Plan futuro de las Blancas. ${effectivePlans.planesBlancas[0]}`
          : isPlanBlack && effectivePlans
            ? `Plan futuro de las Negras. ${effectivePlans.planesNegras[0]}`
            : currentNode?.narracion ?? repertoire.overview;

  const isOnTrunk =
    !topWhatIf &&
    !activeSideline &&
    tree !== null &&
    (currentNodeId === 'root' ||
      (tree.trunkPathNodeIds.includes(currentNodeId) && (currentNode?.children.length ?? 0) <= 1));

  const firstForkNodeId =
    tree && tree.trunkPathNodeIds.length > 0
      ? tree.trunkPathNodeIds[tree.trunkPathNodeIds.length - 1]
      : null;

  // Step counter & progress bar matching ExplanationsModal
  const counterText = topWhatIf
    ? `${topWhatIf.stepIdx + 1}/${topWhatIf.branch.steps.length}`
    : activeSideline
      ? `${activeSideline.stepIdx + 2}/${activeSideline.ref.sideline.steps.length + 1}`
      : isPlanSlide
        ? `Plan ${planSlide}/3`
        : currentNode && currentNode.plyIndex >= 0
          ? `J.${Math.floor(currentNode.plyIndex / 2) + 1}`
          : 'Inicio';

  const progressPct = topWhatIf
    ? Math.round(((topWhatIf.stepIdx + 1) / topWhatIf.branch.steps.length) * 100)
    : activeSideline
      ? Math.round(((activeSideline.stepIdx + 2) / (activeSideline.ref.sideline.steps.length + 1)) * 100)
      : isPlanSlide
        ? Math.round((planSlide / 3) * 100)
        : currentNode && currentNode.plyIndex >= 0
          ? Math.min(92, Math.max(8, (currentNode.plyIndex + 1) * 7))
          : 5;

  const barColorClass = topWhatIf
    ? 'bg-[#2563EB]'
    : activeSideline
      ? 'bg-[#7C3AED]'
      : isPlanSlide
        ? 'bg-[#38BA3C]'
        : 'bg-[#FF7A00]';

  const footerPrimaryLabel = topWhatIf
    ? topWhatIf.stepIdx < topWhatIf.branch.steps.length - 1
      ? `Siguiente jugada (${topWhatIf.stepIdx + 2}/${topWhatIf.branch.steps.length})`
      : 'Fin del análisis'
    : activeSideline
      ? activeSideline.stepIdx < activeSideline.ref.sideline.steps.length - 1
        ? `Siguiente jugada del desvío (${activeSideline.stepIdx + 2}/${activeSideline.ref.sideline.steps.length + 1})`
        : '↩ Volver al cruce'
      : isPlanSlide
        ? planSlide < 3
          ? 'Continuar'
          : 'Practicar esta línea'
        : endingLine && (currentNode?.children.length ?? 0) === 0
          ? 'Ver el plan'
          : 'Continuar';

  const footerPrimaryClass = topWhatIf
    ? 'bg-[#2563EB] text-white shadow-md'
    : activeSideline
      ? 'bg-[#7C3AED] text-white shadow-md'
      : isPlanSlide && planSlide === 3
        ? 'bg-[#38BA3C] text-white shadow-md'
        : 'lotus-btn-orange';

  const toggleVoice = () => {
    if (isSpeaking) {
      speechNarrator.stop();
      return;
    }
    speechNarrator.speakText(
      isPlanSlide ? currentSpeechText : `${currentHeadline}. ${currentSpeechText}`,
    );
  };

  return (
    <div className="fixed inset-0 z-[60] h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none select-none touch-manipulation">
      {/* Static Compact Header (EXACT parity with ExplanationsModal + dynamic expanding branch subtitle) */}
      <header className="max-w-[540px] w-full mx-auto px-3 pt-2 pb-1.5 shrink-0 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="w-12 text-[11px] font-black text-[var(--ink-50)] num-t">
            {counterText}
          </div>
          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm sm:text-[15px] font-black leading-tight break-words">
              {repertoire.name}
            </h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug break-words">
              {dynamicSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              onClose();
            }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--ink-70)] hover:bg-[var(--inset)] shrink-0"
            aria-label="Cerrar modo árbol"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4px Lotus Progress Bar */}
        <div className="w-full h-1 rounded-full bg-[var(--inset)] overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${barColorClass}`}
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Scrollable Crossroads / Taxonomy Breadcrumb Strip (auto-scrolls to active/last move!) */}
        <div
          ref={breadcrumbScrollRef}
          className="flex items-center gap-1 overflow-x-auto no-scrollbar pt-0.5 pb-0.5"
        >
          {pathNodes.map((n, idx) => {
            const isCurrentTree = !activeSideline && whatIfStack.length === 0 && !isPlanSlide && n.id === currentNodeId;
            const label =
              n.plyIndex < 0 ? 'Inicio' : `${formatMoveNumber(n.plyIndex)}${toSpanishSan(n.san ?? '')}`;
            const isFork = n.children.length > 1;
            const crumbStatus =
              idx > 0
                ? computeBranchStudySummary(n.lineIds, linesById, safeProgressMap, nowMs).status
                : null;
            return (
              <div key={n.id} className="flex items-center gap-1 shrink-0">
                {idx > 0 && <ChevronRight className="w-3 h-3 text-[var(--ink-50)] shrink-0" />}
                <button
                  type="button"
                  data-breadcrumb-chip="true"
                  data-breadcrumb-active={isCurrentTree ? 'true' : undefined}
                  onClick={() => {
                    setWhatIfStack([]);
                    setActiveSideline(null);
                    setWhatIfError(null);
                    setPlanSlide(0);
                    setCurrentNodeId(n.id);
                  }}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black transition inline-flex items-center gap-1 whitespace-nowrap ${
                    isCurrentTree
                      ? 'bg-[#FF6600] text-white shadow-xs ring-2 ring-[#FF6600]/30'
                      : isFork
                        ? 'bg-[var(--orange-soft)] text-[#FF6600] border border-[#FF6600]/45'
                        : 'bg-[var(--inset)] text-[var(--ink-70)] hover:text-[var(--ink)]'
                  }`}
                  title={isFork ? `Cruce con ${n.children.length} líneas` : undefined}
                >
                  {crumbStatus && !isCurrentTree && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${studyStatusBadge(crumbStatus).dotCls}`}
                    />
                  )}
                  {idx > 0 && isFork && <GitBranch className="w-2.5 h-2.5 shrink-0" />}
                  <span>{label}</span>
                </button>
              </div>
            );
          })}

          {activeSideline && (
            <div className="flex items-center gap-1 shrink-0">
              <ChevronRight className="w-3 h-3 text-[var(--ink-50)] shrink-0" />
              <button
                type="button"
                data-breadcrumb-chip="true"
                data-breadcrumb-active={whatIfStack.length === 0 ? 'true' : undefined}
                onClick={() => setWhatIfStack([])}
                className={`px-2 py-0.5 rounded-full text-[10px] font-black whitespace-nowrap ${
                  whatIfStack.length === 0
                    ? 'bg-[#7C3AED] text-white shadow-xs'
                    : 'bg-[#7C3AED]/15 text-[#7C3AED]'
                }`}
              >
                ⚡ {toSpanishSan(activeSideline.ref.sideline.triggerSan)}
              </button>
            </div>
          )}

          {whatIfStack.map((frame, i) => {
            const active = i === whatIfStack.length - 1;
            return (
              <div key={frame.branch.id} className="flex items-center gap-1 shrink-0">
                <ChevronRight className="w-3 h-3 text-[var(--ink-50)] shrink-0" />
                <button
                  type="button"
                  data-breadcrumb-chip="true"
                  data-breadcrumb-active={active ? 'true' : undefined}
                  onClick={() => setWhatIfStack((prev) => prev.slice(0, i + 1))}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black whitespace-nowrap ${
                    active ? 'bg-[#2563EB] text-white shadow-xs' : 'bg-[#2563EB]/15 text-[#2563EB]'
                  }`}
                >
                  ¿Y si {frame.branch.triggerSanEs}?
                </button>
              </div>
            );
          })}
        </div>

        {/* Single-line Eval + Quick Action + Voice Row (identical to ExplanationsModal) */}
        <div className="flex items-center justify-between text-xs pt-0.5 gap-2">
          <span className="text-[var(--ink-70)]">
            Evaluación:{' '}
            <strong className="num-t text-[var(--ink)]">
              {formatEval(displayEvalCp, displayMate)}
            </strong>
          </span>

          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {onSaveCustomLine && currentSequenceMoves.length >= 2 && (
              <button
                type="button"
                onClick={() => setSaveModalOpen(true)}
                className="px-2.5 py-0.5 rounded-full bg-[#FF6600]/14 text-[#C24E00] dark:text-[#FF9E44] text-[11px] font-black inline-flex items-center gap-1"
                title="Guardar esta secuencia desde la jugada 0 como línea propia"
              >
                <BookmarkPlus className="w-3 h-3" />
                Guardar línea
              </button>
            )}

            {singleFocusedLine && onToggleFavoriteLine && (
              <button
                type="button"
                onClick={() => onToggleFavoriteLine(singleFocusedLine.id)}
                className={`p-1 rounded-full transition ${
                  favoriteLineIds.includes(singleFocusedLine.id)
                    ? 'bg-amber-400/20 text-amber-500'
                    : 'bg-[var(--inset)] text-[var(--ink-50)] hover:text-amber-500'
                }`}
                title={
                  favoriteLineIds.includes(singleFocusedLine.id)
                    ? 'Quitar de favoritas'
                    : 'Guardar línea como favorita'
                }
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    favoriteLineIds.includes(singleFocusedLine.id) ? 'fill-current' : ''
                  }`}
                />
              </button>
            )}

            {trainableLine && !topWhatIf && !activeSideline && !isScratchMode && (
              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  onClose();
                  onPracticeLine(trainableLine);
                }}
                className="px-2.5 py-0.5 rounded-full bg-[#38BA3C]/15 text-[#2F8D1B] text-[11px] font-black inline-flex items-center gap-1"
                title={`Entrenar ${trainableLine.shortName}`}
              >
                <Dumbbell className="w-3 h-3" />
                Entrenar
              </button>
            )}

            {topWhatIf ? (
              <button
                type="button"
                onClick={() => {
                  setWhatIfStack([]);
                  setActiveSideline(null);
                }}
                className="px-2.5 py-0.5 rounded-full bg-[#2563EB]/12 text-[#2563EB] text-[11px] font-black"
              >
                Volver a la apertura
              </button>
            ) : activeSideline ? (
              <button
                type="button"
                onClick={() => setActiveSideline(null)}
                className="px-2.5 py-0.5 rounded-full bg-[#7C3AED]/12 text-[#6D28D9] text-[11px] font-black"
              >
                Volver al cruce
              </button>
            ) : endingLine && !isPlanSlide ? (
              <button
                type="button"
                onClick={() => setPlanSlide(1)}
                className="px-2.5 py-0.5 rounded-full bg-[#38BA3C]/15 text-[#2F8D1B] text-[11px] font-black"
              >
                Ir al plan
              </button>
            ) : isOnTrunk && firstForkNodeId && currentNodeId !== firstForkNodeId ? (
              <button
                type="button"
                onClick={() => setCurrentNodeId(firstForkNodeId)}
                className="px-2.5 py-0.5 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-[11px] font-black inline-flex items-center gap-1"
              >
                <GitBranch className="w-3 h-3" />
                Ir al primer cruce
              </button>
            ) : null}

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

      {/* Large Pixel-Locked Board + Slim Vertical EvalBar + Glued Scrollable Text Banner */}
      <div className="flex-1 min-h-0 flex flex-col max-w-[540px] w-full mx-auto overflow-hidden">
        <div className="w-full max-w-[min(100%,calc(44dvh+1.75rem))] mx-auto px-1 sm:px-2 shrink-0 flex items-stretch gap-1.5 relative">
          <EvalBar
            scoreCp={displayEvalCp}
            mate={displayMate}
            orientation={repertoire.color}
            slim
          />
          <div className="flex-1 min-w-0">
            <ChessBoard
              fen={displayFen}
              orientation={repertoire.color}
              interactive={!isAnalyzingWhatIf && Boolean(tree)}
              lastMove={displayLastMove}
              arrows={displayArrows}
              highlightSquares={displayHighlights}
              zoneSquares={displayZones}
              boardResetKey={boardResetKey}
              onMove={handleBoardMove}
              maxWidthClass="max-w-full"
            />
          </div>

          {isAnalyzingWhatIf && (
            <div className="absolute inset-x-4 bottom-2 z-20 flex items-center justify-center gap-2 px-3.5 py-2 rounded-2xl bg-[#1E293B]/92 text-white shadow-lg border border-white/15 backdrop-blur-xs">
              <Loader2 className="w-4 h-4 animate-spin text-[#FF9933] shrink-0" />
              <span className="text-xs font-black tracking-tight">
                Analizando tu jugada con Stockfish 19…
              </span>
            </div>
          )}
        </div>

        {/* Compact Amateur Visual Color Legend (matches ExplanationsModal) */}
        <div className="shrink-0 mx-2 mt-1 flex items-center justify-center gap-3 flex-wrap text-[10px] font-bold text-[var(--ink-50)]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#3b9a3e]" />
            {isPlanSlide ? 'Plan / expansión' : 'Jugada / plan'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#d63333]" />
            {isPlanSlide ? 'Debilidad / objetivo' : 'Amenaza / error'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#ff8500]" />
            Casilla clave
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
            Ruptura / control
          </span>
        </div>

        {/* ONLY THIS INNER BOX SCROLLS (identical to ExplanationsModal!) */}
        <div
          ref={textBoxRef}
          className={`flex-1 min-h-0 mt-1.5 mx-1 sm:mx-2 rounded-2xl overflow-y-auto overscroll-contain touch-pan-y px-3.5 py-2.5 transition-colors ${
            topWhatIf
              ? 'bg-[#2563EB]/10 border border-[#2563EB]/30 text-[var(--ink)]'
              : activeSideline
                ? 'bg-[#7C3AED]/10 border border-[#7C3AED]/35 text-[var(--ink)]'
                : isPlanSlide
                  ? 'bg-[#38BA3C] text-white shadow-inner'
                  : 'bg-[var(--banner)] text-[var(--ink)]'
          }`}
        >
          {!tree ? (
            <div className="py-6 flex items-center justify-center gap-2 text-xs font-bold text-[var(--ink-50)]">
              <Loader2 className="w-4 h-4 animate-spin text-[#FF6600]" />
              Construyendo árbol de {repertoire.name}…
            </div>
          ) : topWhatIf && topWhatIfStep ? (
            <div className="space-y-2.5 select-text">
              <div className="px-2.5 py-1.5 rounded-xl bg-[#2563EB] text-white flex items-center justify-between gap-2 shadow-2xs">
                <div className="min-w-0 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 text-blue-200" />
                  <span className="text-xs font-black leading-tight break-words">
                    ¿Y si {topWhatIf.branch.triggerSanEs}? · Stockfish 19 (prof. {topWhatIf.branch.depth})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWhatIfStack((prev) => prev.slice(0, -1))}
                  className="px-2.5 py-1 rounded-lg bg-white text-[#1D4ED8] text-[11px] font-black inline-flex items-center gap-1 shrink-0 active:scale-95 transition"
                >
                  <CornerUpLeft className="w-3 h-3" />
                  Atrás
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#2563EB] text-white text-xs font-black num-t">
                    {currentHeadline}
                  </span>
                  <span className="text-xs font-black text-[#1D4ED8] dark:text-blue-300">
                    Paso {topWhatIf.stepIdx + 1} de {topWhatIf.branch.steps.length}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${verdictBadgeClass(topWhatIf.branch.verdict)}`}
                >
                  {topWhatIf.branch.verdictLabel}
                </span>
              </div>

              {aiPendingBranchId === topWhatIf.branch.id ? (
                <div className="py-5 px-3 flex flex-col items-center justify-center gap-2 text-center">
                  <Loader2 className="w-5 h-5 animate-spin text-[#2563EB]" />
                  <div className="text-sm font-black text-[#1D4ED8] dark:text-blue-300">
                    Generando explicación con {activeAiProvider === 'gemini' ? 'Gemini' : 'Groq'}…
                  </div>
                  <div className="text-[11px] font-medium text-[var(--ink-50)] max-w-[300px]">
                    Stockfish 19 ya calculó la variante; redactando análisis detallado para esta posición.
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    {topWhatIf.branch.aiEnhanced ? (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#2F8D1B]">
                        <Sparkles className="w-3 h-3" />
                        {topWhatIf.branch.aiEnhanced.provider === 'gemini' ? 'Gemini IA' : 'Groq IA'}
                        {topWhatIf.branch.aiEnhanced.fromCache ? ' (memorizado)' : ''}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--ink-50)]">
                        <Cpu className="w-3 h-3 text-[#2563EB]" />
                        Solo Stockfish 19 (texto determinista)
                      </div>
                    )}
                    {onOpenSettings && (
                      <button
                        type="button"
                        onClick={() => {
                          speechNarrator.stop();
                          onClose();
                          onOpenSettings();
                        }}
                        className="text-[10px] font-black text-[#2563EB] hover:underline"
                      >
                        Cambiar IA →
                      </button>
                    )}
                  </div>

                  {whatIfError && (
                    <div className="px-3 py-2 rounded-xl bg-[#E53935]/10 text-[#E53935] text-xs font-bold">
                      {whatIfError}
                    </div>
                  )}

                  <p className="text-[15px] font-medium leading-relaxed text-[var(--ink)]">
                    {topWhatIfStep.explanation}
                  </p>

                  {topWhatIf.stepIdx > 0 && (
                    <div className="rounded-xl bg-[var(--surface)]/75 border border-[#2563EB]/20 px-3 py-2 text-[13px] leading-relaxed">
                      <strong className="text-[#1D4ED8] dark:text-blue-300">Resumen: </strong>
                      {topWhatIf.branch.summary}
                    </div>
                  )}

                  <GlossaryChips text={`${topWhatIfStep.explanation} ${topWhatIf.branch.summary}`} />

                  <div className="pt-0.5 text-[11px] text-[var(--ink-50)] font-semibold leading-snug">
                    💡 Mueve cualquier otra pieza en el tablero (incluso aquí dentro) para volver a calcular con Stockfish 19.
                  </div>
                </>
              )}
            </div>
          ) : activeSideline && sidelineFrame ? (
            <div className="space-y-2.5 select-text">
              <div className="px-2.5 py-1.5 rounded-xl bg-[#7C3AED] text-white flex items-center justify-between gap-2 shadow-2xs">
                <div className="min-w-0 flex items-center gap-1.5">
                  {activeSideline.ref.sideline.kind === 'trap_avoid' ||
                  activeSideline.ref.sideline.kind === 'trap_punish' ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-300" />
                  ) : (
                    <GitBranch className="w-3.5 h-3.5 shrink-0 text-purple-200" />
                  )}
                  <span className="text-xs font-black leading-tight break-words">
                    Desvío · {activeSideline.ref.sideline.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    speechNarrator.stop();
                    setActiveSideline(null);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white text-[#6D28D9] text-[11px] font-black inline-flex items-center gap-1 shrink-0 active:scale-95 transition"
                >
                  <CornerUpLeft className="w-3 h-3" />
                  Volver
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-[#7C3AED] text-white text-xs font-black num-t">
                    {sidelineFrame.headline}
                  </span>
                  <span className="text-xs font-black text-[#6D28D9] dark:text-purple-300">
                    Paso {activeSideline.stepIdx + 2} de {activeSideline.ref.sideline.steps.length + 1}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10.5px] font-black uppercase ${
                    activeSideline.ref.sideline.verdict === 'mala' ||
                    activeSideline.ref.sideline.verdict === 'trampa'
                      ? 'bg-[#E53935]/15 text-[#C6283B]'
                      : activeSideline.ref.sideline.verdict === 'imprecisa'
                        ? 'bg-amber-500/18 text-amber-700 dark:text-amber-300'
                        : 'bg-[#38BA3C]/15 text-[#2F8D1B]'
                  }`}
                >
                  {activeSideline.ref.sideline.verdict === 'trampa'
                    ? 'Celada táctica'
                    : activeSideline.ref.sideline.verdict === 'mala'
                      ? 'Error castigado'
                      : activeSideline.ref.sideline.verdict === 'imprecisa'
                        ? 'Imprecisa'
                        : 'Alternativa jugable'}
                </span>
              </div>

              <p className="text-[15px] font-medium leading-relaxed text-[var(--ink)]">
                {sidelineFrame.explanation}
              </p>

              <div className="rounded-xl bg-[var(--orange-soft)] border border-[#FF6600]/30 px-3 py-2 text-[13.5px] leading-relaxed">
                <strong className="text-[#FF6600]">Qué recordar:</strong>{' '}
                {activeSideline.ref.sideline.memoryRule}
              </div>

              <GlossaryChips
                text={`${sidelineFrame.explanation} ${activeSideline.ref.sideline.memoryRule}`}
              />
            </div>
          ) : isStructureSlide && effectivePlans && presentSnapshot && planDiagnostics ? (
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
              <GlossaryChips
                variant="onGreen"
                text={`${presentStructureText} ${presentSnapshot.summaryBullets.join(' ')}`}
              />
            </div>
          ) : isPlanWhite && effectivePlans && planDiagnostics ? (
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
          ) : isPlanBlack && effectivePlans && planDiagnostics && endingLine ? (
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
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPracticeLine(endingLine);
                }}
                className="w-full py-2.5 rounded-xl bg-white text-[#2F8D1B] text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-98 transition"
              >
                <Dumbbell className="w-4 h-4" />
                Practicar esta línea ahora
              </button>
              <GlossaryChips
                variant="onGreen"
                text={`${planDiagnostics.blackExpansionHint} ${effectivePlans.planesNegras.join(' ')}`}
              />
            </div>
          ) : (
            <div className="space-y-2.5 select-text">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  {currentNode && currentNode.plyIndex >= 0 && currentNode.san ? (
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-black num-t ${
                        currentNode.plyIndex % 2 === 0
                          ? 'bg-white text-[#111820] border border-[var(--border)]'
                          : 'bg-[#1a2229] text-white'
                      }`}
                    >
                      {currentHeadline}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-md bg-[#FF6600] text-white text-[11px] font-black">
                      Tronco común
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-[var(--ink-50)]">
                    {currentNode && currentNode.plyIndex >= 0
                      ? currentNode.plyIndex % 2 === 0
                        ? 'Blancas'
                        : 'Negras'
                      : `${tree.totalLines} líneas`}
                  </span>
                </div>

                {activeMilestone && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black inline-flex items-center gap-1 bg-[#1E62D0]/15 text-[#1E62D0] dark:text-[#60A5FA]">
                    <Sparkles className="w-3 h-3" />
                    {activeMilestone.levelLabel}: {activeMilestone.name}
                  </span>
                )}
              </div>

              {whatIfError && (
                <div className="px-3 py-2 rounded-xl bg-[#E53935]/10 text-[#E53935] text-xs font-bold">
                  {whatIfError}
                </div>
              )}

              {activeMilestone && (
                <div className="rounded-xl px-3 py-2 text-[13.5px] leading-relaxed font-semibold bg-[#1E62D0]/10 border border-[#1E62D0]/25 text-[var(--ink)]">
                  {activeMilestone.description}
                </div>
              )}

              {currentNodeId === 'root' && isScratchMode && repertoire.lines.length === 0 ? (
                <div className="rounded-xl bg-[var(--orange-soft)]/70 border border-[#FF6600]/30 p-3 space-y-1.5">
                  <div className="text-xs font-black text-[#FF6600]">
                    ✨ Crear línea desde 0 ({repertoire.color === 'w' ? 'Blancas' : 'Negras'})
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[var(--ink)]">
                    Mueve las piezas en el tablero desde la jugada 0 para ir construyendo tu línea.
                    Stockfish 19 evaluará cada paso y podrás pulsar{' '}
                    <strong>«Guardar línea»</strong> cuando quieras incorporarla a tu entrenamiento.
                  </p>
                </div>
              ) : currentNodeId === 'root' && openingGuide ? (
                <div className="space-y-2.5">
                  {/* Compact Opening Study Progress Summary */}
                  <div className="flex items-center gap-2 flex-wrap text-[10.5px] font-black">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#38BA3C]/15 text-[#2F8D1B]">
                      <Check className="w-3 h-3" strokeWidth={3} />
                      {rootStudySummary.completedCount} estudiadas
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF8500]/15 text-[#C24E00] dark:text-[#FF9E44]">
                      ◐ {rootStudySummary.inProgressCount} en curso
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2563EB]/12 text-[#1D4ED8] dark:text-blue-300">
                      <Circle className="w-2.5 h-2.5" />
                      {rootStudySummary.unstartedCount} nuevas
                    </span>
                  </div>

                  {openingGuide.introduction.map((para, i) => (
                    <p key={i} className="text-[14px] font-medium leading-relaxed text-[var(--ink)]">
                      {para}
                    </p>
                  ))}

                  <div className="rounded-xl bg-[var(--orange-soft)] border border-[#FF6600]/35 px-3 py-2.5 space-y-1">
                    <div className="text-[10.5px] font-black uppercase tracking-wider text-[#FF6600]">
                      ⭐ La regla de oro
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ink)] font-medium">
                      {openingGuide.goldenRule}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--surface)]/80 border border-[var(--border)] px-3 py-2.5 space-y-1">
                    <div className="text-[10.5px] font-black uppercase tracking-wider text-[#1E62D0] dark:text-[#60A5FA]">
                      🌳 Tronco común · {openingGuide.trunkMovesLabel}
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ink-70)]">
                      {openingGuide.trunkSummary}
                    </p>
                  </div>

                  <ul className="space-y-1 text-[13px] leading-snug text-[var(--ink-70)]">
                    {openingGuide.keyIdeas.map((idea, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#FF6600] font-black">•</span>
                        <span>{idea}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-[15px] font-medium leading-relaxed text-[var(--ink)]">
                  {currentNode?.narracion ?? repertoire.overview}
                </p>
              )}

              {currentNode?.realThreat && (
                <div className="flex items-start gap-2 rounded-xl bg-[#C6283B]/10 border border-[#C6283B]/25 px-3 py-2 text-[13.5px] leading-relaxed">
                  <Zap className="w-4 h-4 text-[#C6283B] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#C6283B]">Amenaza concreta: </strong>
                    <span className="text-[var(--ink)]">{currentNode.realThreat}</span>
                  </div>
                </div>
              )}

              {/* Theoretical Fork Selector Chips with Study Status + Mastery X/10 */}
              {currentNode && currentNode.children.length > 0 && (
                <div className="pt-1.5 border-t border-[var(--border)] space-y-1.5">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)] flex items-center gap-1">
                    <GitBranch className="w-3.5 h-3.5 text-[#FF6600]" />
                    {currentNode.children.length > 1
                      ? `Cruce: elige qué línea estudiar (${currentNode.children.length})`
                      : 'Siguiente jugada del tronco'}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {currentNode.children.map((edge) => {
                      const moveLbl = `${formatMoveNumber(currentNode.plyIndex + 1)} ${toSpanishSan(edge.san)}`;
                      const targetNode = tree.nodes[edge.targetNodeId];
                      const childLineIds = targetNode?.lineIds ?? [];
                      const customCount = childLineIds.filter(
                        (id) => linesById.get(id)?.isCustomUserLine,
                      ).length;
                      const branchSummary = computeBranchStudySummary(
                        childLineIds,
                        linesById,
                        safeProgressMap,
                        nowMs,
                      );
                      const badge = studyStatusBadge(branchSummary.status);
                      const isFocusedLine =
                        Boolean(initialLineId) &&
                        currentNode.children.length > 1 &&
                        Boolean(targetNode?.lineIds.includes(initialLineId!));
                      return (
                        <button
                          key={edge.targetNodeId}
                          type="button"
                          onClick={() => {
                            soundEngine.playMoveEvent({
                              san: edge.san,
                              captured: edge.san.includes('x'),
                              isCheck: edge.san.includes('+'),
                            });
                            setPlanSlide(0);
                            setCurrentNodeId(edge.targetNodeId);
                          }}
                          className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition active:scale-99 ${
                            isFocusedLine
                              ? 'bg-[var(--orange-soft)]/70 border-[#FF6600]/55'
                              : 'bg-[var(--surface)]/80 hover:bg-[var(--orange-soft)] border-[var(--border)] hover:border-[#FF6600]/45'
                          }`}
                        >
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="text-[13px] font-black text-[var(--ink)] flex items-center gap-1.5 flex-wrap">
                              <span>{moveLbl}</span>
                              <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
                                {formatEval(edge.evalCp)}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-black border inline-flex items-center gap-1 ${badge.cls}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${badge.dotCls}`} />
                                {branchSummary.totalCount > 1 && branchSummary.status === 'in_progress'
                                  ? `${branchSummary.completedCount}/${branchSummary.totalCount}`
                                  : badge.label}
                              </span>
                              <span className="px-1.5 py-0.5 rounded-full text-[9.5px] font-black num-t bg-[var(--inset)] text-[var(--ink-70)]">
                                {branchSummary.avgMasterySteps}/10
                              </span>
                              {customCount > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full text-[9.5px] font-black bg-[#7C3AED]/15 text-[#7C3AED]">
                                  {customCount === childLineIds.length ? 'Tuya' : '+ Tuya'}
                                </span>
                              )}
                              {isFocusedLine && (
                                <span className="text-[9.5px] font-black text-[#FF6600]">
                                  Tu línea
                                </span>
                              )}
                            </div>
                            <div className="text-[11.5px] text-[var(--ink-70)] leading-snug break-words">
                              {edge.lineCount === 1
                                ? edge.lineNames[0]
                                : `${edge.lineCount} líneas · ${edge.lineNames.slice(0, 2).join(', ')}${edge.lineCount > 2 ? '…' : ''}`}
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#FF6600] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Sibling Branches on the exact same move */}
              {siblingEdges.length > 0 && currentNode?.parentId && (
                <div className="pt-1.5 border-t border-[var(--border)] space-y-1.5">
                  <div className="text-[10.5px] font-black uppercase tracking-wider text-[var(--ink-50)] flex items-center gap-1">
                    <GitBranch className="w-3 h-3 text-[#2563EB]" />
                    Otras ramas en esta misma jugada ({siblingEdges.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {siblingEdges.map((edge) => {
                      const targetNode = tree.nodes[edge.targetNodeId];
                      const hasCustomSibling = Boolean(
                        targetNode?.lineIds.some((id) => linesById.get(id)?.isCustomUserLine),
                      );
                      const sum = computeBranchStudySummary(
                        targetNode?.lineIds ?? [],
                        linesById,
                        safeProgressMap,
                        nowMs,
                      );
                      const badge = studyStatusBadge(sum.status);
                      return (
                        <button
                          key={edge.targetNodeId}
                          type="button"
                          onClick={() => {
                            soundEngine.playMoveEvent({
                              san: edge.san,
                              captured: edge.san.includes('x'),
                              isCheck: edge.san.includes('+'),
                            });
                            setPlanSlide(0);
                            setCurrentNodeId(edge.targetNodeId);
                          }}
                          className="px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[#FF6600]/50 text-[11px] font-black inline-flex items-center gap-1.5 transition active:scale-95"
                          title={edge.lineNames.join(', ')}
                        >
                          <span className={`w-2 h-2 rounded-full ${badge.dotCls}`} />
                          <span>
                            {formatMoveNumber(currentNode.plyIndex)}
                            {toSpanishSan(edge.san)}
                          </span>
                          <span className="text-[10px] font-semibold text-[var(--ink-50)] max-w-[110px] truncate">
                            {edge.lineCount === 1 ? edge.lineNames[0] : `${edge.lineCount} líns.`}
                          </span>
                          {hasCustomSibling && (
                            <span className="px-1 rounded bg-[#7C3AED]/15 text-[#7C3AED] text-[9px] font-black">
                              Tuya
                            </span>
                          )}
                          <span className="text-[9.5px] font-bold text-[var(--ink-50)] num-t">
                            {sum.avgMasterySteps}/10
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Curated Sidelines / Traps at this exact position */}
              {currentNode && currentNode.sidelines.length > 0 && (
                <div className="pt-1.5 border-t border-[var(--border)] space-y-1.5">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)] flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#E53935]" />
                    Celadas y desvíos aquí (toca para ver sin salirte de la línea)
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {currentNode.sidelines.map((slRef) => {
                      const meta = sidelineKindMeta(slRef.sideline.kind);
                      const Icon = meta.icon;
                      return (
                        <button
                          key={slRef.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playMoveEvent({
                              san: slRef.sideline.triggerSan,
                              captured: slRef.sideline.triggerSan.includes('x'),
                              isCheck: slRef.sideline.triggerSan.includes('+'),
                            });
                            setPlanSlide(0);
                            setActiveSideline({
                              anchorNodeId: currentNode.id,
                              ref: slRef,
                              stepIdx: -1,
                            });
                          }}
                          className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition active:scale-99 ${meta.cls}`}
                        >
                          <div className="min-w-0">
                            <div className="text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                              <Icon className="w-3 h-3 shrink-0" />
                              {meta.label} · {toSpanishSan(slRef.sideline.triggerSan)}
                            </div>
                            <div className="text-xs font-black text-[var(--ink)] leading-snug break-words">
                              {slRef.sideline.title}
                            </div>
                          </div>
                          <span className="text-[11px] font-black shrink-0 inline-flex items-center gap-0.5 opacity-90">
                            Ver
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* End-of-branch shortcut to 3-slide green El plan + Practice */}
              {endingLine && (
                <div className="pt-1.5 border-t border-[var(--border)] flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setPlanSlide(1)}
                    className="w-full py-2.5 rounded-xl bg-[#38BA3C] hover:brightness-95 text-white text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    Ver El plan final de «{endingLine.shortName}» (3 pasos)
                  </button>
                </div>
              )}

              <GlossaryChips
                text={`${activeMilestone?.description ?? ''} ${currentNode?.narracion ?? ''} ${currentNode?.realThreat ?? ''}`}
              />

              <div className="pt-0.5 text-[11px] text-[var(--ink-50)] font-semibold leading-snug">
                💡 Prueba cualquier otra jugada directamente en el tablero para ver qué responde Stockfish 19.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Static Pinned Bottom Bar (EXACT parity with ExplanationsModal!) */}
      <footer className="max-w-[540px] w-full mx-auto px-3 py-2.5 pb-safe shrink-0 flex items-center gap-2.5">
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canGoPrev || isAnalyzingWhatIf}
          className="w-12 h-11 rounded-2xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] disabled:opacity-35 transition active:scale-95 shrink-0"
          aria-label="Anterior"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!canGoNext || isAnalyzingWhatIf}
          className={`flex-1 h-11 rounded-2xl text-sm font-black transition active:scale-98 disabled:opacity-40 ${footerPrimaryClass}`}
        >
          {footerPrimaryLabel}
        </button>
      </footer>

      {saveModalOpen && onSaveCustomLine && currentSequenceMoves.length >= 2 && (
        <SaveCustomLineModal
          moves={currentSequenceMoves}
          defaultColor={repertoire.color}
          defaultRepertoireId={repertoire.id}
          origin={
            topWhatIf || activeSideline
              ? 'derived'
              : isScratchMode
                ? 'from_scratch'
                : 'derived'
          }
          baseLineId={initialLineId ?? singleFocusedLine?.id}
          settings={settings}
          onSaved={async (saved, trainNow) => {
            await onSaveCustomLine(saved, trainNow);
            if (trainNow) onClose();
          }}
          onClose={() => setSaveModalOpen(false)}
        />
      )}
    </div>
  );
}
