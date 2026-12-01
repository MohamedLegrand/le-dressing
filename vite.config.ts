/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Pré-optimise au démarrage les dépendances chargées par des pages « lazy » :
  // évite l'erreur « 504 Outdated Optimize Dep » à la première visite de ces pages.
  optimizeDeps: {
    include: [
      '@emailjs/browser',
      'react-hook-form',
      '@hookform/resolvers/zod',
      'zod',
      'leaflet',
      'react-leaflet',
    ],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
});
