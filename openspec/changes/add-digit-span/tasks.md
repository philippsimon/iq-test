# Tasks

## 1. Generator

- [x] 1.1 Seeded generator for practice and scored trials of all three parts, answer key, exact-match scoring, discontinue rule and timing constants (`generator.ts`)
- [x] 1.2 Unit tests for determinism, lengths, digit rules, answer key, scoring and discontinue rule (`npm run test:unit`)

## 2. UI

- [x] 2.1 `DigitSpanTrial.vue`: timed presentation, keypad + keyboard input, practice feedback, test hooks (verified by e2e)
- [x] 2.2 `DigitSpan.vue`: three-part flow inside `SubtestFrame`, `?fast=1` mode (verified by e2e)
- [x] 2.3 `index.ts` (WMI, order 40) and EN/DE locale files with matching keys (i18n key parity unit test)

## 3. Verification

- [x] 3.1 Playwright test of a full run in English and German with right and wrong answers, keypad and keyboard input, discontinue rule, final score and battery page result (`e2e/wisc-v-digit-span.spec.ts`)
- [x] 3.2 Playwright test of the normal presentation timing
- [x] 3.3 `npm run check` passes; screenshots regenerated and reviewed in EN and DE

## Workflow follow-up

- Merge `feature/add-digit-span` and run `openspec archive add-digit-span -y`.
