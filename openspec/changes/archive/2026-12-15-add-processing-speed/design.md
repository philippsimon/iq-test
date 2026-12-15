## Context

Subtests plug in as folders (ADR-0008) and render inside `SubtestFrame`, which
handles instructions, practice, start and the score screen. `ChoiceItemRunner`
only counts correct answers and rebuilds its buttons on every item, which does
not fit a speeded task (stable palette, keyboard focus kept, correct-minus-
incorrect scoring), so both subtests bring their own runner component. Items
are original (ADR-0004); texts are per language (ADR-0006); hosting uses hash
routing (ADR-0005), so query parameters live after `#/…?`.

## Goals / Non-Goals

- Goals: fast, reproducible (seeded) items; keyboard and pointer input;
  reliable time-out; fast e2e tests.
- Non-Goals: norms, reaction-time analysis, pausing the timer, mobile-specific
  layouts beyond a responsive grid.

## Decisions

- **Shared symbol set.** 12 abstract line drawings (`_shared/symbols/symbols.ts`)
  described as data (SVG primitives on a 40×40 grid) and rendered by
  `SymbolGlyph.vue`. They avoid letters and digits and differ in shape; colour
  is uniform (dark ink), so colour is never a cue. Each symbol has an internal
  id and a `family` (round / angular / linear) used to make later symbol-search
  items harder. Accessible names come from each subtest's locale file
  (`symbols.<id>`), because the global locale files are shared.
  Alternative considered: Unicode glyphs — rejected (letter-like, font-dependent).
- **Coding key and palette.** The seed picks 9 of the 12 symbols and assigns
  them to digits 1–9. The palette shows the same 9 symbols in a separately
  shuffled order, so a palette position never equals the digit and the task
  requires matching symbols. Digits are produced as concatenated shuffled
  blocks of 1–9 with no immediate repeats, so every digit occurs equally often.
- **Symbol-search items.** Exactly half of the items are "yes" (one target in
  the group); answers are placed in a seeded order. Group members are distinct
  and positions random. Speed tests are homogeneous by nature; the only
  progression is that from the second third on, distractors are increasingly
  drawn from the targets' shape family.
- **Keyboard scheme.** Symbol search: `Y` or `J` = yes, `N` = no, in both
  languages (German QWERTZ swaps Y/Z, and "Ja" suggests J). The buttons show
  the key of the active language (EN "Y", DE "J") and set `aria-keyshortcuts`.
  Coding: palette buttons are real buttons; focus stays on the same button
  across items, arrow keys move focus within the palette, Enter/Space select.
- **Timer.** A countdown based on `performance.now()` deadlines (robust against
  throttled intervals) starts when the scored phase mounts, is cleared on
  unmount (leaving the page) and calls `finish(raw, max)` at zero. Practice is
  untimed.
- **`?time=<s>` override.** Read from the hash query (1–600 s, default 120);
  meant for tests and demos, documented in the subtest guide section of the
  spec. Alternative: a build flag — rejected, it would need a separate build.
- **Test hooks.** Answer keys are exposed only as data attributes
  (`data-correct-symbol`, `data-answer`), never as visible text.

## Risks / Trade-offs

- [Participants can change `?time`] → results are local, unnormed raw scores;
  the override is documented and harmless.
- [Ceiling: 120 coding items in 120 s] → one response per second is far above
  typical speed for the age range; maxScore is the number of items.
- [Screen-reader users hear symbol names] → turns the task into name matching;
  accepted, accessibility over comparability.

## Migration Plan

New folders only; rollback = delete them.
