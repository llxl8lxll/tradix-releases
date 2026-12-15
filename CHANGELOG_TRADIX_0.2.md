# TRADIX v0.2 — initial safe fixes

Base: TradeModel Pro v9 Electron source archive supplied by the user.

## Changes

1. Fixed sync-link import merge: the AI settings merge now reads `imported.ai` instead of an undefined `parsed.ai` variable. This removes a ReferenceError that caused the import handler to silently abandon the imported state.
2. Fixed LocalStorage load merge: AI settings now merge saved values with defaults instead of being unconditionally reset to blank/default values. This preserves saved Gemini key, model, web-search setting and history in the browser/localStorage loading path.

## Deliberately unchanged

- Original archive and original source files remain untouched.
- No calculation formulas, journal entry schema, UI styling, Electron IPC, or database format changed.
- This is a separate working copy, not a release build.

## Validation

- JavaScript syntax checked with Node.js for `app.js`, `main.js`, and `preload.js`.
- Runtime regression tests for sync-link import and LocalStorage persistence are still required in Electron/browser before treating these fixes as fully verified.

## Engineering baseline added

3. Added `README_ARCHITECTURE.md` documenting the current application layers, state model, function ownership, constraints, and a staged modularization sequence.
4. Added `tests/regression.test.js` with repeatable checks for LocalStorage AI-settings persistence, sync-link import AI-settings merge, and a basic journal win/loss balance calculation.
5. Added `npm test` script.

Validation: `npm test` passes all 3 regression checks. This is a Node-based logic test harness, not a full Electron UI/runtime test.
