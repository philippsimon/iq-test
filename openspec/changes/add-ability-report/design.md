# Design: Ability report

## Context
ADR-0004 (raw scores), ADR-0012 (proposed estimate), ADR-0008 (framework-free core).

## Decisions
- `src/core/profile.ts`: ipsative profile (area percent − mean of areas; ±15 pp thresholds, configurable). Pure, unit tested.
- `src/core/norms/provisional-v1.ts`: per subtest and age band (6–16, yearly) an expected raw score mean and SD. Sources: published developmental data where available (digit span), otherwise expected difficulty from the generators; each entry cites its source. Versioned so calibrated norms can replace it.
- `src/core/estimate.ts`: z per subtest → mean z per area → composite z (equal area weights) → IQ scale 100 + 15z, reported as a band of ±1.5 × provisional SEM (at least ±10), rounded to 5. Pure, unit tested.
- Exports: PNG via SVG/Canvas rendering of a dedicated `ShareCard.vue` (no external upload); PDF via a client-side library (e.g. jsPDF + svg2pdf) or a print stylesheet; chosen during implementation, no server.
- i18n for all report texts, including per-area explanations and tips.

## Risks
Provisional norms can be biased by several IQ points; the wide band and labels communicate this. Children's data never leaves the device.
