# i18n Specification

## Purpose

Shows the interface in the visitor's language, starting with English and
German, chosen from the browser and switchable by the visitor.

## Requirements

### Requirement: Language from the browser
On first visit the UI language SHALL be the first browser-preferred language whose primary subtag is supported, otherwise English.

#### Scenario: German browser
- **WHEN** the browser languages are `de-AT, en`
- **THEN** the UI is shown in German

#### Scenario: Unsupported browser language
- **WHEN** the browser languages are `fr-FR`
- **THEN** the UI is shown in English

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
