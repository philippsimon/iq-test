# Tasks

## 1. Language detection

- [x] 1.1 Add `pt-BR` and `pt-PT` to `SUPPORTED_LOCALES` and `matchLocale` for region-aware detection (verify: detection unit tests)
- [x] 1.2 Load the new global message files in `src/i18n/index.ts`; language names in every locale (verify: typecheck)

## 2. Translations

- [x] 2.1 `src/i18n/locales/pt-BR.json` and `pt-PT.json` (verify: key parity unit test)
- [x] 2.2 `locales/pt-BR.json` and `locales/pt-PT.json` in all ten subtests (verify: key parity + file presence unit tests)
- [x] 2.3 Similarities item banks `items.pt-BR.ts`, `items.pt-PT.ts` (2 + 24 items) (verify: generator unit tests)
- [x] 2.4 Verbal reasoning item banks `items.pt-BR.ts`, `items.pt-PT.ts` (1 + 12 items, same type mix) (verify: generator unit tests)
- [x] 2.5 Symbol search accepts S as yes (verify: `keyToAnswer` unit test)

## 3. UI tests and docs

- [x] 3.1 Playwright: home in pt-BR and pt-PT, `pt` / `pt-AO` / `pt-MZ` detection, switching between the variants (verify: `e2e/app-shell.spec.ts`)
- [x] 3.2 Playwright: similarities, verbal reasoning and symbol search runs in pt-BR and pt-PT next to English and German (verify: `npm run test:e2e`)
- [x] 3.3 ADR-0012, README, AGENTS.md and subtest guide updated (verify: ADR index lists 0012)
- [x] 3.4 `npm run check` passes (verify: command exits 0)
