# Proposal: Ability report with profile, rough estimate and exports

## Why

Parents want an understandable picture of a child's strengths and weaknesses
and a rough idea of overall ability, and want to share or keep it.

## What Changes

- Results page of the children's battery gets a strengths/weaknesses profile
  relative to the child's own average, with plain-language explanations.
- Optional child age (years + months) and nickname entered before or after
  testing, stored only locally.
- If ADR-0012 option A is accepted: a rough ability band on the IQ scale from
  provisional age expectations, always shown as a range with caveats.
- "Save as image" (PNG share card) and "Download PDF report" generated in the
  browser; nothing is uploaded.

## Capabilities

### New Capabilities

- `ability-report`: profile, rough estimate, share image, PDF report.

### Modified Capabilities

None (the raw-score requirement of `test-engine` stays; the estimate is an
additional, clearly labelled view governed by ADR-0012).

## Out of scope

Calibration study, server-side norm collection (ADR-0012 option C).
