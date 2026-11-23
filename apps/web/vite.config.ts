import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base './' membuat build dapat dihosting di root domain maupun subpath (mis. GitHub Pages)
// karena aplikasi memakai router berbasis state, bukan URL.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false
  }
});
