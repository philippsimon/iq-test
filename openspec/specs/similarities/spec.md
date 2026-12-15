# similarities Specification

## Purpose

Verbal similarities subtest of the children's battery (index area Verbal
Comprehension, ages 6–16): the child chooses which statement best says how two
words are alike. Items are original and authored separately in each language.

## Requirements

### Requirement: Similarities items
The subtest SHALL show two words per item with the question how they are alike and four answer options, exactly one of which names the shared category or property; the other three SHALL be a difference, a superficial shared feature or a property of only one word. There SHALL be 24 scored items per language, ordered from concrete categories to abstract concepts.

#### Scenario: Item layout
- **WHEN** the visitor starts the scored items
- **THEN** the first item shows two words, the question and four answer buttons

#### Scenario: Equal length in both languages
- **WHEN** the English and the German item banks are compared
- **THEN** both contain 24 scored items and 2 practice items

### Requirement: Similarities practice
The subtest SHALL begin with two unscored practice items that tell the visitor whether the answer was correct.

#### Scenario: Practice feedback
- **WHEN** the visitor answers a practice item
- **THEN** feedback is shown and the correct option is highlighted before continuing

### Requirement: Similarities discontinue rule
The scored part SHALL stop after three consecutive wrong answers; the maximum score stays 24.

#### Scenario: Three errors in a row
- **WHEN** the visitor answers the first three scored items wrongly
- **THEN** the subtest ends with a score of 0 of 24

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

### Requirement: Similarities option order
The order of answer options SHALL be shuffled and SHALL be identical for the same seed.

#### Scenario: Same seed
- **WHEN** the subtest is opened twice with the same seed
- **THEN** every item shows its options in the same order
