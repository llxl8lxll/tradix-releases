# TRADIX 0.3.9 — Workspace market feed foundation

- Added a per-workspace crypto symbol selector (BTCUSDT, ETHUSDT, BNBUSDT, SOLUSDT, XRPUSDT, DOGEUSDT).
- Added a live market ticker widget using Binance's public WebSocket 24-hour ticker stream; no API key is required.
- The market widget displays live last price, 24-hour percentage change, quote volume, and 24-hour high/low.
- Added a volume widget using the same real public ticker stream.
- The selected symbol is stored in the individual workspace layout.
- The existing Dashboard, journal, calculations, and Analysis section were not intentionally modified.

## Limitations

- This first feed supports Binance spot-listed crypto symbols only. It does not provide Forex, gold, equities, order-book depth, or chart candles yet.
- Order-book and chart widgets remain explicitly disconnected until their own correct data adapters are implemented.
- TradingView remains a separate embedded visual source; no page scraping or automated extraction from TradingView is performed.
