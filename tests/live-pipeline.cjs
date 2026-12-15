'use strict';
const F=require('../feeds'),A=require('../analytics');
global.Streams=require('../streams');
async function verify(source){
 const c={source,asset:'BTC',minutes:1,seconds:4};
 const pending=new Set(['bars','book','trades']);
 return new Promise(resolve=>{
  const stop=[],detail={};
  function finish(){
   for(const fn of stop)fn();
   if(pending.size)process.exitCode=1;
   console.log(source,JSON.stringify(detail),'missing',Array.from(pending).join(',')||'none');
   resolve()
  }
  const timeout=setTimeout(finish,50000);
  function done(k){pending.delete(k);if(!pending.size){clearTimeout(timeout);finish()}}
  stop.push(F.subscribe(c,'bars',p=>{
   if(!p.ws||p.error)return;
   const d=A.technical(p.rows);
   const sma=d.SMA.at(-1),close=d.CLOSE.at(-1),volume=d.VOLUME.at(-1);
   if([sma,close,volume].every(Number.isFinite)){detail.bars=[close,volume,sma,p.tradePrice?'REST volume':'WS volume'];done('bars')}
  }));
  stop.push(F.subscribe(c,'book',p=>{
   if(!p.ws||p.error)return;
   const l=A.liquidity(p.rows);
   if(l.spread>0&&Number.isFinite(l.imbalance)){detail.book=[p.rows.bids.length,l.spread,l.imbalance];done('book')}
  }));
  stop.push(global.Streams.trades({...c,quote:F.catalog[source].quote},t=>{
   if(!pending.has('trades'))return;
   const p=A.profile([t]);
   if(p?.volume>0){detail.tick=[t.price,t.side];done('trades')}
  }))
 })
}
Promise.all(Object.keys(F.catalog).map(verify)).then(()=>console.log('Open resources:',F.registry.size,Streams.pool.size));
