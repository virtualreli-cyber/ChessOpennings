import { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Shield,
  Trophy,
} from 'lucide-react';
import {
  FUNDAMENTALS_CHAPTERS,
} from '../data/fundamentals';
import { FundamentalLessonModal } from './FundamentalLessonModal';
import type { AppSettings, ChunkProgress } from '../types/chess';
import type {
  FundamentalChapter,
  FundamentalLesson,
  FundamentalSection,
} from '../types/fundamentals';

interface FundamentalsViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  chapters?: FundamentalChapter[];
  progressPrefix?: string;
  onCompleteLesson: (lesson: FundamentalLesson, section: FundamentalSection) => Promise<void>;
}

const NODE_OFFSETS = ['translate-x-4', 'translate-x-10', 'translate-x-2', '-translate-x-3'];

/**
 * Pixel-faithful Lotus Chess "Fundamentos" Progression Course:
 * - Top Chapter Card: Capítulo X <-> Capítulo Y with colored shields, arrows & progress bar.
 * - Vibrant Section Banner Cards (SECCIÓN 1..20).
 * - Winding vertical node path: BookOpen (Theory) -> Dumbbell (Guided Practice) -> Trophy (Challenge)
 *   with pulsing active halo + "INICIAR" pill + decorative Lotus flower SVG.
 * - All chapters & lessons freely accessible so beginners follow the path while advanced players
 *   can jump straight to Pawn Structures, King Safety, or Converting Advantages!
 */
export function FundamentalsView({
  settings,
  progressMap,
  chapters = FUNDAMENTALS_CHAPTERS,
  progressPrefix = 'fund',
  onCompleteLesson,
}: FundamentalsViewProps) {
  const getChunkKey = (lessonId: string) => `${progressPrefix}:${lessonId}`;
  const isLessonDone = (lessonId: string) => Boolean(progressMap.get(getChunkKey(lessonId)));

  const allLessons = useMemo(
    () => chapters.flatMap((ch) => ch.sections.flatMap((sec) => sec.lessons)),
    [chapters],
  );

  // Pick initial chapter containing the first uncompleted lesson
  const defaultChapterIdx = useMemo(() => {
    const idx = chapters.findIndex((ch) =>
      ch.sections.some((sec) => sec.lessons.some((l) => !progressMap.get(`${progressPrefix}:${l.id}`))),
    );
    return idx === -1 ? 0 : idx;
  }, [chapters, progressMap, progressPrefix]);

  const orderedCourseQueue = useMemo(
    () =>
      chapters.flatMap((ch, chIndex) =>
        ch.sections.flatMap((sec) =>
          sec.lessons.map((lesson) => ({
            chapterIdx: chIndex,
            section: sec,
            lesson,
            accentColor: ch.accentColor,
          })),
        ),
      ),
    [chapters],
  );

  const [chapterIdx, setChapterIdx] = useState<number>(defaultChapterIdx);
  const [activeLesson, setActiveLesson] = useState<{
    section: FundamentalSection;
    lesson: FundamentalLesson;
    accentColor: string;
  } | null>(null);

  const nextQueuedLesson = useMemo(() => {
    if (!activeLesson) return null;
    const idx = orderedCourseQueue.findIndex((item) => item.lesson.id === activeLesson.lesson.id);
    if (idx === -1 || idx + 1 >= orderedCourseQueue.length) return null;
    return orderedCourseQueue[idx + 1];
  }, [activeLesson, orderedCourseQueue]);

  const chapter = chapters[chapterIdx] ?? chapters[0];
  const nextChapter = chapters[chapterIdx + 1] ?? null;

  // Compute progress for current chapter & global course
  const chapterLessons = useMemo(
    () => chapter.sections.flatMap((s) => s.lessons),
    [chapter],
  );
  const chapterDoneCount = chapterLessons.filter((l) => isLessonDone(l.id)).length;
  const chapterPct = Math.round((chapterDoneCount / Math.max(1, chapterLessons.length)) * 100);

  const totalDoneGlobal = allLessons.filter((l) => isLessonDone(l.id)).length;

  // First uncompleted lesson inside the currently viewed chapter gets the pulsing "INICIAR" callout
  const nextLessonIdInChapter = useMemo(() => {
    const firstPending = chapterLessons.find((l) => !isLessonDone(l.id));
    return firstPending?.id ?? chapterLessons[0]?.id ?? null;
  }, [chapterLessons, progressMap]);

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 pt-2.5 pb-28 space-y-4">
      {/* Exact Lotus Chapter Switcher Card: Capítulo X <-> Capítulo Y */}
      <div className="lotus-card rounded-2xl px-3.5 py-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-sm font-black leading-tight">
              Capítulo {chapter.number}
              <span className="ml-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--inset)] text-[var(--ink-70)]">
                {chapter.levelLabel}
              </span>
            </div>
            <div className="text-xs font-semibold text-[var(--ink-70)] leading-snug break-words mt-0.5">
              {chapter.title}
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-xs font-black text-[var(--ink-50)]">
              {nextChapter ? `Capítulo ${nextChapter.number}` : 'Fin del curso'}
            </div>
            <div className="text-[10px] font-bold text-[var(--ink-50)] num-t">
              {totalDoneGlobal}/{allLessons.length} lecciones
            </div>
          </div>
        </div>

        {/* Shield Bar with < > Chapter Arrows (Exact Lotus Style!) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={chapterIdx === 0}
            onClick={() => setChapterIdx((i) => Math.max(0, i - 1))}
            className="w-7 h-7 rounded-full hover:bg-[var(--inset)] flex items-center justify-center text-[var(--ink-70)] disabled:opacity-25 shrink-0"
            aria-label="Capítulo anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span
            className="w-8 h-8 rounded-xl text-white flex items-center justify-center shadow-xs shrink-0"
            style={{ backgroundColor: chapter.accentColor }}
          >
            <Shield className="w-4 h-4" />
          </span>

          <div className="relative flex-1 h-2 rounded-full bg-[var(--inset)] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(chapterDoneCount > 0 ? 10 : 4, chapterPct)}%`,
                backgroundColor: chapter.accentColor,
              }}
            />
          </div>

          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: nextChapter
                ? chapterPct === 100
                  ? nextChapter.accentColor
                  : 'var(--inset)'
                : chapter.accentColor,
              color:
                !nextChapter || chapterPct === 100 ? '#FFFFFF' : 'var(--ink-50)',
            }}
          >
            <Shield className="w-4 h-4" />
          </span>

          <button
            type="button"
            disabled={chapterIdx >= chapters.length - 1}
            onClick={() =>
              setChapterIdx((i) => Math.min(chapters.length - 1, i + 1))
            }
            className="w-7 h-7 rounded-full hover:bg-[var(--inset)] flex items-center justify-center text-[var(--ink-70)] disabled:opacity-25 shrink-0"
            aria-label="Capítulo siguiente"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Compact quick chapter pills so advanced users can jump directly */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
          {chapters.map((ch, idx) => {
            const chLessons = ch.sections.flatMap((s) => s.lessons);
            const allDone = chLessons.every((l) => isLessonDone(l.id));
            const active = idx === chapterIdx;
            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => setChapterIdx(idx)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-black shrink-0 border transition num-t ${
                  active
                    ? 'text-white border-transparent shadow-2xs'
                    : allDone
                      ? 'bg-[#42C946]/15 border-[#42C946]/35 text-[#2F8D1B]'
                      : 'bg-[var(--inset)]/70 border-transparent text-[var(--ink-50)]'
                }`}
                style={active ? { backgroundColor: ch.accentColor } : undefined}
              >
                Cap. {ch.number}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sections & Exact Lotus Winding Path */}
      {chapter.sections.map((section, secIndex) => {
        const secDoneCount = section.lessons.filter((l) => isLessonDone(l.id)).length;
        const isFirstSec = secIndex === 0;

        return (
          <div key={section.id} className="space-y-4">
            {/* Vibrant Section Banner Card (Exact Lotus style!) */}
            <div
              className={`rounded-2xl px-4 py-3.5 shadow-sm space-y-0.5 ${
                isFirstSec
                  ? `bg-gradient-to-r ${chapter.bannerGradient} text-white`
                  : 'lotus-card'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-black uppercase tracking-wider ${
                    isFirstSec ? 'text-white/85' : 'text-[var(--ink-50)]'
                  }`}
                >
                  Sección {section.number}
                </span>
                <span
                  className={`text-[10px] font-black num-t px-2 py-0.5 rounded-full ${
                    isFirstSec
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--inset)] text-[var(--ink-70)]'
                  }`}
                >
                  {secDoneCount}/{section.lessons.length}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black leading-tight">{section.title}</h3>
              <p
                className={`text-xs leading-snug ${
                  isFirstSec ? 'text-white/90' : 'text-[var(--ink-50)]'
                }`}
              >
                {section.summary}
              </p>
            </div>

            {/* Winding Vertical Node Path */}
            <div className="relative py-2 flex flex-col items-center gap-5">
              {/* Decorative Lotus Flower nested in curve (exact Lotus aesthetic!) */}
              <svg
                viewBox="0 0 100 80"
                className="pointer-events-none absolute left-4 sm:left-14 top-16 w-18 h-14 opacity-85"
                aria-hidden="true"
              >
                <path
                  d="M50 8 C58 24 58 42 50 54 C42 42 42 24 50 8 Z"
                  fill={isFirstSec ? chapter.accentColor : '#CBD5E1'}
                />
                <path
                  d="M50 54 C36 46 24 34 22 18 C36 24 44 36 50 54 Z"
                  fill={isFirstSec ? '#FF8500' : '#CBD5E1'}
                />
                <path
                  d="M50 54 C64 46 76 34 78 18 C64 24 56 36 50 54 Z"
                  fill={isFirstSec ? '#FF8500' : '#CBD5E1'}
                />
                <path
                  d="M50 58 C42 66 30 68 24 62 C32 56 42 56 50 58 Z"
                  fill={isFirstSec ? '#42C946' : '#94A3B8'}
                />
                <path
                  d="M50 58 C58 66 70 68 76 62 C68 56 58 56 50 58 Z"
                  fill={isFirstSec ? '#42C946' : '#94A3B8'}
                />
              </svg>

              {section.lessons.map((lesson, lIdx) => {
                const done = isLessonDone(lesson.id);
                const isNext = lesson.id === nextLessonIdInChapter;
                const offset = NODE_OFFSETS[lIdx % NODE_OFFSETS.length];

                const Icon =
                  lesson.kind === 'theory'
                    ? BookOpen
                    : lesson.kind === 'challenge'
                      ? Trophy
                      : Dumbbell;

                return (
                  <div key={lesson.id} className={`relative flex items-center gap-3 ${offset}`}>
                    {isNext && (
                      <div
                        className="relative bg-[var(--surface)] border border-[var(--border-strong)] shadow-md rounded-xl px-3 py-1.5 text-[11px] font-black tracking-wide uppercase"
                        style={{ color: chapter.accentColor }}
                      >
                        INICIAR
                        <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-[var(--surface)] border-r border-t border-[var(--border-strong)]" />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setActiveLesson({
                          section,
                          lesson,
                          accentColor: chapter.accentColor,
                        })
                      }
                      className="group flex flex-col items-center focus:outline-none"
                    >
                      <div
                        className="relative w-18 h-18 rounded-full flex items-center justify-center transition"
                        style={
                          isNext
                            ? {
                                boxShadow: `0 0 0 6px ${chapter.accentColor}28`,
                              }
                            : undefined
                        }
                      >
                        <div
                          className={`w-15 h-15 rounded-full flex items-center justify-center shadow-md transition transform group-hover:scale-105 group-active:scale-95 ${
                            done || isNext
                              ? 'text-white'
                              : 'bg-[var(--surface)] text-[var(--ink-50)] border-2 border-[var(--border-strong)]'
                          }`}
                          style={
                            done
                              ? { backgroundColor: '#38BA3C' }
                              : isNext
                                ? { backgroundColor: chapter.accentColor }
                                : undefined
                          }
                        >
                          {done ? (
                            <Check className="w-7 h-7" strokeWidth={3} />
                          ) : (
                            <Icon
                              className={`w-6 h-6 ${lesson.kind === 'practice' ? '-rotate-45' : ''}`}
                            />
                          )}
                        </div>
                      </div>

                      <span className="mt-1 text-xs font-black text-center max-w-[190px] leading-tight">
                        {lesson.title}
                      </span>
                      <span className="text-[10px] font-semibold text-[var(--ink-50)]">
                        {lesson.kind === 'theory'
                          ? `Teoría · ${lesson.theorySteps?.length ?? 0} pasos`
                          : lesson.kind === 'challenge'
                            ? `Reto · ${lesson.exercises?.length ?? 0} ejercicios`
                            : `Práctica guiada · ${lesson.exercises?.length ?? 0} ejercicios`}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Quick Bottom Chapter Jump Button (like Lotus "Muy fácil" / next chapter) */}
      {nextChapter && (
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setChapterIdx((i) => Math.min(chapters.length - 1, i + 1));
            }}
            className="px-5 py-2.5 rounded-full lotus-btn-peach text-xs font-black inline-flex items-center gap-1.5 shadow-sm"
          >
            Siguiente: Capítulo {nextChapter.number} ({nextChapter.title})
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Interactive Zero-Scroll Theory / Guided Practice Modal (Continuous Auto-Advance!) */}
      {activeLesson && (
        <FundamentalLessonModal
          key={activeLesson.lesson.id}
          section={activeLesson.section}
          lesson={activeLesson.lesson}
          accentColor={activeLesson.accentColor}
          settings={settings}
          nextItemPreview={
            nextQueuedLesson
              ? {
                  title: nextQueuedLesson.lesson.title,
                  sectionNumber: nextQueuedLesson.section.number,
                  sectionTitle: nextQueuedLesson.section.title,
                  kind: nextQueuedLesson.lesson.kind,
                }
              : null
          }
          onComplete={async () => {
            await onCompleteLesson(activeLesson.lesson, activeLesson.section);
          }}
          onAdvanceNext={
            nextQueuedLesson
              ? () => {
                  setChapterIdx(nextQueuedLesson.chapterIdx);
                  setActiveLesson({
                    section: nextQueuedLesson.section,
                    lesson: nextQueuedLesson.lesson,
                    accentColor: nextQueuedLesson.accentColor,
                  });
                }
              : undefined
          }
          onClose={() => setActiveLesson(null)}
        />
      )}
    </div>
  );
}
