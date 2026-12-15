## Why

The `wisc-v` battery lists a Processing Speed (PSI) index area but has no
subtests for it yet. Two short, timed symbol tasks fill that area with
original, procedurally generated items (ADR-0004).

## What Changes

- New subtest `wisc-v/coding` (order 50): a seeded key maps the digits 1–9 to
  abstract symbols; the participant selects the symbol for each highlighted
  digit from a palette of nine buttons. 6 untimed practice items with
  feedback, then 120 items with a 120 s time limit.
- New subtest `wisc-v/symbol-search` (order 51): each item shows two target
  symbols and a group of five symbols; the participant answers Yes/No by
  button or keyboard. 3 untimed practice items with feedback, then 60 items
  (exactly half "yes") with a 120 s time limit.
- A shared set of 12 original abstract SVG symbols in
  `src/batteries/_shared/symbols/`, each with an internal id.
- A shared countdown helper; `?time=<seconds>` in the subtest URL shortens the
  scored time limit for UI tests and demos.
- English and German texts per subtest, Playwright tests in both languages.

## Capabilities

### New Capabilities

- `coding`: the symbol-coding processing-speed subtest (key, palette, timing, scoring).
- `symbol-search`: the symbol-search processing-speed subtest (items, answer keys, timing, scoring).

### Modified Capabilities

None. The subtests use the existing test-engine flow (instructions, practice,
scored phase, local raw results) unchanged.

## Impact

- New folders `src/batteries/wisc-v/subtests/{coding,symbol-search}/` and
  `src/batteries/_shared/`.
- New e2e specs `e2e/wisc-v-coding.spec.ts`, `e2e/wisc-v-symbol-search.spec.ts`.
- No shared registry, global locale or core file changes; no new dependencies.
