import { useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ChevronDown,
  ChevronUp,
  Cloud,
  Cpu,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Moon,
  Play,
  RefreshCw,
  Sliders,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { AccountSyncCard } from './AccountSyncCard';
import { OfflineStatusCard } from './OfflineStatusCard';
import {
  exportLocalBackupJson,
  importLocalBackupJson,
  resetAllProgress,
} from '../db/database';
import { computeRecommendedSparringElo } from '../engine/eloCalculator';
import { speechNarrator, type SpanishVoiceOption } from '../engine/speechNarrator';
import { GROQ_MODELS, testGroqConnection } from '../services/groqNarratorService';
import { testGeminiConnection } from '../services/geminiNarratorService';
import { resolveAiProvider, type AppSettings } from '../types/chess';

interface SettingsViewProps {
  settings: AppSettings;
  authUser: User | null;
  isOnline: boolean;
  cloudSyncing: boolean;
  lastCloudSyncAt: number | null;
  cloudSyncError: string | null;
  onCloudSyncNow: () => Promise<void>;
  onUpdateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  onProgressReset: () => Promise<void>;
}

type SettingsSection = 'account' | 'training' | 'voice' | 'system';

/**
 * Clean 4-Section Settings View:
 * 1) Cuenta: Firebase Login/Sync + Auto-Sync Lichess/Chess.com + Calculated Sparring Elo
 * 2) Entreno: Theme, Coordinates, Sound, Guided Pause, Auto-Advance Puzzles
 * 3) Voz: Up to 4 curated natural Spanish voices (zero synthetic pitch controls!) + 3 speed presets
 * 4) Sistema: Certified Offline PWA + Hidden Advanced Engine Toggle + JSON Backup + Reset
 */
export function SettingsView({
  settings,
  authUser,
  isOnline,
  cloudSyncing,
  lastCloudSyncAt,
  cloudSyncError,
  onCloudSyncNow,
  onUpdateSettings,
  onProgressReset,
}: SettingsViewProps) {
  const [section, setSection] = useState<SettingsSection>('account');
  const [showEngineAdvanced, setShowEngineAdvanced] = useState(false);
  const [showAiCard, setShowAiCard] = useState(true);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [geminiDraft, setGeminiDraft] = useState(settings.geminiApiKey ?? '');
  const [geminiTestState, setGeminiTestState] = useState<{
    loading: boolean;
    ok?: boolean;
    text?: string;
  }>({ loading: false });
  const [showGroqKey, setShowGroqKey] = useState(false);
  const [groqDraft, setGroqDraft] = useState(settings.groqApiKey ?? '');
  const [groqTestState, setGroqTestState] = useState<{
    loading: boolean;
    ok?: boolean;
    text?: string;
  }>({ loading: false });
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupMessage, setBackupMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null,
  );
  const [voices, setVoices] = useState<SpanishVoiceOption[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeAiProvider = resolveAiProvider(settings);

  useEffect(() => {
    setGeminiDraft(settings.geminiApiKey ?? '');
  }, [settings.geminiApiKey]);

  useEffect(() => {
    setGroqDraft(settings.groqApiKey ?? '');
  }, [settings.groqApiKey]);

  useEffect(() => {
    const loadVoices = () => setVoices(speechNarrator.listSpanishVoices());
    loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
      return () => window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    }
  }, []);

  const sparringInfo = useMemo(
    () => computeRecommendedSparringElo(settings.lichessProfile, settings.chessComProfile),
    [settings.lichessProfile, settings.chessComProfile],
  );

  const handleExportBackup = async () => {
    try {
      const json = await exportLocalBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chessopennings-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setBackupMessage({ kind: 'ok', text: 'Copia de seguridad descargada correctamente.' });
    } catch {
      setBackupMessage({ kind: 'err', text: 'No se pudo generar la copia de seguridad.' });
    }
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const res = await importLocalBackupJson(text);
      await onProgressReset();
      setBackupMessage({
        kind: 'ok',
        text: `Copia restaurada (${res.restoredChunks} bloques de progreso recuperados).`,
      });
    } catch (err) {
      setBackupMessage({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Archivo de copia no válido.',
      });
    }
  };

  const renderToggle = (active: boolean, onClick: () => void, onLabel = 'Activo', offLabel = 'No') => (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-2 rounded-xl text-xs font-black shrink-0 transition ${
        active ? 'bg-[#42C946] text-white' : 'bg-[var(--inset)] text-[var(--ink-50)]'
      }`}
    >
      {active ? onLabel : offLabel}
    </button>
  );

  return (
    <div className="w-full max-w-[600px] mx-auto px-3 pt-2.5 pb-24 space-y-3.5">
      {/* Clean 4-Section Switcher */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[var(--inset)]">
        {(
          [
            { id: 'account', label: 'Cuenta', icon: Cloud },
            { id: 'training', label: 'Entreno', icon: Sliders },
            { id: 'voice', label: 'Voz', icon: Volume2 },
            { id: 'system', label: 'Sistema', icon: Wrench },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`py-2 px-1 rounded-xl text-[11px] font-black flex items-center justify-center gap-1 transition ${
                active
                  ? 'bg-[var(--surface)] text-[#FF6600] shadow-2xs'
                  : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* SECTION 1: CUENTA, NUBE Y SINCRONIZACIÓN DE PARTIDAS              */}
      {/* ================================================================= */}
      {section === 'account' && (
        <div className="space-y-3.5">
          <AccountSyncCard
            user={authUser}
            isOnline={isOnline}
            syncing={cloudSyncing}
            lastSyncedAt={lastCloudSyncAt}
            syncError={cloudSyncError}
            onSyncNow={onCloudSyncNow}
          />

          <div className="lotus-card rounded-2xl p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4 text-[#FF6600]" />
                  Actualizar partidas al abrir la app
                </div>
                <div className="text-xs text-[var(--ink-50)]">
                  Sincroniza silenciosamente partidas nuevas de Lichess y Chess.com en segundo plano
                </div>
              </div>
              {renderToggle(
                settings.autoSyncGames !== false,
                () => void onUpdateSettings({ autoSyncGames: !(settings.autoSyncGames !== false) }),
              )}
            </div>

            <div className="border-t border-[var(--border)] pt-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--ink-70)]">Nivel automático de Sparring</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--orange-soft)] text-[#FF6600] font-black num-t">
                  {sparringInfo.elo} Elo
                </span>
              </div>
              <p className="text-[11px] text-[var(--ink-50)] leading-snug">
                Calculado automáticamente desde tus estadísticas ({sparringInfo.sourceLabel}) para
                jugar contra un rival de tu nivel. Puedes cambiarlo puntualmente dentro de Sparring.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SECTION 2: ENTRENAMIENTO, TABLERO Y PUZZLES                       */}
      {/* ================================================================= */}
      {section === 'training' && (
        <div className="lotus-card rounded-2xl p-4 space-y-4">
          {/* Theme */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold">Aspecto visual</div>
              <div className="text-xs text-[var(--ink-50)]">Modo claro cálido o modo oscuro</div>
            </div>
            <button
              type="button"
              onClick={() =>
                void onUpdateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
              }
              className="px-3.5 py-2 rounded-xl bg-[var(--inset)] text-xs font-black inline-flex items-center gap-1.5 shrink-0"
            >
              {settings.theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
              {settings.theme === 'light' ? 'Oscuro' : 'Claro'}
            </button>
          </div>

          {/* Board Coordinates */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <div>
              <div className="text-sm font-bold">Coordenadas en el tablero</div>
              <div className="text-xs text-[var(--ink-50)]">
                Mostrar letras (a–h) y números (1–8) en los bordes
              </div>
            </div>
            {renderToggle(
              settings.showCoordinates !== false,
              () =>
                void onUpdateSettings({ showCoordinates: !(settings.showCoordinates !== false) }),
              'Visibles',
              'Ocultas',
            )}
          </div>

          {/* Sound effects */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <div>
              <div className="text-sm font-bold">Sonidos de piezas y aciertos</div>
              <div className="text-xs text-[var(--ink-50)]">
                Efectos al mover, capturar y superar bloques
              </div>
            </div>
            {renderToggle(
              settings.soundEnabled,
              () => void onUpdateSettings({ soundEnabled: !settings.soundEnabled }),
              'Activo',
              'Silenciado',
            )}
          </div>

          {/* Guided Drill Flow */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <div>
              <div className="text-sm font-bold">Pausar explicación en modo guiado</div>
              <div className="text-xs text-[var(--ink-50)]">
                Detenerse tras cada jugada guiada para leer, o fluir estilo Lotus
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                void onUpdateSettings({
                  pauseOnExplanationInDrill: !settings.pauseOnExplanationInDrill,
                })
              }
              className={`px-3.5 py-2 rounded-xl text-xs font-black shrink-0 ${
                settings.pauseOnExplanationInDrill
                  ? 'bg-[#FF6600] text-white'
                  : 'bg-[var(--inset)] text-[var(--ink-70)]'
              }`}
            >
              {settings.pauseOnExplanationInDrill ? 'Pausar' : 'Fluido'}
            </button>
          </div>

          {/* Auto-advance Puzzles */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <div>
              <div className="text-sm font-bold">Siguiente puzzle automático</div>
              <div className="text-xs text-[var(--ink-50)]">
                Pasar al siguiente puzzle automáticamente tras resolver uno limpio
              </div>
            </div>
            {renderToggle(
              Boolean(settings.autoAdvancePuzzles),
              () => void onUpdateSettings({ autoAdvancePuzzles: !settings.autoAdvancePuzzles }),
              'Automático',
              'Manual',
            )}
          </div>

          {/* Quick Coach IA Toggle / Shortcut */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <div className="min-w-0">
              <div className="text-sm font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FF6600] shrink-0" />
                Explicaciones con IA (Coach IA)
              </div>
              <div className="text-xs text-[var(--ink-50)]">
                {activeAiProvider === 'off'
                  ? 'Desactivada · Solo Stockfish 19 determinista'
                  : activeAiProvider === 'gemini'
                    ? 'Gemini activo'
                    : 'Groq activo'}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {activeAiProvider !== 'off' && (
                <button
                  type="button"
                  onClick={() => void onUpdateSettings({ aiProvider: 'off' })}
                  className="px-2.5 py-2 rounded-xl bg-[var(--inset)] text-[var(--ink-70)] text-xs font-black hover:text-[#E53935] transition"
                >
                  Desactivar
                </button>
              )}
              <button
                type="button"
                onClick={() => setSection('system')}
                className="px-2.5 py-2 rounded-xl bg-[var(--orange-soft)] text-[#FF6600] text-xs font-black transition"
              >
                Configurar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SECTION 3: VOZ DEL ENTRENADOR (MÁX. 4 VOCES NATURALES, SIN PITCH) */}
      {/* ================================================================= */}
      {section === 'voice' && (
        <div className="lotus-card rounded-2xl p-4 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold flex items-center gap-1.5">
                {settings.voiceNarrationEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#FF6600]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[var(--ink-50)]" />
                )}
                Narración por voz
              </div>
              <div className="text-xs text-[var(--ink-50)]">
                Escucha las explicaciones y planes estratégicos
              </div>
            </div>
            {renderToggle(
              settings.voiceNarrationEnabled,
              () => {
                const next = !settings.voiceNarrationEnabled;
                if (!next) speechNarrator.stop();
                void onUpdateSettings({ voiceNarrationEnabled: next });
              },
              'Activa',
              'Desactivada',
            )}
          </div>

          {settings.voiceNarrationEnabled && (
            <div className="space-y-4 pt-3 border-t border-[var(--border)]">
              {/* Up to 4 curated natural voice cards */}
              <div className="space-y-2">
                <div className="text-xs font-black text-[var(--ink-70)]">
                  Elige una voz ({voices.length > 0 ? `${voices.length} seleccionadas` : 'voz del sistema'})
                </div>

                {voices.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {voices.map((v) => {
                      const selected =
                        settings.voiceURI === v.voiceURI ||
                        (!settings.voiceURI && v.voiceURI === voices[0]?.voiceURI);
                      return (
                        <div
                          key={v.voiceURI}
                          role="button"
                          tabIndex={0}
                          onClick={() => void onUpdateSettings({ voiceURI: v.voiceURI })}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              void onUpdateSettings({ voiceURI: v.voiceURI });
                            }
                          }}
                          className={`rounded-2xl p-3 border flex items-center justify-between gap-2 cursor-pointer transition ${
                            selected
                              ? 'bg-[var(--orange-soft)] border-[#FF6600]'
                              : 'bg-[var(--inset)]/60 border-[var(--border)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-black truncate flex items-center gap-1.5">
                              <span className="truncate">{v.name}</span>
                              {v.genderHint !== 'Neutro' && (
                                <span
                                  className={`px-1.5 py-0.5 rounded-full text-[9px] font-black shrink-0 ${
                                    v.genderHint === 'Hombre'
                                      ? 'bg-[#2563EB]/15 text-[#2563EB]'
                                      : 'bg-[#EC4899]/15 text-[#DB2777]'
                                  }`}
                                >
                                  {v.genderHint}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] font-semibold text-[var(--ink-50)]">
                              {v.lang.toLowerCase().includes('es-es')
                                ? 'Español (España)'
                                : v.lang.toLowerCase().includes('es-mx')
                                  ? 'Español (México)'
                                  : v.lang.toLowerCase().includes('es-ar')
                                    ? 'Español (Argentina)'
                                    : 'Español'}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void onUpdateSettings({ voiceURI: v.voiceURI });
                              speechNarrator.previewVoice(v.voiceURI);
                            }}
                            className="w-8 h-8 rounded-full lotus-btn-peach flex items-center justify-center shrink-0"
                            title={`Probar voz ${v.name}`}
                          >
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-xl bg-[var(--inset)] p-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-[var(--ink-70)]">
                      Voz en español predeterminada de este dispositivo
                    </span>
                    <button
                      type="button"
                      onClick={() => speechNarrator.previewVoice(null)}
                      className="px-3 py-1.5 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center gap-1 shrink-0"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Probar
                    </button>
                  </div>
                )}
              </div>

              {/* Clean 3-button Speed Selector */}
              <div className="space-y-1.5">
                <div className="text-xs font-black text-[var(--ink-70)]">Velocidad de lectura</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { label: 'Pausada', rate: 0.9 },
                    { label: 'Normal', rate: 1.0 },
                    { label: 'Ágil', rate: 1.15 },
                  ].map((opt) => {
                    const active = Math.abs(settings.voiceRate - opt.rate) < 0.04;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => void onUpdateSettings({ voiceRate: opt.rate })}
                        className={`py-2 rounded-xl text-xs font-black border transition ${
                          active
                            ? 'bg-[var(--orange-soft)] border-[#FF6600] text-[#FF6600]'
                            : 'bg-[var(--inset)]/60 border-[var(--border)] text-[var(--ink-70)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Auto-read in Explanations */}
              <div className="flex items-center justify-between gap-3 pt-1 border-t border-[var(--border)]">
                <div className="text-xs font-semibold text-[var(--ink-70)]">
                  Leer automáticamente en Explicaciones
                </div>
                {renderToggle(
                  settings.voiceAutoPlay,
                  () => void onUpdateSettings({ voiceAutoPlay: !settings.voiceAutoPlay }),
                  'Automática',
                  'Manual',
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* SECTION 4: OFFLINE, COPIA LOCAL Y MOTOR AVANZADO (OCULTO!)        */}
      {/* ================================================================= */}
      {section === 'system' && (
        <div className="space-y-3.5">
          <OfflineStatusCard isOnline={isOnline} />

          {/* Local JSON Backup & Restore */}
          <div className="lotus-card rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-black">Copia de seguridad manual (archivo JSON)</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => void handleExportBackup()}
                className="py-2.5 px-3 rounded-xl bg-[var(--inset)] text-xs font-black inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Exportar
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-2.5 px-3 rounded-xl bg-[var(--inset)] text-xs font-black inline-flex items-center justify-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                Importar
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleImportBackup(file);
                  e.target.value = '';
                }}
              />
            </div>
            {backupMessage && (
              <p
                className={`text-[11px] font-bold ${
                  backupMessage.kind === 'ok' ? 'text-[#2F8D1B]' : 'text-[#E53935]'
                }`}
              >
                {backupMessage.text}
              </p>
            )}
          </div>

          {/* Coach IA para jugadas «¿Y si...?»: Desactivada / Gemini (Gratis) / Groq */}
          <div className="lotus-card rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowAiCard((v) => !v)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left hover:bg-[var(--inset)]/50 transition"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-[#FF6600] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                    Coach IA («¿Y si...?» en el Árbol)
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[9px] font-black ${
                        activeAiProvider === 'off'
                          ? 'bg-[var(--inset)] text-[var(--ink-50)]'
                          : 'bg-[#38BA3C]/15 text-[#2F8D1B]'
                      }`}
                    >
                      {activeAiProvider === 'off'
                        ? 'Desactivada'
                        : activeAiProvider === 'gemini'
                          ? 'Gemini'
                          : 'Groq'}
                    </span>
                  </div>
                  <div className="text-[10px] text-[var(--ink-50)] truncate">
                    {activeAiProvider === 'off'
                      ? 'Solo Stockfish 19 + texto determinista 100% offline'
                      : 'Activa sobre Stockfish 19 (puedes apagarla sin borrar claves)'}
                  </div>
                </div>
              </div>
              {showAiCard ? (
                <ChevronUp className="w-4 h-4 text-[var(--ink-50)] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[var(--ink-50)] shrink-0" />
              )}
            </button>

            {showAiCard && (
              <div className="px-4 pb-4 pt-2 border-t border-[var(--border)] space-y-3">
                {/* 3-State AI Provider Selector */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--inset)]">
                  {(
                    [
                      { id: 'off', label: 'Desactivada' },
                      { id: 'gemini', label: 'Gemini (Gratis)' },
                      { id: 'groq', label: 'Groq' },
                    ] as const
                  ).map((opt) => {
                    const active = activeAiProvider === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => void onUpdateSettings({ aiProvider: opt.id })}
                        className={`py-2 px-1 rounded-lg text-[11px] font-black transition ${
                          active
                            ? 'bg-[var(--surface)] text-[#FF6600] shadow-2xs'
                            : 'text-[var(--ink-50)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {activeAiProvider === 'off' && (
                  <div className="rounded-xl bg-[var(--inset)]/70 p-3 text-[11px] text-[var(--ink-70)] leading-relaxed">
                    <strong>Modo solo Stockfish 19 activo.</strong> No se realizará ninguna llamada a
                    IA y siempre verás explicaciones deterministas 100% offline. Tus claves API
                    siguen guardadas por si quieres reactivar Gemini o Groq más adelante.
                  </div>
                )}

                {activeAiProvider === 'gemini' && (
                  <div className="space-y-3">
                    <div className="rounded-xl bg-[#2563EB]/8 border border-[#2563EB]/20 p-3 space-y-1.5 text-[11px] text-[var(--ink-70)] leading-snug">
                      <div className="font-black text-[#2563EB]">
                        Cómo conseguir tu clave gratuita de Gemini (sin tarjeta):
                      </div>
                      <ol className="list-decimal list-inside space-y-0.5">
                        <li>
                          Entra en{' '}
                          <a
                            href="https://aistudio.google.com/apikey"
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#2563EB] font-bold underline"
                          >
                            Google AI Studio
                          </a>{' '}
                          con tu cuenta de Google.
                        </li>
                        <li>Pulsa «Get API key» → «Create API key» y copia la clave (AIza…).</li>
                        <li>Pégala abajo, guarda y pulsa «Probar conexión».</li>
                      </ol>
                      <p className="text-[10px] text-[var(--ink-50)] pt-0.5">
                        La app detecta automáticamente el modelo Flash gratuito más reciente activo
                        en tu cuenta.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-[var(--ink-70)]">
                        Clave API de Gemini (empieza por AIza…)
                      </label>
                      <div className="flex items-center gap-1.5">
                        <div className="relative flex-1">
                          <input
                            type={showGeminiKey ? 'text' : 'password'}
                            value={geminiDraft}
                            onChange={(e) => setGeminiDraft(e.target.value)}
                            placeholder="AIza..."
                            className="w-full pl-3 pr-9 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-mono outline-none focus:border-[#FF6600]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowGeminiKey((v) => !v)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--ink-50)]"
                            title={showGeminiKey ? 'Ocultar' : 'Mostrar'}
                          >
                            {showGeminiKey ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setGeminiTestState({ loading: false });
                            void onUpdateSettings({
                              aiProvider: 'gemini',
                              geminiApiKey: geminiDraft.trim(),
                            });
                          }}
                          className="px-3 py-2 rounded-xl bg-[#FF6600] text-white text-xs font-black shrink-0"
                        >
                          Guardar
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={geminiTestState.loading || !geminiDraft.trim()}
                        onClick={async () => {
                          setGeminiTestState({ loading: true });
                          const res = await testGeminiConnection(
                            geminiDraft.trim(),
                            settings.geminiModel,
                          );
                          if (res.ok) {
                            await onUpdateSettings({
                              aiProvider: 'gemini',
                              geminiApiKey: geminiDraft.trim(),
                              geminiModel: res.model ?? settings.geminiModel ?? '',
                            });
                            setGeminiTestState({
                              loading: false,
                              ok: true,
                              text: `Conectado (${res.model}, ${res.latencyMs} ms).`,
                            });
                          } else {
                            setGeminiTestState({
                              loading: false,
                              ok: false,
                              text: res.error ?? 'Error al probar conexión con Gemini.',
                            });
                          }
                        }}
                        className="flex-1 py-2 px-3 rounded-xl bg-[var(--inset)] text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-45"
                      >
                        {geminiTestState.loading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Probando…
                          </>
                        ) : (
                          'Probar conexión'
                        )}
                      </button>
                      {settings.geminiApiKey?.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            setGeminiDraft('');
                            setGeminiTestState({ loading: false });
                            void onUpdateSettings({
                              geminiApiKey: '',
                              geminiModel: '',
                              aiProvider: 'off',
                            });
                          }}
                          className="py-2 px-3 rounded-xl bg-[#E53935]/10 text-[#E53935] text-xs font-black"
                        >
                          Quitar
                        </button>
                      )}
                    </div>

                    {geminiTestState.text && (
                      <p
                        className={`text-[11px] font-bold ${
                          geminiTestState.ok ? 'text-[#2F8D1B]' : 'text-[#E53935]'
                        }`}
                      >
                        {geminiTestState.text}
                      </p>
                    )}
                    {settings.geminiModel && !geminiTestState.text && (
                      <p className="text-[10px] text-[var(--ink-50)]">
                        Modelo activo detectado: <strong className="font-mono">{settings.geminiModel}</strong>
                      </p>
                    )}
                  </div>
                )}

                {activeAiProvider === 'groq' && (
                  <div className="space-y-3">
                    <p className="text-[11px] text-[var(--ink-70)] leading-snug">
                      Si añades tu clave gratuita de{' '}
                      <a
                        href="https://console.groq.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#FF6600] font-bold underline"
                      >
                        console.groq.com
                      </a>
                      , Groq redactará explicaciones sobre Stockfish 19 y se guardarán en caché
                      local. Tu clave solo se almacena en tu dispositivo y en tu cuenta privada.
                    </p>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black text-[var(--ink-70)]">
                        Clave API de Groq (empieza por gsk_…)
                      </label>
                      <div className="flex items-center gap-1.5">
                        <div className="relative flex-1">
                          <input
                            type={showGroqKey ? 'text' : 'password'}
                            value={groqDraft}
                            onChange={(e) => setGroqDraft(e.target.value)}
                            placeholder="gsk_..."
                            className="w-full pl-3 pr-9 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-mono outline-none focus:border-[#FF6600]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowGroqKey((v) => !v)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--ink-50)]"
                            title={showGroqKey ? 'Ocultar' : 'Mostrar'}
                          >
                            {showGroqKey ? (
                              <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                              <Eye className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setGroqTestState({ loading: false });
                            void onUpdateSettings({
                              aiProvider: 'groq',
                              groqApiKey: groqDraft.trim(),
                            });
                          }}
                          className="px-3 py-2 rounded-xl bg-[#FF6600] text-white text-xs font-black shrink-0"
                        >
                          Guardar
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-[11px] font-black text-[var(--ink-70)]">
                        Modelo preferido (con respaldo automático)
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {GROQ_MODELS.map((m) => {
                          const active = (settings.groqModel || GROQ_MODELS[0].id) === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => void onUpdateSettings({ groqModel: m.id })}
                              className={`px-3 py-2 rounded-xl border text-left transition ${
                                active
                                  ? 'bg-[var(--orange-soft)] border-[#FF6600]'
                                  : 'bg-[var(--inset)]/60 border-[var(--border)]'
                              }`}
                            >
                              <div className="text-xs font-black text-[var(--ink)]">{m.label}</div>
                              <div className="text-[10px] text-[var(--ink-50)]">{m.note}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={groqTestState.loading || !groqDraft.trim()}
                        onClick={async () => {
                          setGroqTestState({ loading: true });
                          const res = await testGroqConnection(groqDraft.trim(), settings.groqModel);
                          if (res.ok) {
                            await onUpdateSettings({
                              aiProvider: 'groq',
                              groqApiKey: groqDraft.trim(),
                              groqModel: res.model ?? settings.groqModel,
                            });
                            setGroqTestState({
                              loading: false,
                              ok: true,
                              text: `Conectado (${res.model}, ${res.latencyMs} ms).`,
                            });
                          } else {
                            setGroqTestState({
                              loading: false,
                              ok: false,
                              text: res.error ?? 'Error al probar conexión.',
                            });
                          }
                        }}
                        className="flex-1 py-2 px-3 rounded-xl bg-[var(--inset)] text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-45"
                      >
                        {groqTestState.loading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Probando…
                          </>
                        ) : (
                          'Probar conexión'
                        )}
                      </button>
                      {settings.groqApiKey?.trim() && (
                        <button
                          type="button"
                          onClick={() => {
                            setGroqDraft('');
                            setGroqTestState({ loading: false });
                            void onUpdateSettings({ groqApiKey: '', aiProvider: 'off' });
                          }}
                          className="py-2 px-3 rounded-xl bg-[#E53935]/10 text-[#E53935] text-xs font-black"
                        >
                          Quitar
                        </button>
                      )}
                    </div>

                    {groqTestState.text && (
                      <p
                        className={`text-[11px] font-bold ${
                          groqTestState.ok ? 'text-[#2F8D1B]' : 'text-[#E53935]'
                        }`}
                      >
                        {groqTestState.text}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* HIDDEN / COLLAPSED BY DEFAULT: Stockfish 19 Engine Advanced Settings */}
          <div className="lotus-card rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowEngineAdvanced((v) => !v)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left hover:bg-[var(--inset)]/50 transition"
            >
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#2563EB]" />
                <div>
                  <div className="text-xs font-black">Ajustes avanzados del motor</div>
                  <div className="text-[10px] text-[var(--ink-50)]">
                    Solo para usuarios avanzados (Stockfish 19)
                  </div>
                </div>
              </div>
              {showEngineAdvanced ? (
                <ChevronUp className="w-4 h-4 text-[var(--ink-50)] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[var(--ink-50)] shrink-0" />
              )}
            </button>

            {showEngineAdvanced && (
              <div className="px-4 pb-4 pt-2 border-t border-[var(--border)] space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-[var(--ink-70)]">
                    <span>Profundidad de análisis (MultiPV 3)</span>
                    <span className="num-t font-black text-[#2563EB]">
                      Depth {settings.analysisDepth}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="20"
                    step="1"
                    value={settings.analysisDepth}
                    onChange={(e) =>
                      void onUpdateSettings({ analysisDepth: Number(e.target.value) })
                    }
                    className="w-full accent-[#2563EB]"
                  />
                  <p className="text-[10px] text-[var(--ink-50)]">
                    Mayor profundidad aumenta la precisión de las variantes calculadas, pero consume
                    más batería en móviles. Valor recomendado: 16.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Danger zone */}
          <div className="lotus-card rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-black uppercase tracking-wider text-[#E53935]">
              Reiniciar datos locales
            </div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3.5 py-2 rounded-xl bg-[#E53935]/10 text-[#E53935] text-xs font-black inline-flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                Reiniciar todo el progreso y dominio
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await resetAllProgress();
                    await onProgressReset();
                    setConfirmReset(false);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#E53935] text-white text-xs font-black"
                >
                  Sí, borrar progreso
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3.5 py-2 rounded-xl bg-[var(--inset)] text-xs font-bold"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
