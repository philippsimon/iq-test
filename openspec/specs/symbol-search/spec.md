# symbol-search Specification

## Purpose

Defines the Symbol Search subtest of the `wisc-v` battery: a timed processing-speed task in which the participant decides whether either of two target symbols appears in a search group.

## Requirements

### Requirement: Seeded symbol-search items
The subtest SHALL generate 60 scored items from the seed, each with 2 distinct target symbols and a group of 5 distinct symbols from the shared set of 12 original abstract symbols. Exactly half of the items SHALL be "yes" items containing exactly one target at a random position; "no" items SHALL contain no target. The same seed SHALL produce the same items.

#### Scenario: Valid answer key
- **WHEN** items are generated for any seed
- **THEN** an item's answer is "yes" if and only if its group contains a target, and 30 of 60 items are "yes"

### Requirement: Increasing distractor similarity
From the second third of the items on, distractors SHALL increasingly be drawn from the same shape family as the targets, so later items are harder to scan.

#### Scenario: Later items use similar distractors
- **WHEN** the last third of the items is generated
- **THEN** each item contains at least two distractors of a target's shape family where such symbols exist

### Requirement: Yes/No response by button or keyboard
The participant SHALL answer each item with a Yes or a No button or with the keyboard: Y, J or S for yes and N for no, in every language. The buttons SHALL show the key of the active language (English Y, German J, Portuguese S).

#### Scenario: Keyboard answer
- **WHEN** the participant presses N during the scored phase
- **THEN** "no" is recorded and the next item appears

#### Scenario: Portuguese yes key
- **WHEN** the participant presses S during the scored phase
- **THEN** "yes" is recorded and the next item appears

### Requirement: Untimed practice with feedback
Before the scored phase the subtest SHALL present 3 untimed practice items and SHALL say after each answer whether it was correct and what the correct answer was.

#### Scenario: Practice feedback
- **WHEN** the participant answers a practice item
- **THEN** feedback is shown and a Next button continues

### Requirement: Time limit
The scored phase SHALL last 120 seconds and end automatically at time-out; the URL parameter `time=<seconds>` (1–600) SHALL override the limit for testing. The timer SHALL stop when the participant leaves the page.

#### Scenario: Time-out ends the subtest
- **WHEN** the time limit elapses during the scored phase
- **THEN** the subtest ends and shows the score

### Requirement: Symbol-search score
The raw score SHALL be correct answers minus incorrect answers, floored at 0; unanswered items SHALL not count. The maximum score SHALL be the number of scored items (60).

#### Scenario: Guessing is penalised
- **GIVEN** the participant answered 5 items correctly and 2 incorrectly
- **WHEN** time runs out
- **THEN** the result is 3 of 60
