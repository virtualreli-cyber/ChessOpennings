import type { OpeningLine, OpeningRepertoire } from '../../types/chess';
import { CARO_KANN_ADVANCE_LINES } from './caroKannAdvance';
import { CARO_KANN_CLASSICAL_LINES } from './caroKannClassical';
import { CARO_KANN_SYSTEMS_LINES } from './caroKannSystems';

const RAW_BY_ID = new Map<string, OpeningLine>(
  [
    ...CARO_KANN_ADVANCE_LINES,
    ...CARO_KANN_CLASSICAL_LINES,
    ...CARO_KANN_SYSTEMS_LINES,
  ].map((line) => [line.id, line]),
);

/**
 * Ordered strictly from easiest / most intuitive (1) to sharpest / most complex (7):
 * 1. Dos Caballos (B11) - Base muy intuitiva
 * 2. Avance · Sistema Short (B12) - Base clásica fundamental
 * 3. Ataque Panov-Botvinnik (B14) - Intermedio estructural
 * 4. Clásica · Capablanca (B19) - Intermedio teoría pura (16 jugadas)
 * 5. Tartakower / Korchnoi (B15) - Avanzado dinámico
 * 6. Variante Fantasía (B12) - Avanzado táctico
 * 7. Avance · Ataque Tal (B12) - Élite máxima complejidad
 */
const DIFFICULTY_PLAN: Array<{
  id: string;
  difficultyOrder: number;
  difficulty: OpeningLine['difficulty'];
  previewPly: number;
}> = [
  { id: 'ck-two-knights', difficultyOrder: 1, difficulty: 'Base', previewPly: 10 },
  { id: 'ck-advance-short', difficultyOrder: 2, difficulty: 'Base', previewPly: 10 },
  { id: 'ck-panov-botvinnik', difficultyOrder: 3, difficulty: 'Intermedio', previewPly: 11 },
  { id: 'ck-classical-capablanca', difficultyOrder: 4, difficulty: 'Intermedio', previewPly: 14 },
  { id: 'ck-tartakower', difficultyOrder: 5, difficulty: 'Avanzado', previewPly: 10 },
  { id: 'ck-fantasy', difficultyOrder: 6, difficulty: 'Avanzado', previewPly: 8 },
  { id: 'ck-advance-tal', difficultyOrder: 7, difficulty: 'Élite', previewPly: 9 },
];

export const CARO_KANN_LINES: OpeningLine[] = DIFFICULTY_PLAN.map((cfg) => {
  const base = RAW_BY_ID.get(cfg.id);
  if (!base) throw new Error(`Missing Caro-Kann line: ${cfg.id}`);
  return {
    ...base,
    difficulty: cfg.difficulty,
    difficultyOrder: cfg.difficultyOrder,
    previewPly: cfg.previewPly,
  };
});

export const CARO_KANN_REPERTOIRE: OpeningRepertoire = {
  id: 'caro-kann',
  name: 'Defensa Caro-Kann',
  ecoRange: 'B10–B19',
  color: 'b',
  sectionLabel: 'DEFENSA CARO-KANN · REPERTORIO PROGRESIVO',
  tagline: '7 líneas ordenadas de menor a mayor dificultad hasta fin de teoría',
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
