# 0007. Feature branches, worktrees and automatic merges

- Status: Accepted; merge step superseded by [0010](0010-scrum-workflow-github-projects.md)
- Date: 2026-12-15
- Deciders: Philipp (owner, requested this workflow), Claude

## Context

The owner asked for feature branches, parallel work in git worktrees and
automatic merging.

## Decision

- `main` is the integration branch and is always deployable.
- Each OpenSpec change is implemented on its own branch `feature/<change-id>`
  in its own worktree under `../iq-test-worktrees/<change-id>` (see
  `docs/workflow.md`).
- A branch is merged into `main` automatically (`git merge --no-ff`) by the
  agent once `npm run check` (type check, unit tests, build, Playwright) passes
  on the merged result. No manual approval step.
- After merging, the change is archived with `openspec archive` and the
  worktree is removed.
- CI re-runs the checks on every push and deploys `main` to GitHub Pages.

## Consequences

Parallel branches must avoid touching the same files. The pluggable test
architecture (ADR-0008) makes "add a subtest" a new folder only.
