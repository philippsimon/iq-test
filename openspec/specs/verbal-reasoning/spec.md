# verbal-reasoning Specification

## Purpose

Verbal reasoning subtest of the open reasoning battery (ages 16+), following the
ICAR verbal reasoning item type with original, per-language items: short
deduction puzzles, analogies, number-word problems and vocabulary in context.

## Requirements

### Requirement: Verbal reasoning items
The subtest SHALL present 12 untimed scored items per language, each a short written problem with six answer options of which exactly one is correct, mixing deduction, analogy, number-word and vocabulary-in-context items. There SHALL be no discontinue rule.

#### Scenario: Item layout
- **WHEN** the visitor starts the scored items
- **THEN** the item text and six answer buttons are shown and no timer is visible

#### Scenario: All items presented
- **WHEN** the visitor answers every item wrongly
- **THEN** all 12 items are still presented before the subtest ends

### Requirement: Verbal reasoning practice
The subtest SHALL begin with one unscored practice item with feedback.

#### Scenario: Practice feedback
- **WHEN** the visitor answers the practice item
- **THEN** they are told whether the answer was correct before the scored items begin

### Requirement: Verbal reasoning item language
Items SHALL be authored separately for English, German, Brazilian Portuguese and European Portuguese, taken from the bank of the UI language active when the subtest is opened, and SHALL keep that language until the subtest ends.

#### Scenario: German items
- **WHEN** a visitor with German UI opens the subtest
- **THEN** the practice and scored items are German texts

#### Scenario: Equal length in both languages
- **WHEN** the English bank is compared with the bank of any other language
- **THEN** each contains 12 scored items and 1 practice item with the same mix of item types

### Requirement: Verbal reasoning option order
The order of answer options SHALL be shuffled and SHALL be identical for the same seed.

#### Scenario: Same seed
- **WHEN** the subtest is opened twice with the same seed
- **THEN** every item shows its options in the same order
