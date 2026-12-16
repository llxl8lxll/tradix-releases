'use strict';
const Feeds=(()=>{
const catalog={}, registry=new Map();
function register(name,adapter){
 if(!/^[\w-]+$/.test(name)||Object.hasOwn(catalog,name))throw Error('Duplicate adapter');
 catalog[name]=adapter;
}
const series=(list,scale=1,vol=5)=>list.map(r=>({time:Math.floor(+r[0]/scale),open:+r[1],high:+r[2],low:+r[3],close:+r[4],volume:r[vol]==null?null:+r[vol]}));
const levels=a=>a.map(([p,v])=>[+p,+v]);
const book=(o,t=Date.now())=>({at:+t,bids:levels(o.bids),asks:levels(o.asks)});
const fill=(id,time,price,size,side)=>({id:String(id),time:+time,price:+price,size:+size,side:String(side).toLowerCase()});
const spot='Спот',types=['bars','book','trades'];
const intervals={1:'1m',5:'5m',15:'15m',60:'1h',240:'4h',1440:'1d'};
const asNum=(s)=>Number(s);
function add(name,base,quote,limit,make,frames=Object.keys(intervals),market=spot){
 register(name,{base,quote,limit,make,market,frames:frames.map(Number),types});
}
function bin(base,market){
 add(market==='Спот'?'Binance':'BinanceF',base,'USDT',500,(a,q,m)=>{
 const s=a+q;
 return {
 bars:['klines?symbol='+s+'&interval='+intervals[m]+'&limit=500',r=>series(r,1000).map((bar,i)=>({...bar,takerBuy:r[i][9]==null?null:+r[i][9]}))],
 book:['depth?symbol='+s+'&limit=50',d=>book(d,d.T)],
 trades:market!=='Спот'?['aggTrades?symbol='+s+'&limit=500',r=>r.map(t=>fill(t.a,t.T,t.p,t.q,t.m?'sell':'buy'))]:['trades?symbol='+s+'&limit=500',r=>r.map(t=>fill(t.id,t.time,t.price,t.qty,t.isBuyerMaker?'sell':'buy'))]
 }
 },Object.keys(intervals),market);
}
bin('https://api.binance.com/api/v3/',spot);
bin('https://fapi.binance.com/fapi/v1/','USDT perpetual');
add('Bybit','https://api.bybit.com/v5/market/','USDT',300,(a,q,m)=>{
 const s='?category=spot&symbol='+a+q;
 return {
 bars:['kline'+s+'&interval='+(m===1440?'D':m)+'&limit=300',d=>series(d.result.list,1000)],
 book:['orderbook'+s+'&limit=50',d=>book({bids:d.result.b,asks:d.result.a},d.result.ts)],
 trades:['recent-trade'+s+'&limit=60',d=>d.result.list.map(t=>fill(t.execId,t.time,t.price,t.size,t.side))]
 }
});
add('OKX','https://www.okx.com/api/v5/market/','USDT',300,(a,q,m)=>{
 const s='?instId='+a+'-'+q;
 return {
 bars:['candles'+s+'&bar='+(m===1440?'1Dutc':intervals[m].replace('h','H'))+'&limit=300',d=>series(d.data,1000)],
 book:['books'+s+'&sz=50',d=>book(d.data[0],d.data[0].ts)],
 trades:['trades'+s+'&limit=200',d=>d.data.map(t=>fill(t.tradeId,t.ts,t.px,t.sz,t.side))]
 }
});
add('Kraken','https://api.kraken.com/0/public/','USD',720,(a,q,m)=>{
 const s='?pair='+(a==='BTC'?'XBT':a)+q;
 const first=d=>d.result[Object.keys(d.result).find(k=>k!=='last')];
 return {
 bars:['OHLC'+s+'&interval='+m,d=>series(first(d),1,6)],
 book:['Depth'+s+'&count=50',d=>book(first(d))],
 trades:['Trades'+s+'&count=300',d=>first(d).map(r=>fill(r[6],r[2]*1000,r[0],r[1],r[3]==='s'?'sell':'buy'))]
 }
});
add('Coinbase','https://api.exchange.coinbase.com/products/','USD',300,(a,q,m)=>{
 const s=a+'-'+q+'/';
 const end=new Date(),start=new Date(end.getTime()-295*m*60000);
 return {
 bars:[s+'candles?granularity='+m*60+'&start='+start.toISOString()+'&end='+end.toISOString(),d=>series(d.map(([t,l,h,o,c,v])=>[t,o,h,l,c,v]))],
 book:[s+'book?level=2',d=>book({asks:d.asks.slice(0,50),bids:d.bids.slice(0,50)},d.time?Date.parse(d.time):Date.now())],
 trades:[s+'trades?limit=200',d=>d.map(t=>fill(t.trade_id,Date.parse(t.time),t.price,t.size,t.side==='sell'?'buy':'sell'))]
 }
},[1,5,15,60,1440]);
add('Bitget','https://api.bitget.com/api/v2/spot/market/','USDT',300,(a,q,m)=>{
 const s='?symbol='+a+q;
 return {
 bars:['candles'+s+'&granularity='+(m<60?m+'min':m===1440?'1Dutc':m/60+'h')+'&limit=300',d=>series(d.data,1000)],
 book:['orderbook'+s+'&type=step0&limit=50',d=>book(d.data,d.data.ts)],
 trades:['fills'+s+'&limit=200',d=>d.data.map(t=>fill(t.tradeId,t.ts,t.price,t.size,t.side))]
 }
});
add('Bitstamp','https://www.bitstamp.net/api/v2/','USD',300,(a,q,m)=>{
 const s=(a+q).toLowerCase()+'/';
 return {
 bars:['ohlc/'+s+'?step='+m*60+'&limit=300',d=>series(d.data.ohlc.map(t=>[t.timestamp,t.open,t.high,t.low,t.close,t.volume]))],
 book:['order_book/'+s,d=>book({asks:d.asks.slice(0,50),bids:d.bids.slice(0,50)},d.timestamp*1000)],
 trades:['transactions/'+s+'?time=hour',d=>d.slice(0,300).map(t=>fill(t.tid,t.date*1000,t.price,t.amount,+t.type?'sell':'buy'))]
 }
});
add('Gate','https://api.gateio.ws/api/v4/spot/','USDT',500,(a,q,m)=>{
 const pair='?currency_pair='+a+'_'+q;
 return {
 bars:['candlesticks'+pair+'&interval='+intervals[m]+'&limit=500',d=>series(d.map(([t,,c,h,l,o,v])=>[t,o,h,l,c,v]))],
 book:['order_book'+pair+'&limit=50',d=>book(d,d.current||Date.now())],
 trades:['trades'+pair+'&limit=200',d=>d.map(x=>fill(x.id,Number(x.create_time_ms),x.price,x.amount,x.side))]
 }
},[1,5,15,60,240,1440]);
add('KuCoin','https://api.kucoin.com/api/v1/market/','USDT',1500,(a,q,m)=>{
 const pair='?symbol='+a+'-'+q;
 const frame=m<60?m+'min':m===1440?'1day':m/60+'hour';
 return {
 bars:['candles'+pair+'&type='+frame,d=>series(d.data.map(([t,o,c,h,l,v])=>[t,o,h,l,c,v]))],
 book:['orderbook/level2_20'+pair,d=>book(d.data,d.data.time)],
 trades:['histories'+pair,d=>d.data.map(x=>fill(x.sequence,Math.floor(+x.time/1e6),x.price,x.size,x.side))]
 }
});
add('MEXC','https://api.mexc.com/api/v3/','USDT',500,(a,q,m)=>{
 const pair='?symbol='+a+q;
 return {
 bars:['klines'+pair+'&interval='+(m===60?'60m':intervals[m])+'&limit=500',d=>series(d,1000)],
 book:['depth'+pair+'&limit=50',d=>book(d)],
 trades:['trades'+pair+'&limit=200',d=>d.map((x,i)=>fill('snapshot:'+i,x.time,x.price,x.qty,typeof x.isBuyerMaker==='boolean'?(x.isBuyerMaker?'sell':'buy'):'unknown'))]
 }
},[1,5,15,60,240,1440]);
catalog.MEXC.snapshotTrades=true;
function plan(c,kind){
 const feed=catalog[c.source];
 if(!Object.hasOwn(catalog,c.source)||!feed||!types.includes(kind)||!/^[A-Z0-9]{2,14}$/.test(c.asset)||!/^[A-Z0-9]{2,10}$/.test(c.quote||feed.quote))throw Error('Проверьте источник и инструмент');
 const duration=kind==='bars'?Number(c.minutes||60):1;
 if(!Number.isSafeInteger(duration)||duration<1)throw Error('Интервал в целых минутах');
 const m=feed.frames.filter(t=>duration%t===0).sort((a,b)=>b-a)[0];
 if(!m||duration/m>feed.limit)throw Error('Недостаточная глубина исходных свечей');
 const [suffix,parse]=feed.make(c.asset,c.quote||feed.quote,m)[kind];
 return {url:feed.base+suffix,parse,m,duration};
}
function clean(kind,raw){
 if(kind==='book'){
  if(!Number.isFinite(raw.at))throw Error('Timestamp');
  for(const k of ['asks','bids']){
   raw[k]=raw[k].filter(r=>r.every(x=>Number.isFinite(x)&&x>0)).sort((a,b)=>k==='asks'?a[0]-b[0]:b[0]-a[0]);
   if(!raw[k].length)throw Error('Пустой стакан');
  }
  if(raw.bids[0][0]>=raw.asks[0][0])throw Error('Пересечение стакана');
  return raw;
 }
 const map=new Map();
 for(const r of raw){
  if(!Number.isFinite(r.time)||r.time<=0)continue;
  if(kind==='bars'){
   if(![r.open,r.high,r.low,r.close].every(x=>Number.isFinite(x)&&x>0)||r.low>Math.min(r.open,r.close)||r.high<Math.max(r.open,r.close)||r.volume!==null&&(!Number.isFinite(r.volume)||r.volume<0))continue;
  }else if(![r.price,r.size].every(x=>Number.isFinite(x)&&x>0)||!['buy','sell'].includes(r.side)||!r.id||r.id==='undefined')continue;
  map.set(kind==='bars'?r.time:r.id,r);
 }
 if(!map.size)throw Error('Нет валидных записей');
 return [...map.values()].sort((a,b)=>a.time-b.time);
}
function aggregate(arr,step,period,now=Date.now()/1000){
 if(step===period)return arr;
 const unit=period*60,out=[];
 for(const r of arr){
  const t=Math.floor(r.time/unit)*unit;
  let b=out.at(-1);
  if(!b||b.time!==t){b={...r,time:t,count:0};out.push(b)}
  if(r.time!==t+b.count*step*60)b.bad=true;
  if(b.count++){b.takerBuy=Number.isFinite(b.takerBuy)&&Number.isFinite(r.takerBuy)?b.takerBuy+r.takerBuy:null;b.high=Math.max(b.high,r.high);b.low=Math.min(b.low,r.low);b.close=r.close;b.volume=b.volume==null||r.volume==null?null:b.volume+r.volume}
 }
 return out.filter(b=>!b.bad&&(b.count===period/step||b.time+unit>now)).map(({count,bad,...r})=>r);
}
const wait=ms=>new Promise(ok=>setTimeout(ok,ms)),next=new Map(),pending=new Map();
let transport=async url=>{
 const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error('HTTP '+response.status);
 return response.json();
};
function request(url){
 if(pending.has(url))return pending.get(url);
 const key=new URL(url).hostname,t=Math.max(Date.now(),next.get(key)||0);
 next.set(key,t+420);
 const job=wait(Math.max(0,t-Date.now())).then(()=>transport(url)).catch(e=>{
  if(/429|418/.test(e.message))next.set(key,Date.now()+60000);
  throw e
 }).finally(()=>pending.delete(url));
 pending.set(url,job);return job;
}
async function earlier(c,before){
 const p=plan(c,'bars'),url=new URL(p.url),end=before*1000-1;
 if(!Number.isFinite(end)||end<=0)throw Error('Нет начальной даты');
 switch(c.source){
 case 'Gate':url.searchParams.delete('limit');url.searchParams.set('from',before-500*p.m*60);url.searchParams.set('to',before-1);break;
 case 'KuCoin':url.searchParams.set('startAt',before-1000*p.m*60);url.searchParams.set('endAt',before-1);break;
 case 'MEXC':url.searchParams.set('startTime',before*1000-500*p.m*60000);url.searchParams.set('endTime',end);break;
 case 'Binance':case 'BinanceF':case 'Bitget':url.searchParams.set('endTime',end);break;
 case 'Bybit':url.searchParams.set('end',end);break;
 case 'OKX':url.pathname=url.pathname.replace('/candles','/history-candles');url.searchParams.set('after',before*1000);url.searchParams.set('limit',100);break;
 case 'Coinbase':url.searchParams.set('end',new Date(end).toISOString());url.searchParams.set('start',new Date(end-295*p.m*60000).toISOString());break;
 case 'Bitstamp':url.searchParams.set('end',Math.floor(end/1000));break;
 default:throw Error('Доступно только последнее окно истории')
 }
 const raw=clean('bars',p.parse(await request(url.href)));
 return aggregate(raw,p.m,p.duration).filter(r=>r.time<before)
}
async function pull(c,kind){
 const p=plan(c,kind),start=Date.now();
 const data=await request(p.url);
 let result;
 try{result=clean(kind,p.parse(data))}catch(e){throw Error(String(data?.retMsg||data?.msg||data?.error?.[0]||data?.message||e.message).slice(0,130))}
 const rows=kind==='bars'?aggregate(result,p.m,p.duration):result;
 if(Array.isArray(rows)&&!rows.length)throw Error('Нет полных групп');
 return {rows,at:Date.now(),ms:Date.now()-start,source:c.source,market:catalog[c.source].market};
}
function subscribe(config,kind,listener){
 const c={...config},key=[c.source,c.asset,c.quote||catalog[c.source]?.quote,kind,kind==='bars'?c.minutes:0].join(':');
 let item=registry.get(key);
 if(!item){
  const callbacks=new Map();let timer,last,failures=0,alive=true,lastEvent=0;
  const emit=packet=>{if(packet.error)globalThis.TDLog?.error('API '+c.source+' '+kind,packet.error);for(const fn of callbacks.keys())try{fn(packet)}catch(e){globalThis.TDLog?.error('render',e);console.error(e)}};
  const buffered=new Map();
  const options={...c,quote:c.quote||catalog[c.source]?.quote};
  let lastTick=0,tickTimer;
  const ticks=kind==='bars'&&['Bitstamp','Coinbase','Gate'].includes(c.source)?globalThis.Streams?.trades?.(options,tick=>{
   if(!alive||!last||tick.time<lastTick||!Number.isFinite(tick.price))return;
   const bar=last.rows.at(-1),start=bar.time*1000;
   if(tick.time<start||tick.time>=start+c.minutes*60000)return;
   lastTick=tick.time;
   const updated={...bar,close:tick.price,high:Math.max(tick.price,bar.high),low:Math.min(tick.price,bar.low)};
   last={...last,rows:last.rows.slice(0,-1).concat(updated),at:Date.now(),ws:true,tradePrice:true,ms:Date.now()-lastTick};
   if(!tickTimer)tickTimer=setTimeout(()=>{tickTimer=null;if(alive)emit(last)},300)
  }):null;
  const unsubscribe=kind==='book'?globalThis.Streams?.book?.(options,book=>{
   if(!alive)return;
   const rows=clean('book',book),at=Date.now();
   last={source:c.source,market:catalog[c.source].market,rows,at,ms:book.at?at-book.at:null,ws:true};
   emit(last)
  },request):kind==='bars'?globalThis.Streams?.candles?.({...c,quote:c.quote||catalog[c.source]?.quote},(bar,ts)=>{
   if(!alive||!Number.isFinite(ts)||ts<=lastEvent||!Number.isFinite(bar.volume))return;
   if(!last){
    if((buffered.get(bar.time)?.ts||0)<ts)buffered.set(bar.time,{bar,ts});
    if(buffered.size>1500)buffered.delete(buffered.keys().next().value);
    return
   }
   const tail=last.rows.at(-1);
   if(bar.time<tail.time||bar.time>tail.time+c.minutes*60||bar.time===tail.time&&bar.volume<tail.volume)return;
   lastEvent=ts;
   const rows=clean('bars',last.rows.concat(bar)).slice(-1500);
   last={...last,rows,ws:true,at:Date.now(),ms:Date.now()-ts,stale:Date.now()-ts>60000};
   emit(last)
  }):null;
  async function refresh(){
   if(!alive)return;
   let packet;const started=Date.now();
   try{
    if(kind==='book'&&last?.ws&&Date.now()-last.at<5000){
     timer=setTimeout(refresh,3000);return
    }
    packet=await pull(c,kind);
    if(kind==='book'&&last?.ws&&last.at>=started){timer=setTimeout(refresh,3000);return}
    if(last&&kind==='trades')packet.rows=clean('trades',last.rows.concat(packet.rows)).slice(-4000);
    if(kind==='bars'&&last&&['Binance','BinanceF'].includes(c.source)){
     const step=(c.minutes||60)*60,planInfo=plan(c,kind);
     let from=last.rows.at(-1).time;
     const until=packet.rows[0].time;
     for(let i=0;i<8&&from+step<until;i++){
      const raw=await request(planInfo.url+'&startTime='+from*1000+'&endTime='+(until*1000-1));
      if(!raw.length)break;
      const part=aggregate(clean('bars',planInfo.parse(raw)),planInfo.m,planInfo.duration);
      if(!part.length||part.at(-1).time<=from)break;
      packet.rows=part.concat(packet.rows);from=part.at(-1).time
     }
    }
    if(last&&kind==='bars'){
     const tail=last.rows.at(-1),fresh=packet.rows.at(-1);
     const preserve=last.ws&&tail.time===fresh.time&&(last.at>=started||tail.volume>fresh.volume);
     if(preserve&&last.tradePrice)packet.tradePrice=true;
     packet.rows=clean('bars',last.rows.concat(packet.rows,preserve?[last.tradePrice?{...tail,volume:fresh.volume}:tail]:[])).slice(-Math.max(1500,packet.rows.length));
    }
    if(kind==='bars'){
     if(buffered.size){
      const tail=packet.rows.at(-1);
      const newer=[...buffered.values()].filter(({bar})=>bar.time>tail.time||bar.time===tail.time&&bar.volume>=tail.volume);
      packet.rows=clean('bars',packet.rows.concat(newer.map(v=>v.bar))).slice(-1500);
      lastEvent=Math.max(0,...newer.map(v=>v.ts));buffered.clear()
     }
     const step=(c.minutes||60)*60;
     packet.gaps=packet.rows.filter((r,i,a)=>i&&r.time-a[i-1].time!==step).length;
     packet.stale=packet.at/1000-packet.rows.at(-1).time>step+60
    }
    last=packet;failures=0;
   }catch(e){failures++;packet={...last,error:e.message,source:c.source};if(last?.ws&&last.at>=started)packet=last}
   if(!alive)return;
   emit(packet);
   if(!alive||!callbacks.size)return;
   timer=setTimeout(refresh,failures?Math.min(120000,2000*2**failures):Math.min(...callbacks.values()));
  }
  item={callbacks,stop(){alive=false;unsubscribe?.();ticks?.();clearTimeout(tickTimer);clearTimeout(timer)},get last(){return last},refresh};registry.set(key,item);
 }
 const start=!item.callbacks.size;
 item.callbacks.set(listener,Math.max(2000,(+c.seconds||10)*1000));
 if(start)item.refresh();else if(item.last)listener(item.last);
 return ()=>{item.callbacks.delete(listener);if(!item.callbacks.size){item.stop();registry.delete(key)}};
}
return {catalog,register,earlier,clean,plan,pull,aggregate,request,subscribe,registry,setTransport(fn){transport=fn}};
})();
if(typeof module!=='undefined')module.exports=Feeds;else window.Feeds=Feeds;
