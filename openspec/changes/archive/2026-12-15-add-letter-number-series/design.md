# Design

## Context

Subtests are self-contained folders discovered by the registry (ADR-0008).
The ICAR-style battery uses original, generated items only (ADR-0004 option C,
ADR-0009). Results are raw scores; no IQ or percentile is shown (ADR-0004).
UI strings are bilingual (ADR-0006).

## Goals / Non-Goals

**Goals:**
- Reproducible items from a seed (`createRng`), increasing in difficulty.
- Exactly one defensible answer per item; distractors that reflect typical errors.
- Items that read the same in English and German.

**Non-Goals:**
- Norms, standard scores, adaptive testing or time limits.
- Reproducing or approximating any official ICAR item.

## Decisions

- **Rule plan by level.** A fixed plan of 12 levels maps each position to a
  rule family and series kind: (1) constant step up, (2) constant letter skips,
  (3) constant step down, (4) two interleaved number series, (5) two
  interleaved letter series, (6) growing step, (7) growing letter skips,
  (8) multiplication/doubling, (9) combined letter+number terms (e.g. `B3`),
  (10) second-order differences (differences grow by 2–4), (11) alternating
  ×2 / +k, (12) alternating ×3 or ×2 with −k over 7 terms. Family ranks are
  non-decreasing, so the item order is the difficulty order. Random parameters
  (start, step, direction, factor) come from the seeded RNG.
  Alternative considered: random family per item weighted by level — rejected
  because difficulty order would be less predictable.
- **Rules are data.** Each item keeps its rule (`SeriesRule`) in the stem; the
  terms and the answer are computed from it by pure functions. The rule is
  never rendered. Tests re-check each family's defining property directly on
  the displayed values.
- **Uniqueness check.** Before an item is accepted, simple generic models
  (constant difference, constant second difference, constant integer ratio,
  two interleaved arithmetic series with ≥3 terms each) are fitted to the
  shown terms; every model that fits exactly must predict the intended answer,
  otherwise the parameters are redrawn. Terms must not repeat (except in
  interleaved series), numbers stay in 0–999 and letters in A–Z (positions
  1–26, no umlauts), so items are language-neutral.
- **Distractors.** Family-specific wrong continuations first (naive constant
  step, the other interleaved series, the other alternating operation, additive
  instead of multiplicative step, step off by the increment), then off-by-one
  or off-by-step values, then a deterministic fallback. Candidates outside the
  valid range or equal to the answer are dropped; five distinct ones are kept
  and shuffled together with the answer.
- **UI.** `SubtestFrame` + `ChoiceItemRunner`; the series is an ordered list in
  large monospace boxes followed by a dashed "?" box, with an accessible label
  ("Series: 2, 4, 6, ?"). Options are buttons with monospace text.

## Risks / Trade-offs

- Generic uniqueness models cannot rule out every exotic alternative rule; the
  check covers the rules a test taker is most likely to infer.
- Fixed plan means every session has the same family sequence; only the
  parameters vary. This keeps difficulty stable across seeds.
- Letter series are short because the alphabet has only 26 letters.
