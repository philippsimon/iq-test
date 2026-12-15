# Proposal: add-matrix-reasoning

## Why

Fluid reasoning (`wisc-v` index area FRI) and matrix reasoning (`icar` area MR)
have no subtests yet. Matrix items are the core of both areas, and because the
published items of WISC-V and ICAR may not be reproduced (ADR-0004, ADR-0009),
items must be generated procedurally from original abstract figures.

## What Changes

- New shared, seeded generator `src/batteries/_shared/matrix/` that builds
  2×2 and 3×3 matrices of abstract SVG figures from attribute rules, plus SVG
  components for the matrix and its options.
- New subtest `wisc-v/matrix-reasoning` ("Pattern Puzzles" / "Musterrätsel"):
  FRI, order 30, 26 items from 2×2 to 3×3, 5 options, two practice items,
  discontinue after 3 consecutive errors, untimed.
- New subtest `icar/matrix-reasoning` ("Figure Matrices" / "Figurenmatrizen"):
  MR, order 10, 12 medium–hard 3×3 items, 6 options, one practice item, no
  discontinue rule, untimed.
- English and German texts per subtest; unit tests and Playwright tests in
  both languages.

## Capabilities

### New Capabilities

- `matrix-reasoning`: how matrix items are generated, presented, made
  accessible and scored in both batteries.

### Modified Capabilities

None. The existing `test-engine` behaviour (instructions, practice, local
results, raw scores) is used unchanged.

## Impact

- New files only: `src/batteries/_shared/matrix/`,
  `src/batteries/{wisc-v,icar}/subtests/matrix-reasoning/`,
  `e2e/{wisc-v,icar}-matrix-reasoning.spec.ts`, screenshots.
- No shared file (registry, core, global locales, SubtestFrame,
  ChoiceItemRunner) changes. No new dependencies.
