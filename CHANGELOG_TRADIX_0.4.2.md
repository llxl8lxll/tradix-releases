# TRADIX 0.4.2 — Unified market engine groundwork

- Added persistent chart timeframe selector: 1m, 3m, 5m, 15m, 30m, 1h, 4h, 1d.
- Crypto Spot chart loads up to 120 historical candles from Binance REST and continues from the selected kline stream.
- Added Binance USD-M Futures market stream routing for ticker/trades/candles and a separate public depth stream. Futures data is not silently represented by Spot data.
- Twelve Data historical chart interval follows the selected timeframe; Forex, Metals and Stocks still require a user API key and depend on provider entitlements.
- Added Pocket Option to the embedded Analysis browser tabs. It opens the official website; TRADIX does not inspect private quote/trade traffic or automate trading.
- Pocket Option's public offer describes its own quote sources and trading terminal; external market prices must not be treated as identical to Pocket Option execution quotes.

## Known limitations
- Order book widget displays Binance partial top-20 depth (top 10 rendered), not a snapshot-synchronized full local order book.
- USD-M Futures stream availability/routing must be verified in a running Electron build; no live exchange session test was performed in this source-only update.
- Twelve Data quote refresh is periodic; live WebSocket candles for Forex/Stocks and broker-specific OTC prices are not implemented.
- Pocket Option may restrict embedding/login in Electron webview. If blocked, use its official site in the system browser; no unofficial API or page scraping is used.
- No broker order placement, account balance sync, or real-money execution is included.
