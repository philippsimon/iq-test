# Proposal: Ability report with profile, rough estimate and exports

## Why

Parents want an understandable picture of a child's strengths and weaknesses
and a rough idea of overall ability, and want to share or keep it.

## What Changes

- Results page of the children's battery gets a strengths/weaknesses profile
  relative to the child's own average, with plain-language explanations.
- Optional child age (years + months) and nickname entered before or after
  testing, stored only locally.
- A rough ability band (ADR-0012 option A, accepted) and a nonverbal band on the IQ scale from
  provisional age expectations, always shown as a range with caveats.
- "Save as image" (PNG share card) and "Download PDF report" generated in the
  browser; nothing is uploaded.

## Capabilities

### New Capabilities

- `ability-report`: profile, rough estimate, share image, PDF report.

### Modified Capabilities

- `app-shell`: disclaimer wording now allows a labelled estimate range.
- `test-engine`: raw-score requirement now points to the ability-report range.

## Out of scope

Calibration study, server-side norm collection (ADR-0012 option C).
