# Spec Delta

## Purpose

Turns completed subtests of the children's battery into an understandable
profile, a clearly labelled rough ability estimate and shareable exports.

## ADDED Requirements

### Requirement: Strengths and weaknesses profile
When at least three index areas have completed subtests, the results page SHALL show each area relative to the child's own mean as "relative strength", "typical for this child" or "relative weakness", with a one-sentence plain-language explanation per area.

#### Scenario: Clear strength
- **GIVEN** working memory is at least 15 percentage points above the child's mean area score
- **WHEN** the results page is opened
- **THEN** working memory is labelled as a relative strength with an explanation

### Requirement: Child age and nickname are local only
The visitor SHALL be able to enter the child's age in years and months and an optional nickname; both SHALL be stored only on the device and be deletable with the results.

#### Scenario: Age entry
- **WHEN** the visitor enters 10 years 3 months
- **THEN** the report uses that age and no network request contains it

### Requirement: Rough ability band
If enabled by ADR-0012, the results page SHALL show an estimated range on the IQ scale (mean 100, SD 15) only when age is known and at least one subtest in four index areas is completed; it SHALL never show a single number and SHALL label the range as a rough, unvalidated estimate.

#### Scenario: Too little data
- **WHEN** only two index areas are completed
- **THEN** no range is shown and the page explains what is missing

#### Scenario: Range shown
- **GIVEN** age is known and all five index areas are completed
- **WHEN** the results page is opened
- **THEN** a range such as "about 100–120" with the disclaimer is shown

### Requirement: Share image
The results page SHALL offer "Save as image" producing a PNG with nickname, age, profile chart, estimate range (if shown), date and the disclaimer, generated in the browser.

#### Scenario: Download PNG
- **WHEN** the visitor chooses "Save as image"
- **THEN** a PNG file is downloaded in the current UI language

### Requirement: PDF report
The results page SHALL offer "Download PDF report" with all areas explained, raw scores per subtest, the profile, the estimate (if shown), everyday tips per area and the disclaimers, generated in the browser in the current UI language.

#### Scenario: Download PDF
- **WHEN** the visitor chooses "Download PDF report"
- **THEN** a multi-section PDF in the current language is downloaded
