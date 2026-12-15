# TRADIX v0.4.9 — Custom Workspace / Blank Canvas

## Workspace changes
- Added creation of a genuinely empty workspace layout (no preloaded dashboard, journal, calculator, stats or chart cards).
- Added clear-current-canvas action with confirmation; it removes only widgets from the selected layout.
- Deleting the final workspace now creates a new empty workspace instead of blocking deletion.
- Added a clean-interface mode that hides standard navigation while retaining the underlying journal and app data.
- Added customizable application display name and visibility controls for brand, profile, balance and navigation.
- Added workspace cards for opening core app modules, plus trader profile, account balance and application identity widgets.
- Existing workspace drag ordering, resize, theme, and per-widget settings remain in place.

## Data safety
Clearing/deleting a workspace affects only its layout and widgets. It does not erase journal entries, calculations, trader profile, account settings or historical data. Standard modules can be restored by turning off clean-interface mode.

## Validation
JavaScript syntax check and regression suite passed. Electron/Windows runtime build was not launched in this environment.
