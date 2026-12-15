# test-engine Specification

## Purpose

Runs subtests of a battery, records their raw results on the visitor's device
and summarises them per index area.

## Requirements

### Requirement: Battery overview
A battery page SHALL list its subtests grouped by index area, each with estimated duration and completion status. The completion status SHALL NOT include a score.

#### Scenario: Completed subtest is marked
- **GIVEN** the visitor completed one subtest
- **WHEN** they return to the battery page
- **THEN** that subtest is shown as completed without its score

### Requirement: Instructions and practice before scoring
Every subtest SHALL show instructions and at least one unscored practice item with feedback before scored items begin. Feedback on a wrong practice answer SHALL be encouraging, SHALL highlight the correct answer and SHALL NOT use red.

#### Scenario: Practice feedback
- **WHEN** the visitor answers a practice item
- **THEN** they are told whether the answer was correct before continuing

#### Scenario: Gentle feedback on a wrong practice answer
- **WHEN** the visitor answers a practice item wrongly
- **THEN** an encouraging message is shown and the correct answer is highlighted

### Requirement: Local-only results
Results SHALL be stored only in the visitor's browser and SHALL never be sent over the network; the visitor SHALL be able to delete them.

#### Scenario: Clear results
- **WHEN** the visitor chooses "Delete my results" and confirms
- **THEN** all stored results of that battery are removed

### Requirement: Raw score reporting
Results SHALL show for each subtest the raw score, the maximum score and percent correct, and for each index area the mean percent correct of its completed subtests. No single IQ number, standard score or percentile SHALL be shown; the only ability estimate is the labelled range defined by the ability-report capability (ADR-0012).

#### Scenario: Index summary
- **GIVEN** two completed subtests in one index area with 50 % and 70 %
- **WHEN** the results page is opened
- **THEN** the index area shows 60 %

### Requirement: Reproducible items
Generated items SHALL be determined by a seed so that the same seed yields the same items.

#### Scenario: Same seed same items
- **WHEN** a generator runs twice with the same seed
- **THEN** both runs produce identical items

### Requirement: No scores before the battery is finished
Scored items SHALL give no right/wrong feedback, and the finished screen of a subtest SHALL show no score. The results page SHALL hide all scores until every subtest of the battery has a result; until then it SHALL show how many subtests are finished and an action that reveals the results for the current visit.

#### Scenario: Finished subtest shows no score
- **WHEN** the visitor answers the last scored item of a subtest
- **THEN** an encouraging message is shown without a score

#### Scenario: Results hidden while subtests are open
- **GIVEN** two of four subtests are finished
- **WHEN** the results page is opened
- **THEN** it shows "2 of 4 subtests finished" and no scores

#### Scenario: Adult reveals results early
- **GIVEN** the results are hidden
- **WHEN** the visitor chooses "Show results now (for adults)"
- **THEN** the scores are shown

#### Scenario: Results shown when the battery is finished
- **GIVEN** all subtests are finished
- **WHEN** the results page is opened
- **THEN** the scores are shown directly
