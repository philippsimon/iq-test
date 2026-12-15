# Design: Bootstrap the app shell

## Context

Greenfield repository. Decisions: ADR-0002 (Vue 3, proposed), ADR-0003
(Tailwind, proposed), ADR-0005 (Pages + hash routing), ADR-0006 (i18n),
ADR-0007 (worktrees), ADR-0008 (pluggable engine).

## Goals / Non-Goals

Goals: deployable shell, stable plug-in contract for subtests, CI gate.
Non-goals: real test content, backend, user accounts.

## Decisions

### Directory layout
```
src/
  core/            framework-free: rng.ts, types.ts, results.ts, scoring.ts
  i18n/            index.ts (detectLocale, setLocale), locales/{en,de}.json
  batteries/       registry.ts (import.meta.glob), <battery>/battery.ts,
                   <battery>/subtests/<id>/{index.ts,generator.ts,*.vue,locales/}
  components/      AppHeader, LanguageSwitcher, AppFooter, Disclaimer, UiButton
  views/           HomeView, BatteryView, SubtestView, ResultsView, AboutView
  router.ts
e2e/               Playwright specs + screenshots.spec.ts
```

### Subtest contract
`SubtestDefinition { id, batteryId, indexArea, order, component, estimatedMinutes }`.
The component receives `seed: number` and emits `complete(SubtestResult)`
where `SubtestResult { subtestId, rawScore, maxScore, durationMs, completedAt }`.
Every subtest starts with instructions and at least one practice item.

### Results storage
Results are stored per battery in `localStorage` under `iq-test:results:v1`.
Only the latest result per subtest is kept. A "clear results" button removes
them. Nothing leaves the browser.

### i18n
`detectLocale(navigatorLanguages, stored)` is a pure function (unit tested).
Subtest locale files are merged into the global messages under
`subtests.<batteryId>.<subtestId>` at startup via `import.meta.glob`.

### Routes (hash history)
`/` home, `/about`, `/battery/:batteryId`, `/battery/:batteryId/:subtestId`,
`/battery/:batteryId/results`.

### Quality gate
`npm run check` = typecheck + vitest + build + Playwright (chromium) against
`vite preview`. CI runs the same and deploys `main`.

## Risks / Trade-offs

- Framework choice still open → keep logic out of components.
- Hash URLs are less pretty → acceptable for a static Pages site.
