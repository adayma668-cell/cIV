import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'tailwindcss'],
  banner: {
    js: '// @continuous-intelligence/civ-ui - UI Components & Design System',
  },
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
});
