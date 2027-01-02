import { Chess, type Square } from 'chess.js';
import { ALL_OPENING_LINES } from '../data/openings/repertoires';
import {
  BUNDLED_LICHESS_PUZZLES,
  sampleRandomPuzzleFromPack,
  type CompactPuzzlePack,
} from '../data/lichessPuzzles';
import { sanToSpokenSpanish, toSpanishSan } from './chessNotation';
import type { ChunkProgress, CoachArrow, LichessPuzzle, PieceColor } from '../types/chess';

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'] as const;

export const ALL_SQUARES: string[] = [];
for (let r = 0; r < 8; r++) {
  for (let f = 0; f < 8; f++) {
    ALL_SQUARES.push(`${FILES[f]}${RANKS[r]}`);
  }
}

export type QuadrantCode = 'NO' | 'NE' | 'SO' | 'SE';
export type SlidingOrKnightPiece = 'b' | 'n' | 'r' | 'q';
export type VisDrillId =
  | 'square-color'
  | 'same-color'
  | 'quadrants'
  | 'coordinates'
  | 'piece-attack'
  | 'knight-distance'
  | 'attack-relations'
  | 'position-memory'
  | 'move-sequence'
  | 'blind-tactic';

export type VisDrillInputKind = 'binary' | 'quad' | 'board_tap';
export type VisDrillModeKind = 'timed60' | 'rounds5';

/**
 * Granular selectable exercise topics for custom random mixes in both
 * Gimnasio Infinito and Modo Coche (without breaking existing VisDrillId storage).
 */
export type VisMixTopicId =
  | 'square-color'
  | 'same-color'
  | 'quadrants'
  | 'bishop-diagonals'
  | 'knight-jumps'
  | 'rook-lines'
  | 'queen-lines'
  | 'knight-distance'
  | 'attack-relations'
  | 'move-sequence'
  | 'coordinates'
  | 'position-memory'
  | 'blind-tactic';

export interface VisMixTopicMeta {
  id: VisMixTopicId;
  label: string;
  shortLabel: string;
  drillId: VisDrillId;
  pieceFilter?: SlidingOrKnightPiece;
  voiceCompatible: boolean;
  accentColor: string;
}

export const VIS_MIX_TOPICS: VisMixTopicMeta[] = [
  {
    id: 'square-color',
    label: 'Color de casillas',
    shortLabel: 'Color',
    drillId: 'square-color',
    voiceCompatible: true,
    accentColor: '#4F46E5',
  },
  {
    id: 'same-color',
    label: '¿Mismo color?',
    shortLabel: 'Mismo color',
    drillId: 'same-color',
    voiceCompatible: true,
    accentColor: '#6366F1',
  },
  {
    id: 'quadrants',
    label: 'Cuadrantes',
    shortLabel: 'Cuadrantes',
    drillId: 'quadrants',
    voiceCompatible: true,
    accentColor: '#0284C7',
  },
  {
    id: 'bishop-diagonals',
    label: 'Diagonales del alfil',
    shortLabel: 'Alfil',
    drillId: 'piece-attack',
    pieceFilter: 'b',
    voiceCompatible: true,
    accentColor: '#7C3AED',
  },
  {
    id: 'knight-jumps',
    label: 'Saltos del caballo',
    shortLabel: 'Saltos C',
    drillId: 'piece-attack',
    pieceFilter: 'n',
    voiceCompatible: true,
    accentColor: '#9333EA',
  },
  {
    id: 'rook-lines',
    label: 'Líneas de la torre',
    shortLabel: 'Torre',
    drillId: 'piece-attack',
    pieceFilter: 'r',
    voiceCompatible: true,
    accentColor: '#6D28D9',
  },
  {
    id: 'queen-lines',
    label: 'Líneas de la dama',
    shortLabel: 'Dama',
    drillId: 'piece-attack',
    pieceFilter: 'q',
    voiceCompatible: true,
    accentColor: '#8B5CF6',
  },
  {
    id: 'knight-distance',
    label: 'Distancia del caballo',
    shortLabel: 'Dist. C',
    drillId: 'knight-distance',
    voiceCompatible: true,
    accentColor: '#A855F7',
  },
  {
    id: 'attack-relations',
    label: 'Relaciones de ataque',
    shortLabel: 'Ataques (3)',
    drillId: 'attack-relations',
    voiceCompatible: true,
    accentColor: '#0D9488',
  },
  {
    id: 'move-sequence',
    label: 'Secuencias y Cementerio',
    shortLabel: 'Secuencias',
    drillId: 'move-sequence',
    voiceCompatible: true,
    accentColor: '#EA580C',
  },
  {
    id: 'coordinates',
    label: 'Coordenadas (tablero)',
    shortLabel: 'Coordenadas',
    drillId: 'coordinates',
    voiceCompatible: false,
    accentColor: '#2563EB',
  },
  {
    id: 'position-memory',
    label: 'Memoria de posición',
    shortLabel: 'Memoria',
    drillId: 'position-memory',
    voiceCompatible: false,
    accentColor: '#D97706',
  },
  {
    id: 'blind-tactic',
    label: 'Táctica a ciegas (+1)',
    shortLabel: 'Táctica',
    drillId: 'blind-tactic',
    voiceCompatible: false,
    accentColor: '#E11D48',
  },
];

export function getVisMixTopicMeta(topicId: VisMixTopicId): VisMixTopicMeta {
  return VIS_MIX_TOPICS.find((t) => t.id === topicId) ?? VIS_MIX_TOPICS[0];
}

export function generateVisTopicQuestion(
  topicId: VisMixTopicId,
  opts: VisDrillOptions = {},
): VisDrillQuestion {
  const meta = getVisMixTopicMeta(topicId);
  return generateVisDrillQuestion(meta.drillId, {
    ...opts,
    pieceFilter: meta.pieceFilter ?? opts.pieceFilter,
  });
}

export interface VisDrillMeta {
  id: VisDrillId;
  group: 'geometry' | 'real_positions';
  title: string;
  subtitle: string;
  accentColor: string;
  modeKind: VisDrillModeKind;
  medals: [number, number, number];
  unitLabel: string;
  supportsAudio: boolean;
  inputKind: VisDrillInputKind;
}

export const VIS_DRILL_CATALOG: VisDrillMeta[] = [
  {
    id: 'square-color',
    group: 'geometry',
    title: 'Color de casilla',
    subtitle: '¿Clara u oscura en menos de un segundo?',
    accentColor: '#4F46E5',
    modeKind: 'timed60',
    medals: [15, 23, 32],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'binary',
  },
  {
    id: 'same-color',
    group: 'geometry',
    title: '¿Mismo color?',
    subtitle: 'Compara la paridad de dos casillas al instante',
    accentColor: '#6366F1',
    modeKind: 'timed60',
    medals: [14, 21, 29],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'binary',
  },
  {
    id: 'quadrants',
    group: 'geometry',
    title: 'Cuadrantes',
    subtitle: 'Ubica cada casilla en NO, NE, SO o SE',
    accentColor: '#0284C7',
    modeKind: 'timed60',
    medals: [20, 28, 36],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'quad',
  },
  {
    id: 'coordinates',
    group: 'geometry',
    title: 'Coordenadas',
    subtitle: 'Pulsa la casilla pedida desde Blancas o Negras',
    accentColor: '#2563EB',
    modeKind: 'timed60',
    medals: [20, 26, 32],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'board_tap',
  },
  {
    id: 'piece-attack',
    group: 'geometry',
    title: '¿Ataca la pieza?',
    subtitle: 'Alfil, caballo, torre o dama sin mirar tablero',
    accentColor: '#7C3AED',
    modeKind: 'timed60',
    medals: [12, 18, 24],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'binary',
  },
  {
    id: 'knight-distance',
    group: 'geometry',
    title: 'Distancia del caballo',
    subtitle: 'Calcula saltos mínimos y domina trampas de esquina',
    accentColor: '#9333EA',
    modeKind: 'timed60',
    medals: [8, 12, 16],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'quad',
  },
  {
    id: 'attack-relations',
    group: 'geometry',
    title: 'Relaciones de ataque',
    subtitle: '3 piezas nombradas: ¿alguna ataca a otra?',
    accentColor: '#0D9488',
    modeKind: 'timed60',
    medals: [8, 12, 16],
    unitLabel: 'aciertos',
    supportsAudio: true,
    inputKind: 'binary',
  },
  {
    id: 'position-memory',
    group: 'real_positions',
    title: 'Memoria de posición',
    subtitle: 'Vistazo a una posición real de tus aperturas o puzzles',
    accentColor: '#D97706',
    modeKind: 'rounds5',
    medals: [3, 4, 5],
    unitLabel: '/5',
    supportsAudio: true,
    inputKind: 'quad',
  },
  {
    id: 'move-sequence',
    group: 'real_positions',
    title: 'Secuencias y Cementerio',
    subtitle: 'Sigue jugadas reales sin tablero y responde al final',
    accentColor: '#EA580C',
    modeKind: 'rounds5',
    medals: [3, 4, 5],
    unitLabel: '/5',
    supportsAudio: true,
    inputKind: 'quad',
  },
  {
    id: 'blind-tactic',
    group: 'real_positions',
    title: 'Táctica a ciegas (+1)',
    subtitle: 'Memoriza el puzzle, oye la jugada rival y remata',
    accentColor: '#E11D48',
    modeKind: 'rounds5',
    medals: [3, 4, 5],
    unitLabel: '/5',
    supportsAudio: true,
    inputKind: 'quad',
  },
];

export interface VisDrillChoice {
  id: string;
  label: string;
  sublabel?: string;
  tone?: 'light' | 'dark' | 'yes' | 'no' | 'neutral';
}

export interface VisMiniBoardPiece {
  square: string;
  piece: 'k' | 'q' | 'r' | 'b' | 'n' | 'p';
  color: PieceColor;
}

export interface VisDrillQuestion {
  key: string;
  drillId: VisDrillId;
  promptTitle: string;
  promptHighlight: string;
  promptSubtext?: string;
  spokenPrompt: string;
  spokenAnswer: string;
  explanation: string;
  inputKind: VisDrillInputKind;
  choices?: VisDrillChoice[];
  correctChoiceId?: string;
  targetSquare?: string;
  /** Real full chess FEN for ChessBoard preview (memorize phase or post-answer check) */
  previewFen?: string;
  previewOrientation?: PieceColor;
  previewHighlights?: Array<{ square: string; brush: 'green' | 'red' | 'blue' | 'yellow' }>;
  previewArrows?: CoachArrow[];
  previewLastMove?: [string, string];
  /** Lightweight piece list (no extra kings required!) for pure geometry previews */
  miniBoardPieces?: VisMiniBoardPiece[];
  miniBoardHighlightSquares?: Array<{ square: string; tone: 'green' | 'red' | 'blue' | 'amber' }>;
  miniBoardPath?: string[];
  memorizeSeconds?: number;
  sequenceMovesEs?: string[];
  sequenceLabel?: string;
}

export interface VisDrillOptions {
  orientation?: PieceColor;
  pieceFilter?: 'mix' | SlidingOrKnightPiece;
  recentMistakeKeys?: string[];
  excludeKey?: string;
  sequencePlies?: 4 | 6 | 8;
  memoryTier?: 'light' | 'medium' | 'full';
  puzzlePack?: CompactPuzzlePack | null;
  extraPuzzles?: LichessPuzzle[];
}

export interface VisDrillStats {
  bestScore: number;
  bestStreak: number;
  sessions: number;
  medalTier: 0 | 1 | 2 | 3;
}

export const PIECE_NAME_ES: Record<'k' | 'q' | 'r' | 'b' | 'n' | 'p', string> = {
  k: 'Rey',
  q: 'Dama',
  r: 'Torre',
  b: 'Alfil',
  n: 'Caballo',
  p: 'Peón',
};

const FILE_SPOKEN_ES: Record<string, string> = {
  a: 'a',
  b: 'be',
  c: 'ce',
  d: 'de',
  e: 'e',
  f: 'efe',
  g: 'ge',
  h: 'hache',
};

const RANK_SPOKEN_ES: Record<string, string> = {
  '1': 'uno',
  '2': 'dos',
  '3': 'tres',
  '4': 'cuatro',
  '5': 'cinco',
  '6': 'seis',
  '7': 'siete',
  '8': 'ocho',
};

const PIECE_PLURAL_ES: Record<'k' | 'q' | 'r' | 'b' | 'n' | 'p', string> = {
  k: 'rey',
  q: 'dama',
  r: 'torre',
  b: 'alfil',
  n: 'caballo',
  p: 'peón',
};

// =========================================================================
// PRIMITIVAS GEOMÉTRICAS EXACTAS
// =========================================================================

export function squareCoords(sq: string): { file: number; rank: number } {
  const f = sq.charCodeAt(0) - 97;
  const r = Number(sq[1]) - 1;
  return { file: f, rank: r };
}

export function isDarkSquare(sq: string): boolean {
  const { file, rank } = squareCoords(sq);
  return (file + rank) % 2 === 0;
}

export function squareToSpokenEs(sq: string): string {
  if (sq.length < 2) return sq;
  const f = FILE_SPOKEN_ES[sq[0]] ?? sq[0];
  const r = RANK_SPOKEN_ES[sq[1]] ?? sq[1];
  return `${f} ${r}`;
}

export function explainSquareColorEs(sq: string): string {
  const { file, rank } = squareCoords(sq);
  const fNum = file + 1;
  const rNum = rank + 1;
  const dark = isDarkSquare(sq);
  const isLow = fNum % 2 === 1;
  const letterTip = isLow
    ? `${sq[0]} está en A-C-E-G (impar)`
    : `${sq[0]} es letra alta (par)`;
  const sum = fNum + rNum;
  return `${sq} es ${dark ? 'OSCURA' : 'CLARA'}: ${letterTip}, fila ${rNum} (${sum % 2 === 0 ? `suma ${sum}, par` : `suma ${sum}, impar`}).`;
}

export function getQuadrant(sq: string): QuadrantCode {
  const { file, rank } = squareCoords(sq);
  const top = rank >= 4;
  const right = file >= 4;
  if (top && !right) return 'NO';
  if (top && right) return 'NE';
  if (!top && !right) return 'SO';
  return 'SE';
}

function quadrantLabelEs(q: QuadrantCode): string {
  if (q === 'NO') return 'Noroeste (a–d · 5–8)';
  if (q === 'NE') return 'Noreste (e–h · 5–8)';
  if (q === 'SO') return 'Suroeste (a–d · 1–4)';
  return 'Sureste (e–h · 1–4)';
}

export function pieceAttacksEmptyBoard(
  piece: SlidingOrKnightPiece,
  from: string,
  to: string,
): boolean {
  if (from === to) return false;
  const a = squareCoords(from);
  const b = squareCoords(to);
  const df = Math.abs(a.file - b.file);
  const dr = Math.abs(a.rank - b.rank);
  if (piece === 'n') return (df === 1 && dr === 2) || (df === 2 && dr === 1);
  if (piece === 'b') return df === dr;
  if (piece === 'r') return df === 0 || dr === 0;
  return df === dr || df === 0 || dr === 0;
}

/** Checks attack considering intermediate blockers on `occupiedSquares`. */
export function pieceAttacksWithBlockers(
  piece: SlidingOrKnightPiece,
  from: string,
  to: string,
  occupiedSquares: Set<string>,
): boolean {
  if (!pieceAttacksEmptyBoard(piece, from, to)) return false;
  if (piece === 'n') return true;
  const a = squareCoords(from);
  const b = squareCoords(to);
  const stepF = Math.sign(b.file - a.file);
  const stepR = Math.sign(b.rank - a.rank);
  let f = a.file + stepF;
  let r = a.rank + stepR;
  while (f !== b.file || r !== b.rank) {
    const mid = `${FILES[f]}${RANKS[r]}`;
    if (occupiedSquares.has(mid)) return false;
    f += stepF;
    r += stepR;
  }
  return true;
}

function explainPieceAttackEs(
  piece: SlidingOrKnightPiece,
  from: string,
  to: string,
  attacks: boolean,
): string {
  const a = squareCoords(from);
  const b = squareCoords(to);
  const df = Math.abs(a.file - b.file);
  const dr = Math.abs(a.rank - b.rank);
  const name = PIECE_NAME_ES[piece];
  if (piece === 'n') {
    if (attacks) {
      return `Sí: el ${name.toLowerCase()} salta de ${from} a ${to} (diferencias ${df} y ${dr}, siempre uno y dos).`;
    }
    if (df === 1 && dr === 1) {
      return `No: trampa clásica. De ${from} a ${to} hay uno y uno en diagonal; el caballo necesita uno y dos.`;
    }
    if (isDarkSquare(from) === isDarkSquare(to)) {
      return `No: ${from} y ${to} tienen el mismo color, y el caballo siempre cambia de color al saltar.`;
    }
    return `No: las diferencias entre ${from} y ${to} son ${df} y ${dr}, no uno y dos.`;
  }
  if (piece === 'b') {
    if (attacks) {
      return `Sí: de ${from} a ${to} hay ${df} columnas y ${dr} filas (misma diagonal).`;
    }
    if (isDarkSquare(from) !== isDarkSquare(to)) {
      return `No: filtro de color instantáneo. ${from} y ${to} tienen distinto color; un alfil jamás cambia de color.`;
    }
    return `No: aunque comparten color, de ${from} a ${to} hay ${df} columnas y ${dr} filas (no son iguales).`;
  }
  if (piece === 'r') {
    return attacks
      ? `Sí: ${from} y ${to} comparten la misma ${df === 0 ? `columna ${from[0]}` : `fila ${from[1]}`}.`
      : `No: ${from} y ${to} no están en la misma columna ni en la misma fila.`;
  }
  return attacks
    ? `Sí: la dama une ${from} y ${to} por ${df === dr ? 'diagonal' : df === 0 ? `columna ${from[0]}` : `fila ${from[1]}`}.`
    : `No: ${from} y ${to} no comparten columna, fila ni diagonal.`;
}

// =========================================================================
// BFS PRECALCULADO DE DISTANCIA Y RUTA MÍNIMA DE CABALLO (64 × 64)
// =========================================================================

const KNIGHT_DELTAS = [
  [1, 2],
  [2, 1],
  [-1, 2],
  [-2, 1],
  [1, -2],
  [2, -1],
  [-1, -2],
  [-2, -1],
] as const;

const KNIGHT_DIST: number[][] = Array.from({ length: 64 }, () => Array(64).fill(-1));
const KNIGHT_NEXT: number[][] = Array.from({ length: 64 }, () => Array(64).fill(-1));

function initKnightBfs() {
  if (KNIGHT_DIST[0][0] === 0) return;
  for (let start = 0; start < 64; start++) {
    const dist = KNIGHT_DIST[start];
    const parent = Array(64).fill(-1);
    const queue: number[] = [start];
    dist[start] = 0;
    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++];
      const cf = cur % 8;
      const cr = Math.floor(cur / 8);
      for (const [df, dr] of KNIGHT_DELTAS) {
        const nf = cf + df;
        const nr = cr + dr;
        if (nf < 0 || nf > 7 || nr < 0 || nr > 7) continue;
        const nxt = nr * 8 + nf;
        if (dist[nxt] === -1) {
          dist[nxt] = dist[cur] + 1;
          parent[nxt] = cur;
          queue.push(nxt);
        }
      }
    }
    for (let target = 0; target < 64; target++) {
      if (target === start) {
        KNIGHT_NEXT[start][target] = start;
        continue;
      }
      let step = target;
      while (parent[step] !== -1 && parent[step] !== start) {
        step = parent[step];
      }
      KNIGHT_NEXT[start][target] = step;
    }
  }
}

initKnightBfs();

function sqToIdx(sq: string): number {
  const { file, rank } = squareCoords(sq);
  return rank * 8 + file;
}

export function computeKnightDistanceAndPath(
  from: string,
  to: string,
): { distance: number; path: string[] } {
  initKnightBfs();
  const s = sqToIdx(from);
  const t = sqToIdx(to);
  const distance = KNIGHT_DIST[s][t];
  const path: string[] = [from];
  let cur = s;
  let guard = 0;
  while (cur !== t && guard < 10) {
    cur = KNIGHT_NEXT[cur][t];
    path.push(ALL_SQUARES[cur]);
    guard++;
  }
  return { distance, path };
}

// =========================================================================
// UTILIDADES DE MUESTREO Y PERSISTENCIA
// =========================================================================

function randInt(n: number): number {
  return Math.floor(Math.random() * n);
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[randInt(arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickRandomSquare(exclude?: string): string {
  for (let i = 0; i < 16; i++) {
    const sq = pickRandom(ALL_SQUARES);
    if (sq !== exclude) return sq;
  }
  return ALL_SQUARES[0];
}

export function getVisDrillChunkId(drillId: VisDrillId): string {
  return `visdrill:${drillId}`;
}

export function getVisDrillMeta(drillId: VisDrillId): VisDrillMeta {
  return VIS_DRILL_CATALOG.find((d) => d.id === drillId) ?? VIS_DRILL_CATALOG[0];
}

export function computeDrillMedal(drillId: VisDrillId, score: number): 0 | 1 | 2 | 3 {
  const [bronze, silver, gold] = getVisDrillMeta(drillId).medals;
  if (score >= gold) return 3;
  if (score >= silver) return 2;
  if (score >= bronze) return 1;
  return 0;
}

export function extractVisDrillStats(
  progressMap: Map<string, ChunkProgress>,
  drillId: VisDrillId,
): VisDrillStats {
  const p = progressMap.get(getVisDrillChunkId(drillId));
  if (!p) {
    return { bestScore: 0, bestStreak: 0, sessions: 0, medalTier: 0 };
  }
  const bestScore = Math.max(0, p.intervalDays ?? 0);
  const bestStreak = Math.max(0, p.consecutiveDays ?? 0);
  const sessions = Math.max(0, p.repetitions ?? 0);
  const medalTier = computeDrillMedal(drillId, bestScore);
  return { bestScore, bestStreak, sessions, medalTier };
}

// =========================================================================
// GENERADORES INDIVIDUALES DE LOS 10 EJERCICIOS INFINITOS
// =========================================================================

function genSquareColor(opts: VisDrillOptions): VisDrillQuestion {
  const mistakes = (opts.recentMistakeKeys ?? []).filter((k) => ALL_SQUARES.includes(k));
  let sq: string;
  if (mistakes.length > 0 && Math.random() < 0.25) {
    sq = pickRandom(mistakes);
  } else {
    sq = pickRandomSquare(opts.excludeKey);
  }
  const dark = isDarkSquare(sq);
  return {
    key: sq,
    drillId: 'square-color',
    promptTitle: '¿De qué color es esta casilla?',
    promptHighlight: sq,
    spokenPrompt: `Casilla ${squareToSpokenEs(sq)}. ¿Clara u oscura?`,
    spokenAnswer: dark ? 'Oscura' : 'Clara',
    explanation: explainSquareColorEs(sq),
    inputKind: 'binary',
    choices: [
      { id: 'light', label: 'CLARA', tone: 'light' },
      { id: 'dark', label: 'OSCURA', tone: 'dark' },
    ],
    correctChoiceId: dark ? 'dark' : 'light',
    miniBoardPieces: [],
    miniBoardHighlightSquares: [{ square: sq, tone: dark ? 'blue' : 'amber' }],
  };
}

function genSameColor(opts: VisDrillOptions): VisDrillQuestion {
  const wantSame = Math.random() < 0.5;
  let a = pickRandomSquare();
  let b = pickRandomSquare(a);
  for (let i = 0; i < 40; i++) {
    if (a !== b && (isDarkSquare(a) === isDarkSquare(b)) === wantSame) {
      const k = `${a}-${b}`;
      if (k !== opts.excludeKey) break;
    }
    a = pickRandomSquare();
    b = pickRandomSquare(a);
  }
  const same = isDarkSquare(a) === isDarkSquare(b);
  const ca = isDarkSquare(a) ? 'oscura' : 'clara';
  const cb = isDarkSquare(b) ? 'oscura' : 'clara';
  return {
    key: `${a}-${b}`,
    drillId: 'same-color',
    promptTitle: '¿Comparten el mismo color?',
    promptHighlight: `${a} · ${b}`,
    spokenPrompt: `¿${squareToSpokenEs(a)} y ${squareToSpokenEs(b)} tienen el mismo color?`,
    spokenAnswer: same ? 'Sí, mismo color' : 'No, distinto color',
    explanation: `${a} es ${ca} y ${b} es ${cb}. ${same ? 'Ambas coinciden.' : 'Son de distinto color.'}`,
    inputKind: 'binary',
    choices: [
      { id: 'yes', label: 'SÍ', sublabel: 'Mismo color', tone: 'yes' },
      { id: 'no', label: 'NO', sublabel: 'Distinto color', tone: 'no' },
    ],
    correctChoiceId: same ? 'yes' : 'no',
    miniBoardPieces: [],
    miniBoardHighlightSquares: [
      { square: a, tone: isDarkSquare(a) ? 'blue' : 'amber' },
      { square: b, tone: isDarkSquare(b) ? 'blue' : 'amber' },
    ],
  };
}

function genQuadrants(opts: VisDrillOptions): VisDrillQuestion {
  const sq = pickRandomSquare(opts.excludeKey);
  const q = getQuadrant(sq);
  return {
    key: sq,
    drillId: 'quadrants',
    promptTitle: '¿En qué cuadrante está?',
    promptHighlight: sq,
    spokenPrompt: `Casilla ${squareToSpokenEs(sq)}. ¿Qué cuadrante?`,
    spokenAnswer: quadrantLabelEs(q).split(' (')[0],
    explanation: `${sq} pertenece al cuadrante ${quadrantLabelEs(q)}.`,
    inputKind: 'quad',
    choices: [
      { id: 'NO', label: 'NO', sublabel: 'a–d · 5–8', tone: 'neutral' },
      { id: 'NE', label: 'NE', sublabel: 'e–h · 5–8', tone: 'neutral' },
      { id: 'SO', label: 'SO', sublabel: 'a–d · 1–4', tone: 'neutral' },
      { id: 'SE', label: 'SE', sublabel: 'e–h · 1–4', tone: 'neutral' },
    ],
    correctChoiceId: q,
    miniBoardPieces: [],
    miniBoardHighlightSquares: [{ square: sq, tone: 'green' }],
  };
}

function genCoordinates(opts: VisDrillOptions): VisDrillQuestion {
  const orientation = opts.orientation ?? 'w';
  const sq = pickRandomSquare(opts.excludeKey);
  return {
    key: `${orientation}:${sq}`,
    drillId: 'coordinates',
    promptTitle: `Pulsa la casilla (${orientation === 'w' ? 'Blancas' : 'Negras'})`,
    promptHighlight: sq,
    spokenPrompt: `Toca ${squareToSpokenEs(sq)}.`,
    spokenAnswer: sq,
    explanation: `${sq}: columna ${sq[0]}, fila ${sq[1]} (${isDarkSquare(sq) ? 'oscura' : 'clara'}).`,
    inputKind: 'board_tap',
    targetSquare: sq,
    previewOrientation: orientation,
  };
}

function genPieceAttack(opts: VisDrillOptions): VisDrillQuestion {
  const filter = opts.pieceFilter ?? 'mix';
  const piece: SlidingOrKnightPiece =
    filter === 'mix' ? pickRandom(['b', 'n', 'r', 'q'] as const) : filter;
  const wantAttack = Math.random() < 0.5;
  let from = pickRandomSquare();
  let to = pickRandomSquare(from);

  for (let i = 0; i < 120; i++) {
    // Inject classic knight 1x1 diagonal trap occasionally when wantAttack is false
    if (!wantAttack && piece === 'n' && i === 0 && Math.random() < 0.35) {
      const f = 1 + randInt(6);
      const r = 1 + randInt(6);
      const df = Math.random() < 0.5 ? 1 : -1;
      const dr = Math.random() < 0.5 ? 1 : -1;
      from = `${FILES[f]}${RANKS[r]}`;
      to = `${FILES[f + df]}${RANKS[r + dr]}`;
      break;
    }
    const candFrom = pickRandomSquare();
    const candTo = pickRandomSquare(candFrom);
    if (pieceAttacksEmptyBoard(piece, candFrom, candTo) === wantAttack) {
      from = candFrom;
      to = candTo;
      if (`${piece}:${from}:${to}` !== opts.excludeKey) break;
    }
  }

  const attacks = pieceAttacksEmptyBoard(piece, from, to);
  const name = PIECE_NAME_ES[piece];
  return {
    key: `${piece}:${from}:${to}`,
    drillId: 'piece-attack',
    promptTitle: `¿El ${name.toLowerCase()} en ${from} ataca ${to}?`,
    promptHighlight: `${name} ${from} → ${to}`,
    spokenPrompt: `${name} en ${squareToSpokenEs(from)}. ¿Ataca ${squareToSpokenEs(to)}?`,
    spokenAnswer: attacks ? 'Sí ataca' : 'No ataca',
    explanation: explainPieceAttackEs(piece, from, to, attacks),
    inputKind: 'binary',
    choices: [
      { id: 'yes', label: 'SÍ', sublabel: 'Ataca', tone: 'yes' },
      { id: 'no', label: 'NO', sublabel: 'No ataca', tone: 'no' },
    ],
    correctChoiceId: attacks ? 'yes' : 'no',
    miniBoardPieces: [{ square: from, piece, color: 'w' }],
    miniBoardHighlightSquares: [
      { square: from, tone: 'blue' },
      { square: to, tone: attacks ? 'green' : 'red' },
    ],
  };
}

function genKnightDistance(opts: VisDrillOptions): VisDrillQuestion {
  // Balance buckets 1, 2, 3, and 4+ equally so learner faces neighborhood traps & long routes
  const bucket = pickRandom([1, 2, 3, 4] as const);
  let from = 'd4';
  let to = 'f5';
  let dist = 1;
  let path: string[] = ['d4', 'f5'];

  for (let i = 0; i < 160; i++) {
    const a = pickRandomSquare();
    const b = pickRandomSquare(a);
    const res = computeKnightDistanceAndPath(a, b);
    const match = bucket === 4 ? res.distance >= 4 : res.distance === bucket;
    if (match && `${a}-${b}` !== opts.excludeKey) {
      from = a;
      to = b;
      dist = res.distance;
      path = res.path;
      break;
    }
  }

  const correctBucket = dist >= 4 ? '4+' : String(dist);
  const sameColor = isDarkSquare(from) === isDarkSquare(to);
  return {
    key: `${from}-${to}`,
    drillId: 'knight-distance',
    promptTitle: '¿Cuántos saltos mínimos de caballo?',
    promptHighlight: `${from} → ${to}`,
    promptSubtext: 'En tablero vacío',
    spokenPrompt: `Caballo de ${squareToSpokenEs(from)} a ${squareToSpokenEs(to)}. ¿Cuántos saltos mínimos?`,
    spokenAnswer: `${dist} ${dist === 1 ? 'salto' : 'saltos'}`,
    explanation: `Mínimo exacto: ${dist} ${dist === 1 ? 'salto' : 'saltos'} (${path.join(' → ')}). Paridad: ${sameColor ? 'mismo color → número par' : 'distinto color → número impar'}.`,
    inputKind: 'quad',
    choices: [
      { id: '1', label: '1 salto', tone: 'neutral' },
      { id: '2', label: '2 saltos', tone: 'neutral' },
      { id: '3', label: '3 saltos', tone: 'neutral' },
      { id: '4+', label: '4+ saltos', tone: 'neutral' },
    ],
    correctChoiceId: correctBucket,
    miniBoardPieces: [{ square: from, piece: 'n', color: 'w' }],
    miniBoardHighlightSquares: [
      { square: from, tone: 'blue' },
      { square: to, tone: 'green' },
    ],
    miniBoardPath: path,
  };
}

function genAttackRelations(opts: VisDrillOptions): VisDrillQuestion {
  const wantHit = Math.random() < 0.5;
  const piecePool: SlidingOrKnightPiece[] = ['b', 'n', 'r', 'q'];
  let chosen: Array<{ piece: SlidingOrKnightPiece; square: string }> = [];
  let hits: string[] = [];

  for (let attempt = 0; attempt < 200; attempt++) {
    const used = new Set<string>();
    const triple: Array<{ piece: SlidingOrKnightPiece; square: string }> = [];
    for (let k = 0; k < 3; k++) {
      const sq = pickRandomSquare();
      if (used.has(sq)) continue;
      used.add(sq);
      triple.push({ piece: pickRandom(piecePool), square: sq });
    }
    if (triple.length < 3) continue;
    const found: string[] = [];
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (i === j) continue;
        if (pieceAttacksWithBlockers(triple[i].piece, triple[i].square, triple[j].square, used)) {
          found.push(
            `${PIECE_NAME_ES[triple[i].piece]} ${triple[i].square} ataca ${PIECE_NAME_ES[triple[j].piece].toLowerCase()} ${triple[j].square}`,
          );
        }
      }
    }
    const key = triple.map((x) => `${x.piece}${x.square}`).sort().join('|');
    if ((found.length > 0) === wantHit && key !== opts.excludeKey) {
      chosen = triple;
      hits = found;
      break;
    }
  }

  if (chosen.length < 3) {
    chosen = [
      { piece: 'b', square: 'c4' },
      { piece: 'n', square: 'e5' },
      { piece: 'r', square: 'a7' },
    ];
    hits = [];
  }

  const hasAttack = hits.length > 0;
  const displayList = chosen.map((c) => `${PIECE_NAME_ES[c.piece]} ${c.square}`).join(' · ');
  const spokenList = chosen
    .map((c) => `${PIECE_NAME_ES[c.piece]} en ${squareToSpokenEs(c.square)}`)
    .join(', ');
  const key = chosen.map((x) => `${x.piece}${x.square}`).sort().join('|');

  return {
    key,
    drillId: 'attack-relations',
    promptTitle: 'Sin mirar: ¿alguna pieza ataca a otra?',
    promptHighlight: displayList,
    promptSubtext: 'Ten en cuenta los bloqueos entre las 3 piezas',
    spokenPrompt: `Tres piezas: ${spokenList}. ¿Alguna ataca a otra?`,
    spokenAnswer: hasAttack ? 'Sí hay ataque' : 'No hay ataque',
    explanation: hasAttack
      ? `Sí: ${hits.slice(0, 2).join('; ')}.`
      : 'No: ninguna de las tres piezas apunta sin bloqueo a otra.',
    inputKind: 'binary',
    choices: [
      { id: 'yes', label: 'SÍ', sublabel: 'Hay ataque', tone: 'yes' },
      { id: 'no', label: 'NO', sublabel: 'Sin ataques', tone: 'no' },
    ],
    correctChoiceId: hasAttack ? 'yes' : 'no',
    miniBoardPieces: chosen.map((c, idx) => ({
      square: c.square,
      piece: c.piece,
      color: idx === 0 ? 'w' : 'b',
    })),
    miniBoardHighlightSquares: chosen.map((c, idx) => ({
      square: c.square,
      tone: idx === 0 ? 'blue' : hasAttack ? 'red' : 'green',
    })),
  };
}

function countPiecesInFen(fen: string): number {
  const board = fen.split(' ')[0];
  let n = 0;
  for (const ch of board) {
    if (/[pnbrqkPNBRQK]/.test(ch)) n++;
  }
  return n;
}

function listOccupiedPieces(chess: Chess): Array<{ square: string; type: 'k' | 'q' | 'r' | 'b' | 'n' | 'p'; color: PieceColor }> {
  const res: Array<{ square: string; type: 'k' | 'q' | 'r' | 'b' | 'n' | 'p'; color: PieceColor }> = [];
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f];
      if (!p) continue;
      res.push({
        square: `${FILES[f]}${8 - r}`,
        type: p.type,
        color: p.color,
      });
    }
  }
  return res;
}

function describePieceEs(type: 'k' | 'q' | 'r' | 'b' | 'n' | 'p', color: PieceColor): string {
  const base = PIECE_NAME_ES[type];
  if (type === 'q' || type === 'r') {
    return `${base} ${color === 'w' ? 'blanca' : 'negra'}`;
  }
  return `${base} ${color === 'w' ? 'blanco' : 'negro'}`;
}

function genPositionMemory(opts: VisDrillOptions): VisDrillQuestion {
  const tier = opts.memoryTier ?? 'light';
  const [minP, maxP] =
    tier === 'light' ? [4, 12] : tier === 'medium' ? [13, 22] : [23, 32];

  let pickedFen = '';
  let pickedLabel = '';
  let pickedKey = '';
  const puzzlePool = opts.extraPuzzles && opts.extraPuzzles.length > 0 ? opts.extraPuzzles : BUNDLED_LICHESS_PUZZLES;

  for (let tries = 0; tries < 25; tries++) {
    if (tier === 'full' && ALL_OPENING_LINES.length > 0) {
      const line = pickRandom(ALL_OPENING_LINES);
      const maxPly = Math.max(4, Math.min(line.plies.length, 16));
      const targetPly = 4 + randInt(maxPly - 3);
      const c = new Chess();
      for (let i = 0; i < targetPly; i++) {
        c.move(line.plies[i].san);
      }
      const cnt = countPiecesInFen(c.fen());
      if (cnt >= minP && cnt <= maxP && c.fen() !== opts.excludeKey) {
        pickedFen = c.fen();
        pickedLabel = `${line.name} (jug. ${Math.ceil(targetPly / 2)})`;
        pickedKey = pickedFen;
        break;
      }
    } else {
      const puz =
        opts.puzzlePack && tries < 18
          ? sampleRandomPuzzleFromPack(opts.puzzlePack)
          : pickRandom(puzzlePool);
      if (!puz) continue;
      const cnt = countPiecesInFen(puz.fen);
      if (cnt >= minP && cnt <= maxP && puz.id !== opts.excludeKey) {
        pickedFen = puz.fen;
        pickedLabel = `Posición real · ${cnt} piezas`;
        pickedKey = puz.id;
        break;
      }
    }
  }

  if (!pickedFen) {
    const fallback = pickRandom(puzzlePool);
    pickedFen = fallback?.fen ?? new Chess().fen();
    pickedLabel = 'Posición real';
    pickedKey = fallback?.id ?? pickedFen;
  }

  const chess = new Chess(pickedFen);
  const occupied = listOccupiedPieces(chess);
  const orientation: PieceColor = chess.turn();
  const askPieceAtSquare = Math.random() < 0.55;

  if (askPieceAtSquare) {
    const nonPawns = occupied.filter((x) => x.type !== 'p');
    const target = pickRandom(nonPawns.length > 0 ? nonPawns : occupied);
    const correctLabel = describePieceEs(target.type, target.color);
    const distractors = new Set<string>([correctLabel]);
    const allLabels = [
      'Rey blanco',
      'Rey negro',
      'Dama blanca',
      'Dama negra',
      'Torre blanca',
      'Torre negra',
      'Alfil blanco',
      'Alfil negro',
      'Caballo blanco',
      'Caballo negro',
      'Peón blanco',
      'Peón negro',
      'Casilla vacía',
    ];
    for (const candidate of shuffle(allLabels)) {
      if (distractors.size >= 4) break;
      distractors.add(candidate);
    }
    const choices: VisDrillChoice[] = shuffle(Array.from(distractors)).map((lbl) => ({
      id: lbl,
      label: lbl,
      tone: 'neutral',
    }));

    return {
      key: pickedKey,
      drillId: 'position-memory',
      promptTitle: `¿Qué pieza estaba en ${target.square}?`,
      promptHighlight: target.square,
      promptSubtext: pickedLabel,
      spokenPrompt: `¿Qué pieza estaba en ${squareToSpokenEs(target.square)}?`,
      spokenAnswer: correctLabel,
      explanation: `En ${target.square} estaba: ${correctLabel}.`,
      inputKind: 'quad',
      choices,
      correctChoiceId: correctLabel,
      previewFen: pickedFen,
      previewOrientation: orientation,
      previewHighlights: [{ square: target.square, brush: 'green' }],
      memorizeSeconds: tier === 'light' ? 8 : tier === 'medium' ? 12 : 15,
    };
  }

  // Ask WHERE a unique piece (King / Queen / etc.) stood
  const counts = new Map<string, number>();
  for (const p of occupied) {
    const k = `${p.color}${p.type}`;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const uniques = occupied.filter((p) => counts.get(`${p.color}${p.type}`) === 1);
  const target = pickRandom(uniques.length > 0 ? uniques : occupied);
  const targetDesc = describePieceEs(target.type, target.color);

  const wrongSquares: string[] = [];
  for (let i = 0; i < 60 && wrongSquares.length < 3; i++) {
    const cand = pickRandomSquare(target.square);
    if (!wrongSquares.includes(cand)) wrongSquares.push(cand);
  }
  const choices: VisDrillChoice[] = shuffle([target.square, ...wrongSquares]).map((sq) => ({
    id: sq,
    label: sq,
    sublabel: isDarkSquare(sq) ? 'Oscura' : 'Clara',
    tone: 'neutral',
  }));

  return {
    key: pickedKey,
    drillId: 'position-memory',
    promptTitle: `¿Dónde estaba el/la ${targetDesc}?`,
    promptHighlight: targetDesc,
    promptSubtext: pickedLabel,
    spokenPrompt: `¿En qué casilla estaba ${targetDesc}?`,
    spokenAnswer: squareToSpokenEs(target.square),
    explanation: `${targetDesc} estaba en ${target.square}.`,
    inputKind: 'quad',
    choices,
    correctChoiceId: target.square,
    previewFen: pickedFen,
    previewOrientation: orientation,
    previewHighlights: [{ square: target.square, brush: 'green' }],
    memorizeSeconds: tier === 'light' ? 8 : tier === 'medium' ? 12 : 15,
  };
}

function genMoveSequence(opts: VisDrillOptions): VisDrillQuestion {
  const depth = opts.sequencePlies ?? 6;
  const line = pickRandom(ALL_OPENING_LINES);
  const take = Math.min(depth, line.plies.length);

  const chess = new Chess();
  const graveyard: Array<{ type: 'p' | 'n' | 'b' | 'r' | 'q'; color: PieceColor; square: string }> = [];
  const movesEs: string[] = [];
  const spokenParts: string[] = [];

  for (let i = 0; i < take; i++) {
    const mv = chess.move(line.plies[i].san);
    if (!mv) break;
    const sanEs = toSpanishSan(mv.san);
    const num = Math.floor(i / 2) + 1;
    movesEs.push(i % 2 === 0 ? `${num}. ${sanEs}` : sanEs);
    spokenParts.push(
      `${i % 2 === 0 ? `Jugada ${num}, blancas` : 'negras'} ${sanToSpokenSpanish(mv.san)}`,
    );
    if (mv.captured) {
      graveyard.push({
        type: mv.captured as 'p' | 'n' | 'b' | 'r' | 'q',
        color: mv.color === 'w' ? 'b' : 'w',
        square: mv.to,
      });
    }
  }

  const finalFen = chess.fen();
  const occupied = listOccupiedPieces(chess);
  const askGraveyard = graveyard.length > 0 && Math.random() < 0.45;
  const key = `${line.id}:${take}`;

  if (askGraveyard) {
    const capCount = graveyard.length;
    const capSummary = graveyard
      .map((g) => `${PIECE_PLURAL_ES[g.type]} ${g.color === 'w' ? 'blanco' : 'negro'} en ${g.square}`)
      .join(', ');
    const optsNum = shuffle([
      capCount,
      Math.max(0, capCount - 1),
      capCount + 1,
      capCount + 2,
    ]).filter((v, idx, arr) => arr.indexOf(v) === idx);
    while (optsNum.length < 4) optsNum.push(optsNum.length + capCount);
    const choices: VisDrillChoice[] = shuffle(optsNum.slice(0, 4)).map((n) => ({
      id: String(n),
      label: n === 1 ? '1 pieza' : `${n} piezas`,
      tone: 'neutral',
    }));
    return {
      key,
      drillId: 'move-sequence',
      promptTitle: '¿Cuántas piezas hay en el cementerio?',
      promptHighlight: `${take} semijugadas`,
      promptSubtext: 'Incluyendo peones capturados',
      spokenPrompt: `Sigue la secuencia. ${spokenParts.join('. ')}. ¿Cuántas piezas fueron capturadas en total?`,
      spokenAnswer: `${capCount} ${capCount === 1 ? 'pieza' : 'piezas'}`,
      explanation: `En el cementerio hay ${capCount}: ${capSummary}.`,
      inputKind: 'quad',
      choices,
      correctChoiceId: String(capCount),
      previewFen: finalFen,
      previewOrientation: line.color,
      sequenceMovesEs: movesEs,
      sequenceLabel: line.shortName,
    };
  }

  // Ask what piece sits on a square touched recently in the sequence
  const recentSqCandidates = occupied.filter((p) => p.type !== 'k');
  const target = pickRandom(recentSqCandidates.length > 0 ? recentSqCandidates : occupied);
  const correctLabel = describePieceEs(target.type, target.color);
  const poolLabels = [
    'Peón blanco',
    'Peón negro',
    'Caballo blanco',
    'Caballo negro',
    'Alfil blanco',
    'Alfil negro',
    'Torre blanca',
    'Torre negra',
    'Dama blanca',
    'Dama negra',
    'Casilla vacía',
  ];
  const optsSet = new Set<string>([correctLabel]);
  for (const lbl of shuffle(poolLabels)) {
    if (optsSet.size >= 4) break;
    optsSet.add(lbl);
  }
  const choices: VisDrillChoice[] = shuffle(Array.from(optsSet)).map((lbl) => ({
    id: lbl,
    label: lbl,
    tone: 'neutral',
  }));

  return {
    key,
    drillId: 'move-sequence',
    promptTitle: `Tras la secuencia, ¿qué hay en ${target.square}?`,
    promptHighlight: target.square,
    promptSubtext: `${take} semijugadas · ${line.shortName}`,
    spokenPrompt: `Sigue la secuencia. ${spokenParts.join('. ')}. ¿Qué pieza ocupa ${squareToSpokenEs(target.square)}?`,
    spokenAnswer: correctLabel,
    explanation: `Al final de la secuencia en ${target.square} está: ${correctLabel}.`,
    inputKind: 'quad',
    choices,
    correctChoiceId: correctLabel,
    previewFen: finalFen,
    previewOrientation: line.color,
    previewHighlights: [{ square: target.square, brush: 'green' }],
    sequenceMovesEs: movesEs,
    sequenceLabel: line.shortName,
  };
}

function genBlindTactic(opts: VisDrillOptions): VisDrillQuestion {
  const puzzlePool = opts.extraPuzzles && opts.extraPuzzles.length > 0 ? opts.extraPuzzles : BUNDLED_LICHESS_PUZZLES;
  let puz: LichessPuzzle | null = null;
  let setupMove: ReturnType<Chess['move']> | null = null;
  let solMove: ReturnType<Chess['move']> | null = null;
  let solUci = '';

  for (let tries = 0; tries < 20; tries++) {
    const candidate =
      (opts.puzzlePack ? sampleRandomPuzzleFromPack(opts.puzzlePack, opts.excludeKey) : null) ??
      pickRandom(puzzlePool);
    if (!candidate || candidate.solution.length === 0) continue;

    try {
      const probe = new Chess(candidate.fen);
      const legalCount = probe.moves().length;
      if (legalCount < 4) continue;

      const preChess = new Chess(candidate.preSetupFen);
      const sm = preChess.move({
        from: candidate.setupUci.slice(0, 2),
        to: candidate.setupUci.slice(2, 4),
        promotion:
          candidate.setupUci.length === 5
            ? (candidate.setupUci[4] as 'q' | 'r' | 'b' | 'n')
            : undefined,
      });

      const curChess = new Chess(candidate.fen);
      const sUci = candidate.solution[0];
      const sol = curChess.move({
        from: sUci.slice(0, 2),
        to: sUci.slice(2, 4),
        promotion: sUci.length === 5 ? (sUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });

      if (sm && sol) {
        puz = candidate;
        setupMove = sm;
        solMove = sol;
        solUci = sUci;
        break;
      }
    } catch {
      continue;
    }
  }

  if (!puz || !solMove) {
    return genSquareColor(opts);
  }

  const solverColor = new Chess(puz.fen).turn();
  const setupSanEs = setupMove ? toSpanishSan(setupMove.san) : puz.setupUci;
  const setupSpoken = setupMove ? sanToSpokenSpanish(setupMove.san) : puz.setupUci;
  const solSanEs = toSpanishSan(solMove.san);

  // Pick 3 realistic legal distractors (prefer checks & captures!)
  const probe = new Chess(puz.fen);
  const allLegal = probe.moves({ verbose: true });
  const others = allLegal.filter((m) => m.san !== solMove.san);
  const scored = others.sort((a, b) => {
    const score = (m: typeof a) =>
      (m.san.includes('+') || m.san.includes('#') ? 4 : 0) +
      (m.captured ? 3 : 0) +
      Math.random() * 2;
    return score(b) - score(a);
  });

  const chosenDistractors: string[] = [];
  const seenSan = new Set<string>([solSanEs]);
  for (const m of scored) {
    if (chosenDistractors.length >= 3) break;
    const es = toSpanishSan(m.san);
    if (seenSan.has(es)) continue;
    seenSan.add(es);
    chosenDistractors.push(es);
  }

  const choices: VisDrillChoice[] = shuffle([solSanEs, ...chosenDistractors]).map((sanEs) => ({
    id: sanEs,
    label: sanEs,
    tone: 'neutral',
  }));

  return {
    key: puz.id,
    drillId: 'blind-tactic',
    promptTitle: `El rival juega ${setupSanEs}. ¿Cuál es tu mejor respuesta?`,
    promptHighlight: `Tras ${setupSanEs}`,
    promptSubtext: `Juegan ${solverColor === 'w' ? 'Blancas' : 'Negras'} · Elo ~${puz.rating}`,
    spokenPrompt: `El rival juega ${setupSpoken}. ¿Cuál es tu mejor jugada?`,
    spokenAnswer: sanToSpokenSpanish(solMove.san),
    explanation: `La jugada ganadora tras ${setupSanEs} es ${solSanEs}.`,
    inputKind: 'quad',
    choices,
    correctChoiceId: solSanEs,
    previewFen: puz.fen,
    previewOrientation: solverColor,
    previewLastMove: [puz.setupUci.slice(0, 2) as Square, puz.setupUci.slice(2, 4) as Square],
    previewArrows: [{ from: solUci.slice(0, 2), to: solUci.slice(2, 4), brush: 'green' }],
    memorizeSeconds: 10,
  };
}

export function generateVisDrillQuestion(
  drillId: VisDrillId,
  opts: VisDrillOptions = {},
): VisDrillQuestion {
  switch (drillId) {
    case 'square-color':
      return genSquareColor(opts);
    case 'same-color':
      return genSameColor(opts);
    case 'quadrants':
      return genQuadrants(opts);
    case 'coordinates':
      return genCoordinates(opts);
    case 'piece-attack':
      return genPieceAttack(opts);
    case 'knight-distance':
      return genKnightDistance(opts);
    case 'attack-relations':
      return genAttackRelations(opts);
    case 'position-memory':
      return genPositionMemory(opts);
    case 'move-sequence':
      return genMoveSequence(opts);
    case 'blind-tactic':
      return genBlindTactic(opts);
  }
}
