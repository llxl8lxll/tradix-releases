'use strict';
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const root=path.resolve(__dirname,'..');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'tradix-ui-'));
const dest=path.join(root,'native-artifacts',process.argv[2]?'packaged':'source');
fs.mkdirSync(dest,{recursive:true});
const env={...process.env,APPDATA:temp,LOCALAPPDATA:temp,TRADIX_LOG_DIR:dest,ELECTRON_ENABLE_LOGGING:'1'};
delete env.ELECTRON_RUN_AS_NODE;delete env.NODE_OPTIONS;delete env.NODE_PATH;
const exe=process.argv[2]?path.resolve(process.argv[2]):process.env.TRADIX_TEST_RUNTIME||require('electron');
const child=spawn(exe,[...process.argv[2]?[]:[root],'--user-data-dir='+temp,'--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--enable-logging=stderr'],{cwd:root,env});
let stderr='',browser,page,failed;
child.stderr.on('data',d=>{stderr=(stderr+d).slice(-60000)});
child.stdout.resume();
child.on('error',e=>failed=e);
const watchdog=setTimeout(()=>{child.kill();process.exit(2)},330000);
async function until(fn){
 for(let i=0;i<200;i++){
  if(failed)throw failed;
  if(child.exitCode!==null)throw Error('Native exit '+child.exitCode+' '+stderr.slice(-900));
  const v=fn();if(v)return v;await sleep(150)
 }
 throw Error('Native readiness timeout '+stderr.slice(-600))
}
async function run(){
 const ws=await until(()=>stderr.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:\d+\/devtools\/browser\/[\w-]+)/)?.[1]);
 browser=await chromium.connectOverCDP(ws,{timeout:12000});
 page=await until(()=>browser.contexts().flatMap(c=>c.pages()).find(p=>/^http:\/\/127\.0\.0\.1:\d+\/index\.html/.test(p.url())));
 page.setDefaultTimeout(15000);
 page.on('pageerror',e=>console.error('Renderer',e.message));
 await page.locator('#modeChooser [data-jm=tj]').click();
 assert.ok(await page.evaluate(()=>window.tmBridge?.isElectron&&!window.require));
 const nav=page.locator('#navTabs [data-section=analysis]').first();
 await nav.click();
 const rail=page.locator('.analysisDesk aside');
 await rail.locator('[data-desk=mx_site]').click();
 const address=page.locator('.deskViews .siteTools input').first();
 const click=text=>page.locator('.deskViews').getByText(text,{exact:true}).first().click();
 for(const url of ['https://example.org/','https://example.com/']){
  await address.fill(url);await click('Добавить сайт');
  await page.waitForFunction(u=>{
   const v=document.querySelector('.deskViews webview[data-ready=yes]:not([style*="display: none"])');
   return v?.getURL()===u&&!v.isLoading()&&v.getTitle().includes('Example Domain')
  },url,{timeout:25000})
 }
 await click('example.org');assert.equal(await address.inputValue(),'https://example.org/');
 await page.screenshot({path:path.join(dest,'browser.png')});
 await click('×');await click('×');
 console.log('Native webview loaded and switched');
 await rail.locator('[data-desk=mx_chart]').click();
 await require('./window-actions.cjs')(page,dest);
 console.log('Native checks passed')
}
run().catch(async e=>{
 console.error(e);process.exitCode=1;
 if(page)await page.screenshot({path:path.join(dest,'failure.png'),timeout:3000}).catch(()=>{})
}).finally(async()=>{
 fs.writeFileSync(path.join(dest,'stderr.log'),'exit='+child.exitCode+'\n'+stderr);
 if(browser)await browser.close().catch(()=>{});
 if(child.exitCode===null)child.kill();
 clearTimeout(watchdog)
});
