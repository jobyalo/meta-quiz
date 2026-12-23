import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/meta-quiz/', // GitHub Pages serves the app under this path
  plugins: [react()],
  server: { port: 3000, open: true },
  build: { outDir: 'build' },
});
