TRADIX 0.7.0 — Analysis Market Intelligence Terminal

This release introduces the first major visual and layout step toward the full Analysis terminal: embedded site browser and passive observation tools now share a dedicated two-column workspace. The observer, chart, symbol selector, time-range filters, statistics, and log remain intact.

Important: the terminal does not manufacture market data. It reads visible content from the active page only. Some chart canvases and broker-specific fields may not expose readable values; those fields remain unavailable until a supported visible source is detected.

Additional 0.7.0 work: Analysis now has a site-scoped selectable instrument watchlist, and embedded site contexts use stricter Electron webview security settings.
Workspace observer widgets now follow the active Analysis host and selected symbol instead of mixing observations from previously opened sites.
The Analysis header now reflects the actual observer state instead of displaying a permanent ready label.

### All websites, not just presets
Analysis accepts arbitrary HTTP/HTTPS URLs through its address bar. Observations are stored with their source URL and, by default, can be viewed together across all websites visited in Analysis. A source selector can narrow the view to the currently open website. Samples from different sources are matched by exact normalized instrument symbol; this does not guarantee every site's page layout exposes parseable market fields.

### Visual polish
Refined responsive layout, browser controls, scrollable watchlist, observer panel, quote tiles, keyboard focus states, and narrow-window behavior.

### Analysis comparison memory
TRADIX now remembers comparison groups across restarts. Add multiple observed instruments, view an individual mini-chart and latest value for each, save a named set, and restore it later. Up to six instruments can be shown in one active comparison and up to 30 named sets are retained. The graphs use only the observation history already collected by Analysis.

### Price memory
Analysis now supports explicit price snapshots. A snapshot records the last observed price for the selected instrument together with its original observation time and source. Snapshots persist separately from rolling observations and saved comparison sets, and can be individually deleted. Up to 500 snapshots are retained.

### Multi-source observer architecture
Analysis now keeps a separate persistent browser surface for each configured source. Once a source has been opened, it remains loaded while the user switches to another source or another TRADIX section. Each loaded source is sampled independently every five seconds, with its own source identity, URL, observation history, and freshness status. A source with no successful visible-page sample for over 15 seconds is marked stale rather than presented as current. Background throttling is disabled for the app renderer and attached source webviews where supported by Electron. Individual websites can still limit background updates, so this is near-real-time visible-page monitoring, not a guarantee of uninterrupted exchange-grade feeds.
