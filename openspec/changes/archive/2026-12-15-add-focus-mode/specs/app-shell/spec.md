## ADDED Requirements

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
