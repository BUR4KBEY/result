import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  platform: 'node',
  // keep the .js/.mjs and .d.ts/.d.mts names the exports map points at
  fixedExtension: false,
  dts: true
});
