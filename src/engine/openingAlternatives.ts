import { Chess } from 'chess.js';
import { ALL_REPERTOIRES } from '../data/openings/repertoires';
import type { OpeningLine, PieceColor, TheoryChunk } from '../types/chess';

export interface CatalogMoveMatch {
  repertoireId: string;
  repertoireName: string;
  line: OpeningLine;
  plyIndex: number;
  chunk: TheoryChunk;
  san: string;
}

export interface SavedCustomOpeningMove {
  lineId: string;
  plyIndex: number;
  fen: string;
  uci: string;
  san: string;
  evalCp: number | null;
  savedAt: number;
}

interface IndexedCatalogEntry {
  repertoireId: string;
  repertoireName: string;
  line: OpeningLine;
  plyIndex: number;
  uci: string;
  san: string;
}

const CUSTOM_MOVES_STORAGE_KEY = 'chessopennings_custom_opening_moves_v1';

/**
 * Strip halfmove clock & fullmove counter so transpositions with identical
 * board, side-to-move, castling rights and en-passant target match deterministically.
 */
export function normalizeFenKey(fen: string): string {
  const parts = fen.trim().split(/\s+/);
  return parts.slice(0, 4).join(' ');
}

let cachedCatalogIndex: Map<string, IndexedCatalogEntry[]> | null = null;

function getCatalogPositionIndex(): Map<string, IndexedCatalogEntry[]> {
  if (cachedCatalogIndex) return cachedCatalogIndex;
  const idx = new Map<string, IndexedCatalogEntry[]>();

  for (const rep of ALL_REPERTOIRES) {
    for (const line of rep.lines) {
      const chess = new Chess();
      for (let i = 0; i < line.plies.length; i++) {
        const key = normalizeFenKey(chess.fen());
        const mv = chess.move(line.plies[i].san);
        if (!mv) break;
        const uci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
        const list = idx.get(key);
        const entry: IndexedCatalogEntry = {
          repertoireId: rep.id,
          repertoireName: rep.name,
          line,
          plyIndex: i,
          uci,
          san: mv.san,
        };
        if (list) list.push(entry);
        else idx.set(key, [entry]);
      }
    }
  }

  cachedCatalogIndex = idx;
  return idx;
}

/**
 * Checks whether a legal move played by the user at `fen` belongs to ANOTHER
 * existing theory line in the ChessOpennings catalog (26 openings, 180 lines).
 * Prioritizes:
 * 1. Same opening repertoire & same color
 * 2. Same color in another opening (transpositions)
 * 3. Any other catalog line
 */
export function findMatchingCatalogLine(params: {
  fen: string;
  playedUci: string;
  currentLineId: string;
  currentRepertoireId: string;
  preferredColor: PieceColor;
}): CatalogMoveMatch | null {
  const { fen, playedUci, currentLineId, currentRepertoireId, preferredColor } = params;
  const candidates = getCatalogPositionIndex().get(normalizeFenKey(fen));
  if (!candidates || candidates.length === 0) return null;

  const matching = candidates.filter(
    (entry) => entry.uci === playedUci && entry.line.id !== currentLineId,
  );
  if (matching.length === 0) return null;

  matching.sort((a, b) => {
    const score = (e: IndexedCatalogEntry) => {
      let s = 0;
      if (e.line.color === preferredColor) s += 100;
      if (e.repertoireId === currentRepertoireId) s += 50;
      // Prefer simpler / more canonical lines first
      s -= (e.line.difficultyOrder ?? 5) * 2;
      return s;
    };
    return score(b) - score(a);
  });

  const best = matching[0];
  const containingChunk =
    best.line.chunks.find(
      (c) => !c.isFullLine && best.plyIndex >= c.startPly && best.plyIndex < c.endPly,
    ) ?? best.line.chunks[0];

  return {
    repertoireId: best.repertoireId,
    repertoireName: best.repertoireName,
    line: best.line,
    plyIndex: best.plyIndex,
    chunk: containingChunk,
    san: best.san,
  };
}

function buildCustomKey(lineId: string, plyIndex: number): string {
  return `${lineId}:${plyIndex}`;
}

export function loadAllCustomOpeningMoves(): Record<string, SavedCustomOpeningMove> {
  if (typeof window === 'undefined' || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_MOVES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, SavedCustomOpeningMove>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function getCustomOpeningMove(
  lineId: string,
  plyIndex: number,
): SavedCustomOpeningMove | null {
  const all = loadAllCustomOpeningMoves();
  return all[buildCustomKey(lineId, plyIndex)] ?? null;
}

export function saveCustomOpeningMove(move: SavedCustomOpeningMove): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const all = loadAllCustomOpeningMoves();
    all[buildCustomKey(move.lineId, move.plyIndex)] = move;
    window.localStorage.setItem(CUSTOM_MOVES_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore quota errors
  }
}

export function deleteCustomOpeningMove(lineId: string, plyIndex: number): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const all = loadAllCustomOpeningMoves();
    delete all[buildCustomKey(lineId, plyIndex)];
    window.localStorage.setItem(CUSTOM_MOVES_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage errors
  }
}
