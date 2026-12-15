# 0006. Internationalization and language detection

- Status: Accepted
- Date: 2026-12-15
- Deciders: Philipp (owner, requested EN + DE from the browser), Claude

## Context

The UI must support multiple languages, starting with English and German, and
take the language from the browser. All documentation stays in English.

## Decision

- Use `vue-i18n` (or `react-i18next` if ADR-0002 picks React) with one JSON
  message file per locale in `src/i18n/locales/`, plus per-subtest message
  files co-located with the subtest.
- Initial locale: first entry of `navigator.languages` whose primary subtag is
  supported (`de-AT` → `de`); otherwise English.
- A language switcher lets the user override; the choice is stored in
  `localStorage` and wins over the browser setting. `<html lang>` follows the
  active locale.
- A unit test asserts that every locale has exactly the same keys as English.

## Consequences

Adding a language = adding locale JSON files and one entry in
`SUPPORTED_LOCALES`. Verbal test items must be authored per language (not
machine translated), because word difficulty differs between languages.
