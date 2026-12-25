import { Chess } from 'chess.js';
import rawPuzzles from './lichessPuzzles.json';
import type { LichessPuzzle } from '../types/chess';

export const BUNDLED_LICHESS_PUZZLES: LichessPuzzle[] = rawPuzzles as LichessPuzzle[];

export interface PuzzleThemeFilter {
  key: string;
  label: string;
  description: string;
  lichessAngle: string;
}

export const PUZZLE_THEME_FILTERS: PuzzleThemeFilter[] = [
  { key: 'mix', label: 'Todos mezclados', description: 'Mezcla real de todos los motivos tácticos (como Lichess)', lichessAngle: 'mix' },
  { key: 'Caro-Kann_Defense', label: 'Defensa Caro-Kann', description: 'Tácticas reales surgidas de partidas con la Caro-Kann', lichessAngle: 'Caro-Kann_Defense' },
  { key: 'mateIn1', label: 'Mate en 1', description: 'Encuentra el jaque mate inmediato', lichessAngle: 'mateIn1' },
  { key: 'mateIn2', label: 'Mate en 2', description: 'Remata al rey enemigo en dos jugadas exactas', lichessAngle: 'mateIn2' },
  { key: 'fork', label: 'Horquilla / Doble', description: 'Ataca dos piezas a la vez para ganar material', lichessAngle: 'fork' },
  { key: 'pin', label: 'Clavada', description: 'Inmoviliza y explota piezas clavadas', lichessAngle: 'pin' },
  { key: 'discoveredAttack', label: 'Ataque descubierto', description: 'Abre líneas ocultas con consecuencias decisivas', lichessAngle: 'discoveredAttack' },
  { key: 'sacrifice', label: 'Sacrificio', description: 'Entrega material para ganar ventaja decisiva o mate', lichessAngle: 'sacrifice' },
  { key: 'backRankMate', label: 'Mate del pasillo', description: 'Castiga al rey atrapado en la última fila', lichessAngle: 'backRankMate' },
  { key: 'deflection', label: 'Desviación', description: 'Aparta a una pieza clave de su labor defensiva', lichessAngle: 'deflection' },
  { key: 'skewer', label: 'Rayos X / Enfilada', description: 'Ataca a través de una pieza valiosa a la que está detrás', lichessAngle: 'skewer' },
  { key: 'attraction', label: 'Atracción', description: 'Atrae a una pieza rival a una casilla fatal', lichessAngle: 'attraction' },
  { key: 'hangingPiece', label: 'Pieza indefensa', description: 'Detecta y captura piezas sin defensa', lichessAngle: 'hangingPiece' },
  { key: 'endgame', label: 'Finales', description: 'Táctica y cálculo preciso en el final', lichessAngle: 'endgame' },
];

const THEME_LABELS_ES: Record<string, string> = {
  mateIn1: 'Mate en 1',
  mateIn2: 'Mate en 2',
  mateIn3: 'Mate en 3',
  mateIn4: 'Mate en 4',
  mate: 'Jaque mate',
  fork: 'Horquilla / Doble',
  pin: 'Clavada',
  discoveredAttack: 'Ataque descubierto',
  sacrifice: 'Sacrificio',
  backRankMate: 'Mate del pasillo',
  deflection: 'Desviación',
  skewer: 'Enfilada / Rayos X',
  attraction: 'Atracción',
  hangingPiece: 'Pieza indefensa',
  endgame: 'Final',
  middlegame: 'Medio juego',
  opening: 'Apertura',
  short: 'Corto',
  long: 'Largo',
  veryLong: 'Muy largo',
  oneMove: 'Una jugada',
  crushing: 'Aplastante',
  advantage: 'Ventaja',
  equality: 'Igualdad',
  rookEndgame: 'Final de torres',
  pawnEndgame: 'Final de peones',
  bishopEndgame: 'Final de alfiles',
  knightEndgame: 'Final de caballos',
  queenEndgame: 'Final de damas',
  kingsideAttack: 'Ataque al flanco de rey',
  queensideAttack: 'Ataque al flanco de dama',
  promotion: 'Coronación',
  advancedPawn: 'Peón avanzado',
  trappedPiece: 'Pieza atrapada',
  exposedKing: 'Rey expuesto',
  doubleCheck: 'Jaque doble',
  smotheredMate: 'Mate de la coz',
  clearance: 'Despeje',
  interference: 'Interferencia',
  zugzwang: 'Zugzwang',
  quietMove: 'Jugada tranquila',
  intermezzo: 'Jugada intermedia',
  xRayAttack: 'Ataque de rayos X',
  'Caro-Kann_Defense': 'Defensa Caro-Kann',
};

export function translateLichessTheme(themeKey: string): string {
  return THEME_LABELS_ES[themeKey] ?? themeKey.replace(/_/g, ' ');
}

/**
 * Deterministically converts a live Lichess API puzzle payload into our verified LichessPuzzle format.
 */
export function parseLichessApiPuzzle(
  payload: {
    game?: {
      id?: string;
      pgn?: string;
      players?: Array<{ name?: string; color?: string }>;
    };
    puzzle?: {
      id?: string;
      rating?: number;
      initialPly?: number;
      solution?: string[];
      themes?: string[];
    };
  },
  extraTheme?: string,
): LichessPuzzle | null {
  const p = payload.puzzle;
  const g = payload.game;
  if (!p?.id || !p.solution?.length || !g?.pgn || typeof p.initialPly !== 'number') return null;

  try {
    const chess = new Chess();
    const tokens = g.pgn.trim().split(/\s+/);
    if (tokens.length <= p.initialPly) return null;

    for (let i = 0; i < p.initialPly; i++) {
      if (!chess.move(tokens[i])) return null;
    }
    const preSetupFen = chess.fen();

    const setupMv = chess.move(tokens[p.initialPly]);
    if (!setupMv) return null;
    const setupUci = `${setupMv.from}${setupMv.to}${setupMv.promotion ?? ''}`;
    const startFen = chess.fen();

    // Strict verification of every move in solution
    const verify = new Chess(startFen);
    for (const uci of p.solution) {
      const mv = verify.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });
      if (!mv) return null;
    }

    const whitePlayer = g.players?.find((pl) => pl.color === 'white')?.name ?? 'Blancas';
    const blackPlayer = g.players?.find((pl) => pl.color === 'black')?.name ?? 'Negras';
    const themes = Array.from(
      new Set([...(p.themes ?? []), ...(extraTheme && extraTheme !== 'mix' ? [extraTheme] : [])]),
    );

    return {
      id: p.id,
      gameId: g.id ?? p.id,
      rating: p.rating ?? 1500,
      preSetupFen,
      setupUci,
      fen: startFen,
      solution: p.solution,
      themes,
      whiteName: whitePlayer,
      blackName: blackPlayer,
    };
  } catch {
    return null;
  }
}

/**
 * Selects the next Lichess puzzle matching theme filter and closest to user's current rating,
 * avoiding recently solved IDs.
 */
export function pickNextLichessPuzzle(params: {
  pool: LichessPuzzle[];
  themeKey: string;
  userRating: number;
  excludeIds: Set<string>;
}): LichessPuzzle | null {
  const { pool, themeKey, userRating, excludeIds } = params;
  const matching =
    themeKey === 'mix'
      ? pool
      : pool.filter((p) => p.themes.includes(themeKey));

  const candidates = matching.length > 0 ? matching : pool;
  if (candidates.length === 0) return null;

  const unseen = candidates.filter((p) => !excludeIds.has(p.id));
  const activePool = unseen.length > 0 ? unseen : candidates;

  // Pick randomly among the 6 closest puzzles to user's puzzle rating (authentic Lichess matchmaking!)
  const sorted = [...activePool].sort(
    (a, b) => Math.abs(a.rating - userRating) - Math.abs(b.rating - userRating),
  );
  const topSlice = sorted.slice(0, Math.min(6, sorted.length));
  return topSlice[Math.floor(Math.random() * topSlice.length)];
}
