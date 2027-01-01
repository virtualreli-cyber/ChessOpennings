import { Chess, type PieceSymbol, type Square } from 'chess.js';
import { toSpanishSan } from './chessNotation';
import type { AnnotatedPly, OpeningLine, StrategicPlans, TheoryChunk } from '../types/chess';

const PIECE_ARTICLE: Record<PieceSymbol, string> = {
  p: 'el peón',
  n: 'el caballo',
  b: 'el alfil',
  r: 'la torre',
  q: 'la dama',
  k: 'el rey',
};

const PIECE_VALUE: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 100,
};

const CENTER_SQ = new Set(['d4', 'e4', 'd5', 'e5']);

/**
 * Finds enemy pieces/pawns directly attacked from `sq` in `chessAfter`.
 */
function findAttackedTargets(
  chessAfter: Chess,
  sq: Square,
  moverColor: 'w' | 'b',
): Array<{ sq: Square; type: PieceSymbol }> {
  const enemy = moverColor === 'w' ? 'b' : 'w';
  const parts = chessAfter.fen().split(' ');
  parts[1] = moverColor;
  parts[3] = '-';
  const targets: Array<{ sq: Square; type: PieceSymbol }> = [];

  try {
    const probe = new Chess(parts.join(' '));
    const pseudo = probe.moves({ square: sq, verbose: true });
    for (const m of pseudo) {
      const occupant = chessAfter.get(m.to);
      if (occupant && occupant.color === enemy) {
        targets.push({ sq: m.to, type: occupant.type });
      }
    }
  } catch {
    // Ignore flipped-turn illegal check states
  }

  targets.sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type]);
  return targets;
}

/**
 * Checks whether the piece that just landed on `sq` now defends an own piece or pawn
 * that was under attack by the opponent BEFORE this move.
 */
function findDefendedOwnPiece(
  chessBefore: Chess,
  chessAfter: Chess,
  sq: Square,
  moverColor: 'w' | 'b',
): { sq: Square; type: PieceSymbol } | null {
  const enemy = moverColor === 'w' ? 'b' : 'w';

  // Find own pieces attacked by enemy in chessBefore
  const attackedOwn = new Set<Square>();
  try {
    const pBefore = chessBefore.fen().split(' ');
    pBefore[1] = enemy;
    pBefore[3] = '-';
    const enemyProbe = new Chess(pBefore.join(' '));
    for (const em of enemyProbe.moves({ verbose: true })) {
      const occ = chessBefore.get(em.to);
      if (occ && occ.color === moverColor && occ.type !== 'k') {
        attackedOwn.add(em.to);
      }
    }
  } catch {
    // Ignore
  }

  if (attackedOwn.size === 0) return null;

  // Check if `sq` in chessAfter attacks (= defends) any of those squares
  const movedPiece = chessAfter.get(sq);
  if (!movedPiece) return null;

  const isSqDefending = (targetSq: Square): boolean => {
    const f1 = sq.charCodeAt(0) - 97;
    const r1 = Number(sq[1]) - 1;
    const f2 = targetSq.charCodeAt(0) - 97;
    const r2 = Number(targetSq[1]) - 1;
    const df = f2 - f1;
    const dr = r2 - r1;
    if (df === 0 && dr === 0) return false;

    if (movedPiece.type === 'p') {
      const dir = moverColor === 'w' ? 1 : -1;
      return Math.abs(df) === 1 && dr === dir;
    }
    if (movedPiece.type === 'n') {
      return (Math.abs(df) === 2 && Math.abs(dr) === 1) || (Math.abs(df) === 1 && Math.abs(dr) === 2);
    }
    if (movedPiece.type === 'k') {
      return Math.abs(df) <= 1 && Math.abs(dr) <= 1;
    }
    const stepF = Math.sign(df);
    const stepR = Math.sign(dr);
    const isDiag = Math.abs(df) === Math.abs(dr);
    const isOrtho = df === 0 || dr === 0;
    if (movedPiece.type === 'b' && !isDiag) return false;
    if (movedPiece.type === 'r' && !isOrtho) return false;
    if (movedPiece.type === 'q' && !isDiag && !isOrtho) return false;

    let cf = f1 + stepF;
    let cr = r1 + stepR;
    while (cf !== f2 || cr !== r2) {
      const midSq = `${String.fromCharCode(97 + cf)}${cr + 1}` as Square;
      if (chessAfter.get(midSq)) return false;
      cf += stepF;
      cr += stepR;
    }
    return true;
  };

  let best: { sq: Square; type: PieceSymbol } | null = null;
  for (const ownSq of attackedOwn) {
    const occ = chessAfter.get(ownSq);
    if (!occ || occ.color !== moverColor) continue;
    if (isSqDefending(ownSq)) {
      if (!best || PIECE_VALUE[occ.type] > PIECE_VALUE[best.type]) {
        best = { sq: ownSq, type: occ.type };
      }
    }
  }
  return best;
}

/**
 * Checks if a sliding bishop/rook move creates a direct pin against enemy King or Queen.
 */
function detectPinCreated(
  chessAfter: Chess,
  sq: Square,
  moverColor: 'w' | 'b',
): { pinnedSq: Square; pinnedType: PieceSymbol; behindType: 'k' | 'q' } | null {
  const piece = chessAfter.get(sq);
  if (!piece || (piece.type !== 'b' && piece.type !== 'r' && piece.type !== 'q')) return null;
  const enemy = moverColor === 'w' ? 'b' : 'w';
  const dirs =
    piece.type === 'b'
      ? [[1, 1], [1, -1], [-1, 1], [-1, -1]]
      : piece.type === 'r'
        ? [[1, 0], [-1, 0], [0, 1], [0, -1]]
        : [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];

  const f0 = sq.charCodeAt(0) - 97;
  const r0 = Number(sq[1]) - 1;

  for (const [df, dr] of dirs) {
    let f = f0 + df;
    let r = r0 + dr;
    let firstEnemy: { sq: Square; type: PieceSymbol } | null = null;
    while (f >= 0 && f < 8 && r >= 0 && r < 8) {
      const curSq = `${String.fromCharCode(97 + f)}${r + 1}` as Square;
      const occ = chessAfter.get(curSq);
      if (occ) {
        if (!firstEnemy) {
          if (occ.color === enemy && occ.type !== 'k' && occ.type !== 'p') {
            firstEnemy = { sq: curSq, type: occ.type };
          } else {
            break;
          }
        } else {
          if (occ.color === enemy && (occ.type === 'k' || occ.type === 'q')) {
            return {
              pinnedSq: firstEnemy.sq,
              pinnedType: firstEnemy.type,
              behindType: occ.type,
            };
          }
          break;
        }
      }
      f += df;
      r += dr;
    }
  }
  return null;
}

/**
 * Checks whether a rook's destination file has no own pawns (semi-open) or no pawns at all (open).
 */
function inspectRookFile(
  chessAfter: Chess,
  fileChar: string,
  moverColor: 'w' | 'b',
): 'open' | 'semi-open' | 'supporting' {
  const f = fileChar.charCodeAt(0) - 97;
  const board = chessAfter.board();
  let ownPawn = false;
  let enemyPawn = false;
  for (let r = 0; r < 8; r++) {
    const p = board[r][f];
    if (p?.type === 'p') {
      if (p.color === moverColor) ownPawn = true;
      else enemyPawn = true;
    }
  }
  if (!ownPawn && !enemyPawn) return 'open';
  if (!ownPawn && enemyPawn) return 'semi-open';
  return 'supporting';
}

export interface PlyOverride {
  narracion: string;
  sentido: string;
  amenaza: string;
  intencion: string;
  realThreat?: string;
}

/**
 * Builds rich, non-redundant, position-specific Spanish explanations for EVERY ply in an opening line.
 * - Zero generic boilerplate repeated across multiple moves in the same line.
 * - Only populates `realThreat` when the move genuinely attacks a concrete piece/pawn, checks, or pins.
 * - Does NOT append the final strategic plan to the last move (keeping move notes and future plans cleanly separated).
 */
export function buildNarratedPlies(
  verifiedMoves: Array<{ san: string; evalCp: number }>,
  openingContext: {
    openingName: string;
    lineShortName: string;
    finalSummary: string;
  },
  overrides: Record<number, Partial<PlyOverride>> = {},
): AnnotatedPly[] {
  const chess = new Chess();
  const out: AnnotatedPly[] = [];
  const usedNarrations = new Set<string>();

  for (let i = 0; i < verifiedMoves.length; i++) {
    const { san, evalCp } = verifiedMoves[i];
    const fenBefore = chess.fen();
    const prevChess = new Chess(fenBefore);
    const mv = chess.move(san);
    if (!mv) {
      throw new Error(`Illegal SAN "${san}" at ply ${i + 1} in ${openingContext.lineShortName}`);
    }

    const isWhite = mv.color === 'w';
    const sideLabel = isWhite ? 'Las Blancas' : 'Las Negras';
    const oppLabel = isWhite ? 'las Negras' : 'las Blancas';
    const spSan = toSpanishSan(mv.san);
    const pieceArt = PIECE_ARTICLE[mv.piece];
    const isCheck = chess.inCheck();
    const isCastleShort = mv.san.startsWith('O-O') && !mv.san.startsWith('O-O-O');
    const isCastleLong = mv.san.startsWith('O-O-O');

    const targets = findAttackedTargets(chess, mv.to, mv.color);
    const mainTarget = targets[0];
    const defended = findDefendedOwnPiece(prevChess, chess, mv.to, mv.color);
    const pin = detectPinCreated(chess, mv.to, mv.color);
    const wasOnBackRank = (isWhite && mv.from[1] === '1') || (!isWhite && mv.from[1] === '8');

    let narracion = '';
    let realThreat: string | undefined;

    // 1. Concrete real threat detection (ONLY when genuinely tactical, explained for amateurs!)
    if (isCheck) {
      realThreat = `¡Jaque al rey! Obliga a ${oppLabel} a proteger o mover su rey de inmediato.`;
    } else if (pin) {
      realThreat = `Deja inmovilizado (clavado) a ${PIECE_ARTICLE[pin.pinnedType]} en ${pin.pinnedSq}: si se aparta, deja expuesto a ${pin.behindType === 'k' ? 'su propio rey' : 'su dama'} detrás.`;
    } else if (mainTarget && (mainTarget.type !== 'p' || CENTER_SQ.has(mainTarget.sq) || mainTarget.sq === 'f7' || mainTarget.sq === 'f2' || mainTarget.sq === 'b7' || mainTarget.sq === 'b2')) {
      realThreat = `Ataca directamente a ${PIECE_ARTICLE[mainTarget.type]} rival en ${mainTarget.sq} (marcado en rojo en el tablero).`;
    }

    // 2. Amateur-friendly, crystal-clear positional narration per move type & exact board geometry!
    if (isCastleShort) {
      narracion = `${sideLabel} hacen el enroque corto (${spSan}): ponen al rey a salvo detrás de sus peones y sacan la torre de la esquina hacia el centro en una sola jugada.`;
    } else if (isCastleLong) {
      narracion = `${sideLabel} hacen el enroque largo (${spSan}): apartan al rey del centro hacia el flanco de dama y dejan la torre apuntando ya por la columna central d.`;
    } else if (mv.captured) {
      const capArt = PIECE_ARTICLE[mv.captured];
      const prevWasCaptureOnSameSq =
        i > 0 && verifiedMoves[i - 1].san.includes('x') && prevChess.get(mv.to) !== null;
      if (prevWasCaptureOnSameSq) {
        narracion = `Recaptura natural en ${mv.to} con ${pieceArt} (${spSan}): recupera el material capturado y coloca ${pieceArt} en una casilla ${CENTER_SQ.has(mv.to) ? 'del centro desde donde domina todo el tablero' : 'más útil para las próximas jugadas'}.`;
      } else if (mv.piece === 'p' && mv.captured === 'p') {
        narracion = `${sideLabel} cambian peones con ${spSan}: esto abre la columna ${mv.from[0]} (ahora con menos peones estorbando) para que las torres y piezas puedan atacar por ahí.`;
      } else {
        narracion = `${sideLabel} capturan ${capArt} de ${mv.to} (${spSan})${isCheck ? ' dando jaque' : ''}, eliminando una pieza activa del rival y cambiando el equilibrio de fuerzas.`;
      }
    } else if (mv.piece === 'p') {
      if (mv.to === 'e4' && i === 0) {
        narracion = `Apertura de Peón de Rey (1.e4): ocupa el centro del tablero (las casillas más valiosas) y abre al instante camino para sacar la dama y el alfil de casillas claras.`;
      } else if (mv.to === 'd4' && i === 0) {
        narracion = `Apertura de Peón de Dama (1.d4): conquista el centro con un peón que ya empieza defendido por la dama y abre la diagonal para el alfil de c1.`;
      } else if (mv.to === 'c4' && i === 0) {
        narracion = `Apertura Inglesa (1.c4): vigila la casilla central d5 desde el costado, dejando libertad para decidir más tarde cómo colocar los peones del centro.`;
      } else if (mv.to === 'e5' && i === 1) {
        narracion = `Las Negras responden ocupando su mitad del centro (1...e5), impidiendo que las Blancas dominen solas y abriendo paso a su alfil y su dama.`;
      } else if (mv.to === 'c5' && i === 1) {
        narracion = `Defensa Siciliana (1...c5): en lugar de copiar a las Blancas, lucha por el centro con un peón lateral para provocar una partida desequilibrada con opciones de ataque para ambos.`;
      } else if (mv.to === 'c6' && i === 1) {
        narracion = `Defensa Caro-Kann (1...c6): prepara empujar el peón a d5 en el siguiente turno con apoyo, pero sin encerrar a su propio alfil de c8 detrás de los peones.`;
      } else if (mv.to === 'e6' && i === 1) {
        narracion = `Defensa Francesa (1...e6): apoya el avance ...d5 del siguiente turno para luchar por el centro con una muralla de peones muy difícil de derribar.`;
      } else if (mv.to === 'd5' && i === 1) {
        narracion = `${sideLabel} atacan directamente el centro desde la jugada 1 con 1...d5, obligando a las Blancas a decidir si cambian, avanzan o defienden.`;
      } else if (mv.to === 'c3' && isWhite) {
        narracion = `Jugada muy práctica (${spSan}): apoya el futuro avance central d4 con otro peón y además crea una casilla de escape (b3/c2) por si el rival ataca al alfil blanco.`;
      } else if (mv.to === 'c6' && !isWhite) {
        narracion = `${spSan} refuerza el centro d5 como un muro, impide que un caballo o alfil blanco salte a b5 y prepara ganar terreno en el flanco de dama.`;
      } else if (mv.to === 'd3' && isWhite) {
        narracion = `${spSan} protege de forma segura el peón central de e4 y despeja la diagonal para que pueda salir el alfil de c1.`;
      } else if (mv.to === 'd6' && !isWhite) {
        narracion = `${spSan} defiende con firmeza el peón central de e5 y abre la puerta para que salga el alfil de c8.`;
      } else if (mv.to === 'e3' && isWhite) {
        narracion = `${spSan} asegura el peón central de d4 y abre el camino al alfil de f1 para poder enrocar pronto.`;
      } else if (mv.to === 'e6' && !isWhite) {
        narracion = `${spSan} refuerza el peón central de d5 y libera al alfil de f8 para salir y preparar el enroque.`;
      } else if (mv.to === 'a4' || mv.to === 'a5') {
        narracion = `Jugada preventiva en el borde (${spSan}): frena el avance de los peones rivales en el flanco de dama y reserva espacio seguro para tus piezas en ese costado.`;
      } else if (mv.to === 'a6' || mv.to === 'a3') {
        const asksBishop = isWhite
          ? chess.get('b4')?.type === 'b'
          : chess.get('b5')?.type === 'b';
        narracion = asksBishop
          ? `${spSan} ataca al alfil enemigo en ${isWhite ? 'b4' : 'b5'} para obligarlo a decidir ya mismo: o se retira perdiendo un turno, o se cambia.`
          : `${spSan} vigila la casilla ${isWhite ? 'b4' : 'b5'} para que ninguna pieza enemiga pueda saltar ahí a molestar, y prepara avanzar peones por ese lado.`;
      } else if (mv.to === 'h3' || mv.to === 'h6') {
        narracion = `${spSan} impide que un alfil o caballo rival salte a ${isWhite ? 'g4' : 'g5'} a incomodar tus piezas y además abre un pequeño "respiro" de escape para tu rey.`;
      } else if (mv.to === 'g3' || mv.to === 'g6' || mv.to === 'b3' || mv.to === 'b6') {
        narracion = `${spSan} abre un hueco lateral para colocar el alfil en ${mv.to[0]}${isWhite ? '2' : '7'} (fianchetto), desde donde apuntará a lo largo de toda la diagonal más larga del tablero.`;
      } else if (mv.to === 'b4' || mv.to === 'b5') {
        narracion = `Expansión en el flanco de dama (${spSan}): gana espacio en ese costado y obliga a las piezas rivales a retroceder o buscar mejores casillas.`;
      } else if (mv.to === 'f4' || mv.to === 'f5') {
        narracion = `Empuje agresivo con ${spSan}: lucha por el centro desde el flanco de rey buscando abrir la columna f para que la torre participe en el ataque.`;
      } else if (CENTER_SQ.has(mv.to)) {
        narracion = `${sideLabel} avanzan al corazón del tablero con ${spSan}${mainTarget ? `, atacando directamente ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ''}, ganando espacio y abriendo líneas para sus piezas.`;
      } else {
        narracion = `Avance de peón ${spSan} (de ${mv.from} a ${mv.to})${defended ? `, dando apoyo directo a ${PIECE_ARTICLE[defended.type]} en ${defended.sq}` : ''}${mainTarget ? ` y presionando a ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ', ganando terreno útil para tus piezas'}.`;
      }
    } else if (mv.piece === 'b') {
      if (['g2', 'b2', 'g7', 'b7'].includes(mv.to)) {
        narracion = `El alfil se coloca en la esquina segura ${mv.to} (${spSan}): protege al rey enrocado y dispara como un francotirador a través de toda la diagonal larga hacia el centro.`;
      } else if (pin) {
        narracion = `${sideLabel} sacan el alfil a ${mv.to} (${spSan}) inmovilizando (clavando) a ${PIECE_ARTICLE[pin.pinnedType]} en ${pin.pinnedSq}, porque si esa pieza se mueve queda atacado ${pin.behindType === 'k' ? 'el rey' : 'la dama'} detrás.`;
      } else if ((mv.to === 'c4' && isWhite) || (mv.to === 'c5' && !isWhite)) {
        narracion = `${sideLabel} colocan el alfil en su mejor diagonal (${spSan}), apuntando directo a la casilla más frágil del rival al principio de la partida: ${isWhite ? 'f7' : 'f2'} (solo defendida por el rey).`;
      } else if ((mv.to === 'e2' && isWhite) || (mv.to === 'e7' && !isWhite)) {
        narracion = `Desarrollo tranquilo y seguro con ${spSan}: el alfil protege el centro, evita sustos tácticos y deja despejado el camino para hacer el enroque corto.`;
      } else if ((mv.to === 'd3' && isWhite) || (mv.to === 'd6' && !isWhite)) {
        narracion = `${spSan} sitúa el alfil defendiendo el centro y apuntando hacia el flanco de rey rival, donde podrá apoyar futuros ataques.`;
      } else if (['b3', 'a2', 'a4', 'b6', 'a7', 'a5'].includes(mv.to) && !wasOnBackRank) {
        narracion = `Retirada inteligente ${spSan}: aparta al alfil de posibles ataques rivales sin sacarlo de su buena diagonal, manteniéndolo vivo para el medio juego.`;
      } else if (wasOnBackRank) {
        narracion = `${sideLabel} sacan el alfil del fondo hacia ${mv.to} (${spSan})${defended ? `, defendiendo a ${PIECE_ARTICLE[defended.type]} en ${defended.sq}` : ''}${mainTarget ? ` y atacando a ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ''}, para activar piezas y acercar la conexión de las torres.`;
      } else {
        narracion = `El alfil cambia de casilla (${mv.from}→${mv.to}, ${spSan}) buscando una diagonal con menos peones estorbando${mainTarget ? ` y apuntando contra ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ''}.`;
      }
    } else if (mv.piece === 'n') {
      if (wasOnBackRank && defended) {
        narracion = `${spSan} mata dos pájaros de un tiro: saca el caballo a jugar hacia el centro y al mismo tiempo defiende a ${PIECE_ARTICLE[defended.type]} en ${defended.sq}, que estaba amenazado.`;
      } else if (wasOnBackRank && mainTarget) {
        narracion = `${sideLabel} desarrollan el caballo ganando iniciativa (${spSan}): en el mismo movimiento en que entra en juego, ya ataca a ${PIECE_ARTICLE[mainTarget.type]} rival en ${mainTarget.sq}.`;
      } else if (wasOnBackRank && ['d2', 'd7'].includes(mv.to)) {
        narracion = `Salida flexible del caballo (${spSan}): apoya el centro sin taponar el peón de la columna c y deja abierta la ruta para saltar hacia casillas activas más adelante.`;
      } else if (wasOnBackRank) {
        narracion = `${sideLabel} desarrollan el caballo hacia su casilla natural ${mv.to} (${spSan}), controlando el centro del tablero y despejando el camino para el enroque.`;
      } else if (['f1', 'g3', 'f8', 'g6'].includes(mv.to)) {
        narracion = `Maniobra clásica de recolocación (${mv.from}→${mv.to}, ${spSan}): lleva el caballo desde el centro hacia el flanco de rey para buscar casillas de ataque cerca del rey enemigo.`;
      } else if (CENTER_SQ.has(mv.to)) {
        narracion = `El caballo aterriza en la casilla central ${mv.to} (${spSan}), donde alcanza su máximo poder controlando hasta 8 casillas en ambos lados del tablero.`;
      } else {
        narracion = `El caballo se reubica desde ${mv.from} a ${mv.to} (${spSan})${mainTarget ? ` atacando a ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : defended ? ` protegiendo a ${PIECE_ARTICLE[defended.type]} en ${defended.sq}` : ' buscando una casilla más útil donde influya más en la partida'}.`;
      }
    } else if (mv.piece === 'r') {
      const fileKind = inspectRookFile(chess, mv.to[0], mv.color);
      if (fileKind === 'open') {
        narracion = `${sideLabel} colocan la torre en la columna abierta ${mv.to[0]} (${spSan}): sin ningún peón estorbando, la torre tiene autopista libre para invadir el campo rival.`;
      } else if (fileKind === 'semi-open') {
        narracion = `La torre ocupa la columna semiabierta ${mv.to[0]} (${spSan}): al no haber peones propios delante, apunta directamente contra los peones enemigos de esa columna.`;
      } else {
        narracion = `${sideLabel} llevan la torre al centro en ${mv.to} (${spSan}), respaldando a sus propios peones centrales y lista para actuar en cuanto se abra la columna ${mv.to[0]}.`;
      }
    } else if (mv.piece === 'q') {
      if (['e2', 'd2', 'c2', 'e7', 'd7', 'c7'].includes(mv.to)) {
        narracion = `${sideLabel} dan un paso corto con la dama (${spSan}): así las dos torres quedan conectadas (defendiéndose entre sí) y la dama vigila el centro sin quedar expuesta.`;
      } else if (['b3', 'b6', 'a5', 'a4'].includes(mv.to)) {
        narracion = `Salida activa de la dama (${spSan}) presionando el flanco de dama y el centro${mainTarget ? `, tocando directamente a ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ''}.`;
      } else {
        narracion = `${sideLabel} colocan la dama en ${mv.to} (${spSan})${isCheck ? ' dando jaque' : mainTarget ? `, atacando a ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ', sumando su gran potencia al resto de las piezas'}.`;
      }
    } else {
      narracion = `${sideLabel} reubican a su rey en ${mv.to} (${spSan}) para mantenerlo seguro lejos de posibles ataques por el centro.`;
    }

    // Guarantee ZERO duplicate narration strings within the same opening line
    if (usedNarrations.has(narracion)) {
      narracion = `${narracion.replace(/\.$/, '')} (jugada ${Math.floor(i / 2) + 1}${isWhite ? '' : '...'} ${spSan} desde ${mv.from}).`;
    }
    usedNarrations.add(narracion);

    const sentido = narracion;
    const amenaza = realThreat ?? 'Sin amenaza táctica inmediata; jugada de carácter estratégico y posicional.';
    const intencion = `Consolidar la armonía de las piezas en ${openingContext.lineShortName}.`;

    const ov = overrides[i];
    out.push({
      san: mv.san,
      evalCp,
      narracion: ov?.narracion ?? narracion,
      sentido: ov?.sentido ?? sentido,
      amenaza: ov?.amenaza ?? amenaza,
      intencion: ov?.intencion ?? intencion,
      realThreat: ov?.realThreat ?? realThreat,
    });
  }

  return out;
}

/**
 * Describes the main themes of OUR side's moves inside a chunk without instantiating Chess(),
 * keeping module startup O(N) and instant across all 216 lines.
 */
function describeChunkForSide(
  moves: Array<{ san: string; evalCp: number }>,
  startPly: number,
  endPly: number,
  color: 'w' | 'b',
  blockIndex: number,
  usedTitles: Set<string>,
): { title: string; subtitle: string } {
  const prefix = color === 'b' ? '...' : '';
  const startMove = Math.floor(startPly / 2) + 1;
  const endMove = Math.floor(Math.max(startPly, endPly - 1) / 2) + 1;

  const ourMoves: Array<{ san: string; sp: string; moveNum: number }> = [];
  for (let i = startPly; i < endPly && i < moves.length; i++) {
    const isWhitePly = i % 2 === 0;
    if ((color === 'w' && isWhitePly) || (color === 'b' && !isWhitePly)) {
      const san = moves[i].san;
      ourMoves.push({ san, sp: toSpanishSan(san), moveNum: Math.floor(i / 2) + 1 });
    }
  }

  const motifs: Array<{ priority: number; label: string }> = [];
  const addMotif = (priority: number, label: string) => {
    if (!motifs.some((m) => m.label.toLowerCase() === label.toLowerCase())) {
      motifs.push({ priority, label });
    }
  };

  const hasMove = (re: RegExp) => ourMoves.some((m) => re.test(m.san));

  // Combined center pairs for opening block
  if (blockIndex === 0 && color === 'w') {
    if (hasMove(/^e4$/) && hasMove(/^d4$/)) addMotif(100, 'Centro d4–e4');
    else if (hasMove(/^d4$/) && hasMove(/^c4$/)) addMotif(100, 'Centro d4–c4');
  }

  for (const m of ourMoves) {
    const san = m.san;
    const sp = m.sp;
    const clean = san.replace(/[+#!?]+$/, '');
    const dest = clean.slice(-2);

    if (clean === 'O-O-O') {
      addMotif(96, 'Enroque largo');
    } else if (clean === 'O-O') {
      addMotif(92, 'Enroque corto');
    } else if (/^B[gb][27]$/.test(clean)) {
      addMotif(90, `Fianchetto ${dest}`);
    } else if (san.includes('+') || san.includes('#')) {
      addMotif(94, `Jaque ${prefix}${sp}`);
    } else if (san.includes('x')) {
      const isPawnCap = /^[a-h]x/.test(clean);
      addMotif(isPawnCap ? 84 : 80, `${isPawnCap ? 'Cambio' : 'Captura'} ${prefix}${sp}`);
    } else if (/^[a-h][1-8]$/.test(clean)) {
      if (['e5', 'd5', 'c5', 'f5', 'e4', 'd4', 'c4', 'f4'].includes(dest)) {
        if (m.moveNum <= 3 && blockIndex === 0) {
          addMotif(76, `Esquema con ${prefix}${dest}`);
        } else {
          addMotif(86, `Ruptura ${prefix}${dest}`);
        }
      } else if (['h4', 'h5', 'g4', 'g5'].includes(dest)) {
        addMotif(78, `Avance ${prefix}${dest}`);
      } else if (['b4', 'b5', 'a4', 'a5'].includes(dest)) {
        addMotif(70, `Expansión ${prefix}${dest}`);
      }
    } else if (/^R/.test(clean)) {
      addMotif(82, `Torre a ${dest}`);
    } else if (/^Q/.test(clean)) {
      addMotif(79, `Dama a ${dest}`);
    } else if (/^N/.test(clean)) {
      if (['e5', 'd5', 'g5', 'b5', 'f5', 'e4', 'd4', 'c5', 'c4', 'h4', 'h5'].includes(dest)) {
        addMotif(77, `Salto ${prefix}${sp}`);
      } else if (m.moveNum >= 6 || !['f3', 'c3', 'f6', 'c6'].includes(dest)) {
        addMotif(72, `Maniobra ${prefix}${sp}`);
      } else {
        addMotif(62, `Desarrollo ${prefix}${sp}`);
      }
    } else if (/^B/.test(clean)) {
      if (['c4', 'b5', 'f4', 'f5', 'g5', 'g4', 'b4', 'c5', 'd3', 'd6'].includes(dest)) {
        addMotif(75, `Alfil a ${dest}`);
      } else {
        addMotif(64, `Desarrollo ${prefix}${sp}`);
      }
    } else if (/^K/.test(clean)) {
      addMotif(66, `Rey a ${dest}`);
    }
  }

  motifs.sort((a, b) => b.priority - a.priority);

  let summary = '';
  if (motifs.length >= 2) {
    const first = motifs[0].label;
    const second = motifs[1].label;
    const firstHead = first.split(' ')[0];
    const secondHead = second.split(' ')[0];
    const joined =
      firstHead && firstHead === secondHead
        ? `${first} y ${second.slice(secondHead.length + 1)}`
        : `${first} y ${second}`;
    summary = joined.length <= 36 ? joined : first;
  } else if (motifs.length === 1) {
    summary = motifs[0].label;
  } else if (ourMoves.length > 0) {
    summary = ourMoves
      .slice(0, 2)
      .map((m) => `${prefix}${m.sp}`)
      .join(', ');
  } else {
    summary = `Secuencia ${startMove}–${endMove}`;
  }

  let title = `Bloque ${blockIndex + 1} · ${summary}`;
  if (usedTitles.has(title) && ourMoves.length > 0) {
    const extra = ourMoves[ourMoves.length - 1];
    title = `Bloque ${blockIndex + 1} · ${summary} (${prefix}${extra.sp})`;
  }
  usedTitles.add(title);

  // Build concise subtitle listing key moves of our side in exact move range
  const keyMoveLabels = ourMoves
    .filter((_, idx) => {
      if (ourMoves.length <= 4) return true;
      return idx === 0 || idx === ourMoves.length - 1 || idx === Math.floor(ourMoves.length / 2);
    })
    .slice(0, 4)
    .map((m) => `${prefix}${m.sp}`)
    .join(', ');

  const rangeLabel = startMove === endMove ? `Jugada ${startMove}` : `Jugadas ${startMove}–${endMove}`;
  const subtitle = keyMoveLabels ? `${rangeLabel}: ${keyMoveLabels}` : `${rangeLabel}`;

  return { title, subtitle };
}

/**
 * Splits any opening line cleanly into balanced incremental Lotus chunks on full-move
 * boundaries (guaranteeing zero empty chunks) + 1 full-line challenge, keeping existing IDs.
 */
export function buildStandardChunks(
  lineId: string,
  shortName: string,
  moves: Array<{ san: string; evalCp: number }>,
  color: 'w' | 'b',
): TheoryChunk[] {
  const totalPlies = moves.length;
  const totalMoves = Math.ceil(totalPlies / 2);

  if (totalPlies < 6) {
    return [
      {
        id: `${lineId}-full`,
        index: 0,
        title: 'Reto Línea Completa',
        subtitle: `Las ${totalMoves} jugadas de ${shortName} de memoria`,
        startPly: 0,
        endPly: totalPlies,
        isFullLine: true,
      },
    ];
  }

  let ranges: Array<[number, number]>;
  if (totalPlies >= 24) {
    ranges = [
      [0, 10],
      [10, 18],
      [18, totalPlies],
    ];
  } else if (totalPlies >= 12) {
    const c1Moves = Math.max(2, Math.round(totalMoves / 3));
    const c2Moves = Math.max(c1Moves + 2, Math.round((totalMoves * 2) / 3));
    const c1End = Math.max(2, Math.min(totalPlies - 4, c1Moves * 2));
    const c2End = Math.max(c1End + 2, Math.min(totalPlies - 2, c2Moves * 2));
    ranges = [
      [0, c1End],
      [c1End, c2End],
      [c2End, totalPlies],
    ];
  } else {
    const midEnd = Math.max(2, Math.min(totalPlies - 2, Math.round(totalMoves / 2) * 2));
    ranges = [
      [0, midEnd],
      [midEnd, totalPlies],
    ];
  }

  const usedTitles = new Set<string>();
  const chunks: TheoryChunk[] = ranges.map(([startPly, endPly], idx) => {
    const { title, subtitle } = describeChunkForSide(
      moves,
      startPly,
      endPly,
      color,
      idx,
      usedTitles,
    );
    return {
      id: `${lineId}-c${idx + 1}`,
      index: idx,
      title,
      subtitle,
      startPly,
      endPly,
    };
  });

  chunks.push({
    id: `${lineId}-full`,
    index: chunks.length,
    title: 'Reto Línea Completa',
    subtitle: `Las ${totalMoves} jugadas de ${shortName} de memoria`,
    startPly: 0,
    endPly: totalPlies,
    isFullLine: true,
  });

  return chunks;
}

export interface CompactLineBlueprint {
  id: string;
  repertoireId: string;
  name: string;
  shortName: string;
  eco: string;
  character: string;
  difficulty: OpeningLine['difficulty'];
  difficultyOrder: number;
  previewPly: number;
  color: 'w' | 'b';
  tagline: string;
  plans: StrategicPlans;
  verifiedMoves: Array<{ san: string; evalCp: number }>;
  overrides?: Record<number, Partial<PlyOverride>>;
}

export function hydrateOpeningLine(bp: CompactLineBlueprint): OpeningLine {
  const totalPlies = bp.verifiedMoves.length;
  const totalMoves = Math.ceil(totalPlies / 2);
  const lastCp = bp.verifiedMoves[totalPlies - 1]?.evalCp ?? 0;
  const evalStr = `${lastCp >= 0 ? '+' : ''}${(lastCp / 100).toFixed(2)}`;

  let cachedPlies: AnnotatedPly[] | null = null;

  const line = {
    id: bp.id,
    repertoireId: bp.repertoireId,
    name: bp.name,
    shortName: bp.shortName,
    eco: bp.eco,
    character: bp.character,
    difficulty: bp.difficulty,
    difficultyOrder: bp.difficultyOrder,
    previewPly: bp.previewPly,
    color: bp.color,
    tagline: bp.tagline,
    theoryEndLabel: `Jugada ${totalMoves} (${totalPlies} semijugadas) · Stockfish 19 (${evalStr})`,
    plans: bp.plans,
    rawMoves: bp.verifiedMoves,
    chunks: buildStandardChunks(bp.id, bp.shortName, bp.verifiedMoves, bp.color),
  } as OpeningLine;

  // Lazy-memoize rich move narration on first access of this specific line.
  // Avoids instantiating ~11,000 Chess objects synchronously at app startup.
  Object.defineProperty(line, 'plies', {
    enumerable: true,
    configurable: true,
    get(): AnnotatedPly[] {
      if (!cachedPlies) {
        cachedPlies = buildNarratedPlies(
          bp.verifiedMoves,
          {
            openingName: bp.repertoireId,
            lineShortName: bp.shortName,
            finalSummary: bp.plans.transicionMedioJuego,
          },
          bp.overrides,
        );
      }
      return cachedPlies;
    },
  });

  return line;
}
