# Tasks

## 1. Tooling

- [x] 1.1 Scaffold Vite + Vue 3 + TS; add Tailwind v4, vue-i18n, vue-router, Vitest, Playwright (verify: `npm run build` succeeds)
- [x] 1.2 Add `npm run check` combining typecheck, unit, build, e2e (verify: command exits 0)

## 2. Core engine

- [x] 2.1 `src/core/rng.ts` seeded RNG with unit tests (verify: same seed → same sequence)
- [x] 2.2 `src/core/types.ts`, `results.ts` (localStorage), `scoring.ts` index summary with unit tests (verify: 50 % + 70 % → 60 %)
- [x] 2.3 Battery/subtest registry via `import.meta.glob` (verify: unit test lists batteries)

## 3. i18n

- [x] 3.1 `detectLocale` pure function + unit tests for `de-AT`, `fr-FR`, stored override
- [x] 3.2 EN/DE locale files + key parity unit test
- [x] 3.3 Language switcher with persistence and `<html lang>` (verify: Playwright EN and DE)

## 4. Shell UI

- [x] 4.1 Header, footer with non-affiliation notice, disclaimer component
- [x] 4.2 Home with battery catalog, About page, Battery page, Results page with delete (verify: Playwright in EN and DE)

## 5. Delivery

- [x] 5.1 Playwright screenshot spec writing `docs/screenshots/{en,de}-*.png`
- [x] 5.2 GitHub Actions CI + Pages deploy (verify: workflow run green, site reachable)
