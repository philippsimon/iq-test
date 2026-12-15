# Design

## Context

Relies on ADR-0006 (vue-i18n, detection from the browser, verbal items
authored per language), ADR-0008 (subtest folders and their locale files are
discovered automatically) and ADR-0010 (two Portuguese variants, mapping of
regions).

## Goals / Non-Goals

**Goals:**
- Full UI and all subtests usable in pt-BR and pt-PT.
- Detection that picks the right variant for Portuguese-speaking regions.

**Non-Goals:**
- Portuguese documentation screenshots (`npm run screenshots` stays EN + DE).
- Other languages or other regional variants.

## Decisions

- **Locale ids are BCP 47 tags.** `pt-BR` / `pt-PT` are used as vue-i18n
  locale keys, file names and `<html lang>`. The registry already reads the
  locale from the file name, so subtest discovery needs no change.
- **`matchLocale(tag)`** handles the Portuguese special case; all other
  languages still match by primary subtag. A bare `pt` maps to pt-BR because
  most Portuguese speakers use the Brazilian variant.
- **Item banks** are written per variant. They share item ideas with English
  where those work in Portuguese, and swap culturally specific content
  (pão de queijo / pastéis de nata, ônibus–trem / autocarro–comboio, local
  names). Number items were re-derived so the answers fit the new numbers.
- **Symbol search keys.** S is added as a yes key in every language (like J),
  so the visible key hint matches the Portuguese word "Sim". No existing key
  changes meaning.

## Item authoring and review

The Portuguese items were written by Claude for this project, not taken from
any published test. As for German, they need a review by native speakers of
each variant before serious use.

## Risks / Trade-offs

- Twice the translation surface: every new string needs four locales. The
  unit tests make a missing key or file fail fast.
