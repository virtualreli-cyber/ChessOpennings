import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  HardDrive,
  RefreshCw,
  Smartphone,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { countImportedGamesBySource } from '../db/database';
import { ALL_OPENING_LINES, ALL_REPERTOIRES } from '../data/openings/repertoires';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface OfflineStatusCardProps {
  isOnline: boolean;
}

interface OfflineAudit {
  swActive: boolean;
  stockfishCached: boolean;
  puzzlesCached: boolean;
  storedGamesCount: number;
  usageMb: string | null;
}

/**
 * Phase 5 Offline Certification Panel:
 * Verifies local PWA cache (Service Worker, Stockfish 19 WASM, 12k Lichess puzzles,
 * 60 opening lines, local IndexedDB games) and offers 1-tap Offline Prep + PWA Install.
 */
export function OfflineStatusCard({ isOnline }: OfflineStatusCardProps) {
  const [audit, setAudit] = useState<OfflineAudit>({
    swActive: false,
    stockfishCached: false,
    puzzlesCached: false,
    storedGamesCount: 0,
    usageMb: null,
  });
  const [checking, setChecking] = useState(false);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);

  const runAudit = useCallback(async (warmUp = false) => {
    setChecking(true);
    try {
      const base = import.meta.env.BASE_URL || '/';
      const prefix = base.endsWith('/') ? base : `${base}/`;
      const wasmUrl = `${prefix}engine/stockfish-19-lite-single.wasm`;
      const jsUrl = `${prefix}engine/stockfish-19-lite-single.js`;
      const puzzlesUrl = `${prefix}data/puzzles-12k.json`;

      if (warmUp && navigator.onLine) {
        await Promise.allSettled([
          fetch(wasmUrl, { cache: 'force-cache' }),
          fetch(jsUrl, { cache: 'force-cache' }),
          fetch(puzzlesUrl, { cache: 'force-cache' }),
        ]);
      }

      const swActive = Boolean(
        'serviceWorker' in navigator && (await navigator.serviceWorker.getRegistration()),
      );

      let stockfishCached = false;
      let puzzlesCached = false;
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        for (const name of cacheNames) {
          const cache = await caches.open(name);
          const keys = await cache.keys();
          for (const req of keys) {
            if (req.url.includes('stockfish-19-lite-single.wasm')) stockfishCached = true;
            if (req.url.includes('puzzles-12k.json')) puzzlesCached = true;
          }
        }
      }

      const counts = await countImportedGamesBySource();
      let usageMb: string | null = null;
      if ('storage' in navigator && typeof navigator.storage.estimate === 'function') {
        const est = await navigator.storage.estimate();
        if (typeof est.usage === 'number') {
          usageMb = (est.usage / (1024 * 1024)).toFixed(1);
        }
      }

      setAudit({
        swActive,
        stockfishCached,
        puzzlesCached,
        storedGamesCount: counts.total,
        usageMb,
      });
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    void runAudit(false);

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, [runAudit]);

  const fullyReady = audit.swActive && audit.stockfishCached && audit.puzzlesCached;

  return (
    <div className="lotus-card rounded-2xl p-4 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              isOnline
                ? 'bg-[#42C946]/15 text-[#2F8D1B]'
                : 'bg-amber-500/18 text-amber-700 dark:text-amber-300'
            }`}
          >
            {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
          </span>
          <div>
            <h3 className="text-sm font-black">Modo Sin Conexión (PWA Offline)</h3>
            <p className="text-[11px] text-[var(--ink-50)]">
              {isOnline ? 'Conectado · caché local lista' : 'Trabajando 100% sin internet'}
            </p>
          </div>
        </div>

        {audit.usageMb !== null && (
          <span className="px-2 py-1 rounded-lg bg-[var(--inset)] text-[10px] font-black text-[var(--ink-70)] inline-flex items-center gap-1 num-t shrink-0">
            <HardDrive className="w-3 h-3" />
            {audit.usageMb} MB
          </span>
        )}
      </div>

      {/* Checklist of offline-ready subsystems */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
        {[
          {
            label: `${ALL_REPERTOIRES.length} aperturas (${ALL_OPENING_LINES.length} variantes)`,
            ready: true,
          },
          { label: 'Motor Stockfish 19 NNUE local', ready: audit.stockfishCached },
          { label: '12.000 puzzles reales de Lichess', ready: audit.puzzlesCached },
          {
            label: `Partidas guardadas (${audit.storedGamesCount})`,
            ready: true,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-[var(--inset)]/70 px-3 py-2 flex items-center justify-between gap-2"
          >
            <span className="font-semibold truncate">{item.label}</span>
            <CheckCircle2
              className={`w-4 h-4 shrink-0 ${
                item.ready ? 'text-[#2F8D1B]' : 'text-[var(--ink-50)] opacity-45'
              }`}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={checking}
          onClick={() => void runAudit(true)}
          className="flex-1 py-2.5 px-3 rounded-xl bg-[var(--inset)] hover:bg-[var(--orange-soft)] text-xs font-black text-[var(--ink)] hover:text-[#FF6600] inline-flex items-center justify-center gap-1.5 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
          {fullyReady ? 'Verificar caché offline' : 'Descargar todo para modo offline'}
        </button>

        {installEvent && !isStandalone && (
          <button
            type="button"
            onClick={async () => {
              await installEvent.prompt();
              await installEvent.userChoice;
              setInstallEvent(null);
            }}
            className="py-2.5 px-3.5 rounded-xl lotus-btn-orange text-xs font-black inline-flex items-center gap-1.5 shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Instalar app
          </button>
        )}
      </div>

      {!isStandalone && !installEvent && (
        <div className="rounded-xl bg-[var(--inset)]/55 px-3 py-2 text-[11px] text-[var(--ink-70)] flex items-start gap-2">
          <Smartphone className="w-4 h-4 text-[#FF6600] shrink-0 mt-0.5" />
          <span>
            En iPhone/iPad (Safari) pulsa <strong>Compartir → Añadir a pantalla de inicio</strong>{' '}
            para abrir ChessOpennings a pantalla completa incluso en modo avión.
          </span>
        </div>
      )}
    </div>
  );
}
