import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { CARO_KANN_LINES } from './openings/caroKann';
import { ENDGAME_LESSONS } from './endgames/caroKannEndgames';
import { BUNDLED_LICHESS_PUZZLES, pickNextLichessPuzzle } from './lichessPuzzles';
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

describe('Caro-Kann 7-Line Deep Theory Integrity & Difficulty Order', () => {
  it('contains exactly 7 named Caro-Kann lines ordered from easiest (1) to hardest (7)', () => {
    expect(CARO_KANN_LINES).toHaveLength(7);
    expect(CARO_KANN_LINES.map((l) => l.id)).toEqual([
      'ck-two-knights',
      'ck-advance-short',
      'ck-panov-botvinnik',
      'ck-classical-capablanca',
      'ck-tartakower',
      'ck-fantasy',
      'ck-advance-tal',
    ]);

    for (let i = 0; i < CARO_KANN_LINES.length; i++) {
      const line = CARO_KANN_LINES[i];
      expect(line.difficultyOrder).toBe(i + 1);
      expect(line.eco).toMatch(/^B1\d$/);
      expect(line.plies.length).toBeGreaterThanOrEqual(30);
    }
  });

  it('verifies 100% deterministic chess.js legality for all 212 plies across all 7 lines', () => {
    let totalPlies = 0;
    for (const line of CARO_KANN_LINES) {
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
    expect(totalPlies).toBe(212);
  });

  it('guarantees full narrated explanations (narracion, sentido, amenaza, intencion) on EVERY White & Black move', () => {
    for (const line of CARO_KANN_LINES) {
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

  it('verifies Lotus incremental chunks cleanly cover ply 0 to end of theory', () => {
    for (const line of CARO_KANN_LINES) {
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

describe('Authentic Lichess.org Puzzles (188 verified puzzles)', () => {
  it('verifies EVERY bundled Lichess puzzle preSetupFen -> setupUci -> fen -> full UCI solution is 100% legal', () => {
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

    const caroPuzzle = pickNextLichessPuzzle({
      pool: BUNDLED_LICHESS_PUZZLES,
      themeKey: 'Caro-Kann_Defense',
      userRating: 1500,
      excludeIds: new Set(),
    });
    expect(caroPuzzle?.themes).toContain('Caro-Kann_Defense');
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
