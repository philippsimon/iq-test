# Tasks

## 1. Shared generator

- [x] 1.1 Figure model, rules (constant, progression, distribution) and seeded item generation in `src/batteries/_shared/matrix/generator.ts` (verify: unit test – same seed same items, no `Math.random`)
- [x] 1.2 Distractors at visible distance 1–2, distinct, never satisfying the rules, answer not more central than chance (verify: unit tests incl. independent solver)
- [x] 1.3 SVG geometry and components (`MatrixBoard`, `MatrixFigure`, hatching) with `role="img"` and localized `aria-label` (verify: glyph bounds unit test, screenshots)

## 2. Subtests

- [x] 2.1 `wisc-v/matrix-reasoning`: FRI, order 30, 26 items 2×2→3×3, 5 options, 2 practice, discontinue 3 (verify: generator unit tests)
- [x] 2.2 `icar/matrix-reasoning`: MR, order 10, 12 3×3 items, 6 options, 1 practice (verify: generator unit tests)
- [x] 2.3 EN and DE locale files with identical keys (verify: i18n key parity test)

## 3. UI tests and docs

- [x] 3.1 Playwright `e2e/wisc-v-matrix-reasoning.spec.ts`: practice + all items in EN and DE, results show FRI 100 %, deleting results with dialog empties the page, discontinue after 3 errors
- [x] 3.2 Playwright `e2e/icar-matrix-reasoning.spec.ts`: practice + all items in EN and DE, results show MR 100 %, deletion empties the page
- [x] 3.3 `PW_PORT=4181 npm run check` passes; screenshots regenerated and reviewed (verify: command exit 0, PNGs under `docs/screenshots/*matrix-reasoning*`)

## Workflow follow-up

- Merge with `scripts/worktree.sh merge add-matrix-reasoning`, then `openspec archive add-matrix-reasoning -y`.
