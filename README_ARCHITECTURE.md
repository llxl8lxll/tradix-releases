# TRADIX — architecture baseline (v0.3 preparation)

## Current application shape

The current source is a single-page Electron application. Most application behavior lives in `app.js` (about 3,900 lines), with the HTML shell in `index.html`, presentation in `styles.css`, and desktop integration split between `main.js` and `preload.js`.

### Runtime layers observed

1. **UI shell** — `index.html`: 13 tab containers (`dashboard`, `journal`, `plan`, `liveplan`, `tracker`, `calc`, `stats`, `charts`, `analysis`, `ai`, `diary`, `settings`, `dev`) plus modals and toast host.
2. **Application state** — `createDefaultState`, `loadState`, `saveState`; one global `state` object. Browser persistence uses LocalStorage; Electron persistence is additionally delegated through `tmBridge`.
3. **Domain calculations** — `computeModel` calculates balances, PnL, win/loss streaks, drawdown, plan progress, and related derived values.
4. **Feature rendering and interaction** — dashboard, journal, plan, live plan, tracker, calculator, stats, charts, analysis, AI analyst, diary, settings, developer panel.
5. **Import/export and portability** — sync payload encoding/decoding, Excel import/export, JSON state backup, profile and support flows.
6. **Desktop boundary** — `main.js` owns Electron window/server/database behavior; `preload.js` exposes the limited `tmBridge` API to the renderer.

## Important functions / ownership

| Area | Main functions |
|---|---|
| State lifecycle | `createDefaultState`, `loadState`, `saveState` |
| Share/import | `encodeSyncPayload`, `decodeSyncPayload`, `buildCleanShareText`, `populateReadySyncLink` |
| Calculation engine | `computeModel`, `calcMarketPnl`, `getSessionFromTime` |
| Journal | `renderJournal`, `addEntryToDay`, `openDealModal` |
| Planning | `renderPlan`, `renderLivePlan`, `applyPlan` |
| Reporting | `computeStatsBreakdowns`, `renderStats`, `renderCharts`, `renderAnalysis` |
| AI | `buildJournalAiSummary`, `renderAiAnalyst`, `askAi`, `callModel` |
| Data exchange | `importFromXlsx`, `exportToXlsx`, `buildZip` |
| Startup | `bootstrap`, `renderAll`, `renderNav` |

## State model (top-level)

`params`, `ui`, `modeParams`, `profile`, `levels`, `rules`, `lists`, `days`, `calcInputs`, `ai`, `statsFilter`, `modules`, and `activeTab` are initialized by `createDefaultState()`.

The journal's primary records are `days[]`, each with `id`, `date`, `targetSlots`, session notes/rating, and `entries[]`. `computeModel()` derives normalized rows and aggregates; it should remain the single source of truth for derived journal figures.

## Known architectural constraints

- `app.js` is a large global-scope IIFE. UI, state, calculation, integration, and import/export concerns are tightly coupled.
- `state` is globally mutable inside that IIFE; changes can be made from many feature handlers.
- `computeModel()` reads global `state`, so extracting it requires a deliberate dependency boundary.
- Electron DB loading merges defaults at startup, while browser LocalStorage has its own load path. Any schema migration must cover both paths and sync imports.
- Existing sync-link payload is a portable snapshot, not a user-account/cloud-sync system.
- Current Electron packaging targets Windows NSIS only; mobile app support is not present in this package.
- TradingView is currently embedded as a chart/widget surface, not a general licensed market-data feed.

## Safe modularization sequence

1. Add regression tests around state loading, sync import, journal calculations, and data export before moving code.
2. Introduce a versioned state schema and a single normalization/migration function used by LocalStorage, Electron DB, and imports.
3. Extract pure calculation helpers first (no DOM, storage, Electron, or network dependencies).
4. Extract journal domain operations while preserving the current journal record shape.
5. Move persistence behind a repository interface; keep LocalStorage/Electron adapters working during transition.
6. Split UI renderers by feature only after their dependencies are explicit.
7. Add account/cloud sync only after identity, ownership, conflict resolution, backups, and privacy boundaries are designed.

## User-impact rule

A change is accepted only when its user benefit is clear, existing data remains readable, failure behavior is understandable, and the affected path has a repeatable test. Visual polish must not obscure figures, status, or user control.


## v0.5.0 — Passive market observation

Workspace market cards consume the persisted `analysisMonitor.observations` stream. The embedded Analysis webview remains the original source page; observer code reads visible body text, visible table rows, and visible accessibility labels/titles only. It does not issue page clicks, broker commands, or market-data API requests. The selected instrument filters observer mini-charts and Workspace market widgets. Values are rendered only when a labeled visible metric was parsed; missing data remains explicitly unavailable.

The application display name is stored in `workspace.appName`; `renderNav()` updates the visible brand and HTML title, and the narrow `tmBridge.setWindowTitle` IPC updates the Electron window title.

## v0.5.2 performance notes
- State persistence coalesces bursts of changes before serializing and writing the full state.
- Passive observer uses an 8-second cadence, an in-flight guard, and bounded DOM snapshots.
- Workspace observer widgets refresh on a 5-second cadence to reduce repeated DOM work and canvas redraws.

## v0.5.4 performance pass
Workspace observer charts cache their render signature in a WeakMap. The latest matching observation is found by reverse iteration without copying the observation array. Observer and Workspace timers skip work while the application is hidden. This is a targeted UI/runtime optimization, not a claim of universal OHLC extraction or full module embedding.

## v0.5.5 observer integrity
- Instrument identifiers are normalized before matching and compared exactly; partial substring matches are not permitted.
- Latest observer records and chart series are scoped to the current Analysis hostname and selected instrument.
- Workspace market widgets share the same selected-instrument observation lookup.

## TRADIX 0.5.6 — observed chart and workspace recovery
- Observer mini charts now use the common exact-symbol/active-site observation series selector. Price charts can display the observed high/low range as provisional local resistance/support references after five or more samples; they are not predictive or guaranteed levels.
- Volume charts are available through the observer widget metric selector only when the open page visibly exposes labeled volume values.
- Clearing a workspace canvas snapshots its widget cards into that layout and exposes restore actions. Empty canvases can reopen the widget library; journal data and other layouts remain separate.

## v0.5.8 — Instrument-scoped visible observations

Visible table rows are parsed independently. Metrics found in a row are attached to the instrument named in that same row and stored under `parsed.bySymbol`. Workspace and Analysis time series prefer those symbol-scoped metrics. For backward compatibility, page-wide metrics are used only when exactly one instrument was detected; ambiguous values on multi-instrument pages are omitted rather than assigned to the wrong asset. The observer remains limited to visible DOM text, visible rows, and visible accessibility labels.

## v0.7.0 — Analysis terminal presentation
The Analysis renderer retains its embedded Electron webview and passive visible-page observer, but presents them in a terminal shell. Desktop layout places the webview in the primary column and the observer controls, selected-sample quote summary, sampled-price chart, statistics, and log in a secondary column. Narrow layouts stack the same elements. The summary is calculated from `getObservedWindowSeries()` and `calculateObservedAnalytics()`; it is explicitly a summary of captured visible-page samples, not an independent quote feed.
