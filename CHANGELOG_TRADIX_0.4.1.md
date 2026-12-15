# TRADIX 0.4.1 — Multi-market instruments

- Workspace instrument selector now changes available instruments by market context.
- Forex: EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD, EUR/GBP, EUR/JPY.
- Metals/commodities: XAU/USD, XAG/USD, WTI, BRENT, NATGAS.
- Equities/ETFs: AAPL, MSFT, NVDA, TSLA, AMZN, GOOGL, SPY, QQQ.
- Crypto remains on Binance public market streams (no API key).
- Added a local Twelve Data API-key setting for quote polling and 1-minute historical candles on supported non-crypto symbols. Provider limits, entitlements and real-time availability depend on the user's plan.
- OTC Forex/metals/equity feeds do not expose a consolidated exchange order book or consolidated time-and-sales in this implementation; those widgets show that limitation rather than fabricated data.
- Futures context is explicitly marked unavailable; it does not silently display spot prices as futures.
- Dashboard, journal, and core calculations unchanged.

Validation: `node --check app.js`; `node tests/regression.test.js` (9 checks).
