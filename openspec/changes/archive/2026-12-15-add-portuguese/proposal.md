# Proposal

## Why

The owner asked for a Portuguese translation and chose to support both
Brazilian (pt-BR) and European (pt-PT) Portuguese as separate languages
(ADR-0010). The current detection only looks at the primary language subtag,
so it cannot tell the two variants apart.

## What Changes

- Two new UI locales, `pt-BR` and `pt-PT`, with complete global and subtest
  messages; Brazilian texts use "você", European texts use "tu".
- Language detection maps `pt-BR` and a bare `pt` to Brazilian Portuguese and
  every other Portuguese region (`pt-PT`, `pt-AO`, `pt-MZ`, …) to European
  Portuguese. The language switcher lists both variants by their own names.
- Natively adapted item banks for the two verbal subtests (similarities,
  verbal reasoning) in each variant, with the same item counts, type mix and
  difficulty order as English.
- Symbol search also accepts S ("Sim") as the yes key; Portuguese buttons show
  S and N.
- A unit test now fails when a subtest lacks a locale file for any supported
  language.

## Capabilities

### New Capabilities

### Modified Capabilities
- `i18n`: Portuguese variants and region-aware detection.
- `symbol-search`: S as an additional yes key.
- `similarities`: Portuguese item banks.
- `verbal-reasoning`: Portuguese item banks.

## Impact

- `src/i18n/detect.ts`, `src/i18n/index.ts`, new `src/i18n/locales/pt-*.json`.
- New `locales/pt-BR.json` and `locales/pt-PT.json` in every subtest folder,
  new `items.pt-*.ts` banks in the two verbal subtests.
- Open branches that add subtests or strings must add pt-BR and pt-PT
  messages too; the key parity and file presence tests catch omissions.
