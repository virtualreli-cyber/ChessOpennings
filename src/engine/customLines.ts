import { Chess } from 'chess.js';
import {
  ALL_OPENING_LINES,
  ALL_REPERTOIRES,
  findChunkById,
  findOpeningLineById,
} from '../data/openings/repertoires';
import { formatMoveNumber, getPositionAtPly, toSpanishSan } from './chessNotation';
import { buildNarratedPlies, buildStandardChunks, type PlyOverride } from './moveNarrator';
import { buildAmateurPlanDiagnostics } from './moveVisuals';
import { analyzeFinalBoardPresentState } from './openingTaxonomy';
import type {
  OpeningLine,
  OpeningRepertoire,
  PieceColor,
  StrategicPlans,
  TheoryChunk,
  UserCustomLine,
} from '../types/chess';

function normFen(fen: string): string {
  return fen.trim().split(/\s+/).slice(0, 4).join(' ');
}

let cachedNarrationIndex: Map<string, { narracion: string; realThreat?: string }> | null = null;

function getCatalogNarrationIndex(): Map<string, { narracion: string; realThreat?: string }> {
  if (cachedNarrationIndex) return cachedNarrationIndex;
  const idx = new Map<string, { narracion: string; realThreat?: string }>();

  for (const line of ALL_OPENING_LINES) {
    const chess = new Chess();
    const plies = line.plies;
    for (let i = 0; i < plies.length; i++) {
      const fenKey = normFen(chess.fen());
      const p = plies[i];
      const mapKey = `${fenKey}|${p.san}`;
      const existing = idx.get(mapKey);
      if (!existing || p.narracion.length > existing.narracion.length) {
        idx.set(mapKey, {
          narracion: p.narracion,
          ...(p.realThreat ? { realThreat: p.realThreat } : {}),
        });
      }
      try {
        chess.move(p.san);
      } catch {
        break;
      }
    }
  }

  cachedNarrationIndex = idx;
  return idx;
}

/**
 * Inherits curated human-written move narrations from the 216 official opening lines
 * for every matching position/move from ply 0 onward.
 */
export function inheritCatalogNarrations(
  moves: Array<{ san: string; evalCp: number }>,
): Record<number, { narracion: string; realThreat?: string }> {
  const index = getCatalogNarrationIndex();
  const out: Record<number, { narracion: string; realThreat?: string }> = {};
  const chess = new Chess();

  for (let i = 0; i < moves.length; i++) {
    const san = moves[i].san;
    const hit = index.get(`${normFen(chess.fen())}|${san}`);
    if (hit) {
      out[i] = { ...hit };
    }
    try {
      const mv = chess.move(san);
      if (!mv) break;
    } catch {
      break;
    }
  }

  return out;
}

function buildDefaultPlansForPosition(finalFen: string, lineName: string): StrategicPlans {
  const present = analyzeFinalBoardPresentState(finalFen);
  const diag = buildAmateurPlanDiagnostics(finalFen);

  const resumenPosicion =
    present.summaryBullets.length > 0
      ? `Posición final de tu línea «${lineName}»: ${present.summaryBullets[0]}`
      : `Posición final de tu línea personal «${lineName}». Continúa aplicando los principios estratégicos del medio juego.`;

  return {
    resumenPosicion,
    estructuraPeones:
      present.summaryBullets.join(' ') ||
      'Estructura definida tras tus jugadas guardadas.',
    planesBlancas: [
      diag.whiteExpansionHint,
      'Completar la coordinación de torres y piezas menores hacia las columnas abiertas.',
      'Presionar las debilidades rivales sin descuidar la seguridad del rey.',
    ],
    planesNegras: [
      diag.blackExpansionHint,
      'Activar las piezas pendientes y preparar las rupturas de peón que liberen la posición.',
      'Vigilar la coordinación central y buscar contrajuego activo en el flanco favorable.',
    ],
    transicionMedioJuego:
      'Fin de tu línea guardada. Puedes seguir explorando en el Árbol con Stockfish 19 o jugar sparring desde aquí.',
  };
}

/**
 * Converts a persisted UserCustomLine into a full trainable OpeningLine compatible
 * with OpeningTrainerView, OpeningTreeClassModal, SRS mastery, and Daily Workout.
 */
export function hydrateCustomUserLine(custom: UserCustomLine): OpeningLine {
  const inherited = inheritCatalogNarrations(custom.moves);
  const overrides: Record<number, Partial<PlyOverride>> = {};

  for (const [k, v] of Object.entries(inherited)) {
    const idx = Number(k);
    overrides[idx] = { narracion: v.narracion, realThreat: v.realThreat };
  }
  if (custom.narrations) {
    for (const [k, v] of Object.entries(custom.narrations)) {
      const idx = Number(k);
      if (v && typeof v.narracion === 'string' && v.narracion.trim().length > 0) {
        overrides[idx] = {
          narracion: v.narracion.trim(),
          realThreat: v.realThreat?.trim() || undefined,
        };
      }
    }
  }

  const finalPos = getPositionAtPly(custom.moves, custom.moves.length);
  const basePlans = buildDefaultPlansForPosition(finalPos.fen, custom.shortName || custom.name);
  const mergedPlans: StrategicPlans = {
    resumenPosicion: custom.plans?.resumenPosicion?.trim() || basePlans.resumenPosicion,
    estructuraPeones: custom.plans?.estructuraPeones?.trim() || basePlans.estructuraPeones,
    planesBlancas:
      Array.isArray(custom.plans?.planesBlancas) && custom.plans.planesBlancas.length >= 2
        ? custom.plans.planesBlancas
        : basePlans.planesBlancas,
    planesNegras:
      Array.isArray(custom.plans?.planesNegras) && custom.plans.planesNegras.length >= 2
        ? custom.plans.planesNegras
        : basePlans.planesNegras,
    transicionMedioJuego:
      custom.plans?.transicionMedioJuego?.trim() || basePlans.transicionMedioJuego,
  };

  const totalPlies = custom.moves.length;
  const totalMoves = Math.ceil(totalPlies / 2);
  const lastCp = custom.moves[totalPlies - 1]?.evalCp ?? 0;
  const evalStr = `${lastCp >= 0 ? '+' : ''}${(lastCp / 100).toFixed(2)}`;

  let cachedPlies: OpeningLine['plies'] | null = null;
  const line: OpeningLine = {
    id: custom.id,
    repertoireId: custom.repertoireId,
    name: custom.name,
    shortName: custom.shortName || custom.name,
    eco: 'USR',
    character: custom.aiNarratedBy
      ? 'Línea personal · Narrada con IA'
      : 'Línea personal guardada',
    difficulty: 'Base',
    difficultyOrder: 90,
    previewPly: Math.min(8, totalPlies),
    color: custom.color,
    tagline: formatMovesPreviewSpanish(custom.moves, 10),
    theoryEndLabel: `Jugada ${totalMoves} (${totalPlies} semijugadas) · Tu línea (${evalStr})`,
    plans: mergedPlans,
    rawMoves: custom.moves,
    isCustomUserLine: true,
    plies: [],
    chunks: buildStandardChunks(custom.id, custom.shortName || custom.name, custom.moves, custom.color),
  };

  Object.defineProperty(line, 'plies', {
    enumerable: true,
    configurable: true,
    get() {
      if (!cachedPlies) {
        cachedPlies = buildNarratedPlies(
          custom.moves,
          {
            openingName: custom.repertoireId,
            lineShortName: custom.shortName || custom.name,
            finalSummary: mergedPlans.transicionMedioJuego,
          },
          overrides,
        );
      }
      return cachedPlies;
    },
  });

  return line;
}

/**
 * Merges a user's custom lines belonging to `base.id` into the repertoire so they
 * appear natively inside both OpeningsPathView and OpeningTreeClassModal.
 */
export function buildRepertoireWithCustomLines(
  base: OpeningRepertoire,
  customLines: UserCustomLine[],
): OpeningRepertoire {
  const matching = customLines.filter((cl) => !cl.deletedAt && cl.repertoireId === base.id);
  if (matching.length === 0) return base;
  return {
    ...base,
    lines: [...base.lines, ...matching.map(hydrateCustomUserLine)],
  };
}

/**
 * Virtual repertoire used when creating a brand-new line from move 0 ("Crear línea desde 0")
 * in OpeningTreeClassModal.
 */
export function buildScratchRepertoire(
  color: PieceColor,
  customLines: UserCustomLine[] = [],
): OpeningRepertoire {
  const repId = color === 'w' ? 'custom-white' : 'custom-black';
  const matching = customLines.filter((cl) => !cl.deletedAt && cl.repertoireId === repId);
  return {
    id: repId,
    name: color === 'w' ? 'Mis líneas · Blancas' : 'Mis líneas · Negras',
    ecoRange: 'USR',
    color,
    sectionLabel: 'Personal',
    tagline: 'Crea y explora tus propias líneas desde la jugada 0 con Stockfish 19',
    overview:
      'Mueve cualquier pieza en el tablero desde la posición inicial para construir tu línea paso a paso. Pulsa «Guardar línea» en cualquier jugada para incorporarla a tu entrenamiento.',
    lines: matching.map(hydrateCustomUserLine),
  };
}

/**
 * Resolves any opening line (built-in catalog or active user custom line) by ID.
 */
export function findAnyOpeningLineById(
  lineId: string,
  customLines: UserCustomLine[] = [],
): OpeningLine | undefined {
  const official = findOpeningLineById(lineId);
  if (official) return official;
  const custom = customLines.find((cl) => !cl.deletedAt && cl.id === lineId);
  return custom ? hydrateCustomUserLine(custom) : undefined;
}

/**
 * Resolves any theory chunk (built-in catalog or active user custom line) by ID.
 */
export function findAnyChunkById(
  chunkId: string,
  customLines: UserCustomLine[] = [],
): { line: OpeningLine; chunk: TheoryChunk } | undefined {
  const official = findChunkById(chunkId);
  if (official) return official;
  for (const cl of customLines) {
    if (cl.deletedAt) continue;
    if (!chunkId.startsWith(`${cl.id}-`)) continue;
    const line = hydrateCustomUserLine(cl);
    const chunk = line.chunks.find((c) => c.id === chunkId);
    if (chunk) return { line, chunk };
  }
  return undefined;
}

/**
 * Returns all built-in repertoires augmented with active user custom lines,
 * plus virtual scratch repertoires when the user has custom-white/custom-black lines.
 */
export function buildAllRepertoiresWithCustomLines(
  customLines: UserCustomLine[] = [],
): OpeningRepertoire[] {
  const activeCustom = customLines.filter((cl) => !cl.deletedAt);
  if (activeCustom.length === 0) return ALL_REPERTOIRES;
  const augmented = ALL_REPERTOIRES.map((rep) =>
    buildRepertoireWithCustomLines(rep, activeCustom),
  );
  if (activeCustom.some((cl) => cl.repertoireId === 'custom-white')) {
    augmented.push(buildScratchRepertoire('w', activeCustom));
  }
  if (activeCustom.some((cl) => cl.repertoireId === 'custom-black')) {
    augmented.push(buildScratchRepertoire('b', activeCustom));
  }
  return augmented;
}

/**
 * Converts a Spanish SAN token (e.g. "Cf3", "Ac4", "Dxd5+", "Te1", "Ra2") into standard
 * English SAN understood by chess.js. Leaves already-English SAN intact.
 */
function spanishTokenToEnglishSan(token: string): string {
  const t = token.trim();
  if (!t || t.startsWith('O-O')) return t;
  return t
    .replace(/^C/, 'N')
    .replace(/^A/, 'B')
    .replace(/^T/, 'R')
    .replace(/^D/, 'Q')
    .replace(/^R(?=[a-h1-8x])/, 'K')
    .replace(/=C/, '=N')
    .replace(/=A/, '=B')
    .replace(/=T/, '=R')
    .replace(/=D/, '=Q');
}

/**
 * Parses a PGN string (supporting both English and Spanish SAN, headers, comments,
 * variations, move numbers, and results) into a validated move list up to `maxPlies`.
 */
export function parsePgnToMoves(
  rawPgn: string,
  maxPlies = 30,
): { moves: Array<{ san: string; evalCp: number }>; error?: string } {
  const trimmed = rawPgn.trim();
  if (!trimmed) return { moves: [], error: 'Pega un PGN con al menos 2 jugadas.' };

  // Strip PGN headers, {...} comments, ; line comments, and nested (...) variations
  let body = trimmed
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\{[^}]*\}/g, ' ')
    .replace(/;[^\n]*/g, ' ');

  // Remove parenthesized sidelines iteratively
  let prev = '';
  while (body !== prev) {
    prev = body;
    body = body.replace(/\([^()]*\)/g, ' ');
  }

  // Strip NAGs ($1, $14), move numbers (1., 1...), results, and annotation glyphs (!?)
  const tokens = body
    .replace(/\$\d+/g, ' ')
    .replace(/\b(1-0|0-1|1\/2-1\/2|\*)\b/g, ' ')
    .split(/\s+/)
    .map((tok) => tok.replace(/^\d+\.+/, '').replace(/[!?]+$/g, '').trim())
    .filter((tok) => tok.length > 0 && tok !== '...');

  if (tokens.length === 0) {
    return { moves: [], error: 'No se encontraron jugadas válidas en el texto pegado.' };
  }

  const chess = new Chess();
  const moves: Array<{ san: string; evalCp: number }> = [];

  for (const tok of tokens) {
    if (moves.length >= maxPlies) break;
    const candidates = [tok, spanishTokenToEnglishSan(tok)];
    let applied = null;
    for (const c of candidates) {
      try {
        applied = chess.move(c);
        if (applied) break;
      } catch {
        // try next notation form
      }
    }
    if (!applied) {
      if (moves.length >= 2) {
        return {
          moves,
          error: `Se detuvo en «${tok}» (jugada ilegal), pero se recuperaron ${moves.length} semijugadas válidas.`,
        };
      }
      return {
        moves: [],
        error: `Jugada no válida: «${tok}». Revisa el PGN e inténtalo de nuevo.`,
      };
    }
    moves.push({ san: applied.san, evalCp: 0 });
  }

  if (moves.length < 2) {
    return { moves: [], error: 'La línea debe tener al menos 2 semijugadas.' };
  }
  return { moves };
}

export function formatMovesPreviewSpanish(
  moves: Array<{ san: string }>,
  maxPlies = 16,
): string {
  const slice = moves.slice(0, maxPlies);
  const parts: string[] = [];
  for (let i = 0; i < slice.length; i++) {
    if (i % 2 === 0) {
      parts.push(`${Math.floor(i / 2) + 1}.${toSpanishSan(slice[i].san)}`);
    } else {
      parts.push(toSpanishSan(slice[i].san));
    }
  }
  return moves.length > maxPlies ? `${parts.join(' ')}…` : parts.join(' ');
}

export function suggestCustomLineName(
  moves: Array<{ san: string }>,
  repertoireName?: string,
): string {
  if (moves.length === 0) return 'Mi línea nueva';
  const lastIdx = moves.length - 1;
  const lastLabel = `${formatMoveNumber(lastIdx)}${toSpanishSan(moves[lastIdx].san)}`;
  if (repertoireName && !repertoireName.startsWith('Mis líneas')) {
    return `Mi variante · ${repertoireName} (${lastLabel})`;
  }
  return `Mi línea · ${formatMovesPreviewSpanish(moves, 6)}`;
}
