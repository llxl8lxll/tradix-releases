const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const isNative=!!process.versions.electron;
const logFile=path.join(process.env.TRADIX_LOG_DIR||path.join(process.env.LOCALAPPDATA||os.tmpdir(),'TRADIX','Diagnostics'),'electron-main.log');
function trace(type,detail){
 if(!isNative)return;
 try{
  fs.mkdirSync(path.dirname(logFile),{recursive:true});
  if(fs.existsSync(logFile)&&fs.statSync(logFile).size>2097152)fs.renameSync(logFile,logFile+'.old');
  const msg=String(detail?.stack||detail).replace(/(?:https?|wss?):[^\s]+/gi,'[URL]').replace(/(token|password|apikey)=[^&\s]+/gi,'$1=[hidden]').slice(0,2000);
  fs.appendFileSync(logFile,JSON.stringify({time:new Date().toISOString(),type,msg})+'\n');
 }catch(e){console.error('TRADIX log',e.code)}
}
if(isNative){
 process.on('uncaughtExceptionMonitor',e=>trace('UNCAUGHT_EXCEPTION',e));
 process.on('unhandledRejection',e=>{trace('UNHANDLED_REJECTION',e);console.error(e)});
 process.on('exit',code=>trace('PROCESS_EXIT',code));
 trace('STARTUP',JSON.stringify({electron:process.versions.electron,node:process.versions.node,abi:process.versions.modules,arch:process.arch,platform:process.platform,execPath:process.execPath,cwd:process.cwd()}));
}
const { app, BrowserWindow, ipcMain, Notification } = require('electron');
// Keep the legacy Electron userData folder during the rebrand so existing trader data remains available.
app.setName('TradeModel Pro v9');
const http = require('http');
const https = require('https');



app.setAppUserModelId('com.trademodel.pro.v9');

if(isNative){
 trace('APP_VERSION',app.getVersion());
 app.on('render-process-gone',(_e,_wc,d)=>trace('RENDER_PROCESS_GONE',JSON.stringify(d)));
 app.on('child-process-gone',(_e,d)=>trace('CHILD_PROCESS_GONE',JSON.stringify(d)));
 app.on('web-contents-created',(_e,w)=>{
  w.on('did-fail-load',(_e,code,desc,url)=>{let host='';try{host=new URL(url).hostname}catch{}trace('LOAD_ERROR',host+' '+code+' '+desc)});
  w.on('preload-error',(_e,_p,err)=>trace('PRELOAD_ERROR',err))
 });
 app.on('before-quit',()=>trace('QUIT','requested'));
}
let mainWindow = null;
let server = null;
const gotTheLock = app.requestSingleInstanceLock();

trace('INSTANCE_LOCK',gotTheLock);
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

function getDbPath() {
  return path.join(app.getPath('userData'), 'trademodel_v9_db.json');
}

function startLocalServer() {
  return new Promise((resolve, reject) => {
    server = http.createServer((req, res) => {
      let reqPath;
      try { reqPath = decodeURIComponent((req.url || '/').split('?')[0]); } catch { res.writeHead(400); res.end(); return; }
      if (reqPath === '/') reqPath = '/index.html';
      const relativePath = path.posix.normalize(reqPath.replace(/^\/+/, ''));
      const isRootAsset = ["build-info.js","feeds.js","analytics.js","streams.js","archive.js","lwc.js","market-chart.js","sites.js", "universe.js","layouts.js","platform.js","market-ui.js",'index.html', 'styles.css', 'app.js', 'core.js','monitor.js','chart.umd.js','shell.js','shell.css','free.js','floating.js','terminal.js','terminal.css','assets/tradix-icon.png'].includes(relativePath);
      const isModeImage = /^assets\/mode-[1-3]\.webp$/.test(relativePath);
      if (!isRootAsset && !isModeImage) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const fp = path.join(__dirname, relativePath);
      fs.readFile(fp, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const ext = path.extname(relativePath);
        res.writeHead(200, { 'Cache-Control':'no-store', 'Content-Type': MIME[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        server.listen(0, '127.0.0.1', () => resolve(server.address().port));
      } else {
        reject(err);
      }
    });

    server.listen(41829, '127.0.0.1', () => resolve(server.address().port));
  });
}

const storage = require('./storage');
ipcMain.handle('db:load', () => storage.load(getDbPath()));
ipcMain.handle('db:save', (_,data) => storage.save(getDbPath(),data,fs.promises.writeFile));
ipcMain.on('db:flush', async (event,data) => { event.returnValue = await storage.save(getDbPath(),data); });
ipcMain.on('app:ready', event => {
  if(event.sender===mainWindow?.webContents)trace('RENDERER_READY','app:ready');
  const token=process.env.TRADIX_HEALTH;
  if(event.sender === mainWindow?.webContents && /^[a-f0-9]{32}$/.test(token || '')) {
    fs.writeFileSync(path.join(app.getPath('temp'),'tradix-'+token+'.ready'),require('./package.json').version);
  }
});

ipcMain.handle('db:path', async () => getDbPath());


ipcMain.on('win:minimize', () => { if (mainWindow) mainWindow.minimize(); });
ipcMain.on('win:maximize', () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});
ipcMain.on('win:close', () => { if (mainWindow) mainWindow.close(); });
ipcMain.on('win:set-title', (_event, title) => { if (mainWindow && typeof title === 'string') mainWindow.setTitle('TRADIX'); });

ipcMain.handle('app:notify', async (_evt, title, body) => {
  try {
    if (Notification.isSupported()) {
      new Notification({ title: String(title || 'TradeModel Pro v9'), body: String(body || '') }).show();
    }
  } catch (e) {}
});

ipcMain.handle('ai:gemini', async (_evt, { apiKey, model, payload }) => {
  return new Promise((resolve) => {
    const bodyStr = JSON.stringify(payload);
    const req = https.request({
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': apiKey,
        'Content-Length': Buffer.byteLength(bodyStr)
      }
    }, (res) => {
      let raw = '';
      res.on('data', (chunk) => { raw += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(raw);
          resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ ok: false, status: res.statusCode, error: raw || e.message });
        }
      });
    });
    req.on('error', (err) => resolve({ ok: false, status: 0, error: err.message }));
    req.write(bodyStr);
    req.end();
  });
});

async function createWindow() {
  const port = await startLocalServer();
  mainWindow = new BrowserWindow({
    width: 1480,
    height: 920,
    fullscreen: false,
    resizable: true,
    maximizable: true,
    minWidth: 900,
    minHeight: 680,
    backgroundColor: '#07080d',
    icon: path.join(__dirname, 'assets', 'tradix.ico'),
    frame: false,
    autoHideMenuBar: true,
    title: 'TRADIX',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webviewTag: true
    }
  });

  // Keep the app renderer's observer scheduler alive when the window is minimized or backgrounded.
  try { mainWindow.webContents.setBackgroundThrottling(false); } catch (_) {}
  mainWindow.webContents.on('preload-error',(_e,_path,error)=>console.error('TRADIX preload',error.message));
  mainWindow.loadURL(`http://127.0.0.1:${port}/index.html?build=${require('./package.json').version}`);
  // Start maximized in a normal window, not in exclusive fullscreen.
  // The user can restore it and resize it beside a browser or other apps.
  mainWindow.maximize();

  let htmlFullscreen=false;
  mainWindow.on('enter-html-full-screen',()=>{htmlFullscreen=true});
  mainWindow.on('leave-html-full-screen',()=>{htmlFullscreen=false});
  // F11 optionally toggles fullscreen; Escape exits it. Normal window controls remain available.
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      event.preventDefault();
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    } else if (input.key === 'Escape' && !htmlFullscreen && mainWindow.isFullScreen()) {
      mainWindow.setFullScreen(false);
    }
  });

  // Harden embedded market pages: they are display/observation surfaces, never privileged app contexts.
  mainWindow.webContents.on('will-attach-webview', (event, webPreferences, params) => {
    try {
      const target = new URL(params.src || 'about:blank');
      if (!['http:', 'https:'].includes(target.protocol)) event.preventDefault();
    } catch (_) { event.preventDefault(); }
    delete webPreferences.preload;
    webPreferences.nodeIntegration = false;
    webPreferences.nodeIntegrationInSubFrames = false;
    webPreferences.contextIsolation = true;
    webPreferences.sandbox = true;
    webPreferences.webSecurity = true;
    webPreferences.allowRunningInsecureContent = false;
  });

  // Keep webview popups inside the same webview instead of opening Chrome/Yandex
  mainWindow.webContents.on('did-attach-webview', (_event, webContents) => {
    // Keep background market pages updating while another source or app section is selected.
    // Chromium may still throttle individual sites internally; source freshness is tracked in the renderer.
    try { webContents.setBackgroundThrottling(false); } catch (_) {}
    webContents.setWindowOpenHandler(({ url }) => {
      if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
        webContents.loadURL(url);
      }
      return { action: 'deny' };
    });
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

if (gotTheLock) {
  app.whenReady().then(() => {
    trace('APP_READY',app.getVersion());
    createWindow().catch(e=>{trace('CREATE_WINDOW',e);app.exit(1)});
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('window-all-closed', () => {
  if (server) { try { server.close(); } catch (e) {} }
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('market:read',async(event,url)=>{
 if(event.sender!==mainWindow?.webContents||typeof url!=='string'||url.length>512)throw Error('Market request denied');
 const u=new URL(url);
 const bases=Object.values(require('./feeds').catalog).map(v=>v.base);
 bases.push('https://fapi.binance.com/futures/data/globalLongShortAccountRatio?');
 const extra=Object.values(require('./universe').registry).some(d=>!d.apiKeyRequired&&(u.href===d.lookup||d.name.startsWith('Bybit')&&u.href.startsWith(d.lookup+'&cursor=')&&/^[a-zA-Z0-9_.%~-]+$/.test(u.href.slice(d.lookup.length+8))||d.name==='Deribit'&&['ETH','BTC'].some(sym=>u.href===d.lookup+sym)));
 if(!extra&&!bases.some(base=>u.href.startsWith(base)))throw Error('Unknown provider');
 const response=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw Error('HTTP '+response.status);
 return response.json();
});

ipcMain.handle('market:quote',async(event,name,symbol)=>{
 if(!mainWindow||event.sender!==mainWindow.webContents||event.senderFrame!==event.sender.mainFrame)throw Error('Invalid sender');
 if(typeof symbol!=='string'||!/^[A-Z0-9.^/_:-]{1,40}$/.test(symbol))throw Error('Проверьте символ');
 const provider=require('./universe').registry[name];
 if(!provider?.apiKeyRequired)throw Error('Нет адаптера');
 const env=process.env,headers={};let url=provider.rest;
 if(name==='TwelveData'){
  if(!env.TWELVE_DATA_API_KEY)throw Error('Нет TWELVE_DATA_API_KEY');
  headers.Authorization='apikey '+env.TWELVE_DATA_API_KEY;url+='?symbol='+encodeURIComponent(symbol)
 }else if(name==='Finnhub'){
  if(!env.FINNHUB_API_KEY)throw Error('Нет FINNHUB_API_KEY');
  headers['X-Finnhub-Token']=env.FINNHUB_API_KEY;url+='?symbol='+encodeURIComponent(symbol)
 }else if(name==='Alpaca'){
  if(!env.APCA_API_KEY_ID||!env.APCA_API_SECRET_KEY)throw Error('Нет ключей Alpaca');
  headers['APCA-API-KEY-ID']=env.APCA_API_KEY_ID;headers['APCA-API-SECRET-KEY']=env.APCA_API_SECRET_KEY;
  url+=encodeURIComponent(symbol)+'/trades/latest?feed=iex'
 }else throw Error('Unknown source');
 const res=await fetch(url,{headers,redirect:'error',signal:AbortSignal.timeout(12000)});
 if(!res.ok)throw Error(name+' HTTP '+res.status);
 const d=await res.json();
 const price=Number(d.close??d.c??d.trade?.p),date=d.datetime||d.trade?.t||(d.t&&new Date(d.t*1000).toISOString());
 if(!(price>0&&Number.isFinite(price)&&date))throw Error('Нет котировки для символа');
 return {asset:symbol,quote:d.currency||(name==='Alpaca'?'USD':''),price,date}
});
