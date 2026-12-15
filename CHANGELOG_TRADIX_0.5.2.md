# TRADIX v0.5.2 — Performance optimization

- Debounced full-state serialization and persistence to avoid repeated synchronous LocalStorage writes during bursts of UI changes.
- Workspace observation widgets refresh every 5 seconds instead of every 2 seconds.
- Passive Analysis observer samples every 8 seconds, prevents overlapping page scans, and avoids duplicate timers from `dom-ready` / `did-finish-load`.
- Reduced observer workload: fewer visible table rows, capped accessibility-label scan, shorter text snapshots, and no repeated `innerText` reads from every labeled element.
- Kept passive-only behavior: no clicks, trading actions, private APIs, or session extraction.

Validation: Node syntax checks and regression tests. Electron/Windows runtime performance still requires testing on the user's machine.
