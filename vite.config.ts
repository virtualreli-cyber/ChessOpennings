import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const base = mode === 'production' ? '/ChessOpennings/' : '/';

  return {
    base,
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
              return 'vendor-react';
            }
            if (
              id.includes('node_modules/chess.js') ||
              id.includes('node_modules/chessground') ||
              id.includes('node_modules/dexie')
            ) {
              return 'vendor-chess';
            }
            return undefined;
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'icon-192.png',
          'icon-512.png',
          'icon-maskable-512.png',
          'engine/stockfish-19-lite-single.js',
          'engine/stockfish-19-lite-single.wasm',
          'data/puzzles-12k.json',
        ],
        manifest: {
          name: 'ChessOpennings — Maestro de Aperturas',
          short_name: 'ChessOpennings',
          description:
            'Entrenamiento determinista de aperturas, fundamentos y finales al estilo Lotus Chess con teoría profunda, narración jugada a jugada, 12.000 puzzles de Lichess y Stockfish 19 NNUE.',
          theme_color: '#F6F4F1',
          background_color: '#F6F4F1',
          display: 'standalone',
          orientation: 'portrait',
          start_url: base,
          scope: base,
          lang: 'es',
          icons: [
            {
              src: 'icon-192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'icon-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: 'icon-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: 'icon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,svg,png,wasm,json}'],
        },
      }),
    ],
  };
});
