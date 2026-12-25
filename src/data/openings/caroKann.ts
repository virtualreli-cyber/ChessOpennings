import verifiedData from './verified53.json';
import { hydrateOpeningLine, type CompactLineBlueprint } from '../../engine/moveNarrator';
import type { OpeningLine, OpeningRepertoire } from '../../types/chess';
import { CARO_KANN_ADVANCE_LINES } from './caroKannAdvance';
import { CARO_KANN_CLASSICAL_LINES } from './caroKannClassical';
import { CARO_KANN_SYSTEMS_LINES } from './caroKannSystems';

const V = verifiedData as Record<string, { opening: string; plies: Array<{ san: string; evalCp: number }> }>;

const EXTRA_CARO_KANN_BLUEPRINTS: CompactLineBlueprint[] = [
  {
    id: 'ck-exchange-classic',
    repertoireId: 'caro-kann',
    name: 'Variante del Cambio — Estructura Carlsbad (4.Ad3)',
    shortName: 'Cambio · Carlsbad (4.Ad3)',
    eco: 'B13',
    character: 'Posicional clásico y limpio',
    difficulty: 'Base',
    difficultyOrder: 2,
    previewPly: 12,
    color: 'b',
    tagline: 'Desarrolla armónicamente ...Cc6, ...Cf6, ...Ag4 y ataca la cadena con minorías',
    plans: {
      resumenPosicion:
        'En la Variante del Cambio (3.exd5 cxd5 4.Ad3), la posición adopta una estructura Carlsbad con colores invertidos. Las Negras sacan activamente su alfil a g4 o f5, defienden b7 con ...Dd7 y juegan con absoluta comodidad en la columna c.',
      estructuraPeones:
        'Estructura Carlsbad limpia: peones blancos c3-d4 frente a peones negros d5-e6 con columna c semiabierta para las Negras y columna e para las Blancas.',
      planesBlancas: [
        'Ocupar la casilla clave e5 con un caballo apoyado por Te1 y presionar el flanco de rey.',
        'Atacar b7 con Db3 para desacomodar las piezas negras en el ala de dama.',
        'Aprovechar su ligero control de la columna e.',
      ],
      planesNegras: [
        'Desarrollar activamente ...Ag4 y ...Cc6 antes de cerrar con ...e6 y enrocar corto.',
        'Ocupar la columna c con ...Tc8 y preparar el clásico ataque de minorías (...b5-b4).',
        'Cambiar el buen alfil blanco de d3 mediante ...Af5 cuando convenga.',
      ],
      transicionMedioJuego:
        'Posición súper sólida para las Negras con excelente armonía de piezas y planes muy claros en la columna c.',
    },
    verifiedMoves: V['ck-exchange-classic'].plies,
  },
  {
    id: 'ck-advance-c5',
    repertoireId: 'caro-kann',
    name: 'Variante del Avance — Contragolpe 3...c5 (Botvinnik-Carls)',
    shortName: 'Avance · 3...c5 moderno',
    eco: 'B12',
    character: 'Activo e incisivo (élite moderna)',
    difficulty: 'Intermedio',
    difficultyOrder: 6,
    previewPly: 12,
    color: 'b',
    tagline: 'Golpea el centro blanco inmediatamente en la jugada 3 con el moderno 3...c5!',
    plans: {
      resumenPosicion:
        'Arma ultra-moderna popularizada por Alireza Firouzja y Carlsen: en lugar de 3...Af5, las Negras golpean de inmediato d4 con 3...c5! buscando abrir líneas y atacar la cuña de e5 con desarrollo relámpago (...Cc6, ...Ce7-g6).',
      estructuraPeones:
        'Tras 4.dxc5 e6 5.Cf3 Axc5, las Negras recuperan el peón con excelente actividad de alfiles y objetivo claro sobre el peón avanzado de e5.',
      planesBlancas: [
        'Mantener vivo el puesto avanzado de e5 y defenderlo mientras buscan ventaja en el ala de rey.',
        'Consolidar el desarrollo con O-O, Cbd2 y c3/Te1.',
        'Evitar que las Negras igualen capturando cómodamente en e5.',
      ],
      planesNegras: [
        'Desarrollar rápido con ...Cc6, ...Ce7-g6 y ...O-O acumulando presión sobre e5.',
        'Preparar la ruptura central ...f6 para demoler el punto fuerte blanco de e5.',
        'Aprovechar la diagonal a7-g1 del alfil de c5.',
      ],
      transicionMedioJuego:
        'Igualdad dinámica absoluta (0.00 Stockfish 19) con juego activo y lleno de contragolpes para las Negras.',
    },
    verifiedMoves: V['ck-advance-c5'].plies,
  },
  {
    id: 'ck-karpov-smyslov',
    repertoireId: 'caro-kann',
    name: 'Variante Karpov / Smyslov (4...Cd7)',
    shortName: 'Variante Karpov (4...Cd7)',
    eco: 'B17',
    character: 'Posicional sólido de campeón mundial',
    difficulty: 'Avanzado',
    difficultyOrder: 7,
    previewPly: 14,
    color: 'b',
    tagline: 'Prepara ...Cgf6 sin permitir peones doblados y neutraliza 5.Cg5 con precisión',
    plans: {
      resumenPosicion:
        'El arma legendaria de Anatoly Karpov: con 4...Cd7 preparas ...Cgf6 para poder recapturar con el otro caballo en f6 sin doblar peones. Contra la prueba crítica 5.Cg5, las Negras juegan ...Cgf6, ...e6, ...Ad6 y ...h6 expulsando al caballo intruso y alcanzando una posición de gran solidez.',
      estructuraPeones:
        'Estructura sin una sola debilidad (c6-e6-f7-g7-h6) lista para la ruptura central ...c5 o ...e5 tras asegurar el enroque.',
      planesBlancas: [
        'Aprovechar la ligera ventaja de desarrollo y espacio central con Ad3, De2 y Ad2/O-O-O.',
        'Buscar sacrificios temáticos sobre e6 si las Negras se retrasan en el enroque.',
        'Impedir que las Negras liberen cómodamente su alfil de c8.',
      ],
      planesNegras: [
        'Completar el desarrollo con ...Cxe4, ...Cf6, ...O-O y ...Dc7.',
        'Ejecutar la ruptura liberadora ...c5 para dar vida al alfil de c8 vía b7 o d7.',
        'Conducir la partida hacia un medio juego sano donde cada cambio favorece a las Negras.',
      ],
      transicionMedioJuego:
        'Posición rock-solid de escuela clásica donde la paciencia posicional y la ruptura ...c5 nivelan completamente el juego.',
    },
    verifiedMoves: V['ck-karpov-smyslov'].plies,
  },
];

const EXTRA_LINES = EXTRA_CARO_KANN_BLUEPRINTS.map(hydrateOpeningLine);

const RAW_BY_ID = new Map<string, OpeningLine>(
  [
    ...CARO_KANN_ADVANCE_LINES,
    ...CARO_KANN_CLASSICAL_LINES,
    ...CARO_KANN_SYSTEMS_LINES,
    ...EXTRA_LINES,
  ].map((line) => [line.id, line]),
);

/**
 * 10 Named Caro-Kann lines ordered strictly from easiest (1) to hardest (10):
 */
const DIFFICULTY_PLAN: Array<{
  id: string;
  difficultyOrder: number;
  difficulty: OpeningLine['difficulty'];
  previewPly: number;
}> = [
  { id: 'ck-two-knights', difficultyOrder: 1, difficulty: 'Base', previewPly: 10 },
  { id: 'ck-exchange-classic', difficultyOrder: 2, difficulty: 'Base', previewPly: 12 },
  { id: 'ck-advance-short', difficultyOrder: 3, difficulty: 'Base', previewPly: 10 },
  { id: 'ck-panov-botvinnik', difficultyOrder: 4, difficulty: 'Intermedio', previewPly: 11 },
  { id: 'ck-classical-capablanca', difficultyOrder: 5, difficulty: 'Intermedio', previewPly: 14 },
  { id: 'ck-advance-c5', difficultyOrder: 6, difficulty: 'Intermedio', previewPly: 12 },
  { id: 'ck-karpov-smyslov', difficultyOrder: 7, difficulty: 'Avanzado', previewPly: 14 },
  { id: 'ck-tartakower', difficultyOrder: 8, difficulty: 'Avanzado', previewPly: 10 },
  { id: 'ck-fantasy', difficultyOrder: 9, difficulty: 'Avanzado', previewPly: 8 },
  { id: 'ck-advance-tal', difficultyOrder: 10, difficulty: 'Élite', previewPly: 9 },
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
  sectionLabel: 'DEFENSA CARO-KANN · 10 VARIANTES',
  tagline: '10 líneas ordenadas de menor a mayor dificultad hasta fin de teoría',
  overview:
    'La Defensa Caro-Kann (1.e4 c6) es uno de los sistemas más sólidos y respetados del ajedrez moderno. Permite sacar el alfil de casillas claras fuera de la cadena de peones y garantiza estructuras impecables listas para el medio juego y el final.',
  lines: CARO_KANN_LINES,
};
