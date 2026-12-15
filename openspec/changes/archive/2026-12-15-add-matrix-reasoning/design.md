# Design: add-matrix-reasoning

## Context

Subtests are self-contained folders discovered automatically (ADR-0008). Items
must be original (ADR-0004) and the ICAR-style battery uses procedural matrices
shared with the children's battery (ADR-0009). See proposal.md for scope.

## Goals / Non-Goals

- Goals: one pure, seeded generator for both batteries; items with exactly one
  defensible answer; difficulty that grows with item position; accessible SVG.
- Non-Goals: norms, IQ or percentiles; item calibration (IRT); timing.

## Decisions

### Figure model

A cell shows `count` (1–4) copies of one figure with attributes
shape (triangle, square, pentagon, circle, cross), fill (empty, striped,
solid), size (small, medium, large) and rotation (0/90/180/270°). Everything
is drawn in one dark colour on white, so colour is never a cue; fill is a
texture (hatching). Rotation is computed into the vertex coordinates instead
of an SVG transform so hatching keeps one direction and only the outline turns.

### Rules

Each attribute gets one rule: constant; progression (one step along an ordered
scale per column or per row: corners 3→4→5, empty→striped→solid, count, size,
quarter turns, cyclic for rotation); or distribution-of-three (3×3 only, a
Latin square `values[(c + shift·r) mod 3]`). The bottom-right cell is missing.
Shape and rotation never vary together; a varying rotation is always shown on a
triangle so each turn is visible. Alternative considered: free placement of
the missing cell – rejected for now to keep the task familiar for children.

### Visual equivalence

Two figures are "the same" when they look the same: rotations hidden by a
shape's symmetry (circle, square, cross; 120° triangle, 72° pentagon) are
folded before comparing. Distinctness and attribute distance use this form.

### Distractors

Candidates are all figures that differ from the answer in one or two visible
attributes, preferring values that occur elsewhere in the matrix (so a value
cannot be dismissed as "new") and attributes that vary. From the most
plausible candidates several random sets are drawn; the chosen set mixes one-
and two-attribute changes and makes the answer the "most typical" option only
about as often as chance. Without this step the answer was the most central
option in 54 % of ICAR items (chance: 17 %); a unit test guards the rate.

### Difficulty

`MatrixSpec { size, varying, minDistribution }` per position. WISC: 2×2 with 1
then 2 varying attributes, then 3×3 with 1–4 varying attributes and more
distribution rules. ICAR: 3×3 with 2–4 varying attributes and 1–3 distribution
rules. Practice items use a separate derived seed.

### UI

A shared `MatrixReasoningTest.vue` wraps `SubtestFrame` + `ChoiceItemRunner`;
each subtest's `MatrixReasoning.vue` only passes its items and options. The
matrix and every option are `<svg role="img">` with a localized `aria-label`.

## Risks / Trade-offs

- [Rule ambiguity] A person could see a different rule than intended →
  unit test solves every item from the visible cells only, trying every rule
  family, and requires all fitting families to agree on one answer.
- [Answer by elimination] Distractor sets can still leak cues (e.g. a value
  that appears only in the answer) → plausibility preference reduces this;
  not fully eliminated.
- [Not calibrated] Difficulty is by construction, not measured → documented;
  raw scores only.

## Migration Plan

Additive; rollback by removing the folders.
