# Design

## Context

Tailwind v4 sizes text, spacing and most item figures in `rem`. Three SVG
components (`CubeSvg`, `ShapeSvg`, `SymbolGlyph`) set pixel `width`/`height`
attributes. `SubtestFrame` owns the phase of every subtest.

## Decisions

- **Scale the root font size** (100 % / 125 % / 150 %) instead of CSS `zoom`
  or per-component classes. Everything in `rem` grows, layout stays fluid, and
  media queries (which use the browser default size) are unaffected. The SVGs
  above get an inline `rem` size so they grow too.
- **Persist in `localStorage`** under `iq-test:text-size:v1`, like the
  language. Invalid values fall back to normal.
- **Focus mode is driven by `SubtestFrame`** through a small shared reactive
  flag: on for phases `practice`, `ready` and `test`, off otherwise and when
  the frame unmounts. `App.vue` swaps the header for a slim `FocusBar` and
  hides the footer; `SubtestView` hides its back link. Subtests need no change.
- **Menu**: a real `<button>` with `aria-expanded`/`aria-controls`; the panel
  closes on Escape (focus returns to the button), on outside click and on
  navigation. It contains the text size setting and "Leave test" (to the
  battery overview) with a note that unfinished progress is lost. The
  language switcher is in the menu too; switching mid-test keeps the item
  language, as before.
- The item counter and timer stay visible: they belong to the task.

## Risks / Trade-offs

- At 150 % on a narrow phone some option grids wrap to more rows; acceptable
  because the grids are already responsive.
