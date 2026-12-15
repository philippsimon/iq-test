# Design

## Context

Relies on ADR-0004 (original items, WISC-V structure only), ADR-0006 (verbal
items authored per language), ADR-0008 (subtest folders discovered
automatically) and ADR-0009 (ICAR item types, no official ICAR items). The
shared `SubtestFrame` and `ChoiceItemRunner` already provide instructions,
practice feedback, discontinue rule and scoring.

## Goals / Non-Goals

**Goals:**
- Typed, hand-authored item banks per language that are easy to review.
- Deterministic option order for a seed, so e2e tests and screenshots are
  reproducible.

**Non-Goals:**
- Free-response scoring (0/1/2 points as in examiner-administered tests).
- Norms, item statistics or adaptive item selection.

## Decisions

- **Bank format.** Each subtest has `items.en.ts` and `items.de.ts` exporting
  `practice` and `items` arrays of `{ id, stem, correct, distractors }`. The
  correct answer is stored separately from the distractors, so a unit test can
  check that it is unique and the generator alone decides its position.
  Alternative: JSON files; rejected because TypeScript gives type checking of
  the stem shape for free.
- **Item order is fixed, option order is shuffled.** Items are authored in
  increasing difficulty and kept in that order (needed for the discontinue
  rule). Options are shuffled with `createRng(seed)`; practice items use a
  separate stream (`seed ^ 0x5eed`) so the scored order does not depend on the
  practice length.
- **Bank chosen once.** The component reads the active i18n locale at setup
  and builds both practice and scored items from that bank. A language switch
  during the test changes the UI chrome but not the items, so the answers of a
  running test stay comparable. Unknown locales fall back to English.
- **Similarities distractors.** Every item has one best answer naming the
  shared category or property, plus three clearly worse distractors, one of
  each kind: a difference between the words, a superficial shared feature, and
  a property of only one word.
- **Verbal reasoning content.** Twelve items per language with the same type
  mix in both languages: four deduction items (syllogism, conditional,
  ordering, set counting), three analogies, three number-word problems and two
  vocabulary-in-context items. Each item has
  exactly one defensible answer among six options.

## Item authoring and review

- All items were written for this project by the implementing agent (Claude)
  in December 2026. English and German banks were written separately: the
  German items use different, natural word pairs and contexts rather than
  translations of the English ones. No item, word pair or wording was taken
  from the WISC-V, the ICAR item pool or any other published test; ICAR's
  publicly shown sample item formats (e.g. day-of-the-week puzzles, fraction
  chains) were deliberately avoided.
- Review so far: author self-review for a single correct answer, plausible but
  clearly worse distractors, age-appropriate vocabulary (similarities: early
  items use words familiar to 6-year-olds) and rough easy → hard order; unit
  tests check counts, unique ids, unique options and exactly one key per item.
- **Before any serious use** (e.g. sharing results with parents or teachers)
  both banks need a review by native speakers (ideally one with a psychology or
  teaching background per language) and, later, an empirical pilot to confirm
  the difficulty order. Until then the difficulty order is the author's
  judgement only.

## Risks / Trade-offs

- [Difficulty differs between languages] → item counts and types match, but
  difficulty is not calibrated; results are raw scores only (ADR-0004).
- [Multiple-choice is easier than free recall] → accepted for a
  self-administered site; documented in the spec purpose.
- [An option might be defensible to some readers] → native-speaker review
  noted above; items can be edited in the bank files without code changes.
