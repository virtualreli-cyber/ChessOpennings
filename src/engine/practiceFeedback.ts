import { Chess, type PieceSymbol } from 'chess.js';
import { toSpanishSan } from './chessNotation';
import type { FundamentalPracticeMoveStep } from '../types/fundamentals';

const PIECE_VALUES: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 100,
};

const PIECE_NAMES_ES: Record<PieceSymbol, string> = {
  p: 'el peón',
  n: 'el caballo',
  b: 'el alfil',
  r: 'la torre',
  q: 'la dama',
  k: 'el rey',
};

/**
 * Deterministically inspects a user's wrong legal move using chess.js to explain WHY
 * that specific move fails (hanging piece, losing trade, missed checkmate, etc.)
 * combined with the exercise's tailored pedagogical guidance.
 */
export function explainGuidedPracticeMistake(params: {
  fenBefore: string;
  from: string;
  to: string;
  promotion?: 'q' | 'r' | 'b' | 'n';
  step: FundamentalPracticeMoveStep;
}): {
  playedSanEs: string;
  reason: string;
} {
  const { fenBefore, from, to, promotion, step } = params;
  const uci = `${from}${to}${promotion ?? ''}`;

  let chess: Chess;
  try {
    chess = new Chess(fenBefore);
  } catch {
    return {
      playedSanEs: `${from}-${to}`,
      reason: `Esa jugada no es legal. ${step.whyNotHint}`,
    };
  }

  let mv = null;
  try {
    mv = chess.move({ from, to, promotion });
  } catch {
    mv = null;
  }
  if (!mv) {
    return {
      playedSanEs: `${from}-${to}`,
      reason: `Esa jugada no es legal. ${step.whyNotHint}`,
    };
  }

  const playedSanEs = toSpanishSan(mv.san);

  // 1. Handcrafted mistake explanation for known tempting errors
  if (step.commonMistakes?.[uci]) {
    return {
      playedSanEs,
      reason: step.commonMistakes[uci],
    };
  }

  // 2. Did the user accidentally stalemate the opponent?
  if (chess.isStalemate()) {
    return {
      playedSanEs,
      reason: `¡Cuidado! ${playedSanEs} deja al rey rival ahogado (tablas) cuando tenías ventaja ganadora. ${step.whyNotHint}`,
    };
  }

  // Pick the first accepted UCI that is actually legal in `fenBefore`
  const expectedUci = step.acceptedUcis.find((candidate) => {
    if (!candidate || candidate.length < 4) return false;
    try {
      const probe = new Chess(fenBefore);
      return Boolean(
        probe.move({
          from: candidate.slice(0, 2),
          to: candidate.slice(2, 4),
          promotion:
            candidate.length === 5
              ? (candidate[4] as 'q' | 'r' | 'b' | 'n')
              : undefined,
        }),
      );
    } catch {
      return false;
    }
  });

  // 3. Suboptimal promotion check (e.g. promoting to queen/rook when knight/queen needed)
  if (
    expectedUci &&
    expectedUci.length === 5 &&
    uci.slice(0, 4) === expectedUci.slice(0, 4) &&
    uci[4] !== expectedUci[4]
  ) {
    return {
      playedSanEs,
      reason: `¡Casi! La casilla de coronación es correcta, pero elegiste la pieza equivocada al promocionar. ${step.whyNotHint}`,
    };
  }

  // 4. Did the user miss an immediate checkmate that was available?
  if (expectedUci && expectedUci.length >= 4) {
    try {
      const checkMateProbe = new Chess(fenBefore);
      const expMv = checkMateProbe.move({
        from: expectedUci.slice(0, 2),
        to: expectedUci.slice(2, 4),
        promotion:
          expectedUci.length === 5
            ? (expectedUci[4] as 'q' | 'r' | 'b' | 'n')
            : undefined,
      });
      if (expMv && checkMateProbe.isCheckmate()) {
        return {
          playedSanEs,
          reason: `${playedSanEs} no da jaque mate y deja escapar al rey rival. ${step.whyNotHint}`,
        };
      }
    } catch {
      // Ignore unexpected illegal candidate UCI
    }
  }

  // 5. Inspect whether the opponent can immediately capture the piece the user just moved!
  const oppReplies = chess.moves({ verbose: true });
  const capturesOnDest = oppReplies.filter((r) => r.to === mv.to);
  if (capturesOnDest.length > 0) {
    const movedVal = PIECE_VALUES[mv.piece];
    const capturedVal = mv.captured ? PIECE_VALUES[mv.captured] : 0;
    const cheapestAttacker = capturesOnDest.reduce((best, cur) =>
      PIECE_VALUES[cur.piece] < PIECE_VALUES[best.piece] ? cur : best,
    );

    if (capturedVal === 0 && movedVal >= 3) {
      return {
        playedSanEs,
        reason: `Con ${playedSanEs} colocas ${PIECE_NAMES_ES[mv.piece]} en una casilla atacada: el rival respondería ${toSpanishSan(cheapestAttacker.san)} ganando tu pieza. ${step.whyNotHint}`,
      };
    }
    if (movedVal > capturedVal + 1) {
      return {
        playedSanEs,
        reason: `${playedSanEs} pierde material porque la casilla ${mv.to} está defendida y el rival captura con ${toSpanishSan(cheapestAttacker.san)}. ${step.whyNotHint}`,
      };
    }
  }

  // 6. Did the opponent now have an immediate checkmate against the user?
  const oppMate = oppReplies.find((r) => {
    try {
      const probe = new Chess(chess.fen());
      probe.move(r);
      return probe.isCheckmate();
    } catch {
      return false;
    }
  });
  if (oppMate) {
    return {
      playedSanEs,
      reason: `¡Peligro! Después de ${playedSanEs}, el rival daría jaque mate inmediato con ${toSpanishSan(oppMate.san)}. ${step.whyNotHint}`,
    };
  }

  // 7. Tailored pedagogical fallback
  return {
    playedSanEs,
    reason: `${playedSanEs} no aprovecha la clave de la posición. ${step.whyNotHint}`,
  };
}
