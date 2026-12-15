# TRADIX v0.4.7 — Observer Mini Charts

- Added a Workspace monitoring widget that plots a compact SVG sparkline from successive numeric candidates observed on the currently selected site URL.
- The chart uses only captured observation snapshots and does not generate synthetic market values.
- The widget explicitly labels its series as an unverified numeric candidate, not a confirmed quote or broker execution price.
- The chart retains historical observations while monitoring itself remains active only while the Analysis tab and site webview are active.
- Dashboard, journal calculations, and trade records were not modified.
