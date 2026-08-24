import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.png'],
      manifest: {
        name: 'PREGO — Go Pregnant',
        short_name: 'PREGO',
        description: 'Pendamping kehamilan berbasis minggu gestasi untuk ibu hamil pertama kali.',
        lang: 'id',
        theme_color: '#FFF9F5',
        background_color: '#FFF9F5',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/icon.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}']
      }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    css: false,
    exclude: ['node_modules/**', 'e2e/**', 'playwright.config.ts']
  }
});
