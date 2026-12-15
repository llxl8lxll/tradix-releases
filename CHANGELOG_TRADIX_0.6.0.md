# TRADIX 0.6.0 — Market Intelligence Update

## Passive observation history
- Observation retention increased from 250 to 1,200 changed-page snapshots, with shorter stored text per snapshot to limit local storage growth.
- Added selectable analysis windows: 1 hour, 24 hours, 7 days, 30 days, and all recorded history.
- The history remains sourced only from visible content on the active Analysis page. No private APIs, session data, page actions, or trading actions are used.

## Instrument analytics
- Added observed-price statistics: first/last value, absolute and percentage change, observed min/max, average, range percentage, RMS percentage movement, and repeated touches of observed extrema.
- Added a dedicated Workspace widget for market statistics and a matching summary in Analysis.
- Statistics explicitly describe the observed sample; they are not exchange-confirmed levels, OHLC candles, or forecasts.
- Existing exact instrument matching and active-site scoping are retained.

## Compatibility and integrity
- Existing Dashboard, journal, calculations, history, Analysis and Workspace layouts remain in place.
- No new external market data feed was introduced into Workspace.
- Unavailable fields remain unavailable rather than being fabricated.
