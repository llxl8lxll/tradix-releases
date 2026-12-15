'use strict';
const assert=require('node:assert/strict'),S=require('../streams');
const connections=[];
global.WebSocket=class{
 constructor(){connections.push(this)}
 send(){}
 close(){this.onclose()}
 message(data){this.onmessage({data:JSON.stringify(data)})}
};
const wait=()=>new Promise(r=>setTimeout(r,210));
(async()=>{
 let pulls=0,seen=[];
 const stop=S.book({source:'Binance',asset:'BTC',quote:'USDT'},b=>seen.push(b),async()=>({
  lastUpdateId:++pulls===1?100:110,bids:[[10,1],[9,3]],asks:[[11,4]]
 }));
 const socket=connections[0];socket.onopen();
 socket.message({U:99,u:100,b:[[9,50]],a:[]});
 socket.message({U:101,u:102,b:[[10,0],[9,8]],a:[[11,5]]});
 await wait();
 assert.deepEqual(seen[0].bids,[[9,8]]);
 assert.equal(seen[0].asks[0][1],5);
 socket.message({U:111,u:111,b:[[10,12]],a:[]});
 await wait();assert.equal(pulls,2);
 assert.deepEqual(seen.at(-1).bids,[[10,12],[9,3]]);
 stop();assert.equal(S.pool.size,0);
 const off=S.book({source:'Bybit',asset:'BTC',quote:'USDT'},b=>seen.push(b));
 const bybit=connections[1];bybit.onopen();
 bybit.message({type:'snapshot',data:{u:16,b:[[10,3]],a:[[11,1]]}});
 bybit.message({type:'delta',data:{u:18,b:[[10,7]],a:[]}});
 bybit.message({type:'delta',data:{u:17,b:[[10,5]],a:[]}});
 await wait();assert.deepEqual(seen.at(-1).bids,[[10,7]]);
 off();assert.equal(S.pool.size,0);console.log('L2 snapshot, buffered changes, deletion, gap resync, stale update rejection and cleanup passed')
})().catch(e=>{console.error(e);process.exit(1)})
