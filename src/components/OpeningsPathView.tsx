import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Crown,
  Dumbbell,
  Flame,
  Play,
  Star,
} from 'lucide-react';
import { CARO_KANN_REPERTOIRE } from '../data/openings/caroKann';
import { computeLineMastery, computeLotusRank } from '../engine/srsEngine';
import type { AppSettings, ChunkProgress, OpeningLine, TheoryChunk } from '../types/chess';

interface OpeningsPathViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onOpenTrainer: (
    line: OpeningLine,
    chunk: TheoryChunk,
    mode: 'briefing' | 'study' | 'drill',
  ) => void;
}

const NODE_OFFSETS = ['translate-x-4', 'translate-x-9', 'translate-x-2', '-translate-x-3'];

export function OpeningsPathView({
  settings,
  progressMap,
  onOpenTrainer,
}: OpeningsPathViewProps) {
  const [selectedLineId, setSelectedLineId] = useState<string>(CARO_KANN_REPERTOIRE.lines[0].id);

  const selectedLine = useMemo(
    () =>
      CARO_KANN_REPERTOIRE.lines.find((l) => l.id === selectedLineId) ??
      CARO_KANN_REPERTOIRE.lines[0],
    [selectedLineId],
  );

  const masteredChunksCount = useMemo(() => {
    let count = 0;
    for (const prog of progressMap.values()) {
      if (prog.mastery >= 60) count += 1;
    }
    return count;
  }, [progressMap]);

  const totalChunksCount = useMemo(
    () => CARO_KANN_REPERTOIRE.lines.reduce((acc, l) => acc + l.chunks.length, 0),
    [],
  );

  const rankInfo = useMemo(() => computeLotusRank(masteredChunksCount), [masteredChunksCount]);

  // Determine the next active chunk in the selected line for the Lotus floating "EMPEZAR" badge
  const activeChunkIdx = useMemo(() => {
    const firstUnmastered = selectedLine.chunks.findIndex(
      (c) => (progressMap.get(c.id)?.mastery ?? 0) < 60,
    );
    return firstUnmastered === -1 ? selectedLine.chunks.length - 1 : firstUnmastered;
  }, [selectedLine, progressMap]);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-10 space-y-4">
      {/* Lotus Rank Card (Current Rank -> Next Rank) */}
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
            <div className="text-[11px] font-medium text-[var(--ink-50)]">Siguiente Rango</div>
            <div className="text-base font-black text-[var(--ink-50)]">{rankInfo.next.name}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className="w-8 h-8 rounded-full text-white flex items-center justify-center shadow-sm shrink-0"
            style={{ backgroundColor: rankInfo.current.badgeColor }}
          >
            <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
          </span>
          <div className="relative flex-1 h-2 rounded-full bg-[var(--inset)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C6283B] via-[#FF6600] to-[#FF9B30] transition-all duration-500"
              style={{ width: `${Math.max(8, rankInfo.pct)}%` }}
            />
          </div>
          <span className="text-[11px] font-black text-[var(--ink-50)] num-t shrink-0">
            {masteredChunksCount}/{totalChunksCount}
          </span>
        </div>
      </div>

      {/* Repertoire Crimson Banner */}
      <div className="rounded-2xl bg-[#C6283B] text-white px-4 py-4 shadow-md space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-wider uppercase text-white/80">
            {CARO_KANN_REPERTOIRE.sectionLabel}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-black">
            ♚ Negras · {CARO_KANN_REPERTOIRE.ecoRange}
          </span>
        </div>
        <h2 className="text-lg font-black">{CARO_KANN_REPERTOIRE.name} (1.e4 c6)</h2>
        <p className="text-xs text-white/90 leading-relaxed">{CARO_KANN_REPERTOIRE.tagline}</p>
      </div>

      {/* 7 Named Caro-Kann Lines Selector Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
            Elige una de las 7 líneas teóricas
          </h3>
          <span className="text-[11px] font-semibold text-[var(--ink-50)]">
            Verificadas con Stockfish 19
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {CARO_KANN_REPERTOIRE.lines.map((line, index) => {
            const mastery = computeLineMastery(line, progressMap);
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
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[var(--inset)] text-[var(--ink-70)] num-t">
                        {index + 1} · {line.eco}
                      </span>
                      <span className="text-[10px] font-bold text-[#FF6600]">{line.difficulty}</span>
                    </div>
                    <div className="text-sm font-black mt-1 leading-tight">{line.shortName}</div>
                    <div className="text-[11px] text-[var(--ink-50)] mt-0.5 line-clamp-1">
                      {Math.ceil(line.plies.length / 2)} jugadas · {line.character}
                    </div>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-black num-t shrink-0 border-2 ${
                      mastery >= 70
                        ? 'border-[#42C946] text-[#2F8D1B] bg-[#42C946]/10'
                        : selected
                          ? 'border-[#FF6600] text-[#FF6600] bg-[var(--orange-soft)]'
                          : 'border-[var(--border-strong)] text-[var(--ink-50)]'
                    }`}
                  >
                    {mastery}%
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Line Detail Card + Quick Briefing / Study Actions */}
      <div className="lotus-card rounded-3xl p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#C6283B] text-white text-[10px] font-black">
                {selectedLine.eco}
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
              className="px-3 py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-bold text-[var(--ink)] inline-flex items-center gap-1.5 transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C6283B]" />
              Planes
            </button>
            <button
              type="button"
              onClick={() => onOpenTrainer(selectedLine, selectedLine.chunks[0], 'study')}
              className="px-3 py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-bold text-[var(--ink)] inline-flex items-center gap-1.5 transition"
            >
              <Play className="w-3.5 h-3.5 text-[#FF6600]" />
              Narración 1–{Math.ceil(selectedLine.plies.length / 2)}
            </button>
          </div>
        </div>

        {/* Lotus Vertical Curved Node Path for the 4 incremental blocks of this line */}
        <div className="relative py-4 flex flex-col items-center gap-6">
          {/* Decorative Lotus flower accent matching Lotus Chess */}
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
            const mastered = (prog?.mastery ?? 0) >= 60;
            const isActive = idx === activeChunkIdx;
            const offsetClass = NODE_OFFSETS[idx % NODE_OFFSETS.length];

            return (
              <div key={chunk.id} className={`relative flex items-center gap-3 ${offsetClass}`}>
                {isActive && (
                  <div className="relative bg-[var(--surface)] border border-[var(--border-strong)] shadow-md rounded-xl px-3 py-1.5 text-[11px] font-black tracking-wide text-[#FF6600] uppercase">
                    EMPEZAR
                    <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[var(--surface)] border-r border-t border-[var(--border-strong)]" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onOpenTrainer(selectedLine, chunk, 'drill')}
                  className="group flex flex-col items-center focus:outline-none"
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition transform group-hover:scale-105 group-active:scale-95 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#FF4E00] to-[#FF8E1F] text-white ring-4 ring-[#FF8500]/25'
                        : mastered
                          ? 'bg-[#42C946] text-white'
                          : chunk.isFullLine
                            ? 'bg-[#C6283B]/12 text-[#C6283B] border-2 border-[#C6283B]/40'
                            : 'bg-[var(--inset)] text-[var(--ink-50)] border-2 border-[var(--border-strong)]'
                    }`}
                  >
                    {mastered ? (
                      <Check className="w-7 h-7" strokeWidth={3} />
                    ) : chunk.isFullLine ? (
                      <Crown className="w-7 h-7" />
                    ) : idx === 0 ? (
                      <Star className="w-7 h-7 fill-current" />
                    ) : (
                      <Dumbbell className="w-6 h-6 -rotate-45" />
                    )}
                  </div>

                  <span className="mt-1.5 text-xs font-black text-center max-w-[190px] leading-tight">
                    {chunk.title}
                  </span>
                  <span className="text-[10px] text-[var(--ink-50)] text-center max-w-[200px]">
                    {chunk.subtitle}
                  </span>
                  {prog && (
                    <span className="text-[10px] font-bold text-[#2F8D1B] mt-0.5 num-t">
                      Dominio {prog.mastery}% · SRS {prog.intervalDays}d
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
