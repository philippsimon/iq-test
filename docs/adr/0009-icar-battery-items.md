# 0009. Item source for the ICAR-style battery

- Status: Accepted
- Date: 2026-12-15
- Deciders: Philipp (owner chose ICAR in ADR-0004), Claude

## Context

ICAR (International Cognitive Ability Resource, Condon & Revelle 2014) is
described as public domain, but its item stimuli are only handed out after
registration at icar-project.com, to researchers, and the project relies on
items not circulating openly so that they stay useful for research. A public
website that shows the official items would undermine that, and agents cannot
fetch registration-gated material anyway.

## Decision

The `icar` battery follows the four published ICAR item *types* and their
scoring (one point per correct multiple-choice answer, no time limit):

| ICAR type | Our implementation |
| --- | --- |
| Matrix Reasoning | procedural SVG matrices (shared generator with the WISC-V-style battery) |
| Letter and Number Series | procedural rule-based series |
| Verbal Reasoning | hand-authored items per language |
| Three-Dimensional Rotation | procedural cube views |

No official ICAR item is copied. If the owner later registers with ICAR and
wants the official items, that needs a new ADR on how to keep them out of the
public repository.

## Consequences

Results are raw scores only, like the other battery (ADR-0004). The battery is
labelled "modeled on ICAR item types", not "ICAR".
