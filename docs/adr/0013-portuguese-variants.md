# 0013. Portuguese in two variants (pt-BR and pt-PT)

- Status: Accepted
- Date: 2026-12-15
- Deciders: Philipp (owner, chose "both variants"), Claude

## Context

The owner asked for a Portuguese translation. Brazilian and European
Portuguese differ in vocabulary (ônibus / autocarro, trem / comboio, tela /
ecrã), spelling (termômetro / termómetro) and form of address (você / tu).
Verbal test items (ADR-0006) are especially sensitive to these differences.
ADR-0006 detects the language from the primary subtag only, which cannot tell
the two variants apart.

## Options

### Option A: Brazilian Portuguese only
One locale `pt`. Least work, largest audience; European speakers see Brazilian
wording and vocabulary in the verbal items.

### Option B: European Portuguese only
One locale `pt`. The mirror image of A, with a smaller audience.

### Option C: Both variants
Two locales `pt-BR` and `pt-PT`, each with its own UI messages and verbal item
banks. About twice the translation and review work.

## Decision

Option C, chosen by the owner.

- Locale ids are the BCP 47 tags `pt-BR` and `pt-PT`; they are also used for
  file names (`pt-BR.json`, `items.pt-BR.ts`) and `<html lang>`.
- Detection extends ADR-0006: a browser tag with primary subtag `pt` maps to
  `pt-BR` when its region is `BR` or missing (a bare `pt`), and to `pt-PT` for
  every other region (`PT`, `AO`, `MZ`, `CV`, …), since those countries follow
  the European norm. Other languages still match on the primary subtag.
- Brazilian texts address the visitor with "você", European texts with "tu"
  (matching the informal "du" of the German UI).
- Verbal item banks are adapted per variant, not copied: names, foods and
  vocabulary follow local usage, and both keep the English item count, type
  mix and difficulty order.
- Symbol search accepts S ("Sim") as an additional yes key in every language.

## Consequences

- Each new subtest needs four locale files; a unit test fails when one is
  missing, so parallel branches notice it.
- Both banks need a native-speaker review before serious use, as for German.
- Adding another regional variant later follows the same pattern.
