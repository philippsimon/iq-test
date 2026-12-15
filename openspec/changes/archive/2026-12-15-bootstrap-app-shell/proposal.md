# Proposal: Bootstrap the app shell

## Why

There is no application yet. Before any test battery can be built we need a
deployable, bilingual app shell, a test engine contract that parallel
branches can plug into, and an automated quality gate.

## What Changes

- Vite + Vue 3 + TypeScript single-page app with hash routing (ADR-0002, ADR-0005).
- Tailwind CSS v4 styling (ADR-0003).
- English and German UI, language detected from the browser with a manual
  switcher that persists (ADR-0006).
- Home page with a test catalog, an about/disclaimer section and a footer.
- Framework-free test engine contract: batteries, subtests, seeded RNG,
  results stored locally (ADR-0008).
- Playwright UI tests and screenshot generation in both languages; Vitest
  unit tests.
- GitHub Actions CI and GitHub Pages deployment (ADR-0005).

## Capabilities

### New Capabilities

- `app-shell`: layout, navigation, home page, test catalog, disclaimer.
- `i18n`: language detection, switching and persistence.
- `test-engine`: running subtests, recording and showing results locally.
- `deployment`: static build and GitHub Pages deployment.

### Modified Capabilities

None.

## Out of scope

- Actual subtests (separate change `add-wisc-v-battery`).
- Accounts, servers, analytics, norms.

## Impact

New repository content only.
