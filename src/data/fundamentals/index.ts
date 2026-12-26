import type { FundamentalChapter, FundamentalLesson, FundamentalSection } from '../../types/fundamentals';
import { FUNDAMENTALS_CHAPTERS_1_TO_5 } from './chapters1to5';
import { FUNDAMENTALS_CHAPTERS_6_TO_10 } from './chapters6to10';

export const FUNDAMENTALS_CHAPTERS: FundamentalChapter[] = [
  ...FUNDAMENTALS_CHAPTERS_1_TO_5,
  ...FUNDAMENTALS_CHAPTERS_6_TO_10,
];

export const ALL_FUNDAMENTAL_SECTIONS: FundamentalSection[] = FUNDAMENTALS_CHAPTERS.flatMap(
  (ch) => ch.sections,
);

export const ALL_FUNDAMENTAL_LESSONS: FundamentalLesson[] = ALL_FUNDAMENTAL_SECTIONS.flatMap(
  (sec) => sec.lessons,
);

export function getFundamentalProgressChunkId(lessonId: string): string {
  return `fund:${lessonId}`;
}
