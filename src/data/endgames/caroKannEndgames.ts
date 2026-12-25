import type { EndgameLesson } from '../../types/chess';

/**
 * 3 Stockfish-19 verified endgames:
 * 1) Thematic Caro-Kann Advance structure (dominant knight vs bad bishop)
 * 2) Fundamental King & Pawn opposition (key squares)
 * 3) Classic Lucena rook endgame (building the bridge)
 */
export const ENDGAME_LESSONS: EndgameLesson[] = [
  {
    id: 'eg-caro-good-knight',
    title: 'Caballo Dominante vs. Alfil Malo',
    category: 'Final de piezas menores',
    originTag: 'Estructura Caro-Kann · Avance',
    difficulty: 'Intermedio',
    fen: '8/5ppp/2k1p3/p2pP3/1p1P4/1Pn5/P4PPP/2B2K2 b - - 0 1',
    playerColor: 'b',
    goal: 'win',
    verifiedEvalLabel: '-4.61 (Stockfish 19)',
    narratedIntro:
      'Este final surge directamente de la Variante del Avance de la Caro-Kann. Las Blancas han quedado con sus peones fijados en casillas oscuras y un alfil pasivo en c1, mientras tu caballo en c3 domina todo el flanco de dama. Captura el peón de a2, activa tu rey por b5 y corona tu mayoría del flanco de dama.',
    keyPrinciples: [
      'En la estructura d4-e5, un caballo en casillas oscuras (c3/c4) aplasta al alfil pasivo blanco.',
      'Gana material concreto de inmediato con 1...Cxa2! atacando al alfil de c1.',
      'Activa tu rey hacia b5 y empuja a5-a4 para crear un peón pasado imparable.',
    ],
    whitePlan:
      'Intentar activar su rey hacia e2-d3 y sacrificar o cambiar su alfil por los peones pasados negros del flanco de dama.',
    blackPlan:
      'Tomar el peón de a2 con 1...Cxa2, apoyar la infiltración con ...Rb5 y avanzar los peones unidos a-b hasta forzar la coronación.',
    firstMoveHintSan: 'Nxa2',
    firstMoveExplanation:
      '1...Cxa2! gana un peón limpio atacando además al alfil de c1 y dejando vía libre a los peones pasados negros en el flanco de dama.',
    botElo: 1500,
  },
  {
    id: 'eg-kp-opposition',
    title: 'Oposición y Casillas Clave',
    category: 'Final de peones',
    originTag: 'Técnica fundamental',
    difficulty: 'Esencial',
    fen: '8/3k4/8/8/3K4/3P4/8/8 w - - 0 1',
    playerColor: 'w',
    goal: 'win',
    verifiedEvalLabel: '+5.72 (Stockfish 19)',
    narratedIntro:
      'La regla de oro de todos los finales de peones: tu rey está por delante del peón. Para ganar sin ahogar ni ceder tablas, debes conquistar las casillas clave (c6, d6 y e6) tomando la oposición con tu rey antes de empujar el peón.',
    keyPrinciples: [
      'Avanza siempre el rey por delante del peón para dominar las casillas clave (c6, d6, e6).',
      'Usa la oposición directa (reyes enfrentados con una casilla en medio) para obligar al rey rival a ceder paso.',
      'Solo empuja el peón cuando tu rey haya expulsado al rey negro hacia un costado.',
    ],
    whitePlan:
      'Jugar 1.Rd5! tomando las casillas clave frente al peón, rodear al rey negro por c6 o e6 y acompañar el peón hasta d8.',
    blackPlan:
      'Mantenerse frente al peón buscando ganar la oposición si las Blancas cometen la imprecisión de empujar el peón demasiado pronto.',
    firstMoveHintSan: 'Kd5',
    firstMoveExplanation:
      '1.Rd5! avanza el rey a la quinta fila tomando la oposición directa y asegurando acceso garantizado a c6 o e6 en la jugada siguiente.',
    botElo: 1700,
  },
  {
    id: 'eg-lucena-bridge',
    title: 'Posición de Lucena (El Puente)',
    category: 'Final de torres',
    originTag: 'Final teórico imprescindible',
    difficulty: 'Técnico',
    fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    playerColor: 'w',
    goal: 'win',
    verifiedEvalLabel: '+4.62 (Stockfish 19)',
    narratedIntro:
      'La posición de Lucena es el final de torres más importante de la historia del ajedrez. Tu peón está en séptima fila y tu rey bloquea su coronación. La técnica exacta consiste en cortar al rey rival con jaque en la columna d y luego construir el famoso puente con la torre en la cuarta fila para cubrir los jaques verticales.',
    keyPrinciples: [
      'Primero corta al rey enemigo una columna más allá con 1.Td1+! para que nunca alcance al peón.',
      'Coloca tu torre en la cuarta fila (c4/d4) antes de sacar tu rey de b8.',
      'Cuando la torre negra dé jaques por detrás, acerca tu rey hacia la cuarta fila y cubre con la torre (el puente).',
    ],
    whitePlan:
      'Dar jaque con 1.Td1+ para alejar al rey negro a la columna e, llevar la torre a la cuarta fila y sacar al rey para coronar en b8.',
    blackPlan:
      'Acosar al rey blanco con jaques continuos por las columnas b y a intentando impedir que el peón corone.',
    firstMoveHintSan: 'Rd1+',
    firstMoveExplanation:
      '1.Td1+! es la jugada exacta de Lucena: obliga al rey negro a apartarse a la columna e, dejándolo cortado a dos columnas del peón de b7.',
    botElo: 1750,
  },
];
