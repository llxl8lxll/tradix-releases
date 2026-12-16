# TRADIX Alpha 5.1 · Доступность данных в приложении

Указаны возможности текущих адаптеров. Пустая ячейка означает отсутствие подтверждённой интеграции. Право коммерческого распространения данных и тарифы не проверены. Статус каталога означает разбор сохранённого ответа API. Число инструментов меняется.

|Источник и запрос|Рынок|Свечи и объём|Сделки и стакан|Дополнительно|Ключ|
|---|---|---|---|---|---|
|[Binance](https://api.binance.com/api/v3/exchangeInfo)|Спот|WS + REST|Да||Нет|
|[BinanceF](https://fapi.binance.com/fapi/v1/exchangeInfo)|USDT perpetual|WS + REST|Да|OI, Funding, Long/Short|Нет|
|[Bybit](https://api.bybit.com/v5/market/instruments-info?category=spot)|Спот|WS + REST|Да|Ликвидации отдельно|Нет|
|[OKX](https://www.okx.com/api/v5/public/instruments?instType=SPOT)|Спот|WS + REST|Да||Нет|
|[Kraken](https://api.kraken.com/0/public/AssetPairs)|Спот|WS + REST|Да||Нет|
|[Coinbase](https://api.exchange.coinbase.com/products)|Спот|REST + сделки|Да||Нет|
|[Bitget](https://api.bitget.com/api/v2/spot/public/symbols)|Спот|WS + REST|Да||Нет|
|[Bitstamp](https://www.bitstamp.net/api/v2/markets/)|Спот|REST + сделки|Да||Нет|
|[Frankfurter](https://api.frankfurter.dev/v2/rates?base=EUR)|Справочные курсы|||Справочные курсы|Нет|
|[Deribit](https://www.deribit.com/api/v2/public/get_book_summary_by_currency?currency=)|Фьючерсы и опционы|||Mark, OI|Нет|
|[TwelveData](https://api.twelvedata.com/quote)|Акции, индексы, Forex|||Запрос по символу|Серверный|
|[Finnhub](https://finnhub.io/api/v1/quote)|Акции|||Запрос по символу|Серверный|
|[Alpaca](https://data.alpaca.markets/v2/stocks/)|Акции · IEX|||Запрос по символу|Серверный|
|[Gate](https://api.gateio.ws/api/v4/spot/currency_pairs)|Спот|REST · 500 свечей|Да · REST|WS сделки, стакан 50|Нет|
|[KuCoin](https://api.kucoin.com/api/v2/symbols)|Спот|REST · до 1500 свечей|Да · REST|Стакан 20|Нет|
|[MEXC](https://api.mexc.com/api/v3/exchangeInfo)|Спот|REST · 500 свечей|Да · REST|Снимок сделок без ID, стакан 50|Нет|
|[HTX](https://api.huobi.pro/v1/common/symbols)|Спот|||Каталог · 2215|Нет|
|[BingX](https://open-api.bingx.com/openApi/spot/v1/common/symbols)|Спот|||Каталог · 2308|Нет|
|[Phemex](https://api.phemex.com/public/products)|Смешанный|||Каталог · 2070|Нет|
|[Bitfinex](https://api-pub.bitfinex.com/v2/conf/pub:list:pair:exchange)|Спот|||Каталог · 196|Нет|
|[CryptoCom](https://api.crypto.com/exchange/v1/public/get-instruments)|Смешанный|||Каталог · 943|Нет|
|[Gemini](https://api.gemini.com/v1/symbols)|Спот|||Каталог · 349|Нет|
|[dYdX](https://indexer.dydx.trade/v4/perpetualMarkets)|Деривативы|||Каталог · 296|Нет|
|[WhiteBIT](https://whitebit.com/api/v4/public/markets)|Спот|||Каталог · 1186|Нет|
|[BybitLinear](https://api.bybit.com/v5/market/instruments-info?category=linear&limit=1000)|Деривативы|||Каталог · 950|Нет|
|[BybitInverse](https://api.bybit.com/v5/market/instruments-info?category=inverse)|Деривативы|||Каталог · 24|Нет|
|[BybitOptions](https://api.bybit.com/v5/market/instruments-info?category=option&limit=1000)|Опционы|||Каталог · 792|Нет|
|[OKXSwap](https://www.okx.com/api/v5/public/instruments?instType=SWAP)|Деривативы|||Каталог · 567|Нет|
|[OKXFutures](https://www.okx.com/api/v5/public/instruments?instType=FUTURES)|Деривативы|||Каталог · 299|Нет|
|[OKXOptions](https://www.okx.com/api/v5/public/instruments?instType=OPTION&instFamily=BTC-USD)|Опционы|||Каталог · 818|Нет|
|[BinanceOptions](https://eapi.binance.com/eapi/v1/exchangeInfo)|Опционы|||Каталог · 1852|Нет|
|[DeribitAll](https://www.deribit.com/api/v2/public/get_instruments?currency=any&expired=false)|Смешанный|||Каталог · 5248|Нет|
|[BitgetFutures](https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES)|Деривативы|||Каталог · 925|Нет|
|[KrakenFutures](https://futures.kraken.com/derivatives/api/v3/instruments)|Деривативы|||Каталог · 213|Нет|

OKXOptions ограничен BTC-USD, BitgetFutures — USDT. Для Bybit пагинация предусмотрена, полный обход на живом сервере не проверен. Доступность зависит от региона и выбранного инструмента.

В этой сборке нет адаптеров CoinEx, Hyperliquid, Massive, OANDA и IBKR. Нет полной матрицы тарифов и лицензий. Универсального каталога акций, ETF, сырья и индексов нет.
