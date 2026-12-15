# Spec Delta

## Purpose

Provides the page frame, navigation, test catalog and the non-clinical
disclaimer that every visitor sees.

## ADDED Requirements

### Requirement: Test catalog on the home page
The home page SHALL list every available test battery with its name, short description, target age range, number of subtests and a button to open it.

#### Scenario: Visitor opens the home page
- **WHEN** a visitor opens the site root
- **THEN** the page shows a heading and one card per battery with an "open" action

### Requirement: Non-clinical disclaimer
The site SHALL state on the home page, on every battery page and on every results page that the tests are for education and self-exploration, are not a clinical or diagnostic assessment, and do not produce an IQ score.

#### Scenario: Disclaimer on results
- **WHEN** a visitor views results of a battery
- **THEN** the disclaimer text is visible above the scores

### Requirement: Trademark notice
The footer SHALL state that the project is not affiliated with the publishers of the tests whose structure it follows.

#### Scenario: Footer notice
- **WHEN** any page is shown
- **THEN** the footer contains the non-affiliation notice

### Requirement: Accessible navigation
All interactive elements SHALL be reachable by keyboard and have an accessible name.

#### Scenario: Keyboard navigation
- **WHEN** a visitor presses Tab from the top of the home page
- **THEN** focus moves through the header links, the language switcher and the battery actions in visual order
