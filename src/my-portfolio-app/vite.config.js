import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages uses the site's custom domain: https://sato-engineer.com/.
  base: '/',
  server: { port: 3000, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
