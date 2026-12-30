import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  CornerUpLeft,
  Dumbbell,
  GitBranch,
  Loader2,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { GlossaryChips } from './GlossaryChips';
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
  type WhatIfBranch,
} from '../engine/whatIfEngine';
import {
  analyzeFinalBoardPresentState,
} from '../engine/openingTaxonomy';
import { sanitizeBoardArrows } from '../engine/boardArrows';
import {
  loadOpeningEnrichment,
  type RepertoireEnrichmentMap,
} from '../data/openings/enrichmentLoader';
import { enhanceWhatIfWithGroq } from '../services/groqNarratorService';
import { speechNarrator } from '../engine/speechNarrator';
import { soundEngine } from '../engine/soundEngine';
import { useBackHandler } from '../engine/backNavigation';
import type {
  AppSettings,
  CoachArrow,
  OpeningLine,
  OpeningRepertoire,
  ZoneSquare,
} from '../types/chess';
import type { BoardSquareHighlight } from '../types/fundamentals';

interface OpeningTreeClassModalProps {
  repertoire: OpeningRepertoire;
  settings: AppSettings;
  onClose: () => void;
  onPracticeLine: (line: OpeningLine) => void;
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

/**
 * Interactive Opening Tree Class ("Estilo Luisón"):
 * - Starts at the opening's common trunk, shows EVERY theoretical fork and curated trap.
 * - Breadcrumb bar lets users jump back to any crossroads in 1 tap.
 * - Moving ANY piece off-book launches Stockfish 19 recursive «¿Y si...?» analysis
 *   with a visible `Analizando con Stockfish 19…` indicator (never looks frozen!),
 *   step-by-step Next/Prev narration (zero ugly move lists), and optional Groq AI prose upgrade.
 */
export function OpeningTreeClassModal({
  repertoire,
  settings,
  onClose,
  onPracticeLine,
}: OpeningTreeClassModalProps) {
  const [enrichmentMap, setEnrichmentMap] = useState<RepertoireEnrichmentMap | null>(null);
  const [currentNodeId, setCurrentNodeId] = useState<string>('root');
  const [activeSideline, setActiveSideline] = useState<SidelineState | null>(null);
  const [whatIfStack, setWhatIfStack] = useState<WhatIfFrame[]>([]);
  const [isAnalyzingWhatIf, setIsAnalyzingWhatIf] = useState(false);
  const [groqPendingBranchId, setGroqPendingBranchId] = useState<string | null>(null);
  const [whatIfError, setWhatIfError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [boardResetKey, setBoardResetKey] = useState(0);

  const analysisSeqRef = useRef(0);
  const textBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
  }, [currentNodeId, activeSideline?.ref.id, activeSideline?.stepIdx, whatIfStack.length, whatIfStack[whatIfStack.length - 1]?.stepIdx]);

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
    onClose();
  });

  const currentNode = tree?.nodes[currentNodeId] ?? tree?.nodes.root ?? null;
  const pathNodes = useMemo(
    () => (tree ? getTreePath(tree, currentNodeId) : []),
    [tree, currentNodeId],
  );

  // Active What-If frame (top of recursive stack)
  const topWhatIf = whatIfStack.length > 0 ? whatIfStack[whatIfStack.length - 1] : null;
  const topWhatIfStep = topWhatIf ? topWhatIf.branch.steps[topWhatIf.stepIdx] : null;

  // Compute sideline board state when active
  const sidelineFrame = useMemo(() => {
    if (!activeSideline) return null;
    const ch = new Chess(activeSideline.ref.baseFen);
    const trig = ch.move(activeSideline.ref.sideline.triggerSan);
    if (!trig) return null;
    let fen = ch.fen();
    let lastMove: [string, string] = [trig.from, trig.to];
    let headline = `${formatMoveNumber(activeSideline.ref.plyIndex + (activeSideline.ref.sideline.replacesMainPly ? 0 : 1))} ${toSpanishSan(trig.san)}`;
    let explanation = activeSideline.ref.sideline.whyTempting;
    let arrows: CoachArrow[] = [];
    let highlights: BoardSquareHighlight[] = [{ square: trig.to, brush: activeSideline.ref.sideline.verdict === 'buena' ? 'green' : 'red' }];
    let zones: ZoneSquare[] = [];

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
          arrows = st.arrows ?? [];
          highlights = st.highlightSquares ?? [];
          zones = st.zoneSquares ?? [];
        }
      }
    }

    return { fen, lastMove, headline, explanation, arrows, highlights, zones };
  }, [activeSideline]);

  // Unified current view properties (What-If > Sideline > Opening Tree Node)
  const displayFen = topWhatIfStep
    ? topWhatIfStep.fenAfter
    : sidelineFrame
      ? sidelineFrame.fen
      : currentNode?.fen ?? new Chess().fen();

  const displayLastMove: [string, string] | undefined = topWhatIfStep
    ? [topWhatIfStep.from, topWhatIfStep.to]
    : sidelineFrame
      ? sidelineFrame.lastMove
      : currentNode?.from && currentNode?.to
        ? [currentNode.from, currentNode.to]
        : undefined;

  const displayEvalCp = topWhatIf
    ? topWhatIf.branch.evalAfterCp
    : currentNode?.evalCp ?? 20;
  const displayMate = topWhatIf ? topWhatIf.branch.mateAfter : null;

  const displayArrows = useMemo<CoachArrow[]>(() => {
    const raw = topWhatIfStep
      ? topWhatIfStep.arrows
      : sidelineFrame
        ? sidelineFrame.arrows
        : currentNode?.visualArrows ?? [];
    return sanitizeBoardArrows(displayFen, raw);
  }, [topWhatIfStep, sidelineFrame, currentNode?.visualArrows, displayFen]);

  const displayHighlights = useMemo<BoardSquareHighlight[]>(() => {
    if (topWhatIfStep) return topWhatIfStep.highlightSquares;
    if (sidelineFrame) return sidelineFrame.highlights;
    return currentNode?.visualSquares ?? [];
  }, [topWhatIfStep, sidelineFrame, currentNode?.visualSquares]);

  const displayZones = useMemo<ZoneSquare[]>(() => {
    if (topWhatIfStep) return [];
    if (sidelineFrame) return sidelineFrame.zones;
    return currentNode?.zoneSquares ?? [];
  }, [topWhatIfStep, sidelineFrame, currentNode?.zoneSquares]);

  const endSnapshot = useMemo(
    () => (currentNode?.endingLine ? analyzeFinalBoardPresentState(currentNode.fen) : null),
    [currentNode?.endingLine, currentNode?.fen],
  );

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

      setWhatIfStack((prev) => [
        ...prev,
        { branch, stepIdx: 0, originNodeId: params.originNodeId },
      ]);

      // Optional non-blocking Groq AI narrative upgrade (zero impact if key absent/offline)
      if (settings.groqApiKey?.trim()) {
        setGroqPendingBranchId(branch.id);
        void enhanceWhatIfWithGroq(
          branch,
          settings.groqApiKey,
          settings.groqModel,
          repertoire.name,
        )
          .then((ai) => {
            if (!ai) return;
            setWhatIfStack((prev) =>
              prev.map((frame) => {
                if (frame.branch.id !== branch.id) return frame;
                return {
                  ...frame,
                  branch: {
                    ...frame.branch,
                    summary: ai.summary,
                    aiEnhanced: { modelUsed: ai.modelUsed, fromCache: ai.fromCache },
                    steps: frame.branch.steps.map((st, idx) => ({
                      ...st,
                      explanation: ai.stepExplanations[idx] ?? st.explanation,
                    })),
                  },
                };
              }),
            );
          })
          .finally(() => {
            setGroqPendingBranchId((cur) => (cur === branch.id ? null : cur));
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

  // Interactive board move handler (supports tree navigation, trap jump, and infinite recursive What-If!)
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

  // Bottom bar navigation (step-by-step Next / Prev — NO move lists!)
  const canGoPrev = topWhatIf
    ? true
    : activeSideline
      ? true
      : Boolean(currentNode?.parentId);

  const canGoNext = topWhatIf
    ? topWhatIf.stepIdx < topWhatIf.branch.steps.length - 1
    : activeSideline
      ? activeSideline.stepIdx < activeSideline.ref.sideline.steps.length - 1
      : Boolean(currentNode && currentNode.children.length > 0);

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
      }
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

  // Current headline & explanation for TTS + narrative card
  const currentHeadline = topWhatIfStep
    ? `${formatMoveNumber(topWhatIfStep.plyIndex)} ${topWhatIfStep.sanEs}`
    : sidelineFrame
      ? sidelineFrame.headline
      : currentNode && currentNode.plyIndex >= 0 && currentNode.san
        ? `${formatMoveNumber(currentNode.plyIndex)} ${toSpanishSan(currentNode.san)}`
        : `Tronco de ${repertoire.name}`;

  const currentText = topWhatIfStep
    ? topWhatIfStep.explanation
    : sidelineFrame
      ? sidelineFrame.explanation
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

  return (
    <div className="fixed inset-0 z-50 h-dvh w-screen overflow-hidden overscroll-none bg-[var(--bg)] flex flex-col">
      {/* Top Bar */}
      <header className="shrink-0 h-12 px-2.5 flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink-70)] shrink-0"
            title="Salir del árbol"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-[13px] font-black leading-tight truncate">
              {repertoire.name}
            </div>
            <div className="text-[10px] font-bold text-[#FF6600] leading-tight truncate">
              {topWhatIf
                ? `¿Y si ${topWhatIf.branch.triggerSanEs}? · Stockfish 19`
                : activeSideline
                  ? `Celada / Desvío · ${activeSideline.ref.sourceLineName}`
                  : isOnTrunk
                    ? 'Tronco común · Modo Árbol'
                    : `${currentNode?.lineIds.length ?? 0} ${(currentNode?.lineIds.length ?? 0) === 1 ? 'línea' : 'líneas'}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`px-2 py-0.5 rounded-lg text-[11px] font-black num-t border ${
              displayMate !== null || displayEvalCp >= 100
                ? 'bg-[#38BA3C]/12 text-[#2F8D1B] border-[#38BA3C]/30'
                : displayEvalCp <= -100
                  ? 'bg-[#E53935]/12 text-[#E53935] border-[#E53935]/30'
                  : 'bg-[var(--inset)] text-[var(--ink)] border-[var(--border)]'
            }`}
          >
            {formatEval(displayEvalCp, displayMate)}
          </span>
          <button
            type="button"
            onClick={() => {
              if (isSpeaking) speechNarrator.stop();
              else speechNarrator.speakText(`${currentHeadline}. ${currentText}`);
            }}
            className={`w-8 h-8 rounded-xl flex items-center justify-center border transition ${
              isSpeaking
                ? 'bg-[#FF6600] text-white border-transparent'
                : 'bg-[var(--inset)] text-[var(--ink-70)] border-transparent'
            }`}
            title={isSpeaking ? 'Detener narración' : 'Escuchar explicación'}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink-70)]"
            title="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Fixed-Height Single-Row Breadcrumb Bar (1-tap return to any crossroads!) */}
      <div className="shrink-0 h-9 px-2.5 flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-[var(--border)] bg-[var(--surface)]/70">
        {pathNodes.map((n, idx) => {
          const isCurrentTree = !activeSideline && whatIfStack.length === 0 && n.id === currentNodeId;
          const label = n.plyIndex < 0 ? 'Inicio' : `${formatMoveNumber(n.plyIndex)}${toSpanishSan(n.san ?? '')}`;
          const isFork = n.children.length > 1;
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                setWhatIfStack([]);
                setActiveSideline(null);
                setWhatIfError(null);
                setCurrentNodeId(n.id);
              }}
              className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold transition whitespace-nowrap inline-flex items-center gap-0.5 ${
                isCurrentTree
                  ? 'bg-[#FF6600] text-white'
                  : isFork
                    ? 'bg-[var(--orange-soft)] text-[#C24E00] border border-[#FF6600]/30'
                    : 'bg-[var(--inset)] text-[var(--ink-70)] hover:text-[var(--ink)]'
              }`}
              title={isFork ? `Cruce con ${n.children.length} líneas` : undefined}
            >
              {idx > 0 && isFork && <GitBranch className="w-2.5 h-2.5 shrink-0" />}
              <span>{label}</span>
            </button>
          );
        })}

        {activeSideline && (
          <button
            type="button"
            onClick={() => setWhatIfStack([])}
            className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
              whatIfStack.length === 0
                ? 'bg-[#E53935] text-white'
                : 'bg-[#E53935]/15 text-[#E53935]'
            }`}
          >
            ⚡ {toSpanishSan(activeSideline.ref.sideline.triggerSan)}
          </button>
        )}

        {whatIfStack.map((frame, i) => {
          const active = i === whatIfStack.length - 1;
          return (
            <button
              key={frame.branch.id}
              type="button"
              onClick={() => setWhatIfStack((prev) => prev.slice(0, i + 1))}
              className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                active
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-[#2563EB]/15 text-[#2563EB]'
              }`}
            >
              ¿Y si {frame.branch.triggerSanEs}?
            </button>
          );
        })}
      </div>

      {/* Pixel-Locked Center Board + Always-Visible Vertical EvalBar */}
      <div className="shrink-0 w-full max-w-[540px] mx-auto px-1.5 pt-1.5 relative">
        <div className="flex items-stretch justify-center gap-1.5">
          <div className="w-5 shrink-0 flex">
            <EvalBar
              scoreCp={displayEvalCp}
              mate={displayMate}
              orientation={repertoire.color}
              compact
            />
          </div>
          <div className="flex-1 min-w-0 flex justify-center">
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
              maxWidthClass="max-w-[min(100%,42dvh)]"
            />
          </div>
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

      {/* Scrollable Narrative Card (ALL forks, traps, What-If feedback, and plans live INSIDE here!) */}
      <div
        ref={textBoxRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain w-full max-w-[540px] mx-auto px-2.5 pt-2 pb-3 space-y-2.5"
      >
        {!tree ? (
          <div className="lotus-card rounded-2xl p-5 flex items-center justify-center gap-2 text-xs font-bold text-[var(--ink-50)]">
            <Loader2 className="w-4 h-4 animate-spin text-[#FF6600]" />
            Construyendo árbol de {repertoire.name}…
          </div>
        ) : (
          <div className="lotus-card rounded-2xl p-3.5 space-y-2.5">
            {/* Header row: Move + Verdict Pill + Optional Quick Action */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[15px] font-black text-[var(--ink)]">{currentHeadline}</span>
                {topWhatIf && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${verdictBadgeClass(topWhatIf.branch.verdict)}`}
                  >
                    {topWhatIf.branch.verdictLabel}
                  </span>
                )}
                {!topWhatIf && activeSideline && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${verdictBadgeClass(activeSideline.ref.sideline.verdict)}`}
                  >
                    {activeSideline.ref.sideline.verdict.toUpperCase()}
                  </span>
                )}
              </div>

              {topWhatIf && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWhatIfStack((prev) => prev.slice(0, -1))}
                    className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[10px] font-black text-[var(--ink-70)] inline-flex items-center gap-1"
                  >
                    <CornerUpLeft className="w-3 h-3" />
                    Atrás
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWhatIfStack([]);
                      setActiveSideline(null);
                    }}
                    className="px-2 py-1 rounded-lg bg-[var(--orange-soft)] text-[10px] font-black text-[#FF6600]"
                  >
                    Volver a la apertura
                  </button>
                </div>
              )}

              {!topWhatIf && activeSideline && (
                <button
                  type="button"
                  onClick={() => setActiveSideline(null)}
                  className="px-2.5 py-1 rounded-lg bg-[var(--orange-soft)] text-[10px] font-black text-[#FF6600] inline-flex items-center gap-1"
                >
                  <CornerUpLeft className="w-3 h-3" />
                  Volver al cruce
                </button>
              )}

              {!topWhatIf && !activeSideline && isOnTrunk && firstForkNodeId && currentNodeId !== firstForkNodeId && (
                <button
                  type="button"
                  onClick={() => setCurrentNodeId(firstForkNodeId)}
                  className="px-2.5 py-1 rounded-lg bg-[var(--orange-soft)] text-[10px] font-black text-[#FF6600] inline-flex items-center gap-1"
                >
                  <GitBranch className="w-3 h-3" />
                  Ir al primer cruce
                </button>
              )}
            </div>

            {whatIfError && (
              <div className="px-3 py-2 rounded-xl bg-[#E53935]/10 text-[#E53935] text-xs font-bold">
                {whatIfError}
              </div>
            )}

            {/* What-If step progress + AI status badge */}
            {topWhatIf && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold text-[var(--ink-50)]">
                <span>
                  Secuencia Stockfish 19 (prof. {topWhatIf.branch.depth}) · Paso{' '}
                  <strong className="text-[var(--ink)]">{topWhatIf.stepIdx + 1}</strong> de{' '}
                  <strong className="text-[var(--ink)]">{topWhatIf.branch.steps.length}</strong>
                </span>
                {groqPendingBranchId === topWhatIf.branch.id ? (
                  <span className="inline-flex items-center gap-1 text-[#2563EB]">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Mejorando relato con Groq IA…
                  </span>
                ) : topWhatIf.branch.aiEnhanced ? (
                  <span className="inline-flex items-center gap-1 text-[#2F8D1B]">
                    <Sparkles className="w-3 h-3" />
                    Explicado con IA{topWhatIf.branch.aiEnhanced.fromCache ? ' (caché)' : ''}
                  </span>
                ) : null}
              </div>
            )}

            {/* Main Narrative Explanation */}
            <p className="text-[14.5px] leading-relaxed text-[var(--ink)] font-medium">
              {currentText}
            </p>

            {/* Real concrete threat callout */}
            {!topWhatIf && !activeSideline && currentNode?.realThreat && (
              <div className="px-3 py-2 rounded-xl bg-[#E53935]/10 border border-[#E53935]/20 text-[12.5px] text-[#B71C1C] dark:text-[#FF8A80] font-semibold">
                <strong>Amenaza real:</strong> {currentNode.realThreat}
              </div>
            )}

            {/* Memory rule at end of curated sideline */}
            {!topWhatIf && activeSideline && activeSideline.stepIdx >= activeSideline.ref.sideline.steps.length - 1 && (
              <div className="px-3 py-2 rounded-xl bg-[#38BA3C]/12 border border-[#38BA3C]/30 text-[12.5px] text-[#2F8D1B] dark:text-[#81C784] font-semibold">
                <strong>Regla para recordar:</strong> {activeSideline.ref.sideline.memoryRule}
              </div>
            )}

            <GlossaryChips text={currentText} />

            {/* Theoretical Fork Selector Chips (when inside Opening Tree) */}
            {!topWhatIf && !activeSideline && currentNode && currentNode.children.length > 0 && (
              <div className="pt-2 border-t border-[var(--border)] space-y-1.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)] flex items-center gap-1">
                  <GitBranch className="w-3.5 h-3.5 text-[#FF6600]" />
                  {currentNode.children.length > 1
                    ? `Cruce: elige qué línea estudiar (${currentNode.children.length})`
                    : 'Siguiente jugada del tronco'}
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {currentNode.children.map((edge) => {
                    const moveLbl = `${formatMoveNumber(currentNode.plyIndex + 1)} ${toSpanishSan(edge.san)}`;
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
                          setCurrentNodeId(edge.targetNodeId);
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[var(--inset)]/75 hover:bg-[var(--orange-soft)] border border-[var(--border)] hover:border-[#FF6600]/40 text-left flex items-center justify-between gap-2 transition"
                      >
                        <div className="min-w-0">
                          <div className="text-[13px] font-black text-[var(--ink)] flex items-center gap-1.5">
                            <span>{moveLbl}</span>
                            <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
                              {formatEval(edge.evalCp)}
                            </span>
                          </div>
                          <div className="text-[11px] text-[var(--ink-70)] truncate">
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

            {/* Curated Sidelines / Traps at this exact position */}
            {!topWhatIf && !activeSideline && currentNode && currentNode.sidelines.length > 0 && (
              <div className="pt-2 border-t border-[var(--border)] space-y-1.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-[var(--ink-50)] flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#E53935]" />
                  Celadas y desvíos típicos aquí ({currentNode.sidelines.length})
                </div>
                <div className="space-y-1.5">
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
                          setActiveSideline({
                            anchorNodeId: currentNode.id,
                            ref: slRef,
                            stepIdx: -1,
                          });
                        }}
                        className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition ${meta.cls}`}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                            <Icon className="w-3 h-3 shrink-0" />
                            {meta.label} · {toSpanishSan(slRef.sideline.triggerSan)}
                          </div>
                          <div className="text-[12px] font-bold text-[var(--ink)] leading-snug">
                            {slRef.sideline.title}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* End-of-Branch Verdict + Plans + Direct Practice Button */}
            {!topWhatIf && !activeSideline && currentNode?.endingLine && (
              <div className="pt-2.5 border-t border-[var(--border)] space-y-2.5">
                <div className="px-3 py-2.5 rounded-xl bg-[#38BA3C]/10 border border-[#38BA3C]/30 space-y-1.5">
                  <div className="text-[12px] font-black text-[#2F8D1B]">
                    Final de teoría · {currentNode.endingLine.name}
                  </div>
                  <p className="text-[12.5px] leading-snug text-[var(--ink)]">
                    {currentNode.endingLine.plans.resumenPosicion}
                  </p>
                  {endSnapshot && endSnapshot.summaryBullets.length > 0 && (
                    <ul className="space-y-0.5 text-[11.5px] text-[var(--ink-70)] list-disc pl-4">
                      {endSnapshot.summaryBullets.slice(0, 3).map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11.5px]">
                  <div className="p-2.5 rounded-xl bg-[var(--inset)]/70">
                    <div className="font-black mb-1">Plan Blancas</div>
                    <p className="text-[var(--ink-70)] leading-snug">
                      {currentNode.endingLine.plans.planesBlancas[0]}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[var(--inset)]/70">
                    <div className="font-black mb-1">Plan Negras</div>
                    <p className="text-[var(--ink-70)] leading-snug">
                      {currentNode.endingLine.plans.planesNegras[0]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onPracticeLine(currentNode.endingLine!);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#38BA3C] hover:brightness-95 text-white text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Dumbbell className="w-4 h-4" />
                  Practicar esta línea ahora
                </button>
              </div>
            )}

            {/* Subtle prompt encouraging recursive live exploration */}
            <div className="pt-1 text-[11px] text-[var(--ink-50)] font-semibold leading-snug">
              💡 Prueba cualquier otra jugada directamente en el tablero
              {topWhatIf
                ? ' (incluso en mitad de esta secuencia) para volver a calcular con Stockfish 19.'
                : ' para ver qué pasa según Stockfish 19.'}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Step-by-Step Navigation Bar */}
      <footer className="shrink-0 h-14 px-3 pb-safe bg-[var(--surface)] border-t border-[var(--border)] flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canGoPrev || isAnalyzingWhatIf}
          className="flex-1 h-10 rounded-xl bg-[var(--inset)] text-[var(--ink)] text-xs font-black disabled:opacity-35 transition"
        >
          ← Anterior
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!canGoNext || isAnalyzingWhatIf}
          className="flex-1 h-10 rounded-xl bg-[#FF6600] text-white text-xs font-black disabled:opacity-35 transition shadow-xs"
        >
          {topWhatIf && topWhatIf.stepIdx < topWhatIf.branch.steps.length - 1
            ? 'Siguiente jugada →'
            : activeSideline && activeSideline.stepIdx < activeSideline.ref.sideline.steps.length - 1
              ? 'Siguiente →'
              : 'Siguiente →'}
        </button>
      </footer>
    </div>
  );
}
