import { useMemo, useState } from 'react';
import {
  Check,
  FileText,
  GitBranch,
  Play,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { MiniBoardPreview } from './MiniBoardPreview';
import { MasteryInfoModal, type MasteryInfoTarget } from './MasteryInfoModal';
import { OpeningTreeClassModal } from './OpeningTreeClassModal';
import { SaveCustomLineModal } from './SaveCustomLineModal';
import {
  BLACK_REPERTOIRES,
  findOpeningLineById,
  findRepertoireById,
  WHITE_REPERTOIRES,
} from '../data/openings/repertoires';
import {
  buildRepertoireWithCustomLines,
  buildScratchRepertoire,
  hydrateCustomUserLine,
} from '../engine/customLines';
import { getPositionAtPly } from '../engine/chessNotation';
import { computeLineMastery, computeRepertoirePositionStats } from '../engine/srsEngine';
import { useBackHandler } from '../engine/backNavigation';
import {
  resolveAiProvider,
  type AppSettings,
  type ChunkProgress,
  type OpeningLine,
  type OpeningRepertoire,
  type PieceColor,
  type UserCustomLine,
} from '../types/chess';

interface OpeningsHomeViewProps {
  activeRepertoireIds: string[];
  favoriteLineIds?: string[];
  customLines?: UserCustomLine[];
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  savedQuizRemainingGlobal?: number;
  onToggleActiveRepertoire: (repertoireId: string) => void;
  onOpenRepertoire: (repertoireId: string) => void;
  onOpenLine?: (line: OpeningLine) => void;
  onToggleFavoriteLine?: (lineId: string) => void;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
  onDeleteCustomLine?: (lineId: string) => void;
  onNarrateCustomLine?: (custom: UserCustomLine) => Promise<void>;
  onOpenSettings?: () => void;
  onLaunchQuickMastery: () => void;
}

const COVER_PLY_BY_OPENING: Record<string, number> = {
  italian: 5,
  spanish: 5,
  london: 3,
  'queens-gambit': 3,
  scotch: 5,
  english: 2,
  catalan: 5,
  vienna: 3,
  'kings-gambit': 3,
  'four-knights': 6,
  reti: 3,
  trompowsky: 3,
  'bishop-opening': 3,
  'caro-kann': 4,
  sicilian: 2,
  french: 4,
  slav: 4,
  'kings-indian': 6,
  'nimzo-indian': 6,
  scandinavian: 4,
  petrov: 4,
  grunfeld: 6,
  pirc: 4,
  dutch: 2,
  alekhine: 4,
  benoni: 6,
  bird: 3,
  colle: 5,
  larsen: 3,
  'kings-indian-attack': 5,
  'queens-indian': 6,
  modern: 4,
};

function formatShortTitle(name: string): string {
  return name
    .replace(/^Apertura de los\s+/i, '')
    .replace(/^Apertura del\s+/i, 'Del ')
    .replace(/^Apertura\s+/i, '')
    .replace(/^Defensa\s+/i, '')
    .replace(/^Ataque\s+/i, '')
    .trim();
}

const coverPreviewCache = new Map<string, { fen: string; lastMove?: [string, string] }>();

function getCoverPreview(rep: OpeningRepertoire): { fen: string; lastMove?: [string, string] } {
  const cached = coverPreviewCache.get(rep.id);
  if (cached) return cached;
  const moves = rep.lines[0].rawMoves ?? rep.lines[0].plies;
  const coverPly = Math.min(COVER_PLY_BY_OPENING[rep.id] ?? 4, moves.length);
  const pos = getPositionAtPly(moves, coverPly);
  coverPreviewCache.set(rep.id, pos);
  return pos;
}

/**
 * Lotus Chess Openings Home Screen:
 * - Blancas & Negras carousels show ONLY openings the user has added or started studying.
 * - Ends each carousel with an "+ Añadir aperturas" card opening a color-filtered
 *   multi-select catalog where users can add several openings at once without auto-closing.
 */
export function OpeningsHomeView({
  activeRepertoireIds,
  favoriteLineIds = [],
  customLines = [],
  settings,
  progressMap,
  savedQuizRemainingGlobal = 0,
  onToggleActiveRepertoire,
  onOpenRepertoire,
  onOpenLine,
  onToggleFavoriteLine,
  onSaveCustomLine,
  onDeleteCustomLine,
  onNarrateCustomLine,
  onOpenSettings,
  onLaunchQuickMastery,
}: OpeningsHomeViewProps) {
  const [masteryTarget, setMasteryTarget] = useState<MasteryInfoTarget | null>(null);
  const [catalogColor, setCatalogColor] = useState<PieceColor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [scratchColorPicker, setScratchColorPicker] = useState(false);
  const [scratchTreeColor, setScratchTreeColor] = useState<PieceColor | null>(null);
  const [pgnModalOpen, setPgnModalOpen] = useState(false);
  const [treeLineTarget, setTreeLineTarget] = useState<{
    repertoire: OpeningRepertoire;
    lineId: string;
  } | null>(null);
  const [narratingId, setNarratingId] = useState<string | null>(null);
  const [nowMs] = useState(() => Date.now());

  const geminiActive =
    resolveAiProvider(settings) === 'gemini' && Boolean(settings.geminiApiKey?.trim());

  const hydratedCustomLines = useMemo(
    () => customLines.map((cl) => ({ raw: cl, line: hydrateCustomUserLine(cl) })),
    [customLines],
  );
  const customById = useMemo(
    () => new Map(hydratedCustomLines.map((item) => [item.raw.id, item])),
    [hydratedCustomLines],
  );
  const resolveAugmentedRepertoire = (
    repertoireId: string,
    color: PieceColor,
  ): OpeningRepertoire => {
    const base = findRepertoireById(repertoireId);
    return base
      ? buildRepertoireWithCustomLines(base, customLines)
      : buildScratchRepertoire(color, customLines);
  };

  const favoriteItems = useMemo(() => {
    const out: Array<{ line: OpeningLine; isCustom: boolean; repName: string; rep: OpeningRepertoire }> = [];
    for (const id of favoriteLineIds) {
      const custom = customById.get(id);
      if (custom) {
        const rep = resolveAugmentedRepertoire(custom.raw.repertoireId, custom.raw.color);
        out.push({ line: custom.line, isCustom: true, repName: rep.name, rep });
        continue;
      }
      const official = findOpeningLineById(id);
      if (official) {
        const base = findRepertoireById(official.repertoireId);
        if (base) {
          const rep = buildRepertoireWithCustomLines(base, customLines);
          out.push({ line: official, isCustom: false, repName: rep.name, rep });
        }
      }
    }
    return out;
  }, [favoriteLineIds, customById, customLines]);

  useBackHandler(Boolean(catalogColor), () => setCatalogColor(null));

  const activeSet = useMemo(() => new Set(activeRepertoireIds), [activeRepertoireIds]);

  // Fast O(N_progress) lookup of which repertoires have ANY saved progress
  const progressedRepIds = useMemo(() => {
    const ids = new Set<string>();
    for (const p of progressMap.values()) {
      if ((p.baseMasterySteps ?? 0) > 0 || p.repetitions > 0) ids.add(p.repertoireId);
    }
    return ids;
  }, [progressMap]);

  const visibleWhite = useMemo(
    () => WHITE_REPERTOIRES.filter((r) => activeSet.has(r.id) || progressedRepIds.has(r.id)),
    [activeSet, progressedRepIds],
  );
  const visibleBlack = useMemo(
    () => BLACK_REPERTOIRES.filter((r) => activeSet.has(r.id) || progressedRepIds.has(r.id)),
    [activeSet, progressedRepIds],
  );

  // Only compute position stats for currently visible cards (and catalog items when modal is open)
  const statsById = useMemo(() => {
    const map = new Map<string, ReturnType<typeof computeRepertoirePositionStats>>();
    const needed = new Set<OpeningRepertoire>([...visibleWhite, ...visibleBlack]);
    if (catalogColor) {
      const list = catalogColor === 'w' ? WHITE_REPERTOIRES : BLACK_REPERTOIRES;
      for (const r of list) needed.add(r);
    }
    for (const rep of needed) {
      const augmented = buildRepertoireWithCustomLines(rep, customLines);
      map.set(rep.id, computeRepertoirePositionStats(augmented, progressMap, nowMs));
    }
    return map;
  }, [visibleWhite, visibleBlack, catalogColor, customLines, progressMap, nowMs]);

  const catalogRepertoires = useMemo(() => {
    if (!catalogColor) return [];
    const base = catalogColor === 'w' ? WHITE_REPERTOIRES : BLACK_REPERTOIRES;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.ecoRange.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q),
    );
  }, [catalogColor, searchQuery]);

  const renderCard = (rep: OpeningRepertoire) => {
    const preview = getCoverPreview(rep);
    const stats = statsById.get(rep.id) ?? computeRepertoirePositionStats(rep, progressMap, nowMs);
    const shortTitle = formatShortTitle(rep.name);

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
        className="w-[152px] sm:w-[172px] shrink-0 lotus-card rounded-2xl p-2.5 text-center space-y-2 hover:border-[#FF6600] transition active:scale-98 cursor-pointer select-none snap-start"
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

        <div className="text-sm font-black leading-tight break-words min-h-[2.25rem] flex items-center justify-center">
          {shortTitle}
        </div>

        <MiniBoardPreview
          fen={preview.fen}
          orientation={rep.color}
          lastMove={preview.lastMove}
        />
      </div>
    );
  };

  const renderAddCard = (color: PieceColor, totalCatalog: number, activeCount: number) => (
    <button
      type="button"
      onClick={() => {
        setSearchQuery('');
        setCatalogColor(color);
      }}
      className="w-[152px] sm:w-[172px] min-h-[208px] shrink-0 rounded-2xl p-3 border-2 border-dashed border-[#FF6600]/45 bg-[var(--orange-soft)]/45 hover:bg-[var(--orange-soft)] hover:border-[#FF6600] flex flex-col items-center justify-center text-center gap-2.5 transition active:scale-98 snap-start"
    >
      <span className="w-12 h-12 rounded-2xl bg-[#FF6600] text-white flex items-center justify-center shadow-md">
        <Plus className="w-6 h-6" strokeWidth={3} />
      </span>
      <div className="space-y-0.5">
        <div className="text-xs font-black text-[#C2410C] dark:text-[#FF9436]">
          Añadir aperturas
        </div>
        <div className="text-[10px] font-semibold text-[var(--ink-50)]">
          {color === 'w' ? '♔ Blancas' : '♚ Negras'} · {activeCount}/{totalCatalog}
        </div>
      </div>
    </button>
  );

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-24 space-y-5">
      {/* Section: MIS LÍNEAS Y FAVORITAS (always accessible creation + personal library) */}
      <section className="lotus-card rounded-2xl p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
            <h2 className="text-sm font-black tracking-tight">Mis líneas y favoritas</h2>
          </div>
          <div className="flex items-center gap-1.5">
            {onSaveCustomLine && (
              <>
                <button
                  type="button"
                  onClick={() => setScratchColorPicker((v) => !v)}
                  className="px-2.5 py-1.5 rounded-xl lotus-btn-orange text-[11px] font-black inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={3} />
                  Crear desde 0
                </button>
                <button
                  type="button"
                  onClick={() => setPgnModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-xl bg-[var(--inset)] text-[var(--ink-70)] text-[11px] font-black inline-flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  PGN
                </button>
              </>
            )}
          </div>
        </div>

        {scratchColorPicker && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setScratchColorPicker(false);
                setScratchTreeColor('w');
              }}
              className="py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-black transition"
            >
              ♔ Crear con Blancas
            </button>
            <button
              type="button"
              onClick={() => {
                setScratchColorPicker(false);
                setScratchTreeColor('b');
              }}
              className="py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-black transition"
            >
              ♚ Crear con Negras
            </button>
          </div>
        )}

        {favoriteItems.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-wider text-[var(--ink-50)]">
              Favoritas ({favoriteItems.length})
            </div>
            <div className="space-y-1.5">
              {favoriteItems.map(({ line, isCustom, repName, rep }) => {
                const lm = computeLineMastery(line, progressMap, nowMs);
                return (
                  <div
                    key={`fav-${line.id}`}
                    className="rounded-xl bg-[var(--inset)]/55 border border-[var(--border)] px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                        <span className="truncate">{line.shortName}</span>
                        {isCustom && (
                          <span className="px-1 rounded bg-[#7C3AED]/15 text-[#7C3AED] text-[9px] font-black">
                            Tuya
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
                          {lm.stepsOutOf10}/10
                        </span>
                      </div>
                      <div className="text-[10px] text-[var(--ink-50)] truncate">
                        {line.color === 'w' ? '♔' : '♚'} {repName}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setTreeLineTarget({ repertoire: rep, lineId: line.id })}
                        className="p-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[#2563EB]"
                        title="Abrir en Árbol"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                      </button>
                      {onOpenLine && (
                        <button
                          type="button"
                          onClick={() => onOpenLine(line)}
                          className="p-1.5 rounded-lg lotus-btn-orange"
                          title="Entrenar"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </button>
                      )}
                      {onToggleFavoriteLine && (
                        <button
                          type="button"
                          onClick={() => onToggleFavoriteLine(line.id)}
                          className="p-1.5 rounded-lg text-amber-500 hover:bg-[var(--surface)]"
                          title="Quitar de favoritas"
                        >
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {hydratedCustomLines.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-[10px] font-black uppercase tracking-wider text-[var(--ink-50)]">
              Tus líneas guardadas ({hydratedCustomLines.length})
            </div>
            <div className="space-y-1.5">
              {hydratedCustomLines.map(({ raw, line }) => {
                const lm = computeLineMastery(line, progressMap, nowMs);
                const rep = resolveAugmentedRepertoire(raw.repertoireId, raw.color);
                const isNarrating = narratingId === raw.id;
                return (
                  <div
                    key={raw.id}
                    className="rounded-xl bg-[var(--inset)]/55 border border-[var(--border)] px-3 py-2 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                          <span className="truncate">{line.shortName}</span>
                          <span className="px-1 rounded bg-[#7C3AED]/15 text-[#7C3AED] text-[9px] font-black">
                            Tuya
                          </span>
                          <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
                            {lm.stepsOutOf10}/10
                          </span>
                        </div>
                        <div className="text-[10px] text-[var(--ink-50)] truncate">
                          {raw.color === 'w' ? '♔ Blancas' : '♚ Negras'} · {raw.moves.length} semijug.
                          {raw.aiNarratedBy ? ' · Narrada con IA' : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setTreeLineTarget({ repertoire: rep, lineId: line.id })}
                          className="p-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[#2563EB]"
                          title="Abrir en Árbol"
                        >
                          <GitBranch className="w-3.5 h-3.5" />
                        </button>
                        {onOpenLine && (
                          <button
                            type="button"
                            onClick={() => onOpenLine(line)}
                            className="p-1.5 rounded-lg lotus-btn-orange"
                            title="Entrenar"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </button>
                        )}
                        {onDeleteCustomLine && (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`¿Eliminar tu línea «${line.shortName}»?`)) {
                                onDeleteCustomLine(raw.id);
                              }
                            }}
                            className="p-1.5 rounded-lg text-[var(--ink-50)] hover:text-[#E53935]"
                            title="Eliminar"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {!raw.aiNarratedBy && geminiActive && onNarrateCustomLine && (
                      <button
                        type="button"
                        disabled={isNarrating}
                        onClick={async () => {
                          setNarratingId(raw.id);
                          try {
                            await onNarrateCustomLine(raw);
                          } finally {
                            setNarratingId(null);
                          }
                        }}
                        className="text-[10.5px] font-black text-[#2563EB] inline-flex items-center gap-1 hover:underline disabled:opacity-50"
                      >
                        <Sparkles className="w-3 h-3" />
                        {isNarrating ? 'Narrando con Gemini…' : 'Generar narración con Gemini'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {favoriteItems.length === 0 && hydratedCustomLines.length === 0 && (
          <p className="text-[11px] text-[var(--ink-50)] leading-snug">
            Marca cualquier línea con <strong>★</strong> para tenerla aquí a mano, o crea la tuya
            desde 0, derivando una apertura del Árbol o pegando un PGN.
          </p>
        )}
      </section>

      {/* Section: BLANCAS (Active / Studied Openings + Add Card) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black tracking-tight">Blancas</h2>
            <span className="text-[11px] font-bold text-[var(--ink-50)] num-t">
              {visibleWhite.length}
            </span>
          </div>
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

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 snap-x">
          {visibleWhite.map(renderCard)}
          {renderAddCard('w', WHITE_REPERTOIRES.length, visibleWhite.length)}
        </div>
      </section>

      {/* Section: NEGRAS (Active / Studied Openings + Add Card) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black tracking-tight">Negras</h2>
            <span className="text-[11px] font-bold text-[var(--ink-50)] num-t">
              {visibleBlack.length}
            </span>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 snap-x">
          {visibleBlack.map(renderCard)}
          {renderAddCard('b', BLACK_REPERTOIRES.length, visibleBlack.length)}
        </div>
      </section>

      {/* Multi-Select Color-Filtered Opening Catalog Modal (Does NOT auto-close!) */}
      {catalogColor && (
        <div
          className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none"
          role="dialog"
          aria-modal="true"
        >
          <header className="shrink-0 bg-[var(--surface)] border-b border-[var(--border)]">
            <div className="max-w-[680px] mx-auto px-3 pt-2.5 pb-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="text-base font-black leading-tight">
                    Añadir aperturas · {catalogColor === 'w' ? '♔ Blancas' : '♚ Negras'}
                  </h2>
                  <p className="text-[11px] text-[var(--ink-50)]">
                    Selecciona todas las que quieras añadir a tu carrusel
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCatalogColor(null)}
                    className="px-3.5 py-2 rounded-xl lotus-btn-orange text-xs font-black shadow-xs"
                  >
                    Listo ({catalogColor === 'w' ? visibleWhite.length : visibleBlack.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatalogColor(null)}
                    className="w-8 h-8 rounded-full bg-[var(--inset)] text-[var(--ink-70)] flex items-center justify-center"
                    aria-label="Cerrar catálogo"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[var(--ink-50)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nombre o código ECO (ej. Gambito, D20, Siciliana...)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-medium focus:outline-none focus:border-[#FF6600]"
                />
              </div>
            </div>
          </header>

          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
            <div className="max-w-[680px] mx-auto px-3 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 pb-10">
              {catalogRepertoires.map((rep) => {
                const preview = getCoverPreview(rep);
                const stats = statsById.get(rep.id);
                const started = Boolean(stats && stats.learnedPositions > 0);
                const inCarousel = activeSet.has(rep.id) || started;

                return (
                  <div
                    key={rep.id}
                    className={`rounded-2xl p-2.5 border flex flex-col justify-between gap-2 transition ${
                      inCarousel
                        ? 'bg-[var(--orange-soft)]/50 border-[#FF6600]'
                        : 'lotus-card'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1 text-[10px] font-bold text-[var(--ink-50)]">
                        <span>{rep.ecoRange}</span>
                        <span className="num-t">{rep.lines.length} líneas</span>
                      </div>

                      <div className="text-[13px] font-black leading-snug break-words">
                        {rep.name}
                      </div>

                      <MiniBoardPreview
                        fen={preview.fen}
                        orientation={rep.color}
                        lastMove={preview.lastMove}
                      />

                      <p className="text-xs text-[var(--ink-70)] leading-snug">
                        {rep.tagline}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (started) {
                          setCatalogColor(null);
                          onOpenRepertoire(rep.id);
                        } else {
                          onToggleActiveRepertoire(rep.id);
                        }
                      }}
                      className={`w-full py-2 px-2 rounded-xl text-[11px] font-black inline-flex items-center justify-center gap-1 transition ${
                        started
                          ? 'bg-[#38BA3C]/15 text-[#2F8D1B] border border-[#38BA3C]/35'
                          : inCarousel
                            ? 'bg-[#38BA3C] text-white shadow-2xs'
                            : 'lotus-btn-orange shadow-2xs'
                      }`}
                    >
                      {started ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          Estudiando · Abrir
                        </>
                      ) : inCarousel ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          Añadida
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" strokeWidth={3} />
                          Añadir
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              {catalogRepertoires.length === 0 && (
                <div className="col-span-full text-center py-8 text-xs text-[var(--ink-50)]">
                  No hay aperturas que coincidan con «{searchQuery}».
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {masteryTarget && (
        <MasteryInfoModal target={masteryTarget} onClose={() => setMasteryTarget(null)} />
      )}

      {scratchTreeColor && (
        <OpeningTreeClassModal
          repertoire={buildScratchRepertoire(scratchTreeColor, customLines)}
          settings={settings}
          progressMap={progressMap}
          isScratchMode
          favoriteLineIds={favoriteLineIds}
          onToggleFavoriteLine={onToggleFavoriteLine}
          onSaveCustomLine={onSaveCustomLine}
          onClose={() => setScratchTreeColor(null)}
          onPracticeLine={(line) => {
            setScratchTreeColor(null);
            onOpenLine?.(line);
          }}
          onOpenSettings={onOpenSettings}
        />
      )}

      {treeLineTarget && (
        <OpeningTreeClassModal
          repertoire={treeLineTarget.repertoire}
          settings={settings}
          progressMap={progressMap}
          initialLineId={treeLineTarget.lineId}
          initialPlyIndex={0}
          favoriteLineIds={favoriteLineIds}
          onToggleFavoriteLine={onToggleFavoriteLine}
          onSaveCustomLine={onSaveCustomLine}
          onClose={() => setTreeLineTarget(null)}
          onPracticeLine={(line) => {
            setTreeLineTarget(null);
            onOpenLine?.(line);
          }}
          onOpenSettings={onOpenSettings}
        />
      )}

      {pgnModalOpen && onSaveCustomLine && (
        <SaveCustomLineModal
          allowPgnPaste
          defaultColor="w"
          origin="pgn"
          settings={settings}
          onSaved={onSaveCustomLine}
          onClose={() => setPgnModalOpen(false)}
        />
      )}
    </div>
  );
}
