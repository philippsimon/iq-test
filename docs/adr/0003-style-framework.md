# 0003. Style framework

- Status: Proposed (awaiting owner decision; implementation proceeds on the recommendation)
- Date: 2026-12-15
- Deciders: Philipp (owner)

## Context

The owner asked for an existing style framework. Test screens need clean,
distraction-free, accessible layouts that work on desktop and tablets.

## Options

### Option A: Tailwind CSS v4 (recommended)
- Utility-first; works with Vue and React alike, so it does not depend on ADR-0002.
- Only used classes ship; small CSS.
- Agents edit utility classes reliably and locally (no global stylesheet drift).
- No ready-made components; we build a few small ones (button, card).

### Option B: Component library (Vuetify for Vue, MUI for React)
- Ready-made accessible Material components.
- Tied to the UI framework; heavier bundle; Material look.

### Option C: Bootstrap 5
- Framework-agnostic CSS + components; well known.
- Generic look; JS components are not reactive-framework native.

## Decision

Pending. Work proceeds on **Option A**.

## Consequences

Styling lives in component templates as utility classes plus a small
`src/style.css` with theme tokens.
