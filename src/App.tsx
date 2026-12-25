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
import {
  buildRandomQuizItems,
  RandomQuizModal,
  type QuizPositionItem,
} from './components/RandomQuizModal';
import { CARO_KANN_LINES, findChunkById } from './data/openings/caroKann';
import {
  listUnresolvedMistakes,
  loadAllChunkProgress,
  loadSettings,
  saveSettings,
  touchDailyStreak,
  upsertChunkProgress,
} from './db/database';
import { computeEffectiveMastery, computeNextSm2Progress } from './engine/srsEngine';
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
  const [inCaroKannCourse, setInCaroKannCourse] = useState<{ active: boolean; lineId?: string }>({
    active: false,
  });
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [progressMap, setProgressMap] = useState<Map<string, ChunkProgress>>(new Map());
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);

  const [trainerSession, setTrainerSession] = useState<{
    line: OpeningLine;
    chunk: TheoryChunk;
    openExplanations?: boolean;
  } | null>(null);

  const [globalQuiz, setGlobalQuiz] = useState<{
    kind: 'mastery' | 'rank_test';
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
      setTrainerSession({ line, chunk, openExplanations });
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
    (kind: 'mastery' | 'rank_test') => {
      const now = Date.now();
      const sources: Array<{ line: OpeningLine; startPly: number; endPly: number }> = [];
      const involvedChunkIds: string[] = [];

      const practiced = Array.from(progressMap.values()).sort((a, b) => {
        const ea = computeEffectiveMastery(a, now);
        const eb = computeEffectiveMastery(b, now);
        return ea.steps - eb.steps;
      });

      if (practiced.length > 0) {
        for (const p of practiced.slice(0, 6)) {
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
        for (const line of CARO_KANN_LINES.slice(0, 2)) {
          const c = line.chunks[0];
          sources.push({ line, startPly: c.startPly, endPly: c.endPly });
          involvedChunkIds.push(c.id);
        }
      }

      const maxCount = kind === 'rank_test' ? 12 : 8;
      const items = buildRandomQuizItems(sources, maxCount);

      setGlobalQuiz({
        kind,
        title: kind === 'rank_test' ? 'Test de Rango · Caro-Kann' : 'Mejora tu dominio',
        subtitle:
          kind === 'rank_test'
            ? 'Posiciones aleatorias de tus variantes'
            : 'Repaso espaciado para subir tu dominio X/10',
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

  // Show full-screen zero-scroll Opening Trainer when active
  if (trainerSession) {
    return (
      <OpeningTrainerView
        openingName="Defensa Caro-Kann"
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

  const showingCaroCourse = mainTab === 'learn' && learnSubTab === 'openings' && inCaroKannCourse.active && !settingsOpen;

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--page)] text-[var(--ink)] transition-colors duration-200">
      {/* Exact Lotus Chess Top Header: Brand / "< Caro-Kann" | Flame Streak + Theme + Profile */}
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
          ) : showingCaroCourse ? (
            <button
              type="button"
              onClick={() => setInCaroKannCourse({ active: false })}
              className="flex items-center gap-1.5 font-black text-base"
            >
              <ArrowLeft className="w-5 h-5" />
              Caro-Kann
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMainTab('learn');
                setLearnSubTab('openings');
                setInCaroKannCourse({ active: false });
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

          <div className="flex items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--orange-soft)] text-[#FF6600] text-xs font-black num-t"
              title="Racha diaria"
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              {settings.dailyStreak}
            </span>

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

        {/* Exact Lotus Top Sub-Tabs under "Aprender" when on home shelf: Entreno | Aperturas | Finales */}
        {!settingsOpen && mainTab === 'learn' && !showingCaroCourse && (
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

      {/* Main Content Area */}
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
              onLaunchMasterySession={handleLaunchMasterySession}
              onGoToOpenings={() => {
                setLearnSubTab('openings');
                setInCaroKannCourse({ active: true });
              }}
              onGoToEndgames={() => setLearnSubTab('endgames')}
            />
          ) : learnSubTab === 'openings' ? (
            inCaroKannCourse.active ? (
              <OpeningsPathView
                settings={settings}
                progressMap={progressMap}
                initialSelectedLineId={inCaroKannCourse.lineId}
                onBackToShelf={() => setInCaroKannCourse({ active: false })}
                onOpenTrainer={handleOpenTrainer}
                onLaunchMasterySession={handleLaunchMasterySession}
              />
            ) : (
              <OpeningsHomeView
                progressMap={progressMap}
                onOpenCaroKannCourse={(lineId) =>
                  setInCaroKannCourse({ active: true, lineId })
                }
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

      {/* Global Lotus Mastery Review / Rank Test Modal */}
      {globalQuiz && (
        <RandomQuizModal
          openingName="Defensa Caro-Kann"
          title={globalQuiz.title}
          subtitle={globalQuiz.subtitle}
          items={globalQuiz.items}
          isRankTest={globalQuiz.kind === 'rank_test'}
          settings={settings}
          onFinish={handleGlobalQuizFinish}
          onCancel={() => setGlobalQuiz(null)}
        />
      )}

      {/* Exact Lotus Floating Capsule Bottom Navigation Bar (Aprender | Analizar | Puzzles) */}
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
