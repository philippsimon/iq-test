## MODIFIED Requirements

### Requirement: Gated deployment
Every push to `main` SHALL run type check, unit tests, build and UI tests, and SHALL deploy to GitHub Pages only if all pass. Deployment SHALL happen only from `main`; pull requests and other branches SHALL run the checks but SHALL never start a deployment.

#### Scenario: Failing test blocks deploy
- **WHEN** a UI test fails on `main`
- **THEN** the previous deployment stays live

#### Scenario: Pull request does not deploy
- **WHEN** CI runs for a pull request
- **THEN** no deployment workflow runs and the live site is unchanged
