# Plan and roadmap

All work is planned as OpenSpec changes. Each change is built on its own
`feature/<change-id>` branch in its own git worktree and merged into `main`
automatically when `npm run check` passes (ADR-0007).

## Phase 0 – Foundations (sequential)

| Change | Content | Status |
| --- | --- | --- |
| `bootstrap-app-shell` | Vue/Vite/Tailwind app, EN/DE i18n from browser, test engine contract, Playwright, CI + GitHub Pages | in progress |

## Phase 1 – Children's battery modeled on the WISC-V structure (parallel worktrees)

The WISC-V groups subtests into five primary index areas. We build one
original, self-administrable subtest per area first. Subtests that need an
examiner or spoken answers (Vocabulary, Block Design with physical blocks)
are adapted or postponed.

| Change | Index area | Subtest type | Item source |
| --- | --- | --- | --- |
| `add-wisc-v-battery` | – | Battery descriptor, results summary per index | – |
| `add-matrix-reasoning` | Fluid Reasoning (FRI) | Complete a 2×2 / 3×3 matrix of shapes | Procedural SVG generator |
| `add-digit-span` | Working Memory (WMI) | Recall digits forward, backward, sequenced | Procedural |
| `add-symbol-search` | Processing Speed (PSI) | Is a target symbol in the search group? (timed) | Procedural SVG symbols |
| `add-coding` | Processing Speed (PSI) | Digit-to-symbol substitution (timed) | Procedural SVG symbols |
| `add-similarities` | Verbal Comprehension (VCI) | How are two words alike? (multiple choice) | Hand-authored per language |

## Phase 2 – Remaining WISC-V-style subtests

- `add-visual-puzzles` (VSI): choose 3 pieces that form a target shape.
- `add-figure-weights` (FRI): balance scales with shapes.
- `add-picture-span` (WMI): remember the order of pictures.
- `add-vocabulary-mc` (VCI): word meaning, multiple choice per language.
- `add-block-design-digital` (VSI): rebuild a pattern from 2-colour tiles.

## Phase 3 – More batteries and languages

- Adult battery modeled on WAIS structure; open ICAR-based battery.
- More UI languages (each needs native-authored verbal items).
- Optional norming study (needs a new ADR: data collection, consent, privacy).

## Open decisions

See `Proposed` ADRs in [docs/adr/](adr/README.md): UI framework (0002), style
framework (0003), WISC-V content (0004).
