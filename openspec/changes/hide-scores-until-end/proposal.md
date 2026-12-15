# Proposal

## Why

The owner reports that seeing right/wrong and a score straight away
discourages children. Scored items already give no feedback, but every
subtest ends with "Your score: X of Y", the battery overview lists the score
of each finished subtest, practice mistakes are shown in red with "Not
quite", and the results page shows scores after the first subtest.

## What Changes

- The finished screen of a subtest shows only an encouraging message, no score.
- The battery overview marks a finished subtest as "Completed" without score.
- The results page hides all scores until every subtest of the battery is
  finished. Until then it shows the progress ("2 of 4 subtests finished") and
  a button "Show results now (for adults)".
- Practice feedback stays (it teaches the task) but is gentler: a wrong
  practice answer is shown in neutral amber, not red, with "Good try! The
  right answer is highlighted."

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `test-engine`: battery overview without scores, practice feedback wording,
  results revealed only when the battery is complete.

## Impact

- `SubtestFrame.vue`, `BatteryView.vue`, `ResultsView.vue`, the practice
  feedback colours of the item runners, EN/DE texts.
- e2e tests check the stored result instead of the on-screen score.
- No change to scoring or stored data.
