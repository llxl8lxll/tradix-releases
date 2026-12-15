# TRADIX 0.5.8 — Symbol-scoped observations

- Visible table rows are parsed independently and metric values are associated with the instrument named in that row.
- Workspace and Analysis history prefer instrument-attributed metrics, preventing a BTC chart from accidentally plotting ETH values on multi-symbol pages.
- Legacy page-wide metrics remain usable only when the page contains a single detected instrument; ambiguous multi-instrument values are not assigned to every symbol.
- Observation remains passive and limited to visible page text, rows, and accessibility labels. No private APIs, hidden page state, or broker actions are used.
