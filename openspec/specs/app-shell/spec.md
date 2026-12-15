# app-shell Specification

## Purpose

Provides the page frame, navigation, test catalog and the non-clinical
disclaimer that every visitor sees.

## Requirements

### Requirement: Battery selection on the home page
The home page SHALL let the visitor choose one battery. Each battery SHALL show its name, which test it is modeled on, a short description, its intended audience, its age range, its number of subtests and an action to open it. Initially offered: the children's battery (WISC-V structure, ages 6–16) and the open reasoning battery (ICAR item types, ages 16+).

#### Scenario: Visitor opens the home page
- **WHEN** a visitor opens the site root
- **THEN** the page shows one card per battery including an "Intended for" section and an open action

#### Scenario: Visitor selects a battery
- **WHEN** the visitor activates the open action of a battery
- **THEN** that battery's overview page is shown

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
