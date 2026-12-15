# Tasks

## 1. Generator

- [x] 1.1 Implement seeded rule plan with eight rule families and 12 levels in `generator.ts`
- [x] 1.2 Add uniqueness check (generic model fitting) and range checks (0–999, A–Z)
- [x] 1.3 Build distinct, plausible distractors and shuffle answer position
- [x] 1.4 Unit tests: determinism, answer follows rule, unique answer, distinct options, difficulty order, letters A–Z

## 2. UI and texts

- [x] 2.1 `index.ts` definition (icar, LN, order 20)
- [x] 2.2 `LetterNumberSeries.vue` with `SubtestFrame`, `ChoiceItemRunner` and series display with "?" box
- [x] 2.3 English and German locale files with identical keys

## 3. Verification

- [x] 3.1 Playwright test: practice with feedback and all 12 scored items in English
- [x] 3.2 Playwright test: practice with feedback and all 12 scored items in German
- [x] 3.3 Regenerate screenshots for EN and DE and review them
- [x] 3.4 `npm run check` passes
