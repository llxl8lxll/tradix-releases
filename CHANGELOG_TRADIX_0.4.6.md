# TRADIX v0.4.6 — Workspace Sandbox Builder

## Workspace editor
- Added per-widget description and independent presentation controls: column span, height, opacity, font size, corner radius, shadow, background/accent/text colors.
- Added pointer-based corner resizing with persisted dimensions.
- Kept drag-and-drop ordering and added a dedicated drag handle.
- Added local workspace template save/load. Templates are snapshots and load as a new independent workspace.
- Preserved existing workspace layouts and defaults; old cards continue to use their previous S/M/L sizing.

## Validation
- JavaScript syntax check passed.
- 28 regression checks passed.
- Electron Windows runtime/build not executed in this environment.
