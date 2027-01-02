import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Compass,
  Flame,
  Moon,
  Puzzle,
  Sun,
  User,
  WifiOff,
} from 'lucide-react';
import { OpeningsHomeView } from './components/OpeningsHomeView';
import {
  buildRandomQuizItems,
  hydrateQuizItemFromRef,
  loadRecentMasteryPositionList,
  recordRecentMasteryPositionIds,
  type QuizPositionItem,
  type QuizPositionPriority,
  type QuizProgressSnapshot,
} from './engine/quizBuilder';
import {
  ALL_OPENING_LINES,
  findRepertoireById,
} from './data/openings/repertoires';
import {
  deleteCustomLine,
  deleteQuizSession,
  listCustomLines,
  listSavedQuizSessions,
  listUnresolvedMistakes,
  loadAllChunkProgress,
  loadSavedQuizSession,
  loadSettings,
  saveQuizSession,
  saveSettings,
  touchDailyStreak,
  upsertChunkProgress,
  upsertCustomLine,
} from './db/database';
import {
  buildAllRepertoiresWithCustomLines,
  buildRepertoireWithCustomLines,
  buildScratchRepertoire,
  findAnyChunkById,
  findAnyOpeningLineById,
  hydrateCustomUserLine,
  inheritCatalogNarrations,
} from './engine/customLines';
import { narrateCustomLineWithGemini } from './services/geminiNarratorService';
import {
  computeDynamicFlashcardCount,
  computeEffectiveMastery,
  computeGlobalPositionStats,
  computeNextSm2Progress,
  computeRepertoirePositionStats,
  formatDayKey,
} from './engine/srsEngine';
import { soundEngine } from './engine/soundEngine';
import { speechNarrator } from './engine/speechNarrator';
import { initBackNavigationGuard, setRootBackHandler } from './engine/backNavigation';
import {
  DEFAULT_SETTINGS,
  resolveAiProvider,
  type AppSettings,
  type ChunkProgress,
  type MistakeRecord,
  type OpeningLine,
  type PieceColor,
  type SavedQuizSession,
  type TheoryChunk,
  type UserCustomLine,
} from './types/chess';

// Code-split every secondary view & course so initial load only parses the Openings home screen
const DailyWorkoutView = lazy(() =>
  import('./components/DailyWorkoutView').then((m) => ({ default: m.DailyWorkoutView })),
);
const FundamentalsView = lazy(() =>
  import('./components/FundamentalsView').then((m) => ({ default: m.FundamentalsView })),
);
const OpeningsPathView = lazy(() =>
  import('./components/OpeningsPathView').then((m) => ({ default: m.OpeningsPathView })),
);
const OpeningTrainerView = lazy(() =>
  import('./components/OpeningTrainerView').then((m) => ({ default: m.OpeningTrainerView })),
);
const PawnStructuresView = lazy(() =>
  import('./components/PawnStructuresView').then((m) => ({ default: m.PawnStructuresView })),
);
const EndgamesView = lazy(() =>
  import('./components/EndgamesView').then((m) => ({ default: m.EndgamesView })),
);
const VisualizationView = lazy(() =>
  import('./components/VisualizationView').then((m) => ({ default: m.VisualizationView })),
);
const LichessPuzzlesView = lazy(() =>
  import('./components/LichessPuzzlesView').then((m) => ({ default: m.LichessPuzzlesView })),
);
const LichessAnalysisView = lazy(() =>
  import('./components/LichessAnalysisView').then((m) => ({ default: m.LichessAnalysisView })),
);
const MyGameView = lazy(() =>
  import('./components/MyGameView').then((m) => ({ default: m.MyGameView })),
);
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView })),
);
const StreakStatsModal = lazy(() =>
  import('./components/StreakStatsModal').then((m) => ({ default: m.StreakStatsModal })),
);
const RandomQuizModal = lazy(() =>
  import('./components/RandomQuizModal').then((m) => ({ default: m.RandomQuizModal })),
);

function ViewFallback() {
  return (
    <div className="max-w-[680px] mx-auto px-4 py-12 flex flex-col items-center justify-center gap-3 text-[var(--ink-50)]">
      <div className="w-8 h-8 rounded-full border-[3px] border-[#FF6600]/25 border-t-[#FF6600] animate-spin" />
      <span className="text-xs font-bold">Cargando…</span>
    </div>
  );
}

type MainTab = 'learn' | 'mygame' | 'analyze' | 'puzzles';
type LearnSubTab = 'fundamentals' | 'openings' | 'pawns' | 'endgames' | 'visualization' | 'workout';

export function App() {
  const [mainTab, setMainTab] = useState<MainTab>('learn');
  const [learnSubTab, setLearnSubTab] = useState<LearnSubTab>('openings');
  const [activeRepertoireId, setActiveRepertoireId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [backHomeToast, setBackHomeToast] = useState(false);
  const backToastTimerRef = useRef<number | null>(null);

  // Phase 4 (Firebase Auth + Cloud Sync) & Phase 5 (Offline state)
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );
  const [cloudSyncing, setCloudSyncing] = useState(false);
  const [lastCloudSyncAt, setLastCloudSyncAt] = useState<number | null>(null);
  const [cloudSyncError, setCloudSyncError] = useState<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [progressMap, setProgressMap] = useState<Map<string, ChunkProgress>>(new Map());
  const [mistakes, setMistakes] = useState<MistakeRecord[]>([]);
  const [savedQuizMap, setSavedQuizMap] = useState<Map<string, SavedQuizSession>>(new Map());
  const [customLines, setCustomLines] = useState<UserCustomLine[]>([]);

  const [trainerSession, setTrainerSession] = useState<{
    openingName: string;
    line: OpeningLine;
    chunk: TheoryChunk;
    openExplanations?: boolean;
  } | null>(null);

  const [globalQuiz, setGlobalQuiz] = useState<{
    sessionNonce: number;
    scopeKey: string;
    filterRepertoireId?: string;
    kind: 'mastery' | 'rank_test';
    openingName: string;
    title: string;
    subtitle: string;
    items: QuizPositionItem[];
    involvedChunkIds: string[];
    resumedFromSaved: boolean;
    initialProgress?: {
      errorIds: string[];
      doubtIds: string[];
      correctCount: number;
      totalAttempts: number;
      totalMistakes: number;
      initialCount: number;
    };
  } | null>(null);

  const [externalAnalysisPos, setExternalAnalysisPos] = useState<{
    fen: string;
    title: string;
    color: PieceColor;
    autoSparring?: boolean;
  } | null>(null);

  const syncRuntimePreferences = (s: AppSettings) => {
    document.documentElement.setAttribute('data-theme', s.theme);
    document.documentElement.setAttribute(
      'data-coords',
      s.showCoordinates === false ? 'off' : 'on',
    );
    soundEngine.enabled = s.soundEnabled;
    speechNarrator.enabled = s.voiceNarrationEnabled;
    speechNarrator.rate = s.voiceRate;
    speechNarrator.preferredVoiceURI = s.voiceURI ?? null;
  };

  const refreshData = useCallback(async () => {
    try {
      const [progressList, mistakeList, savedSessions, userLines] = await Promise.all([
        loadAllChunkProgress(),
        listUnresolvedMistakes(20),
        listSavedQuizSessions(),
        listCustomLines(),
      ]);
      const map = new Map<string, ChunkProgress>();
      for (const p of progressList) map.set(p.chunkId, p);
      setProgressMap(map);
      setMistakes(mistakeList);
      setCustomLines(userLines);
      const qMap = new Map<string, SavedQuizSession>();
      for (const s of savedSessions) {
        if (s.remainingRefs.length > 0) qMap.set(s.scopeKey, s);
      }
      setSavedQuizMap(qMap);
    } catch {
      // Ignore storage edge cases
    }
  }, []);

  const bgSyncDoneRef = useRef(false);

  const triggerSilentGamesSync = useCallback((currentSettings: AppSettings) => {
    if (!currentSettings.autoSyncGames) return;
    if (!currentSettings.lichessProfile && !currentSettings.chessComProfile) return;
    // Defer network + IndexedDB sync so initial UI stays 100% responsive
    window.setTimeout(() => {
      void import('./services/backgroundGameSync').then(({ runBackgroundGameSync }) =>
        runBackgroundGameSync(currentSettings).then(async (res) => {
          if (res.updatedLichessProfile || res.updatedChessComProfile) {
            const next = await saveSettings({
              ...(res.updatedLichessProfile ? { lichessProfile: res.updatedLichessProfile } : {}),
              ...(res.updatedChessComProfile
                ? { chessComProfile: res.updatedChessComProfile }
                : {}),
            });
            setSettings(next);
          }
        }),
      );
    }, 1800);
  }, []);

  useEffect(() => {
    void loadSettings().then((s) => {
      setSettings(s);
      syncRuntimePreferences(s);
      if (!bgSyncDoneRef.current) {
        bgSyncDoneRef.current = true;
        triggerSilentGamesSync(s);
        // Silently warm RAM caches from IndexedDB in idle time so «Analizar» & «Mi juego» open in 0ms
        window.setTimeout(() => {
          void import('./services/gameLibraryCache').then(
            ({ loadLibraryOnce, loadOrBuildMyGameSnapshot }) => {
              void loadLibraryOnce(s);
              void loadAllChunkProgress().then((list) => {
                const pMap = new Map<string, ChunkProgress>();
                for (const p of list) pMap.set(p.chunkId, p);
                void loadOrBuildMyGameSnapshot(pMap);
              });
            },
          );
        }, 250);
      }
    });
    void refreshData();
  }, [refreshData, triggerSilentGamesSync]);

  const runCloudSync = useCallback(
    async (uid: string) => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      setCloudSyncing(true);
      setCloudSyncError(null);
      try {
        const { syncAllWithCloud } = await import('./services/cloudSyncService');
        const res = await syncAllWithCloud(uid);
        setLastCloudSyncAt(res.syncedAt);
        setSettings(res.mergedSettings);
        syncRuntimePreferences(res.mergedSettings);
        await refreshData();
        // If cloud sync brought in linked Lichess/Chess.com accounts, silently sync their games too!
        triggerSilentGamesSync(res.mergedSettings);
      } catch (err) {
        setCloudSyncError(
          err instanceof Error ? err.message : 'Error sincronizando con Firebase.',
        );
      } finally {
        setCloudSyncing(false);
      }
    },
    [refreshData, triggerSilentGamesSync],
  );

  const scheduleBackgroundSync = useCallback(
    (uid: string | undefined) => {
      if (!uid) return;
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = window.setTimeout(() => {
        void runCloudSync(uid);
      }, 1500);
    },
    [runCloudSync],
  );

  // Track online/offline connectivity + auto-sync on reconnect
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (authUser) void runCloudSync(authUser.uid);
    };
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [authUser, runCloudSync]);

  // Lazily load Firebase Auth SDK after first paint so ~450KB doesn't block cold start
  useEffect(() => {
    let cancelled = false;
    let unsub: (() => void) | null = null;
    const timer = window.setTimeout(() => {
      void import('./services/firebaseClient').then(
        ({ completePendingGoogleRedirect, subscribeAuthState }) => {
          if (cancelled) return;
          void completePendingGoogleRedirect();
          unsub = subscribeAuthState((user) => {
            setAuthUser(user);
            if (user) {
              void runCloudSync(user.uid);
            } else {
              setLastCloudSyncAt(null);
              setCloudSyncError(null);
            }
          });
        },
      );
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (unsub) unsub();
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [runCloudSync]);

  const handleUpdateSettings = useCallback(
    async (partial: Partial<AppSettings>) => {
      const next = await saveSettings(partial);
      setSettings(next);
      syncRuntimePreferences(next);
      scheduleBackgroundSync(authUser?.uid);
    },
    [authUser?.uid, scheduleBackgroundSync],
  );

  const handleOpenTrainer = useCallback(
    (line: OpeningLine, chunk: TheoryChunk, openExplanations = false) => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      const repName =
        findRepertoireById(line.repertoireId)?.name ??
        (line.color === 'w' ? 'Mis líneas · Blancas' : 'Mis líneas · Negras');
      setTrainerSession({ openingName: repName, line, chunk, openExplanations });
    },
    [],
  );

  const handleToggleFavoriteLine = useCallback(
    (lineId: string) => {
      const current = settings.favoriteLineIds ?? [];
      const next = current.includes(lineId)
        ? current.filter((id) => id !== lineId)
        : [lineId, ...current].slice(0, 200);
      void handleUpdateSettings({ favoriteLineIds: next });
    },
    [settings.favoriteLineIds, handleUpdateSettings],
  );

  const runBackgroundGeminiNarration = useCallback(
    async (lineRecord: UserCustomLine) => {
      if (resolveAiProvider(settings) !== 'gemini' || !settings.geminiApiKey?.trim()) return;
      const inherited = inheritCatalogNarrations(lineRecord.moves);
      const inheritedIndices = new Set(Object.keys(inherited).map(Number));
      if (inheritedIndices.size >= lineRecord.moves.length) return;

      const repName = findRepertoireById(lineRecord.repertoireId)?.name;
      const aiRes = await narrateCustomLineWithGemini({
        customLine: lineRecord,
        inheritedIndices,
        openingName: repName,
        apiKey: settings.geminiApiKey,
        preferredModel: settings.geminiModel,
      });
      if (!aiRes) return;

      const enriched: UserCustomLine = {
        ...lineRecord,
        narrations: {
          ...inherited,
          ...(lineRecord.narrations ?? {}),
          ...aiRes.narrations,
        },
        plans: aiRes.plans ? { ...(lineRecord.plans ?? {}), ...aiRes.plans } : lineRecord.plans,
        aiNarratedBy: aiRes.modelUsed,
        updatedAt: Date.now(),
      };
      await upsertCustomLine(enriched);
      await refreshData();
      scheduleBackgroundSync(authUser?.uid);
    },
    [settings, refreshData, scheduleBackgroundSync, authUser?.uid],
  );

  const handleSaveCustomLine = useCallback(
    async (custom: UserCustomLine, trainNow: boolean) => {
      const inherited = inheritCatalogNarrations(custom.moves);
      const saved: UserCustomLine = {
        ...custom,
        narrations: {
          ...inherited,
          ...(custom.narrations ?? {}),
        },
      };
      await upsertCustomLine(saved);
      await refreshData();
      scheduleBackgroundSync(authUser?.uid);

      if (trainNow) {
        const hydrated = hydrateCustomUserLine(saved);
        handleOpenTrainer(hydrated, hydrated.chunks[0], false);
      }

      // Optional non-blocking Gemini narration for moves not already inherited from curated catalog
      void runBackgroundGeminiNarration(saved);
    },
    [refreshData, scheduleBackgroundSync, authUser?.uid, handleOpenTrainer, runBackgroundGeminiNarration],
  );

  const handleDeleteCustomLine = useCallback(
    (lineId: string) => {
      void (async () => {
        await deleteCustomLine(lineId);
        const favs = settings.favoriteLineIds ?? [];
        if (favs.includes(lineId)) {
          await handleUpdateSettings({ favoriteLineIds: favs.filter((id) => id !== lineId) });
        }
        await refreshData();
        scheduleBackgroundSync(authUser?.uid);
      })();
    },
    [settings.favoriteLineIds, handleUpdateSettings, refreshData, scheduleBackgroundSync, authUser?.uid],
  );

  const handleLaunchSparring = useCallback((fen: string, title: string, color: PieceColor) => {
    speechNarrator.stop();
    setTrainerSession(null);
    setSettingsOpen(false);
    setExternalAnalysisPos({ fen, title, color, autoSparring: true });
    setMainTab('analyze');
  }, []);

  const handleLaunchMasterySession = useCallback(
    async (
      kind: 'mastery' | 'rank_test',
      filterRepertoireId?: string,
      forceFresh = false,
    ) => {
      const scopeKey = `${kind}:${filterRepertoireId ?? 'global'}`;

      if (!forceFresh) {
        const saved = await loadSavedQuizSession(scopeKey);
        if (saved && saved.remainingRefs.length > 0) {
          const restoredItems: QuizPositionItem[] = [];
          for (const ref of saved.remainingRefs) {
            const line = findAnyOpeningLineById(ref.lineId, customLines);
            if (!line) continue;
            const coveringChunk =
              line.chunks.find(
                (c) =>
                  saved.involvedChunkIds.includes(c.id) &&
                  ref.plyIndex >= c.startPly &&
                  ref.plyIndex < c.endPly,
              ) ??
              line.chunks.find((c) => c.isFullLine && saved.involvedChunkIds.includes(c.id)) ??
              line.chunks.find((c) => ref.plyIndex >= c.startPly && ref.plyIndex < c.endPly);
            const item = hydrateQuizItemFromRef(line, ref.plyIndex, coveringChunk?.id);
            if (item) restoredItems.push(item);
          }
          if (restoredItems.length > 0) {
            setGlobalQuiz({
              sessionNonce: Date.now(),
              scopeKey,
              filterRepertoireId,
              kind: saved.kind,
              openingName: saved.openingName,
              title: saved.title,
              subtitle: saved.subtitle,
              items: restoredItems,
              involvedChunkIds: saved.involvedChunkIds,
              resumedFromSaved: true,
              initialProgress: {
                errorIds: saved.errorIds,
                doubtIds: saved.doubtIds,
                correctCount: saved.correctCount,
                totalAttempts: saved.totalAttempts,
                totalMistakes: saved.totalMistakes,
                initialCount: saved.initialCount,
              },
            });
            return;
          }
        }
      } else {
        await deleteQuizSession(scopeKey);
      }

      const now = Date.now();
      const baseTargetRep = filterRepertoireId ? findRepertoireById(filterRepertoireId) : undefined;
      const targetRep = baseTargetRep
        ? buildRepertoireWithCustomLines(baseTargetRep, customLines)
        : filterRepertoireId === 'custom-white'
          ? buildScratchRepertoire('w', customLines)
          : filterRepertoireId === 'custom-black'
            ? buildScratchRepertoire('b', customLines)
            : undefined;
      const sources: Array<{ line: OpeningLine; startPly: number; endPly: number; chunkId?: string }> = [];
      const involvedChunkIds: string[] = [];
      const priorityMap = new Map<string, QuizPositionPriority>();

      // Seed unresolved mistake counts so positions the user gets wrong surface first
      const unresolvedFailCounts = new Map<string, number>();
      for (const m of mistakes) {
        if (m.resolved) continue;
        const posKey = `${m.lineId}:${m.plyIndex}`;
        unresolvedFailCounts.set(posKey, Math.max(unresolvedFailCounts.get(posKey) ?? 0, Math.max(1, m.failCount)));
      }

      const practiced = Array.from(progressMap.values())
        .filter(
          (p) =>
            p.repetitions > 0 &&
            p.repertoireId !== 'fundamentals' &&
            p.repertoireId !== 'endgames' &&
            p.repertoireId !== 'pawn-structures' &&
            p.repertoireId !== 'visualization' &&
            p.repertoireId !== 'vis-drills' &&
            (!filterRepertoireId || p.repertoireId === filterRepertoireId),
        )
        .sort((a, b) => {
          const ea = computeEffectiveMastery(a, now);
          const eb = computeEffectiveMastery(b, now);
          if (ea.needsReview !== eb.needsReview) return ea.needsReview ? -1 : 1;
          return ea.steps - eb.steps;
        });

      const posStats = targetRep
        ? computeRepertoirePositionStats(targetRep, progressMap, now)
        : computeGlobalPositionStats(buildAllRepertoiresWithCustomLines(customLines), progressMap, now);
      const dynamic = computeDynamicFlashcardCount(posStats.learnedPositions);

      if (practiced.length > 0) {
        for (const p of practiced) {
          const found = findAnyChunkById(p.chunkId, customLines);
          if (found) {
            sources.push({
              line: found.line,
              startPly: found.chunk.startPly,
              endPly: found.chunk.endPly,
              chunkId: found.chunk.id,
            });
            involvedChunkIds.push(found.chunk.id);
            const eff = computeEffectiveMastery(p, now);
            const moves = found.line.rawMoves ?? found.line.plies;
            for (let ply = found.chunk.startPly; ply < found.chunk.endPly && ply < moves.length; ply++) {
              const isWhite = ply % 2 === 0;
              const isPlayer =
                (found.line.color === 'w' && isWhite) || (found.line.color === 'b' && !isWhite);
              if (!isPlayer) continue;
              const posKey = `${found.line.id}:${ply}`;
              const prevMeta = priorityMap.get(posKey);
              const failCount = unresolvedFailCounts.get(posKey) ?? 0;
              if (
                !prevMeta ||
                failCount > prevMeta.failCount ||
                (eff.needsReview && !prevMeta.needsReview) ||
                (eff.needsReview === prevMeta.needsReview && eff.steps < prevMeta.masterySteps)
              ) {
                priorityMap.set(posKey, {
                  failCount,
                  needsReview: eff.needsReview,
                  masterySteps: eff.steps,
                  lastPracticedAt: p.lastPracticedAt,
                });
              }
            }
          }
        }
      } else {
        const seedLines = targetRep ? targetRep.lines.slice(0, 3) : ALL_OPENING_LINES.slice(0, 3);
        for (const line of seedLines) {
          const c = line.chunks[0];
          sources.push({ line, startPly: c.startPly, endPly: c.endPly, chunkId: c.id });
          involvedChunkIds.push(c.id);
        }
      }

      const maxCount =
        kind === 'rank_test' ? Math.max(12, dynamic.targetCount) : dynamic.targetCount;
      const recentList = loadRecentMasteryPositionList();
      const items = buildRandomQuizItems(sources, maxCount, recentList, priorityMap);
      recordRecentMasteryPositionIds(items.map((it) => it.id));
      const openingLabel = targetRep?.name ?? 'Repertorio General';
      const subtitle =
        kind === 'rank_test'
          ? `${items.length} posiciones aleatorias de tus variantes`
          : `${items.length} flashcards (${posStats.learnedPositions > 0 ? `~${dynamic.pctOfLearned}% de tus ${posStats.learnedPositions} posiciones` : 'sesión inicial'})`;

      setGlobalQuiz({
        sessionNonce: Date.now(),
        scopeKey,
        filterRepertoireId,
        kind,
        openingName: openingLabel,
        title: kind === 'rank_test' ? `Test de Rango · ${openingLabel}` : 'Mejora tu dominio',
        subtitle,
        items,
        involvedChunkIds,
        resumedFromSaved: false,
      });
    },
    [progressMap, customLines, mistakes],
  );

  const handleGlobalQuizProgressChange = useCallback(
    (snapshot: QuizProgressSnapshot) => {
      if (!globalQuiz) return;
      const record: SavedQuizSession = {
        scopeKey: globalQuiz.scopeKey,
        kind: globalQuiz.kind,
        openingName: globalQuiz.openingName,
        title: globalQuiz.title,
        subtitle: globalQuiz.subtitle,
        involvedChunkIds: globalQuiz.involvedChunkIds,
        remainingRefs: snapshot.remainingQueue.map((item) => ({
          lineId: item.line.id,
          plyIndex: item.plyIndex,
        })),
        errorIds: snapshot.errorIds,
        doubtIds: snapshot.doubtIds,
        correctCount: snapshot.correctCount,
        totalAttempts: snapshot.totalAttempts,
        totalMistakes: snapshot.totalMistakes,
        initialCount: snapshot.initialCount,
        updatedAt: Date.now(),
      };
      void saveQuizSession(record).then(() => {
        setSavedQuizMap((prev) => {
          const next = new Map(prev);
          if (record.remainingRefs.length > 0) next.set(record.scopeKey, record);
          else next.delete(record.scopeKey);
          return next;
        });
      });
    },
    [globalQuiz],
  );

  const handleGlobalQuizFinish = async (stats: {
    mistakesCount: number;
    chunkResults?: Array<{ chunkId: string; mistakes: number }>;
  }) => {
    if (!globalQuiz) return;
    await deleteQuizSession(globalQuiz.scopeKey);
    const testedResults =
      stats.chunkResults && stats.chunkResults.length > 0
        ? stats.chunkResults
        : globalQuiz.involvedChunkIds.map((chunkId) => ({
            chunkId,
            mistakes: Math.round(
              stats.mistakesCount / Math.max(1, globalQuiz.involvedChunkIds.length),
            ),
          }));
    for (const { chunkId, mistakes: chunkMistakes } of testedResults) {
      const found = findAnyChunkById(chunkId, customLines);
      if (!found) continue;
      const nextProg = computeNextSm2Progress({
        previous: progressMap.get(chunkId),
        chunkId,
        lineId: found.line.id,
        repertoireId: found.line.repertoireId,
        mistakesInSession: chunkMistakes,
      });
      await upsertChunkProgress(nextProg);
    }
    await refreshData();
    const updated = await touchDailyStreak(true);
    setSettings(updated);
    setGlobalQuiz(null);
    scheduleBackgroundSync(authUser?.uid);
  };

  // Mobile hardware / gesture Back button guard: navigates back cleanly instead of exiting the app!
  useEffect(() => {
    const cleanup = initBackNavigationGuard();
    return () => {
      cleanup();
      if (backToastTimerRef.current) window.clearTimeout(backToastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setRootBackHandler(() => {
      speechNarrator.stop();
      if (globalQuiz) {
        setGlobalQuiz(null);
        void refreshData();
        return true;
      }
      if (trainerSession) {
        setTrainerSession(null);
        return true;
      }
      if (statsOpen) {
        setStatsOpen(false);
        return true;
      }
      if (settingsOpen) {
        setSettingsOpen(false);
        return true;
      }
      if (activeRepertoireId) {
        setActiveRepertoireId(null);
        return true;
      }
      if (mainTab !== 'learn') {
        setMainTab('learn');
        return true;
      }
      if (learnSubTab !== 'openings') {
        setLearnSubTab('openings');
        return true;
      }
      // Already on root screen: stay inside app and show brief friendly toast
      setBackHomeToast(true);
      if (backToastTimerRef.current) window.clearTimeout(backToastTimerRef.current);
      backToastTimerRef.current = window.setTimeout(() => setBackHomeToast(false), 2000);
      return true;
    });
    return () => setRootBackHandler(null);
  }, [
    globalQuiz,
    trainerSession,
    statsOpen,
    settingsOpen,
    activeRepertoireId,
    mainTab,
    learnSubTab,
    refreshData,
  ]);

  if (trainerSession) {
    return (
      <Suspense fallback={<ViewFallback />}>
        <OpeningTrainerView
          key={`${trainerSession.line.id}:${trainerSession.chunk.id}`}
          openingName={trainerSession.openingName}
          line={trainerSession.line}
          initialChunk={trainerSession.chunk}
          initialOpenExplanations={trainerSession.openExplanations}
          existingProgress={progressMap.get(trainerSession.chunk.id)}
          settings={settings}
          progressMap={progressMap}
          customLines={customLines}
          favoriteLineIds={settings.favoriteLineIds ?? []}
          onToggleFavoriteLine={handleToggleFavoriteLine}
          onSaveCustomLine={handleSaveCustomLine}
          onOpenSettings={() => {
            setTrainerSession(null);
            setSettingsOpen(true);
          }}
          onExit={() => setTrainerSession(null)}
          onSwitchLine={(nextLine, nextOpeningName, nextChunk) => {
            const current = settings.activeRepertoireIds ?? [];
            if (!current.includes(nextLine.repertoireId)) {
              void handleUpdateSettings({
                activeRepertoireIds: [...current, nextLine.repertoireId],
              });
            }
            setTrainerSession({
              openingName: nextOpeningName,
              line: nextLine,
              chunk: nextChunk,
              openExplanations: false,
            });
          }}
          onProgressUpdated={async () => {
            await refreshData();
            scheduleBackgroundSync(authUser?.uid);
          }}
          onStreakUpdated={setSettings}
          onLaunchSparring={handleLaunchSparring}
        />
      </Suspense>
    );
  }

  const baseActiveRepertoire = activeRepertoireId
    ? findRepertoireById(activeRepertoireId)
    : undefined;
  const activeRepertoire = baseActiveRepertoire
    ? buildRepertoireWithCustomLines(baseActiveRepertoire, customLines)
    : undefined;
  const showingCourse =
    mainTab === 'learn' && learnSubTab === 'openings' && Boolean(activeRepertoire) && !settingsOpen;

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--page)] text-[var(--ink)] transition-colors duration-200">
      <header className="sticky top-0 z-30 bg-[var(--page)]/95 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-[680px] mx-auto px-3 min-h-12 py-1.5 flex items-center justify-between gap-2">
          {settingsOpen ? (
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="flex items-center gap-1.5 font-black text-sm text-left leading-tight"
            >
              <ArrowLeft className="w-5 h-5 shrink-0" />
              <span>Ajustes y Voces</span>
            </button>
          ) : showingCourse && activeRepertoire ? (
            <button
              type="button"
              onClick={() => setActiveRepertoireId(null)}
              className="flex items-center gap-1.5 font-black text-[15px] sm:text-base text-left leading-tight min-w-0"
            >
              <ArrowLeft className="w-5 h-5 shrink-0" />
              <span className="break-words">{activeRepertoire.name}</span>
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
                <svg viewBox="0 0 512 512" className="w-5 h-5 fill-white" aria-hidden="true">
                  <path d="M164 344C162 298 178 258 206 226C210 221 208 214 200 214C184 214 166 222 148 232C134 239 121 232 118 218C115 206 122 195 134 184L178 142C191 129 202 114 211 94C216 83 226 83 232 93L243 110C278 103 318 115 344 146C374 182 382 238 366 300C360 322 353 335 348 344Z" />
                  <rect x="142" y="362" width="228" height="24" rx="12" />
                  <rect x="122" y="396" width="268" height="34" rx="17" />
                </svg>
              </div>
              <span className="text-lg font-black tracking-tight">Chess Opening</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            {!isOnline && (
              <span
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/18 text-amber-700 dark:text-amber-300 text-[10px] font-black"
                title="Modo sin conexión activo"
              >
                <WifiOff className="w-3 h-3" />
                Offline
              </span>
            )}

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
              title={authUser ? `Cuenta (${authUser.email ?? 'Online'}) y ajustes` : 'Cuenta, voces y ajustes'}
              className={`relative w-8 h-8 rounded-full flex items-center justify-center border transition overflow-hidden ${
                settingsOpen
                  ? 'bg-[#FF6600] text-white border-transparent'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--ink-70)]'
              }`}
            >
              {authUser?.photoURL ? (
                <img
                  src={authUser.photoURL}
                  alt="Perfil"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <User className="w-4 h-4" />
              )}
              {authUser && !settingsOpen && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#38BA3C] border-2 border-[var(--surface)]" />
              )}
            </button>
          </div>
        </div>

        {!settingsOpen && mainTab === 'learn' && !showingCourse && (
          <div className="max-w-[680px] mx-auto flex items-center justify-between overflow-x-auto no-scrollbar px-1">
            {(
              [
                { id: 'fundamentals', label: 'Fundamentos' },
                { id: 'openings', label: 'Aperturas' },
                { id: 'pawns', label: 'Peones' },
                { id: 'endgames', label: 'Finales' },
                { id: 'visualization', label: 'Visualización' },
                { id: 'workout', label: 'Diario' },
              ] as const
            ).map((t) => {
              const active = learnSubTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLearnSubTab(t.id)}
                  className={`flex-1 min-w-fit px-2 py-2.5 text-[11px] sm:text-sm font-black border-b-2 transition whitespace-nowrap ${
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
        <Suspense fallback={<ViewFallback />}>
        {settingsOpen ? (
          <SettingsView
            settings={settings}
            authUser={authUser}
            isOnline={isOnline}
            cloudSyncing={cloudSyncing}
            lastCloudSyncAt={lastCloudSyncAt}
            cloudSyncError={cloudSyncError}
            onCloudSyncNow={async () => {
              if (authUser) await runCloudSync(authUser.uid);
            }}
            onUpdateSettings={handleUpdateSettings}
            onProgressReset={async () => {
              const s = await loadSettings();
              setSettings(s);
              await refreshData();
              scheduleBackgroundSync(authUser?.uid);
            }}
          />
        ) : mainTab === 'learn' ? (
          learnSubTab === 'fundamentals' ? (
            <FundamentalsView
              settings={settings}
              progressMap={progressMap}
              onCompleteLesson={async (lesson, section) => {
                const now = Date.now();
                const chunkId = `fund:${lesson.id}`;
                const prev = progressMap.get(chunkId);
                await upsertChunkProgress({
                  chunkId,
                  lineId: section.id,
                  repertoireId: 'fundamentals',
                  repetitions: (prev?.repetitions ?? 0) + 1,
                  easeFactor: 2.5,
                  intervalDays: 30,
                  baseMasterySteps: 10,
                  consecutiveDays: (prev?.consecutiveDays ?? 0) + 1,
                  lastMasteryDay: formatDayKey(now),
                  mastery: 100,
                  mistakesTotal: prev?.mistakesTotal ?? 0,
                  lastPracticedAt: now,
                  nextReviewAt: now + 30 * 86_400_000,
                });
                await refreshData();
                const updated = await touchDailyStreak(true);
                setSettings(updated);
                scheduleBackgroundSync(authUser?.uid);
              }}
            />
          ) : learnSubTab === 'workout' ? (
            <DailyWorkoutView
              settings={settings}
              progressMap={progressMap}
              mistakes={mistakes}
              customLines={customLines}
              onStartDrill={(line, chunk, mode) =>
                handleOpenTrainer(line, chunk, mode === 'briefing' || mode === 'study')
              }
              onLaunchMasterySession={(kind) => handleLaunchMasterySession(kind)}
              onGoToOpenings={() => {
                setLearnSubTab('openings');
                setActiveRepertoireId(null);
              }}
              onGoToPawns={() => setLearnSubTab('pawns')}
              onGoToEndgames={() => setLearnSubTab('endgames')}
            />
          ) : learnSubTab === 'openings' ? (
            activeRepertoire ? (
              <OpeningsPathView
                repertoire={activeRepertoire}
                settings={settings}
                progressMap={progressMap}
                favoriteLineIds={settings.favoriteLineIds ?? []}
                savedMasteryRemaining={
                  savedQuizMap.get(`mastery:${activeRepertoire.id}`)?.remainingRefs.length ?? 0
                }
                onOpenTrainer={handleOpenTrainer}
                onLaunchMasterySession={(kind, repId) =>
                  void handleLaunchMasterySession(kind, repId)
                }
                onToggleFavoriteLine={handleToggleFavoriteLine}
                onSaveCustomLine={handleSaveCustomLine}
                onDeleteCustomLine={handleDeleteCustomLine}
                onOpenSettings={() => setSettingsOpen(true)}
              />
            ) : (
              <OpeningsHomeView
                activeRepertoireIds={settings.activeRepertoireIds ?? []}
                favoriteLineIds={settings.favoriteLineIds ?? []}
                customLines={customLines}
                settings={settings}
                progressMap={progressMap}
                savedQuizRemainingGlobal={
                  savedQuizMap.get('mastery:global')?.remainingRefs.length ?? 0
                }
                onToggleActiveRepertoire={(repId) => {
                  const current = settings.activeRepertoireIds ?? [];
                  const next = current.includes(repId)
                    ? current.filter((id) => id !== repId)
                    : [...current, repId];
                  void handleUpdateSettings({ activeRepertoireIds: next });
                }}
                onOpenRepertoire={(repId) => {
                  const current = settings.activeRepertoireIds ?? [];
                  if (!current.includes(repId)) {
                    void handleUpdateSettings({ activeRepertoireIds: [...current, repId] });
                  }
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  setActiveRepertoireId(repId);
                }}
                onOpenLine={(line) => handleOpenTrainer(line, line.chunks[0], false)}
                onToggleFavoriteLine={handleToggleFavoriteLine}
                onSaveCustomLine={handleSaveCustomLine}
                onDeleteCustomLine={handleDeleteCustomLine}
                onNarrateCustomLine={runBackgroundGeminiNarration}
                onOpenSettings={() => setSettingsOpen(true)}
                onLaunchQuickMastery={() => void handleLaunchMasterySession('mastery')}
              />
            )
          ) : learnSubTab === 'pawns' ? (
            <PawnStructuresView
              settings={settings}
              progressMap={progressMap}
              onCompleteLesson={async (lesson, section) => {
                const now = Date.now();
                const chunkId = `pawn:${lesson.id}`;
                const prev = progressMap.get(chunkId);
                await upsertChunkProgress({
                  chunkId,
                  lineId: section.id,
                  repertoireId: 'pawn-structures',
                  repetitions: (prev?.repetitions ?? 0) + 1,
                  easeFactor: 2.5,
                  intervalDays: 30,
                  baseMasterySteps: 10,
                  consecutiveDays: (prev?.consecutiveDays ?? 0) + 1,
                  lastMasteryDay: formatDayKey(now),
                  mastery: 100,
                  mistakesTotal: prev?.mistakesTotal ?? 0,
                  lastPracticedAt: now,
                  nextReviewAt: now + 30 * 86_400_000,
                });
                await refreshData();
                const updated = await touchDailyStreak(true);
                setSettings(updated);
                scheduleBackgroundSync(authUser?.uid);
              }}
            />
          ) : learnSubTab === 'visualization' ? (
            <VisualizationView
              settings={settings}
              progressMap={progressMap}
              onCompleteLesson={async (lesson, section) => {
                const now = Date.now();
                const chunkId = `vis:${lesson.id}`;
                const prev = progressMap.get(chunkId);
                await upsertChunkProgress({
                  chunkId,
                  lineId: section.id,
                  repertoireId: 'visualization',
                  repetitions: (prev?.repetitions ?? 0) + 1,
                  easeFactor: 2.5,
                  intervalDays: 30,
                  baseMasterySteps: 10,
                  consecutiveDays: (prev?.consecutiveDays ?? 0) + 1,
                  lastMasteryDay: formatDayKey(now),
                  mastery: 100,
                  mistakesTotal: prev?.mistakesTotal ?? 0,
                  lastPracticedAt: now,
                  nextReviewAt: now + 30 * 86_400_000,
                });
                await refreshData();
                const updated = await touchDailyStreak(true);
                setSettings(updated);
                scheduleBackgroundSync(authUser?.uid);
              }}
              onSaveDrillSession={async ({ drillId, score, bestStreak, mistakes: drillMistakes }) => {
                const now = Date.now();
                const { computeDrillMedal, getVisDrillChunkId } = await import(
                  './engine/visualizationDrills'
                );
                const chunkId = getVisDrillChunkId(drillId);
                const prev = progressMap.get(chunkId);
                const nextBest = Math.max(prev?.intervalDays ?? 0, score);
                const nextStreak = Math.max(prev?.consecutiveDays ?? 0, bestStreak);
                const medalTier = computeDrillMedal(drillId, nextBest);
                const medalSteps = medalTier === 3 ? 10 : medalTier === 2 ? 6 : medalTier === 1 ? 3 : 0;
                const nextSteps = Math.max(prev?.baseMasterySteps ?? 0, medalSteps);
                const nextMastery = Math.max(prev?.mastery ?? 0, Math.round((nextSteps / 10) * 100));
                await upsertChunkProgress({
                  chunkId,
                  lineId: drillId,
                  repertoireId: 'vis-drills',
                  repetitions: (prev?.repetitions ?? 0) + 1,
                  easeFactor: 2.5,
                  intervalDays: nextBest,
                  baseMasterySteps: nextSteps,
                  consecutiveDays: nextStreak,
                  lastMasteryDay: formatDayKey(now),
                  mastery: nextMastery,
                  mistakesTotal: (prev?.mistakesTotal ?? 0) + drillMistakes,
                  lastPracticedAt: now,
                  nextReviewAt: now + 86_400_000,
                });
                await refreshData();
                const updated = await touchDailyStreak(true);
                setSettings(updated);
                scheduleBackgroundSync(authUser?.uid);
              }}
            />
          ) : (
            <EndgamesView
              settings={settings}
              progressMap={progressMap}
              onCompleteCourseLesson={async (lesson, section) => {
                const now = Date.now();
                const chunkId = `eg:${lesson.id}`;
                const prev = progressMap.get(chunkId);
                await upsertChunkProgress({
                  chunkId,
                  lineId: section.id,
                  repertoireId: 'endgames',
                  repetitions: (prev?.repetitions ?? 0) + 1,
                  easeFactor: 2.5,
                  intervalDays: 30,
                  baseMasterySteps: 10,
                  consecutiveDays: (prev?.consecutiveDays ?? 0) + 1,
                  lastMasteryDay: formatDayKey(now),
                  mastery: 100,
                  mistakesTotal: prev?.mistakesTotal ?? 0,
                  lastPracticedAt: now,
                  nextReviewAt: now + 30 * 86_400_000,
                });
                await refreshData();
                const updated = await touchDailyStreak(true);
                setSettings(updated);
                scheduleBackgroundSync(authUser?.uid);
              }}
            />
          )
        ) : mainTab === 'mygame' ? (
          <MyGameView
            settings={settings}
            progressMap={progressMap}
            onOpenRepertoire={(repId) => {
              const current = settings.activeRepertoireIds ?? [];
              if (!current.includes(repId)) {
                void handleUpdateSettings({ activeRepertoireIds: [...current, repId] });
              }
              window.scrollTo({ top: 0, behavior: 'instant' });
              setMainTab('learn');
              setLearnSubTab('openings');
              setActiveRepertoireId(repId);
            }}
            onOpenLine={(lineId) => {
              const found = findAnyOpeningLineById(lineId, customLines);
              if (found) {
                const current = settings.activeRepertoireIds ?? [];
                if (!current.includes(found.repertoireId)) {
                  void handleUpdateSettings({
                    activeRepertoireIds: [...current, found.repertoireId],
                  });
                }
                handleOpenTrainer(found, found.chunks[0], false);
              }
            }}
            onGoToLinkAccounts={() => {
              window.scrollTo({ top: 0, behavior: 'instant' });
              setMainTab('analyze');
            }}
            onSaveCustomLine={handleSaveCustomLine}
          />
        ) : mainTab === 'analyze' ? (
          <LichessAnalysisView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            externalPosition={externalAnalysisPos}
            onClearExternal={() => setExternalAnalysisPos(null)}
            onSaveCustomLine={handleSaveCustomLine}
          />
        ) : (
          <LichessPuzzlesView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
        </Suspense>
      </main>

      {statsOpen && (
        <Suspense fallback={null}>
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
        </Suspense>
      )}

      {globalQuiz && (() => {
        const now = Date.now();
        let sumNext = 0;
        let countNext = 0;
        for (const cid of globalQuiz.involvedChunkIds) {
          const found = findAnyChunkById(cid, customLines);
          if (!found) continue;
          const proj = computeNextSm2Progress({
            previous: progressMap.get(cid),
            chunkId: cid,
            lineId: found.line.id,
            repertoireId: found.line.repertoireId,
            mistakesInSession: 0,
            nowMs: now,
          });
          sumNext += proj.baseMasterySteps ?? Math.round(proj.mastery / 10);
          countNext += 1;
        }
        const projectedMasterySteps =
          countNext > 0 ? Math.max(1, Math.min(10, Math.round(sumNext / countNext))) : 2;

        return (
          <Suspense fallback={<ViewFallback />}>
            <RandomQuizModal
              key={`${globalQuiz.scopeKey}:${globalQuiz.sessionNonce}`}
              openingName={globalQuiz.openingName}
              title={globalQuiz.title}
              subtitle={globalQuiz.subtitle}
              items={globalQuiz.items}
              isRankTest={globalQuiz.kind === 'rank_test'}
              resumedFromSaved={globalQuiz.resumedFromSaved}
              initialProgress={globalQuiz.initialProgress}
              masteryStepsAfter={projectedMasterySteps}
              settings={settings}
              customLines={customLines}
              onProgressChange={handleGlobalQuizProgressChange}
              onRestartSession={() =>
                void handleLaunchMasterySession(
                  globalQuiz.kind,
                  globalQuiz.filterRepertoireId,
                  true,
                )
              }
              onFinish={handleGlobalQuizFinish}
              onCancel={() => {
                setGlobalQuiz(null);
                void refreshData();
              }}
            />
          </Suspense>
        );
      })()}

      {backHomeToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1C1B1A]/92 text-white text-xs font-bold shadow-lg pointer-events-none whitespace-nowrap">
          Estás en la pantalla principal
        </div>
      )}

      <nav className="fixed bottom-3 inset-x-0 z-40 pointer-events-none px-3 pb-safe">
        <div className="max-w-[420px] mx-auto pointer-events-auto rounded-full bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border-strong)] shadow-xl grid grid-cols-4 p-1">
          {(
            [
              { id: 'learn', label: 'Aprender', icon: BookOpen },
              { id: 'mygame', label: 'Mi juego', icon: Compass },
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
