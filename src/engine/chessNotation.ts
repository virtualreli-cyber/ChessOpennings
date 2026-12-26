import { Chess } from 'chess.js';
import type { AnnotatedPly } from '../types/chess';

/**
 * Converts standard English SAN (used deterministically by chess.js) to Spanish SAN (C, A, T, D, R).
 */
export function toSpanishSan(san: string): string {
  if (!san) return '';
  if (san.startsWith('O-O')) return san;
  return san
    .replace(/^N/, 'C')
    .replace(/^B/, 'A')
    .replace(/^R/, 'T')
    .replace(/^Q/, 'D')
    .replace(/^K/, 'R')
    .replace(/=N/, '=C')
    .replace(/=B/, '=A')
    .replace(/=R/, '=T')
    .replace(/=Q/, '=D');
}

/**
 * Formats a move number prefix for a 0-based ply index (e.g. 0 -> "1.", 1 -> "1...").
 */
export function formatMoveNumber(plyIndex: number): string {
  const moveNum = Math.floor(plyIndex / 2) + 1;
  return plyIndex % 2 === 0 ? `${moveNum}.` : `${moveNum}...`;
}

/**
 * Converts a SAN move (English or Spanish) into natural spoken Spanish for TTS narration.
 */
export function sanToSpokenSpanish(san: string): string {
  if (!san) return '';
  if (san === 'O-O' || san === 'O-O+' || san === 'O-O#') {
    const suffix = san.endsWith('#') ? ', jaque mate' : san.endsWith('+') ? ', jaque' : '';
    return `enroque corto${suffix}`;
  }
  if (san === 'O-O-O' || san === 'O-O-O+' || san === 'O-O-O#') {
    const suffix = san.endsWith('#') ? ', jaque mate' : san.endsWith('+') ? ', jaque' : '';
    return `enroque largo${suffix}`;
  }

  let s = san.trim();
  let suffix = '';
  if (s.endsWith('#')) {
    suffix = ', jaque mate';
    s = s.slice(0, -1);
  } else if (s.endsWith('+')) {
    suffix = ', jaque';
    s = s.slice(0, -1);
  }

  let promo = '';
  const promoMatch = s.match(/=([NBRQCATD])/);
  if (promoMatch) {
    const map: Record<string, string> = {
      Q: 'dama', D: 'dama',
      R: 'torre', T: 'torre',
      B: 'alfil', A: 'alfil',
      N: 'caballo', C: 'caballo',
    };
    promo = ` coronando ${map[promoMatch[1]] ?? 'dama'}`;
    s = s.replace(/=[NBRQCATD]/, '');
  }

  const pieceMap: Record<string, string> = {
    N: 'Caballo', C: 'Caballo',
    B: 'Alfil', A: 'Alfil',
    R: 'Torre', T: 'Torre',
    Q: 'Dama', D: 'Dama',
    K: 'Rey',
  };

  let piece = '';
  if (/^[NBRQKCAtD]/.test(s) && pieceMap[s[0]]) {
    piece = pieceMap[s[0]];
    s = s.slice(1);
  }

  const isCapture = s.includes('x');
  const clean = s.replace('x', '');
  const dest = clean.slice(-2);
  const disamb = clean.slice(0, -2);

  if (piece) {
    const fromPart = disamb ? ` de ${disamb}` : '';
    return `${piece}${fromPart} ${isCapture ? 'captura en' : 'a'} ${dest}${promo}${suffix}`;
  }

  if (isCapture) {
    return `${disamb} por ${dest}${promo}${suffix}`;
  }
  return `peón a ${dest}${promo}${suffix}`;
}

/**
 * Formats Stockfish centipawn / mate evaluation cleanly (e.g. "+0.35", "-0.17", "M3").
 */
export function formatEval(scoreCp: number, mate: number | null = null): string {
  if (mate !== null) {
    return mate > 0 ? `+M${mate}` : `-M${Math.abs(mate)}`;
  }
  const pawns = scoreCp / 100;
  if (Math.abs(pawns) < 0.005) return '0.00';
  return `${pawns > 0 ? '+' : ''}${pawns.toFixed(2)}`;
}

/**
 * Converts a UCI move sequence into Spanish SAN list deterministically via chess.js.
 */
export function uciPvToSpanishSan(fen: string, pvUci: string[], maxPlies = 6): string[] {
  const chess = new Chess(fen);
  const out: string[] = [];
  for (const uci of pvUci.slice(0, maxPlies)) {
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined;
    try {
      const mv = chess.move({ from, to, promotion });
      if (!mv) break;
      out.push(toSpanishSan(mv.san));
    } catch {
      break;
    }
  }
  return out;
}

/**
 * Computes exact deterministic FEN and lastMove after applying `count` plies of a line.
 */
export function getPositionAtPly(
  plies: Array<Pick<AnnotatedPly, 'san'>>,
  count: number,
): { fen: string; lastMove?: [string, string] } {
  const chess = new Chess();
  let lastMove: [string, string] | undefined;
  const clamped = Math.max(0, Math.min(plies.length, count));
  for (let i = 0; i < clamped; i++) {
    const mv = chess.move(plies[i].san);
    if (!mv) {
      throw new Error(`Jugada ilegal detectada en ply ${i}: ${plies[i].san}`);
    }
    lastMove = [mv.from, mv.to];
  }
  return { fen: chess.fen(), lastMove };
}

/**
 * Deterministically resolves expected SAN from a FEN to exact UCI + from/to squares.
 */
export function getExpectedMoveUci(
  fen: string,
  expectedSan: string,
): { from: string; to: string; uci: string; san: string } | null {
  try {
    const chess = new Chess(fen);
    const mv = chess.move(expectedSan);
    if (!mv) return null;
    return {
      from: mv.from,
      to: mv.to,
      uci: `${mv.from}${mv.to}${mv.promotion ?? ''}`,
      san: mv.san,
    };
  } catch {
    return null;
  }
}
