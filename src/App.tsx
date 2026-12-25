import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Cpu,
  Flame,
  Home,
  Moon,
  Settings,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DailyWorkoutView } from './components/DailyWorkoutView';
import { OpeningsPathView } from './components/OpeningsPathView';
import { OpeningTrainerView } from './components/OpeningTrainerView';
import { EndgamesView } from './components/EndgamesView';
import { AnalysisBoardView } from './components/AnalysisBoardView';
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

type TabId = 'home' | 'openings' | 'endgames' | 'analysis' | 'settings';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [progressMap, setProgressMap] = useState<Map<string, ChunkProgress>>(new Map());
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);

  const [trainerSession, setTrainerSession] = useState<{
    line: OpeningLine;
    chunk: TheoryChunk;
    mode: 'briefing' | 'study' | 'drill';
  } | null>(null);

  // Global Lotus Mastery Review / Rank Test session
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
    (line: OpeningLine, chunk: TheoryChunk, mode: 'briefing' | 'study' | 'drill' = 'drill') => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTrainerSession({ line, chunk, mode });
    },
    [],
  );

  const handleLaunchSparring = useCallback((fen: string, title: string, color: PieceColor) => {
    speechNarrator.stop();
    setTrainerSession(null);
    setExternalAnalysisPos({ fen, title, color, autoSparring: true });
    setActiveTab('analysis');
  }, []);

  const handleLaunchMasterySession = useCallback(
    (kind: 'mastery' | 'rank_test') => {
      const now = Date.now();
      const sources: Array<{ line: OpeningLine; startPly: number; endPly: number }> = [];
      const involvedChunkIds: string[] = [];

      // Prioritize practiced / decayed chunks; if none practiced yet, pull from first 2 Caro-Kann lines!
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

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--page)] text-[var(--ink)] transition-colors duration-200">
      {/* Compact Sticky Lotus Header */}
      <header className="sticky top-0 z-30 bg-[var(--page)]/92 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[960px] mx-auto px-3 h-12 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              speechNarrator.stop();
              setTrainerSession(null);
              setActiveTab('home');
            }}
            className="flex items-center gap-2 focus:outline-none"
          >
            <div className="w-7 h-7 rounded-xl lotus-btn-orange flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
                <path d="M12 3c1.8 3.2 1.8 6.8 0 10-1.8-3.2-1.8-6.8 0-10zm0 10c-3-1.2-5.4-3.4-6.4-6.2 2.8.8 5 3 6.4 6.2zm0 0c3-1.2 5.4-3.4 6.4-6.2-2.8.8-5 3-6.4 6.2zm0 1.2c-2.6.8-5.6.4-8-1.2 1.4 2.8 4.4 4.4 8 4.4s6.6-1.6 8-4.4c-2.4 1.6-5.4 2-8 1.2z" />
              </svg>
            </div>
            <span className="text-base font-black tracking-tight">ChessOpennings</span>
          </button>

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
              onClick={() => {
                const next = !settings.voiceNarrationEnabled;
                if (!next) speechNarrator.stop();
                void handleUpdateSettings({ voiceNarrationEnabled: next });
              }}
              title="Activar/desactivar narración por voz"
              className={`p-1.5 rounded-full border transition ${
                settings.voiceNarrationEnabled
                  ? 'bg-[var(--orange-soft)] border-transparent text-[#FF6600]'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-50)]'
              }`}
            >
              {settings.voiceNarrationEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                void handleUpdateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
              }
              title="Cambiar tema claro/oscuro"
              className="p-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--ink-70)] hover:text-[var(--ink)] transition"
            >
              {settings.theme === 'light' ? (
                <Moon className="w-3.5 h-3.5" />
              ) : (
                <Sun className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {trainerSession ? (
          <OpeningTrainerView
            line={trainerSession.line}
            initialChunk={trainerSession.chunk}
            initialMode={trainerSession.mode}
            existingProgress={progressMap.get(trainerSession.chunk.id)}
            settings={settings}
            onExit={() => setTrainerSession(null)}
            onProgressUpdated={refreshData}
            onStreakUpdated={setSettings}
            onLaunchSparring={handleLaunchSparring}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <DailyWorkoutView
                settings={settings}
                progressMap={progressMap}
                mistakes={mistakes}
                onStartDrill={handleOpenTrainer}
                onLaunchMasterySession={handleLaunchMasterySession}
                onGoToOpenings={() => setActiveTab('openings')}
                onGoToEndgames={() => setActiveTab('endgames')}
              />
            )}

            {activeTab === 'openings' && (
              <OpeningsPathView
                settings={settings}
                progressMap={progressMap}
                onOpenTrainer={handleOpenTrainer}
                onLaunchMasterySession={handleLaunchMasterySession}
              />
            )}

            {activeTab === 'endgames' && <EndgamesView settings={settings} />}

            {activeTab === 'analysis' && (
              <AnalysisBoardView
                settings={settings}
                externalPosition={externalAnalysisPos}
                onClearExternal={() => setExternalAnalysisPos(null)}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onProgressReset={async () => {
                  const s = await loadSettings();
                  setSettings(s);
                  await refreshData();
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Global Lotus Mastery Review / Rank Test Modal */}
      {globalQuiz && (
        <RandomQuizModal
          title={globalQuiz.title}
          subtitle={globalQuiz.subtitle}
          items={globalQuiz.items}
          isRankTest={globalQuiz.kind === 'rank_test'}
          settings={settings}
          onFinish={handleGlobalQuizFinish}
          onCancel={() => setGlobalQuiz(null)}
        />
      )}

      {/* Lotus 5-Tab Bottom Navigation Bar */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--border)] pb-safe">
        <div className="max-w-[680px] mx-auto grid grid-cols-5 h-14">
          {(
            [
              { id: 'home', label: 'Entreno', icon: Home },
              { id: 'openings', label: 'Aperturas', icon: BookOpen },
              { id: 'endgames', label: 'Finales', icon: Trophy },
              { id: 'analysis', label: 'Stockfish', icon: Cpu },
              { id: 'settings', label: 'Ajustes', icon: Settings },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = !trainerSession && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  speechNarrator.stop();
                  setTrainerSession(null);
                  setActiveTab(item.id);
                }}
                className={`flex flex-col items-center justify-center gap-0.5 transition ${
                  active ? 'text-[#FF6600]' : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                <span className={`text-[10px] ${active ? 'font-bold' : 'font-medium'}`}>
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
