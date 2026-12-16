'use strict';
const Streams=(()=>{
 const channels={
  Gate:'wss://api.gateio.ws/ws/v4/',
  "Binance": "wss://stream.binance.com:443/ws/",
  "BinanceF": "wss://fstream.binance.com/market/ws/",
  "Bybit": "wss://stream.bybit.com/v5/public/spot",
  "OKX": "wss://ws.okx.com:8443/ws/v5/public",
  "Kraken": "wss://ws.kraken.com/v2",
  "Coinbase": "wss://ws-feed.exchange.coinbase.com",
  "Bitget": "wss://ws.bitget.com/v2/ws/public",
  "Bitstamp": "wss://ws.bitstamp.net",
  "Deribit": "wss://www.deribit.com/ws/api/v2"
};
 const pool=new Map();
 function subscribe(url,sub,cb,resetState){
  const key=url+JSON.stringify(sub||{});
  if(!pool.has(key)){
   const listeners=new Set();
   const diag='WS '+url+' '+JSON.stringify(sub||{});
   const state=(...args)=>globalThis.TDLog?.event(diag,...args);
   let ws,retry,timer,beat,alive=true,attempt=0;
   function connect(){
    if(!alive)return;
    state('подключение');
    let socket;
    try{socket=ws=new WebSocket(url)}catch(e){
     state('недоступно · повтор');globalThis.TDLog?.error('WS',e);
     retry=setTimeout(connect,Math.min(60000,1000*2**attempt++));return
    }
    const reset=()=>{clearTimeout(timer);timer=setTimeout(()=>socket.close(),65000)};
    reset();
    socket.onopen=()=>{
     state('открыто');resetState?.();if(sub)socket.send(JSON.stringify(url===channels.Gate?{...sub,time:Math.floor(Date.now()/1000)}:sub));
     if(/okx|bitget/.test(url))beat=setInterval(()=>{if(socket.readyState===1)socket.send('ping')},20000);
     if(url.includes('bybit'))beat=setInterval(()=>{if(socket.readyState===1)socket.send('{"op":"ping"}')},18000);
    };
    socket.onmessage=e=>{
     if(!alive||socket!==ws)return;
     if(e.data==='pong'){reset();return}let data;
     try{data=JSON.parse(e.data)}catch{return}
     reset();attempt=0;
     const t=Number(data.E||data.ts||data.T||data.data?.[0]?.ts)||Date.parse(data.time||data.data?.[0]?.timestamp);
     state('открыто',Date.now()-t,true);
     if(data.success===false||data.event==='error'||data.type==='error')globalThis.TDLog?.error('WS',data.msg||data.message||data.ret_msg);
     for(const fn of listeners)try{fn(data)}catch(err){console.warn(err)}
    };
    socket.onerror=()=>{if(!alive)return;globalThis.TDLog?.error('WS',new URL(url).hostname);socket.close()};
    socket.onclose=()=>{
     clearTimeout(timer);clearInterval(beat);
     if(alive)resetState?.();state(alive?'повтор':'закрыто');if(alive)retry=setTimeout(connect,Math.min(60000,1000*2**attempt++))
    }
   }
   pool.set(key,{listeners,stop(){alive=false;state('закрыто');clearTimeout(retry);clearTimeout(timer);clearInterval(beat);ws?.close()}});
   connect();
  }
  const item=pool.get(key);item.listeners.add(cb);
  return ()=>{item.listeners.delete(cb);if(!item.listeners.size){item.stop();pool.delete(key)}};
 }
 function trades(c,fn){
  const pair=c.asset+c.quote,dash=c.asset+'-'+c.quote;
  const emit=(id,time,p,q,side)=>{if(id!=null&&Number.isFinite(+time)&&+p>0&&+q>0&&/^(buy|sell)$/i.test(side))fn({id:String(id),time:+time,price:+p,size:+q,side:side.toLowerCase()})};
  if(c.source==='Gate'){
   const symbol=c.asset+'_'+c.quote;
   return subscribe(channels.Gate,{channel:'spot.trades',event:'subscribe',payload:[symbol]},d=>{
    if(d.error)globalThis.TDLog?.error('Gate',d.error.message);
    const r=d.result;
    if(d.event==='update'&&r?.currency_pair===symbol)emit(r.id,r.create_time_ms,r.price,r.amount,r.side)
   })
  }
  if(c.source==='BinanceF')return subscribe(channels.BinanceF+pair.toLowerCase()+'@aggTrade',null,d=>{
   if(d.e==='aggTrade'&&d.s===pair)emit(d.a,d.T,d.p,d.q,d.m?'sell':'buy')
  });
  if(c.source==='Bitstamp')return subscribe(channels.Bitstamp,{event:'bts:subscribe',data:{channel:'live_trades_'+pair.toLowerCase()}},d=>{
   if(d.event==='trade'){const t=d.data;emit(t.id,+t.microtimestamp/1000,t.price,t.amount,+t.type?'sell':'buy')}
  });
  if(c.source==='Bybit')return subscribe(channels.Bybit,{op:'subscribe',args:['publicTrade.'+pair]},d=>{
   for(const r of d.data||[])emit(r.i,r.T,r.p,r.v,r.S)
  });
  if(c.source==='OKX')return subscribe(channels.OKX,{op:'subscribe',args:[{channel:'trades',instId:dash}]},d=>{
   for(const r of d.data||[])emit(r.tradeId,r.ts,r.px,r.sz,r.side)
  });
  if(c.source==='Bitget')return subscribe(channels.Bitget,{op:'subscribe',args:[{instType:'SPOT',channel:'trade',instId:pair}]},d=>{
   for(const r of d.data||[])emit(r.tradeId,r.ts,r.price,r.size,r.side)
  });
  if(c.source==='Coinbase')return subscribe(channels.Coinbase,{type:'subscribe',product_ids:[dash],channels:['matches']},d=>{
   if(d.type==='match')emit(d.trade_id,Date.parse(d.time),d.price,d.size,d.side==='buy'?'sell':'buy')
  });
  if(c.source==='Binance')return subscribe(channels.Binance+pair.toLowerCase()+'@trade',null,d=>{
   if(d.e==='trade'&&d.s===pair)fn({id:String(d.t),time:d.T,price:+d.p,size:+d.q,side:d.m?'sell':'buy'});
  });
  if(c.source==='Kraken')return subscribe(channels.Kraken,{method:'subscribe',params:{channel:'trade',symbol:[c.asset+'/'+c.quote]}},d=>{
   if(d.channel==='trade')for(const v of d.data)fn({id:String(v.trade_id),time:Date.parse(v.timestamp),price:v.price,size:v.qty,side:v.side});
  });
  return ()=>{};
 }
 function liquidations(c,fn){
  const topic='allLiquidation.'+c.asset+'USDT';
  return subscribe('wss://stream.bybit.com/v5/public/linear',{op:'subscribe',args:[topic]},d=>{
   if(d.success===false)fn(null,d.ret_msg);
   if(d.success===true)fn(null,null,true);
   if(d.topic===topic)for(const r of d.data)fn({time:r.T,price:+r.p,size:+r.v,side:r.S});
  });
 }
 function candles(c,fn){
  const pair=c.asset+c.quote;
  const frame={1:'1m',5:'5m',15:'15m',60:'1h',240:'4h',1440:'1d'}[c.minutes];
  if(!frame)return ()=>{};
  if(c.source==='OKX'||c.source==='Bitget'){
   const ok=c.source==='OKX',unit=c.minutes===1440?(ok?'1Dutc':'1Dutc'):frame.replace('h','H');
   const arg={channel:'candle'+unit,instId:ok?c.asset+'-'+c.quote:pair};
   if(!ok)arg.instType='SPOT';
   return subscribe(ok?channels.OKX.replace('/public','/business'):channels.Bitget,{op:'subscribe',args:[arg]},d=>{
    if(!Array.isArray(d.data))return;
    const r=d.data.reduce((a,b)=>+a[0]>+b[0]?a:b);
    fn({time:+r[0]/1000,open:+r[1],high:+r[2],low:+r[3],close:+r[4],volume:+r[5]},Date.now())
   })
  }
  if(c.source==='Kraken')return subscribe(channels.Kraken,{method:'subscribe',params:{channel:'ohlc',symbol:[c.asset+'/'+c.quote],interval:c.minutes,snapshot:false}},d=>{
   if(d.channel==='ohlc')for(const r of d.data)fn({time:Date.parse(r.interval_begin)/1000,open:r.open,high:r.high,low:r.low,close:r.close,volume:r.volume},Date.now())
  });
  if(c.source==='Binance'||c.source==='BinanceF')return subscribe(channels[c.source]+pair.toLowerCase()+'@kline_'+frame,null,d=>{
   if(d.s!==pair||!d.k)return;
   const k=d.k;fn({time:k.t/1000,open:+k.o,close:+k.c,low:+k.l,high:+k.h,volume:+k.v,takerBuy:+k.V},d.E)
  });
  if(c.source==='Bybit')return subscribe(channels.Bybit,{op:'subscribe',args:['kline.'+(c.minutes===1440?'D':c.minutes)+'.'+pair]},d=>{
   for(const k of d.data||[])fn({time:k.start/1000,open:+k.open,close:+k.close,low:+k.low,high:+k.high,volume:+k.volume},d.ts)
  });
  return ()=>{}
 }
 function book(c,fn,request){
  const pair=c.asset+c.quote,name=c.source;
  const sides=[new Map(),new Map()];
  let active=true,sequence=0,pending=[],generation=0,loading=false,flush,lastTime=0;
  function reset(){
   generation++;clearTimeout(flush);flush=null;sequence=0;loading=false;pending=[];
   sides.forEach(s=>s.clear())
  }
  function publish(){
   flush=null;if(!active)return;
   const [bids,asks]=sides.map((s,i)=>Array.from(s).sort((a,b)=>i?a[0]-b[0]:b[0]-a[0]));
   const limit=name==='Kraken'?25:name==='Bybit'?50:name==='Coinbase'?Infinity:1000;
   for(const [i,list] of [bids,asks].entries())for(let j=limit;j<list.length;j++)sides[i].delete(list[j][0]);
   if(!bids.length||!asks.length||bids[0][0]>=asks[0][0]){
    globalThis.TDLog?.error('L2 '+name,'Invalid book');return
   }
   fn({bids:bids.slice(0,Math.min(limit,50)),asks:asks.slice(0,Math.min(limit,50)),at:lastTime||Date.now(),sequence})
  }
  function apply(bids,asks,snapshot,time){
   if(snapshot)sides.forEach(s=>s.clear());
   for(const [i,list] of [bids,asks].entries())for(const r of list||[]){
    const p=+(r.price??r[0]),v=+(r.qty??r[1]);
    if(!(p>0)||!Number.isFinite(v)||v<0)continue;
    if(v===0)sides[i].delete(p);else sides[i].set(p,v)
   }
   lastTime=+time||0;
   if(name==='Kraken')for(const [i,side] of sides.entries())if(side.size>25){
    const keys=Array.from(side.keys()).sort((a,b)=>i?a-b:b-a);
    for(const p of keys.slice(25))side.delete(p)
   }
   if(!flush)flush=setTimeout(publish,200)
  }
  function bin(d){
   if(!d.u||!active||d.u<=sequence)return;
   if(!sequence||d.U>sequence+1){
    if(sequence)reset();
    pending.push(d);
    if(pending.length>2000){reset();return}
    if(loading)return;
    loading=true;const gen=generation;
    request('https://api.binance.com/api/v3/depth?symbol='+pair+'&limit=1000').then(s=>{
     if(!active||gen!==generation)return;
     if(!Number.isSafeInteger(s.lastUpdateId))throw Error('L2 snapshot');
     const backlog=pending;pending=[];loading=false;
     sequence=s.lastUpdateId;apply(s.bids,s.asks,true);
     for(const delta of backlog){if(gen!==generation)break;bin(delta)}
    }).catch(e=>{if(active&&gen===generation){reset();globalThis.TDLog?.error('L2',e)}});
    return
   }
   sequence=d.u;apply(d.b,d.a,false,d.E)
  }
  let off;
  if(name==='Binance')off=subscribe(channels.Binance+pair.toLowerCase()+'@depth@100ms',null,bin,reset);
  if(name==='BinanceF')off=subscribe('wss://fstream.binance.com/public/ws/'+pair.toLowerCase()+'@depth20@100ms',null,d=>{if(d.b&&d.a)apply(d.b,d.a,true,d.E)},reset);
  if(name==='Bybit')off=subscribe(channels.Bybit,{op:'subscribe',args:['orderbook.50.'+pair]},d=>{
   const r=d.data;if(!r?.u)return;
   const full=d.type==='snapshot'||r.u===1;
   if(!full&&(!sequence||r.u<=sequence))return;
   sequence=r.u;apply(r.b,r.a,full,d.ts)
  },reset);
  if(name==='Kraken')off=subscribe(channels.Kraken,{method:'subscribe',params:{channel:'book',symbol:[c.asset+'/'+c.quote],depth:25}},d=>{
   if(d.channel==='book')for(const r of d.data)apply(r.bids,r.asks,d.type==='snapshot',Date.parse(r.timestamp))
  },reset);
  if(name==='Bitstamp')off=subscribe(channels.Bitstamp,{event:'bts:subscribe',data:{channel:'order_book_'+pair.toLowerCase()}},d=>{
   if(d.event==='data')apply(d.data.bids,d.data.asks,true,+d.data.microtimestamp/1000)
  },reset);
  if(name==='OKX'||name==='Bitget'){
   const arg=name==='OKX'?{channel:'books5',instId:c.asset+'-'+c.quote}:{instType:'SPOT',channel:'books15',instId:pair};
   off=subscribe(channels[name],{op:'subscribe',args:[arg]},d=>{
    if(d.data?.[0]?.bids)apply(d.data[0].bids,d.data[0].asks,true,d.data[0].ts)
   },reset)
  }
  if(name==='Coinbase')off=subscribe(channels.Coinbase,{type:'subscribe',product_ids:[c.asset+'-'+c.quote],channels:['level2_batch']},d=>{
   if(d.type==='snapshot')apply(d.bids,d.asks,true);
   if(d.type==='l2update')apply(...['buy','sell'].map(side=>d.changes.filter(v=>v[0]===side).map(v=>v.slice(1))),false,Date.parse(d.time))
  },reset);
  return ()=>{active=false;reset();off?.()}
 }
 function derivative(symbol,fn){
  if(!/^(BTC|ETH)-(PERPETUAL|[0-9]+[A-Z]{3}[0-9]{2}(-[0-9.]+-[CP])?)$/.test(symbol))throw Error('Deribit symbol');
  const channel='ticker.'+symbol+'.100ms';
  return subscribe(channels.Deribit,{jsonrpc:'2.0',method:'public/subscribe',id:1,params:{channels:[channel]}},d=>{
   const t=d.params?.data;
   if(d.error)globalThis.TDLog?.error('Deribit',d.error.message);
   if(t?.instrument_name===symbol&&Number.isFinite(t.mark_price))fn({price:t.mark_price,oi:t.open_interest,time:t.timestamp})
  })
 }
 return {channels,derivative,book,candles,trades,liquidations,subscribe,pool};
})();
if(typeof module!=='undefined')module.exports=Streams;else window.Streams=Streams;
