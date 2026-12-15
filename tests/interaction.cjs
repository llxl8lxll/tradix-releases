setTimeout(()=>process.exit(2),150000);
const {webkit}=require('playwright-core'),fs=require('fs'),path=require('path');
const dir=path.resolve(__dirname,'..'),ipc={},win={webContents:{}};
const electron={app:{setName(){},setAppUserModelId(){},requestSingleInstanceLock(){return false},quit(){},on(){}},ipcMain:{on(){},handle(k,f){ipc[k]=f}}};
const main=fs.readFileSync(dir+'/main.js','utf8');
const serve=new Function('require','__dirname',main+'\nmainWindow=arguments[2];return startLocalServer()');
(async()=>{
const port=await serve(n=>n==='electron'?electron:require(n.startsWith('.')?dir+'/'+n:n),dir,win);
console.log('PORT',port);const browser=await webkit.launch();
try{
 console.log('BROWSER');const page=await browser.newPage({viewport:{width:1500,height:920}});
 page.setDefaultTimeout(13000);
 page.on('pageerror',e=>console.log('PAGE',e.stack?.slice(0,380)));
 page.on('console',m=>{if(m.type()==='error')console.log('ERROR',m.text().slice(0,130))});
 await page.exposeFunction('market',url=>ipc['market:read']({sender:win.webContents},url));
 await page.addInitScript(()=>{
 window.tmBridge={isElectron:true,market:url=>window.market(url),loadDb:async()=>null,saveDb:async()=>({ok:true}),ready(){window.testReady=true},flush(){},setWindowTitle(){},getDbPath:async()=>''};

 });
 console.log('GOTO');await page.goto('http://127.0.0.1:'+port+'/index.html');
 await page.waitForFunction(()=>window.testReady,null,{timeout:15000});
 await page.locator('#modeChooser [data-jm=tj]').click();console.log('Ready',await page.locator('#navTabs').innerText());
 await page.locator('#navTabs [data-section=analysis]').first().click();

 await require('./window-actions.cjs')(page);
}finally{await browser.close()}
process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})
