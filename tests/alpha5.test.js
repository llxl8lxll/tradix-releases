'use strict';
const assert=require('node:assert/strict'),U=require('../universe'),F=require('../feeds');
const point={asset:'BTC',quote:'USD',time:100000,market:'Спот',price:10};
const a=[point,{...point,price:12}];
assert.deepEqual(U.aggregate(a,100001),{count:2,mean:11,spread:2});
assert.equal(U.aggregate(a,120000),null);
assert.equal(U.aggregate([point,{...point,quote:'USDT'}],100001),null);
const bar=i=>[i*60000,'1','2','1','2','3'];
let pass=0;
F.setTransport(async url=>{
 if(url.includes('startTime='))return [bar(1),bar(2),bar(3)];
 return pass++?[bar(4),bar(5)]:[bar(1)]
});
const timeout=setTimeout(()=>{throw Error('Gap repair timed out')},9000);
const stop=F.subscribe({source:'Binance',asset:'BTC',minutes:1,seconds:2},'bars',p=>{
 if(pass<2)return;
 stop();clearTimeout(timeout);queueMicrotask(()=>{
 assert.deepEqual(p.rows.map(r=>r.time),[60,120,180,240,300]);
 assert.equal(p.gaps,0);
 assert.equal(p.stale,true);
 console.log('Market separation, freshness and Binance gap recovery passed')})
});
