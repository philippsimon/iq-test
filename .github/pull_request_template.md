Closes #<!-- issue number -->

## What

<!-- One or two sentences. PR title must be a Conventional Commit, e.g. "feat(wisc-v): add digit span". -->

## OpenSpec change

`openspec/changes/<change-id>`

## Checklist (author)

- [ ] `npm run check` passes locally (type check, unit, build, Playwright e2e)
- [ ] Every spec scenario has a unit or e2e test (EN and DE where text is shown)
- [ ] Screenshots regenerated if the UI changed (`npm run screenshots`)
- [ ] Only original items and wording; no single IQ number, percentile or diagnosis (only the ADR-0012 range)
- [ ] All strings via i18n, EN/DE keys match; accessible names on interactive elements

## Review (reviewer, never the author)

See the review checklist in `docs/scrum.md`. Approve and enable auto-merge, or request changes.
