# TRADIX 0.3.8 — Workspace Sandbox expansion

- Kept the existing Dashboard implementation and default dashboard data untouched.
- Expanded the Workspace widget library into market, finance, analytics, risk, charts, diagrams, time, journal, organization, AI and sandbox categories.
- Added per-interface market context and Live / Demo / Custom / Backtest mode selectors.
- Added independent virtual Demo balance stored inside its interface; it does not modify the real journal balance.
- Added working journal-derived Profit Factor and drawdown summary widgets, position-risk and Risk/Reward calculators.
- Added market-data, order-book, volume, chart, diagram and calendar widget placeholders with explicit disconnected-source states rather than fabricated values.
- Added binary-options, futures and crypto context widgets with clear provider/configuration limitations.
- Added duplication of a complete interface, including its widget layout and settings.
