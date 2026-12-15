## MODIFIED Requirements

### Requirement: Verbal reasoning item language
Items SHALL be authored separately for English, German, Brazilian Portuguese and European Portuguese, taken from the bank of the UI language active when the subtest is opened, and SHALL keep that language until the subtest ends.

#### Scenario: German items
- **WHEN** a visitor with German UI opens the subtest
- **THEN** the practice and scored items are German texts

#### Scenario: Equal length in both languages
- **WHEN** the English bank is compared with the bank of any other language
- **THEN** each contains 12 scored items and 1 practice item with the same mix of item types
