import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Cpu,
  Moon,
  Play,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AccountSyncCard } from './AccountSyncCard';
import { OfflineStatusCard } from './OfflineStatusCard';
import { resetAllProgress } from '../db/database';
import { speechNarrator, type SpanishVoiceOption } from '../engine/speechNarrator';
import {
  getOpeningRequestWebhookUrl,
  setLocalOpeningRequestWebhookUrl,
} from '../services/openingRequestService';
import type { AppSettings } from '../types/chess';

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
  const [confirmReset, setConfirmReset] = useState(false);
  const [webhookInput, setWebhookInput] = useState(() => getOpeningRequestWebhookUrl());
  const [webhookSaved, setWebhookSaved] = useState(false);
  const [voices, setVoices] = useState<SpanishVoiceOption[]>([]);

  useEffect(() => {
    const loadVoices = () => setVoices(speechNarrator.listSpanishVoices());
    loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
      return () => window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    }
  }, []);

  return (
    <div className="w-full max-w-[600px] mx-auto px-3 pt-3 pb-24 space-y-4">
      {/* Phase 4: Firebase Account & Cloud Sync */}
      <AccountSyncCard
        user={authUser}
        isOnline={isOnline}
        syncing={cloudSyncing}
        lastSyncedAt={lastCloudSyncAt}
        syncError={cloudSyncError}
        onSyncNow={onCloudSyncNow}
      />

      {/* Phase 5: Certified Offline PWA Status */}
      <OfflineStatusCard isOnline={isOnline} />

      <div className="lotus-card rounded-2xl p-4 space-y-4">
        <h2 className="text-base font-black">Preferencias de ChessOpennings</h2>

        {/* Theme */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold">Aspecto visual</div>
            <div className="text-xs text-[var(--ink-50)]">Modo claro cálido (Lotus) o modo oscuro</div>
          </div>
          <button
            type="button"
            onClick={() =>
              void onUpdateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
            }
            className="px-3.5 py-2 rounded-xl bg-[var(--inset)] text-xs font-black inline-flex items-center gap-1.5"
          >
            {settings.theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            {settings.theme === 'light' ? 'Oscuro' : 'Claro'}
          </button>
        </div>

        {/* Sound effects */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <div>
            <div className="text-sm font-bold">Sonidos de piezas y aciertos</div>
            <div className="text-xs text-[var(--ink-50)]">Efectos táctiles al mover, capturar y completar bloques</div>
          </div>
          <button
            type="button"
            onClick={() => void onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
            className={`px-3.5 py-2 rounded-xl text-xs font-black ${
              settings.soundEnabled
                ? 'bg-[#42C946] text-white'
                : 'bg-[var(--inset)] text-[var(--ink-50)]'
            }`}
          >
            {settings.soundEnabled ? 'Activo' : 'Silenciado'}
          </button>
        </div>

        {/* Optional Pause-to-Read in Drill */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <div>
            <div className="text-sm font-bold">Pausar explicación en modo guiado</div>
            <div className="text-xs text-[var(--ink-50)]">
              Si lo activas, cada jugada guiada se detiene mostrando la explicación hasta pulsar «Continuar». Si está desactivado (estilo Lotus), entrenas fluido y abres el botón naranja «Explicaciones» cuando quieras.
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
            {settings.pauseOnExplanationInDrill ? 'Pausar' : 'Fluido Lotus'}
          </button>
        </div>
      </div>

      {/* Voice Narration Card (with Male/Female Spanish Voice Picker + Pitch + Test) */}
      <div className="lotus-card rounded-2xl p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-bold flex items-center gap-1.5">
              {settings.voiceNarrationEnabled ? (
                <Volume2 className="w-4 h-4 text-[#FF6600]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[var(--ink-50)]" />
              )}
              Narración por voz en español
            </div>
            <div className="text-xs text-[var(--ink-50)]">
              Elige voz masculina o femenina disponible en tu dispositivo
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !settings.voiceNarrationEnabled;
              if (!next) speechNarrator.stop();
              void onUpdateSettings({ voiceNarrationEnabled: next });
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black ${
              settings.voiceNarrationEnabled
                ? 'bg-[#FF6600] text-white'
                : 'bg-[var(--inset)] text-[var(--ink-50)]'
            }`}
          >
            {settings.voiceNarrationEnabled ? 'Activa' : 'Desactivada'}
          </button>
        </div>

        {settings.voiceNarrationEnabled && (
          <div className="space-y-3 pt-2 border-t border-[var(--border)]">
            {/* Voice selector dropdown + Preview button */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[var(--ink-70)] block">
                Voz del entrenador ({voices.length} voces en español detectadas)
              </label>
              <div className="flex gap-2">
                <select
                  value={settings.voiceURI ?? ''}
                  onChange={(e) => {
                    const nextUri = e.target.value || null;
                    void onUpdateSettings({ voiceURI: nextUri });
                  }}
                  className="flex-1 px-3 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-semibold focus:outline-none focus:border-[#FF6600]"
                >
                  <option value="">Automática (Español predeterminado)</option>
                  {voices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => speechNarrator.previewVoice(settings.voiceURI, settings.voicePitch)}
                  className="px-3 py-2 rounded-xl lotus-btn-peach text-xs font-black inline-flex items-center gap-1 shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Probar
                </button>
              </div>
              {voices.length === 0 && (
                <p className="text-[11px] text-[var(--ink-50)]">
                  Este navegador usa una única voz predeterminada; puedes ajustar el tono más abajo para conseguir un timbre más grave o masculino.
                </p>
              )}
            </div>

            {/* Pitch slider (Grave/Masculino <-> Normal <-> Agudo) */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-[var(--ink-70)]">
                <span>Tono de voz (grave / masculino ↔ agudo)</span>
                <span className="num-t font-black">{settings.voicePitch.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.75"
                max="1.15"
                step="0.05"
                value={settings.voicePitch}
                onChange={(e) => void onUpdateSettings({ voicePitch: Number(e.target.value) })}
                className="w-full accent-[#FF6600]"
              />
            </div>

            {/* Speed slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-[var(--ink-70)]">
                <span>Velocidad de narración</span>
                <span className="num-t font-black">{settings.voiceRate.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.85"
                max="1.25"
                step="0.05"
                value={settings.voiceRate}
                onChange={(e) => void onUpdateSettings({ voiceRate: Number(e.target.value) })}
                className="w-full accent-[#FF6600]"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="text-xs font-semibold text-[var(--ink-70)]">
                Leer automáticamente al avanzar en Explicaciones
              </div>
              <button
                type="button"
                onClick={() => void onUpdateSettings({ voiceAutoPlay: !settings.voiceAutoPlay })}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  settings.voiceAutoPlay
                    ? 'bg-[#42C946] text-white'
                    : 'bg-[var(--inset)] text-[var(--ink-50)]'
                }`}
              >
                {settings.voiceAutoPlay ? 'Automática' : 'Manual'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stockfish 19 NNUE Settings */}
      <div className="lotus-card rounded-2xl p-4 space-y-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#2563EB]" />
          <h3 className="text-sm font-black">Motor local Stockfish 19 NNUE</h3>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold text-[var(--ink-70)]">
            <span>Profundidad de análisis (MultiPV 3)</span>
            <span className="num-t font-black text-[#2563EB]">Depth {settings.analysisDepth}</span>
          </div>
          <input
            type="range"
            min="12"
            max="20"
            step="1"
            value={settings.analysisDepth}
            onChange={(e) => void onUpdateSettings({ analysisDepth: Number(e.target.value) })}
            className="w-full accent-[#2563EB]"
          />
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold text-[var(--ink-70)]">
            <span>Nivel del sparring (jugar desde fin de teoría)</span>
            <span className="num-t font-black text-[#FF6600]">{settings.sparringElo} Elo</span>
          </div>
          <input
            type="range"
            min="1000"
            max="2400"
            step="100"
            value={settings.sparringElo}
            onChange={(e) => void onUpdateSettings({ sparringElo: Number(e.target.value) })}
            className="w-full accent-[#FF6600]"
          />
        </div>
      </div>

      {/* Optional Admin Webhook URL for Opening Requests (only shown if not pre-configured at build) */}
      {!import.meta.env.VITE_OPENING_REQUEST_WEBHOOK_URL && (
        <div className="lotus-card rounded-2xl p-4 space-y-2.5">
          <div className="text-xs font-black">Webhook de peticiones (Google Apps Script)</div>
          <p className="text-[11px] text-[var(--ink-50)] leading-snug">
            URL pública de tu Web App de Google Apps Script para recibir peticiones de nuevas
            aperturas o líneas sin exponer ninguna dirección de correo en la web.
          </p>
          <div className="flex gap-2">
            <input
              type="url"
              value={webhookInput}
              onChange={(e) => {
                setWebhookInput(e.target.value);
                setWebhookSaved(false);
              }}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[var(--inset)] border border-[var(--border)] text-xs font-medium focus:outline-none focus:border-[#FF6600]"
            />
            <button
              type="button"
              onClick={() => {
                setLocalOpeningRequestWebhookUrl(webhookInput);
                setWebhookSaved(true);
              }}
              className="px-3.5 py-2 rounded-xl lotus-btn-orange text-xs font-black shrink-0"
            >
              {webhookSaved ? 'Guardado' : 'Guardar'}
            </button>
          </div>
        </div>
      )}

      {/* Danger zone */}
      <div className="lotus-card rounded-2xl p-4 space-y-2.5">
        <div className="text-xs font-black uppercase tracking-wider text-[#E53935]">
          Progreso local (IndexedDB)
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
  );
}
