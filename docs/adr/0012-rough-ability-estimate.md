# 0012. Rough ability estimate for the children's battery

- Status: Accepted (owner chose option A on 2026-12-15; partially supersedes ADR-0004 "never an IQ")
- Date: 2026-12-15
- Deciders: Philipp (owner)

## Context

The owner wants a rough IQ-like estimate for a 10-year-old from our generated
tests, plus an understandable strengths/weaknesses evaluation that can be
shared as an image or a detailed PDF. Our items are original and un-normed
(ADR-0004). Research shows short self-administered tests can track full-scale
IQ well when items are calibrated (ICAR16 vs WAIS-IV FSIQ r = .81, n = 97,
Young & Keith 2020), while unsupervised tablet batteries for children explain
roughly 40–50 % of variance in standard IQ scores (Bignardi et al. 2021).

## Options

### A. Profile + rough band + PNG/PDF (recommended)
- Ipsative profile: each index area compared with the child's own mean
  (strength / typical / weakness), which needs no norms.
- Provisional age expectations per subtest (published developmental data
  where available, e.g. digit span; otherwise our difficulty model), stored
  in one versioned file `src/core/norms/provisional-v1.ts`.
- Each subtest → z-score vs age expectation → composite → shown only as a
  band on the IQ scale (e.g. "about 100–120") with a wide interval and the
  label "rough, unvalidated estimate". Never a single number.
- A second, language-neutral "nonverbal" band from the non-verbal areas only
  (VSI, FRI, WMI, PSI), for children tested outside their strongest language.
- Client-side PNG share card and PDF report.

### B. Profile + PNG/PDF, no IQ number
Keeps ADR-0004 unchanged.

### C. A + calibration study and opt-in norm collection
Adds a plan to calibrate against children with known WISC results and a small
backend for anonymous opt-in norms (needs a GDPR/parental-consent ADR).

## Decision

The owner chose **option A** on 2026-12-15, plus the language-neutral
nonverbal band (owner request the same day). The estimate is only shown for
batteries with a norm set (currently the children's battery) and only as a
range with the caveat text.

## Consequences

With A the site shows an IQ-scale range for the first time; disclaimers stay
on every result view and in every export. Replacing `provisional-v1` with
calibrated norms later changes numbers but not the UI.
