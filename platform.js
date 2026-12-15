'use strict';
window.TradixPlatform={
 quote:window.tmBridge?.quote?(name,symbol)=>window.tmBridge.quote(name,symbol):null,
 desktop:!!window.tmBridge?.isElectron,
 request:window.tmBridge?.market?async url=>{
  const key='REST '+new URL(url).hostname,start=Date.now();
  try{const result=await window.tmBridge.market(url);window.TDLog.event(key,'ответ',Date.now()-start,true);return result}
  catch(e){window.TDLog.event(key,'ошибка');window.TDLog.error(/HTTP /.test(e.message)?'API':'IPC / сеть',e);throw e}
 }:null,
 notify(title,text){return window.tmBridge?.notify?.(title,text)},
 open(url){return window.open(url,'_blank','noopener,noreferrer')}
};

window.TDLog=(()=>{
 const sources=new Map(),errors=[];
 function error(area,e){
  const detail=String(e?.message||e||'Ошибка').replace(/(?:https?|wss?):[^\s]+/gi,'[URL]').replace(/(?:apikey|token|password)=[^&\s]*/gi,'[скрыто]').slice(0,220);
  errors.unshift({time:new Date().toISOString(),area,detail});
  if(errors.length>100)errors.pop()
 }
 function event(key,status,delay,received=false){
  const row=sources.get(key)||{source:key,messages:0};
  row.status=status;
  if(received){row.messages++;row.last=new Date().toISOString();row.ms=Number.isFinite(delay)?delay:null}
  sources.delete(key);sources.set(key,row);if(sources.size>100)sources.delete(sources.keys().next().value)
 }
 function report(){
  return {build:window.TRADIX_BUILD,platform:window.TradixPlatform.desktop?'Electron':'Web',timestamp:new Date().toISOString(),
   modules:['Feeds','Analytics','LightweightCharts','MarketChart','TradixMarkets','TradixSites','Streams'].filter(n=>!!window[n]),
   activeREST:[...(window.Feeds?.registry.keys()||[])],sockets:window.Streams?.pool.size||0,
   sources:[...sources.values()],errors}
 }
 window.addEventListener('error',e=>error('JavaScript',e.message||e.target?.tagName),true);
 window.addEventListener('unhandledrejection',e=>error('Promise',e.reason));
 window.addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('tdDiag');if(!btn)return;
  const dialog=document.createElement('dialog');dialog.style='width:min(850px,90vw);background:#191c24;color:#ddd;border:1px solid #555;padding:18px;max-height:85vh';
  dialog.innerHTML='<b>Диагностика TRADIX</b> <button class="btn btn-sm">Экспорт JSON</button> <button class="btn btn-sm">Закрыть</button><p>REST — время запроса, WS — возраст события при получении, мс. История текущего запуска. Время UTC.</p><pre style="white-space:pre-wrap;overflow:auto;max-height:65vh"></pre>';
  document.body.append(dialog);
  const [download,close]=dialog.querySelectorAll('button');
  const refresh=()=>dialog.querySelector('pre').textContent=JSON.stringify(report(),null,2);
  let timer;
  btn.onclick=()=>{refresh();dialog.showModal();timer=setInterval(refresh,1000)};
  close.onclick=()=>dialog.close();dialog.onclose=()=>clearInterval(timer);
  download.onclick=()=>{
   const a=document.createElement('a');a.download='TRADIX-diagnostics.json';
   a.href=URL.createObjectURL(new Blob([JSON.stringify(report(),null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  }
 });
 return {error,event,report}
})();
window.addEventListener('tradix-ipc-error',e=>window.TDLog.error('IPC',e.detail));
