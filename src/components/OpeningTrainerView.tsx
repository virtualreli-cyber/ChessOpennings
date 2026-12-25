import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Dumbbell,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Swords,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { StockfishInspectorModal } from './StockfishInspectorModal';
import {
  formatEval,
  formatMoveNumber,
  getExpectedMoveUci,
  getPositionAtPly,
  toSpanishSan,
} from '../engine/chessNotation';
import { computeNextSm2Progress } from '../engine/srsEngine';
import { speechNarrator } from '../engine/speechNarrator';
import { soundEngine } from '../engine/soundEngine';
import {
  recordMistake,
  resolveMistake,
  touchDailyStreak,
  upsertChunkProgress,
} from '../db/database';
import type {
  AnnotatedPly,
  AppSettings,
  ChunkProgress,
  CoachArrow,
  OpeningLine,
  TheoryChunk,
} from '../types/chess';

type TrainerMode = 'briefing' | 'study' | 'drill';
type DrillPhase = 'guided' | 'recall';

interface OpeningTrainerViewProps {
  line: OpeningLine;
  initialChunk: TheoryChunk;
  initialMode?: TrainerMode;
  existingProgress?: ChunkProgress;
  settings: AppSettings;
  onExit: () => void;
  onProgressUpdated: () => Promise<void>;
  onStreakUpdated: (next: AppSettings) => void;
  onLaunchSparring: (fen: string, title: string, color: 'w' | 'b') => void;
}

export function OpeningTrainerView({
  line,
  initialChunk,
  initialMode = 'drill',
  existingProgress,
  settings,
  onExit,
  onProgressUpdated,
  onStreakUpdated,
  onLaunchSparring,
}: OpeningTrainerViewProps) {
  const [mode, setMode] = useState<TrainerMode>(initialMode);
  const [activeChunk, setActiveChunk] = useState<TheoryChunk>(initialChunk);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  // Study mode cursor: 0..line.plies.length (number of plies applied on board)
  const [studyPlyCount, setStudyPlyCount] = useState<number>(
    Math.max(1, initialChunk.startPly > 0 ? initialChunk.startPly : 1),
  );

  // Drill mode state
  const [drillPhase, setDrillPhase] = useState<DrillPhase>(() =>
    existingProgress && existingProgress.mastery >= 65 ? 'recall' : 'guided',
  );
  const [plyIndex, setPlyIndex] = useState<number>(0);
  const [fen, setFen] = useState<string>(new Chess().fen());
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [status, setStatus] = useState<'prompt' | 'good' | 'wrong' | 'completed'>('prompt');
  const [bannerMessage, setBannerMessage] = useState<string>('');
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0); // 0=none, 1=square ring, 2=green arrow
  const [stepsCompleted, setStepsCompleted] = useState<number>(0);
  const [sessionMistakes, setSessionMistakes] = useState<number>(0);
  const [lastCompletedInterval, setLastCompletedInterval] = useState<number | null>(null);
  const [narratedPlyIndex, setNarratedPlyIndex] = useState<number | null>(null);
  const [wrongHighlightSquare, setWrongHighlightSquare] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  useEffect(() => {
    const unsub = speechNarrator.subscribe(setIsSpeaking);
    return () => {
      unsub();
      clearTimers();
      speechNarrator.stop();
    };
  }, []);

  const isPlayerTurnAtPly = (idx: number): boolean => {
    const isWhite = idx % 2 === 0;
    return (line.color === 'w' && isWhite) || (line.color === 'b' && !isWhite);
  };

  const totalPlayerStepsInChunk = useMemo(() => {
    let count = 0;
    for (let i = activeChunk.startPly; i < activeChunk.endPly; i++) {
      if (isPlayerTurnAtPly(i)) count += 1;
    }
    return Math.max(1, count);
  }, [activeChunk, line.color]);

  const initDrillForChunk = (chunk: TheoryChunk, phase: DrillPhase) => {
    clearTimers();
    speechNarrator.stop();

    let startIdx = chunk.startPly;
    // Ensure the player is the one to move at startIdx: if it's opponent's turn, apply opponent's move immediately!
    let pos = getPositionAtPly(line.plies, startIdx);
    let shownPly: number | null = startIdx > 0 ? startIdx - 1 : null;

    if (startIdx < chunk.endPly && !isPlayerTurnAtPly(startIdx)) {
      startIdx += 1;
      pos = getPositionAtPly(line.plies, startIdx);
      shownPly = startIdx - 1;
    }

    setActiveChunk(chunk);
    setDrillPhase(phase);
    setPlyIndex(startIdx);
    setFen(pos.fen);
    setLastMove(pos.lastMove);
    setStatus('prompt');
    setHintLevel(phase === 'guided' ? 2 : 0);
    setStepsCompleted(0);
    setSessionMistakes(0);
    setLastCompletedInterval(null);
    setNarratedPlyIndex(shownPly);
    setWrongHighlightSquare(null);
    setBannerMessage(
      phase === 'guided'
        ? 'Modo guiado: juega la jugada indicada por la flecha verde'
        : 'Recuerdo activo: reproduce tu repertorio sin flechas',
    );

    if (settings.voiceAutoPlay && settings.voiceNarrationEnabled && shownPly !== null) {
      const plyObj = line.plies[shownPly];
      if (plyObj) speechNarrator.speakPly(plyObj, shownPly, false);
    }
  };

  useEffect(() => {
    if (mode === 'drill') {
      initDrillForChunk(
        activeChunk,
        existingProgress && existingProgress.mastery >= 65 ? 'recall' : 'guided',
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSwitchMode = (nextMode: TrainerMode) => {
    clearTimers();
    speechNarrator.stop();
    setMode(nextMode);
    if (nextMode === 'study') {
      setStudyPlyCount(Math.max(1, activeChunk.startPly > 0 ? activeChunk.startPly : 1));
    } else if (nextMode === 'drill') {
      initDrillForChunk(activeChunk, drillPhase);
    }
  };

  const handleSelectChunk = (chunk: TheoryChunk) => {
    setActiveChunk(chunk);
    if (mode === 'study') {
      setStudyPlyCount(Math.max(1, chunk.startPly > 0 ? chunk.startPly : 1));
    } else {
      setMode('drill');
      initDrillForChunk(chunk, 'guided');
    }
  };

  const finishChunkDrill = async (finalFen: string, finalLastMove: [string, string], finalPlyIdx: number, finalSteps: number) => {
    soundEngine.playSuccess();

    if (drillPhase === 'guided') {
      setFen(finalFen);
      setLastMove(finalLastMove);
      setPlyIndex(finalPlyIdx);
      setStepsCompleted(finalSteps);
      setStatus('good');
      setHintLevel(0);
      setBannerMessage('¡Bloque guiado completado! Ahora repítelo de memoria sin flechas.');

      const t = window.setTimeout(() => {
        initDrillForChunk(activeChunk, 'recall');
      }, 1450);
      timersRef.current.push(t);
      return;
    }

    // Save real SM-2 spaced repetition progress!
    const nextProgress = computeNextSm2Progress({
      previous: existingProgress,
      chunkId: activeChunk.id,
      lineId: line.id,
      repertoireId: line.repertoireId,
      mistakesInSession: sessionMistakes,
    });
    await upsertChunkProgress(nextProgress);
    await onProgressUpdated();
    const updatedSettings = await touchDailyStreak(true);
    onStreakUpdated(updatedSettings);

    setFen(finalFen);
    setLastMove(finalLastMove);
    setPlyIndex(finalPlyIdx);
    setStepsCompleted(finalSteps);
    setStatus('completed');
    setHintLevel(0);
    setLastCompletedInterval(nextProgress.intervalDays);

    const reachedEndOfTheory = activeChunk.endPly >= line.plies.length;
    setBannerMessage(
      reachedEndOfTheory
        ? `¡Fin de la teoría dominado! Repaso SRS en ${nextProgress.intervalDays} día${nextProgress.intervalDays > 1 ? 's' : ''}.`
        : `¡Bloque dominado (${nextProgress.mastery}%)! Próximo repaso en ${nextProgress.intervalDays} día${nextProgress.intervalDays > 1 ? 's' : ''}.`,
    );
  };

  const handleDrillMove = async (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    if (status === 'completed') return;
    if (plyIndex >= activeChunk.endPly) return;

    const expectedPly = line.plies[plyIndex];
    if (!expectedPly) return;

    const expected = getExpectedMoveUci(fen, expectedPly.san);
    if (!expected) return;

    const playedUci = `${from}${to}${promotion ?? ''}`;
    if (playedUci !== expected.uci) {
      soundEngine.playError();
      const tmp = new Chess(fen);
      let wrongSan = `${from}-${to}`;
      try {
        const mv = tmp.move({ from, to, promotion });
        if (mv) wrongSan = mv.san;
      } catch {
        // Ignore
      }

      setSessionMistakes((m) => m + 1);
      setStatus('wrong');
      setWrongHighlightSquare(to);
      setBannerMessage(
        `${toSpanishSan(wrongSan)} se desvía de la teoría. Inténtalo de nuevo, pide pista o abre Stockfish 19.`,
      );

      await recordMistake({
        lineId: line.id,
        lineName: line.shortName,
        chunkId: activeChunk.id,
        plyIndex,
        fen,
        expectedSan: expectedPly.san,
        wrongSan,
      });
      await onProgressUpdated();
      return;
    }

    // Correct deterministic move!
    const chess = new Chess(fen);
    const applied = chess.move({ from, to, promotion });
    soundEngine.playMoveEvent({
      san: applied.san,
      captured: Boolean(applied.captured),
      isCheck: chess.inCheck(),
    });

    await resolveMistake(line.id, plyIndex);

    const nextSteps = stepsCompleted + 1;
    const afterPlayerPly = plyIndex + 1;
    const playerFen = chess.fen();

    setNarratedPlyIndex(plyIndex);
    setWrongHighlightSquare(null);
    if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
      speechNarrator.speakPly(expectedPly, plyIndex, false);
    }

    if (afterPlayerPly >= activeChunk.endPly) {
      await finishChunkDrill(playerFen, [from, to], afterPlayerPly, nextSteps);
      return;
    }

    // Show user's narrated feedback immediately
    setFen(playerFen);
    setLastMove([from, to]);
    setPlyIndex(afterPlayerPly);
    setStepsCompleted(nextSteps);
    setStatus('good');
    setHintLevel(0);
    setBannerMessage(`✓ ${formatMoveNumber(plyIndex)} ${toSpanishSan(expectedPly.san)} — ${expectedPly.sentido}`);

    // Auto-play opponent's theoretical response after brief pause
    const oppPly = line.plies[afterPlayerPly];
    if (oppPly && !isPlayerTurnAtPly(afterPlayerPly)) {
      const t = window.setTimeout(() => {
        const oppChess = new Chess(playerFen);
        const oppMove = oppChess.move(oppPly.san);
        if (!oppMove) return;

        soundEngine.playMoveEvent({
          san: oppMove.san,
          captured: Boolean(oppMove.captured),
          isCheck: oppChess.inCheck(),
        });

        const nextAfterOpp = afterPlayerPly + 1;
        setNarratedPlyIndex(afterPlayerPly);

        if (nextAfterOpp >= activeChunk.endPly) {
          void finishChunkDrill(oppChess.fen(), [oppMove.from, oppMove.to], nextAfterOpp, nextSteps);
          return;
        }

        setFen(oppChess.fen());
        setLastMove([oppMove.from, oppMove.to]);
        setPlyIndex(nextAfterOpp);
        setStatus('prompt');
        setHintLevel(drillPhase === 'guided' ? 2 : 0);
        setBannerMessage(
          drillPhase === 'guided'
            ? `Rival juega ${formatMoveNumber(afterPlayerPly)} ${toSpanishSan(oppPly.san)}. Responde siguiendo la flecha verde.`
            : `Rival juega ${formatMoveNumber(afterPlayerPly)} ${toSpanishSan(oppPly.san)}. ¿Cuál es tu respuesta teórica?`,
        );

        if (settings.voiceAutoPlay && settings.voiceNarrationEnabled) {
          speechNarrator.speakPly(oppPly, afterPlayerPly, false);
        }
      }, 650);
      timersRef.current.push(t);
    }
  };

  // Compute study board position
  const studyPos = useMemo(
    () => getPositionAtPly(line.plies, studyPlyCount),
    [line.plies, studyPlyCount],
  );
  const currentStudyPly: AnnotatedPly | null =
    studyPlyCount > 0 ? (line.plies[studyPlyCount - 1] ?? null) : null;

  // Compute active narrated ply for Drill view
  const currentDrillNarratedPly: AnnotatedPly | null =
    narratedPlyIndex !== null ? (line.plies[narratedPlyIndex] ?? null) : null;

  // Arrows & hint square for Drill mode
  const expectedNow =
    mode === 'drill' && status !== 'completed' && plyIndex < activeChunk.endPly
      ? getExpectedMoveUci(fen, line.plies[plyIndex].san)
      : null;

  const drillArrows: CoachArrow[] =
    hintLevel === 2 && expectedNow
      ? [{ from: expectedNow.from, to: expectedNow.to, brush: 'green' }]
      : [];

  const drillHintSquare = hintLevel === 1 && expectedNow ? expectedNow.from : null;
  const pctProgress = Math.round((stepsCompleted / totalPlayerStepsInChunk) * 100);

  const nextChunk = line.chunks.find((c) => c.index === activeChunk.index + 1) ?? null;
  const finalTheoryPos = useMemo(
    () => getPositionAtPly(line.plies, line.plies.length),
    [line.plies],
  );

  const renderNarrationCard = (ply: AnnotatedPly | null, idx: number | null) => {
    if (!ply || idx === null) {
      return (
        <div className="lotus-card rounded-2xl p-4 text-xs text-[var(--ink-70)]">
          Pulsa cualquier jugada o comienza el bloque para ver y escuchar la explicación detallada de cada movimiento de Blancas y Negras.
        </div>
      );
    }
    const isWhite = idx % 2 === 0;
    const moveLabel = `${formatMoveNumber(idx)} ${toSpanishSan(ply.san)}`;
    const evalLabel = formatEval(ply.evalCp);

    return (
      <div className="lotus-card rounded-2xl p-4 space-y-3">
        {/* Move Header + Audio Button */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-black num-t ${
                isWhite
                  ? 'bg-[#f5f2ec] text-[#111820] border border-[var(--border-strong)]'
                  : 'bg-[#1a2229] text-[#f6f4f1]'
              }`}
            >
              {moveLabel}
            </span>
            <span className="text-xs font-bold text-[var(--ink-70)]">
              {isWhite ? 'Blancas' : 'Negras'}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--inset)] text-[var(--ink-70)] num-t">
              SF19: {evalLabel}
            </span>
          </div>

          {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
            <button
              type="button"
              onClick={() => {
                if (isSpeaking) speechNarrator.stop();
                else speechNarrator.speakPly(ply, idx, true);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                isSpeaking
                  ? 'bg-[#FF6600] text-white'
                  : 'lotus-btn-peach hover:opacity-90'
              }`}
              title="Escuchar narración de la jugada"
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isSpeaking ? 'Parar' : 'Narrar'}
            </button>
          )}
        </div>

        {/* Main Narrated Coaching Text */}
        <p className="text-sm leading-relaxed font-medium text-[var(--ink)]">{ply.narracion}</p>

        {/* Structured Breakdown: Sentido / Amenaza / Intención */}
        <div className="grid grid-cols-1 gap-2 pt-1">
          <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2">
            <Compass className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <div className="text-xs leading-snug">
              <span className="font-black text-[#2563EB]">Sentido: </span>
              <span className="text-[var(--ink-70)]">{ply.sentido}</span>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2">
            <ShieldAlert className="w-4 h-4 text-[#C6283B] shrink-0 mt-0.5" />
            <div className="text-xs leading-snug">
              <span className="font-black text-[#C6283B]">Amenaza: </span>
              <span className="text-[var(--ink-70)]">{ply.amenaza}</span>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[var(--inset)] px-3 py-2">
            <Target className="w-4 h-4 text-[#2F8D1B] shrink-0 mt-0.5" />
            <div className="text-xs leading-snug">
              <span className="font-black text-[#2F8D1B]">Intención: </span>
              <span className="text-[var(--ink-70)]">{ply.intencion}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const bannerClass =
    status === 'completed' || status === 'good'
      ? 'bg-gradient-to-r from-[#38BA3C] to-[#56CF4B] text-white'
      : status === 'wrong'
        ? 'bg-[#E53935] text-white'
        : 'bg-[var(--banner)] text-[var(--ink)]';

  return (
    <div className="w-full max-w-[960px] mx-auto px-3 pt-2 pb-8 space-y-3">
      {/* Top Trainer Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            speechNarrator.stop();
            onExit();
          }}
          className="p-2 -ml-1.5 rounded-xl text-[var(--ink-70)] hover:bg-[var(--inset)] transition"
          aria-label="Volver a aperturas"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center min-w-0 flex-1">
          <div className="flex items-center justify-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-[#C6283B] text-white text-[10px] font-black">
              {line.eco}
            </span>
            <h2 className="text-sm sm:text-base font-black truncate">{line.name}</h2>
          </div>
          <p className="text-[11px] text-[var(--ink-50)] truncate">{line.theoryEndLabel}</p>
        </div>

        <button
          type="button"
          onClick={() => setInspectorOpen(true)}
          className="px-2.5 py-1.5 rounded-xl bg-[#2563EB]/12 text-[#2563EB] text-xs font-bold inline-flex items-center gap-1 shrink-0 hover:bg-[#2563EB]/20 transition"
          title="Abrir inspector Stockfish 19 NNUE"
        >
          <Cpu className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Stockfish 19</span>
        </button>
      </div>

      {/* 3-Tab Mode Switcher: Briefing / Estudio Narrado / Entreno Lotus */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--inset)]">
        {(
          [
            { id: 'briefing', label: 'Planes', icon: BookOpen },
            { id: 'study', label: 'Estudio 1–15', icon: Play },
            { id: 'drill', label: 'Práctica SRS', icon: Dumbbell },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSwitchMode(tab.id)}
              className={`py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                active
                  ? 'bg-[var(--surface)] text-[#FF6600] shadow-xs'
                  : 'text-[var(--ink-70)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* MODE 1: BRIEFING ESTRATÉGICO (PLANES BLANCAS Y NEGRAS)            */}
      {/* ================================================================= */}
      {mode === 'briefing' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#C6283B] text-white p-4 space-y-2 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                Briefing Estratégico · {line.character}
              </span>
              {settings.voiceNarrationEnabled && speechNarrator.isSupported() && (
                <button
                  type="button"
                  onClick={() => {
                    if (isSpeaking) speechNarrator.stop();
                    else {
                      speechNarrator.speakText(
                        `${line.name}. ${line.plans.resumenPosicion} Planes de las Blancas: ${line.plans.planesBlancas.join(' ')} Planes de las Negras: ${line.plans.planesNegras.join(' ')}`,
                      );
                    }
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1"
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  {isSpeaking ? 'Parar' : 'Escuchar'}
                </button>
              )}
            </div>
            <p className="text-sm leading-relaxed text-white/95">{line.plans.resumenPosicion}</p>
          </div>

          <div className="lotus-card rounded-2xl p-4 space-y-1.5">
            <div className="text-xs font-black uppercase tracking-wider text-[#FF6600]">
              Estructura de peones clave
            </div>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">
              {line.plans.estructuraPeones}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* White Strategic Plans */}
            <div className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#f5f2ec] border border-[var(--border-strong)] flex items-center justify-center text-sm text-[#111820]">
                  ♔
                </span>
                <h3 className="text-sm font-black">Planes estratégicos · Blancas</h3>
              </div>
              <ul className="space-y-2">
                {line.plans.planesBlancas.map((plan, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--ink-70)] flex items-start gap-2 leading-snug">
                    <span className="w-5 h-5 rounded-full bg-[var(--inset)] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{plan}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Black Strategic Plans */}
            <div className="lotus-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-[#1a2229] flex items-center justify-center text-sm text-[#f6f4f1]">
                  ♚
                </span>
                <h3 className="text-sm font-black">Planes estratégicos · Negras (Tu bando)</h3>
              </div>
              <ul className="space-y-2">
                {line.plans.planesNegras.map((plan, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[var(--ink-70)] flex items-start gap-2 leading-snug">
                    <span className="w-5 h-5 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{plan}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* End-of-theory transition */}
          <div className="lotus-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#2F8D1B]">
              <Sparkles className="w-4 h-4" />
              Transición al medio juego (última posición de teoría)
            </div>
            <p className="text-sm text-[var(--ink-70)] leading-relaxed">
              {line.plans.transicionMedioJuego}
            </p>
          </div>

          {/* Action CTA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleSwitchMode('study')}
              className="py-3.5 px-4 rounded-2xl bg-[var(--surface)] border-2 border-[#FF6600] text-[#FF6600] text-sm font-black transition active:scale-98"
            >
              Recorrer las {Math.ceil(line.plies.length / 2)} jugadas narradas
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('drill');
                initDrillForChunk(activeChunk, 'guided');
              }}
              className="py-3.5 px-4 rounded-2xl lotus-btn-orange text-sm font-black"
            >
              Empezar entrenamiento Lotus
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 2: ESTUDIO GUIADO JUGADA A JUGADA (BLANCAS Y NEGRAS)         */}
      {/* ================================================================= */}
      {mode === 'study' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            <ChessBoard
              fen={studyPos.fen}
              orientation={line.color}
              interactive={false}
              lastMove={studyPos.lastMove}
              onMove={() => {}}
            />

            {/* Stepper Controls */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  setStudyPlyCount(0);
                }}
                className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-70)]"
                title="Inicio"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  setStudyPlyCount((p) => Math.max(0, p - 1));
                }}
                disabled={studyPlyCount <= 0}
                className="flex-1 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold disabled:opacity-40 inline-flex items-center justify-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              <span className="px-3 text-xs font-black num-t text-[var(--ink-70)]">
                {studyPlyCount}/{line.plies.length}
              </span>

              <button
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  const next = Math.min(line.plies.length, studyPlyCount + 1);
                  setStudyPlyCount(next);
                  if (settings.voiceAutoPlay && settings.voiceNarrationEnabled && next > 0) {
                    const plyObj = line.plies[next - 1];
                    if (plyObj) speechNarrator.speakPly(plyObj, next - 1, false);
                  }
                }}
                disabled={studyPlyCount >= line.plies.length}
                className="flex-1 py-2.5 rounded-xl lotus-btn-orange text-xs font-bold disabled:opacity-40 inline-flex items-center justify-center gap-1"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            {renderNarrationCard(currentStudyPly, studyPlyCount > 0 ? studyPlyCount - 1 : null)}

            {/* Complete interactive PGN move strip up to final theory */}
            <div className="lotus-card rounded-2xl p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--ink-50)]">
                <span>Línea completa hasta fin de teoría ({line.plies.length} semijugadas)</span>
                <button
                  type="button"
                  onClick={() => onLaunchSparring(finalTheoryPos.fen, `${line.shortName} · Fin de teoría`, line.color)}
                  className="text-[#FF6600] hover:underline inline-flex items-center gap-1 normal-case"
                >
                  <Swords className="w-3 h-3" />
                  Jugar posición final
                </button>
              </div>
              <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto">
                {line.plies.map((p, idx) => {
                  const active = idx === studyPlyCount - 1;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        speechNarrator.stop();
                        setStudyPlyCount(idx + 1);
                      }}
                      className={`px-2 py-1 rounded-lg text-xs font-bold num-t transition ${
                        active
                          ? 'bg-[#FF6600] text-white shadow-xs'
                          : 'bg-[var(--inset)] text-[var(--ink-70)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {idx % 2 === 0 ? `${Math.floor(idx / 2) + 1}.` : ''}
                      {toSpanishSan(p.san)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* MODE 3: ENTRENAMIENTO LOTUS (CHUNKED GUIDED -> RECALL + SRS)      */}
      {/* ================================================================= */}
      {mode === 'drill' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Lotus Drill Board */}
          <div className="lg:col-span-6 space-y-0">
            {/* Chunk selector strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
              {line.chunks.map((c) => {
                const selected = c.id === activeChunk.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectChunk(c)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                      selected
                        ? 'lotus-btn-orange border-transparent'
                        : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
                    }`}
                  >
                    {c.isFullLine ? '★ Línea completa' : `Bloque ${c.index + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Thin orange Lotus progress bar */}
            <div className="w-full h-1.5 rounded-t-xl bg-[var(--orange-soft)] overflow-hidden">
              <div
                className="h-full bg-[#FF8500] transition-all duration-300"
                style={{ width: `${Math.max(5, pctProgress)}%` }}
              />
            </div>

            {/* Phase + Eval strip */}
            <div className="px-3 py-2 bg-[var(--surface)] border-x border-[var(--border)] flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--ink-70)]">
                {drillPhase === 'guided' ? 'Paso 1 · Aprendizaje guiado' : 'Paso 2 · Recuerdo activo'}
              </span>
              <span className="font-black text-[#FF6600] num-t">{pctProgress}%</span>
            </div>

            {/* Warm Wood Board */}
            <div className="bg-[var(--surface)] border-x border-[var(--border)] px-1 pb-1">
              <ChessBoard
                fen={fen}
                orientation={line.color}
                interactive={status !== 'completed'}
                lastMove={lastMove}
                arrows={drillArrows}
                hintSquare={drillHintSquare}
                highlightRingSquare={wrongHighlightSquare}
                squareBadge={
                  status === 'good' || status === 'completed'
                    ? lastMove
                      ? { square: lastMove[1], kind: 'book' }
                      : null
                    : status === 'wrong' && wrongHighlightSquare
                      ? { square: wrongHighlightSquare, kind: 'wrong' }
                      : null
                }
                onMove={handleDrillMove}
              />
            </div>

            {/* Glued Full-Width Lotus Status Bar */}
            <div
              className={`px-4 py-3 rounded-b-2xl text-center text-xs sm:text-sm font-bold transition-colors shadow-sm ${bannerClass}`}
            >
              {bannerMessage}
            </div>

            {/* Lotus Step Squares */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 py-3">
              {Array.from({ length: totalPlayerStepsInChunk }).map((_, idx) => {
                const done = idx < stepsCompleted;
                const current = idx === stepsCompleted && status !== 'completed';
                return (
                  <span
                    key={idx}
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md transition-all flex items-center justify-center ${
                      done
                        ? 'bg-[#42C946] text-white'
                        : current
                          ? 'bg-[#FF8500]/25 ring-2 ring-[#FF8500]'
                          : 'bg-[var(--banner)]'
                    }`}
                  >
                    {done && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                  </span>
                );
              })}
            </div>

            {/* Bottom Lotus Controls: Hint + Phase Toggle + Next/Sparring */}
            <div className="flex items-center gap-2 pt-1">
              {status !== 'completed' ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const nextHint: 1 | 2 = hintLevel === 0 ? 1 : 2;
                      setHintLevel(nextHint);
                      if (expectedNow) {
                        setBannerMessage(
                          nextHint === 1
                            ? `Pista 1: mueve la pieza situada en ${expectedNow.from}`
                            : `Pista 2: juega ${toSpanishSan(expectedNow.san)} (flecha verde)`,
                        );
                      }
                    }}
                    className="lotus-btn-peach px-3.5 h-11 rounded-2xl flex items-center justify-center gap-1.5 text-xs font-black shrink-0 transition active:scale-95"
                    title="Pista progresiva"
                  >
                    <Search className="w-4 h-4" />
                    {hintLevel === 0 ? 'Pista' : 'Ver flecha'}
                  </button>

                  <button
                    type="button"
                    onClick={() => initDrillForChunk(activeChunk, drillPhase)}
                    className="px-3 h-11 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold text-[var(--ink-70)] inline-flex items-center gap-1"
                    title="Reiniciar bloque"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <div className="flex-1 text-[11px] text-[var(--ink-50)] leading-tight text-right">
                    <div className="font-bold text-[var(--ink-70)] truncate">{activeChunk.title}</div>
                    <div className="truncate">{activeChunk.subtitle}</div>
                  </div>
                </>
              ) : (
                <div className="w-full space-y-2">
                  {nextChunk ? (
                    <button
                      type="button"
                      onClick={() => handleSelectChunk(nextChunk)}
                      className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black"
                    >
                      Siguiente: {nextChunk.title} →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onLaunchSparring(finalTheoryPos.fen, `${line.shortName} · Desde fin de teoría`, line.color)
                      }
                      className="w-full py-3.5 rounded-2xl lotus-btn-orange text-sm font-black inline-flex items-center justify-center gap-2"
                    >
                      <Swords className="w-4 h-4" />
                      Jugar el medio juego vs. Stockfish 19
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => initDrillForChunk(activeChunk, 'recall')}
                      className="py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold"
                    >
                      Repetir de memoria
                    </button>
                    <button
                      type="button"
                      onClick={onExit}
                      className="py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold"
                    >
                      Volver al mapa ({lastCompletedInterval ?? 1}d SRS)
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live Narrated Coach Explanation for every White & Black move */}
          <div className="lg:col-span-6 space-y-3">
            {renderNarrationCard(currentDrillNarratedPly, narratedPlyIndex)}

            {/* Quick Strategic Reminder Card */}
            <div className="lotus-card rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#FF6600]">
                  Recordatorio de planes ({line.eco})
                </span>
                <button
                  type="button"
                  onClick={() => handleSwitchMode('briefing')}
                  className="text-[11px] font-bold text-[#2563EB] hover:underline"
                >
                  Ver briefing completo
                </button>
              </div>
              <p className="text-xs text-[var(--ink-70)] leading-relaxed">
                <strong>Tu plan con Negras:</strong> {line.plans.planesNegras[0]}
              </p>
              <p className="text-xs text-[var(--ink-50)] leading-relaxed">
                <strong>Ojo con las Blancas:</strong> {line.plans.planesBlancas[0]}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stockfish 19 Inspector Modal */}
      {inspectorOpen && (
        <StockfishInspectorModal
          initialFen={mode === 'study' ? studyPos.fen : fen}
          orientation={line.color}
          depth={settings.analysisDepth}
          title={`Stockfish 19 · ${line.shortName}`}
          onClose={() => setInspectorOpen(false)}
        />
      )}
    </div>
  );
}
