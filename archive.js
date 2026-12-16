'use strict';
const Archive=(()=>{
 let connection;
 function open(){
  if(!connection)connection=new Promise((resolve,reject)=>{
   const r=indexedDB.open('tradix-market-v1',1);
   r.onupgradeneeded=()=>r.result.createObjectStore('market',{keyPath:'key'}).createIndex('at','at');
   r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();connection=null};resolve(r.result)};
   r.onerror=()=>{connection=null;reject(r.error)};
  });
  return connection;
 }
 async function tx(mode,work){
  const db=await open();
  return new Promise((resolve,reject)=>{
   const t=db.transaction('market',mode),s=t.objectStore('market');
   let result;
   t.oncomplete=()=>resolve(result?.result);t.onabort=()=>reject(t.error);
   result=work(s);
  })
 }
 function trim(days,limit){
  return tx('readwrite',s=>{
   const old=Date.now()-days*86400000;let size=0;
   const scan=s.index('at').openCursor(null,'prev');
   scan.onsuccess=()=>{
    const cursor=scan.result;if(!cursor)return;
    if(cursor.value.at<old||(size+=cursor.value.bytes)>limit*1048576)cursor.delete();
    cursor.continue();
   };
  })
 }
 let last=0;
 async function save(key,data,days=7,limit=32){
  const bytes=new Blob([JSON.stringify(data)]).size;
  await tx('readwrite',s=>s.put({key,data,at:Date.now(),bytes}));
  if(Date.now()-last>60000){last=Date.now();await trim(days,limit)}
 }
 return {save,trim,read:key=>tx('readonly',s=>s.get(key)),all:()=>tx('readonly',s=>s.getAll()),clear:()=>tx('readwrite',s=>s.clear())}
})();
if(typeof module!=='undefined')module.exports=Archive;else window.MarketArchive=Archive;
