# TRADIX 0.3.5 — Workspace foundation

- Workspace moved out of the regular page navigation into a dedicated desktop launcher with a custom vector icon.
- Removed duplicate Workspace navigation entry and duplicate `tab-workspace` section.
- Added the first functional desktop Workspace builder: widget library, canvas, inspector, multiple layouts, widget add/remove, size controls, drag-and-drop ordering, quick navigation and notes.
- Workspace data is retained when Electron loads the local database.
- Applied a first visual pass toward the dark graphite / orange reference.

This is an in-progress development build. Full application-wide audit and Windows visual testing remain outstanding.

### Brand icon refresh
- Replaced the in-app TRADIX brand artwork with the new user-provided silver-and-gold orbital logo.
- Rebuilt `assets/tradix.ico` with multiple Windows icon sizes (16–256 px), used by the Electron window and Windows installer/shortcuts.
