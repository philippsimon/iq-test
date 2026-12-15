# Design: digit memory subtest

## Context

Subtests are self-contained folders discovered by `import.meta.glob`
(ADR-0008) and use `SubtestFrame` for intro → practice → test → done.
Items must be original (ADR-0004); all randomness comes from `createRng(seed)`.
`ChoiceItemRunner` is for multiple choice and does not fit a recall task.

## Goals / Non-Goals

**Goals:**
- Three parts (forward, backward, sequencing) in one subtest and one result.
- Practice with feedback before every part, not only before the first.
- Deterministic sequences per seed; fast, reliable e2e tests.

**Non-Goals:**
- Auditory presentation (spoken digits) – a possible later variant.
- Separate scores per part; the result contract has a single raw score.
- Norms, span scores or standard scores (ADR-0004).

## Decisions

- **Flow inside SubtestFrame.** The frame's `practice` slot holds the forward
  example (with the forward instructions). The `test` slot runs a small state
  machine in `DigitSpan.vue`: forward trials → backward intro, example, trials
  → sequencing intro, example, trials → `finish(raw, 46)`. Alternative:
  three separate subtests – rejected, because the three parts form one
  working memory measure and the task asks for one subtest.
- **One trial component.** `DigitSpanTrial.vue` presents digits with
  `setTimeout` (lead-in 750 ms, then 1000 ms per digit + 250 ms blank gap),
  then accepts input. Timers are cleared on unmount. Constants live in
  `generator.ts` (`TIMING`, `FAST_TIMING`).
- **Fast mode.** `?fast=1` in the hash query switches to `FAST_TIMING`
  (≈60 ms per digit) so e2e tests run quickly; one e2e test still checks the
  normal timing. A prop was considered, but the page only passes `seed` and
  the shared `SubtestView` must not change.
- **Generation.** Digits 1–9 (no 0, to avoid confusion with the letter O; a
  typed 0 is simply wrong). Forward/backward: distinct digits sampled with the
  seeded RNG. Sequencing: digits drawn with replacement, never the same digit
  twice in a row, never already ascending. All parts reject straight runs of
  three (e.g. 4-5-6) and duplicate sequences within a part. Practice trials use
  a separate stream derived from the seed. Lengths: forward 2–9,
  backward 2–8, sequencing 2–9, two trials each → maximum score 46.
- **Input.** On-screen keypad (`<button>`s 0–9, backspace with an accessible
  name, Done) plus a window `keydown` listener for 0–9, Backspace and Enter.
  Enter calls `preventDefault` so a focused button is not activated twice.
- **Test hooks.** `data-stage`, `data-trial-id` and `data-expected` on the
  trial element, `data-value` on the answer field; the answer key is never
  rendered as text in scored trials.

## Risks / Trade-offs

- [Screen readers do not get the digits] → Deliberate: announcing digits via
  `aria-live` would change the task (speech rate, repeatability). The status
  line announces "watch" / "your turn". Documented in the spec and component.
- [Timer drift on slow devices] → Each digit is scheduled from the start of
  the trial, not chained, so drift does not accumulate.
- [Visual-only presentation differs from the orally administered original]
  → Results are raw scores only and not comparable with any norms.
