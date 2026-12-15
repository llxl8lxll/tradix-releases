'use strict';
const {JSDOM}=require('jsdom'),assert=require('node:assert/strict');
const fs=require('fs'),path=require('path'),db=require('../storage');
const root=path.resolve(__dirname,'..');
const dir=fs.mkdtempSync(path.join(require('os').tmpdir(),'tradix-db-'));
const file=path.join(dir,'trademodel_v9_db.json');
const legacy={"activeTab":"dashboard","params":{"initialBalance":100,"dailyPct":0.302170688,"planDays":31,"startDate":"","payoutPct":0.92,"totalFunds":"","supportActive":false,"stopLossStreak":2,"stopLossDailyPct":0.2,"targetDealsPerDay":3,"lockOnStopLoss":true},"ui":{"theme":"darkpro","density":"standard","chartMode":"balance","journalMode":"pj","analysisSite":"tv","analysisUrl":"https://www.tradingview.com/chart/","analysisFullscreen":false,"winNotifications":false},"analysisMonitor":{"observations":[],"lastFingerprint":"","selectedSymbol":"","sourceScope":"all","comparisonSymbols":[],"comparisonSets":[],"activeComparisonSetId":"","priceSnapshots":[]},"modeParams":{"pj":{"initialBalance":100,"totalFunds":"","supportActive":false},"tj":{"initialBalance":0,"totalFunds":"","supportActive":false},"tjplus":{"initialBalance":0,"totalFunds":"","supportActive":false}},"profile":{"traderName":"Трейдер","avatarDataUrl":"","mainSession":"Европа, США","sessions":["Европа","США"],"mainRule":"3 сделки, без догона","checklist":[true,true,true,true]},"levels":[{"name":"Начинающий","minBal":0,"maxStake":500},{"name":"Про","minBal":100,"maxStake":1000},{"name":"Мастер","minBal":1000,"maxStake":2000},{"name":"Гуру","minBal":10000,"maxStake":3000},{"name":"VIP","minBal":10000,"maxStake":5000},{"name":"VIP Elite","minBal":100000,"maxStake":20000}],"rules":["Не более 3 сделок в день (ни на кураже, ни в минус)","Стоп-лосс дня: 2 минуса подряд или -20% — сразу закрыть терминал","Ставка строго по «Живому плану» (без догона и мартингейла)","Вход только по торговому плану (без эмоций и чужих сигналов)","Не торговать за ±15 минут до и после важных новостей","Не входить при тильте, усталости или отвлечении","Проверять % выплаты и спред до открытия сделки","Фиксировать причину входа, эмоцию и вывод сессии в журнале"],"lists":{"reasons":["Отскок от уровня","Пробой уровня","По плану","Тренд","Откат","Отыгрыш минуса","Азарт"],"emotions":["Спокойствие","Уверенность","Азарт","Спешка","Стресс","Усталость"],"assets":["EUR/USD","GBP/USD","USD/JPY","EUR/JPY","AUD/USD","USD/CAD","BTC/USDT","ETH/USDT","XAU/USD","GBP/JPY"],"durations":[{"label":"5 сек","sec":5},{"label":"15 сек","sec":15},{"label":"30 сек","sec":30},{"label":"1 мин","sec":60},{"label":"3 мин","sec":180},{"label":"5 мин","sec":300},{"label":"15 мин","sec":900},{"label":"30 мин","sec":1800},{"label":"1 час","sec":3600},{"label":"4 часа","sec":14400}]},"days":[{"id":"day_1","date":"2026-12-15","targetSlots":3,"expanded":false,"sessionSummary":"","dayRating":5,"entries":[]},{"id":"day_1797296980952","date":"2026-01-01","targetSlots":3,"expanded":true,"sessionSummary":"","dayRating":5,"entries":[{"id":"old1","asset":"EUR/USD","stake":10,"result":"+","pnlOverride":8,"entryTime":"12:00"}]}],"calcInputs":{"planDealNum":10,"actualBalance":100,"lossBefore":100,"lossAmount":10,"stressWinrate":70},"ai":{"apiKey":"","model":"gemini-flash-latest","webSearch":true,"history":[]},"statsFilter":{"period":"Всё время","refDate":"2026-12-15","fromDate":"2026-12-15","toDate":"2026-12-15","calMonth":"","asset":"Все","reason":"Все","emotion":"Все"},"modules":{"tab_dashboard":true,"tab_journal":true,"tab_plan":true,"tab_liveplan":true,"tab_tracker":true,"tab_calc":true,"tab_stats":true,"tab_charts":true,"tab_analysis":false,"tab_ai":true,"tab_diary":true,"tab_settings":true,"mod_dash_nextday":true,"mod_dash_quickentry":true,"mod_dash_timer":true,"mod_dash_checklist":true,"mod_dash_status":true,"mod_dash_planvsfact":true,"mod_dash_level":true,"mod_dash_safety":true,"mod_dash_insights":true,"mod_jrn_stats":true,"mod_jrn_stoploss":true,"mod_jrn_search":true,"mod_calc_plan":true,"mod_calc_loss":true,"mod_calc_save":true,"mod_calc_stress":true,"mod_stat_hero5":true,"mod_stat_equity_mini":true,"mod_stat_reasons_emo":true,"mod_stat_month_cmp":true,"mod_stat_violations":true,"mod_stat_bestworst":true,"mod_stat_assets_bar":true,"mod_stat_calendar":true,"mod_stat_detail":true,"mod_stat_recs":true,"mod_stat_breakdowns":true,"mod_chart_equity":true,"mod_chart_winperf":true,"mod_chart_avgpl":true,"mod_chart_daily":true,"mod_chart_dev":true,"mod_chart_dd":true,"mod_header_profile":true,"mod_plan_chart":true,"mod_plan_table":true,"mod_set_sync":true},"workspace":{"active":"main","appName":"TRADIX","blankMode":false,"showBrand":true,"showProfile":true,"showBalance":true,"showNav":true,"layouts":[{"id":"main","name":"Основное","cards":[{"id":"balance","type":"balance","size":"large"},{"id":"today","type":"today","size":"medium"},{"id":"journal","type":"journal","size":"medium"},{"id":"quick","type":"quick","size":"small"}]}]},"meta":{"savedAt":1797296980952}};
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
   for (const key of ["workspace","profile","params","modules","calcInputs","analysisMonitor"])assert.deepEqual(state[key],legacy[key],key);
   assert.ok((await db.save(file,state)).ok);
 }
 console.log('Renderer bootstrap: legacy JSON, migration, restart passed (jsdom)');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
