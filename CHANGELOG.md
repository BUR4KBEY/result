# Changelog

## 2.1.0

### Changed

- Releases publish through npm trusted publishing only; the `NPM_TOKEN` fallback is gone.
- The README no longer has a Support section.

## 2.0.0

### Changed

- Ship an ES module build (`dist/index.mjs`) next to the CommonJS build, selected through an `exports` map. Deep imports such as `@burakbey/result/dist/index.js` are no longer allowed; import from `@burakbey/result`.
- Declare `engines.node` as `>=22` (Node.js 20 and older are end-of-life).
- Mark the package as `sideEffects: false` so bundlers can tree-shake it.

### Internal

- Update the toolchain: TypeScript 7, pnpm 12. tsdown replaces tsup (same published files), tests run on Vitest instead of Jest, and Biome replaces ESLint and Prettier.
- CI tests on Node.js 22, 24 and 26 with SHA-pinned actions; publishing supports npm trusted publishing (OIDC).
