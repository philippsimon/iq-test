## Why

The owner saw deploy activity on pull-request branches. CI and deployment
lived in one workflow, so every PR listed a (skipped) `deploy` job, and the
only guard was an `if:` on the job. The owner wants deployment to happen only
from `main`.

## What Changes

- Split `.github/workflows/ci.yml` (checks only, runs on PRs and `main`) from
  a new `.github/workflows/deploy.yml`.
- `deploy.yml` runs only after CI succeeded on a push to `main`
  (`workflow_run`), or by manual dispatch on `main`. Pull requests never
  trigger it.

## Impact

- Affected specs: deployment
- Affected code: `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `docs/workflow.md`
