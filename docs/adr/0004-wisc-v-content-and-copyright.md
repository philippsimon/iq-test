# 0004. WISC-V content and copyright

- Status: Accepted (owner decision 2026-12-15: Options A and C)
- Date: 2026-12-15
- Deciders: Philipp (owner)

## Context

The Wechsler Intelligence Scale for Children, Fifth Edition (WISC-V) is
published by Pearson. Its items, stimulus books, record forms, norms tables
and scoring criteria are copyrighted and sold only to qualified professionals.
It is administered one-to-one by a trained examiner to children aged 6–16,
and several subtests (e.g. Vocabulary, Block Design) need an examiner.
A public static website cannot legally reproduce its content, and a
self-administered online version cannot produce valid WISC-V scores.

## Options

### Option A: Original items following the WISC-V structure (recommended)
- Same five primary index areas (VCI, VSI, FRI, WMI, PSI) and analogous
  subtest *types* (e.g. matrix reasoning, digit span, symbol search, coding,
  similarities), with items we create or generate procedurally.
- No WISC-V names of items, no stimulus images, no norms.
- Results are raw scores and percent correct per subtest and index area,
  never an IQ or percentile, with a clear "not a clinical assessment" notice.
- The name "WISC-V" is used only descriptively ("modeled on the structure of
  the WISC-V"); the battery is called "Children's Cognitive Battery (WISC-V
  structure)". WISC is a trademark of Pearson; we state that we are not
  affiliated.

### Option B: License the content from Pearson
- Real items and norms; valid only with qualified-examiner administration.
- Requires a commercial license; online self-administration is unlikely to be
  permitted. Blocks the work until settled.

### Option C: Use open ICAR items instead
- International Cognitive Ability Resource items are public domain for
  research (matrix reasoning, letter/number series, verbal reasoning,
  3D rotation).
- Not WISC-V shaped; would be a separate battery.

## Decision

The owner chose **Options A and C** on 2026-12-15:

- Battery `wisc-v`: original items following the WISC-V structure (Option A),
  for children and adolescents aged 6–16.
- Battery `icar`: a battery following the open ICAR item types (Option C), for
  adolescents and adults aged 16+. See ADR-0009 for how its items are sourced.
- Visitors choose a battery on the home page; each battery shows a short
  description and its intended audience.

## Amendment

The rule "never an IQ" is replaced by ADR-0012: a rough, clearly labelled
range on the IQ scale may be shown where provisional age norms exist.

## Consequences

- No normed IQ score can be shown. A future norming study would be needed to
  convert raw scores into standard scores.
- Each subtest documents in its spec how items are created, so reviewers can
  verify nothing is copied.
