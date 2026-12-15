# Plan and roadmap

All work is planned as OpenSpec changes. Each change is built on its own
`feature/<change-id>` branch in its own git worktree and merged into `main`
through a reviewed pull request when CI passes (ADR-0010). Every change is a
ticket on the GitHub Project board; priorities and dependencies live there
(see [scrum.md](scrum.md)).

## Phase 0 – Foundations (sequential)

| Change | Content | Status |
| --- | --- | --- |
| `bootstrap-app-shell` | Vue/Vite/Tailwind app, EN/DE i18n from browser, battery selection with audience, test engine contract, Playwright, CI + GitHub Pages | done |

Status: Phase 1, Phase 1b and `visual-puzzles` are done (merged 2026-12-15 from
changes add-matrix-reasoning, add-digit-span, add-processing-speed,
add-verbal-subtests, add-letter-number-series, add-spatial-subtests). The
backlog now lives in GitHub issues.

## Phase 1 – Children's battery modeled on the WISC-V structure (parallel worktrees)

The WISC-V groups subtests into five primary index areas. We build one
original, self-administrable subtest per area first. Subtests that need an
examiner or spoken answers (Vocabulary, Block Design with physical blocks)
are adapted or postponed.

| Change | Index area | Subtest type | Item source |
| --- | --- | --- | --- |
| `add-matrix-reasoning` | Fluid Reasoning (FRI) | Complete a 2×2 / 3×3 matrix of shapes | Procedural SVG generator |
| `add-digit-span` | Working Memory (WMI) | Recall digits forward, backward, sequenced | Procedural |
| `add-symbol-search` | Processing Speed (PSI) | Is a target symbol in the search group? (timed) | Procedural SVG symbols |
| `add-coding` | Processing Speed (PSI) | Digit-to-symbol substitution (timed) | Procedural SVG symbols |
| `add-similarities` | Verbal Comprehension (VCI) | How are two words alike? (multiple choice) | Hand-authored per language |

## Phase 1b – Open reasoning battery, item types modeled on ICAR (ADR-0009)

For adolescents and adults (16+), untimed, one point per correct answer.

| Change | Domain | Item type | Item source |
| --- | --- | --- | --- |
| `add-icar-matrix-reasoning` | MR | 3×3 matrices | Shared procedural matrix generator |
| `add-letter-number-series` | LN | Continue a letter or number series | Procedural rules |
| `add-verbal-reasoning` | VR | Short logic / vocabulary / analogy questions | Hand-authored per language |
| `add-3d-rotation` | R3D | Which cube is a rotation of the shown cube? | Procedural cube views |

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

## Decisions

All initial decisions are accepted (Vue 3, Tailwind v4, original items for a
WISC-V-structured and an ICAR-type battery). See [docs/adr/](adr/README.md).
