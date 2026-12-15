# digit-span Specification

## Purpose

A self-administered working memory subtest of the `wisc-v` battery (index
area WMI): digits are shown one at a time and must be reproduced in the same
order, in reverse order or sorted ascending.

## ADDED Requirements

### Requirement: Three parts with practice
The digit memory subtest SHALL consist of three parts in this order: forward (same order), backward (reverse order) and sequencing (ascending order). Each part SHALL start with a short instruction and one unscored practice trial with feedback that shows the correct answer when the response was wrong.

#### Scenario: Practice before a later part
- **WHEN** the visitor finishes the forward trials
- **THEN** the backward instruction and a backward practice trial are shown before any scored backward trial

#### Scenario: Practice feedback shows the right answer
- **WHEN** the visitor answers a practice trial wrongly
- **THEN** they are told it was not correct and see the correct digits before continuing

### Requirement: Original, seeded digit sequences
Sequences SHALL be generated from the session seed and never taken from a published test. Digits SHALL be 1–9. Forward and backward trials SHALL use distinct digits; sequencing trials MAY repeat a digit, but no trial SHALL show the same digit twice in a row, and no sequencing trial SHALL already be in ascending order. Sequences SHALL avoid straight runs of three (such as 4-5-6) and SHALL not repeat within a part, including its practice trial.

#### Scenario: Same seed, same sequences
- **WHEN** the subtest is opened twice with `?seed=1`
- **THEN** both sessions show the same practice and scored sequences

#### Scenario: No consecutive repeats
- **WHEN** any trial is generated
- **THEN** no digit directly follows the same digit

### Requirement: Increasing length and discontinue rule
Scored trials SHALL increase in length, two trials per length: forward 2 to 9 digits, backward 2 to 8, sequencing 2 to 9. A part SHALL stop as soon as both trials of one length are answered wrongly; the subtest then continues with the next part or ends after the last part.

#### Scenario: Both trials of a length wrong
- **WHEN** both forward trials with four digits are answered wrongly
- **THEN** no longer forward trials are given and the backward part begins

#### Scenario: One wrong trial does not stop a part
- **WHEN** one of the two trials of a length is wrong and the next trial is right or of a new length
- **THEN** the part continues

### Requirement: Timed visual presentation
Digits SHALL be shown one at a time, large, for about one second each with a short blank gap between digits; answer entry SHALL be locked until the last digit has disappeared. The URL flag `fast=1` SHALL shorten the timing for automated tests only. Digits SHALL NOT be exposed to assistive technology through live regions, because that would change the task; the visitor SHALL instead be told when to watch and when to answer.

#### Scenario: Digits one at a time
- **WHEN** a trial starts with normal timing
- **THEN** each digit appears on its own, the keypad is disabled, and input is enabled after the last digit

### Requirement: Answer entry by keypad or keyboard
The visitor SHALL enter answers with an on-screen keypad (digits 0–9, delete last digit, done) or with the physical keyboard (number keys, Backspace, Enter). The entered digits SHALL be visible, and every keypad button SHALL have an accessible name.

#### Scenario: Keyboard answer with a correction
- **WHEN** the visitor types a digit, presses Backspace, types the answer and presses Enter
- **THEN** only the digits typed after the correction are submitted

### Requirement: Scoring
The raw score SHALL be the number of correctly answered scored trials across all three parts; a trial is correct only if the response matches the expected digits exactly. The maximum score SHALL be the total number of scored trials (46). No IQ, span norm or percentile SHALL be shown.

#### Scenario: Score is stored
- **WHEN** the visitor finishes the subtest with 7 correct trials
- **THEN** the score screen shows 7 of 46 and the battery page marks the subtest as completed with 7 of 46
