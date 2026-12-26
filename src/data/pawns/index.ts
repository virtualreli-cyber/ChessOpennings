import type {
  FundamentalChapter,
  FundamentalLesson,
  FundamentalSection,
} from '../../types/fundamentals';
import { PAWN_CHAPTERS_1_TO_3 } from './pawnChapters1to3';
import { PAWN_CHAPTERS_4_TO_6 } from './pawnChapters4to6';

export const PAWN_STRUCTURE_CHAPTERS: FundamentalChapter[] = [
  ...PAWN_CHAPTERS_1_TO_3,
  ...PAWN_CHAPTERS_4_TO_6,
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
