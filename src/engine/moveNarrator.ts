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

const PIECE_NAME: Record<PieceSymbol, string> = {
  p: 'peón',
  n: 'caballo',
  b: 'alfil',
  r: 'torre',
  q: 'dama',
  k: 'rey',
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
const EXTENDED_CENTER = new Set(['c3', 'd3', 'e3', 'f3', 'c4', 'f4', 'c5', 'f5', 'c6', 'd6', 'e6', 'f6']);

/**
 * Inspects which enemy pieces are directly attacked by the square `fromSq` after the move,
 * deterministically via chess.js legal-attack scan.
 */
function findAttackedTargets(chessAfter: Chess, sq: Square, moverColor: 'w' | 'b'): Array<{ sq: Square; type: PieceSymbol }> {
  const enemy = moverColor === 'w' ? 'b' : 'w';
  // Flip turn temporarily to moverColor so chess.moves({ square: sq }) lists all squares attacked by `sq`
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
    // Ignore if mover king would be in check on flipped FEN
  }

  targets.sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type]);
  return targets;
}

export interface PlyOverride {
  narracion: string;
  sentido: string;
  amenaza: string;
  intencion: string;
}

/**
 * Builds an AnnotatedPly array deterministically from verified SAN + Stockfish 19 evalCp pairs,
 * merging any hand-written opening notes with rich chess.js semantic analysis for every White & Black move.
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

  for (let i = 0; i < verifiedMoves.length; i++) {
    const { san, evalCp } = verifiedMoves[i];
    const fenBefore = chess.fen();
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
    const isLast = i === verifiedMoves.length - 1;
    const isCastleShort = mv.san.startsWith('O-O') && !mv.san.startsWith('O-O-O');
    const isCastleLong = mv.san.startsWith('O-O-O');
    const targets = findAttackedTargets(chess, mv.to, mv.color);
    const mainTarget = targets[0];

    const prevChess = new Chess(fenBefore);
    const wasOnBackRank =
      (isWhite && mv.from[1] === '1') || (!isWhite && mv.from[1] === '8');
    const isMinorDev = (mv.piece === 'n' || mv.piece === 'b') && wasOnBackRank;
    const isPawnCenter = mv.piece === 'p' && CENTER_SQ.has(mv.to);
    const isPawnBreak =
      mv.piece === 'p' &&
      !mv.captured &&
      ['c4', 'd4', 'e4', 'f4', 'c5', 'd5', 'e5', 'f5', 'b4', 'b5', 'e5', 'd5'].includes(mv.to);
    const isProphylaxis =
      mv.piece === 'p' && ['a3', 'h3', 'a6', 'h6'].includes(mv.to) && !mv.captured;
    const isRookCentral = mv.piece === 'r' && ['c', 'd', 'e', 'f'].includes(mv.to[0]);
    const isFianchetto =
      mv.piece === 'b' && ['g2', 'b2', 'g7', 'b7'].includes(mv.to);

    let narracion = '';
    let sentido = '';
    let amenaza = '';
    let intencion = '';

    if (isCastleShort) {
      narracion = `${sideLabel} enrocan corto (${spSan}), poniendo a su rey a resguardo tras la coraza de peones y activando la torre de flanco de rey.`;
      sentido = 'Asegurar al rey en el flanco de rey y conectar las torres en la primera fila.';
      amenaza = 'Incorporar rápidamente la torre a la columna central e o f para tomar la iniciativa.';
      intencion = `Consolidar la seguridad del rey antes de abrir el centro en ${openingContext.lineShortName}.`;
    } else if (isCastleLong) {
      narracion = `${sideLabel} enrocan largo (${spSan}), sacando al rey del centro y colocando de inmediato su torre en la columna d.`;
      sentido = 'Resguardar al rey en el flanco de dama y centralizar la torre en un solo tiempo.';
      amenaza = 'Lanzar un ataque directo en el flanco de rey o presionar la columna d abierta.';
      intencion = 'Crear un desequilibrio dinámico apostando por actividad máxima de las piezas mayores.';
    } else if (mv.captured) {
      const capName = PIECE_NAME[mv.captured];
      const wasRecapture = i > 0 && prevChess.get(mv.to) !== null && verifiedMoves[i - 1].san.includes('x');
      narracion = wasRecapture
        ? `${sideLabel} recapturan ${PIECE_ARTICLE[mv.captured]} en ${mv.to} con ${pieceArt} (${spSan}), restableciendo el equilibrio material y recolocando su pieza.`
        : `${sideLabel} capturan ${PIECE_ARTICLE[mv.captured]} en ${mv.to} con ${pieceArt} (${spSan})${isCheck ? ' dando jaque' : ''}, transformando la tensión táctica de la posición.`;
      sentido = `Eliminar al ${capName} rival en ${mv.to} y redefinir la estructura y líneas abiertas.`;
      amenaza = isCheck
        ? `Obligar a ${oppLabel} a responder de inmediato al jaque con ganancia de tiempo.`
        : mainTarget
          ? `Presionar ahora sobre ${PIECE_ARTICLE[mainTarget.type]} enemigo situado en ${mainTarget.sq}.`
          : `Aprovechar las líneas y diagonales recién abiertas tras el cambio en ${mv.to}.`;
      intencion = `Simplificar en condiciones favorables y coordinar las piezas hacia el medio juego.`;
    } else if (isFianchetto) {
      narracion = `${sideLabel} completan el fianchetto llevando el alfil a ${mv.to} (${spSan}), desde donde dominará toda la gran diagonal.`;
      sentido = `Instalar el alfil en la gran diagonal protegiendo el enroque y apuntando al centro.`;
      amenaza = `Ejercer rayos X a larga distancia sobre el centro y el flanco opuesto.`;
      intencion = `Combinar la fuerza del alfil de ${mv.to} con rupturas centrales bien preparadas.`;
    } else if (isMinorDev) {
      narracion = `${sideLabel} desarrollan ${pieceArt} a ${mv.to} (${spSan})${isCheck ? ' con jaque' : ''}, mejorando la coordinación y luchando por las casillas centrales.`;
      sentido = `Incorporar ${pieceArt} a la lucha activa acercando la conexión de las torres.`;
      amenaza = isCheck
        ? `Forzar una respuesta inmediata al jaque ganando un tiempo de desarrollo.`
        : mainTarget
          ? `Atacar directamente ${PIECE_ARTICLE[mainTarget.type]} rival en ${mainTarget.sq}.`
          : `Reforzar el control de casillas centrales clave desde ${mv.to}.`;
      intencion = `Completar el desarrollo armónico y preparar el plan temático de ${openingContext.lineShortName}.`;
    } else if (isPawnCenter) {
      narracion = `${sideLabel} ocupan directamente el centro avanzando el peón a ${mv.to} (${spSan}), ganando espacio y abriendo líneas para sus piezas.`;
      sentido = `Reclamar espacio en el corazón del tablero y abrir diagonales de desarrollo.`;
      amenaza = mainTarget
        ? `Atacar ${PIECE_ARTICLE[mainTarget.type]} enemigo en ${mainTarget.sq} obligándolo a definirse.`
        : `Consolidar un centro sólido que limite la movilidad de ${oppLabel}.`;
      intencion = `Tomar iniciativa espacial y guiar la apertura hacia su estructura ideal.`;
    } else if (isPawnBreak) {
      narracion = `${sideLabel} lanzan el avance de peón ${spSan}, disputando espacio y cuestionando la configuración central de ${oppLabel}.`;
      sentido = `Generar actividad de peones en ${mv.to} y abrir nuevas casillas o columnas.`;
      amenaza = mainTarget
        ? `Atacar directamente ${PIECE_ARTICLE[mainTarget.type]} enemigo en ${mainTarget.sq}.`
        : `Debilitar la cadena de peones rival si ${oppLabel} no responden con precisión.`;
      intencion = `Mantener tensión dinámica y activar las piezas menores y torres detrás de la ruptura.`;
    } else if (isProphylaxis) {
      narracion = `${sideLabel} juegan la profilaxis precisa ${spSan}, controlando casillas clave del flanco y evitando incursiones molestas de piezas menores.`;
      sentido = `Asegurar control de flanco con ${spSan} y crear aire o freno preventivo.`;
      amenaza = `Quitar casillas útiles al rival y preparar la expansión o reagrupamiento de piezas.`;
      intencion = `Consolidar la posición antes de pasar a la acción en el centro o el ala opuesta.`;
    } else if (isRookCentral) {
      narracion = `${sideLabel} activan la torre en la columna ${mv.to[0]} con ${spSan}, sumando peso estratégico sobre las líneas centrales.`;
      sentido = `Colocar la torre en la columna crítica ${mv.to[0]} apoyando rupturas y piezas avanzadas.`;
      amenaza = mainTarget
        ? `Ejercer presión directa por la columna sobre ${PIECE_ARTICLE[mainTarget.type]} en ${mainTarget.sq}.`
        : `Controlar la columna ${mv.to[0]} preparando doblaje de torres o infiltración.`;
      intencion = `Maximizar la coordinación de las piezas pesadas en el paso al medio juego.`;
    } else {
      narracion = `${sideLabel} recolocan ${pieceArt} en ${mv.to} (${spSan})${isCheck ? ' dando jaque' : ''}, mejorando la armonía y la presión sobre los puntos clave del tablero.`;
      sentido = `Llevar ${pieceArt} desde ${mv.from} a ${mv.to} para optimizar su alcance ${EXTENDED_CENTER.has(mv.to) ? 'central' : 'estratégico'}.`;
      amenaza = isCheck
        ? `Dar jaque inmediato forzando la reacción defensiva de ${oppLabel}.`
        : mainTarget
          ? `Apuntar directamente contra ${PIECE_ARTICLE[mainTarget.type]} enemigo en ${mainTarget.sq}.`
          : `Reforzar la coordinación entre piezas menores y mayores sin ceder debilidades.`;
      intencion = `Mantener la iniciativa posicional y preparar las maniobras del medio juego.`;
    }

    if (isLast) {
      narracion = `¡Fin de la teoría principal de ${openingContext.lineShortName}! ${narracion} ${openingContext.finalSummary}`;
    }

    const ov = overrides[i];
    out.push({
      san: mv.san,
      evalCp,
      narracion: ov?.narracion ?? narracion,
      sentido: ov?.sentido ?? sentido,
      amenaza: ov?.amenaza ?? amenaza,
      intencion: ov?.intencion ?? intencion,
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
