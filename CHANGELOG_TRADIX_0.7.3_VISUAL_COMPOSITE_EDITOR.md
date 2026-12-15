# TRADIX 0.7.3 — Visual Composite Workspace Editor

## Workspace composite cards
- Added drag-and-drop reordering for elements inside a free-form composite card.
- Added accessible up/down controls as an alternative to drag-and-drop.
- Added per-element title editing for every nested widget, not only text blocks.
- Expanded nested element width controls to 1–12 columns.
- Added visible drag grip, drag state, and drop-target feedback.
- Preserved each block's independent configuration and the existing Workspace persistence model.
- Removing a nested element continues to affect only that element, not the underlying app module or journal data.

## Verification
- `node --check app.js`
- `npm test`
- Windows installer was not built or tested in this environment.
