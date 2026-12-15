# Development workflow

## Spec-driven with OpenSpec

```
openspec new change add-foo            # scaffold openspec/changes/add-foo
# write proposal.md, specs/<capability>/spec.md, design.md, tasks.md
openspec validate add-foo --strict
# implement, ticking tasks in tasks.md
openspec archive add-foo -y            # merges spec deltas into openspec/specs
```

## Parallel work with git worktrees

Each change gets its own branch and worktree so several agents can work at
the same time without stepping on each other.

```
scripts/worktree.sh new add-foo     # branch feature/add-foo in ../iq-test-worktrees/add-foo
cd ../iq-test-worktrees/add-foo && npm ci
# ... work, commit ...
scripts/worktree.sh pr add-foo 12   # push, open PR "Closes #12", move ticket to In review
scripts/worktree.sh list
```

The PR is merged automatically when CI is green and a reviewer approved
(ADR-0010, [scrum.md](scrum.md)). `scripts/worktree.sh merge` is the old
local merge from ADR-0007 and only works while `main` is unprotected.

## Branches

- `main` – integration, deployed to GitHub Pages by CI.
- `feature/<change-id>` – one per OpenSpec change and ticket, deleted after merge.

## Versions

SemVer tags `vX.Y.Z`, `CHANGELOG.md` and GitHub releases come from
release-please (ADR-0011). Use Conventional Commit PR titles.

## CI/CD

`.github/workflows/ci.yml` runs type check, unit tests, build and Playwright on
every push and pull request. `deploy.yml` deploys `dist/` to GitHub Pages only
after CI passed on a push to `main`; pull requests never deploy.
`pr-title.yml` checks Conventional Commit PR titles, `release.yml` maintains
the release PR, `project-sync.yml` mirrors labels to the project board and
`claude-review.yml` runs an optional automatic review.
