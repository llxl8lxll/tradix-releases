# TRADIX 0.4.0 — Workspace live market widgets

## Added
- Binance combined public WebSocket streams in Workspace, with shared selected-symbol context.
- Live top-of-book widget using Binance `depth20@100ms` partial depth stream (top 10 displayed bid/ask levels).
- Live aggregate trade tape (`aggTrade`), capped to the latest 18 prints.
- Live 1-minute candlestick canvas fed by Binance kline stream.
- Market ticker, volume, order book, tape and chart widgets share one socket per active Workspace render.
- Market socket closes when navigating away from Workspace.

## Important limitations
- Live feed currently supports Binance spot symbols from the Workspace selector only; it does not provide Forex, gold, equities or other venues.
- The order book is the exchange's partial depth20 stream, not a locally synchronized full depth book.
- The chart starts building from live kline updates after connection; historical candle backfill and selectable intervals are not included yet.
- The canvas renderer is intentionally lightweight; no technical indicators or drawing tools yet.
- No TradingView page scraping is performed.

## Validation
- `node --check app.js`
- `node tests/regression.test.js`
- Electron runtime / live network feed not end-to-end tested in this environment.
