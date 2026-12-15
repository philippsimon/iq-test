# 0002. UI framework

- Status: Proposed (awaiting owner decision; implementation proceeds on the recommendation)
- Date: 2026-12-15
- Deciders: Philipp (owner)

## Context

The app is a static single-page application with interactive, partly timed
test screens, two languages and client-side scoring. The owner asked to use
Vue.js or React.

## Options

### Option A: Vue 3 + TypeScript + Vite (recommended)
- Single-file components keep template, logic and styles together, which keeps
  each subtest in one small folder.
- `vue-i18n` is the de-facto, first-party-grade i18n solution.
- Small runtime (~35 kB gzip), fast Vite builds.
- Slightly smaller ecosystem than React.

### Option B: React + TypeScript + Vite
- Largest ecosystem and hiring pool; very well known by agents.
- `react-i18next` for translations.
- More boilerplate for state and effects in timed tests.

## Decision

Pending. Work proceeds on **Option A** because test logic lives in
framework-free TypeScript (see ADR-0008), so a later switch only affects the
`.vue` components.

## Consequences

If Option B is chosen, components under `src/**/**.vue` are ported to `.tsx`;
`src/core/**` and generators stay unchanged.
