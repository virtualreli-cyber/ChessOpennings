import { Chess, type Square } from 'chess.js';
import { sanitizeBoardArrows } from './boardArrows';
import { formatEval, formatMoveNumber, toSpanishSan } from './chessNotation';
import { stockfish } from './stockfishService';
import type { CoachArrow, PieceColor, ZoneSquare } from '../types/chess';

export type WhatIfVerdict = 'buena' | 'igualdad' | 'imprecisa' | 'error' | 'grave_error';

export interface WhatIfStep {
  index: number; // 0 = deviated move, 1..N = Stockfish PV replies
  plyIndex: number; // estimated half-move number for move label
  color: PieceColor;
  san: string;
  sanEs: string;
  uci: string;
  from: string;
  to: string;
  captured?: string;
  fenBefore: string;
  fenAfter: string;
  explanation: string;
  deterministicExplanation?: string;
  facts: string[];
  arrows: CoachArrow[];
  deterministicArrows?: CoachArrow[];
  highlightSquares: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  deterministicHighlights?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares: ZoneSquare[];
  deterministicZones?: ZoneSquare[];
  /** Plain-Spanish summary of the primary deterministic arrow shown on this step */
  boardVisualCue?: string;
}

const WHATIF_CACHE_KEY = 'chessopennings_whatif_branch_cache_v3';
const MAX_WHATIF_CACHE = 300;
const memWhatIfCache = new Map<string, { branch: WhatIfBranch; ts: number }>();
let memWhatIfLoaded = false;

/**
 * Strips halfmove/fullmove clocks so identical positions reached through transpositions
 * share the exact same Stockfish + Groq cache entry.
 */
export function normalizeFenPositionKey(fen: string): string {
  return fen.trim().split(/\s+/).slice(0, 4).join(' ');
}

export function buildWhatIfCacheKey(fenBefore: string, triggerUci: string): string {
  return `${normalizeFenPositionKey(fenBefore)}|${triggerUci.trim().toLowerCase()}`;
}

function hydrateWhatIfCache(): void {
  if (memWhatIfLoaded) return;
  memWhatIfLoaded = true;
  try {
    if (typeof localStorage === 'undefined') return;
    const raw = localStorage.getItem(WHATIF_CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, { branch: WhatIfBranch; ts: number }>;
    if (!parsed || typeof parsed !== 'object') return;
    for (const [k, v] of Object.entries(parsed)) {
      if (v && v.branch && Array.isArray(v.branch.steps) && v.branch.steps.length > 0) {
        memWhatIfCache.set(k, v);
      }
    }
  } catch {
    // ignore storage errors
  }
}

function persistWhatIfCache(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    let entries = Array.from(memWhatIfCache.entries());
    if (entries.length > MAX_WHATIF_CACHE) {
      entries.sort((a, b) => b[1].ts - a[1].ts);
      entries = entries.slice(0, MAX_WHATIF_CACHE);
      memWhatIfCache.clear();
      for (const [k, v] of entries) memWhatIfCache.set(k, v);
    }
    localStorage.setItem(WHATIF_CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // ignore quota errors
  }
}

export function getCachedWhatIfBranch(fenBefore: string, triggerUci: string): WhatIfBranch | null {
  hydrateWhatIfCache();
  const key = buildWhatIfCacheKey(fenBefore, triggerUci);
  const hit = memWhatIfCache.get(key);
  if (!hit) return null;
  hit.ts = Date.now();
  return hit.branch;
}

export function saveCachedWhatIfBranch(branch: WhatIfBranch): void {
  hydrateWhatIfCache();
  const key = buildWhatIfCacheKey(branch.triggerFenBefore, branch.triggerUci);
  memWhatIfCache.set(key, { branch, ts: Date.now() });
  persistWhatIfCache();
}

export function clearWhatIfBranchCache(): void {
  memWhatIfCache.clear();
  memWhatIfLoaded = true;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(WHATIF_CACHE_KEY);
    }
  } catch {
    // ignore
  }
}

export interface WhatIfBranch {
  id: string;
  parentBranchId: string | null;
  anchorLabel: string;
  triggerFenBefore: string;
  triggerUci: string;
  triggerSan: string;
  triggerSanEs: string;
  deviator: PieceColor;
  baselineEvalCp: number;
  evalAfterCp: number;
  mateAfter: number | null;
  evalDeltaMoverCp: number; // positive = better for deviator, negative = worse for deviator
  verdict: WhatIfVerdict;
  verdictLabel: string;
  summary: string;
  deterministicSummary?: string;
  steps: WhatIfStep[];
  depth: number;
  aiEnhanced?: {
    provider?: 'gemini' | 'groq';
    modelUsed: string;
    fromCache: boolean;
  };
}

/**
 * Resolves a WhatIfBranch cleanly for the user's current AI mode:
 * - When `aiEnabled` is false, ALWAYS restores the pure deterministic Stockfish narration
 *   and visuals (even if an AI overlay was previously cached on this position).
 */
export function resolveWhatIfForMode(branch: WhatIfBranch, aiEnabled: boolean): WhatIfBranch {
  if (aiEnabled) return branch;
  return {
    ...branch,
    summary: branch.deterministicSummary ?? branch.summary,
    aiEnhanced: undefined,
    steps: branch.steps.map((st) => ({
      ...st,
      explanation: st.deterministicExplanation ?? st.explanation,
      arrows: st.deterministicArrows ?? st.arrows,
      highlightSquares: st.deterministicHighlights ?? st.highlightSquares,
      zoneSquares: st.deterministicZones ?? st.zoneSquares,
    })),
  };
}

const PIECE_VALUE: Record<string, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

const PIECE_NAME_ES: Record<string, string> = {
  p: 'peón',
  n: 'caballo',
  b: 'alfil',
  r: 'torre',
  q: 'dama',
  k: 'rey',
};

function computeMaterial(chess: Chess, color: PieceColor): number {
  let sum = 0;
  for (const row of chess.board()) {
    for (const sq of row) {
      if (sq && sq.color === color) sum += PIECE_VALUE[sq.type] ?? 0;
    }
  }
  return sum;
}

function getTurnFromFen(fen: string): PieceColor {
  return fen.split(' ')[1] === 'b' ? 'b' : 'w';
}

function getFullMoveFromFen(fen: string): number {
  const n = Number(fen.split(' ')[5] ?? '1');
  return Number.isFinite(n) && n >= 1 ? n : 1;
}

function countDoubledPawns(chess: Chess, color: PieceColor): number {
  const files = [0, 0, 0, 0, 0, 0, 0, 0];
  for (const row of chess.board()) {
    for (const sq of row) {
      if (sq && sq.color === color && sq.type === 'p') {
        files[sq.square.charCodeAt(0) - 97] += 1;
      }
    }
  }
  return files.reduce((acc, c) => acc + (c > 1 ? c - 1 : 0), 0);
}

function findAttackedValuableTargets(
  chessAfter: Chess,
  moverColor: PieceColor,
  fromSq: string,
): Array<{ square: string; type: string; defended: boolean }> {
  const opp: PieceColor = moverColor === 'w' ? 'b' : 'w';
  const piece = chessAfter.get(fromSq as Square);
  if (!piece) return [];

  // Probe legal pseudo-attacks by inspecting verbose moves when it's mover's turn
  const parts = chessAfter.fen().split(' ');
  const targets: Array<{ square: string; type: string; defended: boolean }> = [];
  if (parts[1] === moverColor) return targets;

  // Flip turn temporarily (safe only when opponent king isn't in check; ignore if invalid)
  const flipped = new Chess(chessAfter.fen());
  parts[1] = moverColor;
  parts[3] = '-';
  try {
    flipped.load(parts.join(' '));
  } catch {
    return targets;
  }

  const moves = flipped.moves({ square: fromSq as Square, verbose: true });
  const seen = new Set<string>();
  for (const m of moves) {
    if (!m.captured || seen.has(m.to)) continue;
    const victim = chessAfter.get(m.to as Square);
    if (!victim || victim.color !== opp) continue;
    seen.add(m.to);
    const defended = chessAfter.isAttacked(m.to as Square, opp);
    targets.push({ square: m.to, type: victim.type, defended });
  }
  return targets.sort((a, b) => (PIECE_VALUE[b.type] ?? 0) - (PIECE_VALUE[a.type] ?? 0));
}

function classifyWhatIfVerdict(
  evalDeltaMoverCp: number,
  evalAfterCp: number,
  mateAfter: number | null,
  deviator: PieceColor,
): { verdict: WhatIfVerdict; label: string } {
  const moverSign = deviator === 'w' ? 1 : -1;
  const evalMover = evalAfterCp * moverSign;

  if (mateAfter !== null) {
    const mateForMover = mateAfter * moverSign > 0;
    const movesToMate = Math.abs(mateAfter);
    if (mateForMover) {
      return { verdict: 'buena', label: `Mate a favor en ${movesToMate}` };
    }
    return { verdict: 'grave_error', label: `Permite mate en ${movesToMate}` };
  }

  if (evalDeltaMoverCp <= -280) {
    return { verdict: 'grave_error', label: `Grave error (${formatEval(evalAfterCp)})` };
  }
  if (evalDeltaMoverCp <= -130) {
    return { verdict: 'error', label: `Error táctico (${formatEval(evalAfterCp)})` };
  }
  if (evalDeltaMoverCp <= -60) {
    return { verdict: 'imprecisa', label: `Imprecisa (${formatEval(evalAfterCp)})` };
  }
  if (Math.abs(evalMover) <= 45) {
    return { verdict: 'igualdad', label: `Igualdad (${formatEval(evalAfterCp)})` };
  }
  if (evalDeltaMoverCp >= 35 || evalMover >= 80) {
    return { verdict: 'buena', label: `Buena jugada (${formatEval(evalAfterCp)})` };
  }
  return { verdict: 'igualdad', label: `Jugable (${formatEval(evalAfterCp)})` };
}

function findKingSquare(chess: Chess, color: PieceColor): string | null {
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f];
      if (p && p.type === 'k' && p.color === color) {
        return `${String.fromCharCode(97 + f)}${8 - r}`;
      }
    }
  }
  return null;
}

function findDoubledPawnSquares(chess: Chess, color: PieceColor): string[] {
  const byFile = new Map<number, string[]>();
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f];
      if (p && p.type === 'p' && p.color === color) {
        const list = byFile.get(f) ?? [];
        list.push(`${String.fromCharCode(97 + f)}${8 - r}`);
        byFile.set(f, list);
      }
    }
  }
  const doubled: string[] = [];
  for (const list of byFile.values()) {
    if (list.length > 1) doubled.push(...list);
  }
  return doubled;
}

function pushUniqueZone(list: ZoneSquare[], square: string, tone: ZoneSquare['tone']) {
  if (!/^[a-h][1-8]$/.test(square)) return;
  if (list.some((z) => z.square === square)) return;
  if (list.length < 3) list.push({ square, tone });
}

function pushUniqueHighlight(
  list: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>,
  square: string,
  brush: 'green' | 'yellow' | 'red' | 'blue',
) {
  if (!/^[a-h][1-8]$/.test(square)) return;
  if (list.some((h) => h.square === square)) return;
  if (list.length < 2) list.push({ square, brush });
}

function extractFactualBoardContext(params: {
  chessAfter: Chess;
  from: string;
  to: string;
  pieceType: string;
  capturedType?: string;
  moverColor: PieceColor;
  plyIndex: number;
  nextReply?: {
    from: string;
    to: string;
    piece?: string;
    sanEs?: string;
    color: PieceColor;
    captured?: string;
    isCheck: boolean;
  };
}): string[] {
  const { chessAfter, from, to, pieceType, capturedType, moverColor, plyIndex, nextReply } = params;
  const extra: string[] = [];

  // 1. Exact central pawn inventory (prevents hallucinations about deleted pawns like "d4")
  const centerSqs: Square[] = ['d4', 'd5', 'e4', 'e5'];
  const wCenter: string[] = [];
  const bCenter: string[] = [];
  const emptyCenter: string[] = [];
  for (const sq of centerSqs) {
    const p = chessAfter.get(sq);
    if (p && p.type === 'p' && p.color === 'w') wCenter.push(sq);
    else if (p && p.type === 'p' && p.color === 'b') bCenter.push(sq);
    else emptyCenter.push(sq);
  }
  const missingNote = emptyCenter.length > 0 ? ` (NO hay peón en ${emptyCenter.join(', ')})` : '';
  extra.push(
    `Centro real: peones blancos en [${wCenter.join(', ') || 'ninguno'}], peones negros en [${bCenter.join(', ') || 'ninguno'}]${missingNote}`,
  );

  // 2. Central pawn leaving the center via capture (e.g. 6.dxc5)
  if (pieceType === 'p' && ['d4', 'e4', 'd5', 'e5'].includes(from) && capturedType) {
    extra.push(`El peón de ${from} abandona el centro al capturar en ${to}`);
  }

  // 3. Opening tempo & blocked piece checks (plyIndex <= 20)
  const homeRank = moverColor === 'w' ? '1' : '8';
  const oppHomeRank = moverColor === 'w' ? '8' : '1';
  if (plyIndex <= 20) {
    if ((pieceType === 'n' || pieceType === 'b') && !from.endsWith(homeRank) && !capturedType) {
      extra.push(
        `Esta pieza ya se había movido antes en la apertura (pierde un tiempo moviendo dos veces la misma pieza)`,
      );
    }

    // Check undeveloped knight whose natural square just got occupied by another piece
    const knightBlocks: Array<{ home: Square; natural: string }> =
      moverColor === 'w'
        ? [
            { home: 'b1', natural: 'c3' },
            { home: 'g1', natural: 'f3' },
          ]
        : [
            { home: 'b8', natural: 'c6' },
            { home: 'g8', natural: 'f6' },
          ];
    for (const kb of knightBlocks) {
      if (to === kb.natural && from !== kb.home) {
        const homePc = chessAfter.get(kb.home);
        if (homePc && homePc.type === 'n' && homePc.color === moverColor) {
          extra.push(
            `El caballo de ${kb.home} sigue en su casilla inicial y ahora tiene ocupada su casilla natural ${kb.natural}`,
          );
        }
      }
    }

    // Check home bishop blocked by Knight moving to e7/d7/e2/d2
    const bishopBlocks: Array<{ home: Square; blockerSq: string }> =
      moverColor === 'w'
        ? [
            { home: 'f1', blockerSq: 'e2' },
            { home: 'c1', blockerSq: 'd2' },
          ]
        : [
            { home: 'f8', blockerSq: 'e7' },
            { home: 'c8', blockerSq: 'd7' },
          ];
    for (const bb of bishopBlocks) {
      if (to === bb.blockerSq) {
        const bPc = chessAfter.get(bb.home);
        if (bPc && bPc.type === 'b' && bPc.color === moverColor) {
          extra.push(`Bloquea temporalmente al alfil de ${bb.home} en su casilla inicial`);
        }
      }
    }

    // Check if opponent immediately recaptures on `to` while developing a piece from its home rank
    if (
      nextReply &&
      nextReply.captured &&
      nextReply.to === to &&
      nextReply.from.endsWith(oppHomeRank) &&
      nextReply.piece &&
      nextReply.piece !== 'p' &&
      nextReply.piece !== 'k'
    ) {
      const oppName = PIECE_NAME_ES[nextReply.piece] ?? 'pieza';
      extra.push(
        `Permite al rival recapturar en ${to} con ${nextReply.sanEs ?? nextReply.to} desarrollando gratis su ${oppName} de ${nextReply.from} en un tiempo`,
      );
    }
  }

  return extra;
}

function buildStepExplanationAndVisuals(params: {
  isTrigger: boolean;
  plyIndex: number;
  san: string;
  sanEs: string;
  from: string;
  to: string;
  pieceType: string;
  capturedType?: string;
  promotion?: string;
  isCheck: boolean;
  isCheckmate: boolean;
  isCastling: boolean;
  moverColor: PieceColor;
  fenBefore: string;
  fenAfter: string;
  verdict?: WhatIfVerdict;
  evalAfterCp?: number;
  evalDeltaMoverCp?: number;
  mateAfter?: number | null;
  nextReplySanEs?: string;
  nextReply?: {
    from: string;
    to: string;
    piece?: string;
    sanEs?: string;
    color: PieceColor;
    captured?: string;
    isCheck: boolean;
  };
  netMaterialChangeForDeviator?: number;
  doubledDeltaOpp?: number;
  isStep1Punishment?: boolean;
}): {
  explanation: string;
  facts: string[];
  arrows: CoachArrow[];
  highlightSquares: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares: ZoneSquare[];
  boardVisualCue?: string;
} {
  const {
    isTrigger,
    plyIndex,
    sanEs,
    from,
    to,
    pieceType,
    capturedType,
    promotion,
    isCheck,
    isCheckmate,
    isCastling,
    moverColor,
    fenAfter,
    verdict,
    evalDeltaMoverCp = 0,
    nextReplySanEs,
    nextReply,
    netMaterialChangeForDeviator = 0,
    doubledDeltaOpp = 0,
    isStep1Punishment = false,
  } = params;

  const opp: PieceColor = moverColor === 'w' ? 'b' : 'w';
  const chessAfter = new Chess(fenAfter);
  const rawArrows: CoachArrow[] = [];
  const highlights: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }> = [];
  const zoneSquares: ZoneSquare[] = [];
  const facts: string[] = [];
  const sentences: string[] = [];

  const movedPieceName = PIECE_NAME_ES[pieceType] ?? 'pieza';
  const capturedName = capturedType ? PIECE_NAME_ES[capturedType] ?? 'pieza' : null;
  const targets = findAttackedValuableTargets(chessAfter, moverColor, to);
  const undefendedTargets = targets.filter((t) => !t.defended && t.type !== 'k');
  const heavyTargets = targets.filter(
    (t) => ['q', 'r', 'b', 'n'].includes(t.type) && (!t.defended || PIECE_VALUE[t.type] > PIECE_VALUE[pieceType]),
  );

  // Check if moved piece itself is left hanging (attacked and poorly defended or attacked by lower-value piece)
  const movedHanging = chessAfter.isAttacked(to as Square, opp) && !chessAfter.isAttacked(to as Square, moverColor);
  const oppKingSq = findKingSquare(chessAfter, opp);

  if (isCheckmate) {
    facts.push(`Jaque mate inmediato con ${sanEs}`);
    sentences.push(`${sanEs} es jaque mate: el rey rival no tiene escape ni bloqueo posible.`);
    pushUniqueHighlight(highlights, to, 'green');
    if (oppKingSq) pushUniqueZone(zoneSquares, oppKingSq, 'red');
    return { explanation: sentences.join(' '), facts, arrows: [], highlightSquares: highlights, zoneSquares };
  }

  if (isTrigger) {
    // 1. Capture / Poisoned pawn check
    if (capturedType === 'p' && evalDeltaMoverCp <= -120) {
      facts.push(`Captura de peón envenenado en ${to}`);
      sentences.push(
        `Comer el peón de ${to} con ${sanEs} parece gratis, pero resulta envenenado${nextReplySanEs ? `: el rival castiga de inmediato con ${nextReplySanEs}` : ''}.`,
      );
      pushUniqueHighlight(highlights, to, 'red');
      pushUniqueZone(zoneSquares, to, 'red');
    } else if (capturedName && (verdict === 'error' || verdict === 'grave_error')) {
      facts.push(`Captura arriesgada de ${capturedName} en ${to}`);
      sentences.push(
        `${sanEs} captura un ${capturedName} en ${to}, pero concede un fuerte contragolpe${nextReplySanEs ? ` empezando por ${nextReplySanEs}` : ''}.`,
      );
      pushUniqueHighlight(highlights, to, 'red');
      pushUniqueZone(zoneSquares, to, 'red');
    } else if (capturedName) {
      facts.push(`Captura ${capturedName} en ${to}`);
      sentences.push(`${sanEs} captura el ${capturedName} en ${to}.`);
      pushUniqueHighlight(highlights, to, verdict === 'buena' ? 'green' : 'yellow');
      pushUniqueZone(zoneSquares, to, verdict === 'buena' ? 'green' : 'yellow');
    } else if (isCastling) {
      facts.push('Enroque para asegurar el rey y activar la torre');
      sentences.push(`${sanEs} pone al rey a salvo y conecta las torres hacia las columnas centrales.`);
      pushUniqueHighlight(highlights, to, 'green');
      pushUniqueZone(zoneSquares, to, 'green');
    } else if (promotion) {
      facts.push(`Coronación a ${PIECE_NAME_ES[promotion] ?? 'dama'}`);
      sentences.push(`${sanEs} corona una pieza nueva aumentando de golpe la ventaja material.`);
      pushUniqueHighlight(highlights, to, 'green');
      pushUniqueZone(zoneSquares, to, 'green');
    } else {
      sentences.push(
        verdict === 'grave_error' || verdict === 'error'
          ? `${sanEs} se sale de la teoría y debilita tu posición.`
          : verdict === 'imprecisa'
            ? `${sanEs} es algo imprecisa respecto a la línea principal.`
            : `${sanEs} mantiene una estructura razonable fuera de la línea teórica.`,
      );
      const tone =
        verdict === 'buena'
          ? 'green'
          : verdict === 'igualdad'
            ? 'blue'
            : verdict === 'imprecisa'
              ? 'yellow'
              : 'red';
      pushUniqueHighlight(highlights, to, tone);
      if (tone === 'red' || tone === 'green') pushUniqueZone(zoneSquares, to, tone);
    }

    // 2. Concrete tactical reasons for the drop/gain
    if (movedHanging && (verdict === 'error' || verdict === 'grave_error')) {
      facts.push(`${movedPieceName} queda indefenso/a en ${to}`);
      sentences.push(`Además, tu ${movedPieceName} queda sin defensa en ${to}.`);
      pushUniqueZone(zoneSquares, to, 'red');
    }
    if (isCheck) {
      facts.push('Jaque al rey rival');
      sentences.push('Da jaque, obligando al rival a responder antes de continuar su plan.');
      if (oppKingSq) pushUniqueZone(zoneSquares, oppKingSq, 'red');
    }
    if (nextReply) {
      if (verdict === 'error' || verdict === 'grave_error') {
        rawArrows.push({ from: nextReply.from, to: nextReply.to, brush: 'red' });
        pushUniqueZone(zoneSquares, nextReply.to, 'red');
      } else if (verdict === 'imprecisa') {
        rawArrows.push({ from: nextReply.from, to: nextReply.to, brush: 'yellow' });
      } else if (verdict === 'buena' || verdict === 'igualdad') {
        rawArrows.push({ from: nextReply.from, to: nextReply.to, brush: 'blue' });
      }
    }
    if (netMaterialChangeForDeviator <= -1 && (verdict === 'error' || verdict === 'grave_error')) {
      facts.push(`Pierde ~${Math.abs(netMaterialChangeForDeviator)} punto(s) de material en la secuencia`);
      sentences.push(
        `Al final de la secuencia forzada cedes alrededor de ${Math.abs(netMaterialChangeForDeviator)} ${Math.abs(netMaterialChangeForDeviator) === 1 ? 'peón' : 'puntos de material'}.`,
      );
    } else if (netMaterialChangeForDeviator >= 1 && verdict === 'buena') {
      facts.push(`Gana ~${netMaterialChangeForDeviator} punto(s) de material`);
      sentences.push(
        `Esta jugada presiona de forma directa y te permite ganar material (${netMaterialChangeForDeviator} ${netMaterialChangeForDeviator === 1 ? 'peón' : 'puntos'}) si el rival no halla la única defensa.`,
      );
    } else if (verdict === 'error' || verdict === 'grave_error') {
      if (nextReplySanEs) {
        facts.push(`Refutación exacta: ${nextReplySanEs}`);
        sentences.push(`El rival conserva ventaja clara siguiendo con ${nextReplySanEs} (pulsa Siguiente para verlo paso a paso).`);
      }
    } else if (verdict === 'igualdad') {
      facts.push('Posición equilibrada según Stockfish 19');
      sentences.push(
        nextReplySanEs
          ? `Si el rival responde ${nextReplySanEs}, la partida sigue equilibrada. Pulsa Siguiente para ver la continuación modelo.`
          : 'La evaluación apenas cambia: puedes jugar esta variante si prefieres salir de lo memorizado.',
      );
    }
  } else {
    // Stockfish continuation move (step 1..N)
    if (isCheck && heavyTargets.length >= 1) {
      const target = heavyTargets[0];
      facts.push(`Jaque doble / ataque al rey y a ${PIECE_NAME_ES[target.type]} en ${target.square}`);
      sentences.push(
        `${sanEs} da jaque y además ataca ${target.defended ? 'al' : 'sin defensa al'} ${PIECE_NAME_ES[target.type]} en ${target.square}.`,
      );
      rawArrows.push({ from: to, to: target.square, brush: 'red' });
      pushUniqueHighlight(highlights, to, 'green');
      pushUniqueHighlight(highlights, target.square, 'red');
      pushUniqueZone(zoneSquares, target.square, 'red');
      if (oppKingSq) pushUniqueZone(zoneSquares, oppKingSq, 'red');
    } else if (heavyTargets.length >= 2) {
      const [t1, t2] = heavyTargets;
      facts.push(`Ataque doble (horquilla) a ${t1.square} y ${t2.square}`);
      sentences.push(
        `${sanEs} crea un ataque doble sobre el ${PIECE_NAME_ES[t1.type]} de ${t1.square} y el ${PIECE_NAME_ES[t2.type]} de ${t2.square}.`,
      );
      rawArrows.push({ from: to, to: t1.square, brush: 'red' }, { from: to, to: t2.square, brush: 'red' });
      pushUniqueHighlight(highlights, to, 'green');
      pushUniqueHighlight(highlights, t1.square, 'red');
      pushUniqueZone(zoneSquares, t1.square, 'red');
      pushUniqueZone(zoneSquares, t2.square, 'red');
    } else if (capturedName && undefendedTargets.length === 0) {
      facts.push(`Captura ${capturedName} en ${to}`);
      sentences.push(
        isStep1Punishment
          ? `${sanEs} castiga al instante capturando el ${capturedName} en ${to}.`
          : `${sanEs} elimina el ${capturedName} en ${to} consolidando la mejor evaluación del motor.`,
      );
      pushUniqueHighlight(highlights, to, isStep1Punishment ? 'green' : 'yellow');
      pushUniqueZone(zoneSquares, to, isStep1Punishment ? 'green' : 'yellow');
    } else if (isCheck) {
      facts.push('Jaque forzando respuesta del rey');
      sentences.push(
        `${sanEs} da jaque y gana un tiempo clave para mantener la iniciativa sobre el rey rival.`,
      );
      pushUniqueHighlight(highlights, to, 'green');
      if (oppKingSq) pushUniqueZone(zoneSquares, oppKingSq, 'red');
    } else if (isCastling) {
      facts.push('Asegura el rey y activa la torre');
      sentences.push(`${sanEs} resguarda al rey y suma la torre a la lucha central.`);
      pushUniqueHighlight(highlights, to, 'green');
      pushUniqueZone(zoneSquares, to, 'green');
    } else if (undefendedTargets.length >= 1) {
      const t = undefendedTargets[0];
      facts.push(`Ataca ${PIECE_NAME_ES[t.type]} sin defensa en ${t.square}`);
      sentences.push(
        `${sanEs} apunta directamente al ${PIECE_NAME_ES[t.type]} sin defensa en ${t.square}, obligando al rival a reaccionar.`,
      );
      rawArrows.push({ from: to, to: t.square, brush: 'red' });
      pushUniqueHighlight(highlights, to, 'green');
      pushUniqueHighlight(highlights, t.square, 'red');
      pushUniqueZone(zoneSquares, t.square, 'red');
    } else if (doubledDeltaOpp > 0) {
      facts.push('Dobla los peones del rival');
      sentences.push(`${sanEs} deteriora la estructura rival doblando peones para el medio juego y final.`);
      pushUniqueHighlight(highlights, to, 'green');
      for (const sq of findDoubledPawnSquares(chessAfter, opp).slice(0, 2)) {
        pushUniqueZone(zoneSquares, sq, 'yellow');
      }
    } else if (movedPieceName === 'peón') {
      const centerPush = ['d4', 'd5', 'e4', 'e5', 'c4', 'c5'].includes(to);
      facts.push(centerPush ? `Lucha por el centro en ${to}` : `Avance posicional en ${to}`);
      sentences.push(
        centerPush
          ? `${sanEs} reclama espacio en el centro y limita la coordinación de las piezas contrarias.`
          : `${sanEs} prepara espacio o abre líneas manteniendo la mejor estructura según Stockfish 19.`,
      );
      pushUniqueHighlight(highlights, to, 'blue');
      if (centerPush) pushUniqueZone(zoneSquares, to, 'green');
    } else {
      const beforeStartRank =
        (moverColor === 'w' && from.endsWith('1')) || (moverColor === 'b' && from.endsWith('8'));
      const isCentralSquare = ['d4', 'd5', 'e4', 'e5', 'c4', 'c5', 'f4', 'f5'].includes(to);
      facts.push(
        beforeStartRank
          ? `Desarrolla ${movedPieceName} hacia ${to}`
          : `Mejora la coordinación llevando ${movedPieceName} a ${to}`,
      );
      sentences.push(
        beforeStartRank
          ? `${sanEs} activa el ${movedPieceName} hacia ${to} mejorando el desarrollo y el control central.`
          : `${sanEs} recoloca el ${movedPieceName} en ${to}, donde presiona casillas críticas y coordina con el resto de piezas.`,
      );
      pushUniqueHighlight(highlights, to, 'green');
      if (isCentralSquare) pushUniqueZone(zoneSquares, to, 'green');
    }
  }

  // Always add a subtle arrow showing the first attack vector or next PV reply if space remains
  if (rawArrows.length === 0 && targets.length > 0 && !capturedName) {
    rawArrows.push({ from: to, to: targets[0].square, brush: 'yellow' });
  }
  if (!isTrigger && rawArrows.length < 2 && nextReply) {
    rawArrows.push({ from: nextReply.from, to: nextReply.to, brush: nextReply.captured ? 'red' : 'blue' });
  }
  const arrows = sanitizeBoardArrows(fenAfter, rawArrows).slice(0, 2);

  // Append strictly verified chess.js board facts (center pawns, tempo loss, blocked pieces, free development)
  facts.push(
    ...extractFactualBoardContext({
      chessAfter,
      from,
      to,
      pieceType,
      capturedType,
      moverColor,
      plyIndex,
      nextReply,
    }),
  );

  let boardVisualCue: string | undefined;
  if (arrows.length > 0) {
    const first = arrows[0];
    const colorWord =
      first.brush === 'red'
        ? 'roja'
        : first.brush === 'green'
          ? 'verde'
          : first.brush === 'yellow'
            ? 'naranja'
            : 'azul';
    if (nextReply && first.from === nextReply.from && first.to === nextReply.to) {
      boardVisualCue = `Flecha ${colorWord} ${first.from}->${first.to} (respuesta del motor: ${nextReplySanEs ?? nextReply.to})`;
    } else {
      boardVisualCue = `Flecha ${colorWord} ${first.from}->${first.to} (amenaza/objetivo en ${first.to})`;
    }
  }

  return {
    explanation: sentences.join(' '),
    facts,
    arrows,
    highlightSquares: highlights.slice(0, 2),
    zoneSquares: zoneSquares.slice(0, 3),
    boardVisualCue,
  };
}

/**
 * Pure deterministic builder converting a user-played move + Stockfish PV into a rich,
 * step-by-step narrated WhatIfBranch (4-6 plies) with sanitized arrows.
 */
export function buildWhatIfBranchFromPv(params: {
  fenBefore: string;
  playedFrom: string;
  playedTo: string;
  promotion?: 'q' | 'r' | 'b' | 'n';
  baselineEvalCp: number;
  pvUcis: string[];
  evalAfterCp: number;
  mateAfter: number | null;
  depth: number;
  parentBranchId?: string | null;
  anchorLabel?: string;
}): WhatIfBranch | null {
  const {
    fenBefore,
    playedFrom,
    playedTo,
    promotion,
    baselineEvalCp,
    pvUcis,
    evalAfterCp,
    mateAfter,
    depth,
    parentBranchId = null,
    anchorLabel = 'Desvío',
  } = params;

  const chess = new Chess(fenBefore);
  const deviator = chess.turn();
  const baseFullMove = getFullMoveFromFen(fenBefore);
  const basePlyIndex = (baseFullMove - 1) * 2 + (deviator === 'b' ? 1 : 0);
  const startMatDiff =
    computeMaterial(chess, deviator) - computeMaterial(chess, deviator === 'w' ? 'b' : 'w');

  let trigMv;
  try {
    trigMv = chess.move({ from: playedFrom, to: playedTo, promotion });
  } catch {
    return null;
  }
  if (!trigMv) return null;

  const fenAfterTrigger = chess.fen();
  const moverSign = deviator === 'w' ? 1 : -1;
  const evalDeltaMoverCp = (evalAfterCp - baselineEvalCp) * moverSign;
  const { verdict, label: verdictLabel } = classifyWhatIfVerdict(
    evalDeltaMoverCp,
    evalAfterCp,
    mateAfter,
    deviator,
  );

  // Build raw played sequence (trigger + up to 5 Stockfish replies = up to 6 plies)
  interface RawApplied {
    from: string;
    to: string;
    uci: string;
    san: string;
    sanEs: string;
    color: PieceColor;
    piece: string;
    captured?: string;
    promotion?: string;
    flags: string;
    isCheck: boolean;
    isCheckmate: boolean;
    fenBefore: string;
    fenAfter: string;
    plyIndex: number;
    doubledDeltaOpp: number;
  }

  const applied: RawApplied[] = [
    {
      from: trigMv.from,
      to: trigMv.to,
      uci: `${trigMv.from}${trigMv.to}${trigMv.promotion ?? ''}`,
      san: trigMv.san,
      sanEs: toSpanishSan(trigMv.san),
      color: trigMv.color,
      piece: trigMv.piece,
      captured: trigMv.captured,
      promotion: trigMv.promotion,
      flags: trigMv.flags,
      isCheck: chess.inCheck(),
      isCheckmate: chess.isCheckmate(),
      fenBefore,
      fenAfter: fenAfterTrigger,
      plyIndex: basePlyIndex,
      doubledDeltaOpp: 0,
    },
  ];

  const pvSlice = pvUcis.slice(0, 5);
  for (let i = 0; i < pvSlice.length; i++) {
    if (chess.isGameOver()) break;
    const uci = pvSlice[i];
    if (uci.length < 4) break;
    const fBefore = chess.fen();
    const oppColorBefore: PieceColor = chess.turn() === 'w' ? 'b' : 'w';
    const doubledBefore = countDoubledPawns(chess, oppColorBefore);
    let mv;
    try {
      mv = chess.move({
        from: uci.slice(0, 2),
        to: uci.slice(2, 4),
        promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });
    } catch {
      break;
    }
    if (!mv) break;
    const doubledAfter = countDoubledPawns(chess, oppColorBefore);
    applied.push({
      from: mv.from,
      to: mv.to,
      uci: `${mv.from}${mv.to}${mv.promotion ?? ''}`,
      san: mv.san,
      sanEs: toSpanishSan(mv.san),
      color: mv.color,
      piece: mv.piece,
      captured: mv.captured,
      promotion: mv.promotion,
      flags: mv.flags,
      isCheck: chess.inCheck(),
      isCheckmate: chess.isCheckmate(),
      fenBefore: fBefore,
      fenAfter: chess.fen(),
      plyIndex: basePlyIndex + i + 1,
      doubledDeltaOpp: doubledAfter - doubledBefore,
    });
  }

  const endMatDiff =
    computeMaterial(chess, deviator) - computeMaterial(chess, deviator === 'w' ? 'b' : 'w');
  const netMaterialChangeForDeviator = endMatDiff - startMatDiff;

  const steps: WhatIfStep[] = applied.map((item, idx) => {
    const next = applied[idx + 1];
    const built = buildStepExplanationAndVisuals({
      isTrigger: idx === 0,
      plyIndex: item.plyIndex,
      san: item.san,
      sanEs: item.sanEs,
      from: item.from,
      to: item.to,
      pieceType: item.piece,
      capturedType: item.captured,
      promotion: item.promotion,
      isCheck: item.isCheck,
      isCheckmate: item.isCheckmate,
      isCastling: item.flags.includes('k') || item.flags.includes('q'),
      moverColor: item.color,
      fenBefore: item.fenBefore,
      fenAfter: item.fenAfter,
      verdict: idx === 0 ? verdict : undefined,
      evalAfterCp: idx === 0 ? evalAfterCp : undefined,
      evalDeltaMoverCp: idx === 0 ? evalDeltaMoverCp : undefined,
      mateAfter: idx === 0 ? mateAfter : undefined,
      nextReplySanEs: next?.sanEs,
      nextReply: next
        ? {
            from: next.from,
            to: next.to,
            piece: next.piece,
            sanEs: next.sanEs,
            color: next.color,
            captured: next.captured,
            isCheck: next.isCheck,
          }
        : undefined,
      netMaterialChangeForDeviator,
      doubledDeltaOpp: item.doubledDeltaOpp,
      isStep1Punishment: idx === 1 && (verdict === 'error' || verdict === 'grave_error'),
    });

    return {
      index: idx,
      plyIndex: item.plyIndex,
      color: item.color,
      san: item.san,
      sanEs: item.sanEs,
      uci: item.uci,
      from: item.from,
      to: item.to,
      captured: item.captured,
      fenBefore: item.fenBefore,
      fenAfter: item.fenAfter,
      explanation: built.explanation,
      deterministicExplanation: built.explanation,
      facts: built.facts,
      arrows: built.arrows,
      deterministicArrows: built.arrows,
      highlightSquares: built.highlightSquares,
      deterministicHighlights: built.highlightSquares,
      zoneSquares: built.zoneSquares,
      deterministicZones: built.zoneSquares,
      boardVisualCue: built.boardVisualCue,
    };
  });

  const triggerMoveLabel = `${formatMoveNumber(basePlyIndex)} ${toSpanishSan(trigMv.san)}`;
  const summary =
    steps[0]?.explanation ??
    `${triggerMoveLabel}: ${verdictLabel}.`;

  return {
    id: `wi:${basePlyIndex}:${trigMv.from}${trigMv.to}${trigMv.promotion ?? ''}:${Date.now()}`,
    parentBranchId,
    anchorLabel,
    triggerFenBefore: fenBefore,
    triggerUci: `${trigMv.from}${trigMv.to}${trigMv.promotion ?? ''}`,
    triggerSan: trigMv.san,
    triggerSanEs: toSpanishSan(trigMv.san),
    deviator,
    baselineEvalCp,
    evalAfterCp,
    mateAfter,
    evalDeltaMoverCp,
    verdict,
    verdictLabel,
    summary,
    deterministicSummary: summary,
    steps,
    depth,
  };
}

/**
 * Runs Stockfish 19 from the position AFTER the user's deviated move and produces a
 * recursively explorable 4-6 ply WhatIfBranch with deterministic tactical narration.
 */
export async function analyzeWhatIfMove(params: {
  fenBefore: string;
  from: string;
  to: string;
  promotion?: 'q' | 'r' | 'b' | 'n';
  baselineEvalCp: number;
  depth?: number;
  parentBranchId?: string | null;
  anchorLabel?: string;
}): Promise<WhatIfBranch | null> {
  const probe = new Chess(params.fenBefore);
  let mv;
  try {
    mv = probe.move({ from: params.from, to: params.to, promotion: params.promotion });
  } catch {
    return null;
  }
  if (!mv) return null;

  const uci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
  const cached = getCachedWhatIfBranch(params.fenBefore, uci);
  if (cached) {
    return {
      ...cached,
      parentBranchId: params.parentBranchId ?? cached.parentBranchId,
      anchorLabel: params.anchorLabel ?? cached.anchorLabel,
    };
  }

  const fenAfter = probe.fen();
  const targetDepth = Math.min(15, Math.max(13, params.depth ?? 14));
  const res = await stockfish.analyzePosition(fenAfter, {
    depth: targetDepth,
    multiPv: 1,
    movetimeMs: 1400,
  });

  const pvUcis: string[] = [...(res.lines[0]?.pv ?? (res.bestMove ? [res.bestMove] : []))];

  // Guarantee 4–5 concrete plies even if Stockfish returned a short TT-truncated PV
  if (pvUcis.length < 4) {
    const extProbe = new Chess(fenAfter);
    const validApplied: string[] = [];
    for (const u of pvUcis) {
      if (extProbe.isGameOver() || u.length < 4) break;
      try {
        const appliedMv = extProbe.move({
          from: u.slice(0, 2),
          to: u.slice(2, 4),
          promotion: u.length === 5 ? (u[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        if (!appliedMv) break;
        validApplied.push(u);
      } catch {
        break;
      }
    }
    pvUcis.length = 0;
    pvUcis.push(...validApplied);

    let extIters = 0;
    while (pvUcis.length < 4 && !extProbe.isGameOver() && extIters < 3) {
      extIters += 1;
      const extRes = await stockfish.analyzePosition(extProbe.fen(), {
        depth: 12,
        multiPv: 1,
        movetimeMs: 320,
      });
      const extPv = extRes.lines[0]?.pv ?? (extRes.bestMove ? [extRes.bestMove] : []);
      let progressed = false;
      for (const u of extPv) {
        if (pvUcis.length >= 5 || extProbe.isGameOver() || u.length < 4) break;
        try {
          const appliedMv = extProbe.move({
            from: u.slice(0, 2),
            to: u.slice(2, 4),
            promotion: u.length === 5 ? (u[4] as 'q' | 'r' | 'b' | 'n') : undefined,
          });
          if (!appliedMv) break;
          pvUcis.push(u);
          progressed = true;
        } catch {
          break;
        }
      }
      if (!progressed) break;
    }
  }

  const built = buildWhatIfBranchFromPv({
    fenBefore: params.fenBefore,
    playedFrom: params.from,
    playedTo: params.to,
    promotion: params.promotion,
    baselineEvalCp: params.baselineEvalCp,
    pvUcis,
    evalAfterCp: res.scoreCp,
    mateAfter: res.mate,
    depth: res.depth,
    parentBranchId: params.parentBranchId ?? null,
    anchorLabel: params.anchorLabel ?? `${formatMoveNumber(getTurnFromFen(params.fenBefore) === 'w' ? (getFullMoveFromFen(params.fenBefore) - 1) * 2 : (getFullMoveFromFen(params.fenBefore) - 1) * 2 + 1)} ${toSpanishSan(mv.san)}`,
  });
  if (built) saveCachedWhatIfBranch(built);
  return built;
}
