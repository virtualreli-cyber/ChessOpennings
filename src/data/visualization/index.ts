import type {
  FundamentalChapter,
  FundamentalLesson,
  FundamentalSection,
} from '../../types/fundamentals';
import { VISUALIZATION_CHAPTERS_PART1 } from './visualizationCoursePart1';
import { VISUALIZATION_CHAPTERS_PART2 } from './visualizationCoursePart2';

export const VISUALIZATION_CHAPTERS: FundamentalChapter[] = [
  ...VISUALIZATION_CHAPTERS_PART1,
  ...VISUALIZATION_CHAPTERS_PART2,
];

export const ALL_VISUALIZATION_SECTIONS: FundamentalSection[] =
  VISUALIZATION_CHAPTERS.flatMap((ch) => ch.sections);

export const ALL_VISUALIZATION_LESSONS: FundamentalLesson[] =
  ALL_VISUALIZATION_SECTIONS.flatMap((sec) => sec.lessons);

export function getVisualizationProgressChunkId(lessonId: string): string {
  return `vis:${lessonId}`;
}
