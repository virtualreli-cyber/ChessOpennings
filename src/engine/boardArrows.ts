import { Chess, type PieceSymbol, type Square } from 'chess.js';
import type { CoachArrow, PieceColor } from '../types/chess';

const SQ_RE = /^[a-h][1-8]$/;

const KNIGHT_DELTAS: Array<[number, number]> = [
  [2, 1],
  [2, -1],
  [-2, 1],
  [-2, -1],
  [1, 2],
  [1, -2],
  [-1, 2],
  [-1, -2],
];

function sqToCoords(sq: string): [number, number] {
  return [sq.charCodeAt(0) - 97, Number(sq[1]) - 1];
}

function coordsToSq(f: number, r: number): Square {
  return `${String.fromCharCode(97 + f)}${r + 1}` as Square;
}

function onBoard(f: number, r: number): boolean {
  return f >= 0 && f < 8 && r >= 0 && r < 8;
}

export function isSingleStepPieceGeometry(
  piece: PieceSymbol,
  color: PieceColor,
  from: string,
  to: string,
): boolean {
  if (!SQ_RE.test(from) || !SQ_RE.test(to) || from === to) return false;
  const [f1, r1] = sqToCoords(from);
  const [f2, r2] = sqToCoords(to);
  const df = f2 - f1;
  const dr = r2 - r1;

  switch (piece) {
    case 'r':
      return df === 0 || dr === 0;
    case 'b':
      return Math.abs(df) === Math.abs(dr);
    case 'q':
      return df === 0 || dr === 0 || Math.abs(df) === Math.abs(dr);
    case 'n':
      return (
        (Math.abs(df) === 2 && Math.abs(dr) === 1) ||
        (Math.abs(df) === 1 && Math.abs(dr) === 2)
      );
    case 'k':
      return (
        (Math.abs(df) <= 1 && Math.abs(dr) <= 1) ||
        (dr === 0 && Math.abs(df) === 2 && f1 === 4 && (r1 === 0 || r1 === 7))
      );
    case 'p': {
      const dir = color === 'w' ? 1 : -1;
      if (df === 0 && dr === dir) return true;
      if (
        df === 0 &&
        dr === 2 * dir &&
        ((color === 'w' && r1 === 1) || (color === 'b' && r1 === 6))
      ) {
        return true;
      }
      if (Math.abs(df) === 1 && dr === dir) return true;
      return false;
    }
    default:
      return true;
  }
}

function isRayClear(
  chess: Chess,
  f1: number,
  r1: number,
  f2: number,
  r2: number,
): boolean {
  const df = f2 - f1;
  const dr = r2 - r1;
  if (df !== 0 && dr !== 0 && Math.abs(df) !== Math.abs(dr)) return false;
  const sf = Math.sign(df);
  const sr = Math.sign(dr);
  let f = f1 + sf;
  let r = r1 + sr;
  while (f !== f2 || r !== r2) {
    if (chess.get(coordsToSq(f, r))) return false;
    f += sf;
    r += sr;
  }
  return true;
}

function scoreWaypoint(
  chess: Chess,
  color: PieceColor,
  f1: number,
  r1: number,
  fm: number,
  rm: number,
  f2: number,
  r2: number,
  checkRays: boolean,
  tieBonus = 0,
): number {
  const midSq = coordsToSq(fm, rm);
  const occ = chess.get(midSq);
  let score = tieBonus;
  if (!occ) score += 12;
  else if (occ.color !== color) score += 2;
  else score -= 25;

  if (checkRays) {
    if (isRayClear(chess, f1, r1, fm, rm)) score += 9;
    if (isRayClear(chess, fm, rm, f2, r2)) score += 5;
  }

  return score;
}

function findTwoStepWaypoint(
  chess: Chess,
  piece: PieceSymbol,
  color: PieceColor,
  from: string,
  to: string,
): Square | null {
  const [f1, r1] = sqToCoords(from);
  const [f2, r2] = sqToCoords(to);
  const df = f2 - f1;
  const dr = r2 - r1;

  const candidates: Array<{ f: number; r: number; bonus: number; rays: boolean }> = [];

  if (piece === 'r') {
    // Horizontal-first corner (e.g. h8 -> c8 -> c7) gets a slight preference over vertical-first
    candidates.push({ f: f2, r: r1, bonus: 1, rays: true });
    candidates.push({ f: f1, r: r2, bonus: 0, rays: true });
  } else if (piece === 'b') {
    if ((f1 + r1) % 2 !== (f2 + r2) % 2) return null; // Impossible color complex
    const s1 = f1 + r1;
    const d1 = f1 - r1;
    const s2 = f2 + r2;
    const d2 = f2 - r2;
    const c1f = (s1 + d2) / 2;
    const c1r = (s1 - d2) / 2;
    const c2f = (s2 + d1) / 2;
    const c2r = (s2 - d1) / 2;
    if (Number.isInteger(c1f) && Number.isInteger(c1r) && onBoard(c1f, c1r)) {
      candidates.push({ f: c1f, r: c1r, bonus: 0, rays: true });
    }
    if (Number.isInteger(c2f) && Number.isInteger(c2r) && onBoard(c2f, c2r)) {
      candidates.push({ f: c2f, r: c2r, bonus: 0, rays: true });
    }
  } else if (piece === 'n') {
    for (const [kf, kr] of KNIGHT_DELTAS) {
      const mf = f1 + kf;
      const mr = r1 + kr;
      if (!onBoard(mf, mr)) continue;
      const remF = Math.abs(f2 - mf);
      const remR = Math.abs(r2 - mr);
      if ((remF === 2 && remR === 1) || (remF === 1 && remR === 2)) {
        const centerBonus = mf >= 2 && mf <= 5 && mr >= 2 && mr <= 5 ? 1 : 0;
        candidates.push({ f: mf, r: mr, bonus: centerBonus, rays: false });
      }
    }
  } else if (piece === 'q') {
    // Ortho+Ortho corners
    candidates.push({ f: f2, r: r1, bonus: 1, rays: true });
    candidates.push({ f: f1, r: r2, bonus: 0, rays: true });
    // Diag+Diag intersections when same color
    if ((f1 + r1) % 2 === (f2 + r2) % 2) {
      const s1 = f1 + r1;
      const d1 = f1 - r1;
      const s2 = f2 + r2;
      const d2 = f2 - r2;
      for (const [cf, cr] of [
        [(s1 + d2) / 2, (s1 - d2) / 2],
        [(s2 + d1) / 2, (s2 - d1) / 2],
      ]) {
        if (Number.isInteger(cf) && Number.isInteger(cr) && onBoard(cf, cr)) {
          candidates.push({ f: cf, r: cr, bonus: 0, rays: true });
        }
      }
    }
  } else if (piece === 'k') {
    if (Math.max(Math.abs(df), Math.abs(dr)) === 2) {
      const mf = f1 + Math.sign(df);
      const mr = r1 + Math.sign(dr);
      if (onBoard(mf, mr)) {
        candidates.push({ f: mf, r: mr, bonus: 0, rays: false });
      }
    }
  } else if (piece === 'p') {
    const dir = color === 'w' ? 1 : -1;
    if (df === 0 && dr * dir === 2) {
      const mr = r1 + dir;
      if (onBoard(f1, mr)) {
        candidates.push({ f: f1, r: mr, bonus: 0, rays: false });
      }
    } else if (Math.abs(df) === 1 && dr * dir === 2) {
      const mr = r1 + dir;
      if (onBoard(f1, mr)) {
        candidates.push({ f: f1, r: mr, bonus: 0, rays: false });
      }
    }
  }

  let best: { sq: Square; score: number } | null = null;
  for (const c of candidates) {
    if ((c.f === f1 && c.r === r1) || (c.f === f2 && c.r === r2)) continue;
    const score = scoreWaypoint(chess, color, f1, r1, c.f, c.r, f2, r2, c.rays, c.bonus);
    if (!best || score > best.score) {
      best = { sq: coordsToSq(c.f, c.r), score };
    }
  }

  return best?.sq ?? null;
}

/**
 * Guarantees NO board anywhere in the app ever renders a geometrically impossible
 * single-move arrow from an occupied piece (e.g. a Rook on h8 pointing diagonally to c7).
 * Instead, impossible direct arrows are deterministically decomposed into a valid
 * 2-move piece path (e.g. h8 -> c8, c8 -> c7), or omitted if unreachable (e.g. opposite-color bishop).
 */
export function sanitizeBoardArrows(fen: string, arrows: CoachArrow[]): CoachArrow[] {
  if (!arrows || arrows.length === 0) return [];
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    return arrows;
  }

  const out: CoachArrow[] = [];
  const seen = new Set<string>();
  const pushUnique = (a: CoachArrow) => {
    const key = `${a.from}:${a.to}:${a.brush}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(a);
    }
  };

  for (const arrow of arrows) {
    if (!SQ_RE.test(arrow.from) || !SQ_RE.test(arrow.to) || arrow.from === arrow.to) {
      continue;
    }

    const piece = chess.get(arrow.from as Square);
    if (!piece) {
      // Empty origin square (e.g. chained second step or structural diagram arrow)
      pushUnique(arrow);
      continue;
    }

    if (isSingleStepPieceGeometry(piece.type, piece.color, arrow.from, arrow.to)) {
      pushUnique(arrow);
      continue;
    }

    const mid = findTwoStepWaypoint(chess, piece.type, piece.color, arrow.from, arrow.to);
    if (mid) {
      pushUnique({ from: arrow.from, to: mid, brush: arrow.brush });
      pushUnique({ from: mid, to: arrow.to, brush: arrow.brush });
    }
  }

  return out;
}
