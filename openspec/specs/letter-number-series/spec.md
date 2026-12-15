# letter-number-series Specification

## Purpose

Letter and number series subtest of the ICAR-style battery: the visitor finds
the rule behind a series of numbers or letters and chooses the next term.
Items are original and generated procedurally from seeded rules.

## Requirements

### Requirement: Letter and number series subtest
The `icar` battery SHALL offer the subtest `letter-number-series` in index area `LN` with one practice item with feedback and 12 scored, untimed items without a discontinue rule, each scored one point if correct.

#### Scenario: Full run
- **WHEN** the visitor completes the practice item and answers all 12 scored items
- **THEN** the subtest ends with a raw score out of 12 and no time limit is shown

#### Scenario: Wrong answers do not stop the test
- **WHEN** the visitor answers several scored items in a row incorrectly
- **THEN** the subtest still presents all 12 items

### Requirement: Series items
Each item SHALL show 5 to 7 terms of a series followed by a box marked "?" and SHALL offer 6 distinct answer options, exactly one of which is the next term under the item's rule. Series SHALL be numbers, letters A–Z or combined letter+number terms; letters SHALL be limited to A–Z so that items are identical in English and German.

#### Scenario: Item layout
- **WHEN** an item is shown
- **THEN** 5 to 7 terms, a "?" box and 6 option buttons are visible, and the series has an accessible label listing the terms

#### Scenario: Letters stay within A to Z
- **WHEN** a letter or combined item is generated
- **THEN** every letter in its terms and options is one of A to Z

### Requirement: Rule-based procedural generation
Items SHALL be generated from a seed with `createRng` and SHALL NOT reproduce official ICAR items. The 12 scored items SHALL follow a fixed plan of rule families with non-decreasing difficulty: constant step (numbers up and down, letter skips), two interleaved series, growing step, multiplication, combined letter+number terms, second-order differences, and alternating operations. Start values, steps, direction and factors SHALL be drawn from the seeded generator.

#### Scenario: Same seed same items
- **WHEN** items are generated twice with the same seed
- **THEN** both runs produce identical terms, options and answer positions

#### Scenario: Difficulty order
- **WHEN** the 12 scored items are generated
- **THEN** their rule families appear in non-decreasing order of difficulty and include number, letter and combined series

### Requirement: Unique answer and plausible distractors
The generator SHALL accept an item only if every simple model that fits all shown terms exactly (constant difference, constant second difference, constant integer ratio, two interleaved arithmetic series) predicts the intended answer. Distractors SHALL be derived from typical errors (naive constant-step continuation, continuing the wrong interleaved series, applying the wrong alternating operation, off-by-one or off-by-step values), SHALL be distinct and SHALL never equal the correct answer.

#### Scenario: Ambiguous series is rejected
- **WHEN** drawn parameters produce terms that a simpler model would continue differently
- **THEN** the generator draws new parameters for that item

#### Scenario: Distinct options
- **WHEN** any item is generated
- **THEN** its 6 options are pairwise different and only one equals the rule's next term

### Requirement: Bilingual texts
The subtest's name, short description, instructions and prompt SHALL be available in English and German with identical keys, written natively in each language.

#### Scenario: German run
- **WHEN** the browser language is German
- **THEN** the subtest name, instructions, prompt and buttons are shown in German
