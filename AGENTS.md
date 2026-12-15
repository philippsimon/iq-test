# Agent guide

Instructions for AI coding agents (Claude Code, Codex, Cursor, ...) and humans
working on this repository. Keep this file short and current.

## What this is

A static, multilingual (English, German, Portuguese pt-BR + pt-PT) web app that hosts cognitive test
batteries. Two batteries, both with original items (ADR-0004, ADR-0009):
`wisc-v` (children, structure modeled on the WISC-V) and `icar` (16+, item
types modeled on ICAR). Deployed to GitHub Pages.

## Read first

1. `docs/adr/README.md` – decisions and their status. `Proposed` ADRs are
   waiting for the owner: do not silently change them.
2. `openspec/specs/` – current behaviour (source of truth for *what*).
3. `openspec/changes/` – planned/in-progress work.
4. `docs/scrum.md` – roles, board, priorities, dependencies, Definition of
   Done (ADR-0010). Pick work with `scripts/ticket.sh next`.
5. `docs/workflow.md` – branch + worktree workflow.
6. `docs/subtest-guide.md` – how to add a subtest.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies |
| `npm run dev` | Dev server |
| `npm run typecheck` | `vue-tsc` type check |
| `npm run test:unit` | Vitest unit tests |
| `npm run test:e2e` | Playwright UI tests (builds + previews) |
| `npm run screenshots` | Regenerate `docs/screenshots/*.png` in EN and DE |
| `npm run check` | Everything above that gates a merge |
| `openspec list` / `openspec validate --all` | Inspect / validate specs |
| `scripts/ticket.sh next\|board\|move\|block` | Backlog and board status (labels) |
| `scripts/worktree.sh new\|pr <id> [issue]` | Worktree per ticket, open its PR |

## Workflow rules

- Spec first: every feature starts as an OpenSpec change
  (`openspec new change <id>`: proposal, specs, design, tasks).
- One change = one branch `feature/<id>` = one worktree
  (`scripts/worktree.sh new <id>`). In a worktree run e2e with a unique `PW_PORT` (e.g. `PW_PORT=4181 npm run check`) so parallel servers do not collide.
- Every change has a ticket (GitHub issue) and lands through a PR that
  closes it (`scripts/worktree.sh pr <id> <issue>`). Never push to `main`.
- A PR merges automatically (squash) when CI is green and a reviewer agent
  that did not write it approved. Max. 4 tickets in progress at once.
- PR titles and commits use Conventional Commits (`feat:`, `fix:`, ...);
  versions and the changelog are derived from them (ADR-0011).
- Need a decision that changes the product or stack? Write a `Proposed` ADR
  and ask the owner; keep working on the recommended option if it is easy to
  undo.
- Small commits, imperative messages, no unrelated reformatting.

## Code rules

- `src/core/` is framework-free TypeScript (no Vue imports). Put all item
  generation and scoring there or in a subtest's `generator.ts`.
- Generators are pure and seeded (`createRng(seed)`), never `Math.random()`.
- Every user-visible string goes through i18n. Every locale (`en`, `de`,
  `pt-BR`, `pt-PT`, ADR-0013) needs the same keys as English, and every
  subtest needs a file per locale (both enforced by unit tests). Docs and code comments are English.
- New subtest = new folder under `src/batteries/<battery>/subtests/<id>/`
  (see ADR-0008). Do not edit shared registries.
- Never copy items, images, norms or wording from published, copyrighted
  tests. Never display a single IQ number, percentile or diagnosis; the only
  ability estimate is the labelled range from ADR-0012 (`src/core/estimate.ts`).
- Accessibility: buttons are real `<button>`s, every interactive element has
  an accessible name, colour is never the only cue.
- UI tests use roles and accessible names (`getByRole`) or `data-testid`, not
  CSS classes.
