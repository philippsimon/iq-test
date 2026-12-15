# Proposal

## Why

Both batteries list a verbal index area (`VCI` in the children's battery, `VR`
in the open reasoning battery) but neither has a subtest yet. Verbal items
cannot be generated procedurally or machine translated without losing their
difficulty and naturalness (ADR-0006), so they need hand-authored, per-language
item banks.

## What Changes

- New subtest `wisc-v/similarities` (index area `VCI`, ages 6–16): two words
  are shown and the child picks, out of four options, the one that names what
  the two have in common. 24 scored items per language from concrete
  categories to abstract concepts, 2 practice items with feedback,
  discontinue after 3 consecutive errors.
- New subtest `icar/verbal-reasoning` (index area `VR`, ages 16+): 12 untimed
  six-option items per language mixing deduction puzzles, analogies,
  number-word problems and vocabulary in context, 1 practice item.
- Separate, natively written English and German item banks; the bank follows
  the UI language at the start of a test and stays fixed for that test.
- Answer options are shuffled deterministically from the session seed.
- Documentation of how the items were authored and reviewed, including the
  requirement of a native-speaker review before serious use.

## Capabilities

### New Capabilities
- `similarities`: verbal similarities subtest of the children's battery.
- `verbal-reasoning`: verbal reasoning subtest of the open reasoning battery.

### Modified Capabilities

## Impact

- New folders `src/batteries/wisc-v/subtests/similarities/` and
  `src/batteries/icar/subtests/verbal-reasoning/` (discovered automatically,
  ADR-0008); no shared file changes.
- New Playwright specs `e2e/wisc-v-similarities.spec.ts` and
  `e2e/icar-verbal-reasoning.spec.ts`; screenshots regenerated for both.
