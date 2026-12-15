'use strict';
const {JSDOM}=require('jsdom'),assert=require('node:assert/strict');
const fs=require('fs'),path=require('path'),db=require('../storage');
const root=path.resolve(__dirname,'..');
const dir=fs.mkdtempSync(path.join(require('os').tmpdir(),'tradix-db-'));
const file=path.join(dir,'trademodel_v9_db.json');
const legacy={meta:{savedAt:123},days:[{id:'day1',date:'2026-01-01',entries:[{id:'e1',asset:'EUR/USD',stake:10,result:'+',pnlOverride:8,entryTime:'12:00'}]}],
  profile:{name:'Migration'},workspace:{active:'old',layouts:[{id:'old',name:'Старый',cards:[{id:'x',type:'observer_rows',size:'large'}]}]},
  analysisMonitor:{observations:[{sourceId:'tv',at:10,text:'fixture'}]},customField:{preserve:true}};
async function boot(){
 const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{runScripts:'outside-only',pretendToBeVisual:true,url:'http://127.0.0.1:41829'});
 const w=dom.window;
 try {
  await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('No app:ready')),5000);
    w.tmBridge={isElectron:true,loadDb:async()=>db.load(file),saveDb:data=>db.save(file,data),getDbPath:async()=>file,setWindowTitle(){},ready(){clearTimeout(timer);resolve()}};
    w.fail=reject; w.alert=msg=>reject(Error(msg));
    w.HTMLCanvasElement.prototype.getContext=()=>null;
    w.matchMedia=()=>({matches:false,addEventListener(){}});
    w.eval(fs.readFileSync(path.join(root,'core.js'),'utf8')+'\nwindow.TradixCore=TradixCore;');
    w.eval(fs.readFileSync(path.join(root,'app.js'),'utf8').replace('  bootstrap();','  window.inspectState=()=>state; bootstrap().catch(window.fail);'));
  });
  return JSON.parse(JSON.stringify(w.inspectState()));
 }finally{w.close()}
}
(async()=>{
 fs.writeFileSync(file,JSON.stringify(legacy));
 for(let i=0;i<2;i++){
   const state=await boot();
   for(const k of ['days','customField'])assert.deepEqual(state[k],legacy[k]);
   assert.equal(state.profile.name,'Migration');
   assert.equal(state.workspace.layouts[0].cards[0].id,'x');
   assert.equal(state.analysisMonitor.observations[0].sourceId,'tv');
   assert.ok((await db.save(file,state)).ok);
 }
 console.log('Renderer bootstrap: legacy JSON, migration, restart passed (jsdom)');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
