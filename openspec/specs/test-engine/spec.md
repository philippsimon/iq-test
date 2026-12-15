# test-engine Specification

## Purpose

Runs subtests of a battery, records their raw results on the visitor's device
and summarises them per index area.

## Requirements

### Requirement: Battery overview
A battery page SHALL list its subtests grouped by index area, each with estimated duration and completion status.

#### Scenario: Completed subtest is marked
- **GIVEN** the visitor completed one subtest
- **WHEN** they return to the battery page
- **THEN** that subtest is shown as completed with its raw score

### Requirement: Instructions and practice before scoring
Every subtest SHALL show instructions and at least one unscored practice item with feedback before scored items begin.

#### Scenario: Practice feedback
- **WHEN** the visitor answers a practice item
- **THEN** they are told whether the answer was correct before continuing

### Requirement: Local-only results
Results SHALL be stored only in the visitor's browser and SHALL never be sent over the network; the visitor SHALL be able to delete them.

#### Scenario: Clear results
- **WHEN** the visitor chooses "Delete my results" and confirms
- **THEN** all stored results of that battery are removed

### Requirement: Raw score reporting
Results SHALL show for each subtest the raw score, the maximum score and percent correct, and for each index area the mean percent correct of its completed subtests. No IQ, standard score or percentile SHALL be shown.

#### Scenario: Index summary
- **GIVEN** two completed subtests in one index area with 50 % and 70 %
- **WHEN** the results page is opened
- **THEN** the index area shows 60 %

### Requirement: Reproducible items
Generated items SHALL be determined by a seed so that the same seed yields the same items.

#### Scenario: Same seed same items
- **WHEN** a generator runs twice with the same seed
- **THEN** both runs produce identical items
