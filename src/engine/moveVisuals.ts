import { Chess, type PieceSymbol, type Square } from 'chess.js';
import type { CoachArrow, PieceColor } from '../types/chess';
import type { BoardSquareHighlight } from '../types/fundamentals';

const PIECE_VALUE: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 100,
};

const CENTER_SQ = new Set(['c4', 'd4', 'e4', 'f4', 'c5', 'd5', 'e5', 'f5']);

/**
 * Computes rich, didactic arrows & colored square highlights for ANY move in an opening:
 * - Green/Yellow: the move played
 * - Red: enemy pieces/pawns directly attacked (or pinned pieces + target behind)
 * - Blue: own endangered pieces defended, or long open diagonal/file newly controlled
 */
export function buildOpeningMoveVisuals(params: {
  fenBefore: string;
  fenAfter: string;
  from: string;
  to: string;
  moverColor: PieceColor;
}): {
  arrows: CoachArrow[];
  highlightSquares: BoardSquareHighlight[];
} {
  const { fenBefore, fenAfter, from, to, moverColor } = params;
  const arrows: CoachArrow[] = [
    { from, to, brush: moverColor === 'w' ? 'green' : 'yellow' },
  ];
  const highlightSquares: BoardSquareHighlight[] = [
    { square: to, brush: moverColor === 'w' ? 'green' : 'yellow' },
  ];

  const chessAfter = new Chess(fenAfter);
  const movedPiece = chessAfter.get(to as Square);
  if (!movedPiece) return { arrows, highlightSquares };

  const enemy: PieceColor = moverColor === 'w' ? 'b' : 'w';

  // 1. Direct attacks from destination square -> RED arrows + RED highlight
  try {
    const parts = fenAfter.split(' ');
    parts[1] = moverColor;
    parts[3] = '-';
    const probe = new Chess(parts.join(' '));
    const pseudo = probe.moves({ square: to as Square, verbose: true });
    const targets: Array<{ sq: Square; val: number }> = [];
    for (const m of pseudo) {
      const occ = chessAfter.get(m.to);
      if (occ && occ.color === enemy) {
        if (occ.type !== 'p' || CENTER_SQ.has(m.to) || m.to === 'f7' || m.to === 'f2' || m.to === 'b7' || m.to === 'b2') {
          targets.push({ sq: m.to, val: PIECE_VALUE[occ.type] });
        }
      }
    }
    targets.sort((a, b) => b.val - a.val);
    for (const t of targets.slice(0, 2)) {
      arrows.push({ from: to, to: t.sq, brush: 'red' });
      highlightSquares.push({ square: t.sq, brush: 'red' });
    }
  } catch {
    // Ignore illegal flipped check states
  }

  // 2. Pin ray detection (Bishop/Rook/Queen pinning an enemy piece to King/Queen) -> RED highlight on both
  if (movedPiece.type === 'b' || movedPiece.type === 'r' || movedPiece.type === 'q') {
    const dirs =
      movedPiece.type === 'b'
        ? [[1, 1], [1, -1], [-1, 1], [-1, -1]]
        : movedPiece.type === 'r'
          ? [[1, 0], [-1, 0], [0, 1], [0, -1]]
          : [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
    const f0 = to.charCodeAt(0) - 97;
    const r0 = Number(to[1]) - 1;
    for (const [df, dr] of dirs) {
      let f = f0 + df;
      let r = r0 + dr;
      let firstEnemy: Square | null = null;
      while (f >= 0 && f < 8 && r >= 0 && r < 8) {
        const sq = `${String.fromCharCode(97 + f)}${r + 1}` as Square;
        const occ = chessAfter.get(sq);
        if (occ) {
          if (!firstEnemy) {
            if (occ.color === enemy && occ.type !== 'k' && occ.type !== 'p') {
              firstEnemy = sq;
            } else {
              break;
            }
          } else {
            if (occ.color === enemy && (occ.type === 'k' || occ.type === 'q')) {
              if (!arrows.some((a) => a.from === to && a.to === sq)) {
                arrows.push({ from: to, to: sq, brush: 'red' });
              }
              highlightSquares.push({ square: firstEnemy, brush: 'red' });
              highlightSquares.push({ square: sq, brush: 'red' });
            }
            break;
          }
        }
        f += df;
        r += dr;
      }
    }
  }

  // 3. Own previously-attacked piece now defended -> BLUE arrow + BLUE highlight
  try {
    const chessBefore = new Chess(fenBefore);
    const pBefore = fenBefore.split(' ');
    pBefore[1] = enemy;
    pBefore[3] = '-';
    const enemyProbe = new Chess(pBefore.join(' '));
    const endangered = new Set<Square>();
    for (const em of enemyProbe.moves({ verbose: true })) {
      const occ = chessBefore.get(em.to);
      if (occ && occ.color === moverColor && occ.type !== 'k') endangered.add(em.to);
    }

    if (endangered.size > 0) {
      const f1 = to.charCodeAt(0) - 97;
      const r1 = Number(to[1]) - 1;
      for (const ownSq of endangered) {
        if (ownSq === to) continue;
        const f2 = ownSq.charCodeAt(0) - 97;
        const r2 = Number(ownSq[1]) - 1;
        const df = f2 - f1;
        const dr = r2 - r1;
        let defends = false;
        if (movedPiece.type === 'p') {
          defends = Math.abs(df) === 1 && dr === (moverColor === 'w' ? 1 : -1);
        } else if (movedPiece.type === 'n') {
          defends = (Math.abs(df) === 2 && Math.abs(dr) === 1) || (Math.abs(df) === 1 && Math.abs(dr) === 2);
        } else if (movedPiece.type === 'b' || movedPiece.type === 'r' || movedPiece.type === 'q') {
          const isDiag = Math.abs(df) === Math.abs(dr);
          const isOrtho = df === 0 || dr === 0;
          if ((movedPiece.type === 'b' && isDiag) || (movedPiece.type === 'r' && isOrtho) || (movedPiece.type === 'q' && (isDiag || isOrtho))) {
            const sf = Math.sign(df);
            const sr = Math.sign(dr);
            let cf = f1 + sf;
            let cr = r1 + sr;
            let blocked = false;
            while (cf !== f2 || cr !== r2) {
              if (chessAfter.get(`${String.fromCharCode(97 + cf)}${cr + 1}` as Square)) {
                blocked = true;
                break;
              }
              cf += sf;
              cr += sr;
            }
            defends = !blocked;
          }
        }
        if (defends) {
          arrows.push({ from: to, to: ownSq, brush: 'blue' });
          highlightSquares.push({ square: ownSq, brush: 'blue' });
          break;
        }
      }
    }
  } catch {
    // Ignore
  }

  // 4. Long diagonal / open file control highlight for fianchetto bishops & centralized rooks
  if (movedPiece.type === 'b' && ['g2', 'b2', 'g7', 'b7'].includes(to) && arrows.length <= 2) {
    const farTarget = to === 'g2' ? 'a8' : to === 'b2' ? 'h8' : to === 'g7' ? 'a1' : 'h1';
    arrows.push({ from: to, to: farTarget, brush: 'blue' });
  } else if (movedPiece.type === 'r' && ['c', 'd', 'e', 'f'].includes(to[0]) && arrows.length <= 2) {
    const farRank = moverColor === 'w' ? '7' : '2';
    const farSq = `${to[0]}${farRank}`;
    if (farSq !== to) arrows.push({ from: to, to: farSq, brush: 'blue' });
  }

  // Deduplicate highlights by square (keeping highest priority brush)
  const seenSq = new Map<string, BoardSquareHighlight>();
  for (const h of highlightSquares) {
    if (!seenSq.has(h.square) || h.brush === 'red') seenSq.set(h.square, h);
  }

  return {
    arrows: arrows.slice(0, 4),
    highlightSquares: Array.from(seenSq.values()).slice(0, 5),
  };
}

export interface AmateurPlanDiagnostics {
  structureSquares: BoardSquareHighlight[];
  whitePlanArrows: CoachArrow[];
  whitePlanHighlights: BoardSquareHighlight[];
  blackPlanArrows: CoachArrow[];
  blackPlanHighlights: BoardSquareHighlight[];
  amateurWeaknesses: string[];
  whiteExpansionHint: string;
  blackExpansionHint: string;
}

/**
 * Deterministically inspects the final theory FEN to highlight:
 * - Current structural features (isolated/doubled pawns, central pawns)
 * - Concrete enemy weaknesses to attack (red highlights)
 * - Concrete expansion zones & active maneuvers (green arrows for White, yellow for Black)
 */
export function buildAmateurPlanDiagnostics(fen: string): AmateurPlanDiagnostics {
  const chess = new Chess(fen);
  const board = chess.board();

  const whitePawnsByFile: number[][] = Array.from({ length: 8 }, () => []);
  const blackPawnsByFile: number[][] = Array.from({ length: 8 }, () => []);
  const structureSquares: BoardSquareHighlight[] = [];
  const whiteWeakSquares: BoardSquareHighlight[] = [];
  const blackWeakSquares: BoardSquareHighlight[] = [];
  const amateurWeaknesses: string[] = [];

  const fileChar = (f: number) => String.fromCharCode(97 + f);

  let wQueenside = 0;
  let bQueenside = 0;
  let wKingside = 0;
  let bKingside = 0;

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f];
      if (!p || p.type !== 'p') continue;
      const rank = 8 - r;
      const sq = `${fileChar(f)}${rank}`;
      if (p.color === 'w') {
        whitePawnsByFile[f].push(rank);
        if (f <= 2) wQueenside++;
        if (f >= 5) wKingside++;
        if (f >= 2 && f <= 5) structureSquares.push({ square: sq, brush: 'green' });
      } else {
        blackPawnsByFile[f].push(rank);
        if (f <= 2) bQueenside++;
        if (f >= 5) bKingside++;
        if (f >= 2 && f <= 5) structureSquares.push({ square: sq, brush: 'yellow' });
      }
    }
  }

  // Detect isolated & doubled pawns for both sides (concrete amateur targets!)
  for (let f = 0; f < 8; f++) {
    // White pawns
    if (whitePawnsByFile[f].length > 0) {
      const hasNeighbor =
        (f > 0 && whitePawnsByFile[f - 1].length > 0) ||
        (f < 7 && whitePawnsByFile[f + 1].length > 0);
      if (!hasNeighbor) {
        const sq = `${fileChar(f)}${whitePawnsByFile[f][0]}`;
        whiteWeakSquares.push({ square: sq, brush: 'red' });
        amateurWeaknesses.push(
          `Peón blanco aislado en ${sq}: no tiene peones vecinos que lo protejan, por lo que las Negras pueden atacarlo y bloquear la casilla de delante.`,
        );
      }
      if (whitePawnsByFile[f].length >= 2) {
        const sq = `${fileChar(f)}${whitePawnsByFile[f][0]}`;
        whiteWeakSquares.push({ square: sq, brush: 'red' });
        amateurWeaknesses.push(
          `Peones blancos doblados en la columna ${fileChar(f)}: se estorban entre sí y las Negras pueden fijarlos como objetivo.`,
        );
      }
    }
    // Black pawns
    if (blackPawnsByFile[f].length > 0) {
      const hasNeighbor =
        (f > 0 && blackPawnsByFile[f - 1].length > 0) ||
        (f < 7 && blackPawnsByFile[f + 1].length > 0);
      if (!hasNeighbor) {
        const sq = `${fileChar(f)}${blackPawnsByFile[f][0]}`;
        blackWeakSquares.push({ square: sq, brush: 'red' });
        amateurWeaknesses.push(
          `Peón negro aislado en ${sq}: sin peones a los lados que lo defiendan, las Blancas pueden rodearlo y presionarlo con sus piezas.`,
        );
      }
      if (blackPawnsByFile[f].length >= 2) {
        const sq = `${fileChar(f)}${blackPawnsByFile[f][0]}`;
        blackWeakSquares.push({ square: sq, brush: 'red' });
        amateurWeaknesses.push(
          `Peones negros doblados en la columna ${fileChar(f)}: son menos flexibles y ofrecen un objetivo fijo para las Blancas.`,
        );
      }
    }
  }

  // Detect uncastled kings as active targets
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const p = board[r][f];
      if (p?.type === 'k') {
        const sq = `${fileChar(f)}${8 - r}`;
        if (p.color === 'w' && (sq === 'e1' || sq === 'd1')) {
          whiteWeakSquares.push({ square: sq, brush: 'red' });
          amateurWeaknesses.push(`El rey blanco sigue en el centro (${sq}): las Negras pueden intentar abrir líneas antes de que se ponga a salvo.`);
        } else if (p.color === 'b' && (sq === 'e8' || sq === 'd8')) {
          blackWeakSquares.push({ square: sq, brush: 'red' });
          amateurWeaknesses.push(`El rey negro sigue en el centro (${sq}): las Blancas deben abrir columnas centrales cuanto antes.`);
        }
      }
    }
  }

  // Expansion zones based on real pawn majority / central presence
  const whiteExpansionHint =
    wQueenside > bQueenside
      ? 'Zona de expansión blanca: tienes más peones en el flanco de dama (columnas a–c). Empújalos con apoyo de tus piezas para crear un peón libre.'
      : wKingside > bKingside
        ? 'Zona de expansión blanca: tienes ventaja de peones en el flanco de rey (columnas f–h), ideal para ganar espacio y presionar el enroque rival.'
        : 'Zona de acción blanca: lucha por las columnas centrales abiertas y busca mejorar tus piezas menos activas antes de lanzar un avance de peón.';

  const blackExpansionHint =
    bQueenside > wQueenside
      ? 'Zona de expansión negra: tienes mayoría de peones en el flanco de dama (columnas a–c), perfecta para crear contrajuego o un peón libre en el final.'
      : bKingside > wKingside
        ? 'Zona de expansión negra: cuentas con mayoría en el flanco de rey (columnas f–h) para ganar terreno y presionar hacia el rey blanco.'
        : 'Zona de acción negra: busca romper el centro blanco en el momento oportuno y colocar tus torres en columnas abiertas o semiabiertas.';

  // Active plan arrows per side (prioritizing pawn breaks, rook activations to open files, and central piece maneuvers)
  const buildSideArrows = (color: PieceColor, brush: 'green' | 'yellow'): CoachArrow[] => {
    const parts = fen.split(' ');
    parts[1] = color;
    parts[3] = '-';
    try {
      const c = new Chess(parts.join(' '));
      const moves = c.moves({ verbose: true });
      const scored = moves
        .filter((m) => m.piece !== 'k')
        .map((m) => {
          let score = 0;
          const fIdx = m.to.charCodeAt(0) - 97;
          const rank = Number(m.to[1]);
          const ownPawns = color === 'w' ? whitePawnsByFile[fIdx] : blackPawnsByFile[fIdx];
          if (m.piece === 'r' && ownPawns.length === 0 && fIdx >= 2 && fIdx <= 5) score += 7;
          if (m.piece === 'p' && fIdx >= 2 && fIdx <= 5 && rank >= 4 && rank <= 5) score += 6;
          if (m.piece === 'n' && fIdx >= 2 && fIdx <= 5 && rank >= 3 && rank <= 6) score += 5;
          if (m.piece === 'b' && fIdx >= 1 && fIdx <= 6 && rank >= 3 && rank <= 6) score += 4;
          if (m.captured) score += 2;
          return { m, score };
        })
        .sort((a, b) => b.score - a.score);

      const usedFrom = new Set<string>();
      const out: CoachArrow[] = [];
      for (const s of scored) {
        if (usedFrom.has(s.m.from)) continue;
        usedFrom.add(s.m.from);
        out.push({ from: s.m.from, to: s.m.to, brush });
        if (out.length >= 3) break;
      }
      return out;
    } catch {
      return [];
    }
  };

  return {
    structureSquares,
    whitePlanArrows: buildSideArrows('w', 'green'),
    whitePlanHighlights: blackWeakSquares.slice(0, 3),
    blackPlanArrows: buildSideArrows('b', 'yellow'),
    blackPlanHighlights: whiteWeakSquares.slice(0, 3),
    amateurWeaknesses: amateurWeaknesses.slice(0, 3),
    whiteExpansionHint,
    blackExpansionHint,
  };
}
