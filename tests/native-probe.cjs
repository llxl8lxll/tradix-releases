const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'native-'));
const clean=path.join(dir,'clean.cjs');
fs.writeFileSync(clean,`const f=require('node:fs'),mark=s=>f.appendFileSync(process.env.MARK,s+'\\n');
mark('entry');const {app,BrowserWindow}=require('electron');
app.whenReady().then(async()=>{mark('ready');const w=new BrowserWindow({webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false}});
await w.loadURL('data:text/html,<button>TRADIX</button>');mark('window');app.quit()}).catch(e=>{mark(e.message);app.exit(2)})`);
const log={host:[process.version,os.release(),os.arch()],runAsNode:!!process.env.ELECTRON_RUN_AS_NODE,results:[]};
const exe=require('electron');
function probe(exe,label,args,node=false){
 const folder=path.join(dir,label);fs.mkdirSync(folder);
 const env={...process.env,APPDATA:folder,LOCALAPPDATA:folder,MARK:path.join(folder,'marker'),TRADIX_LOG_DIR:folder,ELECTRON_ENABLE_LOGGING:'1',ELECTRON_ENABLE_STACK_DUMPING:'1'};
 delete env.NODE_OPTIONS;delete env.NODE_PATH;delete env.ELECTRON_RUN_AS_NODE;if(node)env.ELECTRON_RUN_AS_NODE='1';
 if(!node)args.push('--user-data-dir='+folder,'--enable-logging=stderr');
 const p=cp.spawnSync(exe,args,{cwd:folder,env,encoding:'utf8',timeout:18000,windowsHide:true});
 const read=n=>fs.existsSync(path.join(folder,n))?fs.readFileSync(path.join(folder,n),'utf8'):'';
 const record={label,exit:p.status,error:p.error?.code,stdout:p.stdout?.slice(0,250),stderr:p.stderr?.slice(0,2000),marker:read('marker'),main:read('electron-main.log').slice(0,700)};
 console.log(record);log.results.push(record);fs.writeFileSync('native-result.json',JSON.stringify(log,null,2))
}
for(const [id,file] of [['project',exe],...process.argv.slice(2).map((x,i)=>['alt'+i,path.resolve(x)])]){
 console.log(file,fs.readFileSync(path.join(path.dirname(file),'version'),'utf8'));
 probe(file,id+'Node',['-p','JSON.stringify([process.versions.electron,process.versions.node,process.versions.modules])'],true);
 probe(file,id+'Version',['--version']);probe(file,id+'Window',[clean])
}
probe(exe,'tradix',[process.cwd()]);
if(!log.results.find(r=>r.label==='projectWindow'&&r.exit===0&&r.marker.includes('window')))process.exitCode=1;
