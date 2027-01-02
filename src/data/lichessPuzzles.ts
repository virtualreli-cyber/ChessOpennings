import { Chess } from 'chess.js';
import rawPuzzles from './lichessPuzzles.json';
import type { LichessPuzzle } from '../types/chess';

export const BUNDLED_LICHESS_PUZZLES: LichessPuzzle[] = rawPuzzles as LichessPuzzle[];

export interface CompactPuzzlePack {
  version: number;
  themes: string[];
  /** [id, rating, preSetupFen, movesSpaceSeparated, themeIndices] */
  puzzles: Array<[string, number, string, string, number[]]>;
}

let cached12kPack: CompactPuzzlePack | null = null;
let inflightPackPromise: Promise<CompactPuzzlePack | null> | null = null;

/**
 * Lazily loads the 12,000 stratified authentic Lichess.org puzzle dataset from /data/puzzles-12k.json.
 * Uses compact tuple format (~1.23 MB raw / ~380 KB gzip) and caches in memory + PWA Service Worker.
 */
export async function loadLichess12kPack(): Promise<CompactPuzzlePack | null> {
  if (cached12kPack) return cached12kPack;
  if (inflightPackPromise) return inflightPackPromise;

  inflightPackPromise = (async () => {
    try {
      const base = import.meta.env.BASE_URL || '/';
      const url = `${base.endsWith('/') ? base : `${base}/`}data/puzzles-12k.json`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = (await res.json()) as CompactPuzzlePack;
      if (data && Array.isArray(data.puzzles) && data.puzzles.length > 0) {
        cached12kPack = data;
        return data;
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightPackPromise = null;
    }
  })();

  return inflightPackPromise;
}

function hydrateCompactPuzzle(
  tuple: [string, number, string, string, number[]],
  themeDict: string[],
): LichessPuzzle | null {
  const [id, rating, preSetupFen, movesStr, themeIndices] = tuple;
  const moves = movesStr.split(' ');
  if (moves.length < 2) return null;
  const setupUci = moves[0];
  const solution = moves.slice(1);
  try {
    const c = new Chess(preSetupFen);
    const mv = c.move({
      from: setupUci.slice(0, 2),
      to: setupUci.slice(2, 4),
      promotion: setupUci.length === 5 ? (setupUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
    });
    if (!mv) return null;
    return {
      id,
      gameId: id,
      rating,
      preSetupFen,
      setupUci,
      fen: c.fen(),
      solution,
      themes: themeIndices.map((idx) => themeDict[idx]).filter(Boolean),
      whiteName: 'Blancas',
      blackName: 'Negras',
    };
  } catch {
    return null;
  }
}

export interface PuzzleThemeFilter {
  key: string;
  label: string;
  description: string;
  lichessAngle: string;
}

export const PUZZLE_THEME_FILTERS: PuzzleThemeFilter[] = [
  { key: 'mix', label: 'Todos mezclados', description: 'Los 12.000+ puzzles reales variados por Elo y tema', lichessAngle: 'mix' },
  { key: 'Caro-Kann_Defense', label: 'Defensa Caro-Kann', description: 'Tácticas surgidas de la Defensa Caro-Kann', lichessAngle: 'Caro-Kann_Defense' },
  { key: 'Sicilian_Defense', label: 'Defensa Siciliana', description: 'Tácticas surgidas de la Defensa Siciliana', lichessAngle: 'Sicilian_Defense' },
  { key: 'French_Defense', label: 'Defensa Francesa', description: 'Tácticas surgidas de la Defensa Francesa', lichessAngle: 'French_Defense' },
  { key: 'Italian_Game', label: 'Apertura Italiana', description: 'Tácticas surgidas de la Apertura Italiana', lichessAngle: 'Italian_Game' },
  { key: 'Ruy_Lopez', label: 'Apertura Española', description: 'Tácticas surgidas de la Ruy López', lichessAngle: 'Ruy_Lopez' },
  { key: 'mateIn1', label: 'Mate en 1', description: 'Encuentra el jaque mate inmediato', lichessAngle: 'mateIn1' },
  { key: 'mateIn2', label: 'Mate en 2', description: 'Remata al rey enemigo en dos jugadas', lichessAngle: 'mateIn2' },
  { key: 'mateIn3', label: 'Mate en 3', description: 'Cálculo exacto de mate en tres', lichessAngle: 'mateIn3' },
  { key: 'fork', label: 'Horquilla / Doble', description: 'Ataca dos piezas a la vez para ganar material', lichessAngle: 'fork' },
  { key: 'pin', label: 'Clavada', description: 'Inmoviliza y explota piezas clavadas', lichessAngle: 'pin' },
  { key: 'discoveredAttack', label: 'Ataque descubierto', description: 'Abre líneas ocultas decisivas', lichessAngle: 'discoveredAttack' },
  { key: 'sacrifice', label: 'Sacrificio', description: 'Entrega material para ventaja decisiva o mate', lichessAngle: 'sacrifice' },
  { key: 'backRankMate', label: 'Mate del pasillo', description: 'Castiga al rey atrapado en la última fila', lichessAngle: 'backRankMate' },
  { key: 'deflection', label: 'Desviación', description: 'Aparta a una pieza defensora clave', lichessAngle: 'deflection' },
  { key: 'skewer', label: 'Rayos X / Enfilada', description: 'Ataca a través de una pieza valiosa', lichessAngle: 'skewer' },
  { key: 'attraction', label: 'Atracción', description: 'Atrae a una pieza rival a una casilla fatal', lichessAngle: 'attraction' },
  { key: 'hangingPiece', label: 'Pieza indefensa', description: 'Detecta y captura piezas sin defensa', lichessAngle: 'hangingPiece' },
  { key: 'promotion', label: 'Coronación', description: 'Corona un peón pasado de forma forzada', lichessAngle: 'promotion' },
  { key: 'smotheredMate', label: 'Mate de la coz', description: 'Mate clásico con caballo al rey encerrado', lichessAngle: 'smotheredMate' },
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
  crushing: 'Aplastante',
  advantage: 'Ventaja',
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
  Sicilian_Defense: 'Defensa Siciliana',
  French_Defense: 'Defensa Francesa',
  Italian_Game: 'Apertura Italiana',
  Ruy_Lopez: 'Apertura Española',
  London_System: 'Sistema Londres',
  Queens_Gambit_Declined: 'Gambito de Dama',
  Queens_Gambit_Accepted: 'Gambito de Dama Aceptado',
  Slav_Defense: 'Defensa Eslava',
};

export function translateLichessTheme(themeKey: string): string {
  return THEME_LABELS_ES[themeKey] ?? themeKey.replace(/_/g, ' ');
}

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

export function countThemeIn12kPack(pack: CompactPuzzlePack | null, themeKey: string): number {
  if (!pack) {
    return themeKey === 'mix'
      ? BUNDLED_LICHESS_PUZZLES.length
      : BUNDLED_LICHESS_PUZZLES.filter((p) => p.themes.includes(themeKey)).length;
  }
  if (themeKey === 'mix') return pack.puzzles.length;
  const idx = pack.themes.indexOf(themeKey);
  if (idx === -1) return 0;
  let count = 0;
  for (const row of pack.puzzles) {
    if (row[4].includes(idx)) count += 1;
  }
  return count;
}

/**
 * Picks next authentic Lichess puzzle from the 12,000-puzzle pack (or bundled fallback)
 * matched tightly to user's puzzle Elo without repeating solved IDs.
 */
export function pickNextLichessPuzzle(params: {
  pack: CompactPuzzlePack | null;
  fallbackPool: LichessPuzzle[];
  themeKey: string;
  userRating: number;
  excludeIds: Set<string>;
}): LichessPuzzle | null {
  const { pack, fallbackPool, themeKey, userRating, excludeIds } = params;

  if (pack && pack.puzzles.length > 0) {
    const themeIdx = themeKey === 'mix' ? -1 : pack.themes.indexOf(themeKey);
    const matching =
      themeKey === 'mix'
        ? pack.puzzles
        : themeIdx === -1
          ? []
          : pack.puzzles.filter((r) => r[4].includes(themeIdx));

    if (matching.length > 0) {
      // Binary search for userRating in rating-sorted matching array!
      let lo = 0;
      let hi = matching.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (matching[mid][1] < userRating) lo = mid + 1;
        else hi = mid;
      }

      // Sample cleanly from a window around userRating (+/- 40 indices)
      const windowRadius = Math.min(45, Math.max(12, Math.floor(matching.length / 8)));
      const start = Math.max(0, lo - windowRadius);
      const end = Math.min(matching.length, lo + windowRadius + 1);
      const candidates: Array<[string, number, string, string, number[]]> = [];

      for (let i = start; i < end; i++) {
        if (!excludeIds.has(matching[i][0])) candidates.push(matching[i]);
      }

      const finalPool = candidates.length > 0 ? candidates : matching.slice(start, end);
      for (let tries = 0; tries < 8; tries++) {
        const pick = finalPool[Math.floor(Math.random() * finalPool.length)];
        const hydrated = hydrateCompactPuzzle(pick, pack.themes);
        if (hydrated) return hydrated;
      }
    }
  }

  // Fallback to bundled 188-puzzle pool
  const matching =
    themeKey === 'mix'
      ? fallbackPool
      : fallbackPool.filter((p) => p.themes.includes(themeKey));
  const active = matching.length > 0 ? matching : fallbackPool;
  if (active.length === 0) return null;

  const unseen = active.filter((p) => !excludeIds.has(p.id));
  const pool = unseen.length > 0 ? unseen : active;
  const sorted = [...pool].sort(
    (a, b) => Math.abs(a.rating - userRating) - Math.abs(b.rating - userRating),
  );
  const topSlice = sorted.slice(0, Math.min(8, sorted.length));
  return topSlice[Math.floor(Math.random() * topSlice.length)];
}

/**
 * Samples a single random puzzle tuple from the compact 12k pack in O(1) memory,
 * falling back to `BUNDLED_LICHESS_PUZZLES` if the pack isn't loaded yet.
 */
export function sampleRandomPuzzleFromPack(
  pack: CompactPuzzlePack | null,
  excludeId?: string,
): LichessPuzzle | null {
  if (pack && pack.puzzles.length > 0) {
    for (let tries = 0; tries < 10; tries++) {
      const tuple = pack.puzzles[Math.floor(Math.random() * pack.puzzles.length)];
      if (tuple[0] === excludeId && pack.puzzles.length > 1) continue;
      const hydrated = hydrateCompactPuzzle(tuple, pack.themes);
      if (hydrated) return hydrated;
    }
  }
  const pool = BUNDLED_LICHESS_PUZZLES.filter((p) => p.id !== excludeId);
  const finalPool = pool.length > 0 ? pool : BUNDLED_LICHESS_PUZZLES;
  if (finalPool.length === 0) return null;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}
