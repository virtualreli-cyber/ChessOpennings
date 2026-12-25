import type { OpeningLine, OpeningRepertoire } from '../../types/chess';
import { CARO_KANN_ADVANCE_LINES } from './caroKannAdvance';
import { CARO_KANN_CLASSICAL_LINES } from './caroKannClassical';
import { CARO_KANN_SYSTEMS_LINES } from './caroKannSystems';

export const CARO_KANN_LINES: OpeningLine[] = [
  ...CARO_KANN_ADVANCE_LINES,
  ...CARO_KANN_CLASSICAL_LINES,
  ...CARO_KANN_SYSTEMS_LINES,
];

export const CARO_KANN_REPERTOIRE: OpeningRepertoire = {
  id: 'caro-kann',
  name: 'Defensa Caro-Kann',
  ecoRange: 'B10–B19',
  color: 'b',
  sectionLabel: 'DEFENSA CARO-KANN · REPERTORIO COMPLETO',
  tagline: '7 líneas teóricas completas hasta el final de la teoría moderna',
  overview:
    'La Defensa Caro-Kann (1.e4 c6) es uno de los sistemas más sólidos, respetados y completos de todo el ajedrez moderno. A diferencia de la Defensa Francesa, permite desarrollar el alfil de casillas claras fuera de la cadena de peones y garantiza estructuras impecables listas para el medio juego y el final.',
  lines: CARO_KANN_LINES,
};

export const REPERTOIRES: OpeningRepertoire[] = [CARO_KANN_REPERTOIRE];

export function findOpeningLineById(lineId: string): OpeningLine | undefined {
  return CARO_KANN_LINES.find((l) => l.id === lineId);
}

export function findChunkById(chunkId: string): { line: OpeningLine; chunk: OpeningLine['chunks'][number] } | undefined {
  for (const line of CARO_KANN_LINES) {
    const chunk = line.chunks.find((c) => c.id === chunkId);
    if (chunk) return { line, chunk };
  }
  return undefined;
}
