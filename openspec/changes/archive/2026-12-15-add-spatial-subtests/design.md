# Design

## Context

Subtests are self-contained folders discovered by the registry (ADR-0008).
Items must be original and procedurally generated (ADR-0004, ADR-0009); the
ICAR-style battery implements Three-Dimensional Rotation as "procedural cube
views" (ADR-0009). `ChoiceItemRunner` supports single-choice items only.

## Goals / Non-Goals

**Goals:**
- Item correctness is computed from a model (cube rotations, polyomino tiling)
  and unit-tested, so no distractor can accidentally be correct.
- Items are legible at small sizes and never rely on colour alone.

**Non-Goals:**
- Norms, time bonuses or partial credit.
- Drag-and-drop assembly of pieces (selection only).

## Decisions

### Cube model (three-d-rotation)
- A cube is six faces, each `{glyph, normal, up}` with integer unit vectors.
  The 24 proper rotations are the signed 3×3 permutation matrices with
  determinant +1; rotating a cube rotates normals and up vectors, so glyph
  orientation is modelled exactly.
- The view is isometric from (1, 1, 1): faces +x, +y, +z are visible. A glyph
  is drawn with an SVG affine matrix built from the projected `right = up ×
  normal` and `up` vectors; a unit test checks the projection never mirrors.
- Glyphs are 8 abstract shapes (arrow, flag, L corner, quarter disc,
  half-filled square, bar with dot, key, T bar), none symmetric under a
  quarter or half turn. Six are chosen per item, with random orientations.
- Consistency check: an option is possible iff some rotation maps every face
  visible in the target onto the option with identical glyph and orientation,
  and every option face that comes from a hidden face shows a glyph not visible
  in the target. Hidden faces are unknown to the participant, so they are not
  used to reject options.
- Correct option: a non-identity rotation showing all three known faces
  (items 1–4), exactly two known faces plus a hidden one (items 5–8), or two
  or three (items 9–12). Distractors: one glyph turned on its face, two glyphs
  swapped, a wrong neighbouring face, the mirror-image cube, or a turned glyph
  on another rotation. Later items use more mirror distractors. Every
  distractor must fail the check, show at least two known glyphs and differ
  from all other options; an item with exactly one consistent option is
  guaranteed by construction and tested for 60 seeds.
- Rendering reuses `ChoiceItemRunner` (single choice), which already exposes
  `data-correct-index` for tests.

Alternative considered: two target views (to reveal all faces). Rejected:
ICAR-type items show one view, and the hidden-face rule keeps items solvable.

### Polyomino puzzles (visual-puzzles)
- Target: random hole-free polyomino grown cell by cell inside a 4×4, 5×5 or
  6×6 box; sizes 8 → 18 cells over 20 items.
- Cut into three connected, mutually non-congruent pieces of roughly equal
  size (multi-seed region growth; minimum 2 cells, 3 from 12 cells on).
- Three distractors: mirror image of a chiral real piece (tests the "no
  flipping" rule), a real piece with one cell moved, or a random polyomino of
  similar size. No piece is congruent (under rotation) to another.
- A backtracking solver (first free cell, each unused piece in each distinct
  rotation) checks all 20 triples; the item is kept only when exactly the
  real triple tiles the target.
- Display: pieces in target orientation for items 1–6, some rotated for
  7–12, all rotated for 13–20. Same cell size as the target so sizes compare.
- UI: own `PuzzleRunner` in the subtest folder, styled like
  `ChoiceItemRunner`: toggle buttons with `aria-pressed`, a visible number and
  a "✓ selected" badge, a live count, and a Confirm button enabled at three
  selections. Practice shows feedback and marks the solution pieces with text.
  Scored mode advances silently and uses `shouldDiscontinue` (3). Score: 1 if
  the selected set equals the solution. The answer key is exposed as
  `data-solution` only.

## Risks / Trade-offs

- [Rejection sampling may loop long for rare parameter combinations] →
  parameters chosen so generation succeeds quickly; unit tests over many seeds
  catch regressions in runtime.
- [Isometric distortion makes glyphs harder to recognise] → bold, simple
  glyphs, light face shading, larger option cubes.
- [Screen-reader users cannot solve visual items] → images are labelled, but
  the tasks are inherently visual; this is stated implicitly by the item type.
