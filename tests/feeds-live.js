const f=require('../feeds'),assert=require('node:assert/strict');
(async()=>{
for(const kind of ['bars','book','trades']){
 await Promise.all(Object.keys(f.catalog).map(async source=>{
  const c={source,asset:'BTC',minutes:60};
  try{
   const {rows:r,ms}=await f.pull(c,kind);
   if(kind==='book')assert.ok(r.bids[0][0]<r.asks[0][0]);
   else assert.ok(r.length&&r.at(-1).time>=r[0].time);
   const stamp=kind==='book'?r.at:kind==='bars'?r.at(-1).time*1000:r.at(-1).time;
   console.log(source,kind,r.length||r.asks.length,new Date(stamp).toISOString(),'ageSec',Math.round((Date.now()-stamp)/1000),ms);
  }catch(e){console.log('FAIL',source,kind,e.message,e.cause?.message||'');process.exitCode=1}
 }));
}
})();
