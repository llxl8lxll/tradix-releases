# TRADIX 0.7.1 — Workspace module library expansion

- Expanded the Workspace application-module library with Tracker, Live Plan, AI Analyst, and Settings.
- Added routes from each new Workspace module card to the existing application section.
- Module cards remain removable from an individual workspace without deleting journal records, tracker data, settings, or other application state.
- Updated module-card copy to clarify that these are linked entry points into the existing TRADIX modules and shared application data.
- Existing Workspace layouts, saved templates, widget customization, and observer features remain in place.

Validation performed in the source environment:
- `node --check app.js`
- `node --check main.js`
- `npm test`

Windows installer/runtime validation was not performed.
