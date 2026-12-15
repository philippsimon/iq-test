# Proposal

## Why

Both batteries list a visual-spatial index area without any subtest: the
ICAR-style battery has no Three-Dimensional Rotation test (R3D) and the
WISC-V-style battery has nothing in Visual Spatial (VSI). Spatial reasoning is
a core ability domain of both, so each battery needs one spatial subtest.

## What Changes

- New subtest `icar/three-d-rotation` (index area R3D, ages 16+): a cube with
  six oriented abstract glyphs in isometric view; choose the one of six cubes
  that is the same cube after rotation. 12 scored items, 1 practice item,
  untimed, no discontinue rule.
- New subtest `wisc-v/visual-puzzles` (index area VSI, ages 6–16): a target
  shape on a square grid and six pieces; select the three pieces that together
  form the shape (turning allowed, no flipping). 20 scored items from small to
  large shapes, 2 practice items with feedback, discontinue after 3
  consecutive errors.
- Both use procedurally generated, seeded SVG items; correctness is computed by
  a cube model and a tiling solver, never assumed.

## Capabilities

### New Capabilities
- `three-d-rotation`: cube-rotation items of the ICAR-style battery – item
  generation, presentation, answering and scoring.
- `visual-puzzles`: piece-combination items of the WISC-V-style battery – item
  generation, three-piece selection, feedback, scoring and discontinue rule.

### Modified Capabilities

None. Both subtests plug into the existing test engine (instructions,
practice, raw scores) without changing its requirements.

## Impact

- New folders `src/batteries/icar/subtests/three-d-rotation/` and
  `src/batteries/wisc-v/subtests/visual-puzzles/` (discovered automatically).
- New Playwright specs `e2e/icar-three-d-rotation.spec.ts` and
  `e2e/wisc-v-visual-puzzles.spec.ts`; new screenshots in `docs/screenshots/`.
- No shared file, dependency or registry changes.
