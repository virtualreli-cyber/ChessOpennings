import { Chess } from 'chess.js';
import type {
  CoachArrow,
  OpeningLine,
  OpeningRepertoire,
  PieceColor,
  PlySideline,
  ZoneSquare,
} from '../types/chess';
import type {
  CuratedLineEnrichment,
  RepertoireEnrichmentMap,
} from '../data/openings/enrichmentLoader';

export interface OpeningTreeEdge {
  san: string;
  uci: string;
  from: string;
  to: string;
  targetNodeId: string;
  lineCount: number;
  lineNames: string[];
  minDifficultyOrder: number;
  evalCp: number;
}

export interface OpeningTreeSidelineRef {
  id: string;
  sideline: PlySideline;
  sourceLineId: string;
  sourceLineName: string;
  plyIndex: number;
  triggerUci: string;
  triggerFrom: string;
  triggerTo: string;
  baseFen: string;
}

export interface OpeningTreeNode {
  id: string;
  parentId: string | null;
  plyIndex: number; // -1 for root
  san: string | null;
  uci: string | null;
  from: string | null;
  to: string | null;
  fen: string;
  turn: PieceColor;
  evalCp: number;
  lineIds: string[];
  lineNames: string[];
  children: OpeningTreeEdge[];
  sidelines: OpeningTreeSidelineRef[];
  narracion: string;
  realThreat?: string;
  visualArrows?: CoachArrow[];
  visualSquares?: Array<{ square: string; brush: 'green' | 'yellow' | 'red' | 'blue' }>;
  zoneSquares?: ZoneSquare[];
  endingLine?: OpeningLine;
  endingEnrichment?: CuratedLineEnrichment;
}

export interface OpeningTree {
  repertoireId: string;
  repertoireName: string;
  repertoireColor: PieceColor;
  rootId: 'root';
  nodes: Record<string, OpeningTreeNode>;
  trunkPathNodeIds: string[];
  totalLines: number;
  totalSidelines: number;
}

/**
 * Merges all lines and curated inline sidelines of a repertoire into a single directed
 * opening tree rooted at the initial position. Zero extra downloads or external data needed.
 */
export function buildOpeningTree(
  repertoire: OpeningRepertoire,
  enrichmentMap: RepertoireEnrichmentMap = {},
): OpeningTree {
  const startChess = new Chess();
  const root: OpeningTreeNode = {
    id: 'root',
    parentId: null,
    plyIndex: -1,
    san: null,
    uci: null,
    from: null,
    to: null,
    fen: startChess.fen(),
    turn: 'w',
    evalCp: 20,
    lineIds: [],
    lineNames: [],
    children: [],
    sidelines: [],
    narracion: repertoire.overview,
  };

  const nodes: Record<string, OpeningTreeNode> = { root };
  const lineMinOrder = new Map<string, number>();

  const sortedLines = [...repertoire.lines].sort(
    (a, b) => (a.difficultyOrder ?? 99) - (b.difficultyOrder ?? 99),
  );

  for (const line of sortedLines) {
    const order = line.difficultyOrder ?? 99;
    lineMinOrder.set(line.id, order);
    const enrich = enrichmentMap[line.id];

    root.lineIds.push(line.id);
    root.lineNames.push(line.shortName);

    const chess = new Chess();
    let parentId = 'root';
    const nodeIdsForLine: string[] = [];

    for (let i = 0; i < line.plies.length; i++) {
      const ply = line.plies[i];
      const mv = (() => {
        try {
          return chess.move(ply.san);
        } catch {
          return null;
        }
      })();
      if (!mv) break;

      const uci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
      const nodeId = parentId === 'root' ? mv.san : `${parentId}/${mv.san}`;
      const plyOverride = enrich?.plies?.[i];

      let node = nodes[nodeId];
      if (!node) {
        node = {
          id: nodeId,
          parentId,
          plyIndex: i,
          san: mv.san,
          uci,
          from: mv.from,
          to: mv.to,
          fen: chess.fen(),
          turn: chess.turn(),
          evalCp: ply.evalCp,
          lineIds: [],
          lineNames: [],
          children: [],
          sidelines: [],
          narracion: plyOverride?.narracion ?? ply.narracion,
          realThreat: plyOverride?.realThreat ?? ply.realThreat,
          visualArrows: plyOverride?.visualArrows ?? ply.visualArrows,
          visualSquares: plyOverride?.visualSquares ?? ply.visualSquares,
          zoneSquares: plyOverride?.zoneSquares ?? ply.zoneSquares,
        };
        nodes[nodeId] = node;
      } else if (plyOverride) {
        // Prefer richer curated explanation when merging shared nodes
        if (plyOverride.narracion && plyOverride.narracion.length > node.narracion.length) {
          node.narracion = plyOverride.narracion;
        }
        if (!node.realThreat && plyOverride.realThreat) node.realThreat = plyOverride.realThreat;
        if (!node.visualArrows && plyOverride.visualArrows) node.visualArrows = plyOverride.visualArrows;
        if (!node.visualSquares && plyOverride.visualSquares) node.visualSquares = plyOverride.visualSquares;
        if (!node.zoneSquares && plyOverride.zoneSquares) node.zoneSquares = plyOverride.zoneSquares;
      }

      if (!node.lineIds.includes(line.id)) {
        node.lineIds.push(line.id);
        node.lineNames.push(line.shortName);
      }

      const parentNode = nodes[parentId];
      let edge = parentNode.children.find((c) => c.targetNodeId === nodeId);
      if (!edge) {
        edge = {
          san: mv.san,
          uci,
          from: mv.from,
          to: mv.to,
          targetNodeId: nodeId,
          lineCount: 0,
          lineNames: [],
          minDifficultyOrder: order,
          evalCp: ply.evalCp,
        };
        parentNode.children.push(edge);
      }
      if (!edge.lineNames.includes(line.shortName)) {
        edge.lineNames.push(line.shortName);
        edge.lineCount = edge.lineNames.length;
      }
      if (order < edge.minDifficultyOrder) {
        edge.minDifficultyOrder = order;
      }

      nodeIdsForLine.push(nodeId);
      parentId = nodeId;
    }

    const lastNode = nodes[parentId];
    if (lastNode && parentId !== 'root' && !lastNode.endingLine) {
      lastNode.endingLine = line;
      lastNode.endingEnrichment = enrich;
    }

    // Attach curated sidelines directly to the exact FEN node where they branch off
    if (enrich?.plies) {
      for (const [plyStr, plyData] of Object.entries(enrich.plies)) {
        const plyIdx = Number(plyStr);
        if (!Number.isFinite(plyIdx) || plyIdx < 0 || plyIdx >= nodeIdsForLine.length) continue;
        const targetNodeId = nodeIdsForLine[plyIdx];
        const targetNode = nodes[targetNodeId];
        if (!targetNode) continue;

        for (const sl of plyData.sidelines ?? []) {
          const anchorNode = sl.replacesMainPly
            ? targetNode.parentId
              ? nodes[targetNode.parentId]
              : root
            : targetNode;
          if (!anchorNode) continue;

          // Validate trigger move legality on anchor FEN
          const probe = new Chess(anchorNode.fen);
          const trigMv = (() => {
            try {
              return probe.move(sl.triggerSan);
            } catch {
              return null;
            }
          })();
          if (!trigMv) continue;

          const dedupeKey = `${sl.id}:${trigMv.san}`;
          if (anchorNode.sidelines.some((s) => `${s.id}:${s.sideline.triggerSan}` === dedupeKey)) {
            continue;
          }
          // Skip if identical trigger SAN already attached with same id
          if (anchorNode.sidelines.some((s) => s.sideline.triggerSan === trigMv.san && s.sideline.deviator === sl.deviator)) {
            continue;
          }

          anchorNode.sidelines.push({
            id: sl.id,
            sideline: sl,
            sourceLineId: line.id,
            sourceLineName: line.shortName,
            plyIndex: plyIdx,
            triggerUci: `${trigMv.from}${trigMv.to}${trigMv.promotion ?? ''}`,
            triggerFrom: trigMv.from,
            triggerTo: trigMv.to,
            baseFen: anchorNode.fen,
          });
        }
      }
    }
  }

  // Sort child edges cleanly (most popular / lowest difficulty order first)
  let totalSidelines = 0;
  for (const node of Object.values(nodes)) {
    node.children.sort(
      (a, b) => b.lineCount - a.lineCount || a.minDifficultyOrder - b.minDifficultyOrder,
    );
    totalSidelines += node.sidelines.length;
  }

  // Compute the shared common trunk before the first theoretical fork
  const trunkPathNodeIds: string[] = [];
  let cursor: OpeningTreeNode | undefined = root;
  while (cursor && cursor.children.length === 1) {
    const nextId: string = cursor.children[0].targetNodeId;
    trunkPathNodeIds.push(nextId);
    cursor = nodes[nextId];
  }

  return {
    repertoireId: repertoire.id,
    repertoireName: repertoire.name,
    repertoireColor: repertoire.color,
    rootId: 'root',
    nodes,
    trunkPathNodeIds,
    totalLines: sortedLines.length,
    totalSidelines,
  };
}

export function getTreePath(tree: OpeningTree, nodeId: string): OpeningTreeNode[] {
  const path: OpeningTreeNode[] = [];
  let cur: OpeningTreeNode | undefined = tree.nodes[nodeId];
  while (cur) {
    path.unshift(cur);
    if (!cur.parentId) break;
    cur = tree.nodes[cur.parentId];
  }
  return path;
}

export function findChildEdgeByUci(
  tree: OpeningTree,
  nodeId: string,
  uci: string,
): OpeningTreeEdge | undefined {
  const node = tree.nodes[nodeId];
  if (!node) return undefined;
  return node.children.find((c) => c.uci === uci);
}

export function findSidelineByUci(
  tree: OpeningTree,
  nodeId: string,
  uci: string,
): OpeningTreeSidelineRef | undefined {
  const node = tree.nodes[nodeId];
  if (!node) return undefined;
  return node.sidelines.find((s) => s.triggerUci === uci);
}
