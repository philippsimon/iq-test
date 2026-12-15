# visual-puzzles Specification

## Purpose

Visual Puzzles subtest of the WISC-V-style battery: the participant selects
the three of six pieces that together form a target shape. Items are original
and generated procedurally.

## ADDED Requirements

### Requirement: Piece selection items
The subtest SHALL present 20 scored items and 2 practice items in index area VSI. Each item SHALL show a target shape made of grid squares and six pieces drawn at the same square size. The participant SHALL toggle pieces with buttons that expose their state via `aria-pressed` and show a visible selected mark, and SHALL confirm with a button that is enabled only when exactly three pieces are selected.

#### Scenario: Confirm needs three pieces
- **WHEN** fewer than three pieces are selected
- **THEN** the Confirm button is disabled

#### Scenario: Confirm enabled at three
- **WHEN** a third piece is selected
- **THEN** the Confirm button is enabled

#### Scenario: Deselect
- **WHEN** the participant activates a selected piece again
- **THEN** it is no longer selected

### Requirement: Generated, uniquely solvable items
Items SHALL be generated from a seed: a random hole-free polyomino target is cut into three connected, different, roughly equal pieces, and three distractor pieces (mirror images of real pieces, real pieces with one square moved, or random shapes of similar size) are added. A solver SHALL verify that exactly one combination of three pieces tiles the target with pieces turned but not mirrored and without overlaps or gaps; otherwise the item is regenerated.

#### Scenario: Exactly one solution
- **WHEN** items are generated for any seed
- **THEN** in every item exactly one set of three pieces forms the target, and it is the keyed answer

#### Scenario: Same seed same items
- **WHEN** items are generated twice with the same seed
- **THEN** both runs produce identical items

### Requirement: Increasing difficulty
Target shapes SHALL grow from 8 to 18 squares over the scored items. Pieces SHALL appear in their orientation in the target for the first six items, partly rotated for items 7–12 and rotated for items 13–20.

#### Scenario: Unrotated early pieces
- **WHEN** one of the first six items is shown
- **THEN** each correct piece fits into the target without turning

### Requirement: Scoring, practice and discontinue
A scored item SHALL earn 1 point only if exactly the three correct pieces were selected. Practice items SHALL give feedback and mark the correct pieces with text. Scored testing SHALL stop after 3 consecutive incorrect items; the result is a raw score out of 20.

#### Scenario: Practice feedback
- **WHEN** the participant confirms a wrong selection in practice
- **THEN** they are told it was not correct and the three correct pieces are marked

#### Scenario: Discontinue
- **WHEN** the first three scored items are answered incorrectly
- **THEN** the subtest ends with a score of 0 of 20, in English and German

### Requirement: Accessible, non-colour cues
The target and pieces SHALL be labelled images or labelled buttons; selection and solution states SHALL be shown with text marks in addition to colour.

#### Scenario: Labelled pieces
- **WHEN** an item is shown
- **THEN** each piece button has an accessible name with its number
