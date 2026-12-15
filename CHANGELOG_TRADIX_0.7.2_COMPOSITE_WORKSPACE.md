# TRADIX 0.7.2 — Composite Workspace Cards

- Added a free-form composite card to the Workspace widget library.
- Composite cards can contain multiple nested elements, including existing analytics, journal, market-observation, chart, risk and text widgets.
- Each nested element has an independently configurable grid width.
- Added editable text blocks with titles and content.
- Nested blocks can be removed individually without removing the parent card or shared application data.
- Composite card structure is stored in the existing Workspace layout state and therefore follows existing layout persistence/template behavior.
- Added regression checks for composite card rendering, content insertion/removal, per-block width and text blocks.

## Verification

- `node --check app.js`
- `npm test`
- ZIP integrity checked after packaging.

Windows installer/runtime was not built or tested in this environment.
