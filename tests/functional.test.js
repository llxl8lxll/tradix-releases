'use strict';
const assert=require('node:assert/strict'),F=require('../feeds'),connections=[];
global.Streams=require('../streams');
global.WebSocket=class{
 constructor(){connections.push(this)}
 close(){this.onclose()}
 tick(t,volume){this.onmessage({data:JSON.stringify({s:'BTCUSDT',E:t,k:{t,o:2,c:3,h:3,l:1,v:volume,V:2}})})}
};
const cfg={source:'Binance',minutes:1,asset:'BTC',seconds:10};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
F.setTransport(async()=>[[60000,2,3,1,2,3]]);
(async()=>{
 const packets=[],stop=F.subscribe(cfg,'bars',p=>packets.push(p));
 const stop2=F.subscribe(cfg,'bars',()=>{});
 await wait(100);
 assert.equal(connections.length,1);
 connections[0].tick(60000,6);
 assert.equal(packets.at(-1).rows.length,1);
 assert.equal(packets.at(-1).rows[0].volume,6);
 connections[0].tick(120000,4);
 assert.equal(packets.at(-1).rows.length,2);
 connections[0].close();
 await wait(1300);
 assert.equal(connections.length,2);
 connections[1].tick(180000,7);
 assert.equal(packets.at(-1).rows.length,3);
 stop();stop2();assert.equal(F.registry.size,0);assert.equal(Streams.pool.size,0);
 console.log('Fixture: shared WS, active candle, rollover, reconnect and cleanup passed');
})().catch(e=>{console.error(e);process.exit(1)});
