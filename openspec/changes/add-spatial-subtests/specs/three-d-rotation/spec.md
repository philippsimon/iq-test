# three-d-rotation Specification

## Purpose

Three-Dimensional Rotation subtest of the ICAR-style battery: the participant
decides which of six cube views shows the same cube as a target view after a
rotation. Items are original and generated procedurally.

## ADDED Requirements

### Requirement: Cube rotation items
The subtest SHALL present 12 scored items and 1 practice item, untimed and without a discontinue rule, in index area R3D. Each item SHALL show a target cube in isometric view with three visible faces and six option cubes. Every cube face SHALL carry one of six distinct abstract glyphs, none of which looks the same after a quarter or half turn.

#### Scenario: Item layout
- **WHEN** a scored item is shown
- **THEN** one labelled target cube image and six option buttons each showing a labelled cube image are visible

### Requirement: Generated cubes
Items SHALL be generated from a seed by placing six glyphs with random orientations on a modelled cube and rotating it with one of the 24 cube rotations. Every option SHALL show at least two glyphs that are visible in the target.

#### Scenario: Same seed same items
- **WHEN** items are generated twice with the same seed
- **THEN** both runs produce identical items

### Requirement: Exactly one possible option
Exactly one option SHALL be a view of the target cube after a rotation. Every other option SHALL be impossible for that cube, e.g. a glyph turned on its face, glyphs swapped, a wrong neighbouring face, or the mirror-image arrangement. Correctness SHALL be computed by checking all rotations, where faces hidden in the target may show any glyph not visible in the target.

#### Scenario: Exactly one consistent option
- **WHEN** items are generated for any seed
- **THEN** in every item exactly one option is consistent with the target, and it is the keyed answer

### Requirement: Increasing difficulty
Early items SHALL use rotations that keep the same three faces visible; later items SHALL use rotations that reveal a hidden face and more mirror-image distractors.

#### Scenario: Hidden faces later
- **WHEN** the scored items are generated
- **THEN** items 1–4 show all three target glyphs in the correct option and items 5–8 show exactly two

### Requirement: Practice feedback and scoring
The practice item SHALL give feedback and highlight the correct cube. Each scored item SHALL be worth one point; the result SHALL be a raw score out of 12.

#### Scenario: Practice answer
- **WHEN** the participant picks a cube in the practice item
- **THEN** they are told whether it was correct before the scored items start

#### Scenario: Raw score
- **WHEN** the participant answers 11 of 12 items correctly
- **THEN** the subtest reports a score of 11 of 12, in English and German

### Requirement: Accessible, non-colour cues
Cube images SHALL have `role="img"` and an accessible name; faces SHALL be distinguished by glyph shape and shading, not hue.

#### Scenario: Labelled images
- **WHEN** an item is shown
- **THEN** the target and each option cube are exposed as images with names
