# 0010. Scrum workflow on GitHub Projects with parallel agents and PR gates

- Status: Accepted
- Date: 2026-12-15
- Deciders: Philipp (owner, requested this workflow), Claude
- Supersedes: the merge step of [ADR-0007](0007-branching-and-worktrees.md)
  (branches and worktrees stay as decided there)

## Context

The owner wants faster development with a usual Scrum workflow: tickets in a
prioritized backlog on GitHub Projects, dependencies documented, essential
functions first, up to four agents developing in parallel, roles defined by
best practice, and every change e2e-tested and code-reviewed before it is
merged automatically.

ADR-0007 merged feature branches into `main` locally, without a pull request
or review. That leaves no review step and no visible status per ticket.

Agent sessions can use the GitHub REST API for this repository, but not
GraphQL. GitHub Projects (v2) is GraphQL-only, so agents cannot move cards on
the board directly.

## Options

### A. Labels as source of truth, board synced by a workflow (chosen)
Agents set `status:*` and `priority:*` labels over REST. A GitHub Action with
a project token mirrors them into the board's Status and Priority fields.
Pros: works for every agent and human; the state is visible on the issue too.
Cons: needs one personal access token as a repository secret.

### B. Humans move cards by hand
Pros: no token. Cons: the board is stale as soon as four agents work at once.

### C. Issues and milestones only, no project board
Pros: simplest. Cons: the owner explicitly asked for GitHub Projects.

## Decision

Option A. The full process is described in [docs/scrum.md](../scrum.md):

- **Tickets** are GitHub issues (user story / task / bug templates). Each
  feature ticket maps to one OpenSpec change id.
- **Board columns** (`status:*` labels): Backlog → Ready → In progress →
  In review → Done. Closing an issue means Done.
- **Priorities** (`priority:*`): P0 essential/blocking, P1 core, P2 important,
  P3 nice to have. Work is pulled strictly by priority, then by dependency
  order.
- **Dependencies** use GitHub's native "blocked by" issue relation plus a
  `Blocked by: #n` line in the ticket body. A ticket is Ready only when all
  its blockers are closed. Epics group tickets as sub-issues.
- **Sprints** are GitHub milestones (`Sprint N`), one week each.
- **WIP limit**: at most four tickets In progress, one agent per ticket,
  each in its own worktree and branch `feature/<change-id>`.
- **Merging** happens only through a pull request (`Closes #n`). The PR is
  merged automatically (squash, title in Conventional Commits format) when
  CI is green (type check, unit tests, build, Playwright e2e) and an
  independent reviewer agent (never the author) has approved it.
- `main` is protected: no direct pushes, the `check` CI job is required.

## Consequences

- Every change has a ticket, a PR, a test run and a review: slower per change,
  but four changes run at once and regressions are caught before `main`.
- Parallel tickets must still avoid touching the same files (ADR-0008).
- The owner must add the project token once (see docs/scrum.md, "One-time
  setup"); until then the labels are the board.
