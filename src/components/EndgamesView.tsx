import { useCallback, useEffect, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookOpen,
  Cpu,
  Lightbulb,
  RotateCcw,
  Swords,
  Trophy,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChessBoard, type BoardVisibilityMode } from './ChessBoard';
import { BoardVisibilityBar } from './BoardVisibilityBar';
import { EvalBar } from './EvalBar';
import { FundamentalsView } from './FundamentalsView';
import { ENDGAME_LESSONS } from '../data/endgames/caroKannEndgames';
import { ENDGAME_CHAPTERS } from '../data/endgames/endgameCourse';
import { stockfish } from '../engine/stockfishService';
import { getExpectedMoveUci, toSpanishSan } from '../engine/chessNotation';
import { speechNarrator } from '../engine/speechNarrator';
import { soundEngine } from '../engine/soundEngine';
import type { AppSettings, ChunkProgress, CoachArrow, EndgameLesson } from '../types/chess';
import type { FundamentalLesson, FundamentalSection } from '../types/fundamentals';

interface EndgamesViewProps {
  settings: AppSettings;
  progressMap: Map<string, ChunkProgress>;
  onCompleteCourseLesson: (
    lesson: FundamentalLesson,
    section: FundamentalSection,
  ) => Promise<void>;
}

export function EndgamesView({
  settings,
  progressMap,
  onCompleteCourseLesson,
}: EndgamesViewProps) {
  const [subTab, setSubTab] = useState<'course' | 'stockfish'>('course');
  const [selected, setSelected] = useState<EndgameLesson | null>(null);
  const [historyFens, setHistoryFens] = useState<string[]>([]);
  const [movesSan, setMovesSan] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [thinking, setThinking] = useState(false);
  const [evalCp, setEvalCp] = useState(0);
  const [evalMate, setEvalMate] = useState<number | null>(null);
  const [hintArrow, setHintArrow] = useState<CoachArrow[]>([]);
  const [statusMessage, setStatusMessage] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [visibilityMode, setVisibilityMode] = useState<BoardVisibilityMode>('full');
  const [peekingBoard, setPeekingBoard] = useState(false);

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      speechNarrator.stop();
    };
  }, []);

  const currentFen = historyFens[historyFens.length - 1] ?? '';

  const evaluateQuietly = useCallback(async (fen: string) => {
    try {
      const res = await stockfish.analyzePosition(fen, { depth: 12, multiPv: 1 });
      if (res.fen === fen) {
        setEvalCp(res.scoreCp);
        setEvalMate(res.mate);
      }
    } catch {
      // Ignore
    }
  }, []);

  const openLesson = (lesson: EndgameLesson) => {
    speechNarrator.stop();
    stockfish.newGame();
    setSelected(lesson);
    setHistoryFens([lesson.fen]);
    setMovesSan([]);
    setLastMove(undefined);
    setHintArrow([]);
    setThinking(false);
    setStatusMessage(
      `Tu turno con ${lesson.playerColor === 'w' ? 'Blancas' : 'Negras'}. Aplica el plan ganador contra Stockfish 19.`,
    );
    void evaluateQuietly(lesson.fen);
  };

  const handlePlayerMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    if (!selected || thinking) return;
    const chess = new Chess(currentFen);
    if (chess.isGameOver() || chess.turn() !== selected.playerColor) return;

    let applied;
    try {
      applied = chess.move({ from, to, promotion });
    } catch {
      return;
    }
    if (!applied) return;

    soundEngine.playMoveEvent({
      san: applied.san,
      captured: Boolean(applied.captured),
      isCheck: chess.inCheck(),
    });

    const afterPlayerFen = chess.fen();
    setHistoryFens((prev) => [...prev, afterPlayerFen]);
    setMovesSan((prev) => [...prev, toSpanishSan(applied.san)]);
    setLastMove([applied.from, applied.to]);
    setHintArrow([]);

    if (chess.isCheckmate()) {
      soundEngine.playSuccess();
      setStatusMessage('¡Jaque mate! Has convertido el final a la perfección.');
      return;
    }
    if (chess.isDraw()) {
      setStatusMessage('Tablas (ahogado, repetición o material insuficiente). Pulsa reiniciar para volver a intentarlo.');
      return;
    }

    // Stockfish 19 reply
    setThinking(true);
    setStatusMessage('Stockfish 19 está respondiendo...');
    try {
      const botUci = await stockfish.chooseBotMove(afterPlayerFen, selected.botElo);
      if (botUci && botUci.length >= 4) {
        const botChess = new Chess(afterPlayerFen);
        const botMv = botChess.move({
          from: botUci.slice(0, 2),
          to: botUci.slice(2, 4),
          promotion: botUci.length === 5 ? (botUci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        if (botMv) {
          soundEngine.playMoveEvent({
            san: botMv.san,
            captured: Boolean(botMv.captured),
            isCheck: botChess.inCheck(),
          });
          const nextFen = botChess.fen();
          setHistoryFens((prev) => [...prev, nextFen]);
          setMovesSan((prev) => [...prev, toSpanishSan(botMv.san)]);
          setLastMove([botMv.from, botMv.to]);

          if (botChess.isCheckmate()) {
            setStatusMessage('Has recibido mate. Pulsa Atrás o Reiniciar para intentarlo de nuevo.');
          } else if (botChess.isDraw()) {
            setStatusMessage('La posición ha acabado en tablas. Revisa tu técnica e inténtalo de nuevo.');
          } else {
            setStatusMessage(`Stockfish jugó ${toSpanishSan(botMv.san)}. Tu turno.`);
          }
          void evaluateQuietly(nextFen);
        }
      }
    } finally {
      setThinking(false);
    }
  };

  const handleHint = async () => {
    if (!selected || !currentFen || thinking) return;
    if (movesSan.length === 0) {
      const exp = getExpectedMoveUci(currentFen, selected.firstMoveHintSan);
      if (exp) {
        setHintArrow([{ from: exp.from, to: exp.to, brush: 'green' }]);
        setStatusMessage(selected.firstMoveExplanation);
        return;
      }
    }
    setStatusMessage('Consultando la jugada exacta a Stockfish 19...');
    const res = await stockfish.analyzePosition(currentFen, { depth: 14, multiPv: 1 });
    if (res.bestMove && res.bestMove.length >= 4) {
      const from = res.bestMove.slice(0, 2);
      const to = res.bestMove.slice(2, 4);
      setHintArrow([{ from, to, brush: 'green' }]);
      const tmp = new Chess(currentFen);
      try {
        const mv = tmp.move({ from, to, promotion: res.bestMove[4] as 'q' | undefined });
        setStatusMessage(
          mv
            ? `Pista Stockfish 19: juega ${toSpanishSan(mv.san)} (flecha verde).`
            : 'Sigue la flecha verde sugerida por Stockfish 19.',
        );
      } catch {
        setStatusMessage('Sigue la flecha verde sugerida por Stockfish 19.');
      }
    }
  };

  const handleUndo = () => {
    if (!selected || thinking || historyFens.length <= 1) return;
    const stepBack = historyFens.length >= 3 ? 2 : 1;
    const nextFens = historyFens.slice(0, -stepBack);
    setHistoryFens(nextFens);
    setMovesSan((prev) => prev.slice(0, -stepBack));
    setLastMove(undefined);
    setHintArrow([]);
    setStatusMessage('Jugada deshecha. Tu turno.');
    void evaluateQuietly(nextFens[nextFens.length - 1]);
  };

  // =========================================================================
  // VIEW A: Active Endgame Practice
  // =========================================================================
  if (selected) {
    return (
      <div className="w-full max-w-[920px] mx-auto px-3 pt-2 pb-10 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              setSelected(null);
            }}
            className="p-2 -ml-1.5 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center min-w-0 flex-1">
            <h2 className="text-sm sm:text-base font-black leading-snug break-words">{selected.title}</h2>
            <p className="text-xs text-[var(--ink-70)] leading-snug">
              {selected.originTag} · {selected.verifiedEvalLabel}
            </p>
          </div>

          {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
            <button
              type="button"
              onClick={() => {
                if (isSpeaking) speechNarrator.stop();
                else speechNarrator.speakText(`${selected.title}. ${selected.narratedIntro}`);
              }}
              className="px-2.5 py-1.5 rounded-xl lotus-btn-peach text-xs font-bold inline-flex items-center gap-1"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              Narrar
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            <BoardVisibilityBar
              mode={visibilityMode}
              onChange={setVisibilityMode}
              onPeekChange={setPeekingBoard}
            />
            <div className="flex items-stretch justify-center gap-1.5">
              <EvalBar scoreCp={evalCp} mate={evalMate} orientation={selected.playerColor} />
              <div className="flex-1 min-w-0 max-w-[min(calc(100%-34px),46dvh)]">
                <ChessBoard
                  fen={currentFen}
                  orientation={selected.playerColor}
                  interactive={!thinking}
                  lastMove={lastMove}
                  arrows={hintArrow}
                  visibilityMode={peekingBoard ? 'full' : visibilityMode}
                  onMove={handlePlayerMove}
                  maxWidthClass="max-w-full"
                />
              </div>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-[var(--banner)] text-xs font-bold text-center">
              {statusMessage}
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleHint}
                disabled={thinking}
                className="py-2.5 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
              >
                <Lightbulb className="w-4 h-4" />
                Pista SF19
              </button>
              <button
                type="button"
                onClick={handleUndo}
                disabled={thinking || historyFens.length <= 1}
                className="py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
              >
                <Undo2 className="w-4 h-4" />
                Atrás
              </button>
              <button
                type="button"
                onClick={() => openLesson(selected)}
                className="py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-[#FF6600]">
                Explicación narrada del final
              </div>
              <p className="text-sm text-[var(--ink-70)] leading-relaxed">{selected.narratedIntro}</p>

              <div className="space-y-1.5 pt-1">
                {selected.keyPrinciples.map((p, i) => (
                  <div key={i} className="text-xs text-[var(--ink-70)] flex items-start gap-2 bg-[var(--inset)] rounded-xl px-3 py-2">
                    <span className="font-black text-[#FF6600]">{i + 1}.</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lotus-card rounded-2xl p-4 space-y-2">
              <div className="text-xs font-bold">
                <span className="text-[#2F8D1B]">Plan ganador ({selected.playerColor === 'w' ? 'Blancas' : 'Negras'}): </span>
                <span className="font-normal text-[var(--ink-70)]">
                  {selected.playerColor === 'w' ? selected.whitePlan : selected.blackPlan}
                </span>
              </div>
              <div className="text-xs font-bold">
                <span className="text-[#C6283B]">Defensa rival: </span>
                <span className="font-normal text-[var(--ink-70)]">
                  {selected.playerColor === 'w' ? selected.blackPlan : selected.whitePlan}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW B: Unified Endgames Hub (Course Path + Stockfish 19 Practical Drills)
  // =========================================================================
  return (
    <div className="w-full">
      {/* Compact Dual Sub-Tab Bar */}
      <div className="max-w-[680px] mx-auto px-3 pt-2.5">
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--inset)]">
          <button
            type="button"
            onClick={() => setSubTab('course')}
            className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition ${
              subTab === 'course'
                ? 'bg-[var(--surface)] text-[#FF6600] shadow-xs'
                : 'text-[var(--ink-70)]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Curso de Finales
          </button>
          <button
            type="button"
            onClick={() => setSubTab('stockfish')}
            className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition ${
              subTab === 'stockfish'
                ? 'bg-[var(--surface)] text-[#2563EB] shadow-xs'
                : 'text-[var(--ink-70)]'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />
            Práctica vs. Stockfish
          </button>
        </div>
      </div>

      {subTab === 'course' ? (
        <FundamentalsView
          settings={settings}
          progressMap={progressMap}
          chapters={ENDGAME_CHAPTERS}
          progressPrefix="eg"
          onCompleteLesson={onCompleteCourseLesson}
        />
      ) : (
        <div className="w-full max-w-[680px] mx-auto px-3 pt-3 pb-24 space-y-4">
          <div className="rounded-2xl bg-[#1A2A3A] text-white p-4 shadow-md space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Trophy className="w-3.5 h-3.5" />
              Entrenador Práctico · Stockfish 19 NNUE
            </div>
            <h2 className="text-lg font-black">Convierte posiciones ganadoras sin errores</h2>
            <p className="text-xs text-white/85 leading-relaxed">
              Practica finales técnicos reales jugando la posición completa contra Stockfish 19 calibrado y con barra de evaluación en directo.
            </p>
          </div>

          <div className="space-y-3">
            {ENDGAME_LESSONS.map((eg) => (
              <div key={eg.id} className="lotus-card rounded-2xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-[10px] font-black">
                        {eg.originTag}
                      </span>
                      <span className="text-[11px] font-bold text-[var(--ink-50)]">
                        {eg.difficulty}
                      </span>
                    </div>
                    <h3 className="text-base font-black mt-1">{eg.title}</h3>
                  </div>
                  <span className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[11px] font-black num-t shrink-0">
                    {eg.playerColor === 'w' ? '♔ Blancas' : '♚ Negras'}
                  </span>
                </div>

                <p className="text-xs text-[var(--ink-70)] leading-relaxed">{eg.narratedIntro}</p>

                <div className="flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2F8D1B] num-t">
                    <Cpu className="w-3.5 h-3.5" />
                    {eg.verifiedEvalLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => openLesson(eg)}
                    className="px-4 py-2 rounded-xl lotus-btn-orange text-xs font-black"
                  >
                    Practicar final →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
