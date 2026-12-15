# matrix-reasoning Specification

## Purpose

Matrix reasoning subtests for the `wisc-v` (fluid reasoning) and `icar`
(matrix reasoning) batteries, with original items generated from a seed.

## ADDED Requirements

### Requirement: Procedurally generated original matrices
Matrix items SHALL be generated from the session seed only, from abstract figures defined in this project, and SHALL NOT reproduce any item, picture or layout of a published test. The bottom-right cell of each 2×2 or 3×3 grid SHALL be missing.

#### Scenario: Same seed same matrices
- **WHEN** a matrix subtest is opened twice with `?seed=1`
- **THEN** both runs show identical matrices and options in the same order

#### Scenario: Rules determine the answer
- **WHEN** an item is solved using only its visible cells and the three rule types
- **THEN** exactly one figure fits, and it is the keyed answer

### Requirement: Figure attributes
A cell SHALL show one to four copies of a figure described by shape (triangle, square, pentagon, circle, cross), fill (empty, striped, solid), size (small, medium, large) and rotation (quarter turns).

#### Scenario: Attribute values
- **WHEN** any item is generated
- **THEN** every cell and option uses only the listed shapes, fills, sizes, rotations and one to four copies

### Requirement: Attribute rules
Each attribute SHALL follow one rule over the grid: constant; progression (one step per cell along an ordered scale, across rows or down columns); or, in 3×3 grids only, distribution of three (each of three values once in every row and column).

#### Scenario: Distribution of three
- **WHEN** an attribute of a 3×3 item follows the distribution rule
- **THEN** each of its three values appears exactly once in every row and every column of the complete grid

### Requirement: Distractor construction
Every distractor SHALL differ from the answer in exactly one or two visible attributes, SHALL look different from the answer and from every other option, and SHALL therefore violate at least one rule. Choosing the option most similar to all others SHALL NOT find the answer clearly more often than chance.

#### Scenario: Distractors break a rule
- **WHEN** an item is generated
- **THEN** every option except the answer differs from it in one or two attributes and does not satisfy the rules

### Requirement: Increasing difficulty
Items SHALL get harder with their position: the children's battery SHALL start with 2×2 matrices with one varying attribute and end with 3×3 matrices with four varying attributes; the 16+ battery SHALL use 3×3 matrices with two to four varying attributes and more distribution rules towards the end.

#### Scenario: Children's battery progression
- **WHEN** the `wisc-v` matrix items are generated
- **THEN** the first item is a 2×2 matrix and the last is a 3×3 matrix, and no item has fewer varying attributes than the item before it in the same grid size

### Requirement: Children's battery matrix subtest
The `wisc-v` battery SHALL offer a matrix subtest in index area FRI with 26 scored items, five options per item, two practice items with feedback, no time limit, and SHALL stop after three consecutive wrong answers.

#### Scenario: Discontinue
- **WHEN** a visitor answers the first three scored items wrongly
- **THEN** the subtest ends and shows a score of 0 of 26

#### Scenario: Full run in English and German
- **WHEN** a visitor completes practice and all scored items correctly in English or German
- **THEN** the score is 26 of 26 and the results page shows 100 % for Fluid Reasoning

### Requirement: 16+ battery matrix subtest
The `icar` battery SHALL offer a matrix subtest in index area MR with 12 scored 3×3 items, six options per item, one practice item with feedback, no time limit and no discontinue rule.

#### Scenario: Results and deletion
- **WHEN** a visitor completes all items correctly and then deletes the results, confirming the dialog
- **THEN** the results page first shows 100 % for Matrix Reasoning and afterwards shows that no subtest has been completed

### Requirement: Accessible, colour-independent figures
The matrix and each option SHALL be images with an accessible name in the current language (for example "Option 3" / "Antwort 3"), and SHALL use a single colour so that fill is shown by texture, never by colour alone.

#### Scenario: Localized option names
- **WHEN** an item is shown in German
- **THEN** the option buttons are named "Antwort 1" to "Antwort n" and the matrix image names its size and the missing cell
