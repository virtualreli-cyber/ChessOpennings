import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Flame,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { CARO_KANN_LINES, findChunkById } from '../data/openings/caroKann';
import { buildDailyWorkoutQueue, computeLotusRank } from '../engine/srsEngine';
import { formatMoveNumber, toSpanishSan } from '../engine/chessNotation';
import type { AppSettings, ChunkProgress, MistakeRecord, OpeningLine, TheoryChunk } from '../types/chess';

interface DailyWorkoutViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  mistakes: MistakeRecord[];
  onStartDrill: (line: OpeningLine, chunk: TheoryChunk, mode?: 'briefing' | 'study' | 'drill') => void;
  onGoToOpenings: () => void;
  onGoToEndgames: () => void;
}

export function DailyWorkoutView({
  settings,
  progressMap,
  mistakes,
  onStartDrill,
  onGoToOpenings,
  onGoToEndgames,
}: DailyWorkoutViewProps) {
  const queue = useMemo(
    () => buildDailyWorkoutQueue(CARO_KANN_LINES, progressMap),
    [progressMap],
  );

  const stats = useMemo(() => {
    const totalChunks = CARO_KANN_LINES.reduce((s, l) => s + l.chunks.length, 0);
    let mastered = 0;
    let avgMastery = 0;
    for (const p of progressMap.values()) {
      if (p.mastery >= 60) mastered += 1;
      avgMastery += p.mastery;
    }
    return {
      totalChunks,
      mastered,
      overallPct: Math.round(avgMastery / Math.max(1, totalChunks)),
      totalPlies: CARO_KANN_LINES.reduce((s, l) => s + l.plies.length, 0),
    };
  }, [progressMap]);

  const rank = useMemo(() => computeLotusRank(stats.mastered), [stats.mastered]);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-10 space-y-4">
      {/* Lotus Daily Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#FF4E00] to-[#FF8A1F] text-white p-5 shadow-lg space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-black">
              <Sparkles className="w-3.5 h-3.5" />
              Entreno Diario · Método Lotus SRS
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Domina la Defensa Caro-Kann
            </h1>
            <p className="text-xs sm:text-sm text-white/90">
              7 líneas teóricas completas ({stats.totalPlies} semijugadas narradas y verificadas con Stockfish 19 NNUE).
            </p>
          </div>

          <div className="bg-white/18 backdrop-blur-xs rounded-2xl px-3 py-2 text-center shrink-0">
            <div className="flex items-center justify-center gap-1 text-lg font-black num-t">
              <Flame className="w-5 h-5 fill-amber-200 text-amber-200" />
              {settings.dailyStreak}
            </div>
            <div className="text-[10px] font-bold text-white/85 uppercase">Racha</div>
          </div>
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-black/15 px-3 py-2">
            <div className="text-[10px] font-bold uppercase text-white/75">Rango</div>
            <div className="text-xs sm:text-sm font-black truncate">{rank.current.name}</div>
          </div>
          <div className="rounded-2xl bg-black/15 px-3 py-2">
            <div className="text-[10px] font-bold uppercase text-white/75">Bloques</div>
            <div className="text-xs sm:text-sm font-black num-t">
              {stats.mastered}/{stats.totalChunks}
            </div>
          </div>
          <div className="rounded-2xl bg-black/15 px-3 py-2">
            <div className="text-[10px] font-bold uppercase text-white/75">Dominio</div>
            <div className="text-xs sm:text-sm font-black num-t">{stats.overallPct}%</div>
          </div>
        </div>

        {queue[0] && (
          <button
            type="button"
            onClick={() => onStartDrill(queue[0].line, queue[0].chunk, 'drill')}
            className="w-full py-3.5 px-4 rounded-2xl bg-white text-[#FF4E00] font-black text-sm shadow-md flex items-center justify-between transition active:scale-98"
          >
            <span className="truncate">
              Empezar: {queue[0].line.shortName} ·{' '}
              {queue[0].chunk.isFullLine ? 'Línea completa' : `Bloque ${queue[0].chunk.index + 1}`}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0 ml-2" />
          </button>
        )}
      </div>

      {/* Unresolved Mistakes (Lotus Weak Spot Loop) */}
      {mistakes.length > 0 && (
        <div className="lotus-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-[#E53935]/12 text-[#E53935] flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-black">Puntos débiles detectados ({mistakes.length})</h2>
                <p className="text-[11px] text-[var(--ink-50)]">
                  Repite estas posiciones exactas hasta fijarlas en memoria muscular
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {mistakes.slice(0, 4).map((m) => {
              const target = findChunkById(m.chunkId);
              if (!target) return null;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onStartDrill(target.line, target.chunk, 'drill')}
                  className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] transition"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-black truncate">{m.lineName}</div>
                    <div className="text-[11px] text-[var(--ink-50)]">
                      Jugada {formatMoveNumber(m.plyIndex)} · Fallos: <strong className="text-[#E53935]">{m.failCount}</strong> · Teoría:{' '}
                      <strong className="text-[#2F8D1B]">{toSpanishSan(m.expectedSan)}</strong>
                    </div>
                  </div>
                  <span className="text-xs font-black text-[#FF6600] shrink-0">Repasar →</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Daily Workout SRS Queue */}
      <div className="lotus-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-[#FF6600]" />
            <h2 className="text-sm font-black">Tu cola de entrenamiento diario</h2>
          </div>
          <button
            type="button"
            onClick={onGoToOpenings}
            className="text-xs font-bold text-[#FF6600] hover:underline"
          >
            Ver 7 líneas
          </button>
        </div>

        <div className="space-y-2">
          {queue.map((item) => {
            const prog = progressMap.get(item.chunk.id);
            return (
              <div
                key={item.chunk.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--inset)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        item.reason === 'due'
                          ? 'bg-[#C6283B] text-white'
                          : item.reason === 'reinforce'
                            ? 'bg-[#FF6600] text-white'
                            : 'bg-[#2563EB]/15 text-[#2563EB]'
                      }`}
                    >
                      {item.reason === 'due'
                        ? 'Repaso SRS hoy'
                        : item.reason === 'reinforce'
                          ? 'Reforzar'
                          : 'Nuevo bloque'}
                    </span>
                    <span className="text-[10px] font-bold text-[var(--ink-50)]">{item.line.eco}</span>
                  </div>
                  <div className="text-sm font-black mt-1 truncate">{item.line.shortName}</div>
                  <div className="text-[11px] text-[var(--ink-50)] truncate">
                    {item.chunk.title} · {item.chunk.subtitle}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {prog && (
                    <span className="text-[11px] font-black text-[#2F8D1B] num-t mr-1">
                      {prog.mastery}%
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onStartDrill(item.line, item.chunk, 'drill')}
                    className="px-3 py-2 rounded-xl lotus-btn-orange text-xs font-black"
                  >
                    Entrenar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shortcuts to Openings & Endgames */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onGoToOpenings}
          className="lotus-card rounded-2xl p-4 text-left space-y-1.5 hover:border-[#FF6600] transition"
        >
          <BookOpen className="w-5 h-5 text-[#C6283B]" />
          <div className="text-sm font-black">Mapa Caro-Kann</div>
          <div className="text-[11px] text-[var(--ink-50)]">
            7 variantes con briefing de planes y narración completa
          </div>
        </button>

        <button
          type="button"
          onClick={onGoToEndgames}
          className="lotus-card rounded-2xl p-4 text-left space-y-1.5 hover:border-[#FF6600] transition"
        >
          <Trophy className="w-5 h-5 text-[#2F8D1B]" />
          <div className="text-sm font-black">Entrenador de Finales</div>
          <div className="text-[11px] text-[var(--ink-50)]">
            3 finales técnicos contra Stockfish 19 calibrado
          </div>
        </button>
      </div>

      {/* Rigor guarantee footer */}
      <div className="flex items-center justify-center gap-2 text-[11px] text-[var(--ink-50)] pt-1">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F8D1B]" />
        <span>Reglas 100% deterministas (chess.js) · Motor local Stockfish 19 NNUE</span>
      </div>
    </div>
  );
}
