'use strict';
require('fake-indexeddb/auto');
const assert=require('node:assert/strict'),db=require('../archive'),streams=require('../streams');
const sockets=[];
global.WebSocket=class {
 constructor(){sockets.push(this)}
 close(){this.closed=true;this.onclose()}
};
(async()=>{
 const c={source:'Binance',asset:'BTC',quote:'USDT'},seen=[];
 const a=streams.trades(c,t=>seen.push(t)),b=streams.trades(c,t=>seen.push(t));
 assert.equal(sockets.length,1);
 sockets[0].onmessage({data:JSON.stringify({e:'trade',s:'BTCUSDT',m:true,T:1,t:123,p:'10',q:'2'})});
 assert.equal(seen.length,2);assert.equal(seen[0].side,'sell');
 a();assert(!sockets[0].closed);b();assert(sockets[0].closed);assert.equal(streams.pool.size,0);
 await db.save('bars',seen);assert.deepEqual((await db.read('bars')).data,seen);
 await db.trim(7,0);assert.equal((await db.all()).length,0);
 await db.save('book',seen);await db.clear();assert.equal(await db.read('book'),undefined);
 console.log('Stream sharing, cleanup, archive roundtrip, trim and clear OK');
})().catch(e=>{console.error(e);process.exit(1)});
