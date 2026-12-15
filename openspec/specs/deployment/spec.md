# deployment Specification

## Purpose

Builds the app as static files and publishes them to GitHub Pages after the
quality gate passes.

## Requirements

### Requirement: Static build
The production build SHALL consist of static files that work from any sub-path (e.g. `/iq-test/`) without server configuration.

#### Scenario: Deep link reload
- **WHEN** a visitor reloads a battery page on GitHub Pages
- **THEN** the same page is shown

### Requirement: Gated deployment
Every push to `main` SHALL run type check, unit tests, build and UI tests, and SHALL deploy to GitHub Pages only if all pass. Deployment SHALL happen only from `main`; pull requests and other branches SHALL run the checks but SHALL never start a deployment.

#### Scenario: Failing test blocks deploy
- **WHEN** a UI test fails on `main`
- **THEN** the previous deployment stays live

#### Scenario: Pull request does not deploy
- **WHEN** CI runs for a pull request
- **THEN** no deployment workflow runs and the live site is unchanged
