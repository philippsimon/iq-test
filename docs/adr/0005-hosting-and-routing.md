# 0005. Hosting on GitHub Pages with hash routing

- Status: Accepted
- Date: 2026-12-15
- Deciders: Philipp (owner, requested GitHub Pages), Claude

## Context

The owner requested a static site deployed through GitHub Pages. Pages serves
the repository at `https://<user>.github.io/iq-test/` and has no server-side
rewrites for SPA deep links.

## Decision

- Build with Vite using `base: './'` relative asset paths and deploy the
  `dist/` folder with the official `actions/deploy-pages` GitHub Action on
  every push to `main`.
- Use hash-based routing (`/#/tests/wisc-v`) so deep links and reloads work
  without a `404.html` redirect hack.

## Consequences

URLs contain `#`. No backend: all scoring runs in the browser and results stay
in `localStorage` on the user's device (privacy by design).
