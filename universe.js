'use strict';
const Universe=(()=>{
 const pairs=(list,base,quote)=>list.map(v=>({asset:v[base],quote:v[quote]}));
 const bin=d=>pairs(d.symbols.filter(s=>s.status==='TRADING'&&(!s.contractType||s.contractType==='PERPETUAL')),'baseAsset','quoteAsset');
 const sources={
 Binance:['https://api.binance.com/api/v3/exchangeInfo',bin],
 BinanceF:['https://fapi.binance.com/fapi/v1/exchangeInfo',bin],
 Bybit:['https://api.bybit.com/v5/market/instruments-info?category=spot',d=>pairs(d.result.list.filter(x=>x.status==='Trading'),'baseCoin','quoteCoin')],
 OKX:['https://www.okx.com/api/v5/public/instruments?instType=SPOT',d=>pairs(d.data.filter(x=>x.state==='live'),'baseCcy','quoteCcy')],
 Kraken:['https://api.kraken.com/0/public/AssetPairs',d=>Object.values(d.result).filter(x=>x.wsname&&x.status==='online').map(x=>{const [asset,quote]=x.wsname.split('/');return {asset:asset==='XBT'?'BTC':asset,quote}})],
 Coinbase:['https://api.exchange.coinbase.com/products',d=>pairs(d.filter(x=>x.status==='online'&&!x.trading_disabled),'base_currency','quote_currency')],
 Bitget:['https://api.bitget.com/api/v2/spot/public/symbols',d=>pairs(d.data.filter(x=>x.status==='online'),'baseCoin','quoteCoin')],
 Bitstamp:['https://www.bitstamp.net/api/v2/markets/',d=>pairs(d.filter(x=>x.trading==='Enabled'&&(!x.market_type||x.market_type==='SPOT')),'base_currency','counter_currency')],
 Frankfurter:['https://api.frankfurter.dev/v2/rates?base=EUR',d=>d.map(x=>({asset:x.base,quote:x.quote,price:x.rate,date:x.date}))],
 Deribit:['https://www.deribit.com/api/v2/public/get_book_summary_by_currency?currency=',d=>d.result.filter(x=>/^(BTC|ETH)-(PERPETUAL|\d+[A-Z]{3}\d{2}(-[\d.]+-[CP])?)$/.test(x.instrument_name)).map(x=>({asset:x.instrument_name,quote:/-[CP]$/.test(x.instrument_name)?x.base_currency||x.instrument_name.split('-')[0]:'USD',price:x.mark_price,date:new Date(x.creation_timestamp).toISOString(),oi:x.open_interest}))],
 TwelveData:['https://api.twelvedata.com/quote'],
 Finnhub:['https://finnhub.io/api/v1/quote'],
 Alpaca:['https://data.alpaca.markets/v2/stocks/']
 };
 const contracts=(rows,key,quote)=>rows.map(r=>({asset:r[key],quote:r[quote]||''}));
 const listings={
 Gate:d=>pairs(d,'base','quote'),
 KuCoin:d=>pairs(d.data,'baseCurrency','quoteCurrency'),
 MEXC:d=>pairs(d.symbols,'baseAsset','quoteAsset'),
 HTX:d=>pairs(d.data,'base-currency','quote-currency'),
 BingX:d=>contracts(d.data.symbols,'symbol'),
 Phemex:d=>contracts([...d.data.products,...(d.data.perpProductsV2||[])],'symbol'),
 Bitfinex:d=>d[0].map(asset=>({asset,quote:''})),
 CryptoCom:d=>contracts(d.result.data,'symbol','quote_ccy'),
 Gemini:d=>d.map(asset=>({asset,quote:''})),
 dYdX:d=>Object.values(d.markets).map(x=>({asset:x.ticker,quote:'USD',price:+x.oraclePrice,date:'Oracle'})),
 WhiteBIT:d=>pairs(d,'stock','money'),
 BybitLinear:d=>contracts(d.result.list,'symbol','quoteCoin'),
 BybitInverse:d=>contracts(d.result.list,'symbol','quoteCoin'),
 BybitOptions:d=>contracts(d.result.list,'symbol','quoteCoin'),
 OKXSwap:d=>contracts(d.data,'instId','settleCcy'),
 OKXFutures:d=>contracts(d.data,'instId','settleCcy'),
 OKXOptions:d=>contracts(d.data,'instId','settleCcy'),
 BinanceOptions:d=>contracts(d.optionSymbols,'symbol','quoteAsset'),
 DeribitAll:d=>contracts(d.result,'instrument_name','quote_currency'),
 BitgetFutures:d=>contracts(d.data,'symbol','quoteCoin'),
 KrakenFutures:d=>contracts(d.instruments,'symbol','quote')
 };
 const urls={
  "Gate": "https://api.gateio.ws/api/v4/spot/currency_pairs",
  "KuCoin": "https://api.kucoin.com/api/v2/symbols",
  "MEXC": "https://api.mexc.com/api/v3/exchangeInfo",
  "HTX": "https://api.huobi.pro/v1/common/symbols",
  "BingX": "https://open-api.bingx.com/openApi/spot/v1/common/symbols",
  "Phemex": "https://api.phemex.com/public/products",
  "Bitfinex": "https://api-pub.bitfinex.com/v2/conf/pub:list:pair:exchange",
  "CryptoCom": "https://api.crypto.com/exchange/v1/public/get-instruments",
  "Gemini": "https://api.gemini.com/v1/symbols",
  "dYdX": "https://indexer.dydx.trade/v4/perpetualMarkets",
  "WhiteBIT": "https://whitebit.com/api/v4/public/markets",
  "BybitLinear": "https://api.bybit.com/v5/market/instruments-info?category=linear&limit=1000",
  "BybitInverse": "https://api.bybit.com/v5/market/instruments-info?category=inverse",
  "BybitOptions": "https://api.bybit.com/v5/market/instruments-info?category=option&limit=1000",
  "OKXSwap": "https://www.okx.com/api/v5/public/instruments?instType=SWAP",
  "OKXFutures": "https://www.okx.com/api/v5/public/instruments?instType=FUTURES",
  "OKXOptions": "https://www.okx.com/api/v5/public/instruments?instType=OPTION&instFamily=BTC-USD",
  "BinanceOptions": "https://eapi.binance.com/eapi/v1/exchangeInfo",
  "DeribitAll": "https://www.deribit.com/api/v2/public/get_instruments?currency=any&expired=false",
  "BitgetFutures": "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES",
  "KrakenFutures": "https://futures.kraken.com/derivatives/api/v3/instruments"
};
 for(const [name,parser] of Object.entries(listings))sources[name]=[urls[name],parser];
 const feeds=typeof module!=='undefined'?require('./feeds'):window.Feeds;
 const streams=typeof module!=='undefined'?require('./streams'):window.Streams;
 const registry=Object.fromEntries(Object.entries(sources).map(([name,[lookup,parse]])=>{
  const provider=feeds?.catalog[name];
  return [name,{name,lookup,market:provider?.market||({Frankfurter:'Справочные курсы',Deribit:'Фьючерсы и опционы',TwelveData:'Акции, индексы, Forex',Finnhub:'Акции',Alpaca:'Акции · IEX'})[name]||(/Options/.test(name)?'Опционы':/Futures|Linear|Inverse|Swap|dYdX/.test(name)?'Деривативы':/Phemex|CryptoCom|DeribitAll/.test(name)?'Смешанный':'Спот'),catalogOnly:!provider&&!!listings[name],
   apiKeyRequired:!parse,rest:provider?.base||lookup,ws:streams?.channels[name]||null,adapter:provider,
   candles:provider&&!streams?.channels[name]?'REST':provider?(['Coinbase','Bitstamp','Gate'].includes(name)?'REST + сделки':'WS + REST'):null}]
 }));
 const cache=new Map();
 async function load(name,request,query='',quote){
  const [base,parse]=sources[name];
  let url=base;
  if(name==='Deribit')url+=query.startsWith('ETH')?'ETH':'BTC';
  if(registry[name].apiKeyRequired){
   if(!query||!quote)throw Error('Для запроса нужен сервер и символ');
   return [await quote(name,query)]
  }
  const old=cache.get(url);
  if(old&&Date.now()-old.at<600000)return old.rows;
  const rows=[],seen=new Set();
  let page=url;
  while(page&&!seen.has(page)){
   seen.add(page);
   const data=await request(page);
   for(const row of parse(data))if(row.asset&&row.quote!=null)rows.push(row);
   const cursor=name.startsWith('Bybit')&&data.result.nextPageCursor;
   page=cursor?url+'&cursor='+encodeURIComponent(cursor):null
  }
  if(!rows.length)throw Error('Нет инструментов');
  if(!['Frankfurter','Deribit','TwelveData'].includes(name))cache.set(url,{rows,at:Date.now()});
  return rows
 }
 function aggregate(points,now=Date.now()){
  const recent=points.filter(x=>x.time<=now+1000&&now-x.time<15000&&x.price>0&&Number.isFinite(x.price));
  if(recent.length<2||new Set(recent.map(r=>[r.asset,r.quote,r.market].join(':'))).size!==1)return null;
  const prices=recent.map(x=>x.price);
  return {count:prices.length,mean:prices.reduce((a,b)=>a+b)/prices.length,spread:Math.max(...prices)-Math.min(...prices)}
 }
 return {registry,sources,load,aggregate}
})();
if(typeof module!=='undefined')module.exports=Universe;else window.Universe=Universe;
