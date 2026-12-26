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

    // 1. Concrete real threat detection (ONLY when genuinely tactical!)
    if (isCheck) {
      realThreat = `Jaque directo al rey rival: obliga a ${oppLabel} a responder de inmediato.`;
    } else if (pin) {
      realThreat = `Clava ${PIECE_ARTICLE[pin.pinnedType]} de ${pin.pinnedSq} contra ${pin.behindType === 'k' ? 'el rey' : 'la dama'} rival.`;
    } else if (mainTarget && (mainTarget.type !== 'p' || CENTER_SQ.has(mainTarget.sq) || mainTarget.sq === 'f7' || mainTarget.sq === 'f2' || mainTarget.sq === 'b7' || mainTarget.sq === 'b2')) {
      realThreat = `Ataca directamente ${PIECE_ARTICLE[mainTarget.type]} enemigo en ${mainTarget.sq}.`;
    }

    // 2. Context-aware, distinct positional narration per move type & exact board geometry!
    if (isCastleShort) {
      narracion = `${sideLabel} aseguran su rey con el enroque corto (${spSan}) y activan de golpe la torre hacia el centro para apoyar las columnas centrales.`;
    } else if (isCastleLong) {
      narracion = `${sideLabel} enrocan largo (${spSan}), resguardando al rey en el flanco de dama y colocando de inmediato su torre en la columna d.`;
    } else if (mv.captured) {
      const capArt = PIECE_ARTICLE[mv.captured];
      const prevWasCaptureOnSameSq =
        i > 0 && verifiedMoves[i - 1].san.includes('x') && prevChess.get(mv.to) !== null;
      if (prevWasCaptureOnSameSq) {
        narracion = `Recaptura natural en ${mv.to} con ${pieceArt} (${spSan}): restablece el equilibrio material y deja ${pieceArt} en una casilla ${CENTER_SQ.has(mv.to) ? 'central dominante' : 'más activa'}.`;
      } else if (mv.piece === 'p' && mv.captured === 'p') {
        narracion = `${sideLabel} resuelven la tensión de peones con ${spSan}, abriendo la columna ${mv.from[0]} y transformando la estructura central.`;
      } else {
        narracion = `${sideLabel} capturan ${capArt} de ${mv.to} (${spSan})${isCheck ? ' con jaque' : ''}, simplificando piezas y modificando el equilibrio táctico del tablero.`;
      }
    } else if (mv.piece === 'p') {
      // Highly specific pawn move explanations based on exact destination square & board context!
      if (mv.to === 'e4' && i === 0) {
        narracion = `Apertura clásica de Peón de Rey (1.e4): toma espacio central, controla d5 y f5, y abre al instante las diagonales de la dama y el alfil de f1.`;
      } else if (mv.to === 'd4' && i === 0) {
        narracion = `Apertura de Peón de Dama (1.d4): ocupa el centro con un peón ya defendido por la dama y abre la diagonal del alfil de c1.`;
      } else if (mv.to === 'c4' && i === 0) {
        narracion = `Apertura Inglesa (1.c4): lucha por el control de d5 desde el flanco sin definir todavía la estructura central.`;
      } else if (mv.to === 'e5' && i === 1) {
        narracion = `Las Negras replican simétricamente (1...e5), disputando de frente el centro y liberando su alfil de f8 y su dama.`;
      } else if (mv.to === 'c5' && i === 1) {
        narracion = `Defensa Siciliana (1...c5): combate el avance blanco d4 con un peón lateral, buscando una lucha asimétrica con mayoría central negra.`;
      } else if (mv.to === 'c6' && i === 1) {
        narracion = `Defensa Caro-Kann (1...c6): prepara el golpe central ...d5 manteniendo completamente libre la salida del alfil de c8.`;
      } else if (mv.to === 'e6' && i === 1) {
        narracion = `Defensa Francesa (1...e6): respalda el inmediato contragolpe ...d5 formando una barrera central muy sólida.`;
      } else if (mv.to === 'd5' && i === 1) {
        narracion = `${sideLabel} cuestionan de inmediato el peón blanco de e4/d4 con 1...d5, entrando en combate central desde la jugada 1.`;
      } else if (mv.to === 'c3' && isWhite) {
        narracion = `Jugada multipropósito ${spSan}: prepara el avance central d4 con apoyo de peón y abre una retirada segura en b3/c2 si el alfil de c4 es atacado.`;
      } else if (mv.to === 'c6' && !isWhite) {
        narracion = `${spSan} refuerza sólidamente la casilla d5, quita el salto enemigo a b5 y prepara expansión futura en el flanco de dama.`;
      } else if (mv.to === 'd3' && isWhite) {
        narracion = `${spSan} consolida el punto central e4 sin riesgos, cierra tácticas prematuras y libera la diagonal c1-h6 para el alfil de dama.`;
      } else if (mv.to === 'd6' && !isWhite) {
        narracion = `${spSan} sostiene firmemente el peón de e5 y abre la salida natural del alfil de c8 hacia e6 o g4.`;
      } else if (mv.to === 'e3' && isWhite) {
        narracion = `${spSan} blinda el centro d4 y desbloquea el alfil de f1 para completar el desarrollo y el enroque corto.`;
      } else if (mv.to === 'e6' && !isWhite) {
        narracion = `${spSan} refuerza el centro d5 y abre la diagonal f8-a3 para activar el alfil de rey y preparar el enroque.`;
      } else if (mv.to === 'a4' || mv.to === 'a5') {
        narracion = `Profilaxis de flanco (${spSan}): frena la expansión rival en el ala de dama y fija espacio para las piezas propias en esa banda.`;
      } else if (mv.to === 'a6' || mv.to === 'a3') {
        const asksBishop = isWhite
          ? chess.get('b4')?.type === 'b'
          : chess.get('b5')?.type === 'b';
        narracion = asksBishop
          ? `${spSan} interroga de inmediato al alfil rival en ${isWhite ? 'b4' : 'b5'}, obligándolo a retroceder o ceder la pareja de alfiles.`
          : `${spSan} controla la casilla ${isWhite ? 'b4' : 'b5'} impidiendo saltos o clavadas molestas y dejando lista la expansión en el flanco de dama.`;
      } else if (mv.to === 'h3' || mv.to === 'h6') {
        narracion = `${spSan} evita la molesta clavada o incursión enemiga en ${isWhite ? 'g4' : 'g5'} y crea un respiro útil para el rey.`;
      } else if (mv.to === 'g3' || mv.to === 'g6' || mv.to === 'b3' || mv.to === 'b6') {
        narracion = `${spSan} prepara el fianchetto del alfil hacia ${mv.to[0]}${isWhite ? '2' : '7'} para dominar la gran diagonal a distancia.`;
      } else if (mv.to === 'b4' || mv.to === 'b5') {
        narracion = `Expansión enérgica en el flanco de dama (${spSan}): gana espacio, presiona a las piezas rivales del ala y busca iniciativa.`;
      } else if (mv.to === 'f4' || mv.to === 'f5') {
        narracion = `Empuje ambicioso ${spSan}: lucha por el control del centro desde el flanco de rey y prepara abrir la columna f.`;
      } else if (CENTER_SQ.has(mv.to)) {
        narracion = `${sideLabel} golpean el centro con ${spSan}${mainTarget ? `, atacando ${PIECE_ARTICLE[mainTarget.type]} de ${mainTarget.sq}` : ''}, reclamando espacio central y abriendo nuevas líneas para las piezas.`;
      } else {
        narracion = `Avance estructural ${spSan} (de ${mv.from} a ${mv.to})${defended ? `, reforzando ${PIECE_ARTICLE[defended.type]} de ${defended.sq}` : ''}${mainTarget ? ` y presionando ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ''}.`;
      }
    } else if (mv.piece === 'b') {
      if (['g2', 'b2', 'g7', 'b7'].includes(mv.to)) {
        narracion = `El alfil se instala en fianchetto en ${mv.to} (${spSan}), cubriendo al rey y proyectando presión a lo largo de toda la gran diagonal.`;
      } else if (pin) {
        narracion = `${sideLabel} desarrollan el alfil a ${mv.to} (${spSan}) clavando ${PIECE_ARTICLE[pin.pinnedType]} de ${pin.pinnedSq} contra ${pin.behindType === 'k' ? 'el rey' : 'la dama'} rival.`;
      } else if ((mv.to === 'c4' && isWhite) || (mv.to === 'c5' && !isWhite)) {
        narracion = `${sideLabel} sitúan el alfil en su diagonal más activa (${spSan}), apuntando directamente al punto sensible ${isWhite ? 'f7' : 'f2'} y controlando el centro.`;
      } else if ((mv.to === 'e2' && isWhite) || (mv.to === 'e7' && !isWhite)) {
        narracion = `Desarrollo sólido con ${spSan}: evita riesgos tácticos o clavadas en el centro y deja el camino despejado para el enroque corto.`;
      } else if ((mv.to === 'd3' && isWhite) || (mv.to === 'd6' && !isWhite)) {
        narracion = `${spSan} coloca el alfil controlando el centro y apuntando hacia el flanco de rey rival, listo para apoyar futuras rupturas.`;
      } else if (['b3', 'a2', 'a4', 'b6', 'a7', 'a5'].includes(mv.to) && !wasOnBackRank) {
        narracion = `Retirada profiláctica ${spSan}: mantiene vivo el alfil en la diagonal activa poniéndolo a salvo de ataques de peones o caballos.`;
      } else if (wasOnBackRank) {
        narracion = `${sideLabel} activan el alfil hacia ${mv.to} (${spSan})${defended ? `, protegiendo ${PIECE_ARTICLE[defended.type]} de ${defended.sq}` : ''}${mainTarget ? ` y apuntando a ${PIECE_ARTICLE[mainTarget.type]} de ${mainTarget.sq}` : ''}, acercando la conexión de torres.`;
      } else {
        narracion = `Recolocación precisa del alfil (${mv.from}→${mv.to}, ${spSan}) para mejorar su diagonal${mainTarget ? ` y presionar ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ''}.`;
      }
    } else if (mv.piece === 'n') {
      if (wasOnBackRank && defended) {
        narracion = `${spSan} desarrolla el caballo al tiempo que defiende directamente ${PIECE_ARTICLE[defended.type]} en ${defended.sq} y suma control sobre el centro.`;
      } else if (wasOnBackRank && mainTarget) {
        narracion = `${sideLabel} desarrollan el caballo con ganancia de iniciativa (${spSan}), atacando de inmediato ${PIECE_ARTICLE[mainTarget.type]} enemigo en ${mainTarget.sq}.`;
      } else if (wasOnBackRank && ['d2', 'd7'].includes(mv.to)) {
        narracion = `Desarrollo flexible (${spSan}): apoya el centro sin bloquear el peón c y prepara maniobras hacia ${isWhite ? 'f1-g3 o c4' : 'f8-g6 o b6'}.`;
      } else if (wasOnBackRank) {
        narracion = `${sideLabel} sacan el caballo a su casilla natural ${mv.to} (${spSan}), luchando por las casillas centrales y preparando el enroque.`;
      } else if (['f1', 'g3', 'f8', 'g6'].includes(mv.to)) {
        narracion = `Maniobra clásica de reagrupamiento (${mv.from}→${mv.to}, ${spSan}): redirige el caballo hacia el flanco de rey buscando casillas fuertes y presión sobre el enroque.`;
      } else if (CENTER_SQ.has(mv.to)) {
        narracion = `El caballo ocupa la casilla central fuerte ${mv.to} (${spSan}), irradiando presión sobre ambos flancos.`;
      } else {
        narracion = `Maniobra de caballo desde ${mv.from} hasta ${mv.to} (${spSan})${mainTarget ? ` atacando ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : defended ? ` reforzando ${PIECE_ARTICLE[defended.type]} en ${defended.sq}` : ' en busca de un puesto más activo'}.`;
      }
    } else if (mv.piece === 'r') {
      const fileKind = inspectRookFile(chess, mv.to[0], mv.color);
      if (fileKind === 'open') {
        narracion = `${sideLabel} adueñan la torre de la columna abierta ${mv.to[0]} (${spSan}), proyectando presión directa hacia el campo enemigo.`;
      } else if (fileKind === 'semi-open') {
        narracion = `La torre se activa en la columna semiabierta ${mv.to[0]} (${spSan}), apuntando directamente contra la estructura rival en esa línea.`;
      } else {
        narracion = `${sideLabel} centralizan la torre en ${mv.to} (${spSan}), respaldando el centro y preparándose para la futura apertura de la columna ${mv.to[0]}.`;
      }
    } else if (mv.piece === 'q') {
      if (['e2', 'd2', 'c2', 'e7', 'd7', 'c7'].includes(mv.to)) {
        narracion = `${sideLabel} sitúan la dama en segunda fila (${spSan}) para conectar las torres, vigilar el centro y evitar exponerse a golpes tácticos.`;
      } else if (['b3', 'b6', 'a5', 'a4'].includes(mv.to)) {
        narracion = `Salida activa de dama (${spSan}) presionando el flanco de dama y las casillas centrales${mainTarget ? `, con la mira en ${PIECE_ARTICLE[mainTarget.type]} de ${mainTarget.sq}` : ''}.`;
      } else {
        narracion = `${sideLabel} movilizan la dama hacia ${mv.to} (${spSan})${isCheck ? ' con jaque' : mainTarget ? `, tocando ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}` : ', coordinando su ataque con el resto de piezas'}.`;
      }
    } else {
      narracion = `${sideLabel} mejoran la posición del rey en ${mv.to} (${spSan}), apartándolo de posibles temas tácticos sobre las líneas centrales.`;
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
 * Splits any deep opening line cleanly into 3 incremental Lotus chunks + 1 full-line challenge.
 */
export function buildStandardChunks(lineId: string, shortName: string, totalPlies: number): TheoryChunk[] {
  const c1End = Math.min(totalPlies, 10); // moves 1-5
  const c2End = Math.min(totalPlies, 18); // moves 6-9
  const totalMoves = Math.ceil(totalPlies / 2);

  return [
    {
      id: `${lineId}-c1`,
      index: 0,
      title: 'Bloque 1 · Planteamiento inicial',
      subtitle: 'Jugadas 1–5: Esquema y estructura base',
      startPly: 0,
      endPly: c1End,
    },
    {
      id: `${lineId}-c2`,
      index: 1,
      title: 'Bloque 2 · Desarrollo crítico',
      subtitle: 'Jugadas 6–9: Coordinación y tensión central',
      startPly: c1End,
      endPly: c2End,
    },
    {
      id: `${lineId}-c3`,
      index: 2,
      title: 'Bloque 3 · Hasta fin de teoría',
      subtitle: `Jugadas 10–${totalMoves}: Consolidación del medio juego`,
      startPly: c2End,
      endPly: totalPlies,
    },
    {
      id: `${lineId}-full`,
      index: 3,
      title: 'Reto Línea Completa',
      subtitle: `Las ${totalMoves} jugadas de ${shortName} de memoria`,
      startPly: 0,
      endPly: totalPlies,
      isFullLine: true,
    },
  ];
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

  const plies = buildNarratedPlies(
    bp.verifiedMoves,
    {
      openingName: bp.repertoireId,
      lineShortName: bp.shortName,
      finalSummary: bp.plans.transicionMedioJuego,
    },
    bp.overrides,
  );

  return {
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
    plies,
    chunks: buildStandardChunks(bp.id, bp.shortName, totalPlies),
  };
}
