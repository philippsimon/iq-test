# 0008. Pluggable, framework-free test engine

- Status: Accepted
- Date: 2026-12-15
- Deciders: Claude (agent), reviewed by owner via this ADR

## Context

The site should host several professional-style test batteries, each with many
subtests, built in parallel by different agents. The UI framework decision
(ADR-0002) is still open.

## Decision

- `src/core/` holds framework-free TypeScript: seeded random generator,
  shared types, scoring and result storage. It has no Vue imports.
- Each battery lives in `src/batteries/<battery-id>/` with a `battery.ts`
  descriptor.
- Each subtest lives in `src/batteries/<battery-id>/subtests/<subtest-id>/`
  with:
  - `index.ts` – a `SubtestDefinition` (id, index area, item count, time limit,
    lazy component),
  - `generator.ts` – pure, seeded item generation and scoring (unit tested),
  - `<Name>.vue` – the UI, which emits a `SubtestResult`,
  - `locales/en.json`, `locales/de.json` – its texts.
- Batteries and subtests are discovered with `import.meta.glob`, so adding a
  subtest never edits a shared registry file.

## Consequences

Parallel branches rarely conflict. Generators are deterministic for a given
seed, which makes tests and screenshots reproducible.
