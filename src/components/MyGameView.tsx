import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  Link2,
  Play,
  Send,
  ShieldAlert,
  Sparkles,
  TrendingDown,
  Trophy,
} from 'lucide-react';
import type { CachedMyGameSnapshot } from '../db/database';
import {
  getCachedMyGameSnapshotSync,
  loadOrBuildMyGameSnapshot,
  subscribeLibraryUpdated,
} from '../services/gameLibraryCache';
import {
  type DiagnosticScope,
  type OpeningFamilyStat,
  type OpeningLineStat,
  type OpeningRecommendation,
} from '../engine/myGameAnalyzer';
import {
  getSentRequestIds,
  submitOpeningRequest,
} from '../services/openingRequestService';
import { SaveCustomLineModal } from './SaveCustomLineModal';
import { parsePgnToMoves } from '../engine/customLines';
import type {
  AppSettings,
  ChunkProgress,
  PieceColor,
  UserCustomLine,
} from '../types/chess';

interface MyGameViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onOpenRepertoire: (repertoireId: string) => void;
  onOpenLine: (lineId: string) => void;
  onGoToLinkAccounts: () => void;
  onSaveCustomLine?: (custom: UserCustomLine, trainNow: boolean) => Promise<void> | void;
}

type InsightTab = 'propuesta' | 'aperturas' | 'rivales' | 'lineas';
type OpeningSortMode = 'priority' | 'worst' | 'best' | 'most';

function ScoreBar({
  wins,
  draws,
  losses,
}: {
  wins: number;
  draws: number;
  losses: number;
}) {
  const total = Math.max(1, wins + draws + losses);
  const wPct = (wins / total) * 100;
  const dPct = (draws / total) * 100;
  const lPct = (losses / total) * 100;
  return (
    <div className="w-full h-1.5 rounded-full overflow-hidden flex bg-[var(--inset)]">
      {wPct > 0 && <div className="h-full bg-[#38BA3C]" style={{ width: `${wPct}%` }} />}
      {dPct > 0 && <div className="h-full bg-[#94A3B8]" style={{ width: `${dPct}%` }} />}
      {lPct > 0 && <div className="h-full bg-[#E53935]" style={{ width: `${lPct}%` }} />}
    </div>
  );
}

/**
 * "Mi juego" Tab — Opening Diagnostic & Personalized Repertoire Coach:
 * - Separates analysis across Combined (Lichess + Chess.com), Lichess only, and Chess.com only.
 * - Filters by White / Black / All.
 * - Surfaces Best/Worst/Most-Played/Least-Played openings & lines, Opponent Challenges,
 *   and an actionable Initial Study Proposal.
 * - Direct study buttons for implemented openings/lines; privacy-safe Google Apps Script
 *   request buttons for missing openings/lines (zero email exposed).
 */
export function MyGameView({
  settings,
  progressMap,
  onOpenRepertoire,
  onOpenLine,
  onGoToLinkAccounts,
  onSaveCustomLine,
}: MyGameViewProps) {
  const initialCache = useMemo(() => getCachedMyGameSnapshotSync(), []);
  const [snapshot, setSnapshot] = useState<CachedMyGameSnapshot | null>(initialCache.snapshot);
  const [loading, setLoading] = useState(!initialCache.hydrated);
  const [saveTarget, setSaveTarget] = useState<{
    moves: Array<{ san: string; evalCp: number }>;
    color: PieceColor;
    repertoireId?: string;
  } | null>(null);

  const [scope, setScope] = useState<DiagnosticScope>('combined');
  const [colorFilter, setColorFilter] = useState<'all' | PieceColor>('all');
  const [insightTab, setInsightTab] = useState<InsightTab>('propuesta');
  const [openingSort, setOpeningSort] = useState<OpeningSortMode>('priority');
  const [expandedFamilyKey, setExpandedFamilyKey] = useState<string | null>(null);

  const [sentIds, setSentIds] = useState<Set<string>>(() => getSentRequestIds());
  const [sendingKey, setSendingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    kind: 'ok' | 'warn';
    text: string;
    mailtoUrl?: string;
  } | null>(null);

  const loadSnapshot = useCallback(async () => {
    try {
      const snap = await loadOrBuildMyGameSnapshot(progressMap);
      setSnapshot(snap);
    } finally {
      setLoading(false);
    }
  }, [progressMap]);

  useEffect(() => {
    if (!getCachedMyGameSnapshotSync().hydrated) {
      void loadSnapshot();
    }
    return subscribeLibraryUpdated(() => {
      const latest = getCachedMyGameSnapshotSync().snapshot;
      if (latest) {
        setSnapshot(latest);
        setLoading(false);
      } else {
        void loadSnapshot();
      }
    });
  }, [loadSnapshot]);

  const counts = useMemo(
    () => snapshot?.countsByColor[colorFilter] ?? { combined: 0, lichess: 0, chesscom: 0 },
    [snapshot, colorFilter],
  );

  const report = useMemo(
    () => snapshot?.reports[`${scope}:${colorFilter}`] ?? null,
    [snapshot, scope, colorFilter],
  );

  const showToast = (kind: 'ok' | 'warn', text: string, mailtoUrl?: string) => {
    setToast({ kind, text, mailtoUrl });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, mailtoUrl ? 10000 : 4500);
  };

  const handleRequestMissing = async (params: {
    requestKey: string;
    requestType: 'apertura' | 'linea';
    label: string;
    userColor: PieceColor;
    eco?: string;
    gamesPlayed?: number;
    scorePct?: number | null;
  }) => {
    if (sentIds.has(params.requestKey) || sendingKey) return;
    setSendingKey(params.requestKey);
    try {
      const res = await submitOpeningRequest({
        requestKey: params.requestKey,
        requestType: params.requestType,
        openingOrLineName: params.label,
        userColor: params.userColor,
        eco: params.eco,
        gamesPlayed: params.gamesPlayed,
        scorePct: params.scorePct,
        settings,
      });
      if (res.ok) {
        setSentIds(getSentRequestIds());
        showToast('ok', res.message, res.mailtoUrl);
      } else {
        showToast('warn', res.message, res.mailtoUrl);
      }
    } finally {
      setSendingKey(null);
    }
  };

  const renderActionBtn = (params: {
    matchedLineId: string | null;
    matchedRepertoireId: string | null;
    requestKey: string;
    requestType: 'apertura' | 'linea';
    requestLabel: string;
    userColor: PieceColor;
    eco?: string;
    gamesPlayed?: number;
    scorePct?: number | null;
    compact?: boolean;
  }) => {
    if (params.matchedLineId) {
      return (
        <button
          type="button"
          onClick={() => onOpenLine(params.matchedLineId!)}
          className={`lotus-btn-orange rounded-xl font-black inline-flex items-center gap-1 shrink-0 ${
            params.compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-2 text-xs'
          }`}
        >
          <Play className="w-3 h-3 fill-current" />
          Estudiar línea
        </button>
      );
    }
    if (params.matchedRepertoireId) {
      return (
        <button
          type="button"
          onClick={() => onOpenRepertoire(params.matchedRepertoireId!)}
          className={`lotus-btn-orange rounded-xl font-black inline-flex items-center gap-1 shrink-0 ${
            params.compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-2 text-xs'
          }`}
        >
          <Play className="w-3 h-3 fill-current" />
          Abrir curso
        </button>
      );
    }
    const alreadySent = sentIds.has(params.requestKey);
    const isSending = sendingKey === params.requestKey;
    return (
      <button
        type="button"
        disabled={alreadySent || isSending}
        onClick={() =>
          void handleRequestMissing({
            requestKey: params.requestKey,
            requestType: params.requestType,
            label: params.requestLabel,
            userColor: params.userColor,
            eco: params.eco,
            gamesPlayed: params.gamesPlayed,
            scorePct: params.scorePct,
          })
        }
        className={`rounded-xl font-black inline-flex items-center gap-1 shrink-0 transition ${
          params.compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-2 text-xs'
        } ${
          alreadySent
            ? 'bg-[#38BA3C]/15 text-[#2F8D1B]'
            : 'bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-[var(--ink)] hover:text-[#FF6600] border border-[var(--border)]'
        }`}
      >
        {alreadySent ? (
          <>
            <Check className="w-3 h-3" strokeWidth={3} />
            Solicitada
          </>
        ) : (
          <>
            <Send className="w-3 h-3" />
            {isSending ? 'Enviando...' : params.requestType === 'linea' ? 'Pedir línea' : 'Pedir apertura'}
          </>
        )}
      </button>
    );
  };

  const renderFamilyCard = (fam: OpeningFamilyStat) => {
    const isExpanded = expandedFamilyKey === fam.key;
    const colorStr = fam.userColor === 'w' ? 'Blancas' : 'Negras';
    const scoreColor =
      fam.scorePct >= 55
        ? 'text-[#2F8D1B]'
        : fam.scorePct <= 44
          ? 'text-[#E53935]'
          : 'text-[#D97706]';

    return (
      <div key={fam.key} className="lotus-card rounded-2xl overflow-hidden">
        <div className="p-3 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => setExpandedFamilyKey(isExpanded ? null : fam.key)}
              className="text-left min-w-0 flex-1 space-y-0.5"
            >
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-1.5 py-0.5 rounded bg-[var(--inset)] text-[10px] font-black">
                  {fam.userColor === 'w' ? '♔ Blancas' : '♚ Negras'}
                </span>
                {fam.ecoSample && (
                  <span className="text-[10px] font-bold text-[var(--ink-50)]">{fam.ecoSample}</span>
                )}
                {fam.priorityTier === 'urgent' ? (
                  <span className="px-1.5 py-0.5 rounded bg-[#E53935]/14 text-[#E53935] text-[9px] font-black">
                    Prioritaria
                  </span>
                ) : fam.priorityTier === 'improve' ? (
                  <span className="px-1.5 py-0.5 rounded bg-[var(--orange-soft)] text-[#FF6600] text-[9px] font-black">
                    Por reforzar
                  </span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded bg-[#42C946]/15 text-[#2F8D1B] text-[9px] font-black">
                    Sólida
                  </span>
                )}
                {fam.isOpponentDriven && (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[9px] font-black">
                    Plantea rival
                  </span>
                )}
                {fam.appMasteryOutOf10 !== null && (
                  <span className="px-1.5 py-0.5 rounded bg-[#42C946]/15 text-[#2F8D1B] text-[9px] font-black num-t">
                    Dominio {fam.appMasteryOutOf10}/10
                  </span>
                )}
              </div>

              <div className="text-sm font-black leading-snug flex items-start gap-1">
                <span className="break-words">{fam.label}</span>
                {fam.subLines.length > 0 &&
                  (isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[var(--ink-50)] shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--ink-50)] shrink-0" />
                  ))}
              </div>
            </button>

            <div className="text-right shrink-0">
              <div className={`text-base font-black num-t leading-none ${scoreColor}`}>
                {fam.scorePct}%
              </div>
              <div className="text-[10px] font-semibold text-[var(--ink-50)] num-t mt-0.5">
                {fam.games} {fam.games === 1 ? 'partida' : 'partidas'}
              </div>
            </div>
          </div>

          <ScoreBar wins={fam.wins} draws={fam.draws} losses={fam.losses} />

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="text-[10px] font-bold text-[var(--ink-50)] num-t">
              <span className="text-[#2F8D1B]">{fam.wins}V</span> · {fam.draws}T ·{' '}
              <span className="text-[#E53935]">{fam.losses}D</span>
              {fam.avgAccuracy !== null && ` · Prec. ${fam.avgAccuracy}%`}
            </div>

            {renderActionBtn({
              matchedLineId: null,
              matchedRepertoireId: fam.matchedRepertoireId,
              requestKey: `fam:${fam.key}`,
              requestType: 'apertura',
              requestLabel: `${fam.label} (${colorStr})`,
              userColor: fam.userColor,
              eco: fam.ecoSample,
              gamesPlayed: fam.games,
              scorePct: fam.scorePct,
              compact: true,
            })}
          </div>
        </div>

        {/* Expanded individual sub-lines inside this opening */}
        {isExpanded && fam.subLines.length > 0 && (
          <div className="border-t border-[var(--border)] bg-[var(--inset)]/45 divide-y divide-[var(--border)]">
            {fam.subLines.slice(0, 8).map((line) => (
              <div
                key={line.key}
                className="px-3 py-2 flex items-center justify-between gap-2"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[13px] font-bold leading-snug break-words">{line.lineLabel}</div>
                  <div className="text-[10px] text-[var(--ink-50)] num-t">
                    {line.games} {line.games === 1 ? 'partida' : 'partidas'} ·{' '}
                    <strong
                      className={
                        line.scorePct >= 55
                          ? 'text-[#2F8D1B]'
                          : line.scorePct <= 44
                            ? 'text-[#E53935]'
                            : ''
                      }
                    >
                      {line.scorePct}%
                    </strong>{' '}
                    ({line.wins}V-{line.draws}T-{line.losses}D)
                  </div>
                </div>

                {renderActionBtn({
                  matchedLineId: line.matchedLineId,
                  matchedRepertoireId: line.matchedRepertoireId,
                  requestKey: `line:${line.key}`,
                  requestType: 'linea',
                  requestLabel: `${line.familyLabel} — ${line.lineLabel} (${colorStr})`,
                  userColor: line.userColor,
                  eco: line.eco,
                  gamesPlayed: line.games,
                  scorePct: line.scorePct,
                  compact: true,
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderLineRow = (line: OpeningLineStat) => {
    const colorStr = line.userColor === 'w' ? 'Blancas' : 'Negras';
    const scoreColor =
      line.scorePct >= 55
        ? 'text-[#2F8D1B]'
        : line.scorePct <= 44
          ? 'text-[#E53935]'
          : 'text-[#D97706]';

    return (
      <div key={line.key} className="lotus-card rounded-2xl p-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-[var(--ink-50)] flex items-center gap-1.5 flex-wrap">
              <span>{line.userColor === 'w' ? '♔ Blancas' : '♚ Negras'}</span>
              <span>·</span>
              <span className="break-words">{line.familyLabel}</span>
            </div>
            <div className="text-sm font-black leading-snug mt-0.5 break-words">{line.lineLabel}</div>
          </div>
          <div className="text-right shrink-0">
            <div className={`text-sm font-black num-t ${scoreColor}`}>{line.scorePct}%</div>
            <div className="text-[10px] text-[var(--ink-50)] num-t">{line.games} p.</div>
          </div>
        </div>

        <ScoreBar wins={line.wins} draws={line.draws} losses={line.losses} />

        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
            {line.wins}V · {line.draws}T · {line.losses}D
            {line.eco ? ` · ${line.eco}` : ''}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {onSaveCustomLine && line.sampleOpeningMovesSan && (
              <button
                type="button"
                onClick={() => {
                  const parsed = parsePgnToMoves(line.sampleOpeningMovesSan!, 24);
                  if (parsed.moves.length >= 2) {
                    setSaveTarget({
                      moves: parsed.moves,
                      color: line.userColor,
                      repertoireId: line.matchedRepertoireId ?? undefined,
                    });
                  }
                }}
                className="px-2 py-1.5 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-[var(--ink-70)] hover:text-[#FF6600] text-[10.5px] font-black inline-flex items-center gap-1"
                title="Guardar esta línea de tus partidas para entrenarla"
              >
                <BookmarkPlus className="w-3 h-3" />
                Guardar
              </button>
            )}
            {renderActionBtn({
              matchedLineId: line.matchedLineId,
              matchedRepertoireId: line.matchedRepertoireId,
              requestKey: `line:${line.key}`,
              requestType: 'linea',
              requestLabel: `${line.familyLabel} — ${line.lineLabel} (${colorStr})`,
              userColor: line.userColor,
              eco: line.eco,
              gamesPlayed: line.games,
              scorePct: line.scorePct,
              compact: true,
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderRecommendationCard = (rec: OpeningRecommendation) => {
    const meta =
      rec.kind === 'fix_hole'
        ? {
            label: 'Prioridad · Corregir agujero',
            badgeCls: 'bg-[#E53935]/14 text-[#E53935]',
            icon: AlertTriangle,
          }
        : rec.kind === 'reinforce'
          ? {
              label: 'Reforzar línea habitual',
              badgeCls: 'bg-[var(--orange-soft)] text-[#FF6600]',
              icon: Flame,
            }
          : {
              label: 'Aprender desde cero',
              badgeCls: 'bg-[#2563EB]/14 text-[#2563EB]',
              icon: Sparkles,
            };
    const Icon = meta.icon;

    return (
      <div key={rec.id} className="lotus-card rounded-2xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black ${meta.badgeCls}`}
          >
            <Icon className="w-3 h-3" />
            {meta.label}
          </span>
          <span className="text-[10px] font-bold text-[var(--ink-50)]">
            {rec.userColor === 'w' ? '♔ Blancas' : '♚ Negras'}
          </span>
        </div>

        <div>
          <h3 className="text-sm font-black leading-tight">{rec.title}</h3>
          <div className="text-[11px] font-semibold text-[var(--ink-50)] mt-0.5">
            {rec.subtitle}
          </div>
          <p className="text-xs text-[var(--ink-70)] leading-snug mt-1.5">{rec.reason}</p>
        </div>

        <div className="flex items-center justify-end pt-0.5">
          {renderActionBtn({
            matchedLineId: rec.matchedLineId,
            matchedRepertoireId: rec.matchedRepertoireId,
            requestKey: `rec:${rec.id}`,
            requestType: rec.requestType,
            requestLabel: rec.requestLabel,
            userColor: rec.userColor,
            eco: rec.eco,
            gamesPlayed: rec.gamesPlayed,
            scorePct: rec.scorePct,
          })}
        </div>
      </div>
    );
  };

  if (loading || !snapshot || !report) {
    return (
      <div className="w-full max-w-[680px] mx-auto px-3 pt-6 pb-24">
        <div className="lotus-card rounded-2xl p-6 text-center text-xs text-[var(--ink-50)]">
          Cargando tus estadísticas guardadas...
        </div>
      </div>
    );
  }

  // Empty state if neither Lichess nor Chess.com games have been imported yet
  if (snapshot.totalGames === 0) {
    return (
      <div className="w-full max-w-[680px] mx-auto px-3 pt-4 pb-24">
        <div className="lotus-card rounded-3xl p-6 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--orange-soft)] text-[#FF6600] flex items-center justify-center">
            <Compass className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-black">Diagnóstico de Mi juego</h2>
            <p className="text-xs text-[var(--ink-70)] leading-relaxed max-w-[400px] mx-auto">
              Vincula tu cuenta de <strong>Lichess</strong> y/o <strong>Chess.com</strong> para
              descargar tus partidas en el dispositivo y descubrir tus mejores aperturas, tus puntos
              débiles y qué líneas debes entrenar primero.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToLinkAccounts}
            className="px-5 py-3 rounded-2xl lotus-btn-orange text-xs font-black inline-flex items-center gap-2 shadow-md"
          >
            <Link2 className="w-4 h-4" />
            Vincular Lichess / Chess.com
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const openingList =
    openingSort === 'priority'
      ? report.prioritizedOpenings
      : openingSort === 'worst'
        ? report.worstOpenings
        : openingSort === 'best'
          ? report.bestOpenings
          : report.mostPlayed;

  const scopeTitle =
    scope === 'combined'
      ? 'Rendimiento global (Ambas)'
      : scope === 'lichess'
        ? 'Rendimiento en Lichess'
        : 'Rendimiento en Chess.com';
  const colorSuffix =
    colorFilter === 'w' ? ' · Blancas' : colorFilter === 'b' ? ' · Negras' : '';
  const activeScopeElo =
    scope === 'lichess'
      ? settings.lichessProfile?.primaryElo
      : scope === 'chesscom'
        ? settings.chessComProfile?.primaryElo
        : undefined;

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-2.5 pb-24 space-y-3.5">
      {/* Platform Scope Switcher: Combined | Lichess | Chess.com */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--inset)]">
        {(
          [
            { id: 'combined', label: `Ambas (${counts.combined})` },
            { id: 'lichess', label: `Lichess (${counts.lichess})` },
            { id: 'chesscom', label: `Chess.com (${counts.chesscom})` },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setScope(item.id);
              setExpandedFamilyKey(null);
            }}
            className={`py-1.5 rounded-xl text-[11px] font-black transition ${
              scope === item.id
                ? 'bg-[var(--surface)] text-[#FF6600] shadow-2xs'
                : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Color Filter + Platform-Specific Summary KPI Banner */}
      <div className="lotus-card rounded-2xl p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-[var(--ink-50)] flex items-center gap-1.5 flex-wrap">
              <span>
                {scopeTitle}
                {colorSuffix}
              </span>
              {activeScopeElo && (
                <span className="px-1.5 py-0.5 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-[10px] font-black num-t">
                  {activeScopeElo} Elo
                </span>
              )}
            </div>
            <div className="text-xl font-black num-t flex items-baseline gap-2 flex-wrap mt-0.5">
              <span>{report.scorePct}%</span>
              <span className="text-xs font-bold text-[var(--ink-50)]">
                de puntos · {report.totalGames} {report.totalGames === 1 ? 'partida' : 'partidas'} ·{' '}
                {report.distinctOpeningsCount} aperturas
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-[var(--inset)] p-1 rounded-xl shrink-0">
            {(
              [
                { id: 'all', label: 'Todo' },
                { id: 'w', label: '♔' },
                { id: 'b', label: '♚' },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setColorFilter(c.id);
                  setExpandedFamilyKey(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition ${
                  colorFilter === c.id
                    ? 'bg-[var(--surface)] text-[var(--ink)] shadow-2xs'
                    : 'text-[var(--ink-50)]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <ScoreBar wins={report.wins} draws={report.draws} losses={report.losses} />

        <div className="flex items-center justify-between text-[11px] font-bold num-t gap-2">
          <span className="text-[#2F8D1B]">
            {report.wins}V ({report.winPct}%)
          </span>
          <span className="text-[var(--ink-50)]">
            {report.draws}T ({report.drawPct}%)
          </span>
          <span className="text-[#E53935]">
            {report.losses}D ({report.lossPct}%)
          </span>
        </div>

        {report.avgAccuracy !== null && (
          <div className="text-[11px] font-semibold text-[var(--ink-70)] pt-1 border-t border-[var(--border)] flex items-center justify-between">
            <span>Precisión media Stockfish 19 ({report.analyzedGamesCount} analizadas)</span>
            <strong className="text-[#2563EB] num-t">{report.avgAccuracy}%</strong>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-xs font-bold flex items-center justify-between gap-2 flex-wrap ${
            toast.kind === 'ok'
              ? 'bg-[#38BA3C]/15 text-[#2F8D1B] border border-[#38BA3C]/30'
              : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30'
          }`}
        >
          <span>{toast.text}</span>
          {toast.mailtoUrl && (
            <a
              href={toast.mailtoUrl}
              className="px-3 py-1.5 rounded-xl bg-[#FF6600] text-white text-[11px] font-black shrink-0"
            >
              Abrir correo
            </a>
          )}
        </div>
      )}

      {/* Diagnostic Sub-Tabs: Propuesta | Aperturas | Rivales | Líneas */}
      <div className="grid grid-cols-4 border-b border-[var(--border)]">
        {(
          [
            { id: 'propuesta', label: 'Propuesta' },
            { id: 'aperturas', label: 'Aperturas' },
            { id: 'rivales', label: 'Rivales' },
            { id: 'lineas', label: 'Líneas' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setInsightTab(tab.id)}
            className={`py-2 text-xs font-black border-b-2 transition ${
              insightTab === tab.id
                ? 'border-[#FF6600] text-[#FF6600]'
                : 'border-transparent text-[var(--ink-50)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {report.totalGames === 0 ? (
        <div className="lotus-card rounded-2xl p-5 text-center space-y-3">
          <div className="text-xs text-[var(--ink-50)]">
            No tienes partidas guardadas en{' '}
            <strong>
              {scope === 'lichess'
                ? 'Lichess'
                : scope === 'chesscom'
                  ? 'Chess.com'
                  : 'este filtro'}
            </strong>{' '}
            todavía.
          </div>
          {scope !== 'combined' && (
            <button
              type="button"
              onClick={onGoToLinkAccounts}
              className="px-4 py-2 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center gap-1.5"
            >
              <Link2 className="w-3.5 h-3.5" />
              Vincular o sincronizar {scope === 'lichess' ? 'Lichess' : 'Chess.com'}
            </button>
          )}
        </div>
      ) : insightTab === 'propuesta' ? (
        <div className="space-y-2.5">
          {report.recommendations.map(renderRecommendationCard)}
        </div>
      ) : insightTab === 'aperturas' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'priority', label: 'Prioritarias', icon: AlertTriangle },
                { id: 'worst', label: 'Peores', icon: TrendingDown },
                { id: 'best', label: 'Mejores', icon: Trophy },
                { id: 'most', label: 'Frecuentes', icon: Flame },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setOpeningSort(opt.id)}
                  className={`py-2 px-1.5 rounded-xl text-[11px] font-black flex items-center justify-center gap-1 border transition ${
                    openingSort === opt.id
                      ? 'bg-[var(--orange-soft)] border-[#FF6600] text-[#FF6600]'
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
                  }`}
                >
                  <Icon className="w-3 h-3 shrink-0" />
                  <span className="truncate">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {openingSort === 'priority' && (
            <div className="px-1 text-[11px] text-[var(--ink-50)]">
              Ordenadas de menos conocidas o más perdidas → más conocidas y más ganadas.
            </div>
          )}

          <div className="space-y-2">{openingList.map(renderFamilyCard)}</div>
        </div>
      ) : insightTab === 'rivales' ? (
        <div className="space-y-2.5">
          {report.opponentChallenges.length > 0 ? (
            report.opponentChallenges.map(renderFamilyCard)
          ) : (
            <div className="lotus-card rounded-2xl p-5 text-center space-y-1.5">
              <ShieldAlert className="w-6 h-6 mx-auto text-[var(--ink-50)]" />
              <div className="text-xs text-[var(--ink-50)]">
                Aún no hay suficientes partidas clasificadas de sistemas rivales en este filtro.
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <section className="space-y-2">
            <div className="px-1 space-y-0.5">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#E53935]">
                Líneas con peor balance (más derrotas)
              </h3>
              <p className="text-[11px] text-[var(--ink-50)]">
                Puntos de torneo por resultado: victoria = 1 · tablas = 0,5 · derrota = 0.
              </p>
            </div>
            {report.worstLines.map(renderLineRow)}
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-[#2F8D1B] px-1">
              Tus líneas más fuertes
            </h3>
            {report.bestLines.map(renderLineRow)}
          </section>
        </div>
      )}

      {saveTarget && onSaveCustomLine && (
        <SaveCustomLineModal
          moves={saveTarget.moves}
          defaultColor={saveTarget.color}
          defaultRepertoireId={saveTarget.repertoireId}
          origin="imported_game"
          settings={settings}
          onSaved={onSaveCustomLine}
          onClose={() => setSaveTarget(null)}
        />
      )}
    </div>
  );
}
