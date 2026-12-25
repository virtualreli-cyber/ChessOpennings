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
  listUnresolvedMistakes,
  loadAllChunkProgress,
  loadSettings,
  saveSettings,
} from './db/database';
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

  // Active opening trainer session overlay
  const [trainerSession, setTrainerSession] = useState<{
    line: OpeningLine;
    chunk: TheoryChunk;
    mode: 'briefing' | 'study' | 'drill';
  } | null>(null);

  // External hand-off to Stockfish Analysis / Sparring tab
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
                onGoToOpenings={() => setActiveTab('openings')}
                onGoToEndgames={() => setActiveTab('endgames')}
              />
            )}

            {activeTab === 'openings' && (
              <OpeningsPathView
                settings={settings}
                progressMap={progressMap}
                onOpenTrainer={handleOpenTrainer}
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
