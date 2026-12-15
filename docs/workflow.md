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
scripts/worktree.sh merge add-foo   # from the main checkout: merge --no-ff, run checks, archive change, push
scripts/worktree.sh list
```

`merge` refuses to finish when `npm run check` fails on the merged result; it
then aborts the merge and leaves `main` untouched.

## Branches

- `main` – integration, deployed to GitHub Pages by CI.
- `feature/<change-id>` – one per OpenSpec change, deleted after merge.

## CI/CD

`.github/workflows/ci.yml` runs type check, unit tests, build and Playwright on
every push and pull request. On `main` it deploys `dist/` to GitHub Pages.
