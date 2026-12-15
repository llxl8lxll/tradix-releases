'use strict';
const fs=require('fs'), path=require('path'), os=require('os'), vm=require('vm');
const assert=require('node:assert/strict'), crypto=require('crypto');
const {EventEmitter}=require('events');
const home=fs.mkdtempSync(path.join(os.tmpdir(),'tradix-ci-'));
const source=path.resolve(__dirname,'../launcher/main.js');
const req=require('module').createRequire(source);
const handlers={};
const app={getPath:key=>path.join(home,key),whenReady:()=>({then(){}}),on(){}};
const electron={app,ipcMain:{handle:(key,fn)=>handlers[key]=fn}};
const file=path.join(home,'Programs','TRADIX','TRADIX.exe');
const db=path.join(home,'appData','TradeModel Pro v9','trademodel_v9_db.json');
const profile=JSON.stringify({days:[{entries:[{id:'old',stake:10}]}],workspace:{layouts:[{cards:[]}]}});
const bytes=Buffer.from('installer fixture');
let mode,installed=0;
function spawn(exe,args,options){
  const child=new EventEmitter();
  child.unref=()=>{};
  if(exe===file){
    if(mode==='crash') setImmediate(()=>child.emit('exit',1));
    else fs.writeFileSync(path.join(app.getPath('temp'),'tradix-'+options.env.TRADIX_HEALTH+'.ready'),'0.8.0');
  }else{
    installed++;
    assert.deepEqual([...args],['/S','/D='+path.dirname(file)]);
    fs.writeFileSync(file,'0.8.0');
    if(mode!=='ok') fs.writeFileSync(db,'damaged');
    setImmediate(()=>child.emit('close',mode==='installer'?5:0));
  }
  return child;
}
async function run(){
  for(const key of ['temp','userData','documents'])fs.mkdirSync(app.getPath(key));
  for(const f of [db,file])fs.mkdirSync(path.dirname(f),{recursive:true});
  fs.writeFileSync(db,profile);fs.writeFileSync(file,'0.7.4');
  const context={require:k=>k==='electron'?electron:k==='child_process'?{spawn}:k==='os'?{tmpdir:()=>app.getPath('temp')}:req(k),
    process:{platform:'test',env:{LOCALAPPDATA:home}},URL,console,setTimeout,setInterval,clearTimeout,clearInterval,
    release:()=>({tag_name:'v0.8.0',assets:[{name:'TRADIX Setup.exe',digest:'sha256:'+crypto.createHash('sha256').update(bytes).digest('hex')}]}),
    fixture:async(_,target)=>fs.writeFileSync(target,mode==='digest'?'altered':bytes)};
  vm.runInNewContext(fs.readFileSync(source,'utf8')+'\nlatestRelease=release; download=fixture;',context);
  for(mode of ['digest','installer','crash','ok']){
    const task=handlers['launcher:install']();
    if(mode==='ok') assert.ok((await task).launched);
    else await assert.rejects(task,mode==='digest'?/Контрольная сумма/:/Профиль восстановлен/);
    if(mode==='digest')assert.equal(installed,0);
    assert.equal(fs.readFileSync(file,'utf8'),mode==='ok'?'0.8.0':'0.7.4');
    assert.equal(fs.readFileSync(db,'utf8'),profile);
    console.log('Update handler with simulated network and processes:',mode,'passed');
  }
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(home,{recursive:true,force:true}));
