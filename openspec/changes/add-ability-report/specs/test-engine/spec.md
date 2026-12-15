# Spec Delta

## MODIFIED Requirements

### Requirement: Raw score reporting
Results SHALL show for each subtest the raw score, the maximum score and percent correct, and for each index area the mean percent correct of its completed subtests. No single IQ number, standard score or percentile SHALL be shown; the only ability estimate is the labelled range defined by the ability-report capability (ADR-0012).

#### Scenario: Index summary
- **GIVEN** two completed subtests in one index area with 50 % and 70 %
- **WHEN** the results page is opened
- **THEN** the index area shows 60 %
