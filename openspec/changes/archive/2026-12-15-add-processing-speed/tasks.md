## 1. Shared building blocks

- [x] 1.1 Add 12 original symbols with ids and families plus `SymbolGlyph.vue` in `src/batteries/_shared/symbols/`; verify with a unit test (unique ids, 12 symbols)
- [x] 1.2 Add the countdown composable and `?time=` parser in `src/batteries/_shared/timing.ts`; verify with unit tests for parsing and clamping

## 2. Coding subtest

- [x] 2.1 Generator (key, palette order, digits, practice) with unit tests for determinism, balance, no repeats and answer key
- [x] 2.2 UI (`Coding.vue`, runner), `index.ts`, EN/DE locales; verify with `npm run typecheck` and the locale parity test
- [x] 2.3 Playwright test `e2e/wisc-v-coding.spec.ts`: practice and scored phase with time-out in English and German

## 3. Symbol-search subtest

- [x] 3.1 Generator with unit tests for determinism, 50 % yes, answer-key correctness and distractor similarity
- [x] 3.2 UI (`SymbolSearch.vue`, runner, keyboard shortcuts), `index.ts`, EN/DE locales; verify with `npm run typecheck`
- [x] 3.3 Playwright test `e2e/wisc-v-symbol-search.spec.ts`: practice, keyboard and button answers, time-out in English and German

## 4. Verification

- [x] 4.1 `PW_PORT=4183 npm run check` passes
- [x] 4.2 Screenshots regenerated and reviewed (`npm run screenshots`), coding/symbol-search PNGs committed
- [x] 4.3 `openspec validate add-processing-speed --strict` passes
