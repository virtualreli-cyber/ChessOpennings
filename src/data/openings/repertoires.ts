import type { OpeningLine, OpeningRepertoire, TheoryChunk } from '../../types/chess';
import { ITALIAN_REPERTOIRE } from './italian';
import { SPANISH_REPERTOIRE } from './spanish';
import { LONDON_REPERTOIRE } from './london';
import { CARO_KANN_REPERTOIRE } from './caroKann';
import { SICILIAN_REPERTOIRE } from './sicilian';
import { FRENCH_REPERTOIRE } from './french';
import { EXTRA_WHITE_REPERTOIRES } from './extraWhiteOpenings';
import { EXTRA_BLACK_REPERTOIRES } from './extraBlackOpenings';
import { NEW_WHITE_PDF_REPERTOIRES, NEW_BLACK_PDF_REPERTOIRES } from './newPdfOpenings';

export const WHITE_REPERTOIRES: OpeningRepertoire[] = [
  ITALIAN_REPERTOIRE,
  SPANISH_REPERTOIRE,
  LONDON_REPERTOIRE,
  ...EXTRA_WHITE_REPERTOIRES,
  ...NEW_WHITE_PDF_REPERTOIRES,
];

export const BLACK_REPERTOIRES: OpeningRepertoire[] = [
  CARO_KANN_REPERTOIRE,
  SICILIAN_REPERTOIRE,
  FRENCH_REPERTOIRE,
  ...EXTRA_BLACK_REPERTOIRES,
  ...NEW_BLACK_PDF_REPERTOIRES,
];

export const ALL_REPERTOIRES: OpeningRepertoire[] = [
  ...WHITE_REPERTOIRES,
  ...BLACK_REPERTOIRES,
];

export const ALL_OPENING_LINES: OpeningLine[] = ALL_REPERTOIRES.flatMap((r) => r.lines);

export function findRepertoireById(id: string): OpeningRepertoire | undefined {
  return ALL_REPERTOIRES.find((r) => r.id === id);
}

export function findOpeningLineById(lineId: string): OpeningLine | undefined {
  return ALL_OPENING_LINES.find((l) => l.id === lineId);
}

export function findChunkById(
  chunkId: string,
): { repertoire: OpeningRepertoire; line: OpeningLine; chunk: TheoryChunk } | undefined {
  for (const repertoire of ALL_REPERTOIRES) {
    for (const line of repertoire.lines) {
      const chunk = line.chunks.find((c) => c.id === chunkId);
      if (chunk) return { repertoire, line, chunk };
    }
  }
  return undefined;
}
