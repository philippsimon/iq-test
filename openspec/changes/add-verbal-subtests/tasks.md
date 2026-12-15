# Tasks

## 1. Similarities (wisc-v)

- [x] 1.1 Author `items.en.ts` and `items.de.ts` (2 practice + 24 scored each, easy → hard) (verify: generator unit tests pass)
- [x] 1.2 `generator.ts` with seeded option shuffling and locale bank selection; `generator.test.ts` for counts, unique ids, unique options, one key, determinism (verify: `npm run test:unit`)
- [x] 1.3 `index.ts`, `Similarities.vue` (SubtestFrame + ChoiceItemRunner, discontinue 3), `locales/{en,de}.json` (verify: key parity unit test, typecheck)
- [x] 1.4 Playwright `e2e/wisc-v-similarities.spec.ts`: practice + scored run in English and German, discontinue, bank kept on language switch (verify: `npm run test:e2e`)

## 2. Verbal reasoning (icar)

- [x] 2.1 Author `items.en.ts` and `items.de.ts` (1 practice + 12 scored each, six options) (verify: generator unit tests pass)
- [x] 2.2 `generator.ts` + `generator.test.ts` (verify: `npm run test:unit`)
- [x] 2.3 `index.ts`, `VerbalReasoning.vue`, `locales/{en,de}.json` (verify: key parity unit test, typecheck)
- [x] 2.4 Playwright `e2e/icar-verbal-reasoning.spec.ts`: practice + scored run in English and German, no discontinue (verify: `npm run test:e2e`)

## 3. Docs and verification

- [x] 3.1 Document item authoring and the required native-speaker review in design.md (verify: section "Item authoring and review" exists)
- [x] 3.2 `PW_PORT=4184 npm run check` passes; screenshots regenerated and inspected (verify: command exits 0, PNGs in `docs/screenshots/`)
