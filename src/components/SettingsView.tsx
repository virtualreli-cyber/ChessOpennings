import { useState } from 'react';
import {
  Cpu,
  Moon,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { resetAllProgress } from '../db/database';
import { speechNarrator } from '../engine/speechNarrator';
import type { AppSettings } from '../types/chess';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  onProgressReset: () => Promise<void>;
}

export function SettingsView({
  settings,
  onUpdateSettings,
  onProgressReset,
}: SettingsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="w-full max-w-[600px] mx-auto px-3 pt-3 pb-10 space-y-4">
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

        {/* Voice narration */}
        <div className="space-y-3 border-t border-[var(--border)] pt-3">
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
                Lee en voz alta las explicaciones de cada jugada y los planes estratégicos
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
            <>
              <div className="flex items-center justify-between gap-3 pl-2">
                <div className="text-xs font-semibold text-[var(--ink-70)]">
                  Narración automática en cada jugada del entrenamiento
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
                  {settings.voiceAutoPlay ? 'Automática' : 'Solo bajo demanda'}
                </button>
              </div>

              <div className="space-y-1 pl-2">
                <div className="flex justify-between text-xs font-semibold text-[var(--ink-70)]">
                  <span>Velocidad de voz</span>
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
            </>
          )}
        </div>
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

      {/* Danger zone: Reset progress */}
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
            Reiniciar todo el progreso SRS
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
