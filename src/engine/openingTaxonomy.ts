import { Chess } from 'chess.js';
import { formatMoveNumber, toSpanishSan } from './chessNotation';
import type { OpeningLine } from '../types/chess';

export type TaxonomyLevel = 'tronco' | 'familia' | 'apertura' | 'subvariante' | 'linea';

export interface OpeningMilestone {
  /** 0-based ply index where this milestone occurs */
  plyIndex: number;
  /** Formatted Spanish move string (e.g. "3... Ae7" or "2. c4") */
  moveLabel: string;
  /** Hierarchy depth from broadest to most specific */
  level: TaxonomyLevel;
  /** Human badge label for the level */
  levelLabel: string;
  /** Official chess name (e.g. "Apertura Italiana", "Defensa Húngara") */
  name: string;
  /** Concise explanation of why this move defines this branch */
  description: string;
  /** True ONLY for the exact move that defines the specific line being studied */
  isDefiningMove: boolean;
}

interface TaxonomyRule {
  /** Space-separated English SAN prefix */
  prefix: string;
  level: Exclude<TaxonomyLevel, 'linea'>;
  name: string;
  description: string;
}

const LEVEL_LABELS: Record<TaxonomyLevel, string> = {
  tronco: 'Primer movimiento',
  familia: 'Sistema',
  apertura: 'Apertura',
  subvariante: 'Rama',
  linea: 'Define esta línea',
};

/**
 * Curated official chess opening taxonomy from broadest root (1.e4, 1.d4, 1.c4, 1.Nf3)
 * through major families, openings, and named classical sub-branches.
 */
const TAXONOMY_RULES: TaxonomyRule[] = [
  // =========================================================================
  // NIVEL 1 — TRONCO (PRIMER MOVIMIENTO)
  // =========================================================================
  {
    prefix: 'e4',
    level: 'tronco',
    name: 'Peón de Rey',
    description: 'Abre el juego luchando por d5 y liberando al instante la dama y el alfil de f1.',
  },
  {
    prefix: 'd4',
    level: 'tronco',
    name: 'Peón de Dama',
    description: 'Reclama el centro con un peón ya protegido por la dama y apunta a estructuras estratégicas.',
  },
  {
    prefix: 'c4',
    level: 'tronco',
    name: 'Apertura Inglesa',
    description: 'Controla la casilla central d5 desde el flanco sin comprometer aún los peones centrales.',
  },
  {
    prefix: 'Nf3',
    level: 'tronco',
    name: 'Apertura Réti',
    description: 'Desarrollo flexible de flanco que controla e5 y d4 manteniendo abiertas múltiples transposiciones.',
  },
  {
    prefix: 'f4',
    level: 'tronco',
    name: 'Apertura Bird',
    description: 'Disputa el control de e5 desde el flanco de rey buscando estructuras asimétricas y ataque.',
  },
  {
    prefix: 'b3',
    level: 'tronco',
    name: 'Apertura Larsen (Nimzo-Larsen)',
    description: 'Fianchetta el alfil en b2 para presionar el centro y el flanco de rey a distancia por la gran diagonal.',
  },
  {
    prefix: 'g3',
    level: 'tronco',
    name: 'Ataque de Rey Indio',
    description: 'Construye primero el fianchetto de rey y reserva la ruptura central e4 para el momento óptimo.',
  },

  // =========================================================================
  // NIVEL 2 — FAMILIAS (GRAN RESPUESTA DE LAS NEGRAS)
  // =========================================================================
  {
    prefix: 'e4 e5',
    level: 'familia',
    name: 'Juego Abierto',
    description: 'Simetría central clásica: ambos bandos luchan abiertamente por la iniciativa y las líneas rápidas.',
  },
  {
    prefix: 'e4 c5',
    level: 'familia',
    name: 'Defensa Siciliana',
    description: 'Respuesta asimétrica y combativa que disputa d4 con un peón lateral para crear desequilibrios.',
  },
  {
    prefix: 'e4 e6',
    level: 'familia',
    name: 'Defensa Francesa',
    description: 'Prepara ...d5 con firmeza buscando contrajuego contra la cadena de peones blanca.',
  },
  {
    prefix: 'e4 c6',
    level: 'familia',
    name: 'Defensa Caro-Kann',
    description: 'Prepara ...d5 sin encerrar al alfil de c8, priorizando solidez estructural y buenos finales.',
  },
  {
    prefix: 'e4 d5',
    level: 'familia',
    name: 'Defensa Escandinava',
    description: 'Desafía inmediatamente el centro blanco en la jugada 1 para abrir la columna d.',
  },
  {
    prefix: 'e4 d6',
    level: 'familia',
    name: 'Defensa Pirc',
    description: 'Sistema hipermoderno: cede el centro al principio para minarlo después desde los flancos.',
  },
  {
    prefix: 'e4 Nf6',
    level: 'familia',
    name: 'Defensa Alekhine',
    description: 'Provoca el avance de los peones centrales blancos para atacarlos después como objetivos.',
  },
  {
    prefix: 'e4 g6',
    level: 'familia',
    name: 'Defensa Moderna',
    description: 'Fianchetta el alfil en g7 antes de definir los peones centrales, manteniendo máxima flexibilidad.',
  },
  {
    prefix: 'd4 d5',
    level: 'familia',
    name: 'Juego Cerrado',
    description: 'Bloquea el avance e4 y fija una batalla estratégica por el control de las casillas centrales.',
  },
  {
    prefix: 'd4 Nf6',
    level: 'familia',
    name: 'Defensas Indias',
    description: 'Impide 2.e4 mediante control de pieza y deja abierta la estructura de peones negra.',
  },
  {
    prefix: 'd4 f5',
    level: 'familia',
    name: 'Defensa Holandesa',
    description: 'Lucha por e4 desde el flanco de rey buscando desequilibrios directos y ataque.',
  },
  {
    prefix: 'c4 e5',
    level: 'familia',
    name: 'Siciliana Invertida',
    description: 'Las Negras toman el centro con ...e5 y las Blancas juegan una Siciliana con un tiempo de más.',
  },
  {
    prefix: 'c4 c5',
    level: 'familia',
    name: 'Inglesa Simétrica',
    description: 'Las Negras igualan la lucha por d4 y d5 con una estructura espejo muy maniobrera.',
  },
  {
    prefix: 'Nf3 d5',
    level: 'familia',
    name: 'Réti Clásica',
    description: 'Las Negras ocupan el centro con ...d5 y las Blancas preparan golpearlo desde los flancos.',
  },

  // =========================================================================
  // NIVEL 3 — APERTURAS PRINCIPALES
  // =========================================================================
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4',
    level: 'apertura',
    name: 'Apertura Italiana',
    description: 'Apunta el alfil al punto f7 y prepara rápido desarrollo con lucha abierta o posicional.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bb5',
    level: 'apertura',
    name: 'Apertura Española (Ruy López)',
    description: 'Presiona indirectamente el centro e5 atacando al caballo defensor de c6.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 d4',
    level: 'apertura',
    name: 'Apertura Escocesa',
    description: 'Abre el centro en la jugada 3 para ganar espacio y actividad de piezas desde el inicio.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Nc3 Nf6',
    level: 'apertura',
    name: 'Cuatro Caballos',
    description: 'Desarrollo simétrico y clásico de los cuatro caballos antes de definir los alfiles.',
  },
  {
    prefix: 'e4 e5 Nf3 Nf6',
    level: 'apertura',
    name: 'Defensa Petrov',
    description: 'Contraataca inmediatamente el peón blanco de e4 en lugar de defender pasivamente e5.',
  },
  {
    prefix: 'e4 e5 Nc3',
    level: 'apertura',
    name: 'Apertura Vienesa',
    description: 'Refuerza e4 manteniendo abierta la opción de golpear con f4 o controlar d5.',
  },
  {
    prefix: 'e4 e5 f4',
    level: 'apertura',
    name: 'Gambito de Rey',
    description: 'Ofrece el peón f para desviar el peón negro de e5 y abrir la columna f hacia f7.',
  },
  {
    prefix: 'e4 e5 Bc4',
    level: 'apertura',
    name: 'Apertura del Alfil',
    description: 'Desarrolla el alfil antes que el caballo de f3 para reservar flexibilidad con f4 o d3.',
  },
  {
    prefix: 'd4 d5 c4',
    level: 'apertura',
    name: 'Gambito de Dama',
    description: 'Ataca el centro d5 desde el flanco para desviar el peón negro y dominar e4.',
  },
  {
    prefix: 'd4 d5 Bf4',
    level: 'apertura',
    name: 'Sistema Londres',
    description: 'Saca primero el alfil fuera de la cadena de peones antes de consolidar con e3 y c3.',
  },
  {
    prefix: 'd4 Nf6 Bf4',
    level: 'apertura',
    name: 'Sistema Londres',
    description: 'Instala el alfil en f4 contra las Defensas Indias asegurando control de e5.',
  },
  {
    prefix: 'd4 d5 Nc3 Nf6 Bf4',
    level: 'apertura',
    name: 'Londres Jobava',
    description: 'Combina Cc3 y Af4 para amenazar Cb5 y jugar de forma mucho más agresiva que el Londres clásico.',
  },
  {
    prefix: 'd4 Nf6 Bg5',
    level: 'apertura',
    name: 'Ataque Trompowsky',
    description: 'Cuestiona de inmediato el caballo de f6 para dañar la estructura negra o ganar iniciativa.',
  },
  {
    prefix: 'd4 Nf6 c4 e6 g3',
    level: 'apertura',
    name: 'Apertura Catalana',
    description: 'Combina el Gambito de Dama con el fianchetto de rey para presionar toda la diagonal a8-h1.',
  },
  {
    prefix: 'd4 d5 c4 c6',
    level: 'apertura',
    name: 'Defensa Eslava',
    description: 'Sostiene d5 con el peón c dejando la diagonal libre para el alfil de c8.',
  },
  {
    prefix: 'd4 Nf6 c4 g6 Nc3 Bg7',
    level: 'apertura',
    name: 'Defensa India de Rey',
    description: 'Completa el fianchetto del rey para contragolpear más tarde el centro con ...e5 o ...c5.',
  },
  {
    prefix: 'd4 Nf6 c4 g6 Nc3 d5',
    level: 'apertura',
    name: 'Defensa Grünfeld',
    description: 'Ataca el centro blanco de inmediato con ...d5 para destruir su masa central a distancia.',
  },
  {
    prefix: 'd4 Nf6 c4 e6 Nc3 Bb4',
    level: 'apertura',
    name: 'Defensa Nimzoindia',
    description: 'Clava el caballo de c3 para impedir e4 y luchar por el control de las casillas oscuras.',
  },
  {
    prefix: 'd4 d5 Nf3 Nf6 e3',
    level: 'apertura',
    name: 'Sistema Colle',
    description: 'Construye una pirámide sólida c3-d4-e3 con Ad3 para preparar la ruptura temática e4 hacia h7.',
  },
  {
    prefix: 'd4 Nf6 Nf3 e6 e3',
    level: 'apertura',
    name: 'Sistema Colle',
    description: 'Esquema flexible que apunta a la pirámide c3-d4-e3 y la ruptura central e4 (o fianchetto Zukertort).',
  },
  {
    prefix: 'd4 Nf6 c4 e6 Nf3 b6',
    level: 'apertura',
    name: 'Defensa India de Dama',
    description: 'Controla e4 a distancia mediante el alfil en b7 o incomoda c4 desde a6.',
  },
  {
    prefix: 'Nf3 d5 g3',
    level: 'apertura',
    name: 'Ataque de Rey Indio',
    description: 'Combina desarrollo flexible del flanco de rey con la futura ruptura central e4.',
  },
  {
    prefix: 'd4 Nf6 c4 c5 d5',
    level: 'apertura',
    name: 'Defensa Benoni',
    description: 'Crea una estructura asimétrica de peones donde las Negras buscan mayoría en el flanco de dama.',
  },

  // =========================================================================
  // NIVEL 4 — SUBVARIANTES CLÁSICAS CON NOMBRE PROPIO
  // =========================================================================
  // Italiana
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
    level: 'subvariante',
    name: 'Giuoco Piano',
    description: 'Las Negras replican simétricamente activando su alfil hacia f2 y luchando por d4.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4 Nf6',
    level: 'subvariante',
    name: 'Defensa de los Dos Caballos',
    description: 'Las Negras contraatacan e4 al instante, invitando a duelos tácticos o a un enfoque posicional.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4 Be7',
    level: 'subvariante',
    name: 'Defensa Húngara',
    description: 'Esta jugada (3...Ae7) define la Defensa Húngara: las Negras eligen solidez total evitando temas sobre f7 a cambio de ceder espacio.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4',
    level: 'subvariante',
    name: 'Gambito Evans',
    description: 'Sacrifica el peón b4 para desviar el alfil negro, ganar tiempos con c3 y construir un centro arrollador.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5',
    level: 'subvariante',
    name: 'Ataque sobre f7 (4.Cg5)',
    description: 'Ataca directamente f7 con caballo y alfil, obligando a las Negras a sacrificar un peón con 4...d5.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bc4 Nf6 d4',
    level: 'subvariante',
    name: 'Gambito Escocés',
    description: 'Abre el centro inmediatamente contra Dos Caballos para acelerar el enroque y activar la columna e.',
  },
  // Española
  {
    prefix: 'e4 e5 Nf3 Nc6 Bb5 a6',
    level: 'subvariante',
    name: 'Defensa Morphy',
    description: 'Pregunta de inmediato al alfil español si cambia en c6 o se retira hacia a4.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6',
    level: 'subvariante',
    name: 'Española del Cambio',
    description: 'Dobla los peones negros en la columna c buscando una mayoría sana en el flanco de rey.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bb5 Nf6',
    level: 'subvariante',
    name: 'Defensa Berlinesa',
    description: 'Contraataca e4 de inmediato, famosa por su enorme solidez y sus finales técnicos.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bb5 f5',
    level: 'subvariante',
    name: 'Gambito Schliemann',
    description: 'Contraataque agudísimo desde el flanco de rey que abre la columna f buscando complicaciones.',
  },
  {
    prefix: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4',
    level: 'subvariante',
    name: 'Española Abierta',
    description: 'Las Negras capturan el peón de e4 buscando juego activo de piezas en vez de defenderse pasivamente.',
  },
  // Gambito de Dama
  {
    prefix: 'd4 d5 c4 dxc4',
    level: 'subvariante',
    name: 'Gambito de Dama Aceptado',
    description: 'Las Negras aceptan el peón c4 para liberar la tensión central y preparar ...c5.',
  },
  {
    prefix: 'd4 d5 c4 e6',
    level: 'subvariante',
    name: 'Gambito de Dama Declinado',
    description: 'Sostiene firmemente d5 con el peón e manteniendo la estructura clásica central.',
  },
  {
    prefix: 'd4 d5 c4 e6 Nc3 c5',
    level: 'subvariante',
    name: 'Defensa Tarrasch',
    description: 'Golpea el centro con ...c5 aceptando un peón aislado en d5 a cambio de piezas muy libres.',
  },
  // Caro-Kann
  {
    prefix: 'e4 c6 d4 d5 e5',
    level: 'subvariante',
    name: 'Caro-Kann del Avance',
    description: 'Cierra el centro ganando espacio en el flanco de rey y definiendo una cadena de peones fija.',
  },
  {
    prefix: 'e4 c6 d4 d5 exd5 cxd5',
    level: 'subvariante',
    name: 'Caro-Kann del Cambio',
    description: 'Clarifica la estructura central hacia el esquema Carlsbad con columna c abierta para las Negras.',
  },
  {
    prefix: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5',
    level: 'subvariante',
    name: 'Caro-Kann Clásica',
    description: 'Desarrolla activamente el alfil de casillas claras fuera de la cadena antes de cerrar con ...e6.',
  },
  {
    prefix: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7',
    level: 'subvariante',
    name: 'Caro-Kann Karpov',
    description: 'Prepara ...Cgf6 evitando que las Blancas doblen los peones negros en f6.',
  },
  {
    prefix: 'e4 c6 d4 d5 f3',
    level: 'subvariante',
    name: 'Variante Fantasía',
    description: 'Defiende e4 con el peón f buscando construir un centro masivo a costa de debilitar la diagonal e1-h4.',
  },
  {
    prefix: 'e4 c6 Nc3 d5 Nf3',
    level: 'subvariante',
    name: 'Ataque de los Dos Caballos',
    description: 'Mantiene la flexibilidad central desarrollando ambos caballos antes de decidir la estructura.',
  },
  // Siciliana
  {
    prefix: 'e4 c5 c3',
    level: 'subvariante',
    name: 'Siciliana Alapin',
    description: 'Prepara construir un centro sólido con d4 evitando las líneas principales de la Siciliana Abierta.',
  },
  {
    prefix: 'e4 c5 Nc3',
    level: 'subvariante',
    name: 'Siciliana Cerrada',
    description: 'Evita abrir d4 pronto y plantea una lucha estratégica de maniobras y ataque por el flanco de rey.',
  },
  {
    prefix: 'e4 c5 Nf3 Nc6 Bb5',
    level: 'subvariante',
    name: 'Ataque Rossolimo',
    description: 'Presiona c6 de inmediato para dañar la estructura negra o luchar por el control posicional.',
  },
  {
    prefix: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
    level: 'subvariante',
    name: 'Siciliana Najdorf',
    description: 'Controla b5 (impidiendo Ab5+ y Cb5) y prepara ...e5 o expansión en el flanco de dama.',
  },
  {
    prefix: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6',
    level: 'subvariante',
    name: 'Siciliana Dragón',
    description: 'Fianchetta el alfil en g7 para convertir la gran diagonal h8-a1 en un cañón táctico.',
  },
  {
    prefix: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5',
    level: 'subvariante',
    name: 'Siciliana Sveshnikov',
    description: 'Acepta el hueco en d5 y peón retrasado en d6 a cambio de expulsar al caballo blanco y ganar enorme dinamismo.',
  },
  {
    prefix: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6',
    level: 'subvariante',
    name: 'Siciliana Kan',
    description: 'Esquema ultra flexible que vigila b5 y reserva el desarrollo de los caballos según el plan blanco.',
  },
  {
    prefix: 'e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6',
    level: 'subvariante',
    name: 'Siciliana Taimanov',
    description: 'Desarrolla activamente el caballo a c6 buscando contrajuego rápido con ...Dc7 y ...Ab4.',
  },
  // Francesa
  {
    prefix: 'e4 e6 d4 d5 e5',
    level: 'subvariante',
    name: 'Francesa del Avance',
    description: 'Fija la cadena central e5-d4 provocando el ataque negro inmediato sobre la base d4 con ...c5.',
  },
  {
    prefix: 'e4 e6 d4 d5 exd5 exd5',
    level: 'subvariante',
    name: 'Francesa del Cambio',
    description: 'Rompe la tensión abriendo la columna e y liberando al alfil negro de c8.',
  },
  {
    prefix: 'e4 e6 d4 d5 Nd2',
    level: 'subvariante',
    name: 'Francesa Tarrasch',
    description: 'Defiende e4 sin permitir la clavada ...Ab4 y mantiene c3 libre para apoyar d4.',
  },
  {
    prefix: 'e4 e6 d4 d5 Nc3 Bb4',
    level: 'subvariante',
    name: 'Francesa Winawer',
    description: 'Clava el caballo de c3 aumentando la presión sobre e4 y creando estructuras muy agudas.',
  },
  {
    prefix: 'e4 e6 d4 d5 Nc3 Nf6',
    level: 'subvariante',
    name: 'Francesa Clásica',
    description: 'Ataca e4 con desarrollo clásico preparando contrajuego central.',
  },
  {
    prefix: 'e4 e6 d4 d5 Nc3 dxe4',
    level: 'subvariante',
    name: 'Francesa Rubinstein',
    description: 'Cede el centro de inmediato para conseguir una posición súper sólida y sin debilidades.',
  },
  // Catalana
  {
    prefix: 'd4 Nf6 c4 e6 g3 d5 Bg2 dxc4',
    level: 'subvariante',
    name: 'Catalana Abierta',
    description: 'Las Negras capturan en c4 abriendo la gran diagonal del alfil de g2 a cambio de juego activo.',
  },
  {
    prefix: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7',
    level: 'subvariante',
    name: 'Catalana Cerrada',
    description: 'Las Negras mantienen la tensión central con ...Ae7 y preparan enrocar antes de definir c4.',
  },
  // Gambito de Rey
  {
    prefix: 'e4 e5 f4 exf4',
    level: 'subvariante',
    name: 'Gambito de Rey Aceptado',
    description: 'Las Negras aceptan el peón buscando defenderlo o devolverlo en el momento oportuno.',
  },
  {
    prefix: 'e4 e5 f4 d5',
    level: 'subvariante',
    name: 'Contragambito Falkbeer',
    description: 'En lugar de aceptar el peón, las Negras contraatacan el centro con ...d5.',
  },
  {
    prefix: 'e4 e5 f4 Bc5',
    level: 'subvariante',
    name: 'Gambito de Rey Declinado',
    description: 'Rechaza el peón e impide el enroque corto blanco controlando la diagonal a7-g1.',
  },
];

const RULE_BY_PREFIX = new Map<string, TaxonomyRule>(
  TAXONOMY_RULES.map((r) => [r.prefix, r]),
);

function normalizeSanToken(san: string): string {
  return san.replace(/[+#!?]+$/g, '');
}

/**
 * Returns chronological official taxonomy milestones along ANY prefix of SAN moves
 * (used by OpeningTreeClassModal to dynamically expand the opening/branch header).
 */
export function getTaxonomyMilestonesForSanPath(sans: string[]): OpeningMilestone[] {
  const cleanSans = sans.map(normalizeSanToken);
  const milestones: OpeningMilestone[] = [];
  for (let i = 0; i < cleanSans.length; i++) {
    const prefix = cleanSans.slice(0, i + 1).join(' ');
    const rule = RULE_BY_PREFIX.get(prefix);
    if (rule) {
      milestones.push({
        plyIndex: i,
        moveLabel: `${formatMoveNumber(i)} ${toSpanishSan(sans[i])}`,
        level: rule.level,
        levelLabel: LEVEL_LABELS[rule.level],
        name: rule.name,
        description: rule.description,
        isDefiningMove: false,
      });
    }
  }
  return milestones;
}

/**
 * Computes the complete hierarchical opening taxonomy for a line (from broadest root 1.e4/1.d4
 * down to the EXACT defining move of THIS specific line).
 * Uses sibling lines in the same repertoire to pinpoint the exact divergence ply when needed.
 */
export function buildLineTaxonomy(
  line: OpeningLine,
  siblingLines: OpeningLine[] = [],
): {
  milestones: OpeningMilestone[];
  definingPlyIndex: number;
  definingMoveLabel: string;
} {
  const cleanSans = line.plies.map((p) => normalizeSanToken(p.san));
  const milestones: OpeningMilestone[] = [];
  const seenPly = new Set<number>();

  // 1. Collect all official taxonomy rules matching prefixes of this line
  for (let i = 0; i < cleanSans.length; i++) {
    const prefix = cleanSans.slice(0, i + 1).join(' ');
    const rule = RULE_BY_PREFIX.get(prefix);
    if (rule) {
      milestones.push({
        plyIndex: i,
        moveLabel: `${formatMoveNumber(i)} ${toSpanishSan(line.plies[i].san)}`,
        level: rule.level,
        levelLabel: LEVEL_LABELS[rule.level],
        name: rule.name,
        description: rule.description,
        isDefiningMove: false,
      });
      seenPly.add(i);
    }
  }

  // 2. Determine the EXACT ply that defines THIS specific line within its repertoire
  const otherSiblings = siblingLines.filter((s) => s.id !== line.id);
  const openingMilestone = [...milestones]
    .reverse()
    .find((m) => m.level === 'apertura' || m.level === 'familia');
  const minDefinePly = openingMilestone ? openingMilestone.plyIndex + 1 : 2;

  let definingPlyIndex = -1;

  if (otherSiblings.length > 0) {
    // Find the first ply (from minDefinePly onward) where this line becomes UNIQUE among all siblings!
    let activeSiblings = otherSiblings.map((s) => s.plies.map((p) => normalizeSanToken(p.san)));
    for (let i = 0; i < cleanSans.length; i++) {
      const mySan = cleanSans[i];
      const remaining = activeSiblings.filter((sib) => sib[i] === mySan);
      if (i >= minDefinePly && remaining.length === 0) {
        definingPlyIndex = i;
        break;
      }
      activeSiblings = remaining;
    }

    // If two lines still share prefix past everything, pick the first ply where this line splits from most siblings
    if (definingPlyIndex === -1) {
      let active2 = otherSiblings.map((s) => s.plies.map((p) => normalizeSanToken(p.san)));
      for (let i = 0; i < cleanSans.length; i++) {
        const mySan = cleanSans[i];
        const remaining = active2.filter((sib) => sib[i] === mySan);
        if (i >= minDefinePly && remaining.length < active2.length) {
          definingPlyIndex = i;
          break;
        }
        active2 = remaining;
      }
    }
  }

  // Fallback if no siblings provided: use last subvariante milestone or ply after opening
  if (definingPlyIndex === -1) {
    const lastSub = [...milestones].reverse().find((m) => m.level === 'subvariante');
    definingPlyIndex = lastSub
      ? lastSub.plyIndex
      : Math.min(cleanSans.length - 1, Math.max(minDefinePly, 3));
  }

  definingPlyIndex = Math.max(0, Math.min(line.plies.length - 1, definingPlyIndex));
  const definingMoveLabel = `${formatMoveNumber(definingPlyIndex)} ${toSpanishSan(line.plies[definingPlyIndex].san)}`;

  // 3. Mark or insert the defining milestone
  const existingAtDef = milestones.find((m) => m.plyIndex === definingPlyIndex);
  if (existingAtDef) {
    existingAtDef.isDefiningMove = true;
    existingAtDef.level = 'linea';
    existingAtDef.levelLabel = LEVEL_LABELS.linea;
    // Prefer the specific line shortName if the generic rule had a broader label
    if (existingAtDef.name.toLowerCase() !== line.shortName.toLowerCase()) {
      existingAtDef.name = line.shortName;
    }
  } else {
    // Check if there is a previous milestone with the exact same name as line.shortName (e.g. Defensa Húngara at ply 5 when siblings diverged later)
    const sameNameRule = milestones.find(
      (m) =>
        m.level === 'subvariante' &&
        (line.shortName.toLowerCase().includes(m.name.toLowerCase()) ||
          m.name.toLowerCase().includes(line.shortName.toLowerCase())),
    );
    if (sameNameRule && definingPlyIndex - sameNameRule.plyIndex <= 2) {
      sameNameRule.isDefiningMove = true;
      sameNameRule.level = 'linea';
      sameNameRule.levelLabel = LEVEL_LABELS.linea;
      definingPlyIndex = sameNameRule.plyIndex;
    } else {
      milestones.push({
        plyIndex: definingPlyIndex,
        moveLabel: definingMoveLabel,
        level: 'linea',
        levelLabel: LEVEL_LABELS.linea,
        name: line.shortName,
        description: `Esta es la jugada clave que separa y define la variante «${line.shortName}» (${line.eco}) dentro de esta apertura.`,
        isDefiningMove: true,
      });
    }
  }

  milestones.sort((a, b) => a.plyIndex - b.plyIndex);

  // Ensure every milestone is strictly legal and clean
  const finalDef = milestones.find((m) => m.isDefiningMove);
  return {
    milestones,
    definingPlyIndex: finalDef?.plyIndex ?? definingPlyIndex,
    definingMoveLabel: finalDef?.moveLabel ?? definingMoveLabel,
  };
}

/**
 * Generates an objective, present-tense tactical & structural snapshot of the CURRENT board
 * at the end of theory (ZERO mention of past moves — strictly what exists on the board RIGHT NOW).
 */
export function analyzeFinalBoardPresentState(fen: string): {
  summaryBullets: string[];
  openFiles: string[];
  semiOpenWhite: string[];
  semiOpenBlack: string[];
} {
  const chess = new Chess(fen);
  const board = chess.board();

  const whitePawnFiles = new Set<number>();
  const blackPawnFiles = new Set<number>();
  const whiteCentralPawns: string[] = [];
  const blackCentralPawns: string[] = [];
  let whiteBishops = 0;
  let blackBishops = 0;
  let whiteKingSq = '';
  let blackKingSq = '';

  const fileLetter = (f: number) => String.fromCharCode(97 + f);

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f];
      if (!p) continue;
      const sq = `${fileLetter(f)}${8 - r}`;
      if (p.type === 'p') {
        if (p.color === 'w') {
          whitePawnFiles.add(f);
          if (f >= 2 && f <= 5) whiteCentralPawns.push(sq);
        } else {
          blackPawnFiles.add(f);
          if (f >= 2 && f <= 5) blackCentralPawns.push(sq);
        }
      } else if (p.type === 'b') {
        if (p.color === 'w') whiteBishops++;
        else blackBishops++;
      } else if (p.type === 'k') {
        if (p.color === 'w') whiteKingSq = sq;
        else blackKingSq = sq;
      }
    }
  }

  const openFiles: string[] = [];
  const semiOpenWhite: string[] = [];
  const semiOpenBlack: string[] = [];
  for (let f = 0; f < 8; f++) {
    const wHas = whitePawnFiles.has(f);
    const bHas = blackPawnFiles.has(f);
    if (!wHas && !bHas) openFiles.push(fileLetter(f));
    else if (!wHas && bHas) semiOpenWhite.push(fileLetter(f));
    else if (wHas && !bHas) semiOpenBlack.push(fileLetter(f));
  }

  const summaryBullets: string[] = [];

  // 1. Central pawns present right now
  if (whiteCentralPawns.length > 0 || blackCentralPawns.length > 0) {
    summaryBullets.push(
      `Peones centrales actuales: Blancas en ${whiteCentralPawns.join(', ') || 'ninguno'} frente a Negras en ${blackCentralPawns.join(', ') || 'ninguno'}.`,
    );
  }

  // 2. Open / semi-open files available for rooks
  const fileParts: string[] = [];
  if (openFiles.length > 0) fileParts.push(`columnas abiertas: ${openFiles.join(', ')}`);
  if (semiOpenWhite.length > 0) fileParts.push(`semiabiertas para Blancas: ${semiOpenWhite.join(', ')}`);
  if (semiOpenBlack.length > 0) fileParts.push(`semiabiertas para Negras: ${semiOpenBlack.join(', ')}`);
  if (fileParts.length > 0) {
    summaryBullets.push(`Líneas para las torres: ${fileParts.join(' · ')}.`);
  }

  // 3. Bishop pair / minor piece imbalance
  if (whiteBishops === 2 && blackBishops < 2) {
    summaryBullets.push('Desequilibrio activo: las Blancas conservan la pareja de alfiles.');
  } else if (blackBishops === 2 && whiteBishops < 2) {
    summaryBullets.push('Desequilibrio activo: las Negras conservan la pareja de alfiles.');
  }

  // 4. Nuanced King Safety assessment (pawn shield, color-complex weaknesses, defending pieces & relative comparison)
  const evaluateKingSafety = (kingSq: string, color: 'w' | 'b') => {
    const kFile = kingSq.charCodeAt(0) - 97;
    const kRank = Number(kingSq[1]);
    const isShort = (color === 'w' && (kingSq === 'g1' || kingSq === 'h1')) || (color === 'b' && (kingSq === 'g8' || kingSq === 'h8'));
    const isLong = (color === 'w' && (kingSq === 'c1' || kingSq === 'b1')) || (color === 'b' && (kingSq === 'c8' || kingSq === 'b8'));

    const enemy = color === 'w' ? 'b' : 'w';
    const homePawnRank = color === 'w' ? 2 : 7;
    const pushedPawnRank = color === 'w' ? 3 : 6;

    // Inspect bishop color complexes on board
    let ownLightB = false;
    let ownDarkB = false;
    let enemyLightB = false;
    let enemyDarkB = false;
    let defenders = 0;

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const p = board[r][f];
        if (!p) continue;
        const sqRank = 8 - r;
        const isLight = (f + sqRank) % 2 === 1;
        if (p.type === 'b') {
          if (p.color === color) {
            if (isLight) ownLightB = true;
            else ownDarkB = true;
          } else {
            if (isLight) enemyLightB = true;
            else enemyDarkB = true;
          }
        }
        // Count nearby defending minor pieces (N/B within 2 squares of the castled king)
        if (p.color === color && (p.type === 'n' || p.type === 'b')) {
          if (Math.abs(f - kFile) <= 2 && Math.abs(sqRank - kRank) <= 2) {
            defenders += 1;
          }
        }
      }
    }

    if (!isShort && !isLong) {
      return {
        score: -3,
        text: `rey en el centro (${kingSq}) expuesto a apertura de columnas`,
      };
    }

    const shieldFiles = isShort ? [5, 6, 7] : [0, 1, 2];
    const pawnFilesSet = color === 'w' ? whitePawnFiles : blackPawnFiles;
    let intact = 0;
    let pushed = 0;
    let missing = 0;
    let fianchettoHole = false;

    for (const sf of shieldFiles) {
      const pHome = chess.get(`${fileLetter(sf)}${homePawnRank}` as never);
      const pPush = chess.get(`${fileLetter(sf)}${pushedPawnRank}` as never);
      if (pHome && pHome.type === 'p' && pHome.color === color) {
        intact += 1;
      } else if (pPush && pPush.type === 'p' && pPush.color === color) {
        pushed += 1;
        if (sf === 6 || sf === 1) fianchettoHole = true;
      } else if (!pawnFilesSet.has(sf)) {
        missing += 1;
      } else {
        pushed += 1;
      }
    }

    let score = 4 - missing * 2.5 - Math.max(0, pushed - 1) * 1 + Math.min(2, defenders) * 0.8;
    const notes: string[] = [];

    if (missing > 0) {
      notes.push('escudo incompleto con columna abierta cerca del rey');
    } else if (fianchettoHole) {
      // Check if fianchetto bishop is still defending those complex squares
      const weakDark = color === 'w' ? isShort : isLong;
      const ownHasMatchingB = weakDark ? ownDarkB : ownLightB;
      const enemyHasMatchingB = weakDark ? enemyDarkB : enemyLightB;
      if (!ownHasMatchingB && enemyHasMatchingB) {
        score -= 1.8;
        notes.push(
          `casillas ${weakDark ? 'oscuras' : 'claras'} debilitadas sin su alfil defensor`,
        );
      } else if (ownHasMatchingB) {
        notes.push('fianchetto cubriendo las casillas del enroque');
      }
    } else if (intact === 3) {
      notes.push('escudo de peones intacto');
    } else if (pushed >= 1) {
      notes.push('peones adelantados que ofrecen ganchos si el rival ataca');
    }

    if (defenders >= 2) {
      notes.push('bien arropado por piezas defensoras');
    } else if (defenders === 0) {
      score -= 1;
      notes.push('pocas piezas menores defendiendo de cerca');
    }

    // Check if enemy rook/queen aims on an open/semi-open file adjacent to this king
    const enemyOpenNear = shieldFiles.some((sf) => !pawnFilesSet.has(sf));
    if (enemyOpenNear && enemy) {
      score -= 0.7;
    }

    return {
      score,
      text: `${isShort ? 'enroque corto' : 'enroque largo'} (${notes.join(', ')})`,
      isShort,
      isLong,
    };
  };

  if (whiteKingSq && blackKingSq) {
    const wSafety = evaluateKingSafety(whiteKingSq, 'w');
    const bSafety = evaluateKingSafety(blackKingSq, 'b');
    const oppositeSides =
      (wSafety.isShort && bSafety.isLong) || (wSafety.isLong && bSafety.isShort);
    const verdict = oppositeSides
      ? 'Enroques opuestos: carrera de ataques donde cada tiempo importa.'
      : wSafety.score - bSafety.score >= 1.5
        ? 'El rey blanco está más seguro ahora mismo.'
        : bSafety.score - wSafety.score >= 1.5
          ? 'El rey negro está más seguro ahora mismo.'
          : 'Seguridad de reyes equilibrada por ahora.';

    summaryBullets.push(
      `Seguridad de reyes: ${verdict} Blancas: ${wSafety.text}. Negras: ${bSafety.text}.`,
    );
  }

  return { summaryBullets, openFiles, semiOpenWhite, semiOpenBlack };
}
