import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { CARO_KANN_LINES } from './openings/caroKann';
import { ENDGAME_LESSONS } from './endgames/caroKannEndgames';
import {
  formatEval,
  getExpectedMoveUci,
  getPositionAtPly,
  sanToSpokenSpanish,
  toSpanishSan,
} from '../engine/chessNotation';
import {
  buildDailyWorkoutQueue,
  computeLotusRank,
  computeNextSm2Progress,
} from '../engine/srsEngine';
import { parseInfoLine } from '../engine/stockfishService';

describe('Caro-Kann 7-Line Deep Theory Integrity & Deterministic Rules', () => {
  it('contains exactly 7 named Caro-Kann lines, each reaching deep theory (>= 30 plies)', () => {
    expect(CARO_KANN_LINES).toHaveLength(7);
    const names = new Set(CARO_KANN_LINES.map((l) => l.name));
    expect(names.size).toBe(7);

    for (const line of CARO_KANN_LINES) {
      expect(line.eco).toMatch(/^B1\d$/);
      expect(line.plies.length, `${line.id} should have >= 30 plies`).toBeGreaterThanOrEqual(30);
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
      // Verify helper matches final FEN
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
        expect(p.narracion.trim().length, `Missing narracion in ${line.id}[${i}]`).toBeGreaterThan(20);
        expect(p.sentido.trim().length, `Missing sentido in ${line.id}[${i}]`).toBeGreaterThan(10);
        expect(p.amenaza.trim().length, `Missing amenaza in ${line.id}[${i}]`).toBeGreaterThan(10);
        expect(p.intencion.trim().length, `Missing intencion in ${line.id}[${i}]`).toBeGreaterThan(10);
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

      for (let i = 1; i < incremental.length; i++) {
        expect(incremental[i].startPly).toBe(incremental[i - 1].endPly);
      }

      expect(fullLine).toBeDefined();
      expect(fullLine?.startPly).toBe(0);
      expect(fullLine?.endPly).toBe(line.plies.length);
    }
  });
});

describe('Endgames Integrity', () => {
  it('verifies all endgame FENs and first-move hints are 100% legal in chess.js', () => {
    expect(ENDGAME_LESSONS.length).toBeGreaterThanOrEqual(3);
    for (const eg of ENDGAME_LESSONS) {
      const chess = new Chess(eg.fen);
      expect(chess.turn()).toBe(eg.playerColor);
      expect(chess.isGameOver()).toBe(false);

      const expected = getExpectedMoveUci(eg.fen, eg.firstMoveHintSan);
      expect(expected, `Illegal hint "${eg.firstMoveHintSan}" in ${eg.id}`).not.toBeNull();
    }
  });
});

describe('Notation, Speech, Stockfish Parser & SRS Engine', () => {
  it('converts SAN to Spanish algebraic and natural spoken Spanish accurately', () => {
    expect(toSpanishSan('Nf3')).toBe('Cf3');
    expect(toSpanishSan('Bxf3')).toBe('Axf3');
    expect(toSpanishSan('Qa5+')).toBe('Da5+');
    expect(toSpanishSan('O-O-O')).toBe('O-O-O');

    expect(sanToSpokenSpanish('Nd6+')).toContain('Caballo a d6, jaque');
    expect(sanToSpokenSpanish('Bxf3')).toContain('Alfil captura en f3');
    expect(sanToSpokenSpanish('O-O')).toBe('enroque corto');
    expect(formatEval(-17)).toBe('-0.17');
    expect(formatEval(0, 3)).toBe('+M3');
  });

  it('parses Stockfish UCI info lines normalizing to White perspective', () => {
    const whiteTurn = parseInfoLine('info depth 16 multipv 1 score cp 42 pv e2e4 c7c6', 1);
    expect(whiteTurn).toEqual({
      multipv: 1,
      depth: 16,
      scoreCp: 42,
      mate: null,
      pv: ['e2e4', 'c7c6'],
    });

    const blackTurn = parseInfoLine('info depth 14 multipv 2 score mate 3 pv c8c1 g1g2', -1);
    expect(blackTurn?.mate).toBe(-3);
    expect(blackTurn?.scoreCp).toBeLessThan(-9000);
  });

  it('updates SM-2 spaced repetition intervals and Lotus ranks monotonically', () => {
    const first = computeNextSm2Progress({
      chunkId: 'ck-advance-short-c1',
      lineId: 'ck-advance-short',
      repertoireId: 'caro-kann',
      mistakesInSession: 0,
      nowMs: 1_000_000,
    });
    expect(first.intervalDays).toBe(1);
    expect(first.mastery).toBe(50);

    const second = computeNextSm2Progress({
      previous: first,
      chunkId: 'ck-advance-short-c1',
      lineId: 'ck-advance-short',
      repertoireId: 'caro-kann',
      mistakesInSession: 0,
      nowMs: 2_000_000,
    });
    expect(second.intervalDays).toBe(4);
    expect(second.mastery).toBe(100);

    expect(computeLotusRank(0).current.name).toBe('Iniciado');
    expect(computeLotusRank(28).current.name).toBe('Leyenda');

    const queue = buildDailyWorkoutQueue(CARO_KANN_LINES, new Map());
    expect(queue.length).toBeGreaterThan(0);
    expect(queue[0].reason).toBe('next');
  });
});
