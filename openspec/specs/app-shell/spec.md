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
The site SHALL state on the home page, on every battery page and on every results page that the tests are for education and self-exploration, are not a clinical or diagnostic assessment, are not normed, and that any ability estimate is only a rough, unvalidated range and not an IQ test result.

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

### Requirement: Adjustable text size
The site SHALL offer a text size setting with the steps normal, large and extra large. Changing it SHALL immediately scale text, buttons and item figures, SHALL be remembered on the device, and SHALL be reachable both from the site header and from the test menu. Each step SHALL be a button with an accessible name and a pressed state.

#### Scenario: Visitor enlarges the text
- **WHEN** the visitor chooses "Extra large" in the header
- **THEN** the page text becomes larger and the "Extra large" button is shown as pressed

#### Scenario: Setting is remembered
- **WHEN** the visitor has chosen a text size and reloads the page
- **THEN** the chosen text size is still applied

### Requirement: Distraction-free test mode
While a subtest is in its practice, ready or scored phase, the site SHALL hide the site header, the footer and the back link, and SHALL show only a menu button with an accessible name. The menu SHALL contain the text size setting, the language switcher and an action to leave the test. When the subtest shows its instructions or its finished state, the normal header and footer SHALL be shown.

#### Scenario: Header hidden during a test
- **WHEN** the visitor starts the practice of a subtest
- **THEN** the site header, footer and back link are not shown and a "Menu" button is shown

#### Scenario: Menu offers settings and exit
- **WHEN** the visitor opens the menu during a test
- **THEN** the text size setting, the language switcher and a "Leave test" action are shown, and pressing Escape closes the menu

#### Scenario: Leaving the test
- **WHEN** the visitor chooses "Leave test" in the menu
- **THEN** the battery overview is shown with the normal header

#### Scenario: Header returns after the subtest
- **WHEN** the scored items are finished
- **THEN** the normal site header and footer are shown again
