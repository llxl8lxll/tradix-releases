'use strict';
const S=require('../streams'),F=require('../feeds');
global.TDLog={error:(area,e)=>console.log(area,String(e).slice(0,85)),event(){}};
const jobs=[];
for(const [source,d] of Object.entries(F.catalog)){
 const c={source,asset:'BTC',quote:d.quote,minutes:1};
 for(const kind of ['book','candles','trades']){
  if(kind==='candles'&&['Coinbase','Bitstamp'].includes(source))continue;
  jobs.push(new Promise(resolve=>{
   let n=0;
   const stop=S[kind](c,r=>{
    if(kind==='book'){F.clean('book',r);if(source==='Kraken'&&r.bids.length>25)throw Error('Depth')}
    if(kind==='candles')F.clean('bars',[r]);
    if(++n===2){
     console.log(source,kind,kind==='book'?[r.bids.length,r.asks.length,r.bids[0][0],r.asks[0][0]]:r.price||r.close);
     clearTimeout(timer);stop();resolve()
    }
   },F.request);
   const timer=setTimeout(()=>{console.log('TIMEOUT',source,kind,n);process.exitCode=1;stop();resolve()},30000)
  }))
 }
}
Promise.all(jobs).then(()=>console.log('remaining',S.pool.size));
