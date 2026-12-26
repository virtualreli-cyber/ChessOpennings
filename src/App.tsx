import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Flame,
  Moon,
  Puzzle,
  Sun,
  User,
} from 'lucide-react';
import { DailyWorkoutView } from './components/DailyWorkoutView';
import { OpeningsHomeView } from './components/OpeningsHomeView';
import { OpeningsPathView } from './components/OpeningsPathView';
import { OpeningTrainerView } from './components/OpeningTrainerView';
import { EndgamesView } from './components/EndgamesView';
import { LichessPuzzlesView } from './components/LichessPuzzlesView';
import { LichessAnalysisView } from './components/LichessAnalysisView';
import { SettingsView } from './components/SettingsView';
import { StreakStatsModal } from './components/StreakStatsModal';
import {
  buildRandomQuizItems,
  RandomQuizModal,
  type QuizPositionItem,
} from './components/RandomQuizModal';
import {
  ALL_OPENING_LINES,
  ALL_REPERTOIRES,
  findChunkById,
  findRepertoireById,
} from './data/openings/repertoires';
import {
  listUnresolvedMistakes,
  loadAllChunkProgress,
  loadSettings,
  saveSettings,
  touchDailyStreak,
  upsertChunkProgress,
} from './db/database';
import {
  computeDynamicFlashcardCount,
  computeEffectiveMastery,
  computeGlobalPositionStats,
  computeNextSm2Progress,
  computeRepertoirePositionStats,
} from './engine/srsEngine';
import { soundEngine } from './engine/soundEngine';
import { speechNarrator } from './engine/speechNarrator';
import {
  DEFAULT_SETTINGS,
  type AppSettings,
  type ChunkProgress,
  type MistakeRecord,
  type OpeningLine,
  type PieceColor,
  type TheoryChunk,
} from './types/chess';

type MainTab = 'learn' | 'analyze' | 'puzzles';
type LearnSubTab = 'workout' | 'openings' | 'endgames';

export function App() {
  const [mainTab, setMainTab] = useState<MainTab>('learn');
  const [learnSubTab, setLearnSubTab] = useState<LearnSubTab>('openings');
  const [activeRepertoireId, setActiveRepertoireId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [progressMap, setProgressMap] = useState<Map<string, ChunkProgress>>(new Map());
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);

  const [trainerSession, setTrainerSession] = useState<{
    openingName: string;
    line: OpeningLine;
    chunk: TheoryChunk;
    openExplanations?: boolean;
  } | null>(null);

  const [globalQuiz, setGlobalQuiz] = useState<{
    kind: 'mastery' | 'rank_test';
    openingName: string;
    title: string;
    subtitle: string;
    items: QuizPositionItem[];
    involvedChunkIds: string[];
  } | null>(null);

  const [externalAnalysisPos, setExternalAnalysisPos] = useState<{
    fen: string;
    title: string;
    color: PieceColor;
    autoSparring?: boolean;
  } | null>(null);

  const syncRuntimePreferences = (s: AppSettings) => {
    document.documentElement.setAttribute('data-theme', s.theme);
    soundEngine.enabled = s.soundEnabled;
    speechNarrator.enabled = s.voiceNarrationEnabled;
    speechNarrator.rate = s.voiceRate;
    speechNarrator.pitch = s.voicePitch ?? 1.0;
    speechNarrator.preferredVoiceURI = s.voiceURI ?? null;
  };

  const refreshData = useCallback(async () => {
    try {
      const [progressList, mistakeList] = await Promise.all([
        loadAllChunkProgress(),
        listUnresolvedMistakes(20),
      ]);
      const map = new Map<string, ChunkProgress>();
      for (const p of progressList) map.set(p.chunkId, p);
      setProgressMap(map);
      setMistakes(mistakeList);
    } catch {
      // Ignore storage edge cases
    }
  }, []);

  useEffect(() => {
    void loadSettings().then((s) => {
      setSettings(s);
      syncRuntimePreferences(s);
    });
    void refreshData();
  }, [refreshData]);

  const handleUpdateSettings = useCallback(async (partial: Partial<AppSettings>) => {
    const next = await saveSettings(partial);
    setSettings(next);
    syncRuntimePreferences(next);
  }, []);

  const handleOpenTrainer = useCallback(
    (line: OpeningLine, chunk: TheoryChunk, openExplanations = false) => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      const repName = findRepertoireById(line.repertoireId)?.name ?? 'Apertura';
      setTrainerSession({ openingName: repName, line, chunk, openExplanations });
    },
    [],
  );

  const handleLaunchSparring = useCallback((fen: string, title: string, color: PieceColor) => {
    speechNarrator.stop();
    setTrainerSession(null);
    setSettingsOpen(false);
    setExternalAnalysisPos({ fen, title, color, autoSparring: true });
    setMainTab('analyze');
  }, []);

  const handleLaunchMasterySession = useCallback(
    (kind: 'mastery' | 'rank_test', filterRepertoireId?: string) => {
      const now = Date.now();
      const targetRep = filterRepertoireId ? findRepertoireById(filterRepertoireId) : undefined;
      const sources: Array<{ line: OpeningLine; startPly: number; endPly: number }> = [];
      const involvedChunkIds: string[] = [];

      const practiced = Array.from(progressMap.values())
        .filter((p) => !filterRepertoireId || p.repertoireId === filterRepertoireId)
        .sort((a, b) => {
          const ea = computeEffectiveMastery(a, now);
          const eb = computeEffectiveMastery(b, now);
          if (ea.needsReview !== eb.needsReview) return ea.needsReview ? -1 : 1;
          return ea.steps - eb.steps;
        });

      const posStats = targetRep
        ? computeRepertoirePositionStats(targetRep, progressMap, now)
        : computeGlobalPositionStats(ALL_REPERTOIRES, progressMap, now);
      const dynamic = computeDynamicFlashcardCount(posStats.learnedPositions);

      if (practiced.length > 0) {
        for (const p of practiced) {
          const found = findChunkById(p.chunkId);
          if (found) {
            sources.push({
              line: found.line,
              startPly: found.chunk.startPly,
              endPly: found.chunk.endPly,
            });
            involvedChunkIds.push(found.chunk.id);
          }
        }
      } else {
        const seedLines = targetRep ? targetRep.lines.slice(0, 3) : ALL_OPENING_LINES.slice(0, 3);
        for (const line of seedLines) {
          const c = line.chunks[0];
          sources.push({ line, startPly: c.startPly, endPly: c.endPly });
          involvedChunkIds.push(c.id);
        }
      }

      const maxCount =
        kind === 'rank_test' ? Math.max(12, dynamic.targetCount) : dynamic.targetCount;
      const items = buildRandomQuizItems(sources, maxCount);
      const openingLabel = targetRep?.name ?? 'Repertorio General';

      setGlobalQuiz({
        kind,
        openingName: openingLabel,
        title: kind === 'rank_test' ? `Test de Rango · ${openingLabel}` : 'Mejora tu dominio',
        subtitle:
          kind === 'rank_test'
            ? `${items.length} posiciones aleatorias de tus variantes`
            : `${items.length} flashcards (${posStats.learnedPositions > 0 ? `~${dynamic.pctOfLearned}% de tus ${posStats.learnedPositions} posiciones` : 'sesión inicial'})`,
        items,
        involvedChunkIds,
      });
    },
    [progressMap],
  );

  const handleGlobalQuizFinish = async (stats: { mistakesCount: number }) => {
    if (!globalQuiz) return;
    const perChunkMistakes = Math.round(
      stats.mistakesCount / Math.max(1, globalQuiz.involvedChunkIds.length),
    );
    for (const chunkId of globalQuiz.involvedChunkIds) {
      const found = findChunkById(chunkId);
      if (!found) continue;
      const nextProg = computeNextSm2Progress({
        previous: progressMap.get(chunkId),
        chunkId,
        lineId: found.line.id,
        repertoireId: found.line.repertoireId,
        mistakesInSession: perChunkMistakes,
      });
      await upsertChunkProgress(nextProg);
    }
    await refreshData();
    const updated = await touchDailyStreak(true);
    setSettings(updated);
    setGlobalQuiz(null);
  };

  if (trainerSession) {
    return (
      <OpeningTrainerView
        openingName={trainerSession.openingName}
        line={trainerSession.line}
        initialChunk={trainerSession.chunk}
        initialOpenExplanations={trainerSession.openExplanations}
        existingProgress={progressMap.get(trainerSession.chunk.id)}
        settings={settings}
        onExit={() => setTrainerSession(null)}
        onProgressUpdated={refreshData}
        onStreakUpdated={setSettings}
        onLaunchSparring={handleLaunchSparring}
      />
    );
  }

  const activeRepertoire = activeRepertoireId ? findRepertoireById(activeRepertoireId) : undefined;
  const showingCourse =
    mainTab === 'learn' && learnSubTab === 'openings' && Boolean(activeRepertoire) && !settingsOpen;

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--page)] text-[var(--ink)] transition-colors duration-200">
      <header className="sticky top-0 z-30 bg-[var(--page)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[680px] mx-auto px-3 h-12 flex items-center justify-between">
          {settingsOpen ? (
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="flex items-center gap-1.5 font-black text-sm"
            >
              <ArrowLeft className="w-5 h-5" />
              Ajustes y Voces
            </button>
          ) : showingCourse && activeRepertoire ? (
            <button
              type="button"
              onClick={() => setActiveRepertoireId(null)}
              className="flex items-center gap-1.5 font-black text-base truncate"
            >
              <ArrowLeft className="w-5 h-5 shrink-0" />
              <span className="truncate">{activeRepertoire.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMainTab('learn');
                setLearnSubTab('openings');
                setActiveRepertoireId(null);
              }}
              className="flex items-center gap-2 focus:outline-none"
            >
              <div className="w-7 h-7 rounded-xl lotus-btn-orange flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
                  <path d="M12 3c1.8 3.2 1.8 6.8 0 10-1.8-3.2-1.8-6.8 0-10zm0 10c-3-1.2-5.4-3.4-6.4-6.2 2.8.8 5 3 6.4 6.2zm0 0c3-1.2 5.4-3.4 6.4-6.2-2.8.8-5 3-6.4 6.2zm0 1.2c-2.6.8-5.6.4-8-1.2 1.4 2.8 4.4 4.4 8 4.4s6.6-1.6 8-4.4c-2.4 1.6-5.4 2-8 1.2z" />
                </svg>
              </div>
              <span className="text-lg font-black tracking-tight">ChessOpennings</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-xs font-black num-t hover:brightness-95 active:scale-95 transition"
              title="Ver racha y estadísticas"
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              {settings.dailyStreak}
            </button>

            <button
              type="button"
              onClick={() =>
                void handleUpdateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
              }
              title="Cambiar tema claro/oscuro"
              className="w-8 h-8 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--ink-70)]"
            >
              {settings.theme === 'light' ? (
                <Moon className="w-3.5 h-3.5" />
              ) : (
                <Sun className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              title="Perfil, voces y ajustes"
              className={`w-8 h-8 rounded-full flex items-center justify-center border transition ${
                settingsOpen
                  ? 'bg-[#FF6600] text-white border-transparent'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
              }`}
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!settingsOpen && mainTab === 'learn' && !showingCourse && (
          <div className="max-w-[680px] mx-auto grid grid-cols-3 px-2">
            {(
              [
                { id: 'workout', label: 'Entreno' },
                { id: 'openings', label: 'Aperturas' },
                { id: 'endgames', label: 'Finales' },
              ] as const
            ).map((t) => {
              const active = learnSubTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLearnSubTab(t.id)}
                  className={`py-2.5 text-xs sm:text-sm font-black border-b-2 transition ${
                    active
                      ? 'border-[var(--ink)] text-[var(--ink)]'
                      : 'border-transparent text-[var(--ink-50)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main className="flex-1">
        {settingsOpen ? (
          <SettingsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onProgressReset={async () => {
              const s = await loadSettings();
              setSettings(s);
              await refreshData();
            }}
          />
        ) : mainTab === 'learn' ? (
          learnSubTab === 'workout' ? (
            <DailyWorkoutView
              settings={settings}
              progressMap={progressMap}
              mistakes={mistakes}
              onStartDrill={(line, chunk, mode) =>
                handleOpenTrainer(line, chunk, mode === 'briefing' || mode === 'study')
              }
              onLaunchMasterySession={(kind) => handleLaunchMasterySession(kind)}
              onGoToOpenings={() => {
                setLearnSubTab('openings');
                setActiveRepertoireId(null);
              }}
              onGoToEndgames={() => setLearnSubTab('endgames')}
            />
          ) : learnSubTab === 'openings' ? (
            activeRepertoire ? (
              <OpeningsPathView
                repertoire={activeRepertoire}
                progressMap={progressMap}
                onOpenTrainer={handleOpenTrainer}
                onLaunchMasterySession={(kind, repId) => handleLaunchMasterySession(kind, repId)}
              />
            ) : (
              <OpeningsHomeView
                progressMap={progressMap}
                onOpenRepertoire={(repId) => {
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  setActiveRepertoireId(repId);
                }}
                onLaunchQuickMastery={() => handleLaunchMasterySession('mastery')}
              />
            )
          ) : (
            <EndgamesView settings={settings} />
          )
        ) : mainTab === 'analyze' ? (
          <LichessAnalysisView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            externalPosition={externalAnalysisPos}
            onClearExternal={() => setExternalAnalysisPos(null)}
          />
        ) : (
          <LichessPuzzlesView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
      </main>

      {statsOpen && (
        <StreakStatsModal
          settings={settings}
          progressMap={progressMap}
          mistakes={mistakes}
          onOpenRepertoire={(repId) => {
            setSettingsOpen(false);
            setMainTab('learn');
            setLearnSubTab('openings');
            setActiveRepertoireId(repId);
          }}
          onClose={() => setStatsOpen(false)}
        />
      )}

      {globalQuiz && (
        <RandomQuizModal
          openingName={globalQuiz.openingName}
          title={globalQuiz.title}
          subtitle={globalQuiz.subtitle}
          items={globalQuiz.items}
          isRankTest={globalQuiz.kind === 'rank_test'}
          settings={settings}
          onFinish={handleGlobalQuizFinish}
          onCancel={() => setGlobalQuiz(null)}
        />
      )}

      <nav className="fixed bottom-3 inset-x-0 z-40 pointer-events-none px-4 pb-safe">
        <div className="max-w-[360px] mx-auto pointer-events-auto rounded-full bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border-strong)] shadow-xl grid grid-cols-3 p-1">
          {(
            [
              { id: 'learn', label: 'Aprender', icon: BookOpen },
              { id: 'analyze', label: 'Analizar', icon: BarChart3 },
              { id: 'puzzles', label: 'Puzzles', icon: Puzzle },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = !settingsOpen && mainTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  setSettingsOpen(false);
                  setMainTab(item.id);
                }}
                className={`py-1.5 px-2 rounded-full flex flex-col items-center justify-center gap-0.5 transition ${
                  active
                    ? 'bg-[var(--orange-soft)] text-[#FF6600]'
                    : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={active ? 2.5 : 2} />
                <span className={`text-[10px] leading-none ${active ? 'font-black' : 'font-semibold'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
