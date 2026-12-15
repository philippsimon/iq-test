# 0011. Versioning and releases

- Status: Accepted
- Date: 2026-12-15
- Deciders: Philipp (owner, asked for project versioning), Claude

## Context

The owner asked for versioning. The site is deployed continuously from
`main`; visitors and maintainers need to know which version they see and what
changed between versions.

## Options

### A. SemVer + Conventional Commits + release-please (chosen)
Commit and PR titles follow Conventional Commits (`feat:`, `fix:`, ...).
release-please keeps an open "release PR" that bumps `package.json`, writes
`CHANGELOG.md` and, when merged, tags `vX.Y.Z` and creates a GitHub release.
Pros: fully automatic, fits squash merges, no manual bookkeeping.
Cons: PR titles must follow the format (enforced by CI).

### B. Manual tags and changelog
Pros: no tooling. Cons: forgotten with four agents merging in parallel.

### C. Calendar versioning (2026.12.1)
Pros: simple. Cons: says nothing about compatibility; uncommon for web apps
with a stored-results format.

## Decision

Option A, Semantic Versioning 2.0:

- Stay on `0.y.z` until both batteries have their Phase 1 subtests; then
  release `1.0.0`.
- Before 1.0: `feat` bumps minor, `fix` bumps patch. After 1.0: a change that
  invalidates stored results or URLs is a breaking change (`feat!:`) and
  bumps major.
- The squash-merge commit uses the PR title, so the PR title is checked in
  CI.
- Tags `vX.Y.Z`, GitHub releases and `CHANGELOG.md` are created by the
  release workflow. The app shows its version in the footer.
- Releasing is a decision: the release PR is merged by the Scrum master role
  at the end of a sprint (or by the owner), not auto-merged.

## Consequences

Every PR title must be a Conventional Commit. The sprint review has a natural
artifact: the release notes.
