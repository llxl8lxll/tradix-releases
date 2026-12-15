# TRADIX 0.3 — visible identity update

## What changed in the application window
- Replaced the TradeModel Pro v9 header identity with TRADIX.
- Added a custom orbital/atom emblem; the emblem remains consistent when switching journal modes.
- Removed the old v9 badge and added the product descriptor “PERSONAL TRADING INTELLIGENCE”.
- Applied a restrained graphite/platinum/gold visual identity to the default Dark Pro theme.
- Updated the application title and Windows installer product/shortcut name to TRADIX.

## Data preservation
- Kept the legacy Electron application identity and legacy database filename.
- Explicitly retained the old userData folder name via app.setName('TradeModel Pro v9') so the existing local database remains discoverable after the rebrand.
- Existing LocalStorage key and journal state structure were not renamed.

## Validation
- `node --check app.js` — passed
- `node --check main.js` — passed
- `node --check preload.js` — passed
- `npm test` — 3 regression tests passed

This is a visible brand/theme update, not yet a complete redesigned dashboard or full Electron runtime certification.
