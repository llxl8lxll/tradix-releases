'use strict';
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&document.fullscreenElement){
  event.preventDefault();
  document.exitFullscreen().catch(e=>window.TDLog?.error('fullscreen',e))
 }
},true);
window.TradixMarkets=(()=>{
 const F=window.Feeds,A=window.Analytics,S=window.Streams,db=window.MarketArchive;
 const singles=['SMA','EMA','WMA','MACD','SIGNAL','ATR','ADX','RSI','OBV','VWAP','BB_UP','BB_LOW','STOCH','MOMENTUM','SUPPORT','RESISTANCE','VOL_Z','VOLATILITY','CCI','ROC','WILLIAMS','DELTA','CVD','VOLUME','TENKAN','KIJUN','SPAN_A','SPAN_B','SUPERTREND','STOCH_D','CHANGE'];
 const names={...Object.fromEntries(singles.map(k=>['mx_value_'+k,k])),mx_search:'Поиск по рынкам',mx_spread:'Сравнение бирж',mx_sessions:'Рыночные сессии',mx_metric:'Формула',mx_site:'Браузер · вкладки',mx_chart:'График и индикаторы',mx_strategy:'Стратегия и повтор',mx_depth:'Стакан и ликвидность',mx_flow:'Лента и профиль',mx_futures:'Binance · фьючерсы',mx_liq:'Bybit · ликвидации',mx_catalog:'Источники и кеш'};
 const widgets=Object.entries(names).map(([type,title])=>({type,title,category:type.startsWith('mx_value_')?'Показатели':'Рынки',size:'large'}));
 const cleanups=[],computed=new WeakMap();
 function metricData(rows,c){
  let group=computed.get(rows);
  if(!group){group=new Map();computed.set(rows,group)}
  const key=c.minutes+':'+c.period;
  if(!group.has(key))group.set(key,A.evaluate(rows,[],c,Date.now()/1000,false)[0]);
  return group.get(key)
 }
 if(window.TradixPlatform?.request)F.setTransport(window.TradixPlatform.request);
 function stop(){while(cleanups.length)cleanups.pop()()}
 function mount(root,layout,ws,save,repaint){
  stop();
  for(const el of root.querySelectorAll('[data-mx]')){
   const card=layout.cards.find(x=>x.id===el.dataset.mx);
   if(card)try{setup(el,card,layout,ws,save,repaint)}catch(e){window.TDLog?.error(card.type,e);el.textContent='Ошибка '+card.type+' · '+e.message}
  }
 }
 const fmt=x=>Number.isFinite(x)?Number(x.toPrecision(8)).toString():'—';
 const clock=t=>new Date(t).toLocaleTimeString();
 function setup(el,card,layout,ws,save,repaint){
  const type=card.type.startsWith('mx_value_')?'mx_metric':card.type,chart=['mx_chart','mx_strategy'].includes(type),flow=type==='mx_flow',depth=type==='mx_depth';
  const c=card.market||={source:'Binance',asset:'BTC',minutes:15,seconds:10,period:14,style:'Candlestick',indicators:'SMA EMA',expression:'CLOSE > SMA AND RSI < 70',other:'',otherAsset:'BTC',otherMinutes:15,group:'',tool:''};
  if(type==='mx_site')return window.TradixSites(el,c,save);
  c.fee??=0;c.slip??=0;
  const disabled=ws.disabledMarkets||=[];
  let live=true;
  cleanups.push(()=>live=false);
  function add(tag,text,parent=el){
   const node=document.createElement(tag);parent.append(node);if(text!=null)node.textContent=text;return node
  }
  const controls=add('div');controls.style='display:flex;gap:4px;flex-wrap:wrap;align-items:center';
  function button(label,fn,parent=controls){const b=add('button',label,parent);b.className='btn btn-sm';b.onclick=fn;return b}
  function field(k,title,values){
   const label=add('label',title+' ',controls);
   const input=add(values?'select':'input',null,label);
   if(values)for(const v of values)input.add(new Option(v||'—',v));
   input.dataset.field=k;input.value=c[k]??'';input.className='input';input.style='width:'+(['expression','indicators'].includes(k)?230:90)+'px;padding:3px;height:27px';
   input.onchange=()=>{
    let value=input.value.trim();
    if(typeof c[k]==='number'){
     value=Number(value);
     if(['fee','slip'].includes(k)){if(!Number.isFinite(value)||value<0||value>=10000){input.value=c[k];return}}else if(!Number.isInteger(value)||value<(k==='minutes'||k==='otherMinutes'?1:2)||value>(k==='period'?500:1440)){input.value=c[k];return}
    }
    if(['asset','otherAsset','indicators','expression'].includes(k))value=value.toUpperCase();
    if(['asset','otherAsset'].includes(k)&&!/^[A-Z0-9]{1,15}$/.test(value)){input.value=c[k];return}
    if(['source','asset','minutes'].includes(k)){
     for(const row of layout.cards){
      const m=row.market;
      if(m&&(m===c||c.group&&m.group===c.group)){m[k]=value;if(k==='source')delete m.quote;m.lines=[];m.verticals=[];delete m.alertAt}
     }
    }
    c[k]=value;repaint()
   };
  }
  if(type==='mx_sessions'){
   const zones=[['Токио','Asia/Tokyo',9,18],['Лондон','Europe/London',8,17],['Нью-Йорк','America/New_York',8,17],['Сидней','Australia/Sydney',8,17]];
   const info=add('pre');
   function tick(){
    const open=[];
    info.textContent=zones.map(([city,zone,from,to])=>{
     const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{weekday:'short',timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
     const active=!['Sat','Sun'].includes(parts.weekday)&&+parts.hour>=from&&+parts.hour<to;
     if(active)open.push(city);
     return city+' '+parts.hour+':'+parts.minute+' · '+from+'–'+to+(active?' ●':'')
    }).join('\n')+'\nПересечение: '+(open.length>1?open.join(' + '):'—')+'\nОриентир Forex, местное время, без праздников'
   }
   tick();const timer=setInterval(tick,30000);cleanups.push(()=>clearInterval(timer));return
  }
  if(type==='mx_search'){
   const U=window.Universe;
   c.venue??='';field('venue','Источник',['',...Object.keys(U.registry)]);
   c.category??='';field('category','Рынок',['',...new Set(Object.values(U.registry).map(r=>r.market))]);
   const term=add('input',null,controls);term.className='input';term.placeholder='BTC, XAU, EUR/USD…';term.value=c.search||'';
   if(U.registry[c.venue]?.apiKeyRequired)add('span','Ключ задаётся в окружении основного процесса',controls);
   const results=add('div');
   let generation=0;const watching=new Set();cleanups.push(()=>{for(const off of watching)off()});
   button('Искать',()=>{
    const query=c.search=term.value.trim().toUpperCase();save();const id=++generation;
    for(const off of watching)off();watching.clear();results.replaceChildren();
    for(const name of Object.keys(U.registry)){
     if(c.category&&U.registry[name].market!==c.category||disabled.includes(name)||c.venue&&name!==c.venue||!c.venue&&U.registry[name].apiKeyRequired)continue;
     const panel=add('details',null,results),title=add('summary',name+' …',panel);
     U.load(name,F.request,query,window.TradixPlatform?.quote).then(list=>{
      if(!live||id!==generation)return;
      const rows=list.filter(x=>U.registry[name].apiKeyRequired||(x.asset+'/'+x.quote).toUpperCase().replaceAll('/','').includes(query.replaceAll('/','')));
      title.textContent=name+' · '+rows.length+(U.registry[name].catalogOnly?' · каталог':'');panel.open=!!query;
      let offset=0;
      function page(){
       for(const r of rows.slice(offset,offset+30)){
        const line=add('div',r.asset+(r.quote?' / '+r.quote:'')+' ',panel);
        if(name==='Deribit'){
         const value=add('span','Mark '+fmt(r.price)+' · '+r.date+' · OI '+fmt(r.oi),line);
         let off;
         const toggle=button('Поток',()=>{
          if(off){off();watching.delete(off);off=null;toggle.textContent='Поток';return}
          toggle.textContent='Остановить';
          off=S.derivative(r.asset,t=>value.textContent='Mark '+fmt(t.price)+' · '+clock(t.time)+' · OI '+fmt(t.oi));
          watching.add(off)
         },line)
        }else if(F.catalog[name]&&/^[A-Z0-9]{2,14}$/.test(r.asset)&&/^[A-Z0-9]{2,10}$/.test(r.quote)){
         button('График',()=>{
          layout.cards.push({id:'mx_'+Date.now(),type:'mx_chart',title:r.asset+'/'+r.quote+' · '+name,size:'large',market:{...c,source:name,asset:r.asset,quote:r.quote,lines:[],group:''}});repaint()
         },line)
        }else if(r.date)line.append((name==='Deribit'?'Mark ':'')+fmt(r.price)+' · '+r.date+(r.oi!=null?' · OI '+r.oi:''))
       }
       offset+=30;
       if(offset<rows.length){const next=button('Ещё',()=>{next.remove();page()},panel)}
      }
      page()
     }).catch(e=>title.textContent=name+' · '+(e.message))
    }
   });return
  }
  if(type==='mx_spread'){
   field('asset','Актив');c.currency??='USDT';field('currency','Котировка',['USD','USDT']);
   const points=new Map(),label=add('pre');
   for(const [source,d] of Object.entries(F.catalog)){
    if(disabled.includes(source)||d.market!=='Спот'||d.quote!==c.currency)continue;
    const config={source,asset:c.asset,quote:d.quote,seconds:5};
    const line=add('div',source+' …');
    const record=r=>{if(!r||points.get(source)?.time>r.time)return;points.set(source,{...config,...r,market:d.market});line.textContent=source+' '+r.price+' · '+clock(r.time)};
    cleanups.push(S.trades(config,record),F.subscribe(config,'trades',p=>{if(!p.error)record(p.rows.at(-1));else if(!points.has(source))line.textContent=source+' '+p.error}))
   }
   const timer=setInterval(()=>{const v=window.Universe.aggregate([...points.values()]);label.textContent=v?'Среднее '+fmt(v.mean)+' · max − min '+fmt(v.spread)+' · бирж '+v.count:'Нужны ≥2 сделки разных бирж за 15 с'},1000);
   cleanups.push(()=>clearInterval(timer));return
  }
  if(type==='mx_catalog'){
   for(const [name,desc] of Object.values(window.Universe.registry).filter(d=>!d.adapter).map(d=>[d.name,d.market+(d.catalogOnly?' · только каталог API':'')+(d.apiKeyRequired?' · ключ в основном процессе':'')])){
    const line=add('div',name+' · '+desc+' · по запросу ');
    button(disabled.includes(name)?'Включить':'Отключить',()=>{ws.disabledMarkets=disabled.includes(name)?disabled.filter(n=>n!==name):disabled.concat(name);repaint()},line)
   }
   for(const [name,d] of Object.entries(F.catalog)){
    const line=add('div',name+' · '+window.Universe.registry[name].candles+' · '+d.market+' · '+d.quote+' · свечи до '+d.limit+' · '+d.frames.join('/')+' мин · '+d.types.join(', ')+' · '+([...F.registry.keys()].some(k=>k.startsWith(name+':'))?'REST активен':'ожидание')+' ');
    button(disabled.includes(name)?'Включить':'Отключить',()=>{ws.disabledMarkets=disabled.includes(name)?disabled.filter(n=>n!==name):disabled.concat(name);repaint()},line)
   }
   add('p','Новые виджеты · публичный REST от 2 с без ключа. WS при наличии канала, иначе REST. Глубина указывается в стакане. Для распространения проверьте лицензию поставщика.');
   button(ws.cacheMarkets?'Выключить кеш':'Кешировать свечи и стакан · 7 дней / 32 МБ',()=>{ws.cacheMarkets=!ws.cacheMarkets;repaint()});
   const usage=add('div','');
   if(db?.all)db.all().then(rows=>{if(live)usage.textContent='Архив · '+rows.length+' наборов · '+(rows.reduce((sum,r)=>sum+r.bytes,0)/1048576).toFixed(2)+' МБ'}).catch(e=>usage.textContent=e.message);
   button('Удалить старше суток',async()=>{try{await db.trim(1,32);repaint()}catch(e){usage.textContent=e.message}});
   button('Очистить кеш рынка',async()=>{await db.clear();repaint()});
   return
  }
  if(type==='mx_futures')c.source='BinanceF';
  else if(type==='mx_liq')c.source='Bybit';
  else field('source','Биржа',Object.keys(F.catalog));
  field('asset','Актив');field('seconds','REST, с');if(chart||flow||depth||type==='mx_metric')field('group','Группа');
  const status=add('div'),secondary=add('div');
  const error=e=>{window.TDLog?.error(type,e);status.textContent=e.message||String(e)};
  if(disabled.includes(c.source)||!Object.hasOwn(F.catalog,c.source)){error('Источник отключён');return}
  const cfg={...c,quote:c.quote||F.catalog[c.source].quote};
  if(chart){
    const market=add('select',null,controls);market.className='input';market.style.width='135px';market.title='Рынок';
    for(const kind of new Set(Object.values(F.catalog).map(x=>x.market)))market.add(new Option(kind,kind));
    market.value=F.catalog[c.source].market;
    market.onchange=()=>{const venue=controls.querySelector('[data-field=source]');venue.value=Object.keys(F.catalog).find(k=>F.catalog[k].market===market.value&&!disabled.includes(k))||c.source;venue.onchange()};
    const picker=add('details'),summary=add('summary','Поиск · '+c.asset+'/'+cfg.quote,picker);
    controls.append(picker);
    const query=add('input',null,picker),list=add('select',null,picker),stars=ws.favoritePairs||=[];
    query.placeholder='Поиск пары';list.size=6;list.style.display='block';
    const star=button('☆ Избранное',()=>{only=!only;draw()},picker);
    let all=[],only=false;
    function draw(){
      star.textContent=only?'Все пары':'☆ Избранное';
      list.replaceChildren();
      for(const pair of all)if((!only||stars.includes(c.source+':'+pair))&&pair.replace('/','').includes(query.value.trim().toUpperCase().replace('/','')))list.add(new Option(pair,pair));
      list.selectedIndex=list.length?0:-1
    }
    query.oninput=draw;
    button('★ / ☆',()=>{if(!list.value)return;const key=c.source+':'+list.value,i=stars.indexOf(key);if(i<0)stars.push(key);else stars.splice(i,1);save();draw()},picker);
    const select=()=>{if(!list.value)return;const [asset,quote]=list.value.split('/');
      for(const {market:m} of layout.cards)if(m&&(m===c||c.group&&m.group===c.group)){Object.assign(m,{asset,quote,source:c.source,lines:[],verticals:[]});delete m.alertAt}
      repaint()};
    button('Выбрать',select,picker);list.ondblclick=select;
    let loading=false;const refresh=async()=>{if(!picker.open||loading)return;loading=true;summary.textContent='Загрузка пар…';try{
      const pairs=await window.Universe.load(c.source,F.request,'');
      if(live){all=pairs.map(r=>r.asset+'/'+r.quote).sort();summary.textContent='Поиск · '+c.asset+'/'+cfg.quote;draw()}
    }catch(e){summary.textContent=e.message}finally{loading=false}};
    picker.ontoggle=refresh;
    button('Обновить',refresh,picker);
    query.oninput=()=>{draw();if(!all.length&&!loading)refresh()};
const timer=setInterval(refresh,600000);cleanups.push(()=>clearInterval(timer))
  }
  status.textContent=c.asset+'/'+cfg.quote+' · ожидание';
  const out=add('pre');out.style='white-space:pre-wrap;font:12px/1.5 monospace;margin:4px';
  if(type==='mx_liq'){
   cleanups.push(S.liquidations(c,(r,e,ok)=>{
    if(e)return error(e);
    if(ok)status.textContent='Bybit Linear · подписка подтверждена';
    if(r)out.textContent=(clock(r.time)+' '+r.side+' '+r.size+' @ '+r.price+' (банкротство)\n'+out.textContent).slice(0,3000)
   }));return
  }
  if(type==='mx_futures'){
   const symbol=c.asset+'USDT',base=F.catalog.BinanceF.base;
   let timer;
   async function update(){
    const results=await Promise.allSettled([base+'openInterest?symbol='+symbol,base+'premiumIndex?symbol='+symbol,'https://fapi.binance.com/futures/data/globalLongShortAccountRatio?symbol='+symbol+'&period=5m&limit=2',...(disabled.includes('Binance')?[]:[F.catalog.Binance.base+'ticker/price?symbol='+symbol])].map(F.request));
    if(!live)return;
    const [oi,p,r,spot]=results.map(v=>v.value);
    status.textContent=symbol+' · Binance USD-M · запрос '+clock(Date.now());
    out.textContent=['OI '+(oi?.openInterest??'—'),'Funding % '+fmt(100*p?.lastFundingRate),'Mark − Index '+fmt(p?.markPrice-p?.indexPrice),'Базис Mark − Binance Spot (последняя цена) '+fmt(p?.markPrice-spot?.price),'Long/Short аккаунтов 5м '+(r?.at?.(-1)?.longShortRatio??'—'),...results.filter(v=>v.reason).map(v=>v.reason.message)].join('\n');
    timer=setTimeout(update,c.seconds*1000);
   }
   update();cleanups.push(()=>clearTimeout(timer));return
  }
  let prefix=[],history,view,rows=[],other=[],timestamp=0,paused=0,slider,worker,seq=0;
  const key=[c.source,c.asset,cfg.quote,c.minutes,type].join(':');
  let lastArchive=0;const snapshots=[];
  if(depth&&ws.cacheMarkets)db.read(key).then(p=>{
   if(!live||!p?.data?.length)return;
   const old=p.data.filter(s=>s.at>Date.now()-604800000&&s.at<(snapshots[0]?.at??Infinity));
   snapshots.unshift(...old.slice(-Math.max(1,60-snapshots.length)))
  }).catch(error);
  function paint(){
   if(!live||!rows.length)return;
   slider.title=paused?new Date(paused*1000).toISOString():'Рынок';
   const bars=paused?rows.filter(r=>r.time<=paused):rows;
   if(!bars.length)return;
   const end=paused?paused+c.minutes*60:Date.now()/1000;
   const b=other.filter(r=>r.time+c.otherMinutes*60<=end);
   const done=(data,res)=>{
    const stats=c.indicators.split(/[, ]+/).map(k=>k+' '+fmt(data[k]?.at(-1))).join('  ');
    const atClose=(list,m)=>list.map(r=>({time:r.time+m*60,close:r.close})).filter(r=>r.time<=end);
    const comp=b.length?A.compare(atClose(bars,c.minutes),atClose(b,c.otherMinutes)):null;
    out.textContent=stats+(comp?' · ρ '+fmt(comp.correlation)+(cfg.quote===F.catalog[c.other]?.quote&&c.asset===c.otherAsset?' · Δ '+fmt(comp.difference):''):'');
    if(res){
     out.textContent+='\nСигналов '+res.signals.length+' · LONG следующая свеча после расходов '+res.wins+'/'+res.count+' · среднее '+fmt(res.mean)+'%';
     out.textContent+='\nPF '+fmt(res.profitFactor)+' · макс. просадка '+fmt(res.drawdown)+'% · итог со сложным % '+fmt(res.net)+'%';
     history.textContent=res.history.slice().reverse().map(r=>new Date(r.entryTime*1000).toISOString()+'  '+fmt(r.entry)+' → '+fmt(r.exit)+'  '+fmt(r.net)+'%').join('\n');
     const t=res.signals.at(-1);
     if(!c.other||b.length)if(c.alert&&timestamp&&Date.now()-timestamp<30000&&!paused&&res.latest&&t>0&&t!==c.alertAt&&end-t<2*c.minutes*60){
      c.alertAt=t;const msg=c.source+' '+c.asset+' '+c.expression;
      ws.marketAlerts=[{time:t,msg},...(ws.marketAlerts||[])].slice(0,500);save();window.TradixPlatform?.notify('TRADIX',msg)
     }
    }
    view.update(bars,data,b,res?.signals||[]);
   };
   const id=++seq;
   worker.onmessage=({data:d})=>{if(!live||d.id!==id)return;if(d.error)return error(d.error);try{done(...d.value)}catch(e){error(e)}};
   worker.postMessage({id,name:'evaluate',args:[bars,b,c,end,type==='mx_strategy']});
  }
  if(type==='mx_metric'){c.formula??=card.type.startsWith('mx_value_')?card.type.slice(9):'RSI;ATR;VOL_Z;VOLATILITY';field('formula','Формулы через ;');field('period','N');field('minutes','Мин')}
  if(chart){
   field('minutes','Мин');field('style','Вид',['Candlestick','Line','Area','Bar']);field('period','N');field('indicators','Индикаторы');
   field('other','Сравнить',['',...Object.keys(F.catalog)]);field('otherAsset','B');field('otherMinutes','B мин');
   field('tool','Линии · канал 3 точки',['','trend','level','fib','vertical','channel']);button('Стереть линии',()=>{c.lines=[];c.verticals=[];repaint()});
   button('⛶',()=>document.fullscreenElement?document.exitFullscreen():el.requestFullscreen());
   if(type==='mx_strategy'){
    field('expression','Условие');field('fee','Комиссия, б.п./сторона');field('slip','Проскальзывание, б.п./сторона');
    const builder=add('details',null,controls);
    add('summary','Собрать условие',builder);
    const options=Object.keys(A.technical([],c.period));
    const fields=c.other?options.concat(options.map(k=>'B_'+k)):options;
    const select=(label,list)=>{
     const input=add('select',null,builder);input.title=label;input.className='input';input.style.width='auto';
     for(const v of list)input.add(new Option(v,v));
     return input
    };
    const join=select('Действие',['AND','OR','Заменить']);
    const invert=select('Отрицание',['Прямое','NOT']);
    const left=select('Показатель',fields);left.value='RSI';
    const op=select('Сравнение',['>','<','>=','<=','==','!=']);
    const right=select('Второй показатель',['Число',...fields]);
    const number=add('input',null,builder);number.type='number';number.step='any';number.value='50';number.className='input';number.style.width='90px';
    right.onchange=()=>number.hidden=right.value!=='Число';
    const warning=add('span','',builder);
    button('Применить условие',()=>{
     const value=right.value==='Число'?number.value:right.value;
     if(!value){warning.textContent='Укажите число';return}
     const term=(invert.value==='NOT'?'NOT ':'')+'('+left.value+' '+op.value+' '+value+')';
     const next=join.value==='Заменить'||!c.expression?term:'('+c.expression+') '+join.value+' '+term;
     try{
      A.compile(next,Object.fromEntries(fields.map(k=>[k,[]])));
      c.expression=next;delete c.alertAt;repaint()
     }catch(e){warning.textContent=e.message}
    },builder);
    const keys=['source','asset','quote','minutes','other','otherAsset','otherMinutes','expression','indicators','period','fee','slip'];
    button('Экспорт',()=>{
     const a=document.createElement('a');
     a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(keys.map(k=>[k,k==='quote'?cfg.quote:c[k]])),null,2)],{type:'application/json'}));
     a.download='TRADIX-strategy.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    });
    button('Импорт',()=>{
     const file=document.createElement('input');file.type='file';file.accept='.json';
     file.onchange=async()=>{
      try{
       const f=file.files[0];if(!f||f.size>16384)throw Error('Файл до 16 КБ');
       const d={fee:0,slip:0,...JSON.parse(await f.text())};if(d.quote==null)d.quote=F.catalog[d.source]?.quote;
       if(!keys.every(k=>typeof d[k]===typeof cfg[k])||![d.fee,d.slip].every(x=>x>=0&&x<10000)||!Number.isInteger(d.minutes)||d.minutes<1||d.minutes>1440||!Number.isInteger(d.otherMinutes)||d.otherMinutes<1||d.otherMinutes>1440||!Number.isInteger(d.period)||d.period<2||d.period>500)throw Error('Неверная стратегия');
       F.plan(d,'bars');
       if(d.other)F.plan({source:d.other,asset:d.otherAsset,minutes:d.otherMinutes},'bars');
       A.compile(d.expression,Object.fromEntries(Object.keys(A.technical([],d.period)).flatMap(k=>[[k,[]],['B_'+k,[]]])));
       for(const k of keys)c[k]=d[k];
       c.alert=false;c.lines=[];c.verticals=[];delete c.alertAt;repaint()
      }catch(e){error(e)}
     };file.click()
    });
    button(c.alert?'Оповещения вкл':'Оповещения выкл',()=>{c.alert=!c.alert;repaint()});
    const details=add('details');add('summary','История завершённых сигналов UTC',details);history=add('pre','',details);}
   let playing;
   function pause(){clearInterval(playing);playing=null}
   cleanups.push(pause);
   slider=add('input');slider.type='range';slider.min=1;slider.style.width='100%';
    slider.oninput=()=>{paused=rows[slider.value-1]?.time;paint()};
    button('▶ / Ⅱ',()=>{
    if(playing){pause();return}
    if(!rows.length)return;
    if(!paused||+slider.value>=rows.length){slider.value=1;slider.oninput()}
    playing=setInterval(()=>{
     if(+slider.value>=rows.length){pause();return}
     slider.value=+slider.value+1;slider.oninput()
    },750)
   });
   button('К рынку',()=>{pause();paused=0;slider.value=slider.max;paint();view.now()})
   const prev=button('Ранее',async()=>{
    if(!rows.length||paused){secondary.textContent='Дождитесь рынка или выйдите из повтора';return}
    prev.disabled=true;
    try{
     const older=await F.earlier(cfg,rows[0].time);
     if(!live)return;
     if(!older.length){secondary.textContent='Нет более ранних свечей';return}
     rows=F.clean('bars',older.concat(rows));prefix=rows.slice();slider.max=slider.value=rows.length;
     secondary.textContent='История с '+new Date(rows[0].time*1000).toLocaleString();paint()
    }catch(e){error(e)}finally{prev.disabled=false}
   });
   const choices=add('select',null,controls);choices.dataset.field='toggle-indicator';choices.title='Добавить или убрать индикатор';
   choices.add(new Option('± Индикатор',''));
   for(const k of singles)choices.add(new Option(k,k));
   choices.onchange=()=>{const set=new Set(c.indicators.split(/[, ]+/).filter(Boolean)),k=choices.value;if(!k)return;if(set.has(k))set.delete(k);else set.add(k);c.indicators=[...set].join(' ');repaint()};
   const host=add('div');host.className='plot';if(!el.closest('.deskViews'))host.style.height='65%';
   const link=add('a','TradingView Lightweight Charts™ Copyright (с) 2025 TradingView, Inc.');link.href='https://www.tradingview.com/';link.target='_blank';
   view=window.MarketChart(host,c,save);worker=new Worker('analytics.js');
   worker.onerror=e=>error(e.message);
   cleanups.push(()=>{live=false;seq++;worker.onmessage=worker.onerror=null;worker.terminate();view.destroy()});
   if(c.other&&!disabled.includes(c.other)&&Object.hasOwn(F.catalog,c.other))cleanups.push(F.subscribe({source:c.other,asset:c.otherAsset,minutes:c.otherMinutes,seconds:c.seconds},'bars',p=>{
    secondary.textContent='B '+c.other+' '+c.otherAsset+'/'+F.catalog[c.other].quote+' '+(p.error||clock(p.at));other=p.error?[]:p.rows;paint()
   }));
   if(ws.cacheMarkets)db.read(key).then(p=>{if(p&&live&&!timestamp){rows=p.data;status.textContent='Кеш · '+clock(p.at);paused=rows.at(-1).time;paint();paused=0}}).catch(error)
  }
  const cvd=flow?add('canvas'):null;
  if(cvd){cvd.width=500;cvd.height=96;cvd.style.width='100%';cvd.title='CVD · накопленная дельта по порядку сделок выборки';el.insertBefore(cvd,out)}
  const heat=depth?add('canvas'):null;
  if(heat){heat.width=600;heat.height=180;heat.style.width='100%';heat.title='До 60 снимков слева направо · цена растёт вверх · яркость пропорциональна размеру заявки';el.insertBefore(heat,out)}
  const cluster=flow?add('details'):null;
  let grid,clusterSeconds,priceStep;
  if(cluster){
   el.insertBefore(cluster,out);add('summary','Кластеры · продажи × покупки',cluster);
   clusterSeconds=add('select',null,cluster);
   for(const seconds of [1,5,15,30,60,300])clusterSeconds.add(new Option(seconds+' с',seconds));
   clusterSeconds.value=c.clusterSeconds||15;
   priceStep=add('input',null,cluster);priceStep.type='number';priceStep.step='any';priceStep.min='0';priceStep.placeholder='Шаг цены';priceStep.value=c.priceStep||'';
   priceStep.title='Ширина ценового диапазона. Пусто — автоматический выбор';
   grid=add('div',null,cluster);grid.style='overflow:auto;max-height:320px';
   cluster.ontoggle=()=>{if(cluster.open&&live)tape()};
   priceStep.onchange=clusterSeconds.onchange=()=>{c.clusterSeconds=+clusterSeconds.value;c.priceStep=+priceStep.value>0?+priceStep.value:0;save();tape()}
  }
  function renderGrid(p){
   const step=c.priceStep||10**(Math.floor(Math.log10(p.poc))-3);
   const buckets=A.clusters(rows,+clusterSeconds.value,step).slice(-12);
   const prices=[...new Set(buckets.flatMap(b=>[...b.levels.keys()]))].sort((a,b)=>b-a);
   const wrap=document.createElement('div');
   add('small','Шаг '+step+' · нижняя граница цены · до 12 интервалов со сделками · пропуск = нет наблюдений',wrap);
   const table=add('table',null,wrap),head=add('tr',null,table);table.style.whiteSpace='nowrap';
   add('th','Цена',head);for(const b of buckets)add('th',clock(b.time),head);
   for(const price of prices){
    const tr=add('tr',null,table);add('th',fmt(price),tr);
    for(const b of buckets){
     const x=b.levels.get(price),td=add('td',x?fmt(x.sell)+' × '+fmt(x.buy):'—',tr);
     if(!x)continue;
     td.title='Δ '+fmt(x.buy-x.sell);
     const ratio=(x.buy-x.sell)/(x.buy+x.sell);
     td.style.background='rgba('+(ratio>0?'24,223,153':'255,82,101')+','+Math.abs(ratio)*.45+')'
    }
   }
   grid.replaceChildren(wrap)
  }
  let pending=false;
  function tape(){
   if(pending)return;
   pending=true;setTimeout(()=>{
    pending=false;if(!live)return;
    if(queue.length){
     const last=queue.at(-1);timestamp=Date.now();status.textContent=c.source+' WS · '+clock(last.time)+' · возраст '+(timestamp-last.time)+' мс';
     rows=Amerge(rows,queue.splice(0))
    }
    if(!rows.length)return;
    const p=A.profile(rows);if(cluster.open)renderGrid(p);
    const g=cvd.getContext('2d');
    if(g&&p.cvd.length>1){
     const y=p.cvd.map(r=>r.value),lo=Math.min(...y),hi=Math.max(...y);
     g.clearRect(0,0,500,96);g.beginPath();g.strokeStyle='#18df99';
     y.forEach((v,i)=>g.lineTo(i*499/(y.length-1),94-92*(v-lo)/(hi-lo||1)));g.stroke()
    }
    out.textContent=(F.catalog[c.source].snapshotTrades?'Снимок без ID · обновляется целиком · ':'')+'Выборка '+rows.length+' · объём '+fmt(p.volume)+' · Δ / итог CVD '+fmt(p.delta)+'\nPOC '+p.poc+' · VA70 '+p.val+' — '+p.vah+'\nВремя / сторона / цена / объём\n'+rows.slice(-15).reverse().map(r=>[clock(r.time),r.side,r.price,r.size].join(' ')).join('\n')+'\nFootprint · цена / покупки / продажи / Δ / дисбаланс %\n'+p.list.map(r=>[r.price,fmt(r.buy),fmt(r.sell),fmt(r.buy-r.sell),fmt(100*(r.buy-r.sell)/r.volume)].join(' ')).join('\n')
   },250)
  }
  const queue=[];
  if(flow)cleanups.push(S.trades(cfg,r=>{queue.push(r);tape()}));
  function Amerge(a,b){return F.clean('trades',a.concat(b)).slice(-4000)}
  const timer=setInterval(()=>{if(timestamp&&Date.now()-timestamp>1000*(c.seconds*2+12))status.textContent='Устарело · '+clock(timestamp)},2000);
  cleanups.push(()=>clearInterval(timer));
  cleanups.push(F.subscribe(cfg,chart||type==='mx_metric'?'bars':depth?'book':'trades',p=>{
   if(p.error)return error('Нет обновления · '+p.error);
   timestamp=p.at;status.textContent=p.source+' '+p.market+' '+cfg.asset+'/'+cfg.quote+' · '+clock(p.at)+(p.ws?' · WS · возраст ':' · REST ')+p.ms+' мс';
   if(type==='mx_metric'){
    const data=metricData(p.rows,c);
    try{out.textContent=c.formula.split(';').map(expr=>expr+' = '+fmt(A.compile(expr,data)(p.rows.length-1))).join('\n')}catch(e){error(e)}
   }else if(chart){
    status.textContent+=' · '+p.rows.at(-1).close+(p.tradePrice?' · V REST ':' · V ')+fmt(p.rows.at(-1).volume)+' · разрывов '+p.gaps+(p.stale?' · УСТАРЕЛО':'');
    rows=prefix.length?F.clean('bars',prefix.concat(p.rows)):p.rows;if(slider){slider.max=rows.length;if(!paused)slider.value=rows.length}paint()
   }else if(depth){
    const book=p.rows,m=A.liquidity(book);
    snapshots.push({at:p.at,book});if(snapshots.length>60)snapshots.splice(0,snapshots.length-60);
    const ctx=heat.getContext('2d');
    if(ctx){
     const points=snapshots.flatMap(s=>s.book.bids.concat(s.book.asks));
     const hi=Math.max(...points.map(r=>r[0])),lo=Math.min(...points.map(r=>r[0])),max=Math.max(...points.map(r=>r[1]));
     ctx.clearRect(0,0,600,180);
     snapshots.forEach(({book:b},i)=>{
      for(const k of ['asks','bids'])for(const [price,v] of b[k]){
       ctx.fillStyle=k==='asks'?'#ff5265':'#18df99';ctx.globalAlpha=v/max;
       ctx.fillRect(i*10,178*(hi-price)/(hi-lo),10,2)
      }
     });
     heat.title='Цена '+lo+' — '+hi+' · '+clock(snapshots[0].at)+' — '+clock(p.at)+' · максимум '+max
    }
    out.textContent='Bid/Ask '+book.bids.length+'/'+book.asks.length+' · Спред '+fmt(m.spread)+' · дисбаланс '+fmt(m.imbalance*100)+'% · концентрация '+fmt(m.concentration*100)+'%\n'+['asks','bids'].map(k=>k+'\n'+book[k].slice(0,20).map(([price,v])=>price+'  '+fmt(v)+(v>=m.threshold?' ◀ ≥3×':'')).join('\n')).join('\n')
   }else{rows=F.catalog[c.source].snapshotTrades?p.rows:Amerge(rows,p.rows);tape()}
   if(ws.cacheMarkets&&(chart||depth)&&Date.now()-lastArchive>3000){lastArchive=Date.now();db.save(key,depth?snapshots:rows).catch(error)}
  }))
 }
 return {widgets,mount,stop}
})();
