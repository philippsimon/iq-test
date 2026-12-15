# i18n Specification

## Purpose

Shows the interface in the visitor's language (English, German, Brazilian
and European Portuguese), chosen from the browser and switchable by the
visitor.

## Requirements

### Requirement: Language from the browser
On first visit the UI language SHALL be the first browser-preferred language that maps to a supported language, otherwise English. A tag maps by its primary subtag, except Portuguese: `pt-BR` and a bare `pt` map to Brazilian Portuguese (`pt-BR`), every other Portuguese region maps to European Portuguese (`pt-PT`).

#### Scenario: German browser
- **WHEN** the browser languages are `de-AT, en`
- **THEN** the UI is shown in German

#### Scenario: Unsupported browser language
- **WHEN** the browser languages are `fr-FR`
- **THEN** the UI is shown in English

#### Scenario: Brazilian browser
- **WHEN** the browser languages are `pt-BR` or `pt`
- **THEN** the UI is shown in Brazilian Portuguese

#### Scenario: Portuguese outside Brazil
- **WHEN** the browser languages are `pt-PT`, `pt-AO` or `pt-MZ`
- **THEN** the UI is shown in European Portuguese

### Requirement: Manual language switch
The header SHALL offer a language switcher; the chosen language SHALL be applied immediately, remembered on the device and take precedence over the browser language on later visits.

#### Scenario: Switch and reload
- **GIVEN** a browser with language `en`
- **WHEN** the visitor selects "Deutsch" and reloads the page
- **THEN** the UI is still German

### Requirement: Document language attribute
The `lang` attribute of the HTML document SHALL always match the active UI language.

#### Scenario: lang attribute follows switch
- **WHEN** the visitor switches to German
- **THEN** `<html lang="de">` is set

### Requirement: Complete translations
Every supported language SHALL define the same message keys as English.

#### Scenario: Missing key detected
- **WHEN** a key exists in English but not in German
- **THEN** the unit test suite fails

### Requirement: Supported languages
The UI SHALL be available in English, German, Brazilian Portuguese and European Portuguese, and the language switcher SHALL list each by its own name ("English", "Deutsch", "Português (Brasil)", "Português (Portugal)").

#### Scenario: Switch between Portuguese variants
- **GIVEN** a browser with language `pt-BR`
- **WHEN** the visitor selects "Português (Portugal)" and reloads the page
- **THEN** the UI is in European Portuguese and `<html lang="pt-PT">` is set

### Requirement: Subtest translations present
Every subtest SHALL provide a message file for every supported language.

#### Scenario: Missing subtest translation detected
- **WHEN** a subtest has `en.json` but no `pt-PT.json`
- **THEN** the unit test suite fails
