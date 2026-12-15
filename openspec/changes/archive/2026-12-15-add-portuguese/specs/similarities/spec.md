## MODIFIED Requirements

### Requirement: Similarities item language
Items SHALL be taken from the bank of the UI language that is active when the subtest is opened and SHALL stay in that language until the subtest ends. English, German, Brazilian Portuguese and European Portuguese SHALL each have their own bank of 24 scored and 2 practice items.

#### Scenario: German items
- **WHEN** a visitor with German UI opens the subtest
- **THEN** practice and scored items show German words

#### Scenario: Portuguese variant items
- **WHEN** a visitor with European Portuguese UI opens the subtest
- **THEN** the first scored item shows "autocarro – comboio", while Brazilian Portuguese shows "ônibus – trem"

#### Scenario: Language switch during the test
- **GIVEN** a running scored part in English
- **WHEN** the visitor switches the UI to German
- **THEN** the current and following items remain English
