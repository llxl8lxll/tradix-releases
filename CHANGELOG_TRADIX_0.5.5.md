# TRADIX v0.5.5 — instrument-safe observer

## Fixed
- Added canonical symbol normalization so slash/dash/underscore formatting variants (BTC/USDT, BTC-USDT, BTCUSDT) resolve to the same instrument.
- Removed substring-based symbol matching. This prevents unrelated instruments that share a ticker fragment (for example BTC/USD and USD/JPY) from contaminating each other's Workspace charts and metrics.
- Added a latest-observation selector scoped to the active Analysis website and selected instrument. Workspace market widgets now use that same selector rather than taking the newest observation for any asset.
- Preserved passive visible-page observation; no private APIs, hidden page state, broker actions, or invented prices are used.

## Verification
- JavaScript syntax checks passed for app.js, main.js, and preload.js.
- Regression suite passed: 44 core checks, 6 passive-observer checks, 7 packaging/performance checks, plus instrument normalization and cross-symbol/site isolation assertions.
- Electron/Windows runtime profiling and live-site compatibility were not performed in this environment.
