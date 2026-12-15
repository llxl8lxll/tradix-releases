const fs=require('fs'),path=require('path'),{JSDOM}=require('jsdom'),{createCanvas}=require('@napi-rs/canvas'),assert=require('assert/strict'),{Worker}=require('worker_threads');
const dir=path.resolve(__dirname,'..'),ipc={},win={webContents:{}};
const electron={app:{setName(){},setAppUserModelId(){},requestSingleInstanceLock(){return false},quit(){},on(){}},ipcMain:{on(){},handle(k,f){ipc[k]=f}}};
const main=fs.readFileSync(dir+'/main.js','utf8');
const serve=new Function('require','__dirname',main+'\nmainWindow=arguments[2];return startLocalServer()');
const sleep=ms=>new Promise(ok=>setTimeout(ok,ms));
async function until(fn,ms=22000){const t=Date.now();while(!fn()){if(Date.now()-t>ms)throw Error('Timeout '+fn.toString());await sleep(200)}}
let w;
(async()=>{
const port=await serve(n=>n==='electron'?electron:require(n.startsWith('.')?dir+'/'+n:n),dir,win);
const dom=await JSDOM.fromURL('http://127.0.0.1:'+port+'/index.html',{runScripts:'dangerously',resources:'usable',pretendToBeVisual:true,beforeParse(v){
 w=v;
 v.tmBridge={isElectron:true,market:url=>ipc['market:read']({sender:win.webContents},url),loadDb:async()=>null,saveDb:async()=>({ok:true}),ready(){v.ready=true},flush(){},setWindowTitle(){},getDbPath:async()=>''};
 v.WebSocket=WebSocket;v.AbortSignal=AbortSignal;v.fetch=fetch;
 v.Worker=class{constructor(){this.worker=new Worker("module=undefined;global.self={postMessage:m=>require('worker_threads').parentPort.postMessage(m)};"+fs.readFileSync(dir+'/analytics.js','utf8')+";require('worker_threads').parentPort.on('message',data=>self.onmessage({data}))",{eval:true});this.worker.on('message',data=>this.onmessage?.({data}));this.worker.on('error',e=>console.log(e.message))}postMessage(d){this.worker.postMessage(d)}terminate(){this.worker.terminate()}};
 v.matchMedia=()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});
 v.ResizeObserver=class{observe(){}disconnect(){}unobserve(){}};
 v.HTMLDialogElement.prototype.showModal=function(){this.open=true};v.HTMLDialogElement.prototype.close=function(){this.open=false};
 v.HTMLElement.prototype.getBoundingClientRect=()=>({width:560,height:300,x:0,y:0,left:0,right:560,top:0,bottom:300});
 v.HTMLCanvasElement.prototype.getContext=function(){
  if(!this.surface||this.surface.width!==this.width||this.surface.height!==this.height)this.surface=createCanvas(this.width||1,this.height||1);
  return this.surface.getContext('2d')
 };
 
 v.document.addEventListener('readystatechange',()=>v.document.querySelectorAll('webview').forEach(n=>n.getURL=()=>{throw Error('not ready')}));
}});
const q=s=>w.document.querySelector(s),qa=s=>Array.from(w.document.querySelectorAll(s));
await until(()=>w.ready);
console.log('ready',w.TRADIX_BUILD,qa('#navTabs [data-section]').map(b=>b.dataset.section));
w.HTMLElement.prototype.getURL=function(){throw Error('webview not ready')};q('#navTabs [data-section=analysis]').click();q('[data-desk=legacy]').click();
qa('.browser-site-tab')[1].click();assert.equal(qa('.browser-site-tab')[1].classList.contains('active'),true);
const url=q('#wvUrlInput');url.value='https://example.org/';url.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter'}));
q('#btnBrowserFullscreen').click();assert.ok(q('.webview-fullscreen'));q('#btnBrowserFullscreen').click();assert.ok(!q('.webview-fullscreen'));
const selected=q('.analysis-source-view.active');
assert.equal(selected.getAttribute('src'),'https://example.org/');
q('#navTabs [data-section=journal]').click();q('#navTabs [data-section=analysis]').click();q('[data-desk=legacy]').click();
assert.equal(q('.analysis-source-view.active'),selected);
q('#navTabs [data-section=analysis]').click();q('.analysisDesk aside button:last-child').click();
console.log('library',q('[data-ws-library-group="Рынки"]')?.open,qa('[data-ws-add^=mx_value_]').length);
q('[data-ws-add=mx_chart]').click();
await until(()=>q('.mx pre')?.textContent.includes('SMA'));
const status=()=>q('.mx').innerText||q('.mx').textContent;
console.log(status().slice(-250));
const image=()=>qa('.mx canvas').map(n=>n.surface?.toBuffer('image/png')).filter(Boolean);
const before=Buffer.concat(image());assert.ok(before.length>0);
await until(()=>status().includes('WS ·'));
await sleep(4800);
assert.ok(!before.equals(Buffer.concat(image())));console.log('canvas',before.length,'changed',!before.equals(Buffer.concat(image())),status().slice(-220));
console.log('diagnostics',w.TDLog.report().errors.slice(0,3));
q('#navTabs [data-section=analysis]').click();q('.analysisDesk aside button:last-child').click();q('[data-ws-add=mx_strategy]').click();
await until(()=>qa('.mx pre').some(n=>n.textContent.includes('просадка')));
console.log('multiple charts',qa('.mx canvas').length,'streams',w.Streams.pool.size);
const set=(label,tag,val)=>{
 const node=qa('.mx')[0];const inp=Array.from(node.querySelectorAll('label')).find(l=>l.textContent.startsWith(label+' ')).querySelector(tag);
 inp.value=val;inp.dispatchEvent(new w.Event('change',{bubbles:true}))
};
set('Актив','input','ETH');await until(()=>status().includes('ETH/USDT')&&status().includes('SMA '));
set('Биржа','select','Bybit');await until(()=>status().includes('Bybit')&&status().includes('ETH/USDT')&&status().includes('SMA '));
set('Мин','input','5');await until(()=>status().includes('WS ·')&&status().includes('SMA '),35000);
console.log('SWITCH',status().slice(-180));
q('#btnOpenWorkspace').click();q('#wsBlankLayout').click();
for(const t of qa('[data-ws-add^=mx_value_]').map(b=>b.dataset.wsAdd))q('[data-ws-add='+t+']').click();
await until(()=>qa('.mx pre').filter(n=>n.textContent.includes(' = ')).length===24,40000);
console.log('24 VALUES',qa('.mx pre').map(n=>n.textContent).join(' '));
for(const t of ['mx_flow','mx_depth'])q('[data-ws-add='+t+']').click();
await until(()=>qa('.mx pre').some(n=>n.textContent.includes('Footprint'))&&qa('.mx pre').some(n=>n.textContent.includes('Спред')),30000);
await until(()=>qa('.mx').at(-1).textContent.includes('WS ·'),20000);
console.log('BOOK WS',qa('.mx').at(-1).textContent.slice(0,170));
console.log('FLOW',qa('.mx pre').at(-2).textContent.slice(0,105),'DEPTH',qa('.mx pre').at(-1).textContent.slice(0,80));
assert.ok(!qa('.mx pre').slice(0,24).some(n=>n.textContent.includes('—')));for(const [width,height] of [[500,96],[600,180]]){
 const cv=qa('.mx canvas').find(n=>n.width===width&&n.height===height);
 assert.ok(cv.getContext('2d').getImageData(0,0,width,height).data.some((v,i)=>i%4===3&&v>0))
}
assert.ok(!w.TDLog.report().errors.some(e=>e.area==='JavaScript'),JSON.stringify(w.TDLog.report().errors));
q('#tdDiag').click();assert(q('dialog[open]'));console.log('PASS')
})().then(()=>process.exit(0),e=>{console.log(e.stack.slice(0,440),w?.TDLog?.report().errors.slice(0,3));process.exit(1)})
