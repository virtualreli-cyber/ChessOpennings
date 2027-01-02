import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import {
  ALL_OPENING_LINES,
  ALL_REPERTOIRES,
  BLACK_REPERTOIRES,
  WHITE_REPERTOIRES,
  findOpeningLineById,
  findRepertoireById,
} from './openings/repertoires';
import { CARO_KANN_LINES } from './openings/caroKann';
import { ENDGAME_LESSONS } from './endgames/caroKannEndgames';
import {
  ALL_ENDGAME_LESSONS,
  ALL_ENDGAME_SECTIONS,
  ENDGAME_CHAPTERS,
} from './endgames/endgameCourse';
import {
  ALL_PAWN_LESSONS,
  ALL_PAWN_SECTIONS,
  PAWN_STRUCTURE_CHAPTERS,
} from './pawns';
import {
  BUNDLED_LICHESS_PUZZLES,
  countThemeIn12kPack,
  pickNextLichessPuzzle,
  type CompactPuzzlePack,
} from './lichessPuzzles';
import {
  formatEval,
  getExpectedMoveUci,
  getPositionAtPly,
  sanToSpokenSpanish,
  toSpanishSan,
} from '../engine/chessNotation';
import {
  buildDailyWorkoutQueue,
  computeDynamicFlashcardCount,
  computeEffectiveMastery,
  computeGlobalPositionStats,
  computeLineMastery,
  computeLotusRank,
  computeLotusRankByPositions,
  computeNextSm2Progress,
  computeRepertoirePositionStats,
} from '../engine/srsEngine';
import { buildRandomQuizItems, hydrateQuizItemFromRef } from '../components/RandomQuizModal';
import {
  extractOpeningMovesSanFromPgn,
  normalizeChessComGame,
  parseChessComOpening,
} from '../services/chessComService';
import { normalizeLichessGame } from '../services/lichessService';
import { buildMyGameReport, matchGameToAppLine } from '../engine/myGameAnalyzer';
import {
  buildOpeningRequestMailtoUrl,
  buildStandardRequestPayload,
  OPENING_REQUEST_RECIPIENT,
  OPENING_REQUEST_SUBJECT,
} from '../services/openingRequestService';
import { mergeCloudAndLocalData } from '../services/cloudSyncService';
import { computeRecommendedSparringElo } from '../engine/eloCalculator';
import { selectTopNaturalVoices } from '../engine/speechNarrator';
import {
  ALL_FUNDAMENTAL_LESSONS,
  ALL_FUNDAMENTAL_SECTIONS,
  FUNDAMENTALS_CHAPTERS,
} from './fundamentals';
import {
  ALL_VISUALIZATION_LESSONS,
  ALL_VISUALIZATION_SECTIONS,
  VISUALIZATION_CHAPTERS,
} from './visualization';
import {
  ALL_SQUARES,
  computeDrillMedal,
  computeKnightDistanceAndPath,
  extractVisDrillStats,
  generateVisDrillQuestion,
  generateVisTopicQuestion,
  getQuadrant,
  getVisDrillChunkId,
  isDarkSquare,
  pieceAttacksEmptyBoard,
  VIS_DRILL_CATALOG,
  VIS_MIX_TOPICS,
} from '../engine/visualizationDrills';
import {
  CAR_MODE_DEFAULT_MIX_TOPICS,
  CAR_MODE_DRILL_IDS,
  CAR_MODE_MIX_POOL,
  CAR_MODE_TOPICS,
  extractTranscriptAlternatives,
  normalizeSpanishTranscript,
  parseVoiceAnswerForQuestion,
  parseVoiceControlCommand,
  resolveMeaningfulVoiceInput,
} from '../engine/voiceAnswerParser';
import { explainGuidedPracticeMistake } from '../engine/practiceFeedback';
import { findMatchingCatalogLine } from '../engine/openingAlternatives';
import {
  analyzeFinalBoardPresentState,
  buildLineTaxonomy,
} from '../engine/openingTaxonomy';
import {
  buildAmateurPlanDiagnostics,
  buildOpeningMoveVisuals,
} from '../engine/moveVisuals';
import { findGlossaryTermsInText } from '../engine/chessGlossary';
import { queryLocalOpeningBook } from '../services/lichessExplorerService';
import { DEFAULT_SETTINGS, type ImportedGameRecord } from '../types/chess';
import { classifyAnalyzedMove, moveAccuracyFromLoss } from '../engine/gameAnalyzer';
import { parseInfoLine } from '../engine/stockfishService';
import { isSingleStepPieceGeometry, sanitizeBoardArrows } from '../engine/boardArrows';
import { loadOpeningEnrichment } from './openings/enrichmentLoader';
import { buildOpeningTree } from '../engine/openingTree';
import { buildWhatIfBranchFromPv } from '../engine/whatIfEngine';
import { enhanceWhatIfWithGroq } from '../services/groqNarratorService';

describe('32 Complete Openings (17 White, 15 Black) = 216 Verified Lines', () => {
  it('exposes 32 general openings (17 White, 15 Black) with 216 unique named variations', () => {
    expect(ALL_REPERTOIRES).toHaveLength(32);
    expect(WHITE_REPERTOIRES).toHaveLength(17);
    expect(BLACK_REPERTOIRES).toHaveLength(15);
    expect(WHITE_REPERTOIRES.slice(0, 3).map((r) => r.id)).toEqual(['italian', 'spanish', 'london']);
    expect(BLACK_REPERTOIRES.slice(0, 3).map((r) => r.id)).toEqual(['caro-kann', 'sicilian', 'french']);
    expect(ALL_OPENING_LINES).toHaveLength(216);

    const seenLineIds = new Set<string>();
    const seenChunkIds = new Set<string>();

    for (const rep of ALL_REPERTOIRES) {
      expect(rep.lines.length).toBeGreaterThanOrEqual(6);
      expect(findRepertoireById(rep.id)?.id).toBe(rep.id);
      expect(rep.ecoRange.length).toBeGreaterThanOrEqual(3);
      expect(rep.overview.length).toBeGreaterThan(20);

      for (let i = 0; i < rep.lines.length; i++) {
        const line = rep.lines[i];
        expect(seenLineIds.has(line.id), `Duplicate line id ${line.id}`).toBe(false);
        seenLineIds.add(line.id);

        expect(line.difficultyOrder).toBe(i + 1);
        expect(line.color).toBe(rep.color);
        expect(line.eco).toMatch(/^[A-E]\d\d$/);
        expect(line.shortName, `Move notation left in shortName "${line.shortName}"`).not.toMatch(/[()]/);
        expect(line.plies.length).toBeGreaterThanOrEqual(12);
        expect(findOpeningLineById(line.id)?.id).toBe(line.id);

        for (const chunk of line.chunks) {
          expect(seenChunkIds.has(chunk.id), `Duplicate chunk id ${chunk.id}`).toBe(false);
          seenChunkIds.add(chunk.id);
        }
      }
    }
  }, 20_000);

  it('verifies 100% deterministic chess.js legality across ALL 180 lines (3,600+ plies)', () => {
    let totalPlies = 0;
    for (const line of ALL_OPENING_LINES) {
      const chess = new Chess();
      for (let i = 0; i < line.plies.length; i++) {
        const ply = line.plies[i];
        const mv = chess.move(ply.san);
        expect(mv, `Illegal SAN "${ply.san}" at ply ${i + 1} in ${line.id}`).not.toBeNull();
        totalPlies += 1;
      }
      const computed = getPositionAtPly(line.plies, line.plies.length);
      expect(computed.fen).toBe(chess.fen());
    }
    expect(totalPlies).toBeGreaterThanOrEqual(3500);
  });

  it('guarantees full narrated explanations (narracion, sentido, amenaza, intencion) & strategic plans on EVERY move', () => {
    for (const line of ALL_OPENING_LINES) {
      expect(line.plans.resumenPosicion.length).toBeGreaterThan(40);
      expect(line.plans.estructuraPeones.length).toBeGreaterThan(30);
      expect(line.plans.planesBlancas.length).toBeGreaterThanOrEqual(3);
      expect(line.plans.planesNegras.length).toBeGreaterThanOrEqual(3);
      expect(line.plans.transicionMedioJuego.length).toBeGreaterThan(40);

      for (let i = 0; i < line.plies.length; i++) {
        const p = line.plies[i];
        expect(p.narracion.trim().length).toBeGreaterThan(20);
        expect(p.sentido.trim().length).toBeGreaterThan(10);
        expect(p.amenaza.trim().length).toBeGreaterThan(10);
        expect(p.intencion.trim().length).toBeGreaterThan(10);
        expect(Number.isFinite(p.evalCp)).toBe(true);
      }

      // Guarantee ZERO duplicated narracion texts inside the same line!
      const uniqueNarrations = new Set(line.plies.map((p) => p.narracion.trim()));
      expect(
        uniqueNarrations.size,
        `Duplicate narracion found inside opening line ${line.id}`,
      ).toBe(line.plies.length);
    }

    // Verify hierarchical taxonomy & exact defining move across ALL 26 repertoires / 180 lines!
    for (const rep of ALL_REPERTOIRES) {
      for (const line of rep.lines) {
        const tax = buildLineTaxonomy(line, rep.lines);
        expect(tax.milestones.length, `Missing taxonomy milestones for ${line.id}`).toBeGreaterThanOrEqual(2);
        const defs = tax.milestones.filter((m) => m.isDefiningMove);
        expect(defs, `Expected exactly 1 defining move for ${line.id}`).toHaveLength(1);
        const finalFen = getPositionAtPly(line.plies, line.plies.length).fen;
        const snap = analyzeFinalBoardPresentState(finalFen);
        expect(snap.summaryBullets.length).toBeGreaterThanOrEqual(2);
      }
    }

    // Spot-check user's exact examples: Italiana vs Defensa Húngara (3...Ae7) & Gambito de Dama Aceptado (2...dxc4)
    const italianRep = findRepertoireById('italian')!;
    const hungarian = findOpeningLineById('it-hungarian')!;
    const hungTax = buildLineTaxonomy(hungarian, italianRep.lines);
    expect(hungTax.milestones.map((m) => m.name)).toContain('Peón de Rey');
    expect(hungTax.milestones.map((m) => m.name)).toContain('Juego Abierto');
    expect(hungTax.milestones.map((m) => m.name)).toContain('Apertura Italiana');
    expect(hungTax.definingMoveLabel).toBe('3... Ae7');

    const qgRep = findRepertoireById('queens-gambit')!;
    const qga = findOpeningLineById('qg-qga')!;
    const qgaTax = buildLineTaxonomy(qga, qgRep.lines);
    expect(qgaTax.milestones.map((m) => m.name)).toContain('Peón de Dama');
    expect(qgaTax.milestones.map((m) => m.name)).toContain('Gambito de Dama');
    expect(qgaTax.definingMoveLabel).toBe('2... dxc4');

    // Verify amateur visuals (arrows + colors), glossary, and local explorer book
    const vis = buildOpeningMoveVisuals({
      fenBefore: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      fenAfter: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
      from: 'f1',
      to: 'b5',
      moverColor: 'w',
    });
    expect(vis.arrows.length).toBeGreaterThanOrEqual(2);
    expect(vis.arrows.some((a) => a.brush === 'red')).toBe(true);

    const planDiag = buildAmateurPlanDiagnostics(
      getPositionAtPly(hungarian.plies, hungarian.plies.length).fen,
    );
    expect(planDiag.whitePlanArrows.length).toBeGreaterThanOrEqual(1);
    expect(planDiag.blackPlanArrows.length).toBeGreaterThanOrEqual(1);
    expect(planDiag.whiteExpansionHint.length).toBeGreaterThan(20);

    const glossary = findGlossaryTermsInText(
      'Esta clavada prepara un fianchetto y evita el zugzwang en el final.',
    );
    expect(glossary.map((g) => g.key)).toEqual(
      expect.arrayContaining(['clavada', 'fianchetto', 'zugzwang']),
    );

    const localBook = queryLocalOpeningBook(new Chess().fen());
    expect(localBook.moves.some((m) => m.san === 'e4')).toBe(true);
    expect(localBook.moves.some((m) => m.san === 'd4')).toBe(true);
  });

  it('verifies Lotus incremental chunks cleanly cover all 216 extended lines (864 chunks) with descriptive titles and zero frozen drills', () => {
    const forbiddenGenericLabels = [
      'Planteamiento inicial',
      'Desarrollo crítico',
      'Hasta fin de teoría',
    ];
    let totalChunks = 0;

    for (const line of ALL_OPENING_LINES) {
      expect(
        line.plies.length,
        `Line ${line.id} is shorter than 22 plies (${line.plies.length})`,
      ).toBeGreaterThanOrEqual(22);

      const incremental = line.chunks.filter((c) => !c.isFullLine);
      const fullLine = line.chunks.find((c) => c.isFullLine);
      expect(incremental.length, `Expected 3 incremental chunks for ${line.id}`).toBe(3);
      expect(incremental[0].startPly).toBe(0);
      expect(incremental[incremental.length - 1].endPly).toBe(line.plies.length);
      expect(fullLine?.startPly).toBe(0);
      expect(fullLine?.endPly).toBe(line.plies.length);

      const titles = new Set<string>();
      for (let i = 0; i < incremental.length; i++) {
        const c = incremental[i];
        if (i > 0) {
          expect(c.startPly, `Non-contiguous chunk ${c.id}`).toBe(incremental[i - 1].endPly);
        }
        expect(c.startPly, `Negative startPly in ${c.id}`).toBeGreaterThanOrEqual(0);
        expect(c.startPly, `Empty/inverted chunk ${c.id}`).toBeLessThan(c.endPly);
        expect(c.endPly, `Out-of-bounds endPly in ${c.id}`).toBeLessThanOrEqual(line.plies.length);

        const rangeMatch = /Jugadas (\d+)–(\d+)/.exec(c.subtitle);
        if (rangeMatch) {
          expect(
            Number(rangeMatch[1]),
            `Inverted subtitle range in ${c.id}: "${c.subtitle}"`,
          ).toBeLessThanOrEqual(Number(rangeMatch[2]));
        }

        for (const bad of forbiddenGenericLabels) {
          expect(c.title, `Generic label "${bad}" left in ${c.id}`).not.toContain(bad);
        }
        expect(titles.has(c.title), `Duplicate chunk title "${c.title}" in ${line.id}`).toBe(false);
        titles.add(c.title);

        let playerMoves = 0;
        for (let p = c.startPly; p < c.endPly; p++) {
          const isWhite = p % 2 === 0;
          if ((line.color === 'w' && isWhite) || (line.color === 'b' && !isWhite)) {
            playerMoves += 1;
          }
        }
        expect(
          playerMoves,
          `Chunk ${c.id} has fewer than 2 player moves (${playerMoves})`,
        ).toBeGreaterThanOrEqual(2);
      }

      // Simulate OpeningTrainerView drill loop over ALL chunks (including fullLine)
      for (const chunk of line.chunks) {
        const isPlayerTurn = (idx: number) =>
          (line.color === 'w' && idx % 2 === 0) || (line.color === 'b' && idx % 2 !== 0);
        const safeEndPly = Math.min(chunk.endPly, line.plies.length);
        let idx = chunk.startPly;
        if (idx < safeEndPly && !isPlayerTurn(idx)) idx += 1;
        expect(idx, `Chunk ${chunk.id} starts past endPly`).toBeLessThan(safeEndPly);

        const chess = new Chess(getPositionAtPly(line.plies, idx).fen);
        let stepsRun = 0;
        while (idx < safeEndPly) {
          const playerPly = line.plies[idx];
          expect(playerPly, `Undefined player ply at ${idx} in ${chunk.id}`).toBeDefined();
          expect(isPlayerTurn(idx), `Expected player turn at ${idx} in ${chunk.id}`).toBe(true);
          expect(chess.move(playerPly.san), `Illegal player move ${playerPly.san} in ${chunk.id}`).not.toBeNull();
          stepsRun += 1;
          idx += 1;
          if (idx < safeEndPly && !isPlayerTurn(idx)) {
            const oppPly = line.plies[idx];
            expect(oppPly, `Undefined opponent ply at ${idx} in ${chunk.id}`).toBeDefined();
            expect(chess.move(oppPly.san), `Illegal opp move ${oppPly.san} in ${chunk.id}`).not.toBeNull();
            idx += 1;
          }
        }
        expect(stepsRun, `Chunk ${chunk.id} ran 0 steps`).toBeGreaterThanOrEqual(2);
        totalChunks += 1;
      }
    }

    expect(totalChunks).toBe(216 * 4);
  });
});

describe('Authentic Lichess.org Puzzles (12,000 stratified database + 188 instant fallback)', () => {
  it('verifies EVERY bundled fallback Lichess puzzle preSetupFen -> setupUci -> fen -> full UCI solution is 100% legal', () => {
    expect(BUNDLED_LICHESS_PUZZLES.length).toBeGreaterThanOrEqual(150);

    for (const p of BUNDLED_LICHESS_PUZZLES) {
      const pre = new Chess(p.preSetupFen);
      const setupMv = pre.move({
        from: p.setupUci.slice(0, 2),
        to: p.setupUci.slice(2, 4),
        promotion: p.setupUci.length === 5 ? (p.setupUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
      });
      expect(setupMv, `Illegal setup move in puzzle ${p.id}`).not.toBeNull();
      expect(pre.fen()).toBe(p.fen);

      expect(p.solution.length).toBeGreaterThanOrEqual(1);
      for (const uci of p.solution) {
        const mv = pre.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        expect(mv, `Illegal solution move ${uci} in puzzle ${p.id}`).not.toBeNull();
      }
    }

    const caroFallback = pickNextLichessPuzzle({
      pack: null,
      fallbackPool: BUNDLED_LICHESS_PUZZLES,
      themeKey: 'Caro-Kann_Defense',
      userRating: 1500,
      excludeIds: new Set(),
    });
    expect(caroFallback?.themes).toContain('Caro-Kann_Defense');
  });

  it('verifies the 12,000-puzzle public/data/puzzles-12k.json database, Elo range, themes, and chess.js legality', () => {
    const raw = readFileSync(resolve(process.cwd(), 'public/data/puzzles-12k.json'), 'utf8');
    const pack = JSON.parse(raw) as CompactPuzzlePack;

    expect(pack.puzzles.length).toBeGreaterThanOrEqual(10000);
    expect(pack.themes.length).toBeGreaterThanOrEqual(30);

    const ratings = pack.puzzles.map((row) => row[1]);
    expect(Math.min(...ratings)).toBeLessThan(900);
    expect(Math.max(...ratings)).toBeGreaterThan(2200);

    expect(countThemeIn12kPack(pack, 'mix')).toBe(pack.puzzles.length);
    expect(countThemeIn12kPack(pack, 'fork')).toBeGreaterThan(200);
    expect(countThemeIn12kPack(pack, 'Sicilian_Defense')).toBeGreaterThan(20);
    expect(countThemeIn12kPack(pack, 'Italian_Game')).toBeGreaterThan(20);

    // Deterministically validate a stratified sample of 400 puzzles across the whole 12k array
    const step = Math.floor(pack.puzzles.length / 400);
    for (let i = 0; i < pack.puzzles.length; i += step) {
      const [id, , preFen, movesStr] = pack.puzzles[i];
      const moves = movesStr.split(' ');
      expect(moves.length).toBeGreaterThanOrEqual(2);
      const chess = new Chess(preFen);
      for (const uci of moves) {
        const mv = chess.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        expect(mv, `Illegal UCI ${uci} in 12k puzzle ${id}`).not.toBeNull();
      }
    }

    // Verify Elo matchmaking & theme filtering against the 12k pack
    const pickedMixed = pickNextLichessPuzzle({
      pack,
      fallbackPool: BUNDLED_LICHESS_PUZZLES,
      themeKey: 'mix',
      userRating: 1650,
      excludeIds: new Set(),
    });
    expect(pickedMixed).not.toBeNull();
    expect(Math.abs((pickedMixed?.rating ?? 0) - 1650)).toBeLessThan(200);

    const pickedPin = pickNextLichessPuzzle({
      pack,
      fallbackPool: BUNDLED_LICHESS_PUZZLES,
      themeKey: 'pin',
      userRating: 1450,
      excludeIds: new Set(),
    });
    expect(pickedPin?.themes).toContain('pin');
  });
});

describe('Endgames, Lichess Game Analyzer, Lotus 0/10 Mastery & Stockfish Parser', () => {
  it('verifies all endgame FENs and first-move hints are 100% legal in chess.js', () => {
    expect(ENDGAME_LESSONS.length).toBeGreaterThanOrEqual(3);
    for (const eg of ENDGAME_LESSONS) {
      const chess = new Chess(eg.fen);
      expect(chess.turn()).toBe(eg.playerColor);
      expect(chess.isGameOver()).toBe(false);
      expect(getExpectedMoveUci(eg.fen, eg.firstMoveHintSan)).not.toBeNull();
    }
  });

  it('grows mastery ONLY across distinct days and decays when overdue', () => {
    const day1 = new Date('2026-12-25T10:00:00Z').getTime();
    const day1Later = new Date('2026-12-25T18:00:00Z').getTime();
    const day2 = new Date('2026-12-26T10:00:00Z').getTime();
    const day12 = new Date('2027-01-05T10:00:00Z').getTime();

    const p1 = computeNextSm2Progress({
      chunkId: 'ck-two-knights-c1',
      lineId: 'ck-two-knights',
      repertoireId: 'caro-kann',
      mistakesInSession: 0,
      nowMs: day1,
    });
    expect(p1.baseMasterySteps).toBe(2);

    const p1Same = computeNextSm2Progress({
      previous: p1,
      chunkId: 'ck-two-knights-c1',
      lineId: 'ck-two-knights',
      repertoireId: 'caro-kann',
      mistakesInSession: 0,
      nowMs: day1Later,
    });
    expect(p1Same.baseMasterySteps).toBe(2);

    const p2 = computeNextSm2Progress({
      previous: p1Same,
      chunkId: 'ck-two-knights-c1',
      lineId: 'ck-two-knights',
      repertoireId: 'caro-kann',
      mistakesInSession: 0,
      nowMs: day2,
    });
    expect(p2.baseMasterySteps).toBe(4);
    expect(p2.consecutiveDays).toBe(2);

    const decayed = computeEffectiveMastery(p2, day12);
    expect(decayed.needsReview).toBe(true);
    expect(decayed.decayedSteps).toBeGreaterThan(0);

    // Verify DailyWorkout groups strictly by complete line (no duplicate line.id!)
    const multiChunkMap = new Map();
    for (const chunk of CARO_KANN_LINES[0].chunks) {
      multiChunkMap.set(
        chunk.id,
        computeNextSm2Progress({
          chunkId: chunk.id,
          lineId: CARO_KANN_LINES[0].id,
          repertoireId: 'caro-kann',
          mistakesInSession: 0,
          nowMs: day1,
        }),
      );
    }
    const groupedQueue = buildDailyWorkoutQueue(CARO_KANN_LINES, multiChunkMap, day12);
    const seenLineIds = new Set(groupedQueue.map((item) => item.line.id));
    expect(seenLineIds.size).toBe(groupedQueue.length);
  });

  it('classifies game moves, accuracy, notation, and Stockfish UCI lines deterministically', () => {
    expect(toSpanishSan('Nf3')).toBe('Cf3');
    expect(sanToSpokenSpanish('Nd6+')).toContain('Caballo a d6, jaque');
    expect(formatEval(-17)).toBe('-0.17');

    expect(moveAccuracyFromLoss(0)).toBeGreaterThan(99);
    expect(
      classifyAnalyzedMove({
        ply: 18,
        winPercentLoss: 30,
        isTopMove: false,
        allowsForcedMate: false,
        missedForcedMate: false,
      }),
    ).toBe('blunder');
    expect(
      classifyAnalyzedMove({
        ply: 18,
        winPercentLoss: 0,
        isTopMove: true,
        allowsForcedMate: false,
        missedForcedMate: false,
        isSacrificeOrTactical: true,
        winAfter: 72,
      }),
    ).toBe('brilliant');
    expect(
      classifyAnalyzedMove({
        ply: 18,
        winPercentLoss: 4,
        isTopMove: false,
        allowsForcedMate: false,
        missedForcedMate: false,
        isSacrificeOrTactical: true,
        winAfter: 55,
      }),
    ).toBe('interesting');
    expect(
      classifyAnalyzedMove({
        ply: 18,
        winPercentLoss: 11,
        isTopMove: false,
        allowsForcedMate: false,
        missedForcedMate: false,
      }),
    ).toBe('inaccuracy');

    // Cross-line alternative move detector across the 180-line catalog
    const ckPos = getPositionAtPly(CARO_KANN_LINES[0].plies, 5); // After 1.e4 c6 2.d4 d5 3.e5 or similar
    const ckAdv = findOpeningLineById('ck-advance-short')!;
    const ckBefore3Black = getPositionAtPly(ckAdv.plies, 5); // after 1.e4 c6 2.d4 d5 3.e5
    const matchedAlt = findMatchingCatalogLine({
      fen: ckBefore3Black.fen,
      playedUci: 'c6c5', // Botvinnik-Carls 3...c5 instead of 3...Bf5!
      currentLineId: ckAdv.id,
      currentRepertoireId: 'caro-kann',
      preferredColor: 'b',
    });
    expect(ckPos.fen).toBeTruthy();
    expect(matchedAlt).not.toBeNull();
    expect(matchedAlt?.repertoireId).toBe('caro-kann');
    expect(matchedAlt?.line.id).not.toBe(ckAdv.id);

    const parsed = parseInfoLine('info depth 16 multipv 1 score cp 42 pv e2e4 c7c6', 1);
    expect(parsed?.scoreCp).toBe(42);
    expect(computeLotusRank(0).current.name).toBe('Inicial');
    expect(computeLotusRank(28).current.name).toBe('Leyenda');
  });

  it('tracks unique decision positions, proportional 6 ranks, dynamic flashcards & opponent last move', () => {
    const emptyProgress = new Map();
    const globalEmpty = computeGlobalPositionStats(ALL_REPERTOIRES, emptyProgress);
    expect(globalEmpty.totalPositions).toBeGreaterThan(500);
    expect(globalEmpty.learnedPositions).toBe(0);

    const italianRep = ALL_REPERTOIRES[0];
    const itStats = computeRepertoirePositionStats(italianRep, emptyProgress);
    expect(itStats.totalPositions).toBeGreaterThan(80);

    expect(computeLotusRankByPositions(0, 100).current.name).toBe('Inicial');
    expect(computeLotusRankByPositions(16, 100).current.name).toBe('Principiante');
    expect(computeLotusRankByPositions(36, 100).current.name).toBe('Novato');
    expect(computeLotusRankByPositions(56, 100).current.name).toBe('Hábil');
    expect(computeLotusRankByPositions(82, 100).current.name).toBe('Maestro');
    expect(computeLotusRankByPositions(96, 100).current.name).toBe('Leyenda');

    // Dynamic flashcard scaling: min 8, 10% between 80..250, tapering softly, cap 50
    expect(computeDynamicFlashcardCount(20).targetCount).toBe(8);
    expect(computeDynamicFlashcardCount(120).targetCount).toBe(12);
    expect(computeDynamicFlashcardCount(250).targetCount).toBe(25);
    expect(computeDynamicFlashcardCount(500).targetCount).toBeGreaterThan(30);
    expect(computeDynamicFlashcardCount(500).targetCount).toBeLessThan(40);
    expect(computeDynamicFlashcardCount(1500).targetCount).toBe(50);

    // Random quiz items include opponent's last move (prevFen + label) and deduplicate positions
    const lineA = italianRep.lines[0];
    const lineB = italianRep.lines[2];
    const quizItems = buildRandomQuizItems(
      [
        { line: lineA, startPly: 0, endPly: 14 },
        { line: lineB, startPly: 0, endPly: 14 },
      ],
      10,
    );
    expect(quizItems.length).toBeGreaterThanOrEqual(4);
    const seenFens = new Set(quizItems.map((q) => q.fen.split(' ').slice(0, 4).join(' ')));
    expect(seenFens.size).toBe(quizItems.length);
    for (const item of quizItems) {
      if (item.plyIndex > 0) {
        expect(item.prevFen).toBeTruthy();
        expect(item.opponentLastMoveLabel).toBeTruthy();
        expect(item.lastMove).toHaveLength(2);
      }
    }

    // Verify avoidRecentIds strictly prioritizes unseen positions
    const lineC = italianRep.lines[4];
    const avoidIds = new Set(quizItems.map((q) => q.id));
    const variedItems = buildRandomQuizItems(
      [
        { line: lineA, startPly: 0, endPly: lineA.plies.length },
        { line: lineB, startPly: 0, endPly: lineB.plies.length },
        { line: lineC, startPly: 0, endPly: lineC.plies.length },
      ],
      6,
      avoidIds,
    );
    expect(variedItems.length).toBe(6);
    expect(variedItems.every((item) => !avoidIds.has(item.id))).toBe(true);

    // Verify deterministic restoration of saved quiz item ref
    const restored = hydrateQuizItemFromRef(lineA, 4);
    expect(restored?.id).toBe(`${lineA.id}:4`);
    expect(restored?.prevFen).toBeTruthy();
    expect(restored?.opponentLastMoveLabel).toBeTruthy();
  });

  it('normalizes Chess.com and Lichess games cleanly and extracts opening metadata + moves', () => {
    const samplePgn = `[Event "Live Chess"]
[Site "Chess.com"]
[ECO "B12"]
[ECOUrl "https://www.chess.com/openings/Caro-Kann-Defense-Advance-Variation-3...Bf5"]

1. e4 {[%clk 0:09:59.9]} 1... c6 {[%clk 0:09:59.5]} 2. d4 {[%clk 0:09:58.1]} 2... d5 3. e5 Bf5 1-0`;

    const parsedOpening = parseChessComOpening(samplePgn);
    expect(parsedOpening.openingEco).toBe('B12');
    expect(parsedOpening.openingName).toBe('Caro Kann Defense Advance Variation');

    const extracted = extractOpeningMovesSanFromPgn(samplePgn, 10);
    expect(extracted.openingMovesSan).toBe('e4 c6 d4 d5 e5 Bf5');
    expect(extracted.totalPlies).toBe(6);

    const ccGame = normalizeChessComGame(
      {
        uuid: 'abc-123',
        url: 'https://www.chess.com/game/live/12345',
        pgn: samplePgn,
        time_class: 'rapid',
        rated: true,
        rules: 'chess',
        end_time: 1735000000,
        white: { username: 'Magnus', rating: 2850, result: 'win' },
        black: { username: 'IsraelChess', rating: 1650, result: 'checkmated' },
      },
      'israelchess',
    );
    expect(ccGame).not.toBeNull();
    expect(ccGame?.id).toBe('chesscom:abc-123');
    expect(ccGame?.source).toBe('chesscom');
    expect(ccGame?.userColor).toBe('b');
    expect(ccGame?.result).toBe('loss');
    expect(ccGame?.openingEco).toBe('B12');

    // Non-standard variant (chess960) should be skipped
    const skipped960 = normalizeChessComGame(
      { uuid: 'x960', rules: 'chess960', pgn: samplePgn },
      'israelchess',
    );
    expect(skipped960).toBeNull();

    // Lichess normalization
    const liGame = normalizeLichessGame(
      {
        id: 'li9999',
        rated: true,
        speed: 'blitz',
        createdAt: 1735000100000,
        winner: 'white',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5',
        pgn: '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 1-0',
        opening: { eco: 'C50', name: 'Italian Game: Giuoco Piano' },
        players: {
          white: { user: { name: 'IsraelChess' }, rating: 1700 },
          black: { user: { name: 'Opponent' }, rating: 1680 },
        },
      },
      'israelchess',
    );
    expect(liGame?.id).toBe('lichess:li9999');
    expect(liGame?.source).toBe('lichess');
    expect(liGame?.userColor).toBe('w');
    expect(liGame?.result).toBe('win');
    expect(liGame?.openingMovesSan).toBe('e4 e5 Nf3 Nc6 Bc4 Bc5');
  });

  it('builds Mi juego diagnostics across Lichess, Chess.com & Combined and protects privacy on requests', () => {
    const ckMatch = matchGameToAppLine('e4 c6 d4 d5 e5 Bf5 Nf3 e6', 'b');
    expect(ckMatch?.line.repertoireId).toBe('caro-kann');
    expect(ckMatch?.line.id).toBe('ck-advance-short');

    const evansMatch = matchGameToAppLine('e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3', 'w');
    expect(evansMatch?.line.repertoireId).toBe('italian');
    expect(evansMatch?.line.id).toBe('it-evans-gambit');

    const sampleGames: ImportedGameRecord[] = [
      {
        id: 'lichess:1',
        source: 'lichess',
        username: 'israel',
        url: 'https://lichess.org/1',
        speed: 'rapid',
        rated: true,
        createdAt: 1735000001000,
        whiteName: 'Opp1',
        blackName: 'israel',
        userColor: 'b',
        result: 'win',
        openingName: 'Caro-Kann Defense: Advance Variation',
        openingEco: 'B12',
        pgn: '1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 0-1',
        openingMovesSan: 'e4 c6 d4 d5 e5 Bf5 Nf3 e6',
        movesCount: 25,
      },
      {
        id: 'chesscom:2',
        source: 'chesscom',
        username: 'israelcc',
        url: 'https://chess.com/2',
        speed: 'blitz',
        rated: true,
        createdAt: 1735000002000,
        whiteName: 'israelcc',
        blackName: 'Opp2',
        userColor: 'w',
        result: 'loss',
        openingName: 'Scandinavian Defense: Mieses-Kotrc Variation',
        openingEco: 'B01',
        pgn: '1. e4 d5 2. exd5 Qxd5 0-1',
        openingMovesSan: 'e4 d5 exd5 Qxd5',
        movesCount: 20,
      },
      {
        id: 'chesscom:3',
        source: 'chesscom',
        username: 'israelcc',
        url: 'https://chess.com/3',
        speed: 'blitz',
        rated: true,
        createdAt: 1735000003000,
        whiteName: 'israelcc',
        blackName: 'Opp3',
        userColor: 'w',
        result: 'loss',
        openingName: 'Scandinavian Defense: Modern Variation',
        openingEco: 'B01',
        pgn: '1. e4 d5 2. exd5 Nf6 0-1',
        openingMovesSan: 'e4 d5 exd5 Nf6',
        movesCount: 22,
      },
    ];

    const combined = buildMyGameReport({
      games: sampleGames,
      analyzedMap: new Map(),
      progressMap: new Map(),
      scope: 'combined',
      colorFilter: 'all',
    });
    expect(combined.totalGames).toBe(3);
    expect(combined.wins).toBe(1);
    expect(combined.losses).toBe(2);
    expect(combined.scorePct).toBe(33);
    expect(combined.winPct).toBe(33);
    expect(combined.drawPct).toBe(0);
    expect(combined.lossPct).toBe(67);
    expect(combined.prioritizedOpenings.length).toBe(2);
    // Scandinavian (0% won, 2 losses, unknown) MUST rank strictly ahead of Italian (100% won)
    expect(combined.prioritizedOpenings[0].label).toBe('Defensa Escandinava');
    expect(combined.prioritizedOpenings[0].priorityScore).toBeGreaterThan(
      combined.prioritizedOpenings[1].priorityScore,
    );
    expect(combined.opponentChallenges.some((o) => o.label === 'Defensa Escandinava')).toBe(true);
    expect(combined.recommendations.some((r) => r.kind === 'fix_hole')).toBe(true);
    expect(combined.recommendations.some((r) => r.matchedRepertoireId !== null)).toBe(true);

    const lichessOnly = buildMyGameReport({
      games: sampleGames,
      analyzedMap: new Map(),
      progressMap: new Map(),
      scope: 'lichess',
      colorFilter: 'all',
    });
    expect(lichessOnly.totalGames).toBe(1);
    expect(lichessOnly.wins).toBe(1);
    expect(lichessOnly.scorePct).toBe(100);
    expect(lichessOnly.winPct).toBe(100);
    expect(lichessOnly.lossPct).toBe(0);

    const chessComOnly = buildMyGameReport({
      games: sampleGames,
      analyzedMap: new Map(),
      progressMap: new Map(),
      scope: 'chesscom',
      colorFilter: 'all',
    });
    expect(chessComOnly.totalGames).toBe(2);
    expect(chessComOnly.losses).toBe(2);
    expect(chessComOnly.scorePct).toBe(0);
    expect(chessComOnly.lossPct).toBe(100);

    // Verify standardized request payload & mailto fallback URL generation
    const req = buildStandardRequestPayload({
      requestKey: 'scand-w',
      requestType: 'apertura',
      openingOrLineName: 'Defensa Escandinava (Blancas)',
      userColor: 'w',
      eco: 'B01',
      gamesPlayed: 2,
      scorePct: 0,
      settings: {
        ...DEFAULT_SETTINGS,
        lichessProfile: { username: 'IsraelLi', primaryElo: 1650, linkedAt: 1 },
        chessComProfile: { username: 'IsraelCC', primaryElo: 1580, linkedAt: 1 },
      },
    });
    expect(req.subject).toBe(OPENING_REQUEST_SUBJECT);
    expect(req.body).toContain('Lichess: IsraelLi | Chess.com: IsraelCC');
    expect(req.body).toContain('Defensa Escandinava');

    const mailto = buildOpeningRequestMailtoUrl(req);
    expect(mailto.startsWith(`mailto:${OPENING_REQUEST_RECIPIENT}?subject=`)).toBe(true);
    expect(decodeURIComponent(mailto)).toContain(OPENING_REQUEST_SUBJECT);
    expect(decodeURIComponent(mailto)).toContain('Lichess: IsraelLi | Chess.com: IsraelCC');
  });

  it('merges local IndexedDB and remote Cloud Firestore progress without losing any device data', () => {
    const merged = mergeCloudAndLocalData({
      localSettings: {
        ...DEFAULT_SETTINGS,
        dailyStreak: 3,
        bestStreak: 5,
        practiceDays: ['2026-12-24', '2026-12-25'],
        lastPracticeDay: '2026-12-25',
        puzzlesSolvedCount: 40,
        puzzleRating: 1620,
        lichessProfile: { username: 'IsraelLi', primaryElo: 1700, linkedAt: 100 },
      },
      remoteProfile: {
        dailyStreak: 4,
        bestStreak: 6,
        practiceDays: ['2026-12-23', '2026-12-26'],
        lastPracticeDay: '2026-12-26',
        puzzlesSolvedCount: 25,
        puzzleRating: 1550,
        chessComProfile: { username: 'IsraelCC', primaryElo: 1600, linkedAt: 200 },
      },
      localChunks: [
        {
          chunkId: 'it-giuoco-pianissimo-c1',
          lineId: 'it-giuoco-pianissimo',
          repertoireId: 'italian',
          repetitions: 2,
          easeFactor: 2.5,
          intervalDays: 2,
          baseMasterySteps: 4,
          mastery: 40,
          mistakesTotal: 0,
          lastPracticedAt: 2000,
          nextReviewAt: 5000,
        },
      ],
      remoteChunks: {
        'it-giuoco-pianissimo-c1': {
          chunkId: 'it-giuoco-pianissimo-c1',
          lineId: 'it-giuoco-pianissimo',
          repertoireId: 'italian',
          repetitions: 1,
          easeFactor: 2.5,
          intervalDays: 1,
          baseMasterySteps: 2,
          mastery: 20,
          mistakesTotal: 0,
          lastPracticedAt: 1000,
          nextReviewAt: 3000,
        },
        'ck-two-knights-c1': {
          chunkId: 'ck-two-knights-c1',
          lineId: 'ck-two-knights',
          repertoireId: 'caro-kann',
          repetitions: 3,
          easeFactor: 2.6,
          intervalDays: 4,
          baseMasterySteps: 6,
          mastery: 60,
          mistakesTotal: 1,
          lastPracticedAt: 3000,
          nextReviewAt: 9000,
        },
      },
      localMistakes: [],
      remoteMistakes: [],
      localQuizSessions: [],
      remoteQuizSessions: [],
      localSolvedIds: new Set(['p1', 'p2']),
      remoteSolvedIds: ['p2', 'p3'],
    });

    expect(merged.mergedSettings.dailyStreak).toBe(4);
    expect(merged.mergedSettings.bestStreak).toBe(6);
    expect(merged.mergedSettings.practiceDays).toEqual([
      '2026-12-23',
      '2026-12-24',
      '2026-12-25',
      '2026-12-26',
    ]);
    expect(merged.mergedSettings.lichessProfile?.username).toBe('IsraelLi');
    expect(merged.mergedSettings.chessComProfile?.username).toBe('IsraelCC');
    expect(merged.mergedSettings.puzzleRating).toBe(1620); // local has more solved puzzles
    expect(merged.mergedChunks).toHaveLength(2);
    expect(
      merged.mergedChunks.find((c) => c.chunkId === 'it-giuoco-pianissimo-c1')?.baseMasterySteps,
    ).toBe(4);
    expect(merged.mergedSolvedIds.sort()).toEqual(['p1', 'p2', 'p3']);
  });

  it('computes default Sparring Elo from Lichess + Chess.com averages and curates max 4 natural Spanish voices', () => {
    const dual = computeRecommendedSparringElo(
      { username: 'a', primaryElo: 1700, rapidElo: 1750, blitzElo: 1650, linkedAt: 1 },
      { username: 'b', primaryElo: 1400, rapidElo: 1450, blitzElo: 1350, linkedAt: 1 },
    );
    // Lichess avg 1700, Chess.com avg 1400 -> overall 1550
    expect(dual.elo).toBe(1550);
    expect(dual.lichessAvg).toBe(1700);
    expect(dual.chessComAvg).toBe(1400);

    const lichessOnly = computeRecommendedSparringElo(
      { username: 'a', primaryElo: 1620, rapidElo: 1620, linkedAt: 1 },
      null,
    );
    expect(lichessOnly.elo).toBe(1600);

    const noAccounts = computeRecommendedSparringElo(null, null);
    expect(noAccounts.elo).toBe(1400);

    // Voice curation: filters novelty/robotic voices, picks max 4 balanced natural voices
    const fakeVoices = [
      { voiceURI: 'eddy', name: 'Eddy (Spanish)', lang: 'es-ES', localService: true, default: false },
      { voiceURI: 'zarvox', name: 'Zarvox', lang: 'es-ES', localService: true, default: false },
      { voiceURI: 'monica-enh', name: 'Mónica (Enhanced)', lang: 'es-ES', localService: true, default: false },
      { voiceURI: 'monica-std', name: 'Mónica', lang: 'es-ES', localService: true, default: false },
      { voiceURI: 'jorge-enh', name: 'Jorge (Enhanced)', lang: 'es-ES', localService: true, default: false },
      { voiceURI: 'paulina', name: 'Paulina (Enhanced)', lang: 'es-MX', localService: true, default: false },
      { voiceURI: 'alvaro', name: 'Microsoft Alvaro Online (Natural)', lang: 'es-ES', localService: false, default: false },
      { voiceURI: 'diego', name: 'Diego', lang: 'es-AR', localService: true, default: false },
      { voiceURI: 'elena', name: 'Elena', lang: 'es-AR', localService: true, default: false },
    ] as unknown as SpeechSynthesisVoice[];

    const curated = selectTopNaturalVoices(fakeVoices, 4);
    expect(curated.length).toBeLessThanOrEqual(4);
    expect(curated.length).toBe(4);
    expect(curated.some((v) => /eddy|zarvox/i.test(v.name))).toBe(false);
    expect(curated.filter((v) => v.genderHint === 'Hombre')).toHaveLength(2);
    expect(curated.filter((v) => v.genderHint === 'Mujer')).toHaveLength(2);
    // Enhanced Mónica beats standard Mónica and deduplicates it
    expect(curated.filter((v) => v.name === 'Mónica')).toHaveLength(1);
    expect(curated.find((v) => v.name === 'Mónica')?.voiceURI).toBe('monica-enh');

    // Even on a device exposing ONLY female voices, still guarantees 2 Female + 2 Male options
    const femaleOnlyVoices = [
      { voiceURI: 'g-es', name: 'Google español', lang: 'es-ES', localService: false, default: true },
      { voiceURI: 'paulina', name: 'Paulina', lang: 'es-MX', localService: true, default: false },
    ] as unknown as SpeechSynthesisVoice[];
    const balancedFallback = selectTopNaturalVoices(femaleOnlyVoices, 4);
    expect(balancedFallback).toHaveLength(4);
    expect(balancedFallback.filter((v) => v.genderHint === 'Hombre')).toHaveLength(2);
    expect(balancedFallback.filter((v) => v.genderHint === 'Mujer')).toHaveLength(2);
  });

  it('verifies 100% deterministic chess.js legality across ALL 10 Chapters / 20 Sections of Fundamentos', () => {
    expect(FUNDAMENTALS_CHAPTERS).toHaveLength(10);
    expect(ALL_FUNDAMENTAL_SECTIONS).toHaveLength(20);
    expect(ALL_FUNDAMENTAL_LESSONS).toHaveLength(80);

    const sqRegex = /^[a-h][1-8]$/;
    let totalTheorySteps = 0;
    let totalDemoSequences = 0;
    let totalDemoPlies = 0;
    let totalExercises = 0;
    let totalMultiMoveExercises = 0;

    for (let cIdx = 0; cIdx < FUNDAMENTALS_CHAPTERS.length; cIdx++) {
      expect(FUNDAMENTALS_CHAPTERS[cIdx].number).toBe(cIdx + 1);
    }

    for (let sIdx = 0; sIdx < ALL_FUNDAMENTAL_SECTIONS.length; sIdx++) {
      const sec = ALL_FUNDAMENTAL_SECTIONS[sIdx];
      expect(sec.number).toBe(sIdx + 1);
      expect(sec.lessons).toHaveLength(4);
      expect(sec.lessons.filter((l) => l.kind === 'theory').length).toBe(2);
      expect(sec.lessons.filter((l) => l.kind === 'practice' || l.kind === 'challenge').length).toBe(2);

      for (const lesson of sec.lessons) {
        if (lesson.kind === 'theory') {
          expect(lesson.theorySteps && lesson.theorySteps.length).toBeGreaterThanOrEqual(2);
          for (const step of lesson.theorySteps ?? []) {
            const c = new Chess(step.fen);
            expect(c.fen()).toBeTruthy();
            expect(step.headline.length).toBeGreaterThan(5);
            expect(step.explanation.length).toBeGreaterThan(20);
            for (const a of step.arrows ?? []) {
              expect(a.from).toMatch(sqRegex);
              expect(a.to).toMatch(sqRegex);
            }
            for (const h of step.highlightSquares ?? []) {
              expect(h.square).toMatch(sqRegex);
            }
            if (step.demoMoves && step.demoMoves.length > 0) {
              const demoChess = new Chess(step.fen);
              for (const dm of step.demoMoves) {
                expect(dm.caption.trim().length).toBeGreaterThan(10);
                const mv = demoChess.move({
                  from: dm.uci.slice(0, 2),
                  to: dm.uci.slice(2, 4),
                  promotion:
                    dm.uci.length === 5 ? (dm.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal demoMove "${dm.uci}" in ${lesson.id}: ${step.headline}`).not.toBeNull();
                for (const a of dm.arrows ?? []) {
                  expect(a.from).toMatch(sqRegex);
                  expect(a.to).toMatch(sqRegex);
                }
                for (const hs of dm.highlightSquares ?? []) {
                  expect(hs.square).toMatch(sqRegex);
                }
                totalDemoPlies += 1;
              }
              totalDemoSequences += 1;
            }
            totalTheorySteps += 1;
          }
        } else {
          expect(lesson.exercises && lesson.exercises.length).toBeGreaterThanOrEqual(1);
          for (const ex of lesson.exercises ?? []) {
            const chess = new Chess(ex.fen);
            expect(chess.turn(), `Turn mismatch in ${ex.id}`).toBe(ex.orientation);
            expect(ex.steps.length).toBeGreaterThanOrEqual(1);

            for (const st of ex.steps) {
              expect(st.acceptedUcis.length).toBeGreaterThanOrEqual(1);
              expect(st.praise.length).toBeGreaterThan(10);
              expect(st.whyNotHint.length).toBeGreaterThan(10);

              // Check EVERY accepted UCI is legal from current FEN
              for (const uci of st.acceptedUcis) {
                const probe = new Chess(chess.fen());
                const mv = probe.move({
                  from: uci.slice(0, 2),
                  to: uci.slice(2, 4),
                  promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal accepted UCI "${uci}" in ${ex.id}`).not.toBeNull();
              }

              // Check EVERY handcrafted commonMistake UCI is legal
              for (const wrongUci of Object.keys(st.commonMistakes ?? {})) {
                const probe = new Chess(chess.fen());
                const mv = probe.move({
                  from: wrongUci.slice(0, 2),
                  to: wrongUci.slice(2, 4),
                  promotion:
                    wrongUci.length === 5 ? (wrongUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal commonMistake UCI "${wrongUci}" in ${ex.id}`).not.toBeNull();
              }

              // Advance chess with acceptedUcis[0] + optional opponentReplyUci
              const primary = st.acceptedUcis[0];
              chess.move({
                from: primary.slice(0, 2),
                to: primary.slice(2, 4),
                promotion: primary.length === 5 ? (primary[4] as 'q' | 'r' | 'b' | 'n') : undefined,
              });
              if (st.opponentReplyUci) {
                const opp = chess.move({
                  from: st.opponentReplyUci.slice(0, 2),
                  to: st.opponentReplyUci.slice(2, 4),
                  promotion:
                    st.opponentReplyUci.length === 5
                      ? (st.opponentReplyUci[4] as 'q' | 'r' | 'b' | 'n')
                      : undefined,
                });
                expect(opp, `Illegal opponentReplyUci "${st.opponentReplyUci}" in ${ex.id}`).not.toBeNull();
              }
            }
            totalExercises += 1;
            if (ex.steps.length >= 2) totalMultiMoveExercises += 1;
          }
        }
      }
    }

    expect(totalTheorySteps).toBeGreaterThanOrEqual(120);
    expect(totalDemoSequences).toBeGreaterThanOrEqual(45);
    expect(totalDemoPlies).toBeGreaterThanOrEqual(150);
    expect(totalExercises).toBeGreaterThanOrEqual(120);
    expect(totalMultiMoveExercises).toBeGreaterThanOrEqual(50);

    // Verify deterministic mistake explainer detects stalemate & hanging pieces!
    const stalemateDiag = explainGuidedPracticeMistake({
      fenBefore: 'k7/8/1K6/8/8/8/8/2Q5 w - - 0 1',
      from: 'c1',
      to: 'c7',
      step: {
        acceptedUcis: ['c1c8'],
        praise: 'Mate',
        whyNotHint: 'Da jaque en la octava fila.',
      },
    });
    expect(stalemateDiag.reason.toLowerCase()).toContain('ahogado');

    const hangingDiag = explainGuidedPracticeMistake({
      fenBefore: '4k3/8/8/3p4/8/8/8/2Q1K3 w - - 0 1',
      from: 'c1',
      to: 'c4',
      step: {
        acceptedUcis: ['c1c7'],
        praise: 'Dominas la séptima fila',
        whyNotHint: 'Evita colocar la dama en una casilla controlada por el peón.',
      },
    });
    expect(hangingDiag.reason.toLowerCase()).toContain('atacada');
  });

  it('verifies 100% deterministic chess.js legality across ALL 6 Chapters / 12 Sections / 48 Lessons of Endgames Course', () => {
    expect(ENDGAME_CHAPTERS).toHaveLength(6);
    expect(ALL_ENDGAME_SECTIONS).toHaveLength(12);
    expect(ALL_ENDGAME_LESSONS).toHaveLength(48);

    const sqRegex = /^[a-h][1-8]$/;
    let totalTheorySlides = 0;
    let totalDemoSequences = 0;
    let totalDemoPlies = 0;
    let totalExercises = 0;
    let totalMultiMove = 0;

    for (let cIdx = 0; cIdx < ENDGAME_CHAPTERS.length; cIdx++) {
      expect(ENDGAME_CHAPTERS[cIdx].number).toBe(cIdx + 1);
    }

    for (let sIdx = 0; sIdx < ALL_ENDGAME_SECTIONS.length; sIdx++) {
      const sec = ALL_ENDGAME_SECTIONS[sIdx];
      expect(sec.number).toBe(sIdx + 1);
      expect(sec.lessons).toHaveLength(4);

      for (const lesson of sec.lessons) {
        if (lesson.kind === 'theory') {
          expect(lesson.theorySteps && lesson.theorySteps.length).toBeGreaterThanOrEqual(3);
          for (const step of lesson.theorySteps ?? []) {
            const c = new Chess(step.fen);
            expect(c.fen()).toBeTruthy();
            for (const a of step.arrows ?? []) {
              expect(a.from).toMatch(sqRegex);
              expect(a.to).toMatch(sqRegex);
            }
            for (const h of step.highlightSquares ?? []) {
              expect(h.square).toMatch(sqRegex);
            }
            if (step.demoMoves && step.demoMoves.length > 0) {
              const demoChess = new Chess(step.fen);
              for (const dm of step.demoMoves) {
                expect(dm.caption.trim().length).toBeGreaterThan(10);
                const mv = demoChess.move({
                  from: dm.uci.slice(0, 2),
                  to: dm.uci.slice(2, 4),
                  promotion:
                    dm.uci.length === 5 ? (dm.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal endgame demoMove "${dm.uci}" in ${lesson.id}`).not.toBeNull();
                totalDemoPlies += 1;
              }
              totalDemoSequences += 1;
            }
            totalTheorySlides += 1;
          }
        } else {
          expect(lesson.exercises && lesson.exercises.length).toBeGreaterThanOrEqual(3);
          for (const ex of lesson.exercises ?? []) {
            const chess = new Chess(ex.fen);
            expect(chess.turn(), `Turn mismatch in ${ex.id}`).toBe(ex.orientation);
            for (const st of ex.steps) {
              for (const uci of st.acceptedUcis) {
                const probe = new Chess(chess.fen());
                const mv = probe.move({
                  from: uci.slice(0, 2),
                  to: uci.slice(2, 4),
                  promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal endgame accepted UCI "${uci}" in ${ex.id}`).not.toBeNull();
              }
              for (const wrongUci of Object.keys(st.commonMistakes ?? {})) {
                const probe = new Chess(chess.fen());
                const mv = probe.move({
                  from: wrongUci.slice(0, 2),
                  to: wrongUci.slice(2, 4),
                  promotion:
                    wrongUci.length === 5 ? (wrongUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal endgame commonMistake UCI "${wrongUci}" in ${ex.id}`).not.toBeNull();
              }
              const primary = st.acceptedUcis[0];
              chess.move({
                from: primary.slice(0, 2),
                to: primary.slice(2, 4),
                promotion:
                  primary.length === 5 ? (primary[4] as 'q' | 'r' | 'b' | 'n') : undefined,
              });
              if (st.opponentReplyUci) {
                const opp = chess.move({
                  from: st.opponentReplyUci.slice(0, 2),
                  to: st.opponentReplyUci.slice(2, 4),
                  promotion:
                    st.opponentReplyUci.length === 5
                      ? (st.opponentReplyUci[4] as 'q' | 'r' | 'b' | 'n')
                      : undefined,
                });
                expect(opp, `Illegal endgame opponentReplyUci in ${ex.id}`).not.toBeNull();
              }
            }
            totalExercises += 1;
            if (ex.steps.length >= 2) totalMultiMove += 1;
          }
        }
      }
    }

    expect(totalTheorySlides).toBeGreaterThanOrEqual(72);
    expect(totalDemoSequences).toBeGreaterThanOrEqual(50);
    expect(totalDemoPlies).toBeGreaterThanOrEqual(200);
    expect(totalExercises).toBeGreaterThanOrEqual(72);
    expect(totalMultiMove).toBeGreaterThanOrEqual(60);
  });

  it('verifies 100% deterministic chess.js legality and ZERO theory/practice FEN overlaps across ALL 5 Chapters / 22 Sections / 44 Lessons of Upgraded Pawn Structures Course', () => {
    expect(PAWN_STRUCTURE_CHAPTERS).toHaveLength(5);
    expect(ALL_PAWN_SECTIONS).toHaveLength(22);
    expect(ALL_PAWN_LESSONS).toHaveLength(44);

    const sqRegex = /^[a-h][1-8]$/;
    const theoryNormFens = new Set<string>();
    const exerciseNormFens = new Set<string>();
    let totalTheorySlides = 0;
    let totalSkeletonSlides = 0;
    let totalDemoSequences = 0;
    let totalDemoPlies = 0;
    let totalExercises = 0;
    let totalMultiMove = 0;

    for (let cIdx = 0; cIdx < PAWN_STRUCTURE_CHAPTERS.length; cIdx++) {
      expect(PAWN_STRUCTURE_CHAPTERS[cIdx].number).toBe(cIdx + 1);
    }

    for (let sIdx = 0; sIdx < ALL_PAWN_SECTIONS.length; sIdx++) {
      const sec = ALL_PAWN_SECTIONS[sIdx];
      expect(sec.number).toBe(sIdx + 1);
      expect(sec.lessons).toHaveLength(2);

      for (const lesson of sec.lessons) {
        if (lesson.kind === 'theory') {
          expect(lesson.theorySteps && lesson.theorySteps.length).toBeGreaterThanOrEqual(2);
          for (const step of lesson.theorySteps ?? []) {
            const c = new Chess(step.fen);
            expect(c.fen()).toBeTruthy();
            if (step.isSkeletonSlide) totalSkeletonSlides += 1;
            theoryNormFens.add(step.fen.split(' ').slice(0, 4).join(' '));
            expect(step.arrows && step.arrows.length).toBeGreaterThanOrEqual(1);
            expect(step.highlightSquares && step.highlightSquares.length).toBeGreaterThanOrEqual(1);
            for (const a of step.arrows ?? []) {
              expect(a.from).toMatch(sqRegex);
              expect(a.to).toMatch(sqRegex);
            }
            for (const h of step.highlightSquares ?? []) {
              expect(h.square).toMatch(sqRegex);
            }
            if (step.demoMoves && step.demoMoves.length > 0) {
              const demoChess = new Chess(step.fen);
              for (const dm of step.demoMoves) {
                expect(dm.caption.trim().length).toBeGreaterThan(10);
                const mv = demoChess.move({
                  from: dm.uci.slice(0, 2),
                  to: dm.uci.slice(2, 4),
                  promotion:
                    dm.uci.length === 5 ? (dm.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal pawn demoMove "${dm.uci}" in ${lesson.id}`).not.toBeNull();
                theoryNormFens.add(demoChess.fen().split(' ').slice(0, 4).join(' '));
                totalDemoPlies += 1;
              }
              totalDemoSequences += 1;
            }
            totalTheorySlides += 1;
          }
        }
      }
    }

    for (const sec of ALL_PAWN_SECTIONS) {
      for (const lesson of sec.lessons) {
        if (lesson.kind === 'theory') continue;
        expect(lesson.exercises && lesson.exercises.length).toBeGreaterThanOrEqual(3);
        for (const ex of lesson.exercises ?? []) {
          const normKey = ex.fen.split(' ').slice(0, 4).join(' ');
          expect(
            theoryNormFens.has(normKey),
            `Exercise ${ex.id} repeats a theory FEN!`,
          ).toBe(false);
          expect(
            exerciseNormFens.has(normKey),
            `Exercise ${ex.id} duplicates another exercise FEN!`,
          ).toBe(false);
          exerciseNormFens.add(normKey);

          const chess = new Chess(ex.fen);
          expect(chess.turn(), `Turn mismatch in ${ex.id}`).toBe(ex.orientation);
          for (const st of ex.steps) {
            for (const uci of st.acceptedUcis) {
              const probe = new Chess(chess.fen());
              const mv = probe.move({
                from: uci.slice(0, 2),
                to: uci.slice(2, 4),
                promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
              });
              expect(mv, `Illegal pawn accepted UCI "${uci}" in ${ex.id}`).not.toBeNull();
            }
            for (const wrongUci of Object.keys(st.commonMistakes ?? {})) {
              const probe = new Chess(chess.fen());
              const mv = probe.move({
                from: wrongUci.slice(0, 2),
                to: wrongUci.slice(2, 4),
                promotion:
                  wrongUci.length === 5 ? (wrongUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
              });
              expect(mv, `Illegal pawn commonMistake UCI "${wrongUci}" in ${ex.id}`).not.toBeNull();
            }
            const primary = st.acceptedUcis[0];
            chess.move({
              from: primary.slice(0, 2),
              to: primary.slice(2, 4),
              promotion:
                primary.length === 5 ? (primary[4] as 'q' | 'r' | 'b' | 'n') : undefined,
            });
            if (st.opponentReplyUci) {
              const opp = chess.move({
                from: st.opponentReplyUci.slice(0, 2),
                to: st.opponentReplyUci.slice(2, 4),
                promotion:
                  st.opponentReplyUci.length === 5
                    ? (st.opponentReplyUci[4] as 'q' | 'r' | 'b' | 'n')
                    : undefined,
              });
              expect(opp, `Illegal pawn opponentReplyUci in ${ex.id}`).not.toBeNull();
            }
          }
          totalExercises += 1;
          if (ex.steps.length >= 2) totalMultiMove += 1;
        }
      }
    }

    expect(totalTheorySlides).toBeGreaterThanOrEqual(52);
    expect(totalSkeletonSlides).toBeGreaterThanOrEqual(22);
    expect(totalDemoSequences).toBeGreaterThanOrEqual(30);
    expect(totalDemoPlies).toBeGreaterThanOrEqual(120);
    expect(totalExercises).toBeGreaterThanOrEqual(66);
    expect(totalMultiMove).toBeGreaterThanOrEqual(50);
  });

  it('verifies 100% chess.js legality across ALL 32 opening enrichments (216 lines), inline traps/sidelines, turn checks, and synchronized arrows', async () => {
    let totalEnrichedLines = 0;
    let totalSidelines = 0;
    let totalSidelineSteps = 0;

    for (const rep of ALL_REPERTOIRES) {
      const map = await loadOpeningEnrichment(rep.id);
      expect(
        Object.keys(map).length,
        `Line count mismatch in enrichment for ${rep.id}`,
      ).toBe(rep.lines.length);

      for (const line of rep.lines) {
        const enrich = map[line.id];
        expect(enrich, `Missing enrichment for line ${line.id}`).toBeDefined();
        expect(enrich.planVisuals?.rememberSummary, `Missing rememberSummary for ${line.id}`).toBeTruthy();
        totalEnrichedLines += 1;

        const moves = line.rawMoves ?? line.plies;
        let lineSidelines = 0;
        const seenSidelineIds = new Set<string>();
        for (const [plyStr, plyData] of Object.entries(enrich.plies ?? {})) {
          const plyIdx = Number(plyStr);
          expect(plyIdx).toBeGreaterThanOrEqual(0);
          expect(plyIdx).toBeLessThan(moves.length);

          const afterChess = new Chess(getPositionAtPly(moves, plyIdx + 1).fen);
          for (const a of plyData.visualArrows ?? []) {
            const pc = afterChess.get(a.from as never);
            if (pc) {
              expect(
                isSingleStepPieceGeometry(pc.type, pc.color, a.from, a.to),
                `Invalid visualArrow ${pc.color}${pc.type} ${a.from}->${a.to} in ${line.id} ply ${plyIdx}`,
              ).toBe(true);
            }
          }

          for (const sl of plyData.sidelines ?? []) {
            expect(seenSidelineIds.has(sl.id), `Duplicate sideline id ${sl.id} in ${line.id}`).toBe(false);
            seenSidelineIds.add(sl.id);
            const baseCount = sl.replacesMainPly ? plyIdx : plyIdx + 1;
            const basePos = getPositionAtPly(moves, baseCount);
            const chess = new Chess(basePos.fen);
            expect(
              chess.turn(),
              `Turn mismatch in ${line.id} ply ${plyIdx} sideline ${sl.id}`,
            ).toBe(sl.deviator);
            const trig = chess.move(sl.triggerSan);
            expect(
              trig,
              `Illegal triggerSan "${sl.triggerSan}" in ${line.id} ply ${plyIdx} sideline ${sl.id}`,
            ).not.toBeNull();
            expect(sl.steps.length).toBeGreaterThanOrEqual(2);
            for (const st of sl.steps) {
              const mv = chess.move(st.san);
              expect(
                mv,
                `Illegal sideline step "${st.san}" in ${line.id} ply ${plyIdx} sideline ${sl.id}`,
              ).not.toBeNull();
              for (const a of st.arrows ?? []) {
                const pc = chess.get(a.from as never);
                if (pc) {
                  expect(
                    isSingleStepPieceGeometry(pc.type, pc.color, a.from, a.to),
                    `Invalid sideline arrow ${pc.color}${pc.type} ${a.from}->${a.to} in ${line.id} ${sl.id}`,
                  ).toBe(true);
                }
              }
              totalSidelineSteps += 1;
            }
            totalSidelines += 1;
            lineSidelines += 1;
          }
        }
        expect(lineSidelines, `Line ${line.id} has 0 sidelines`).toBeGreaterThanOrEqual(1);
      }
    }

    expect(totalEnrichedLines).toBe(216);
    expect(totalSidelines).toBeGreaterThanOrEqual(450);
    expect(totalSidelineSteps).toBeGreaterThanOrEqual(1350);
  }, 45_000);

  it('decomposes geometrically impossible piece arrows (e.g. Rh8->c7) into legal 2-move paths everywhere', () => {
    // Rook on h8 trying to point diagonally to c7 (clear 8th rank) -> Tc8 (h8->c8) and Tc7 (c8->c7)
    const rookClearFen = '7r/4k3/8/8/8/8/8/4K3 b - - 0 1';
    expect(sanitizeBoardArrows(rookClearFen, [{ from: 'h8', to: 'c7', brush: 'green' }])).toEqual([
      { from: 'h8', to: 'c8', brush: 'green' },
      { from: 'c8', to: 'c7', brush: 'green' },
    ]);

    // When the 8th rank is blocked by own King on e8 -> smartly routes via clear path Th7 (h8->h7) and Tc7 (h7->c7)
    const rookBlockedFen = '4k2r/8/8/8/8/8/8/4K3 b - - 0 1';
    expect(sanitizeBoardArrows(rookBlockedFen, [{ from: 'h8', to: 'c7', brush: 'green' }])).toEqual([
      { from: 'h8', to: 'h7', brush: 'green' },
      { from: 'h7', to: 'c7', brush: 'green' },
    ]);

    // Knight 2-hop maneuver b1 -> d5 -> splits cleanly into 2 legal L-jumps
    const knightFen = '4k3/8/8/8/8/8/8/1N2K3 w - - 0 1';
    const knightArrows = sanitizeBoardArrows(knightFen, [{ from: 'b1', to: 'd5', brush: 'blue' }]);
    expect(knightArrows).toHaveLength(2);
    expect(knightArrows[0].from).toBe('b1');
    expect(knightArrows[1].to).toBe('d5');
    expect(knightArrows[0].to).toBe(knightArrows[1].from);
    expect(isSingleStepPieceGeometry('n', 'w', knightArrows[0].from, knightArrows[0].to)).toBe(true);
    expect(isSingleStepPieceGeometry('n', 'w', knightArrows[1].from, knightArrows[1].to)).toBe(true);

    // Opposite-color bishop arrow is impossible -> omitted
    const bishopFen = '4k3/8/8/8/8/8/8/2B1K3 w - - 0 1'; // c1 is dark square, e4 is light square
    expect(sanitizeBoardArrows(bishopFen, [{ from: 'c1', to: 'e4', brush: 'red' }])).toEqual([]);

    // Same-color bishop 2-step -> splits cleanly into 2 diagonals
    const bishopSame = sanitizeBoardArrows(bishopFen, [{ from: 'c1', to: 'e5', brush: 'green' }]);
    expect(bishopSame).toHaveLength(2);
    expect(isSingleStepPieceGeometry('b', 'w', bishopSame[0].from, bishopSame[0].to)).toBe(true);
    expect(isSingleStepPieceGeometry('b', 'w', bishopSame[1].from, bishopSame[1].to)).toBe(true);

    // Verify ALL theory slides across Fundamentos, Finales & Peones have 0 impossible piece arrows after sanitization
    const allChapters = [
      ...FUNDAMENTALS_CHAPTERS,
      ...ENDGAME_CHAPTERS,
      ...PAWN_STRUCTURE_CHAPTERS,
      ...VISUALIZATION_CHAPTERS,
    ];
    for (const ch of allChapters) {
      for (const sec of ch.sections) {
        for (const lesson of sec.lessons) {
          for (const slide of lesson.theorySteps ?? []) {
            if (!slide.arrows || slide.arrows.length === 0) continue;
            const chess = new Chess(slide.fen);
            const clean = sanitizeBoardArrows(slide.fen, slide.arrows);
            for (const a of clean) {
              const p = chess.get(a.from as never);
              if (p) {
                expect(
                  isSingleStepPieceGeometry(p.type, p.color, a.from, a.to),
                  `Invalid arrow ${a.from}->${a.to} for ${p.color}${p.type} in ${lesson.id}`,
                ).toBe(true);
              }
            }
          }
        }
      }
    }
  });

  it('builds valid Opening Trees for ALL 32 openings (216 lines), handles recursive What-If Stockfish PVs, and degrades gracefully without Groq key', async () => {
    let totalAttachedSidelines = 0;
    let totalEndingNodes = 0;

    for (const rep of ALL_REPERTOIRES) {
      const enrich = await loadOpeningEnrichment(rep.id);
      const tree = buildOpeningTree(rep, enrich);
      expect(tree.totalLines, `Tree line count mismatch for ${rep.id}`).toBe(rep.lines.length);
      expect(tree.trunkPathNodeIds.length, `Missing trunk for ${rep.id}`).toBeGreaterThanOrEqual(1);

      const endingCount = Object.values(tree.nodes).filter((n) => Boolean(n.endingLine)).length;
      expect(endingCount, `Missing ending nodes for ${rep.id}`).toBeGreaterThanOrEqual(1);
      totalEndingNodes += endingCount;

      for (const node of Object.values(tree.nodes)) {
        for (const slRef of node.sidelines) {
          const probe = new Chess(node.fen);
          const mv = probe.move(slRef.sideline.triggerSan);
          expect(
            mv,
            `Illegal attached sideline ${slRef.id} (${slRef.sideline.triggerSan}) on node ${node.id} of ${rep.id}`,
          ).not.toBeNull();
          totalAttachedSidelines += 1;
        }
      }
    }

    expect(totalEndingNodes).toBeGreaterThanOrEqual(180);
    expect(totalAttachedSidelines).toBeGreaterThanOrEqual(350);

    // Verify French Defense trunk & main forks (1.e4 e6 2.d4 d5 -> multiple branches)
    const french = findRepertoireById('french')!;
    const frenchTree = buildOpeningTree(french, await loadOpeningEnrichment('french'));
    const d5Node = frenchTree.nodes['e4/e6/d4/d5'];
    expect(d5Node).toBeDefined();
    expect(d5Node.children.length).toBeGreaterThanOrEqual(3);

    // Verify What-If deterministic builder: Scholar's mate blunder after 1.e4 e5 2.Qh5 Nc6 3.Bc4 Nf6?? 4.Qxf7#
    const wiMate = buildWhatIfBranchFromPv({
      fenBefore: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3',
      playedFrom: 'g8',
      playedTo: 'f6',
      baselineEvalCp: 20,
      pvUcis: ['h5f7'],
      evalAfterCp: 9990,
      mateAfter: 1,
      depth: 14,
    });
    expect(wiMate).not.toBeNull();
    expect(wiMate?.verdict).toBe('grave_error');
    expect(wiMate?.steps.length).toBe(2);
    expect(wiMate?.steps[1].explanation.toLowerCase()).toContain('mate');

    // Verify What-If poisoned pawn / legal 5-ply continuation + arrow sanitization
    const wiBranch = buildWhatIfBranchFromPv({
      fenBefore: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      playedFrom: 'f3',
      playedTo: 'e5',
      baselineEvalCp: 30,
      pvUcis: ['c6e5', 'd2d4', 'e5g6', 'b1c3', 'f8b4'],
      evalAfterCp: -320,
      mateAfter: null,
      depth: 14,
    });
    expect(wiBranch).not.toBeNull();
    expect(wiBranch?.verdict).toBe('grave_error');
    expect(wiBranch?.steps.length).toBe(6);
    expect(wiBranch?.steps[0].explanation.toLowerCase()).toContain('peón');
    for (const st of wiBranch!.steps) {
      const ch = new Chess(st.fenAfter);
      for (const a of st.arrows) {
        const pc = ch.get(a.from as never);
        if (pc) {
          expect(isSingleStepPieceGeometry(pc.type, pc.color, a.from, a.to)).toBe(true);
        }
      }
    }

    // Verify What-If deterministic visuals include zoneSquares, highlightSquares & sanitized arrows
    expect(wiBranch?.steps[0].zoneSquares.length).toBeGreaterThan(0);
    expect(wiBranch?.steps[0].highlightSquares.length).toBeGreaterThan(0);
    expect(wiBranch?.steps[0].arrows.length).toBeGreaterThan(0);
    for (const st of wiBranch!.steps) {
      for (const z of st.zoneSquares) {
        expect(z.square).toMatch(/^[a-h][1-8]$/);
      }
    }

    // Verify dynamic taxonomy helper returns progressive milestones for opening tree headers
    const { getTaxonomyMilestonesForSanPath } = await import('../engine/openingTaxonomy');
    const frMilestones = getTaxonomyMilestonesForSanPath(['e4', 'e6', 'd4', 'd5', 'e5']);
    expect(frMilestones.some((m) => m.name.toLowerCase().includes('francesa'))).toBe(true);
    expect(frMilestones.some((m) => m.name.toLowerCase().includes('avance'))).toBe(true);

    // Verify What-If persistent cache normalizes FEN clocks & preserves aiEnhanced narration
    const {
      normalizeFenPositionKey,
      buildWhatIfCacheKey,
      getCachedWhatIfBranch,
      saveCachedWhatIfBranch,
      clearWhatIfBranchCache,
    } = await import('../engine/whatIfEngine');
    clearWhatIfBranchCache();
    expect(
      normalizeFenPositionKey('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3'),
    ).toBe(
      normalizeFenPositionKey('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 9 14'),
    );
    expect(
      buildWhatIfCacheKey('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', 'f3e5'),
    ).toBe(
      buildWhatIfCacheKey('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 6 8', 'F3E5'),
    );
    saveCachedWhatIfBranch({
      ...wiBranch!,
      summary: 'Resumen IA memorizado',
      aiEnhanced: { modelUsed: 'openai/gpt-oss-120b', fromCache: false },
    });
    const hit = getCachedWhatIfBranch(
      'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 5 9',
      'f3e5',
    );
    expect(hit).not.toBeNull();
    expect(hit?.summary).toBe('Resumen IA memorizado');
    expect(hit?.aiEnhanced?.modelUsed).toBe('openai/gpt-oss-120b');
    clearWhatIfBranchCache();

    // Verify sign-inversion guard, Spanglish cleaner, 1:1 arrow<->text filter & closed-world chess.js facts
    const {
      cleanSpanglish,
      hasEvalSignInversion,
      sanitizeGroqStepVisuals,
      describeEvalInSpanish,
    } = await import('../services/groqNarratorService');

    expect(describeEvalInSpanish(60, null)).toContain('BLANCAS');
    expect(describeEvalInSpanish(-60, null)).toContain('NEGRAS');
    expect(cleanSpanglish('Permite a Black responder Axc5 y da ventaja a White')).toBe(
      'Permite a las negras responder Axc5 y da ventaja a las blancas',
    );
    expect(hasEvalSignInversion('Stockfish valora +0.60, ligera ventaja para negras.', 60, null)).toBe(true);
    expect(hasEvalSignInversion('Stockfish valora +0.60, ligera ventaja para las blancas.', 60, null)).toBe(false);
    expect(hasEvalSignInversion('Las blancas quedan mejor (-1.40).', -140, null)).toBe(true);

    // Arrow f8->c5 is kept ONLY when text mentions c5; orphan c5->b4 is dropped when b4 isn't mentioned
    const ckAfterDxc5Fen = 'rn1qkb1r/pp3ppp/4p3/2PpPb2/8/5N2/PP2BPPP/RNBQK2R b KQkq - 0 6';
    const visKept = sanitizeGroqStepVisuals(
      ckAfterDxc5Fen,
      {
        arrows: [
          { from: 'f8', to: 'c5', brush: 'red' },
          { from: 'c5', to: 'b4', brush: 'red' },
        ],
      },
      'Las negras recuperan con Axc5.',
    );
    expect(visKept.arrows.some((a) => a.to === 'c5')).toBe(true);
    expect(visKept.arrows.some((a) => a.to === 'b4')).toBe(false);

    // Closed-world facts: Caro-Kann 6.dxc5 explicitly notes d4 is empty & abandoned the center
    const ckDxc5 = buildWhatIfBranchFromPv({
      fenBefore: 'rn1qkb1r/pp3ppp/4p3/2ppPb2/3P4/5N2/PP2BPPP/RNBQK2R w KQkq - 0 6',
      playedFrom: 'd4',
      playedTo: 'c5',
      baselineEvalCp: 26,
      pvUcis: ['f8c5', 'c2c4'],
      evalAfterCp: -36,
      mateAfter: null,
      depth: 16,
    });
    expect(ckDxc5?.steps[0].facts.join(' ')).toContain('NO hay peón en d4');
    expect(ckDxc5?.steps[0].facts.join(' ')).toContain('abandona el centro');

    // Closed-world facts: French 5...Cec6 notes piece moved twice & blocks b8 knight
    const frCec6 = buildWhatIfBranchFromPv({
      fenBefore: 'rnbqkb1r/pp2nppp/4p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5',
      playedFrom: 'e7',
      playedTo: 'c6',
      baselineEvalCp: 42,
      pvUcis: ['f1d3'],
      evalAfterCp: 60,
      mateAfter: null,
      depth: 16,
    });
    expect(frCec6?.steps[0].facts.join(' ')).toContain('dos veces');
    expect(frCec6?.steps[0].facts.join(' ')).toContain('caballo de b8');

    // Verify Groq service degrades cleanly to null without API key (zero throw)
    const noKeyResult = await enhanceWhatIfWithGroq(wiBranch!, '');
    expect(noKeyResult).toBeNull();
  }, 30_000);

  it('covers Phase 2: 32 PDF opening guides, study status/next-line picking, deterministic AI-off fallback, Gemini ranking & cloud sync', async () => {
    const { OPENING_GUIDES, getOpeningGuide } = await import('./openings/openingGuides');
    const {
      getLineStudyStatus,
      computeBranchStudySummary,
      pickNextUnstudiedLine,
    } = await import('../engine/srsEngine');
    const { resolveWhatIfForMode } = await import('../engine/whatIfEngine');
    const {
      rankGeminiModel,
      enhanceWhatIfWithGemini,
    } = await import('../services/geminiNarratorService');

    // 1. All 32 openings have rich guides
    expect(Object.keys(OPENING_GUIDES)).toHaveLength(32);
    for (const rep of ALL_REPERTOIRES) {
      const g = getOpeningGuide(rep.id);
      expect(g, `Missing opening guide for ${rep.id}`).toBeDefined();
      expect(g!.introduction.length, `Short intro for ${rep.id}`).toBeGreaterThanOrEqual(2);
      expect(g!.goldenRule.length, `Short goldenRule for ${rep.id}`).toBeGreaterThan(30);
      expect(g!.trunkSummary.length, `Short trunkSummary for ${rep.id}`).toBeGreaterThan(30);
      expect(g!.keyIdeas.length, `Too few keyIdeas for ${rep.id}`).toBeGreaterThanOrEqual(3);
      expect(g!.trunkMovesLabel.length).toBeGreaterThanOrEqual(4);
    }

    // 2. Study status classification & next-line recommendation (picks MOST BASIC unfinished!)
    const kidRep = findRepertoireById('kings-indian')!;
    const line1 = kidRep.lines[0]; // difficultyOrder 1
    const line2 = kidRep.lines[1]; // difficultyOrder 2
    const line4 = kidRep.lines[3]; // difficultyOrder 4
    const pMap = new Map();

    expect(getLineStudyStatus(line1, pMap)).toBe('unstarted');
    // Start chunk 1 of line 2 -> in_progress
    pMap.set(line2.chunks[0].id, {
      chunkId: line2.chunks[0].id,
      lineId: line2.id,
      repertoireId: kidRep.id,
      repetitions: 1,
      easeFactor: 2.5,
      intervalDays: 1,
      baseMasterySteps: 2,
      mastery: 20,
      mistakesTotal: 0,
      lastPracticedAt: Date.now(),
      nextReviewAt: Date.now() + 86_400_000,
    });
    expect(getLineStudyStatus(line2, pMap)).toBe('in_progress');

    // Complete full test of line 4 -> completed!
    const line4Full = line4.chunks.find((c) => c.isFullLine)!;
    pMap.set(line4Full.id, {
      chunkId: line4Full.id,
      lineId: line4.id,
      repertoireId: kidRep.id,
      repetitions: 1,
      easeFactor: 2.5,
      intervalDays: 1,
      baseMasterySteps: 2,
      mastery: 20,
      mistakesTotal: 0,
      lastPracticedAt: Date.now(),
      nextReviewAt: Date.now() + 86_400_000,
    });
    expect(getLineStudyStatus(line4, pMap)).toBe('completed');

    // Next recommended line MUST be line 1 (most basic unfinished), even though line 4 was completed!
    expect(pickNextUnstudiedLine(kidRep, pMap, line4.id)?.id).toBe(line1.id);

    const linesById = new Map(kidRep.lines.map((l) => [l.id, l]));
    const sum = computeBranchStudySummary(
      kidRep.lines.map((l) => l.id),
      linesById,
      pMap,
    );
    expect(sum.completedCount).toBe(1);
    expect(sum.inProgressCount).toBe(1);
    expect(sum.unstartedCount).toBe(kidRep.lines.length - 2);
    expect(sum.status).toBe('in_progress');

    // Complete ALL lines -> pickNextUnstudiedLine returns null
    const allDone = new Map();
    for (const l of kidRep.lines) {
      const fc = l.chunks.find((c) => c.isFullLine)!;
      allDone.set(fc.id, {
        chunkId: fc.id,
        lineId: l.id,
        repertoireId: kidRep.id,
        repetitions: 1,
        easeFactor: 2.5,
        intervalDays: 1,
        baseMasterySteps: 2,
        mastery: 20,
        mistakesTotal: 0,
        lastPracticedAt: Date.now(),
        nextReviewAt: Date.now() + 86_400_000,
      });
    }
    expect(pickNextUnstudiedLine(kidRep, allDone, line1.id)).toBeNull();
    expect(
      computeBranchStudySummary(kidRep.lines.map((l) => l.id), linesById, allDone).status,
    ).toBe('completed');

    // 3. Deterministic AI-off fallback strips AI overlay cleanly
    const sampleBranch = buildWhatIfBranchFromPv({
      fenBefore: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      playedFrom: 'f3',
      playedTo: 'e5',
      baselineEvalCp: 30,
      pvUcis: ['c6e5', 'd2d4'],
      evalAfterCp: -320,
      mateAfter: null,
      depth: 14,
    })!;
    const origSummary = sampleBranch.summary;
    const origStep0 = sampleBranch.steps[0].explanation;
    const withFakeAi = {
      ...sampleBranch,
      summary: 'RESUMEN DE IA',
      aiEnhanced: { provider: 'gemini' as const, modelUsed: 'gemini-2.5-flash', fromCache: false },
      steps: sampleBranch.steps.map((s, idx) =>
        idx === 0 ? { ...s, explanation: 'TEXTO DE IA' } : s,
      ),
    };
    const resolvedOff = resolveWhatIfForMode(withFakeAi, false);
    expect(resolvedOff.summary).toBe(origSummary);
    expect(resolvedOff.steps[0].explanation).toBe(origStep0);
    expect(resolvedOff.aiEnhanced).toBeUndefined();

    const resolvedOn = resolveWhatIfForMode(withFakeAi, true);
    expect(resolvedOn.summary).toBe('RESUMEN DE IA');
    expect(resolvedOn.aiEnhanced?.provider).toBe('gemini');

    // 4. Gemini model ranking & graceful no-key fallback
    expect(rankGeminiModel('gemini-3.5-flash')).toBeLessThan(rankGeminiModel('gemini-2.5-flash'));
    expect(rankGeminiModel('gemini-2.5-flash')).toBeLessThan(rankGeminiModel('gemini-2.5-flash-lite'));
    expect(rankGeminiModel('gemini-2.0-flash')).toBeLessThan(rankGeminiModel('gemini-2.5-pro'));
    expect(await enhanceWhatIfWithGemini(sampleBranch, '')).toBeNull();

    // 5. Cloud sync preserves aiProvider, geminiApiKey & geminiModel
    const synced = mergeCloudAndLocalData({
      localSettings: {
        ...DEFAULT_SETTINGS,
        aiProvider: 'gemini',
        geminiApiKey: 'AIzaTestLocal',
        geminiModel: 'gemini-2.5-flash',
      },
      remoteProfile: {
        aiProvider: 'off',
        geminiApiKey: '',
      },
      localChunks: [],
      remoteChunks: null,
      localMistakes: [],
      remoteMistakes: null,
      localQuizSessions: [],
      remoteQuizSessions: null,
      localSolvedIds: new Set(),
      remoteSolvedIds: null,
    });
    expect(synced.mergedSettings.aiProvider).toBe('gemini');
    expect(synced.mergedSettings.geminiApiKey).toBe('AIzaTestLocal');
    expect(synced.mergedSettings.geminiModel).toBe('gemini-2.5-flash');
  });

  it('covers Phase 3: PGN parser (ES/EN), narration inheritance, custom line hydration/tree merging, scratch tree & cloud sync', async () => {
    const {
      parsePgnToMoves,
      inheritCatalogNarrations,
      hydrateCustomUserLine,
      buildRepertoireWithCustomLines,
      buildScratchRepertoire,
      suggestCustomLineName,
    } = await import('../engine/customLines');

    // 1. PGN parser accepts Spanish & English SAN, headers, comments, variations, and rejects illegal moves
    const esPgn = `[Event "Partida club"]
    1. e4 c5 {Siciliana} 2. Cf3 d6 (2...e6 3. d4) 3. d4 cxd4 4. Cxd4 Cf6 5. Cc3 a6 1-0`;
    const parsedEs = parsePgnToMoves(esPgn);
    expect(parsedEs.error).toBeUndefined();
    expect(parsedEs.moves).toHaveLength(10);
    expect(parsedEs.moves.map((m) => m.san)).toEqual([
      'e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'a6',
    ]);

    const parsedEn = parsePgnToMoves('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6');
    expect(parsedEn.error).toBeUndefined();
    expect(parsedEn.moves).toHaveLength(8);

    const badPgn = parsePgnToMoves('1. e4 e5 2. Zz9');
    expect(badPgn.moves.length).toBeGreaterThanOrEqual(2);
    expect(badPgn.error).toBeTruthy();

    // 2. Narration inheritance reuses curated moves and leaves novel moves open
    const kidMoves = [
      { san: 'd4', evalCp: 25 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 25 },
      { san: 'g6', evalCp: 42 },
      { san: 'Nc3', evalCp: 33 },
      { san: 'Bg7', evalCp: 42 },
      { san: 'e4', evalCp: 43 },
      { san: 'd6', evalCp: 44 },
      { san: 'Nf3', evalCp: 38 },
      { san: 'O-O', evalCp: 40 },
      { san: 'Be2', evalCp: 37 },
      { san: 'Na6', evalCp: 55 }, // rare sideline deviating from main stem
    ];
    const inherited = inheritCatalogNarrations(kidMoves);
    for (let i = 0; i < 10; i++) {
      expect(inherited[i]?.narracion.length, `Expected inherited narration at ply ${i}`).toBeGreaterThan(20);
    }
    expect(inherited[11]).toBeUndefined();

    // 3. Hydrate short (8 plies) & long (20 plies) custom lines + merge into parent repertoire & tree
    const shortCustom = {
      id: 'usr-short-test',
      name: 'Mi línea corta',
      shortName: 'Mi línea corta',
      color: 'b' as const,
      repertoireId: 'kings-indian',
      origin: 'derived' as const,
      moves: kidMoves.slice(0, 8),
      createdAt: 1000,
      updatedAt: 2000,
    };
    const hydratedShort = hydrateCustomUserLine(shortCustom);
    expect(hydratedShort.isCustomUserLine).toBe(true);
    expect(hydratedShort.plies).toHaveLength(8);
    expect(hydratedShort.chunks.every((c) => c.startPly < c.endPly && c.endPly <= 8)).toBe(true);

    const longCustom = {
      id: 'usr-long-test',
      name: 'Mi variante con Ca6',
      shortName: 'Mi variante con Ca6',
      color: 'b' as const,
      repertoireId: 'kings-indian',
      origin: 'derived' as const,
      moves: [
        ...kidMoves,
        { san: 'O-O', evalCp: 40 },
        { san: 'e5', evalCp: 44 },
        { san: 'd5', evalCp: 48 },
        { san: 'Nc5', evalCp: 42 },
        { san: 'Qc2', evalCp: 38 },
        { san: 'a5', evalCp: 41 },
        { san: 'Bg5', evalCp: 44 },
        { san: 'h6', evalCp: 40 },
      ],
      createdAt: 1000,
      updatedAt: 3000,
    };
    const hydratedLong = hydrateCustomUserLine(longCustom);
    expect(hydratedLong.plies).toHaveLength(20);
    expect(hydratedLong.chunks.every((c) => c.startPly < c.endPly && c.endPly <= 20)).toBe(true);

    const kidBase = findRepertoireById('kings-indian')!;
    const kidMerged = buildRepertoireWithCustomLines(kidBase, [shortCustom, longCustom]);
    expect(kidMerged.lines.length).toBe(kidBase.lines.length + 2);
    const mergedTree = buildOpeningTree(kidMerged, await loadOpeningEnrichment('kings-indian'));
    expect(mergedTree.totalLines).toBe(kidBase.lines.length + 2);
    expect(
      Object.values(mergedTree.nodes).some((n) => n.lineIds.includes(longCustom.id)),
    ).toBe(true);

    // 4. Scratch repertoire with 0 custom lines produces valid root-only tree
    const emptyScratch = buildScratchRepertoire('w', []);
    const scratchTree = buildOpeningTree(emptyScratch, {});
    expect(scratchTree.nodes.root).toBeDefined();
    expect(scratchTree.nodes.root.children).toHaveLength(0);
    expect(suggestCustomLineName(kidMoves.slice(0, 12), 'Defensa India de Rey')).toContain('Ca6');

    // 5. Cloud sync merges favoriteLineIds & customLines cleanly (latest updatedAt wins)
    const mergedSync = mergeCloudAndLocalData({
      localSettings: {
        ...DEFAULT_SETTINGS,
        favoriteLineIds: ['it-evans-gambit', 'usr-short-test'],
      },
      remoteProfile: {
        favoriteLineIds: ['usr-short-test', 'kid-mar-del-plata'],
      },
      localChunks: [],
      remoteChunks: null,
      localMistakes: [],
      remoteMistakes: null,
      localQuizSessions: [],
      remoteQuizSessions: null,
      localSolvedIds: new Set(),
      remoteSolvedIds: null,
      localCustomLines: [shortCustom, { ...longCustom, name: 'Nombre antiguo', updatedAt: 1000 }],
      remoteCustomLines: [longCustom],
    });
    expect(mergedSync.mergedSettings.favoriteLineIds).toEqual(
      expect.arrayContaining(['it-evans-gambit', 'usr-short-test', 'kid-mar-del-plata']),
    );
    expect(mergedSync.mergedSettings.favoriteLineIds).toHaveLength(3);
    expect(mergedSync.mergedCustomLines).toHaveLength(2);
    expect(
      mergedSync.mergedCustomLines.find((c) => c.id === 'usr-long-test')?.name,
    ).toBe('Mi variante con Ca6');
  });

  it('resolves custom lines & chunks via unified helpers and excludes soft-deleted tombstones', async () => {
    const {
      findAnyOpeningLineById,
      findAnyChunkById,
      buildAllRepertoiresWithCustomLines,
      buildRepertoireWithCustomLines,
    } = await import('../engine/customLines');

    const baseMoves = [
      { san: 'd4', evalCp: 25 },
      { san: 'Nf6', evalCp: 22 },
      { san: 'c4', evalCp: 25 },
      { san: 'g6', evalCp: 42 },
      { san: 'Nc3', evalCp: 33 },
      { san: 'Bg7', evalCp: 42 },
    ];
    const derivedActive = {
      id: 'usr-derived-active',
      name: 'India derivada activa',
      shortName: 'India derivada',
      color: 'b' as const,
      repertoireId: 'kings-indian',
      origin: 'derived' as const,
      moves: baseMoves,
      createdAt: 1000,
      updatedAt: 2000,
    };
    const scratchActive = {
      id: 'usr-scratch-active',
      name: 'Desde cero blancas',
      shortName: 'Desde cero',
      color: 'w' as const,
      repertoireId: 'custom-white',
      origin: 'from_scratch' as const,
      moves: baseMoves.slice(0, 4),
      createdAt: 1000,
      updatedAt: 2000,
    };
    const derivedDeleted = {
      id: 'usr-derived-deleted',
      name: 'Borrada',
      shortName: 'Borrada',
      color: 'b' as const,
      repertoireId: 'kings-indian',
      origin: 'derived' as const,
      moves: baseMoves,
      createdAt: 1000,
      updatedAt: 5000,
      deletedAt: 5000,
    };
    const allCustom = [derivedActive, scratchActive, derivedDeleted];

    expect(findAnyOpeningLineById('usr-derived-active', allCustom)?.isCustomUserLine).toBe(true);
    expect(findAnyOpeningLineById('usr-scratch-active', allCustom)?.isCustomUserLine).toBe(true);
    expect(findAnyOpeningLineById('usr-derived-deleted', allCustom)).toBeUndefined();
    expect(findAnyOpeningLineById('kid-mar-del-plata', allCustom)?.id).toBe('kid-mar-del-plata');

    const resolvedChunk = findAnyChunkById('usr-derived-active-full', allCustom);
    expect(resolvedChunk?.line.id).toBe('usr-derived-active');
    expect(resolvedChunk?.chunk.isFullLine).toBe(true);
    expect(findAnyChunkById('usr-derived-deleted-full', allCustom)).toBeUndefined();

    const allReps = buildAllRepertoiresWithCustomLines(allCustom);
    expect(allReps.some((r) => r.id === 'custom-white')).toBe(true);
    expect(allReps.some((r) => r.id === 'custom-black')).toBe(false);
    const kidMerged = allReps.find((r) => r.id === 'kings-indian')!;
    expect(kidMerged.lines.some((l) => l.id === 'usr-derived-active')).toBe(true);
    expect(kidMerged.lines.some((l) => l.id === 'usr-derived-deleted')).toBe(false);

    const kidBase = findRepertoireById('kings-indian')!;
    const kidAugmented = buildRepertoireWithCustomLines(kidBase, allCustom);
    const mergedTree = buildOpeningTree(
      kidAugmented,
      await loadOpeningEnrichment('kings-indian'),
    );
    expect(mergedTree.totalLines).toBe(kidBase.lines.length + 1);
    const nodeWithCustom = Object.values(mergedTree.nodes).find((n) =>
      n.lineIds.includes('usr-derived-active'),
    );
    expect(nodeWithCustom).toBeDefined();
    expect(
      kidAugmented.lines.find((l) => l.id === 'usr-derived-active')?.isCustomUserLine,
    ).toBe(true);
  });

  it('prevents deleted custom line resurrection during cloud sync merge', async () => {
    const { mergeCloudAndLocalData } = await import('../services/cloudSyncService');

    const remoteOlder = {
      id: 'usr-sync-del',
      name: 'Línea antes de borrar',
      shortName: 'Antes',
      color: 'w' as const,
      repertoireId: 'italian',
      origin: 'derived' as const,
      moves: [
        { san: 'e4', evalCp: 20 },
        { san: 'e5', evalCp: 18 },
      ],
      createdAt: 1000,
      updatedAt: 2000,
    };
    const localTombstone = {
      ...remoteOlder,
      updatedAt: 5000,
      deletedAt: 5000,
    };

    const merged = mergeCloudAndLocalData({
      localSettings: DEFAULT_SETTINGS,
      remoteProfile: null,
      localChunks: [],
      remoteChunks: null,
      localMistakes: [],
      remoteMistakes: null,
      localQuizSessions: [],
      remoteQuizSessions: null,
      localSolvedIds: new Set(),
      remoteSolvedIds: null,
      localCustomLines: [localTombstone],
      remoteCustomLines: [remoteOlder],
    });

    const winner = merged.mergedCustomLines.find((c) => c.id === 'usr-sync-del');
    expect(winner?.deletedAt).toBe(5000);
    expect(winner?.updatedAt).toBe(5000);
  });

  it('builds direct Gemini diagnostics highlighting material loss and missed advantage', async () => {
    const { buildGeminiBranchDiagnostics, buildGeminiWhatIfPrompt } = await import(
      '../services/geminiNarratorService'
    );

    // 1. Material blunder: 1. e4 e5 2. Nf3 Nc6 3. Nxe5?? Nxe5 (White loses knight for pawn = -2)
    const c1 = new Chess();
    c1.move('e4');
    c1.move('e5');
    c1.move('Nf3');
    c1.move('Nc6');
    const fenBeforeBlunder = c1.fen();
    const blunderBranch = buildWhatIfBranchFromPv({
      fenBefore: fenBeforeBlunder,
      playedFrom: 'f3',
      playedTo: 'e5',
      baselineEvalCp: 25,
      pvUcis: ['c6e5'],
      evalAfterCp: -320,
      mateAfter: null,
      depth: 14,
      anchorLabel: 'Prueba',
    })!;
    expect(blunderBranch).toBeTruthy();

    const diagBlunder = buildGeminiBranchDiagnostics(blunderBranch);
    expect(diagBlunder.netMaterialDeltaForDeviator).toBe(-2);
    expect(diagBlunder.materialSummary).toContain('PÉRDIDA DE MATERIAL');
    expect(diagBlunder.evalSwingSummary).toContain('ERROR GRAVE');

    const promptBlunder = buildGeminiWhatIfPrompt(blunderBranch, 'Apertura Española', 'w');
    expect(promptBlunder.userPrompt).toContain('PÉRDIDA DE MATERIAL');
    expect(promptBlunder.userPrompt).toContain('ERROR GRAVE');
    expect(promptBlunder.systemText).toContain('VENTAJA o DESVENTAJA');

    // 2. Missed advantage opportunity: White had +160 and slips to +15 with no material change
    const c2 = new Chess();
    c2.move('e4');
    c2.move('e5');
    const fenBeforeMissed = c2.fen();
    const missedBranch = buildWhatIfBranchFromPv({
      fenBefore: fenBeforeMissed,
      playedFrom: 'g1',
      playedTo: 'f3',
      baselineEvalCp: 160,
      pvUcis: ['b8c6'],
      evalAfterCp: 15,
      mateAfter: null,
      depth: 14,
      anchorLabel: 'Prueba',
    })!;
    expect(missedBranch).toBeTruthy();

    const diagMissed = buildGeminiBranchDiagnostics(missedBranch);
    expect(diagMissed.netMaterialDeltaForDeviator).toBe(0);
    expect(diagMissed.materialSummary).toContain('Sin cambio neto de material');
    expect(diagMissed.evalSwingSummary).toContain('OPORTUNIDAD PERDIDA');
  });

  it('verifies 100% chess.js legality across ALL 4 Chapters / 8 Sections / 24 Lessons of the Visualization & Calculation Course', () => {
    expect(VISUALIZATION_CHAPTERS).toHaveLength(4);
    expect(ALL_VISUALIZATION_SECTIONS).toHaveLength(8);
    expect(ALL_VISUALIZATION_LESSONS).toHaveLength(24);

    const seenLessonIds = new Set<string>();
    const seenExerciseIds = new Set<string>();

    for (let cIdx = 0; cIdx < VISUALIZATION_CHAPTERS.length; cIdx++) {
      expect(VISUALIZATION_CHAPTERS[cIdx].number).toBe(cIdx + 1);
    }

    for (let sIdx = 0; sIdx < ALL_VISUALIZATION_SECTIONS.length; sIdx++) {
      const sec = ALL_VISUALIZATION_SECTIONS[sIdx];
      expect(sec.number).toBe(sIdx + 1);
      expect(sec.lessons).toHaveLength(3);
      expect(sec.lessons.map((l) => l.kind)).toEqual(['theory', 'practice', 'challenge']);

      for (const lesson of sec.lessons) {
        expect(seenLessonIds.has(lesson.id), `Duplicate vis lesson id ${lesson.id}`).toBe(false);
        seenLessonIds.add(lesson.id);

        if (lesson.kind === 'theory') {
          expect(lesson.theorySteps && lesson.theorySteps.length).toBeGreaterThanOrEqual(3);
          for (const slide of lesson.theorySteps ?? []) {
            const c = new Chess(slide.fen);
            expect(c.fen()).toBeTruthy();

            // Check raw arrows from occupied squares satisfy piece geometry
            for (const a of slide.arrows ?? []) {
              const p = c.get(a.from as never);
              if (p) {
                expect(
                  isSingleStepPieceGeometry(p.type, p.color, a.from, a.to),
                  `Invalid vis arrow ${a.from}->${a.to} for ${p.color}${p.type} in ${lesson.id}`,
                ).toBe(true);
              }
            }

            if (slide.demoMoves && slide.demoMoves.length > 0) {
              const demoChess = new Chess(slide.fen);
              for (const dm of slide.demoMoves) {
                expect(dm.caption.trim().length).toBeGreaterThan(10);
                const mv = demoChess.move({
                  from: dm.uci.slice(0, 2),
                  to: dm.uci.slice(2, 4),
                  promotion:
                    dm.uci.length === 5 ? (dm.uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal vis demoMove "${dm.uci}" in ${lesson.id}`).not.toBeNull();
              }
            }
          }
        } else {
          expect(lesson.exercises && lesson.exercises.length).toBeGreaterThanOrEqual(2);
          for (const ex of lesson.exercises ?? []) {
            expect(seenExerciseIds.has(ex.id), `Duplicate vis ex id ${ex.id}`).toBe(false);
            seenExerciseIds.add(ex.id);
            const cur = new Chess(ex.fen);
            expect(cur.fen()).toBeTruthy();

            for (const step of ex.steps) {
              expect(step.acceptedUcis.length).toBeGreaterThanOrEqual(1);
              for (const uci of step.acceptedUcis) {
                const probe = new Chess(cur.fen());
                const mv = probe.move({
                  from: uci.slice(0, 2),
                  to: uci.slice(2, 4),
                  promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal vis acceptedUci "${uci}" in ${ex.id}`).not.toBeNull();
              }
              for (const wrongUci of Object.keys(step.commonMistakes ?? {})) {
                const probe = new Chess(cur.fen());
                const mv = probe.move({
                  from: wrongUci.slice(0, 2),
                  to: wrongUci.slice(2, 4),
                  promotion:
                    wrongUci.length === 5 ? (wrongUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal vis commonMistake "${wrongUci}" in ${ex.id}`).not.toBeNull();
              }

              // Advance using first accepted UCI + optional opponent reply
              const first = step.acceptedUcis[0];
              cur.move({
                from: first.slice(0, 2),
                to: first.slice(2, 4),
                promotion: first.length === 5 ? (first[4] as 'q' | 'r' | 'b' | 'n') : undefined,
              });
              if (step.opponentReplyUci) {
                const rep = cur.move({
                  from: step.opponentReplyUci.slice(0, 2),
                  to: step.opponentReplyUci.slice(2, 4),
                  promotion:
                    step.opponentReplyUci.length === 5
                      ? (step.opponentReplyUci[4] as 'q' | 'r' | 'b' | 'n')
                      : undefined,
                });
                expect(
                  rep,
                  `Illegal vis opponentReplyUci "${step.opponentReplyUci}" in ${ex.id}`,
                ).not.toBeNull();
              }
            }
          }
        }
      }
    }
  });

  it('verifies the Phase 2 Infinite Visualization Gym engine (64 squares, BFS knight distances, 200 generated questions & medals)', () => {
    // 1. All 64 squares color & quadrant anchors
    expect(ALL_SQUARES).toHaveLength(64);
    expect(isDarkSquare('a1')).toBe(true);
    expect(isDarkSquare('h1')).toBe(false);
    expect(isDarkSquare('a8')).toBe(false);
    expect(isDarkSquare('h8')).toBe(true);
    expect(isDarkSquare('f7')).toBe(false);
    expect(isDarkSquare('e4')).toBe(false);
    expect(isDarkSquare('f6')).toBe(true);

    expect(getQuadrant('a1')).toBe('SO');
    expect(getQuadrant('h1')).toBe('SE');
    expect(getQuadrant('a8')).toBe('NO');
    expect(getQuadrant('h8')).toBe('NE');
    expect(getQuadrant('f7')).toBe('NE');
    expect(getQuadrant('e4')).toBe('SE');
    expect(getQuadrant('f6')).toBe('NE');

    // 2. Exact BFS knight distances & legal step-by-step paths
    const knightChecks: Array<[string, string, number]> = [
      ['a1', 'h8', 6],
      ['a8', 'h1', 6],
      ['a1', 'b1', 3],
      ['a1', 'b2', 4],
      ['d4', 'e5', 2],
      ['d4', 'f6', 4],
      ['d4', 'f5', 1],
      ['g1', 'd5', 3],
    ];
    for (const [from, to, expected] of knightChecks) {
      const res = computeKnightDistanceAndPath(from, to);
      expect(res.distance, `Knight distance ${from}->${to}`).toBe(expected);
      expect(res.path[0]).toBe(from);
      expect(res.path[res.path.length - 1]).toBe(to);
      expect(res.path.length).toBe(expected + 1);
      for (let i = 0; i < res.path.length - 1; i++) {
        expect(
          pieceAttacksEmptyBoard('n', res.path[i], res.path[i + 1]),
          `Illegal BFS knight hop ${res.path[i]}->${res.path[i + 1]}`,
        ).toBe(true);
      }
    }

    // 3. Piece attack geometry checks
    expect(pieceAttacksEmptyBoard('b', 'c4', 'f7')).toBe(true);
    expect(pieceAttacksEmptyBoard('b', 'c4', 'd6')).toBe(false);
    expect(pieceAttacksEmptyBoard('n', 'd4', 'e5')).toBe(false);
    expect(pieceAttacksEmptyBoard('n', 'd4', 'f5')).toBe(true);
    expect(pieceAttacksEmptyBoard('r', 'a1', 'a8')).toBe(true);
    expect(pieceAttacksEmptyBoard('q', 'd4', 'g7')).toBe(true);

    // 4. Generate 20 questions for EACH of the 10 infinite drills (200 total!)
    expect(VIS_DRILL_CATALOG).toHaveLength(10);
    for (const meta of VIS_DRILL_CATALOG) {
      for (let i = 0; i < 20; i++) {
        const q = generateVisDrillQuestion(meta.id, {
          orientation: i % 2 === 0 ? 'w' : 'b',
          sequencePlies: i % 3 === 0 ? 4 : i % 3 === 1 ? 6 : 8,
          memoryTier: i % 3 === 0 ? 'light' : i % 3 === 1 ? 'medium' : 'full',
        });
        expect(q.key.length).toBeGreaterThan(0);
        expect(q.spokenPrompt.trim().length).toBeGreaterThan(0);
        expect(q.explanation.trim().length).toBeGreaterThan(0);
        if (q.inputKind === 'board_tap') {
          expect(ALL_SQUARES).toContain(q.targetSquare);
        } else {
          expect(q.choices && (q.choices.length === 2 || q.choices.length === 4)).toBe(true);
          expect(q.choices!.some((c) => c.id === q.correctChoiceId)).toBe(true);
        }
        if (q.previewFen) {
          expect(() => new Chess(q.previewFen!)).not.toThrow();
        }
      }
    }

    // 5. Medals & stats extraction
    expect(computeDrillMedal('square-color', 10)).toBe(0);
    expect(computeDrillMedal('square-color', 15)).toBe(1);
    expect(computeDrillMedal('square-color', 23)).toBe(2);
    expect(computeDrillMedal('square-color', 32)).toBe(3);
    expect(computeDrillMedal('position-memory', 3)).toBe(1);
    expect(computeDrillMedal('position-memory', 5)).toBe(3);

    const mockMap = new Map();
    mockMap.set(getVisDrillChunkId('square-color'), {
      chunkId: 'visdrill:square-color',
      lineId: 'square-color',
      repertoireId: 'vis-drills',
      repetitions: 4,
      easeFactor: 2.5,
      intervalDays: 25,
      baseMasterySteps: 6,
      consecutiveDays: 14,
      mastery: 60,
      mistakesTotal: 2,
      lastPracticedAt: Date.now(),
      nextReviewAt: Date.now() + 86_400_000,
    });
    const st = extractVisDrillStats(mockMap, 'square-color');
    expect(st).toEqual({ bestScore: 25, bestStreak: 14, sessions: 4, medalTier: 2 });
  });

  it('parses Spanish voice transcripts & commands accurately for Phase 3 Car Mode', () => {
    const validIds = new Set(VIS_DRILL_CATALOG.map((d) => d.id));
    for (const id of CAR_MODE_DRILL_IDS) expect(validIds.has(id)).toBe(true);
    for (const id of CAR_MODE_MIX_POOL) expect(validIds.has(id)).toBe(true);

    expect(normalizeSpanishTranscript('¡CLÁRA!')).toBe('clara');
    expect(normalizeSpanishTranscript('Sí, ataca.')).toBe('si ataca');

    expect(parseVoiceControlCommand('Pausa por favor')).toBe('pause');
    expect(parseVoiceControlCommand('Repite otra vez')).toBe('repeat');
    expect(parseVoiceControlCommand('Siguiente pregunta')).toBe('skip');
    expect(parseVoiceControlCommand('clara')).toBeNull();

    const qColor = generateVisDrillQuestion('square-color');
    expect(parseVoiceAnswerForQuestion('¡CLÁRA!', qColor)).toBe('light');
    expect(parseVoiceAnswerForQuestion('oscura', qColor)).toBe('dark');
    expect(parseVoiceAnswerForQuestion('blanca', qColor)).toBe('light');
    expect(parseVoiceAnswerForQuestion('hola mundo', qColor)).toBeNull();

    const qSame = generateVisDrillQuestion('same-color');
    expect(parseVoiceAnswerForQuestion('Sí, mismo color', qSame)).toBe('yes');
    expect(parseVoiceAnswerForQuestion('no, distinto', qSame)).toBe('no');

    const qAttack = generateVisDrillQuestion('piece-attack');
    expect(parseVoiceAnswerForQuestion('No ataca', qAttack)).toBe('no');
    expect(parseVoiceAnswerForQuestion('Sí ataca', qAttack)).toBe('yes');

    const qQuad = generateVisDrillQuestion('quadrants');
    expect(parseVoiceAnswerForQuestion('Noroeste', qQuad)).toBe('NO');
    expect(parseVoiceAnswerForQuestion('arriba derecha', qQuad)).toBe('NE');
    expect(parseVoiceAnswerForQuestion('suroeste', qQuad)).toBe('SO');
    expect(parseVoiceAnswerForQuestion('SE', qQuad)).toBe('SE');

    const qKnight = generateVisDrillQuestion('knight-distance');
    expect(parseVoiceAnswerForQuestion('un salto', qKnight)).toBe('1');
    expect(parseVoiceAnswerForQuestion('dos', qKnight)).toBe('2');
    expect(parseVoiceAnswerForQuestion('3 saltos', qKnight)).toBe('3');
    expect(parseVoiceAnswerForQuestion('cuatro saltos', qKnight)).toBe('4+');
    expect(parseVoiceAnswerForQuestion('seis', qKnight)).toBe('4+');

    const qRel = generateVisDrillQuestion('attack-relations');
    expect(parseVoiceAnswerForQuestion('no hay ataque', qRel)).toBe('no');
    expect(parseVoiceAnswerForQuestion('sí', qRel)).toBe('yes');

    const qSeqNum = {
      ...generateVisDrillQuestion('move-sequence', { sequencePlies: 6 }),
      choices: [
        { id: '0', label: '0 piezas' },
        { id: '1', label: '1 pieza' },
        { id: '2', label: '2 piezas' },
        { id: '3', label: '3 piezas' },
      ],
    };
    expect(parseVoiceAnswerForQuestion('dos piezas', qSeqNum)).toBe('2');

    const qSeqPiece = {
      ...generateVisDrillQuestion('move-sequence', { sequencePlies: 6 }),
      choices: [
        { id: 'Caballo negro', label: 'Caballo negro' },
        { id: 'Peón blanco', label: 'Peón blanco' },
        { id: 'Dama blanca', label: 'Dama blanca' },
        { id: 'Casilla vacía', label: 'Casilla vacía' },
      ],
    };
    expect(parseVoiceAnswerForQuestion('peón blanco', qSeqPiece)).toBe('Peón blanco');
    expect(parseVoiceAnswerForQuestion('vacia', qSeqPiece)).toBe('Casilla vacía');

    // Granular mix topics & noise-tolerant voice resolution
    expect(VIS_MIX_TOPICS.length).toBeGreaterThanOrEqual(13);
    expect(CAR_MODE_TOPICS).toContain('bishop-diagonals');
    expect(CAR_MODE_TOPICS).toContain('knight-jumps');
    expect(CAR_MODE_DEFAULT_MIX_TOPICS).toEqual([
      'square-color',
      'bishop-diagonals',
      'knight-jumps',
    ]);

    expect(generateVisTopicQuestion('bishop-diagonals').promptHighlight).toContain('Alfil');
    expect(generateVisTopicQuestion('knight-jumps').promptHighlight).toContain('Caballo');

    expect(resolveMeaningfulVoiceInput(['mmm eh ruido', 'paso de coche'], qColor).kind).toBe(
      'noise',
    );
    expect(resolveMeaningfulVoiceInput(['mmm', 'clara'], qColor)).toEqual({
      kind: 'answer',
      choiceId: 'light',
      transcript: 'clara',
    });
    expect(resolveMeaningfulVoiceInput(['ruido', 'repite por favor'], qColor)).toEqual({
      kind: 'command',
      command: 'repeat',
      transcript: 'repite por favor',
    });

    expect(
      extractTranscriptAlternatives({
        results: [
          [
            { transcript: '  mmm  ' },
            { transcript: 'clara' },
            { transcript: 'clara' },
            { transcript: '  ' },
          ],
        ],
      }),
    ).toEqual(['mmm', 'clara']);

    // Continuous mode: reads only new finalized results from resultIndex onward
    const r0 = Object.assign([{ transcript: 'ruido viejo' }], { isFinal: true });
    const r1 = Object.assign([{ transcript: 'parcial' }], { isFinal: false });
    const r2 = Object.assign([{ transcript: 'oscura' }], { isFinal: true });
    expect(
      extractTranscriptAlternatives({
        resultIndex: 1,
        results: [r0, r1, r2],
      }),
    ).toEqual(['oscura']);
  });

  it('guarantees ALL alternate acceptedUcis paths in Pawn Structures are legal & explainGuidedPracticeMistake never crashes', () => {
    for (const ch of PAWN_STRUCTURE_CHAPTERS) {
      for (const sec of ch.sections) {
        for (const les of sec.lessons) {
          for (const ex of les.exercises ?? []) {
            const dfs = (stepIdx: number, fen: string) => {
              const st = ex.steps[stepIdx];
              if (!st) return;
              for (const uci of st.acceptedUcis) {
                const c = new Chess(fen);
                const mv = c.move({
                  from: uci.slice(0, 2),
                  to: uci.slice(2, 4),
                  promotion:
                    uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                });
                expect(mv, `Illegal acceptedUci ${uci} in ${les.id}/${ex.id} step ${stepIdx}`).not.toBeNull();
                if (stepIdx + 1 < ex.steps.length && st.opponentReplyUci) {
                  const r = st.opponentReplyUci;
                  const rmv = c.move({
                    from: r.slice(0, 2),
                    to: r.slice(2, 4),
                    promotion: r.length === 5 ? (r[4] as 'q' | 'r' | 'b' | 'n') : undefined,
                  });
                  expect(rmv, `Illegal reply ${r} in ${les.id}/${ex.id} step ${stepIdx}`).not.toBeNull();
                  dfs(stepIdx + 1, c.fen());
                }
              }
            };
            dfs(0, ex.fen);
          }
        }
      }
    }

    // Must not throw even when given an illegal candidate acceptedUci or invalid move
    const res = explainGuidedPracticeMistake({
      fenBefore: 'r2q1rk1/pp1nbp1p/2p1p1p1/3pPP2/3P4/2PB1N2/PP4PP/R1BQ1RK1 w - - 0 12',
      from: 'a2',
      to: 'a3',
      step: {
        acceptedUcis: ['f4f5', 'g2g4'],
        praise: 'ok',
        whyNotHint: 'Avanza g4.',
      },
    });
    expect(res.playedSanEs).toBe('a3');
    expect(res.reason.length).toBeGreaterThan(5);
  });

  it('prevents cloud sync from resurrecting reset progress, cleared API keys, unlinked accounts, removed favorites & deleted quiz sessions', () => {
    const merged = mergeCloudAndLocalData({
      localSettings: {
        ...DEFAULT_SETTINGS,
        dailyStreak: 0,
        bestStreak: 0,
        practiceDays: [],
        lastPracticeDay: null,
        totalDrillsCompleted: 0,
        puzzlesSolvedCount: 0,
        puzzleRating: 1500,
        progressResetAt: 5000,
        aiProvider: 'off',
        geminiApiKey: '',
        groqApiKey: '',
        aiConfigUpdatedAt: 5000,
        lichessProfile: null,
        lichessProfileUpdatedAt: 5000,
        chessComProfile: null,
        chessComProfileUpdatedAt: 5000,
        activeRepertoireIds: ['italian'],
        activeRepertoiresUpdatedAt: 5000,
        favoriteLineIds: [],
        favoriteLinesUpdatedAt: 5000,
      },
      remoteProfile: {
        dailyStreak: 12,
        bestStreak: 20,
        practiceDays: ['2026-12-20', '2026-12-21'],
        lastPracticeDay: '2026-12-21',
        totalDrillsCompleted: 99,
        puzzlesSolvedCount: 40,
        puzzleRating: 1750,
        progressResetAt: 1000,
        aiProvider: 'gemini',
        geminiApiKey: 'AIzaOLD',
        groqApiKey: 'gsk_OLD',
        aiConfigUpdatedAt: 2000,
        lichessProfile: { username: 'OldLi', primaryElo: 1700, linkedAt: 1000 },
        lichessProfileUpdatedAt: 2000,
        chessComProfile: { username: 'OldCC', primaryElo: 1650, linkedAt: 1000 },
        chessComProfileUpdatedAt: 2000,
        activeRepertoireIds: ['italian', 'french'],
        activeRepertoiresUpdatedAt: 2000,
        favoriteLineIds: ['it-giuoco-pianissimo'],
        favoriteLinesUpdatedAt: 2000,
      },
      localChunks: [],
      remoteChunks: {
        oldChunk: {
          chunkId: 'oldChunk',
          lineId: 'it-giuoco-pianissimo',
          repertoireId: 'italian',
          repetitions: 5,
          easeFactor: 2.5,
          intervalDays: 7,
          mastery: 80,
          mistakesTotal: 0,
          lastPracticedAt: 3000,
          nextReviewAt: 9000,
        },
      },
      localMistakes: [],
      remoteMistakes: [
        {
          id: 'oldMistake',
          lineId: 'it-giuoco-pianissimo',
          lineName: 'Italiana',
          chunkId: 'oldChunk',
          plyIndex: 2,
          fen: 'start',
          expectedSan: 'Nf3',
          lastWrongSan: 'Bc4',
          failCount: 1,
          resolved: false,
          updatedAt: 3000,
        },
      ],
      localQuizSessions: [
        {
          scopeKey: 'mastery:global',
          kind: 'mastery',
          openingName: 'General',
          title: 'Mejora tu dominio',
          subtitle: '0',
          involvedChunkIds: [],
          remainingRefs: [],
          errorIds: [],
          doubtIds: [],
          correctCount: 8,
          totalAttempts: 8,
          totalMistakes: 0,
          initialCount: 8,
          updatedAt: 7000,
        },
      ],
      remoteQuizSessions: [
        {
          scopeKey: 'mastery:global',
          kind: 'mastery',
          openingName: 'General',
          title: 'Mejora tu dominio',
          subtitle: '4',
          involvedChunkIds: ['c1'],
          remainingRefs: [{ lineId: 'it-giuoco-pianissimo', plyIndex: 2 }],
          errorIds: [],
          doubtIds: [],
          correctCount: 4,
          totalAttempts: 4,
          totalMistakes: 0,
          initialCount: 8,
          updatedAt: 6000,
        },
      ],
      localSolvedIds: new Set<string>(),
      remoteSolvedIds: ['pz1', 'pz2'],
      remotePuzzlesUpdatedAt: 4000,
    });

    expect(merged.mergedSettings.dailyStreak).toBe(0);
    expect(merged.mergedSettings.bestStreak).toBe(0);
    expect(merged.mergedSettings.totalDrillsCompleted).toBe(0);
    expect(merged.mergedSettings.puzzlesSolvedCount).toBe(0);
    expect(merged.mergedSettings.aiProvider).toBe('off');
    expect(merged.mergedSettings.geminiApiKey).toBe('');
    expect(merged.mergedSettings.groqApiKey).toBe('');
    expect(merged.mergedSettings.lichessProfile).toBeNull();
    expect(merged.mergedSettings.chessComProfile).toBeNull();
    expect(merged.mergedSettings.activeRepertoireIds).toEqual(['italian']);
    expect(merged.mergedSettings.favoriteLineIds).toEqual([]);
    expect(merged.mergedChunks).toEqual([]);
    expect(merged.mergedMistakes).toEqual([]);
    expect(merged.mergedSolvedIds).toEqual([]);
    expect(merged.mergedQuizSessions[0]?.remainingRefs).toEqual([]);
  });

  it('prevents decayed sub-chunks from trapping a freshly mastered full line in decayed/overdue state', () => {
    const rep = findRepertoireById('italian')!;
    const line = rep.lines[0];
    const fullChunk = line.chunks.find((c) => c.isFullLine)!;
    const subChunk = line.chunks.find((c) => !c.isFullLine)!;
    const now = Date.now();
    const map = new Map([
      [
        subChunk.id,
        {
          chunkId: subChunk.id,
          lineId: line.id,
          repertoireId: rep.id,
          repetitions: 1,
          easeFactor: 2.5,
          intervalDays: 1,
          baseMasterySteps: 2,
          consecutiveDays: 1,
          lastMasteryDay: '2026-01-01',
          mastery: 20,
          mistakesTotal: 0,
          lastPracticedAt: now - 20 * 86_400_000,
          nextReviewAt: now - 19 * 86_400_000,
        },
      ],
      [
        fullChunk.id,
        {
          chunkId: fullChunk.id,
          lineId: line.id,
          repertoireId: rep.id,
          repetitions: 4,
          easeFactor: 2.6,
          intervalDays: 7,
          baseMasterySteps: 8,
          consecutiveDays: 4,
          lastMasteryDay: '2027-01-02',
          mastery: 80,
          mistakesTotal: 0,
          lastPracticedAt: now,
          nextReviewAt: now + 7 * 86_400_000,
        },
      ],
    ]);

    const lm = computeLineMastery(line, map, now);
    expect(lm.decayedAny).toBe(false);
    expect(lm.needsReview).toBe(false);
    expect(lm.stepsOutOf10).toBe(8);

    const posStats = computeRepertoirePositionStats(rep, map, now);
    expect(posStats.needsReviewPositions).toBe(0);
    expect(posStats.learnedPositions).toBeGreaterThan(0);
  });

  it('prioritizes unresolved mistakes and cycles small pools without exhausting items in buildRandomQuizItems', () => {
    const line = findRepertoireById('italian')!.lines[0];
    const fullChunk = line.chunks.find((c) => c.isFullLine)!;
    const mistakePly = line.color === 'w' ? 4 : 5;
    const mistakeId = `${line.id}:${mistakePly}`;
    const priorityMap = new Map([
      [
        mistakeId,
        {
          failCount: 3,
          needsReview: false,
          masterySteps: 4,
          lastPracticedAt: Date.now() - 1000,
        },
      ],
    ]);

    const allPossible = buildRandomQuizItems(
      [{ line, startPly: fullChunk.startPly, endPly: fullChunk.endPly, chunkId: fullChunk.id }],
      50,
    );
    expect(allPossible.length).toBeGreaterThan(4);
    expect(allPossible.every((it) => it.sourceChunkId === fullChunk.id)).toBe(true);

    // Passing ALL IDs as recently seen must still return a full batch and put unresolved mistake first
    const recentIds = allPossible.map((it) => it.id);
    const batch = buildRandomQuizItems(
      [{ line, startPly: fullChunk.startPly, endPly: fullChunk.endPly, chunkId: fullChunk.id }],
      5,
      recentIds,
      priorityMap,
    );
    expect(batch.length).toBe(5);
    expect(batch[0].id).toBe(mistakeId);
    expect(batch[0].sourceChunkId).toBe(fullChunk.id);
  });
});
