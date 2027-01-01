import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Flame,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { ALL_REPERTOIRES } from '../data/openings/repertoires';
import {
  buildAllRepertoiresWithCustomLines,
  findAnyChunkById,
} from '../engine/customLines';
import {
  buildDailyWorkoutQueue,
  computeGlobalPositionStats,
  computeLotusRankByPositions,
} from '../engine/srsEngine';
import { formatMoveNumber, toSpanishSan } from '../engine/chessNotation';
import type {
  AppSettings,
  ChunkProgress,
  MistakeRecord,
  OpeningLine,
  TheoryChunk,
  UserCustomLine,
} from '../types/chess';

interface DailyWorkoutViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  mistakes: MistakeRecord[];
  customLines?: UserCustomLine[];
  onStartDrill: (line: OpeningLine, chunk: TheoryChunk, mode?: 'briefing' | 'study' | 'drill') => void;
  onLaunchMasterySession: (kind: 'mastery' | 'rank_test') => void;
  onGoToOpenings: () => void;
  onGoToPawns: () => void;
  onGoToEndgames: () => void;
}

export function DailyWorkoutView({
  settings,
  progressMap,
  mistakes,
  customLines = [],
  onStartDrill,
  onLaunchMasterySession,
  onGoToOpenings,
  onGoToPawns,
  onGoToEndgames,
}: DailyWorkoutViewProps) {
  const nowMs = Date.now();

  const allRepertoires = useMemo(
    () => buildAllRepertoiresWithCustomLines(customLines),
    [customLines],
  );
  const allLines = useMemo(
    () => allRepertoires.flatMap((r) => r.lines),
    [allRepertoires],
  );

  const queue = useMemo(
    () => buildDailyWorkoutQueue(allLines, progressMap, nowMs),
    [allLines, progressMap, nowMs],
  );

  const globalPos = useMemo(
    () => computeGlobalPositionStats(allRepertoires, progressMap, nowMs),
    [allRepertoires, progressMap, nowMs],
  );

  const rank = useMemo(
    () => computeLotusRankByPositions(globalPos.learnedPositions, globalPos.totalPositions),
    [globalPos.learnedPositions, globalPos.totalPositions],
  );

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-24 space-y-4">
      {/* Lotus Daily Hero Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#FF4E00] to-[#FF8A1F] text-white p-5 shadow-lg space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-black">
              <Sparkles className="w-3.5 h-3.5" />
              Entreno Diario
            </div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Tu Repertorio de Aperturas
            </h1>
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
            <div className="text-[10px] font-bold uppercase text-white/75">Posiciones</div>
            <div className="text-xs sm:text-sm font-black num-t">
              {globalPos.learnedPositions}/{globalPos.totalPositions}
            </div>
          </div>
          <div className="rounded-2xl bg-black/15 px-3 py-2">
            <div className="text-[10px] font-bold uppercase text-white/75">Dominio</div>
            <div className="text-xs sm:text-sm font-black num-t">{globalPos.avgMasterySteps}/10</div>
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

      {/* Quick Lotus Mastery / Random Rank Test Card */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onLaunchMasterySession('mastery')}
          className="lotus-card rounded-2xl p-3.5 text-left space-y-1 hover:border-[#FF6600] transition"
        >
          <div className="flex items-center justify-between">
            <Sparkles className="w-5 h-5 text-[#FF6600]" />
            {globalPos.needsReviewPositions > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#FF6600] text-white text-[10px] font-black">
                {globalPos.needsReviewPositions} repasar
              </span>
            )}
          </div>
          <div className="text-sm font-black">Mejora tu dominio</div>
          <div className="text-[11px] text-[var(--ink-50)]">
            Flashcards adaptadas a tus posiciones
          </div>
        </button>

        <button
          type="button"
          onClick={() => onLaunchMasterySession('rank_test')}
          className="lotus-card rounded-2xl p-3.5 text-left space-y-1 hover:border-[#42C946] transition"
        >
          <Shield className="w-5 h-5 text-[#2F8D1B]" />
          <div className="text-sm font-black">Test de Rango</div>
          <div className="text-[11px] text-[var(--ink-50)]">
            Posiciones mezcladas con 4 contadores Lotus
          </div>
        </button>
      </div>

      {/* Unresolved Mistakes */}
      {mistakes.length > 0 && (
        <div className="lotus-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-[#E53935]/12 text-[#E53935] flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm font-black">Errores anteriores ({mistakes.length})</h2>
              <p className="text-[11px] text-[var(--ink-50)]">
                Posiciones falladas listas para repetir hasta fijarlas
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {mistakes.slice(0, 4).map((m) => {
              const target = findAnyChunkById(m.chunkId, customLines);
              if (!target) return null;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onStartDrill(target.line, target.chunk, 'drill')}
                  className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] transition"
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-black leading-snug break-words">{m.lineName}</div>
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
            Ver {ALL_REPERTOIRES.length} aperturas
          </button>
        </div>

        <div className="space-y-2">
          {queue.map((item) => (
            <div
              key={item.chunk.id}
              className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--inset)]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                      item.reason === 'decayed'
                        ? 'bg-[#E53935] text-white'
                        : item.reason === 'due'
                          ? 'bg-[#FF6600] text-white'
                          : item.reason === 'reinforce'
                            ? 'bg-[#2F8D1B] text-white'
                            : 'bg-[#2563EB]/15 text-[#2563EB]'
                    }`}
                  >
                    {item.reason === 'decayed'
                      ? 'Dominio bajando'
                      : item.reason === 'due'
                        ? 'Repaso hoy'
                        : item.reason === 'reinforce'
                          ? 'Subir dominio'
                          : `Nivel ${item.line.difficultyOrder}`}
                  </span>
                  <span className="text-[10px] font-bold text-[var(--ink-50)] num-t">
                    {item.effectiveSteps}/10 · {item.line.eco}
                  </span>
                  {item.line.isCustomUserLine && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#7C3AED]/15 text-[#7C3AED] text-[9.5px] font-black">
                      Tuya
                    </span>
                  )}
                </div>
                <div className="text-sm font-black mt-1 leading-snug break-words">{item.line.shortName}</div>
                <div className="text-xs text-[var(--ink-70)] leading-snug">
                  Línea completa · {Math.ceil((item.line.rawMoves ?? item.line.plies).length / 2)} jugadas
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartDrill(item.line, item.chunk, 'drill')}
                className="px-3 py-2 rounded-xl lotus-btn-orange text-xs font-black shrink-0"
              >
                Entrenar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Shortcuts */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onGoToOpenings}
          className="lotus-card rounded-2xl p-3 text-left space-y-1 hover:border-[#FF6600] transition"
        >
          <BookOpen className="w-5 h-5 text-[#C6283B]" />
          <div className="text-xs sm:text-sm font-black">Aperturas</div>
          <div className="text-[10.5px] text-[var(--ink-50)]">
            {ALL_REPERTOIRES.length} · {allLines.length} líneas
          </div>
        </button>

        <button
          type="button"
          onClick={onGoToPawns}
          className="lotus-card rounded-2xl p-3 text-left space-y-1 hover:border-[#D97706] transition"
        >
          <Shield className="w-5 h-5 text-[#D97706]" />
          <div className="text-xs sm:text-sm font-black">Peones</div>
          <div className="text-[10.5px] text-[var(--ink-50)]">
            6 cap. · 48 lecciones
          </div>
        </button>

        <button
          type="button"
          onClick={onGoToEndgames}
          className="lotus-card rounded-2xl p-3 text-left space-y-1 hover:border-[#2F8D1B] transition"
        >
          <Trophy className="w-5 h-5 text-[#2F8D1B]" />
          <div className="text-xs sm:text-sm font-black">Finales</div>
          <div className="text-[10.5px] text-[var(--ink-50)]">
            Curso + SF19
          </div>
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 text-[11px] text-[var(--ink-50)] pt-1">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F8D1B]" />
        <span>Reglas deterministas (chess.js) · Motor Stockfish 19 NNUE</span>
      </div>
    </div>
  );
}
