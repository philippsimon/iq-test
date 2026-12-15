# Tasks

## 1. Three-dimensional rotation (icar)

- [x] 1.1 Cube model with 24 rotations, oriented glyphs, isometric projection and consistency check (verify: unit tests in `three-d-rotation/generator.test.ts`)
- [x] 1.2 Seeded generator: 12 items + 1 practice, exactly one consistent option, difficulty levels (verify: unit test over 60 seeds)
- [x] 1.3 `ThreeDRotation.vue` + `CubeSvg.vue` on `SubtestFrame`/`ChoiceItemRunner`, locales EN/DE (verify: `npm run typecheck`, i18n parity test)
- [x] 1.4 Playwright `e2e/icar-three-d-rotation.spec.ts`: practice and all scored items in English and German (verify: `npm run test:e2e`)

## 2. Visual puzzles (wisc-v)

- [x] 2.1 Polyomino helpers and tiling solver (verify: unit tests for rotation, mirroring, tiling)
- [x] 2.2 Seeded generator: 20 items + 2 practice, unique solving triple, increasing size and rotation (verify: unit test over 15 seeds)
- [x] 2.3 `VisualPuzzles.vue` + `PuzzleRunner.vue` + `ShapeSvg.vue`: toggle buttons with `aria-pressed`, Confirm at three, practice feedback, discontinue after 3; locales EN/DE (verify: typecheck, parity test)
- [x] 2.4 Playwright `e2e/wisc-v-visual-puzzles.spec.ts`: selection rules, practice feedback, all scored items and discontinue in English and German (verify: `npm run test:e2e`)

## 3. Verification

- [x] 3.1 `PW_PORT=4186 npm run check` passes
- [x] 3.2 Screenshots regenerated and reviewed for legibility (verify: `docs/screenshots/*three-d-rotation*`, `*visual-puzzles*`)
