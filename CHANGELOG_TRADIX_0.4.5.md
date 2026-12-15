# TRADIX 0.4.5 — Observer Widgets in Workspace

- Added four Workspace widgets backed by the passive Analysis observer: monitoring status, observation notebook, detected instruments, and visible table rows.
- Widgets read only persisted observations collected while a website is open in the Analysis tab. They do not initiate browsing, clicks, or site interactions.
- Empty and unavailable observer data is shown as empty state; no market values or trade outcomes are fabricated.
- Existing journal, Dashboard, and calculations remain the source of truth and are not modified by observer candidates.
- Regression suite: 28 checks passed. Electron/Windows runtime remains unverified in this environment.
