import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: (globalThis as any).process?.env?.SANDBOX_BUILD ? { outDir: 'dist-sandbox', rollupOptions: { output: { inlineDynamicImports: true } } } : undefined,
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
