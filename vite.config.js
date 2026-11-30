// Vite configuration with PWA support
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Portfolio',
        short_name: 'Portfolio',
        start_url: '.',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#000000',
        icons: [
          {
            src: 'public/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],
  build: {
    target: 'es2020',
    minify: 'esbuild',
    chunkSizeWarningLimit: 500
  },
  // WSL2 monta F: como 9p, que no propaga inotify: sin polling el HMR no
  // detecta cambios hasta reiniciar el server. Solo afecta a `npm run dev`.
  server: {
    watch: {
      usePolling: true,
      interval: 300
    }
  }
});