import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Für GitHub Pages: BASE_PATH=/chess-trainer/ (setzt der Workflow automatisch)
const base = process.env.BASE_PATH || '/';

// Sichtbare Versionsnummer (Datum + Uhrzeit des Builds, deutsche Zeit)
const BUILD = process.env.BUILD_ID || new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');

export default defineConfig({
  base,
  define: { __BUILD__: JSON.stringify(BUILD) },
  server: { host: true },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200 },
  test: { include: ['tests/**/*.test.ts'] },
  plugins: [
    // version.json (nicht im Offline-Speicher): damit merkt die App eine neue Version auch dann, wenn das Update hängt
    { name: 'version-json', generateBundle(this: any) { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD }) }); } },
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Schach-Eröffnungstrainer',
        short_name: 'Eröffnungen',
        description: 'Königsindisch lernen: Spaced Repetition, Erklärungen zu jedem Zug, Sparring nach Lichess-Statistik.',
        lang: 'de',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'any',
        background_color: '#15110f',
        theme_color: '#15110f',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,json,wasm,webmanifest}'],
        globIgnores: ['**/version.json'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        clientsClaim: true,
        skipWaiting: true,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
} as any);
