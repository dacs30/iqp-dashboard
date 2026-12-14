import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Deployed to GitHub Pages at https://dacs30.github.io/iqp-dashboard/
  base: '/iqp-dashboard/',
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
