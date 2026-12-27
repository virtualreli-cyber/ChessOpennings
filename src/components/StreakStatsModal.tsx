import { useMemo } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Flame,
  Puzzle,
  Shield,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { ALL_REPERTOIRES } from '../data/openings/repertoires';
import {
  computeGlobalPositionStats,
  computeLotusRankByPositions,
  computeRepertoirePositionStats,
  formatDayKey,
} from '../engine/srsEngine';
import type { AppSettings, ChunkProgress, MistakeRecord } from '../types/chess';

interface StreakStatsModalProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  mistakes: MistakeRecord[];
  onOpenRepertoire: (repertoireId: string) => void;
  onClose: () => void;
}

const WEEKDAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

/**
 * Lotus Chess-inspired User Statistics & Streak Modal opened when tapping the top Flame icon.
 * Displays current/best streak, 7-day & 28-day activity calendar, global unique positions,
 * puzzle Elo, and per-opening rank & learned positions.
 */
export function StreakStatsModal({
  settings,
  progressMap,
  mistakes,
  onOpenRepertoire,
  onClose,
}: StreakStatsModalProps) {
  const nowMs = Date.now();
  const todayKey = formatDayKey(nowMs);

  const practiceSet = useMemo(() => {
    const s = new Set<string>(settings.practiceDays ?? []);
    if (settings.lastPracticeDay) s.add(settings.lastPracticeDay);
    return s;
  }, [settings.practiceDays, settings.lastPracticeDay]);

  // Build current Monday..Sunday 7-day strip (exact Lotus weekly streak row)
  const weekDays = useMemo(() => {
    const now = new Date(nowMs);
    const dayOfWeek = (now.getDay() + 6) % 7; // Mon=0 .. Sun=6
    const monday = new Date(now);
    monday.setDate(now.getDate() - dayOfWeek);
    return WEEKDAY_LABELS.map((label, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const key = formatDayKey(d.getTime());
      return {
        label,
        key,
        dayNum: d.getDate(),
        practiced: practiceSet.has(key),
        isToday: key === todayKey,
        isFuture: d.getTime() > nowMs && key !== todayKey,
      };
    });
  }, [nowMs, practiceSet, todayKey]);

  const globalStats = useMemo(
    () => computeGlobalPositionStats(ALL_REPERTOIRES, progressMap, nowMs),
    [progressMap, nowMs],
  );

  const perOpening = useMemo(() => {
    return ALL_REPERTOIRES.map((rep) => {
      const stats = computeRepertoirePositionStats(rep, progressMap, nowMs);
      const rank = computeLotusRankByPositions(stats.learnedPositions, stats.totalPositions);
      return { rep, stats, rank };
    });
  }, [progressMap, nowMs]);

  const bestStreak = Math.max(settings.bestStreak ?? 0, settings.dailyStreak);
  const activeDaysTotal = practiceSet.size;
  const practicedToday = practiceSet.has(todayKey);

  return (
    <div
      className="fixed inset-0 z-50 h-dvh w-screen bg-[var(--page)] flex flex-col overflow-hidden overscroll-none"
      role="dialog"
      aria-modal="true"
      aria-label="Estadísticas y racha"
    >
      {/* Static Header */}
      <header className="shrink-0 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[540px] mx-auto px-4 h-13 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[var(--orange-soft)] text-[#FF6600] flex items-center justify-center">
              <Flame className="w-4 h-4 fill-current" />
            </span>
            <div>
              <h2 className="text-base font-black leading-tight">Estadísticas y Racha</h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[var(--inset)] flex items-center justify-center text-[var(--ink-70)]"
            aria-label="Cerrar estadísticas"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Scrollable Inner Stats Body */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y">
        <div className="max-w-[540px] mx-auto px-3 py-4 pb-10 space-y-4">
          {/* Hero Flame Streak Card */}
          <div className="rounded-3xl bg-gradient-to-br from-[#FF5500] to-[#FF8E1F] text-white p-5 shadow-md space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-15 h-15 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shadow-inner">
                  <Flame className="w-9 h-9 fill-white text-white" />
                </div>
                <div>
                  <div className="text-3xl font-black leading-none num-t">
                    {settings.dailyStreak}{' '}
                    <span className="text-base font-bold opacity-90">
                      {settings.dailyStreak === 1 ? 'día' : 'días'}
                    </span>
                  </div>
                  <div className="text-xs text-white/90 font-semibold mt-1">
                    {practicedToday
                      ? '¡Racha asegurada hoy!'
                      : 'Completa una sesión hoy para mantener tu racha'}
                  </div>
                </div>
              </div>

              <div className="text-right shrink-0 bg-white/15 rounded-2xl px-3 py-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                  Mejor
                </div>
                <div className="text-lg font-black num-t leading-tight">{bestStreak}</div>
              </div>
            </div>

            {/* Weekly Activity Strip (Mon -> Sun) */}
            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {weekDays.map((d) => (
                <div key={d.key} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-white/80">{d.label}</span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black transition ${
                      d.practiced
                        ? 'bg-white text-[#FF5500] shadow-sm'
                        : d.isToday
                          ? 'bg-white/25 border-2 border-white text-white'
                          : d.isFuture
                            ? 'bg-white/10 text-white/45'
                            : 'bg-black/15 text-white/60'
                    }`}
                  >
                    {d.practiced ? (
                      <Flame className="w-4 h-4 fill-current" />
                    ) : (
                      <span className="num-t">{d.dayNum}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Key Metric Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="lotus-card rounded-2xl p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-50)]">
                <span>Posiciones conocidas</span>
                <Sparkles className="w-4 h-4 text-[#42C946]" />
              </div>
              <div className="text-xl font-black num-t">
                {globalStats.learnedPositions}
                <span className="text-xs font-bold text-[var(--ink-50)]">
                  {' '}
                  / {globalStats.totalPositions}
                </span>
              </div>
              <div className="text-[10px] font-semibold text-[#2F8D1B] num-t">
                {globalStats.masteredPositions} consolidadas (8/10+)
              </div>
            </div>

            <div className="lotus-card rounded-2xl p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-50)]">
                <span>Puzzles Lichess</span>
                <Puzzle className="w-4 h-4 text-[#FF6600]" />
              </div>
              <div className="text-xl font-black num-t">
                {settings.puzzleRating} <span className="text-xs font-bold text-[var(--ink-50)]">Elo</span>
              </div>
              <div className="text-[10px] font-semibold text-[var(--ink-50)] num-t">
                {settings.puzzlesSolvedCount} resueltos
              </div>
            </div>

            <div className="lotus-card rounded-2xl p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-50)]">
                <span>Sesiones totales</span>
                <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
              </div>
              <div className="text-xl font-black num-t">{settings.totalDrillsCompleted}</div>
              <div className="text-[10px] font-semibold text-[var(--ink-50)] num-t">
                {activeDaysTotal} {activeDaysTotal === 1 ? 'día activo' : 'días activos'}
              </div>
            </div>

            <div className="lotus-card rounded-2xl p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-[var(--ink-50)]">
                <span>Por repasar</span>
                {globalStats.needsReviewPositions > 0 || mistakes.length > 0 ? (
                  <AlertTriangle className="w-4 h-4 text-[#FF6600]" />
                ) : (
                  <Trophy className="w-4 h-4 text-[#42C946]" />
                )}
              </div>
              <div className="text-xl font-black num-t">
                {globalStats.needsReviewPositions + mistakes.length}
              </div>
              <div className="text-[10px] font-semibold text-[var(--ink-50)] num-t">
                {mistakes.length} errores · {globalStats.needsReviewPositions} pos. caducadas
              </div>
            </div>
          </div>

          {/* Per-Opening Positions & Rank Breakdown */}
          <div className="lotus-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
                Progreso por apertura
              </h3>
              <Award className="w-4 h-4 text-[#FF6600]" />
            </div>

            <div className="space-y-2.5">
              {perOpening.map(({ rep, stats, rank }) => (
                <button
                  key={rep.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRepertoire(rep.id);
                  }}
                  className="w-full text-left rounded-xl bg-[var(--inset)]/70 hover:bg-[var(--inset)] px-3 py-2.5 transition space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-6 h-6 rounded-full text-white flex items-center justify-center shrink-0"
                        style={{ backgroundColor: rank.current.badgeColor }}
                      >
                        <Shield className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[13px] font-black leading-snug break-words">{rep.name}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 text-[11px] font-black num-t">
                      <span style={{ color: rank.current.badgeColor }}>{rank.current.name}</span>
                      <span className="text-[var(--ink-50)]">
                        {stats.learnedPositions}/{stats.totalPositions} pos.
                      </span>
                    </div>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-[var(--border)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(stats.learnedPositions > 0 ? 6 : 0, stats.pctLearned)}%`,
                        backgroundColor: rank.current.badgeColor,
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
