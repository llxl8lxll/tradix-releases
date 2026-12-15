# TRADIX 0.4.4 — Passive Observer: Structured Visible Data

- Expanded the Analysis observer from plain text snapshots to structured extraction of visible table rows (`tr`, `[role=row]`).
- Added conservative visible-text candidates for symbols, numeric values, volume labels, direction words, and outcome words. Candidates are explicitly not treated as confirmed trades.
- Captures visible chart-canvas counts and table/grid counts as page diagnostics; does not inspect canvas pixels or private site internals.
- Increased observation cadence to 2 seconds and retained up to 250 changed snapshots.
- Added compact live diagnostics for snapshot count, detected symbols, visible rows, last update, and latest parsing hints.
- Monitoring still runs only while the Analysis tab and embedded page are active. No clicks, form input, order actions, cookies, session extraction, or private network traffic inspection.
- No automatic journal entries are created from unverified observations.
- Regression suite: 24 checks passed. Electron/Windows runtime was not exercised in this environment.
