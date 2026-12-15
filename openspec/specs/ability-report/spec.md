# ability-report Specification

## Purpose

Turns completed subtests of the children's battery into an understandable
profile, a clearly labelled rough ability estimate and shareable exports.

## Requirements

### Requirement: Strengths and weaknesses profile
When at least three index areas have completed subtests, the results page SHALL show each area relative to the child's own mean as "relative strength", "typical for this child" or "relative weakness", with a one-sentence plain-language explanation per area.

#### Scenario: Clear strength
- **GIVEN** working memory is at least 15 percentage points above the child's mean area score
- **WHEN** the results page is opened
- **THEN** working memory is labelled as a relative strength with an explanation

### Requirement: Child age and nickname are local only
The visitor SHALL be able to enter the child's age in years and months (0–11, empty counts as 0) and an optional nickname; both SHALL be stored only on the device and be deletable with the results. Batteries for adults SHALL use neutral "person" wording.

#### Scenario: Age entry
- **WHEN** the visitor enters 10 years 3 months
- **THEN** the report uses that age and no network request contains it

### Requirement: Rough ability band
For batteries with provisional norms, the results page SHALL show an estimated range on the IQ scale (mean 100, SD 15) only when age is known and subtests in at least four index areas are completed; it SHALL never show a single number and SHALL label the range as a rough, unvalidated estimate.

#### Scenario: Age outside the norm ages
- **WHEN** the entered age is below 6 or 17 and above
- **THEN** no range is shown, a note names the supported ages, and the profile uses percent correct

#### Scenario: Extreme results
- **WHEN** the whole range would lie above 130 or below 70
- **THEN** the range is shown open-ended as "above 130" or "below 70" instead of a narrowed range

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

### Requirement: Language-neutral nonverbal score
Alongside the full result, the report SHALL show a nonverbal profile and a nonverbal band computed only from subtests that need no language skills: visual-spatial, fluid reasoning, working memory and processing speed. Verbal subtests SHALL be excluded, so children tested in a language that is not their strongest can be compared fairly.

#### Scenario: Nonverbal band without verbal subtests
- **GIVEN** age is known and all non-verbal index areas are completed but no verbal subtest
- **WHEN** the results page is opened
- **THEN** the nonverbal band is shown and the full-scale band explains that the verbal area is missing

#### Scenario: Both shown
- **GIVEN** all five index areas are completed
- **WHEN** the results page is opened
- **THEN** both the full band and the nonverbal band are shown, each labelled
