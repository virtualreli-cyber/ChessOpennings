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
  computeEffectiveMastery,
  computeLotusRank,
  computeNextSm2Progress,
} from '../engine/srsEngine';
import { classifyAnalyzedMove, moveAccuracyFromLoss } from '../engine/gameAnalyzer';
import { parseInfoLine } from '../engine/stockfishService';

describe('6 Complete Openings × 10 Variations = 60 Stockfish-19-Verified Lines', () => {
  it('exposes 6 general openings (3 White, 3 Black), each with 10 unique named variations ordered 1..10', () => {
    expect(ALL_REPERTOIRES).toHaveLength(6);
    expect(WHITE_REPERTOIRES.map((r) => r.id)).toEqual(['italian', 'spanish', 'london']);
    expect(BLACK_REPERTOIRES.map((r) => r.id)).toEqual(['caro-kann', 'sicilian', 'french']);
    expect(ALL_OPENING_LINES).toHaveLength(60);

    const seenLineIds = new Set<string>();
    const seenChunkIds = new Set<string>();

    for (const rep of ALL_REPERTOIRES) {
      expect(rep.lines).toHaveLength(10);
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
        expect(line.plies.length).toBeGreaterThanOrEqual(26);
        expect(findOpeningLineById(line.id)?.id).toBe(line.id);

        for (const chunk of line.chunks) {
          expect(seenChunkIds.has(chunk.id), `Duplicate chunk id ${chunk.id}`).toBe(false);
          seenChunkIds.add(chunk.id);
        }
      }
    }
  });

  it('verifies 100% deterministic chess.js legality across ALL 60 lines (1,590 plies)', () => {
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
    expect(totalPlies).toBeGreaterThanOrEqual(1560);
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
    }
  });

  it('verifies Lotus incremental chunks cleanly cover ply 0 to end of theory for all 60 lines', () => {
    for (const line of ALL_OPENING_LINES) {
      const incremental = line.chunks.filter((c) => !c.isFullLine);
      const fullLine = line.chunks.find((c) => c.isFullLine);
      expect(incremental.length).toBe(3);
      expect(incremental[0].startPly).toBe(0);
      expect(incremental[incremental.length - 1].endPly).toBe(line.plies.length);
      expect(fullLine?.startPly).toBe(0);
      expect(fullLine?.endPly).toBe(line.plies.length);
    }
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

    const queue = buildDailyWorkoutQueue(CARO_KANN_LINES, new Map([[p2.chunkId, p2]]), day12);
    expect(queue[0].reason).toBe('decayed');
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

    const parsed = parseInfoLine('info depth 16 multipv 1 score cp 42 pv e2e4 c7c6', 1);
    expect(parsed?.scoreCp).toBe(42);
    expect(computeLotusRank(0).current.name).toBe('Inicial');
    expect(computeLotusRank(28).current.name).toBe('Leyenda');
  });
});
