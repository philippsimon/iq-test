# Proposal

## Why

The `icar` battery lists the index area LN (Letter and Number Series) but has
no subtest for it yet. ADR-0009 decided that this item type is implemented
with procedurally generated, rule-based series instead of official ICAR items.

## What Changes

- New subtest `icar/letter-number-series` (index area `LN`, order 20, ages 16+):
  12 scored items ordered by difficulty plus 1 practice item with feedback,
  untimed, no discontinue rule, one point per correct answer.
- Each item shows 5–7 terms of a number, letter (A–Z) or combined letter+number
  series and a "?" box; the visitor picks the next term from 6 options.
- Seeded generator with eight rule families (constant step, interleaved
  series, growing step, multiplication, letter skips, combined letter+number,
  second-order differences, alternating operations) and plausible distractors.
- English and German texts, unit tests, Playwright tests in both languages and
  documentation screenshots.

## Capabilities

### New Capabilities
- `letter-number-series`: the letter and number series subtest of the
  ICAR-style battery, including how its items are generated.

### Modified Capabilities
<!-- none -->

## Impact

- New folder `src/batteries/icar/subtests/letter-number-series/` (auto-discovered, ADR-0008).
- New `e2e/icar-letter-number-series.spec.ts` and screenshots
  `docs/screenshots/*-icar-letter-number-series*.png`.
- No shared file changes, no new dependencies.
