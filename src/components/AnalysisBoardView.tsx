import { useCallback, useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import {
  BarChart3,
  Cpu,
  FlipVertical2,
  Minus,
  Plus,
  RotateCcw,
  Swords,
  Undo2,
} from 'lucide-react';
import { ChessBoard } from './ChessBoard';
import { EvalBar } from './EvalBar';
import { UnifiedLichessAnalyzer } from './UnifiedLichessAnalyzer';
import {
  ALL_OPENING_LINES,
  ALL_REPERTOIRES,
  findOpeningLineById,
} from '../data/openings/repertoires';
import { computeRecommendedSparringElo } from '../engine/eloCalculator';
import { analyzeLichessGameWithStockfish } from '../engine/gameAnalyzer';
import { stockfish } from '../engine/stockfishService';
import {
  formatEval,
  getPositionAtPly,
  toSpanishSan,
  uciPvToSpanishSan,
} from '../engine/chessNotation';
import { soundEngine } from '../engine/soundEngine';
import type {
  AnalyzedGameRecord,
  AppSettings,
  CoachArrow,
  ImportedGameRecord,
  PieceColor,
  PositionAnalysis,
} from '../types/chess';

interface AnalysisBoardViewProps {
  settings: AppSettings;
  externalPosition?: { fen: string; title: string; color: PieceColor; autoSparring?: boolean } | null;
  onClearExternal?: () => void;
}

export function AnalysisBoardView({
  settings,
  externalPosition,
  onClearExternal,
}: AnalysisBoardViewProps) {
  const [boardMode, setBoardMode] = useState<'analysis' | 'sparring'>('analysis');
  const [orientation, setOrientation] = useState<PieceColor>('w');
  const [playerColor, setPlayerColor] = useState<PieceColor>('w');
  const [label, setLabel] = useState('Tablero Libre · Stockfish 19 NNUE');
  const [historyFens, setHistoryFens] = useState<string[]>([new Chess().fen()]);
  const [historySans, setHistorySans] = useState<string[]>([]);
  const [historyRawSans, setHistoryRawSans] = useState<string[]>([]);
  const [lastMove, setLastMove] = useState<[string, string] | undefined>(undefined);
  const [analysis, setAnalysis] = useState<PositionAnalysis | null>(null);
  const [busy, setBusy] = useState(false);
  const [presetRepId, setPresetRepId] = useState(ALL_REPERTOIRES[0].id);
  const [fenInput, setFenInput] = useState('');
  const [fenError, setFenError] = useState<string | null>(null);
  const [analyzingBoardGame, setAnalyzingBoardGame] = useState(false);
  const [boardGameProgress, setBoardGameProgress] = useState<{ cur: number; tot: number }>({ cur: 0, tot: 1 });
  const [boardReviewRecord, setBoardReviewRecord] = useState<AnalyzedGameRecord | null>(null);

  const recommendedElo = useMemo(
    () => computeRecommendedSparringElo(settings.lichessProfile, settings.chessComProfile),
    [settings.lichessProfile, settings.chessComProfile],
  );
  // Session-only Elo: always defaults to user's live Lichess/Chess.com average on open,
  // can be tweaked freely during this session, and automatically resets next time they open!
  const [sessionSparringElo, setSessionSparringElo] = useState<number>(recommendedElo.elo);
  const [hasCustomElo, setHasCustomElo] = useState(false);

  useEffect(() => {
    if (!hasCustomElo) {
      setSessionSparringElo(recommendedElo.elo);
    }
  }, [recommendedElo.elo, hasCustomElo]);

  const currentFen = historyFens[historyFens.length - 1];

  // Accept incoming position (e.g., "Play from end of theory" button)
  useEffect(() => {
    if (!externalPosition) return;
    stockfish.newGame();
    setHistoryFens([externalPosition.fen]);
    setHistorySans([]);
    setHistoryRawSans([]);
    setLastMove(undefined);
    setOrientation(externalPosition.color);
    setPlayerColor(externalPosition.color);
    setLabel(externalPosition.title);
    setBoardMode(externalPosition.autoSparring ? 'sparring' : 'analysis');
    onClearExternal?.();
  }, [externalPosition, onClearExternal]);

  const runAnalysis = useCallback(
    async (fen: string) => {
      setBusy(true);
      try {
        const res = await stockfish.analyzePosition(fen, {
          depth: settings.analysisDepth,
          multiPv: 3,
          onProgress: (p) => setAnalysis(p),
        });
        if (res.fen === fen && res.lines.length > 0) {
          setAnalysis(res);
        }
      } catch {
        // Ignore transient stop
      } finally {
        setBusy(false);
      }
    },
    [settings.analysisDepth],
  );

  useEffect(() => {
    if (boardMode === 'analysis') {
      void runAnalysis(currentFen);
    } else {
      const c = new Chess(currentFen);
      if (!c.isGameOver() && c.turn() === playerColor) {
        void stockfish
          .analyzePosition(currentFen, { depth: 10, multiPv: 1 })
          .then((res) => {
            if (res.fen === currentFen && res.lines.length > 0) setAnalysis(res);
          })
          .catch(() => {});
      }
    }
    return () => {
      stockfish.stopCurrent();
    };
  }, [boardMode, currentFen, playerColor, runAnalysis]);

  // If in sparring mode and it's Stockfish's turn, make Stockfish play!
  useEffect(() => {
    if (boardMode !== 'sparring') return;
    const chess = new Chess(currentFen);
    if (chess.isGameOver() || chess.turn() === playerColor) return;

    let cancelled = false;
    setBusy(true);
    void stockfish.chooseBotMove(currentFen, sessionSparringElo).then((uci) => {
      if (cancelled || !uci || uci.length < 4) {
        setBusy(false);
        return;
      }
      const nextChess = new Chess(currentFen);
      try {
        const mv = nextChess.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci.length === 5 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined,
        });
        if (mv) {
          soundEngine.playMoveEvent({
            san: mv.san,
            captured: Boolean(mv.captured),
            isCheck: nextChess.inCheck(),
          });
          setHistoryFens((prev) => [...prev, nextChess.fen()]);
          setHistorySans((prev) => [...prev, toSpanishSan(mv.san)]);
          setHistoryRawSans((prev) => [...prev, mv.san]);
          setLastMove([mv.from, mv.to]);
        }
      } finally {
        setBusy(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [boardMode, currentFen, playerColor, sessionSparringElo]);

  const handleMove = (from: string, to: string, promotion?: 'q' | 'r' | 'b' | 'n') => {
    const chess = new Chess(currentFen);
    if (boardMode === 'sparring' && chess.turn() !== playerColor) return;
    try {
      const mv = chess.move({ from, to, promotion });
      if (!mv) return;
      soundEngine.playMoveEvent({
        san: mv.san,
        captured: Boolean(mv.captured),
        isCheck: chess.inCheck(),
      });
      setHistoryFens((prev) => [...prev, chess.fen()]);
      setHistorySans((prev) => [...prev, toSpanishSan(mv.san)]);
      setHistoryRawSans((prev) => [...prev, mv.san]);
      setLastMove([mv.from, mv.to]);
    } catch {
      // Strictly reject illegal moves
    }
  };

  const handleUndo = () => {
    if (historyFens.length <= 1) return;
    const drop = boardMode === 'sparring' && historyFens.length >= 3 ? 2 : 1;
    setHistoryFens((prev) => prev.slice(0, -drop));
    setHistorySans((prev) => prev.slice(0, -drop));
    setHistoryRawSans((prev) => prev.slice(0, -drop));
    setLastMove(undefined);
  };

  const handleLoadPreset = (lineId: string) => {
    const line = findOpeningLineById(lineId);
    if (!line) return;
    const pos = getPositionAtPly(line.plies, line.plies.length);
    stockfish.newGame();
    setHistoryFens([pos.fen]);
    setHistorySans([]);
    setHistoryRawSans([]);
    setLastMove(pos.lastMove);
    setOrientation(line.color);
    setPlayerColor(line.color);
    setLabel(`${line.shortName} · Posición final teórica`);
  };

  const handleLoadFen = () => {
    setFenError(null);
    const trimmed = fenInput.trim();
    if (!trimmed) return;
    try {
      const c = new Chess(trimmed);
      setHistoryFens([c.fen()]);
      setHistorySans([]);
      setHistoryRawSans([]);
      setLastMove(undefined);
      setLabel('Posición FEN personalizada');
      setFenInput('');
    } catch {
      setFenError('FEN no válido. Revisa la cadena e inténtalo de nuevo.');
    }
  };

  const chessNow = new Chess(currentFen);
  const gameStatusText = chessNow.isCheckmate()
    ? `¡Jaque mate! Ganan las ${chessNow.turn() === 'w' ? 'Negras' : 'Blancas'}.`
    : chessNow.isDraw()
      ? 'Tablas.'
      : boardMode === 'sparring'
        ? busy
          ? `Stockfish 19 (${sessionSparringElo} Elo) pensando...`
          : `Tu turno con ${playerColor === 'w' ? 'Blancas' : 'Negras'} (Sparring ${sessionSparringElo} Elo)`
        : `Stockfish 19 NNUE · Profundidad ${analysis?.depth ?? 0}/${settings.analysisDepth}`;

  const arrows: CoachArrow[] =
    boardMode === 'analysis' && analysis?.bestMove && analysis.bestMove.length >= 4
      ? [{ from: analysis.bestMove.slice(0, 2), to: analysis.bestMove.slice(2, 4), brush: 'blue' }]
      : [];

  const handleAnalyzeBoardMoves = async () => {
    if (historyRawSans.length === 0 || historyFens[0] !== new Chess().fen()) return;
    setAnalyzingBoardGame(true);
    setBoardGameProgress({ cur: 0, tot: historyRawSans.length });
    try {
      const pgnParts: string[] = [];
      for (let i = 0; i < historyRawSans.length; i++) {
        if (i % 2 === 0) pgnParts.push(`${Math.floor(i / 2) + 1}. ${historyRawSans[i]}`);
        else pgnParts.push(historyRawSans[i]);
      }
      const synthetic: ImportedGameRecord = {
        id: `board:${Date.now()}`,
        source: 'lichess',
        username: 'local',
        createdAt: Date.now(),
        speed: 'sparring',
        rated: false,
        whiteName: playerColor === 'w' ? 'Tú' : `Stockfish (${sessionSparringElo})`,
        blackName: playerColor === 'b' ? 'Tú' : `Stockfish (${sessionSparringElo})`,
        userColor: playerColor,
        result: 'draw',
        openingEco: '',
        openingName: label,
        pgn: pgnParts.join(' '),
        openingMovesSan: historyRawSans.slice(0, 24).join(' '),
        movesCount: Math.ceil(historyRawSans.length / 2),
        url: '',
      };
      const rec = await analyzeLichessGameWithStockfish(synthetic, {
        depth: 12,
        onProgress: (cur, tot) => setBoardGameProgress({ cur, tot }),
      });
      setBoardReviewRecord(rec);
    } finally {
      setAnalyzingBoardGame(false);
    }
  };

  if (boardReviewRecord) {
    return (
      <UnifiedLichessAnalyzer
        record={boardReviewRecord}
        depth={settings.analysisDepth}
        onClose={() => setBoardReviewRecord(null)}
      />
    );
  }

  return (
    <div className="w-full max-w-[940px] mx-auto px-1 pt-2 pb-24 space-y-3">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[var(--inset)] max-w-[460px] mx-auto">
        <button
          type="button"
          onClick={() => setBoardMode('analysis')}
          className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition ${
            boardMode === 'analysis'
              ? 'bg-[var(--surface)] text-[#2563EB] shadow-xs'
              : 'text-[var(--ink-70)]'
          }`}
        >
          <Cpu className="w-4 h-4" />
          Análisis Stockfish 19
        </button>
        <button
          type="button"
          onClick={() => setBoardMode('sparring')}
          className={`py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition ${
            boardMode === 'sparring'
              ? 'bg-[var(--surface)] text-[#FF6600] shadow-xs'
              : 'text-[var(--ink-70)]'
          }`}
        >
          <Swords className="w-4 h-4" />
          Sparring ({sessionSparringElo} Elo)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Board + EvalBar */}
        <div className="lg:col-span-6 space-y-2.5">
          <div className="text-center text-xs font-black text-[var(--ink-70)] truncate">{label}</div>

          <div className="flex items-stretch justify-center gap-1.5">
            <EvalBar
              scoreCp={analysis?.scoreCp ?? 0}
              mate={analysis?.mate ?? null}
              orientation={orientation}
            />
            <div className="flex-1 min-w-0 max-w-[min(calc(100%-34px),46dvh)]">
              <ChessBoard
                fen={currentFen}
                orientation={orientation}
                interactive={!chessNow.isGameOver() && (boardMode === 'analysis' || !busy)}
                lastMove={lastMove}
                arrows={arrows}
                onMove={handleMove}
                maxWidthClass="max-w-full"
              />
            </div>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[var(--banner)] text-xs font-bold text-center">
            {gameStatusText}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyFens.length <= 1}
              className="py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold inline-flex items-center justify-center gap-1 disabled:opacity-40"
            >
              <Undo2 className="w-3.5 h-3.5" />
              Atrás
            </button>
            <button
              type="button"
              onClick={() => setOrientation((o) => (o === 'w' ? 'b' : 'w'))}
              className="py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold inline-flex items-center justify-center gap-1"
            >
              <FlipVertical2 className="w-3.5 h-3.5" />
              Girar
            </button>
            <button
              type="button"
              onClick={() => {
                stockfish.newGame();
                setHistoryFens([new Chess().fen()]);
                setHistorySans([]);
                setHistoryRawSans([]);
                setLastMove(undefined);
                setLabel('Posición inicial');
              }}
              className="py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>
          {historyRawSans.length >= 2 && historyFens[0] === new Chess().fen() && (
            <button
              type="button"
              disabled={analyzingBoardGame}
              onClick={() => void handleAnalyzeBoardMoves()}
              className="w-full py-2.5 rounded-xl bg-[#1E62D0] text-white text-xs font-black inline-flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50"
            >
              <BarChart3 className="w-4 h-4" />
              {analyzingBoardGame
                ? `Analizando partida (${boardGameProgress.cur}/${boardGameProgress.tot})...`
                : 'Analizar esta partida (estilo Lichess + Repasar errores)'}
            </button>
          )}
        </div>

        {/* Right Panel: MultiPV 3 OR Dynamic Sparring Elo Selector */}
        <div className="lg:col-span-6 space-y-3">
          {boardMode === 'sparring' && (
            <div className="lotus-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-black uppercase tracking-wider text-[#FF6600]">
                    Nivel del rival (Sparring)
                  </div>
                  <div className="text-[11px] text-[var(--ink-50)]">
                    Por defecto: {recommendedElo.elo} Elo · {recommendedElo.sourceLabel}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-[var(--orange-soft)] text-[#FF6600] text-sm font-black num-t shrink-0">
                  {sessionSparringElo} Elo
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHasCustomElo(true);
                    setSessionSparringElo((e) => Math.max(800, e - 100));
                  }}
                  className="w-8 h-8 rounded-xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] shrink-0"
                  aria-label="Bajar 100 Elo"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min="800"
                  max="2600"
                  step="50"
                  value={sessionSparringElo}
                  onChange={(e) => {
                    setHasCustomElo(true);
                    setSessionSparringElo(Number(e.target.value));
                  }}
                  className="flex-1 accent-[#FF6600]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setHasCustomElo(true);
                    setSessionSparringElo((e) => Math.min(2600, e + 100));
                  }}
                  className="w-8 h-8 rounded-xl bg-[var(--inset)] flex items-center justify-center text-[var(--ink)] shrink-0"
                  aria-label="Subir 100 Elo"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {hasCustomElo && sessionSparringElo !== recommendedElo.elo && (
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-[var(--ink-50)]">
                    Ajuste temporal solo para esta sesión
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setHasCustomElo(false);
                      setSessionSparringElo(recommendedElo.elo);
                    }}
                    className="font-black text-[#FF6600] hover:underline shrink-0"
                  >
                    Restablecer ({recommendedElo.elo})
                  </button>
                </div>
              )}
            </div>
          )}

          {boardMode === 'analysis' && (
            <div className="lotus-card rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#2563EB]">
                  Top 3 líneas · Stockfish 19 NNUE
                </span>
                <span className="text-[11px] font-bold text-[var(--ink-50)] num-t">
                  {busy ? 'Calculando...' : `d${analysis?.depth ?? settings.analysisDepth}`}
                </span>
              </div>

              {analysis?.lines && analysis.lines.length > 0 ? (
                analysis.lines.map((line) => {
                  const sans = uciPvToSpanishSan(currentFen, line.pv, 8);
                  const evalStr = formatEval(line.scoreCp, line.mate);
                  const isWhite = line.mate !== null ? line.mate > 0 : line.scoreCp >= 0;
                  const firstUci = line.pv[0];
                  return (
                    <button
                      key={line.multipv}
                      type="button"
                      onClick={() => {
                        if (firstUci && firstUci.length >= 4) {
                          handleMove(
                            firstUci.slice(0, 2),
                            firstUci.slice(2, 4),
                            firstUci.length === 5
                              ? (firstUci[4] as 'q' | 'r' | 'b' | 'n')
                              : undefined,
                          );
                        }
                      }}
                      className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] transition text-xs"
                    >
                      <span
                        className={`px-2 py-0.5 rounded font-black num-t shrink-0 ${
                          isWhite
                            ? 'bg-[#f5f2ec] text-[#111820] border border-[var(--border)]'
                            : 'bg-[#1e242b] text-[#f6f4f1]'
                        }`}
                      >
                        {evalStr}
                      </span>
                      <span className="font-semibold truncate">{sans.join(' ')}</span>
                    </button>
                  );
                })
              ) : (
                <div className="text-xs text-[var(--ink-50)] py-2">
                  Iniciando motor Stockfish 19 WASM...
                </div>
              )}
            </div>
          )}

          {/* Quick-load end-of-theory positions from ANY of the 6 openings (60 lines!) */}
          <div className="lotus-card rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#FF6600]">
                Cargar fin de teoría ({ALL_OPENING_LINES.length} líneas)
              </span>
              <select
                value={presetRepId}
                onChange={(e) => setPresetRepId(e.target.value)}
                className="px-2 py-1 rounded-lg bg-[var(--inset)] text-xs font-bold"
              >
                {ALL_REPERTOIRES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {(ALL_REPERTOIRES.find((r) => r.id === presetRepId) ?? ALL_REPERTOIRES[0]).lines.map((line) => (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => handleLoadPreset(line.id)}
                  className="text-left px-3 py-2 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] transition text-xs font-bold truncate"
                >
                  <span className="text-[#C6283B] mr-1">{line.eco}</span>
                  {line.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Custom FEN loader */}
          <div className="lotus-card rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black uppercase tracking-wider text-[var(--ink-50)]">
              Cargar posición FEN determinista
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={fenInput}
                onChange={(e) => setFenInput(e.target.value)}
                placeholder="Pega un FEN válido..."
                className="flex-1 px-3 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs focus:outline-none focus:border-[#FF6600]"
              />
              <button
                type="button"
                onClick={handleLoadFen}
                className="px-3.5 py-2 rounded-xl lotus-btn-orange text-xs font-black shrink-0"
              >
                Cargar
              </button>
            </div>
            {fenError && <p className="text-xs font-semibold text-[#E53935]">{fenError}</p>}
            {historySans.length > 0 && (
              <div className="text-[11px] text-[var(--ink-50)] pt-1">
                Jugadas: <span className="font-semibold text-[var(--ink-70)]">{historySans.join(' ')}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
