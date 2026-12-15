# Proposal: Add the digit memory subtest (wisc-v/digit-span)

## Why

The `wisc-v` battery has no subtest in its Working Memory (WMI) index area.
A digit span task is the classic, well-understood way to measure short-term
and working memory and can be self-administered on screen with generated,
original sequences.

## What Changes

- New subtest `wisc-v/digit-span` (index area `WMI`, order 40), titled
  "Digit Memory" / "Zahlen merken", with three parts in one subtest:
  forward (same order), backward (reverse order) and sequencing (ascending
  order).
- Each part has a short instruction and one practice trial with feedback,
  then scored trials of increasing length, two per length, with a per-part
  discontinue rule.
- Digits are shown one at a time on screen; answers are entered with an
  on-screen keypad or the physical keyboard.
- Pure, seeded trial generator with unit tests; Playwright tests in English
  and German; `?fast=1` URL flag that shortens presentation for e2e tests.

## Capabilities

### New Capabilities

- `digit-span`: the digit memory subtest – trial generation, presentation,
  answer entry, practice feedback, discontinue rule and scoring.

### Modified Capabilities

None. The subtest plugs into the existing `test-engine` contract (ADR-0008).

## Impact

- New folder `src/batteries/wisc-v/subtests/digit-span/` and
  `e2e/wisc-v-digit-span.spec.ts`; new screenshots in `docs/screenshots/`.
- No shared files change; the subtest is discovered automatically.
