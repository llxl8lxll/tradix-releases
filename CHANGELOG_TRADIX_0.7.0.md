# TRADIX 0.7.0 — Analysis Market Intelligence Terminal

## Analysis terminal layout
- Reworked Analysis into a dedicated market-intelligence terminal layout.
- Added a terminal header and clear passive-observer status presentation.
- Added a compact observed-market summary: latest sampled price, change across the selected sample, observed min/max, sample count, and sample update time.
- Reorganized the embedded browser and observation workspace into a desktop two-column layout: live site viewport on the left, observation/chart/statistics/log panel on the right.
- Added responsive stacking for narrower windows and retained the fullscreen browser control.
- Preserved the existing site navigation, URL controls, visible-page observer, symbol selection, period filters, observed-price chart, analytics, and observation log.

## Data integrity and safety
- All displayed market values continue to come only from visible content on the active Analysis page and stored observations.
- No new market-data API, private site endpoint, session extraction, page clicking, or trade execution was added.
- Missing or inaccessible page data remains unavailable rather than fabricated.

## Compatibility
- Existing Dashboard, journal, calculations, history, Workspace data, and prior observation records are retained.
- Version bumped to 0.7.0.

## Verification
- JavaScript syntax checks: passed.
- Regression suite: see release verification results.
- Windows installer/runtime verification is not claimed by this source-only release build.


## Follow-up hardening and Analysis watchlist work
- Added a selectable discovered-instrument watchlist to Analysis, with latest observed price, sample count, and last-sample percentage change when enough observations exist.
- Watchlist and observer log are scoped to the currently active site host so symbols from a previously opened site do not appear as current-page instruments. Stale symbol selections are cleared or replaced when switching sites.
- Fixed fullscreen control icon rendering when toggling the Analysis terminal.
- Added a live terminal status indicator that distinguishes active observation, page loading, missing visible data, blocked reading, and browser-unavailable mode.
- Hardened embedded webviews: removed page preload access, disabled Node integration, enabled context isolation and sandboxing, enforced web security, and rejected non-HTTP(S) embedded targets.
- Scoped Workspace observer status, log, rows, symbols, and metrics to the active Analysis site and selected instrument context.
- Added regression assertions for watchlist wiring, site scoping, and webview hardening.

## Workspace visualization completion
- Replaced placeholder pie/donut diagram states with real journal-derived win/loss distribution charts.
- Donut center shows journal Win Rate; legend displays confirmed journal outcomes and percentages.
- Empty journals show an honest empty state instead of a fabricated chart.

## All-site observation and visual refinement
- Generalized the observer workflow around any user-entered HTTP/HTTPS URL, not a fixed list of two providers. The preset tabs remain shortcuts; the address bar can open other websites.
- Added a source scope selector with **All sites** as the default. The observation notebook, instrument watchlist, analytics series, and Workspace observer widgets can aggregate samples gathered across different websites the user has visited in Analysis.
- Retained an optional **Current site** scope for isolating one provider when cross-site values should not be combined.
- Cross-site series still require exact normalized instrument matching. The observer never assumes two differently named instruments are equivalent.
- Added responsive visual refinements for browser tabs, navigation controls, the observer sidebar, watchlist scrolling, focus states, quote tiles, and narrow/mobile-width layouts.
- Monitoring remains passive and only samples the currently open Analysis page while Analysis is active. It does not monitor closed tabs or collect private page state, hidden APIs, credentials, or execute site actions.

## Persistent comparison memory
- Added a persistent Analysis comparison workspace for up to six simultaneously tracked instruments.
- Each instrument has its own observed-history mini chart, latest observed value, sample count, and period change.
- Added named comparison sets (up to 30), save/load, remove-item, and clear-current-comparison actions.
- Comparison symbols and named sets are stored inside `analysisMonitor` and survive app restarts through the existing state persistence layer.
- Existing state migration now merges new Analysis memory defaults with older saved monitor state.
- All values remain sourced exclusively from passive observations collected on open Analysis pages; no synthetic prices or external Workspace feeds are introduced.

### Persistent exact-price snapshots
- Added a dedicated Analysis price-memory list with an explicit "Зафиксировать текущую цену" action.
- Each saved record stores the exact last observed value and its observation timestamp, instrument, source URL, host, and site label.
- Snapshots are retained independently from the rolling observation series and comparison-set membership; deleting a snapshot does not delete observation history.
- Snapshot memory is bounded to the latest 500 records and supports individual deletion.
- Empty or unavailable prices are never converted into synthetic snapshots.

## Multi-source monitoring architecture revision
- Replaced the single embedded Analysis webview with independent persistent webviews for each configured source tab. A visited source remains mounted when the user switches to another source.
- Each source has its own observer lock, URL tracking, and freshness state; observations retain the source ID, URL, title, timestamp, parsed visible data, and per-source fingerprint.
- The observer samples every loaded source on a five-second cycle, including while another TRADIX section is selected. Unvisited source tabs are lazy-loaded to avoid loading every website at startup.
- Added per-source health indicators. A source is marked stale when no successful visible-page sample has arrived for more than 15 seconds, or when page reading is blocked.
- Disabled Chromium background throttling for the main renderer and attached market webviews where Electron permits it. Websites may still throttle their own background activity; stale status remains authoritative.
- Increased the observation notebook cap to 2,400 snapshots for the multi-source workflow.
- No private APIs, hidden page state, authentication data, or trading actions are accessed. Only rendered page text, visible table rows, and visible accessibility labels are sampled.
