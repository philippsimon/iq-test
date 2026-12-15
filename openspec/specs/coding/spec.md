# coding Specification

## Purpose

Defines the Coding subtest of the `wisc-v` battery: a timed processing-speed task in which the participant matches digits to abstract symbols using a seeded key.

## Requirements

### Requirement: Seeded original symbol key
The subtest SHALL generate a key that maps each digit 1–9 to a distinct symbol chosen by the seed from a shared set of 12 original abstract symbols that are neither letters nor digits and differ in shape, not only in colour. The same seed SHALL produce the same key, palette order and digit sequence.

#### Scenario: Reproducible key
- **WHEN** the subtest is opened twice with `?seed=1`
- **THEN** both runs show the same key, palette order and digits

### Requirement: Digit sequence generation
The scored sequence SHALL contain 120 digits made of shuffled blocks of 1–9 (truncated at the end) with no digit directly repeated, so every digit occurs about equally often.

#### Scenario: No immediate repeats
- **WHEN** a sequence is generated for any seed
- **THEN** no two neighbouring digits are equal and each digit 1–9 occurs 13 or 14 times

### Requirement: Symbol selection response
For each highlighted digit the participant SHALL respond by selecting a symbol from a palette of the nine key symbols, shown in a seeded order different from digit order; the key SHALL stay visible. The current digit SHALL be marked by more than colour.

#### Scenario: Answer by pointer or keyboard
- **WHEN** the participant clicks a palette symbol, or focuses it with Tab or the arrow keys and presses Enter or Space
- **THEN** the response is recorded and the next digit is highlighted

### Requirement: Untimed practice with feedback
Before the scored phase the subtest SHALL present 6 untimed practice digits using the same key and SHALL say after each response whether it was correct, highlighting the correct symbol.

#### Scenario: Wrong practice answer
- **WHEN** the participant selects a wrong symbol during practice
- **THEN** a message says it was not correct, the correct symbol is highlighted and a Next button continues

### Requirement: Time limit
The scored phase SHALL last 120 seconds and end automatically at time-out; the URL parameter `time=<seconds>` (1–600) SHALL override the limit for testing. The timer SHALL stop when the participant leaves the page.

#### Scenario: Time-out ends the subtest
- **WHEN** the time limit elapses during the scored phase
- **THEN** the subtest ends and shows the score

### Requirement: Coding score
The raw score SHALL be the number of correct responses made before time-out or the end of the sequence; the maximum score SHALL be the number of scored items (120).

#### Scenario: Score after time-out
- **GIVEN** the participant made 4 correct and 1 wrong response
- **WHEN** time runs out
- **THEN** the result is 4 of 120
