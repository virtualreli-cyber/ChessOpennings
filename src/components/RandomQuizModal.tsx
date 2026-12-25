import { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookOpen,
  Check,
  HelpCircle,
  Search,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { ExplanationsModal } from './ExplanationsModal';
import {
  formatEval,
  getExpectedMoveUci,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import { stockfish } from '../engine/stockfishService';
import { soundEngine } from '../engine/soundEngine';
import type { AppSettings, CoachArrow, OpeningLine } from '../types/chess';

export interface QuizPositionItem {
  id: string;
  line: OpeningLine;
  plyIndex: number; // Player's ply to find
  fen: string;
  lastMove?: [string, string];
  expectedSan: string;
  expectedEvalCp: number;
}

interface RandomQuizModalProps {
  title: string;
  subtitle: string;
  items: QuizPositionItem[];
  isRankTest?: boolean;
  settings: AppSettings;
  newPositionsCount?: number;
  masteryStepsAfter?: number; // 0..10 to display in celebration summary
  onFinish: (stats: {
    totalAttempts: number;
    correctFirstTry: number;
    accuracyPct: number;
    mistakesCount: number;
  }) => void;
  onCancel: () => void;
}

/**
 * Helper to generate randomized Lotus flashcard quiz positions from one or more lines/ranges.
 */
export function buildRandomQuizItems(
  sources: Array<{ line: OpeningLine; startPly: number; endPly: number }>,
  maxCount: number,
): QuizPositionItem[] {
  const pool: QuizPositionItem[] = [];
  for (const src of sources) {
    for (let ply = src.startPly; ply < src.endPly; ply++) {
      const isWhite = ply % 2 === 0;
      const isPlayer =
        (src.line.color === 'w' && isWhite) || (src.line.color === 'b' && !isWhite);
      if (!isPlayer) continue;
      // Skip trivial move 1 (...c6) when we have deeper positions available
      if (ply <= 1 && src.endPly > 4) continue;
      const pos = getPositionAtPly(src.line.plies, ply);
      pool.push({
        id: `${src.line.id}:${ply}`,
        line: src.line,
        plyIndex: ply,
        fen: pos.fen,
        lastMove: pos.lastMove,
        expectedSan: src.line.plies[ply].san,
        expectedEvalCp: src.line.plies[ply].evalCp,
      });
    }
  }

  // Fisher-Yates shuffle
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, Math.max(1, Math.min(maxCount, shuffled.length)));
}

/**
 * Exact Lotus Chess Randomized Flashcard Test (seen in 22.34.49 at 00:46-01:43 and 17.56.47):
 * - 4 Colored Pills below board: POR HACER (blue) | ERROR (red) | DUDA (amber) | CORRECTO (green)
 * - Failed / hinted cards automatically re-enter the queue until solved cleanly!
 * - Wrong move displays side-by-side Stockfish comparison + RED/GREEN arrows + "Siguiente" button.
 * - Ends with the Lotus Summary screen: NUEVAS | ENTRENADAS | PRECISIÓN %.
 */
export function RandomQuizModal({
  title,
  subtitle,
  items,
  isRankTest = false,
  settings,
  newPositionsCount = 0,
  masteryStepsAfter,
  onFinish,
  onCancel,
}: RandomQuizModalProps) {
  const [showIntro, setShowIntro] = useState(isRankTest);
  const [queue, setQueue] = useState<QuizPositionItem[]>(items);
  const [errorIds, setErrorIds] = useState<Set<string>>(new Set());
  const [doubtIds, setDoubtIds] = useState<Set<string>>(new Set());
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [usedHintOnCurrent, setUsedHintOnCurrent] = useState(false);

  const [cardState, setCardState] = useState<'ask' | 'wrong' | 'right_flash' | 'done'>('ask');
  const [wrongArrow, setWrongArrow] = useState<CoachArrow | null>(null);
  const [wrongEvalCp, setWrongEvalCp] = useState<number | null>(null);
  const [wrongSan, setWrongSan] = useState<string>('');
  const [showHintArrow, setShowHintArrow] = useState(false);
  const [explanationsOpen, setExplanationsOpen] = useState(false);

  const current = queue[0] ?? null;

  const expected = useMemo(
    () => (current ? getExpectedMoveUci(current.fen, current.expectedSan) : null),
    [current],
  );

  const accuracyPct = useMemo(() => {
    if (totalAttempts === 0) return 100;
    return Math.round(((totalAttempts - totalMistakes) / totalAttempts) * 100);
  }, [totalAttempts, totalMistakes]);

  const advanceAfterRight = () => {
    const remaining = queue.slice(1);
    setUsedHintOnCurrent(false);
    setShowHintArrow(false);
    setWrongArrow(null);
    setWrongEvalCp(null);
    setWrongSan('');

    if (remaining.length === 0) {
      soundEngine.playSuccess();
      setQueue([]);
      setCardState('done');
    } else {
      setQueue(remaining);
      setCardState('ask');
    }
  };

  const advanceAfterWrong = () => {
    if (!current) return;
    // Re-queue failed card at the end so the user MUST nail it before finishing!
    const rest = queue.slice(1);
    setQueue([...rest, current]);
    setUsedHintOnCurrent(false);
    setShowHintArrow(false);
    setWrongArrow(null);
    setWrongEvalCp(null);
    setWrongSan('');
    setCardState('ask');
  };

  const handleMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    if (!current || !expected || cardState !== 'ask') return;
    const playedUci = `${from}${to}${promotion ?? ''}`;
    setTotalAttempts((t) => t + 1);

    if (playedUci !== expected.uci) {
      soundEngine.playError();
      setTotalMistakes((m) => m + 1);
      setErrorIds((prev) => new Set(prev).add(current.id));

      const tmp = new Chess(current.fen);
      let san = `${from}-${to}`;
      let afterFen = current.fen;
      try {
        const mv = tmp.move({ from, to, promotion });
        if (mv) {
          san = mv.san;
          afterFen = tmp.fen();
        }
      } catch {
        // ignore
      }

      setWrongSan(san);
      setWrongArrow({ from, to, brush: 'red' });
      setWrongEvalCp(null);
      setCardState('wrong');

      // Live Stockfish 19 eval of the user's wrong move (exact Lotus comparison!)
      try {
        const res = await stockfish.analyzePosition(afterFen, { depth: 11, multiPv: 1 });
        setWrongEvalCp(res.scoreCp);
      } catch {
        // Ignore if cancelled
      }
      return;
    }

    // Correct move!
    const chess = new Chess(current.fen);
    const mv = chess.move({ from, to, promotion });
    soundEngine.playMoveEvent({
      san: mv.san,
      captured: Boolean(mv.captured),
      isCheck: chess.inCheck(),
    });

    // Clear from ERROR if it was being retried
    setErrorIds((prev) => {
      const next = new Set(prev);
      next.delete(current.id);
      return next;
    });

    if (usedHintOnCurrent) {
      setDoubtIds((prev) => new Set(prev).add(current.id));
    } else {
      setCorrectCount((c) => c + 1);
    }

    setCardState('right_flash');
    window.setTimeout(() => {
      advanceAfterRight();
    }, 520);
  };

  // Intro screen for Rank Test (exact frame 1 of video 17.56.47!)
  if (showIntro) {
    return (
      <div className="fixed inset-0 z-50 bg-[var(--page)] flex flex-col items-center justify-center p-5">
        <div className="lotus-card max-w-[440px] w-full rounded-3xl p-6 text-center space-y-5">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#2FA934] to-[#46CE4B] text-white flex items-center justify-center shadow-lg ring-4 ring-[#42C946]/25">
            <Shield className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">
              Este es el test de repaso: <strong>{items.length} posiciones aleatorias</strong> de tu repertorio para afianzar tu conocimiento. Si fallas alguna, volverá a salir hasta acertarla limpia.
            </p>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setShowIntro(false)}
              className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              Entendido · Empezar test
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2.5 rounded-2xl bg-[var(--inset)] text-xs font-bold text-[var(--ink-70)]"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Celebration Summary Screen (exact Lotus "Lo siguiente" + 3 cards: NUEVAS | ENTRENADAS | PRECISIÓN %)
  if (cardState === 'done') {
    const stepsDisplay = masteryStepsAfter ?? 2;
    return (
      <div className="fixed inset-0 z-50 bg-[var(--page)] flex flex-col items-center justify-center p-5">
        <div className="lotus-card max-w-[460px] w-full rounded-3xl p-6 text-center space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#42C946]/15 text-[#2F8D1B] text-xs font-black">
            <Sparkles className="w-4 h-4" />
            ¡Buen trabajo!
          </div>

          <h2 className="text-xl font-black">{isRankTest ? '¡Test superado!' : 'Línea afianzada'}</h2>

          {/* Big Lotus Mastery Ring */}
          <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--inset)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#42C946"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${Math.round((stepsDisplay / 10) * 327)} 327`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-[#2F8D1B] num-t">{stepsDisplay}/10</span>
              <span className="text-[10px] font-bold uppercase text-[var(--ink-50)]">Dominio</span>
            </div>
          </div>

          <p className="text-xs text-[var(--ink-70)] leading-relaxed">
            El dominio crece al repasar en <strong>días distintos</strong>. Vuelve mañana para subir otro escalón hasta 10/10.
          </p>

          {/* 3 Exact Lotus Stat Cards */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-[#42C946]/12 border border-[#42C946]/30 p-3">
              <div className="text-[10px] font-black uppercase text-[#2F8D1B]">Nuevas</div>
              <div className="text-lg font-black text-[#2F8D1B] num-t mt-0.5">
                {newPositionsCount || items.length}
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--orange-soft)] border border-[#FF6600]/25 p-3">
              <div className="text-[10px] font-black uppercase text-[#FF6600]">Entrenadas</div>
              <div className="text-lg font-black text-[#FF6600] num-t mt-0.5">{totalAttempts}</div>
            </div>
            <div className="rounded-2xl bg-[#2563EB]/12 border border-[#2563EB]/25 p-3">
              <div className="text-[10px] font-black uppercase text-[#2563EB]">Precisión</div>
              <div className="text-lg font-black text-[#2563EB] num-t mt-0.5">{accuracyPct}%</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onFinish({
                totalAttempts,
                correctFirstTry: correctCount,
                accuracyPct,
                mistakesCount: totalMistakes,
              })
            }
            className="w-full py-3.5 rounded-2xl bg-[#42C946] text-white text-sm font-black shadow-md transition active:scale-98"
          >
            Terminar
          </button>
        </div>
      </div>
    );
  }

  const arrows: CoachArrow[] = [];
  if (cardState === 'wrong') {
    if (wrongArrow) arrows.push(wrongArrow);
    if (expected) arrows.push({ from: expected.from, to: expected.to, brush: 'green' });
  } else if (showHintArrow && expected) {
    arrows.push({ from: expected.from, to: expected.to, brush: 'green' });
  }

  const remainingToDo = Math.max(0, queue.length - errorIds.size);

  return (
    <div className="fixed inset-0 z-50 bg-[var(--page)] flex flex-col">
      {/* Top Bar */}
      <div className="max-w-[560px] w-full mx-auto px-3 pt-2 pb-2 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 -ml-1.5 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)]"
            aria-label="Salir del test"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm font-black truncate">{current?.line.shortName ?? title}</h2>
            <p className="text-[11px] text-[var(--ink-50)] truncate">{subtitle}</p>
          </div>

          {current && (
            <button
              type="button"
              onClick={() => setExplanationsOpen(true)}
              className="w-9 h-9 rounded-full lotus-btn-orange flex items-center justify-center shrink-0"
              title="Abrir Explicaciones"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Eval comparison strip when wrong (exact Lotus 17.56.49!) */}
        {cardState === 'wrong' && current ? (
          <div className="flex items-center justify-between text-xs px-1 pt-0.5">
            <span>
              Jugada del motor:{' '}
              <strong className="num-t text-[#2F8D1B]">{formatEval(current.expectedEvalCp)}</strong>
            </span>
            <span>
              Tu jugada:{' '}
              <strong className="num-t text-[#E53935]">
                {wrongEvalCp !== null ? formatEval(wrongEvalCp) : '...'}
              </strong>
            </span>
          </div>
        ) : (
          <div
            className={`py-2 px-3 rounded-xl text-center text-xs font-bold transition-colors ${
              cardState === 'right_flash'
                ? 'bg-[#42C946] text-white'
                : 'bg-[var(--banner)] text-[var(--ink)]'
            }`}
          >
            {cardState === 'right_flash'
              ? '¡Exacto! Jugada correcta'
              : 'Juega la jugada que aprendiste'}
          </div>
        )}
      </div>

      {/* Board + 4 Lotus Pills */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <div className="max-w-[500px] mx-auto space-y-3">
          {current && (
            <ChessBoard
              fen={current.fen}
              orientation={current.line.color}
              interactive={cardState === 'ask'}
              lastMove={current.lastMove}
              arrows={arrows}
              onMove={handleMove}
            />
          )}

          {cardState === 'wrong' && expected && (
            <div className="px-4 py-2.5 rounded-2xl bg-[var(--banner)] text-center text-xs sm:text-sm font-bold">
              <span className="text-[#E53935]">{toSpanishSan(wrongSan)}</span> es un error.{' '}
              <span className="text-[#2F8D1B]">{toSpanishSan(expected.san)}</span> es mucho mejor.
            </div>
          )}

          {/* 4 Exact Colored Lotus Test Pills */}
          <div className="grid grid-cols-4 gap-2 pt-1">
            <div className="rounded-xl bg-[#2563EB] text-white py-2 px-1 text-center shadow-xs">
              <div className="text-[9px] font-black uppercase tracking-wider opacity-90">Por hacer</div>
              <div className="text-sm font-black num-t mt-0.5">{remainingToDo}</div>
            </div>

            <div
              className={`rounded-xl py-2 px-1 text-center transition ${
                errorIds.size > 0
                  ? 'bg-[#E53935] text-white shadow-xs'
                  : 'bg-[#E53935]/18 text-[#E53935]'
              }`}
            >
              <div className="text-[9px] font-black uppercase tracking-wider">Error</div>
              <div className="text-sm font-black num-t mt-0.5 inline-flex items-center gap-0.5">
                <X className="w-3.5 h-3.5" strokeWidth={3} />
                {errorIds.size}
              </div>
            </div>

            <div
              className={`rounded-xl py-2 px-1 text-center transition ${
                doubtIds.size > 0
                  ? 'bg-[#F59E0B] text-white shadow-xs'
                  : 'bg-[#F59E0B]/20 text-[#B45309]'
              }`}
            >
              <div className="text-[9px] font-black uppercase tracking-wider">Duda</div>
              <div className="text-sm font-black num-t mt-0.5 inline-flex items-center gap-0.5">
                <HelpCircle className="w-3.5 h-3.5" />
                {doubtIds.size}
              </div>
            </div>

            <div
              className={`rounded-xl py-2 px-1 text-center transition ${
                correctCount > 0
                  ? 'bg-[#42C946] text-white shadow-xs'
                  : 'bg-[#42C946]/18 text-[#2F8D1B]'
              }`}
            >
              <div className="text-[9px] font-black uppercase tracking-wider">Correcto</div>
              <div className="text-sm font-black num-t mt-0.5 inline-flex items-center gap-0.5">
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
                {correctCount}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="border-t border-[var(--border)] bg-[var(--surface)]/95 px-3 py-3 pb-safe">
        <div className="max-w-[500px] mx-auto flex items-center gap-2.5">
          {cardState === 'wrong' ? (
            <button
              type="button"
              onClick={advanceAfterWrong}
              className="w-full h-12 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              Siguiente (se repetirá después)
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setUsedHintOnCurrent(true);
                  setShowHintArrow(true);
                }}
                className="lotus-btn-peach w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                title="Mostrar pista (cuenta como Duda)"
              >
                <Search className="w-5 h-5" />
              </button>
              <div className="flex-1 text-xs text-[var(--ink-50)]">
                Encuentra la jugada exacta de la teoría · Sin límite de tiempo
              </div>
            </>
          )}
        </div>
      </div>

      {explanationsOpen && current && (
        <ExplanationsModal
          line={current.line}
          initialPlyIndex={current.plyIndex}
          settings={settings}
          onClose={() => setExplanationsOpen(false)}
        />
      )}
    </div>
  );
}
