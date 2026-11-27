# Changelog

## Unreleased

### Changed

- Ship an ES module build (`dist/index.mjs`) next to the CommonJS build, selected through an `exports` map. Deep imports such as `@burakbey/result/dist/index.js` are no longer allowed; import from `@burakbey/result`.
- Declare `engines.node` as `>=22` (Node.js 20 and older are end-of-life).
- Mark the package as `sideEffects: false` so bundlers can tree-shake it.

### Internal

- Update the toolchain: TypeScript 6, tsup 9, pnpm 12. Tests run on Vitest instead of Jest; Biome replaces ESLint and Prettier.
- CI tests on Node.js 22, 24 and 26 with SHA-pinned actions; publishing supports npm trusted publishing (OIDC).
