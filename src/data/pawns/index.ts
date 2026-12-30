import type {
  FundamentalChapter,
  FundamentalLesson,
  FundamentalSection,
} from '../../types/fundamentals';
import { PAWN_CHAPTERS_PART1 } from './pawnCoursePart1';
import { PAWN_CHAPTERS_PART2 } from './pawnCoursePart2';

export const PAWN_STRUCTURE_CHAPTERS: FundamentalChapter[] = [
  ...PAWN_CHAPTERS_PART1,
  ...PAWN_CHAPTERS_PART2,
];

export const ALL_PAWN_SECTIONS: FundamentalSection[] = PAWN_STRUCTURE_CHAPTERS.flatMap(
  (ch) => ch.sections,
);

export const ALL_PAWN_LESSONS: FundamentalLesson[] = ALL_PAWN_SECTIONS.flatMap(
  (sec) => sec.lessons,
);

export function getPawnProgressChunkId(lessonId: string): string {
  return `pawn:${lessonId}`;
}
