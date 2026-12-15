# TRADIX 0.3.6 — Workspace Customization

## Workspace
- Added per-workspace theme settings: accent, background, card surface, text, and border colors.
- Added HEX input alongside the native color picker for arbitrary custom colors.
- Added per-card background, accent, and text color overrides.
- Added adjustable card corner radius and spacing.
- Added selected-card inspector, editable card titles, and per-card style reset.
- Workspace theme and card styling are stored in the existing workspace state and follow the active profile/layout.

## Interface
- Replaced native browser title tooltips with dark, glass-style TRADIX tooltips using a MutationObserver for dynamically rendered controls.
- Kept the Workspace desktop-first; no mobile-app work was included.

## Validation
- `node --check app.js` passed.
- `node tests/regression.test.js` passed (4 existing regression checks).
- Windows runtime/build and visual QA still need to be performed on a Windows machine.
