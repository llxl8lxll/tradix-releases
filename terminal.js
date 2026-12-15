'use strict';
window.TradixTerminal=(()=>{
 const pairs=['BTCUSDT','ETHUSDT','SOLUSDT','BNBUSDT','XRPUSDT','ADAUSDT','DOGEUSDT','LINKUSDT'];
 const widgets=[
 ['spot_watch','Котировки'],['risk','Расчёт риска'],['spot_depth','Стакан'],['spot_candle','Свечной график'],['spot_line','Цена'],['journal','Последние сделки'],['notes','Заметки'],['balance','Баланс и результат']];
 const presets={
  slate:['#15171e','#292c35','#1e202a','#383c48','#dce0eb','#18acd6','#19ab80','#ed5169'],
  ocean:['#070f1a','#112338','#0b1929','#203b58','#deecff','#44b6ff','#2bc8b6','#ff6b87'],
  carbon:['#0e0f10','#202123','#171819','#343639','#f5f3ee','#f4a54e','#5fcb91','#fb6965']
 };
 const vars=['background','surface','bar','border','text','accent','up','down'];
 const colours=['Фон окна','Карточки','Заголовки и меню','Границы','Текст','Акцент','Рост','Снижение'];
 function palette(name){return Object.fromEntries(vars.map((k,i)=>[k,(presets[name]||presets.slate)[i]]))}
 function apply(c){
   const b=document.body;
   b.dataset.terminal=c.skin||'slate';
   const p=palette(c.skin);
   for(const k of vars){
     let v=c.paint?.[k]||p[k];
     if(k==='accent')v=c.accent||v;
     b.style.setProperty('--td-'+k,/^#[0-9a-f]{6}$/i.test(v)?v:p[k]);
   }
   b.style.setProperty('--td-font',Math.min(18,Math.max(10,Number(c.font)||12))+'px');
   b.style.setProperty('--td-round',Math.min(22,Math.max(0,Number(c.round)||0))+'px');
   b.style.setProperty('--td-gap',Math.min(24,Math.max(0,Number(c.space)||0))+'px');
 }
 function themeEditor(dialog,c,refresh){
   const box=dialog.querySelector('[data-palette]');
   box.innerHTML='<div class="td-swatches"></div><div class="td-colors"></div>';
   const row=box.firstChild;
   for(const [key,title] of [['slate','Графит'],['ocean','Океан'],['carbon','Янтарь']]){
     const btn=document.createElement('button');btn.type='button';
     btn.dataset.skin=key;btn.classList.toggle('chosen',c.skin===key);
     btn.innerHTML='<i style="background:'+presets[key][1]+';border-left:12px solid '+presets[key][2]+';box-shadow:inset 0 -3px '+presets[key][5]+'"></i>'+title;
     btn.onclick=()=>{c.skin=key;c.paint={};c.accent=presets[key][5];refresh()};row.append(btn);
   }
   vars.forEach((k,i)=>{
     if(k==='accent')return;
     const label=document.createElement('label'),input=document.createElement('input');
     input.type='color';input.value=c.paint?.[k]||palette(c.skin)[k];
     input.oninput=()=>{(c.paint||={})[k]=input.value;apply(c)};
     label.append(colours[i],input);box.lastChild.append(label);
   });
 }
 function board(ws){
   return ws.terminal ||= {id:'td-home',name:'Панель',symbol:'BTCUSDT',interval:'1h',sandboxMode:'live',marketContext:'crypto',cards:widgets.map(([type,title],i)=>({type,title,id:'td-'+i,slot:i}))};
 }
 function seed(layout,width){
   const gap=Math.min(24,Math.max(0,parseFloat(window.getComputedStyle(document.body).getPropertyValue('--td-gap'))||0)),w=Math.max(800,width||1200),h=Math.max(355,Math.min(530,Math.round(innerHeight*.51)));
   const a=Math.round(w*.303),b=Math.round(w*.467),c=Math.round(w*.636),d=Math.round(w*.817),mid=Math.round(h/2);
   const boxes=[[0,0,a,h],[a,0,b-a,h],[b,0,c-b,h],[c,0,w-c,mid],[c,mid,w-c,h-mid],[0,h,c,235],[c,h,d-c,235],[d,h,w-d,235]];
   for(const card of layout.cards){
     if(card.box||!boxes[card.slot])continue;
     const [x,y,wide,high]=boxes[card.slot];card.box={x,y,w:wide-gap,h:high-gap};
   }
 }
 function copy(ws,layout,cards,theme){
   const dest=board(ws);
   seed(dest,document.querySelector('main.container')?.clientWidth);
   const y=Math.max(0,...dest.cards.map(c=>c.box?c.box.y+c.box.h+8:0));
   const startY=Math.min(...cards.map(c=>c.box?.y||0)),startX=Math.min(...cards.map(c=>c.box?.x||0));
   const copies=cards.map((src,i)=>{
     const card=JSON.parse(JSON.stringify(src));
     card.id='pin_'+crypto.randomUUID();
     delete card.slot;
     card.layer=dest.cards.length+i+1;
     const b=card.box||{x:0,y:i*245,w:340,h:235};
     card.box={...b,x:b.x-startX,y:y+b.y-startY};
     card.background ||= theme.surface;card.accent ||= theme.accent;card.textColor ||= theme.text;
     card.radius ??=theme.radius;
     card.fromLayout=layout.name;card.spot=layout.spot;
     return card;
   });
   if(pairs.includes(layout.spot)&&cards.some(c=>c.type.startsWith('spot_')))dest.spot=layout.spot;
   dest.cards.push(...copies);dest.scrollX=0;dest.scrollY=y;
   return copies[0]?.id;
 }
 const n=x=>Number(x).toLocaleString('en-US',{maximumFractionDigits:7});
 const numeric=x=>Number.isFinite(+x)&&+x>0;
 let timer,controller,offDepth,offBars,cache={};
 function stop(){offDepth?.();offDepth=null;offBars?.();offBars=null;clearInterval(timer);controller?.abort()}
 function plot(rows,line){
   const lo=Math.min(...rows.map(r=>+r[3])),hi=Math.max(...rows.map(r=>+r[2]));
   const y=p=>12+131*(hi-p)/(hi-lo||1),x=i=>6+i*484/rows.length;
   let svg='<svg viewBox="0 0 570 166" width="100%" height="100%" preserveAspectRatio="none">';
   for(let i=0;i<5;i++){
     const p=lo+(hi-lo)*i/4;
     svg+='<path stroke="var(--td-border)" d="M0 '+y(p)+'H495"/><text x="501" y="'+(y(p)+4)+'">'+n(p)+'</text>';
   }
   for(let i=0;i<rows.length;i+=15){
     const dt=new Date(+rows[i][0]);
     svg+='<path stroke="var(--td-border)" d="M'+x(i)+' 0V147"/><text y="163" x="'+x(i)+'">'+dt.toLocaleDateString('ru',{day:'numeric',month:'short'})+'</text>';
   }
   if(line){
     const points=rows.map((r,i)=>x(i)+','+y(r[4])).join(' ');
     svg+='<polygon points="6,147 '+points+' '+x(rows.length-1)+',147" fill="var(--td-accent)" opacity=".12"/><polyline fill="none" stroke="var(--td-accent)" stroke-width="2" points="'+points+'"/>';
   }else rows.forEach((r,i)=>{
     const col=+r[4]>=+r[1]?'var(--td-up)':'var(--td-down)';
     svg+='<path stroke="'+col+'" d="M'+x(i)+' '+y(r[2])+'V'+y(r[3])+'"/><rect x="'+(x(i)-2)+'" width="4" y="'+Math.min(y(r[1]),y(r[4]))+'" height="'+Math.max(1,Math.abs(y(r[1])-y(r[4])))+'" fill="'+col+'"/>';
   });
   return svg+'</svg>';
 }
 function connect(root,layout,save){
   stop();if(!root.querySelector('[data-spot]'))return;
   const symbol=pairs.includes(layout.spot)?layout.spot:pairs[0];
   const periods={'5m':'5 мин','15m':'15 мин','1h':'1 ч','4h':'4 ч','1d':'1 д'};
   const period=Object.hasOwn(periods,layout.spotPeriod)?layout.spotPeriod:'1h';
   const base='https://api.binance.com/api/v3/';
   root.querySelectorAll('[data-spot]').forEach(el=>el.textContent='Загрузка · '+symbol);
   const control=controller=new AbortController();
   const display=(kind,html)=>root.querySelectorAll('[data-spot="'+kind+'"]').forEach(el=>el.innerHTML=html);
   async function load(key,path,render){
     let error=false;
     try{
       if(!cache[path]||Date.now()-cache[path].time>=12000){
       const data=window.Feeds?await window.Feeds.request(base+path):await (await fetch(base+path,{signal:control.signal})).json();
       if(control.signal.aborted)return;
       const html=render(data);
       cache[path]={html,time:Date.now()};
       }
     }catch{error=true}
     if(control.signal.aborted)return;
     const record=cache[path];
     const head='<div class="td-source">Binance Spot · '+(key==='watch'?'24 ч':symbol)+(error?' · нет связи':'')+(record?' · '+new Date(record.time).toLocaleTimeString():'')+'</div>';
     const content=record?.html||'<div class="ws-empty">Данные недоступны. Автоповтор через 15 с.</div>';
     if(key==='charts'){
       for(const k of ['line','candle'])display(k,head+(record?content[k]:content));
     }else {display(key,head+content);if(key==='watch')showWatch()}
   }
   const showWatch=()=>root.querySelectorAll('[data-pair]').forEach(b=>b.classList.toggle('chosen',b.dataset.pair===symbol));
   function update(){
     if(control.signal.aborted||document.hidden)return;
     if(root.querySelector('[data-spot=watch]'))load('watch','ticker/24hr?symbols='+encodeURIComponent(JSON.stringify(pairs)),items=>{
       const html=pairs.map(pair=>{
         const t=items.find(i=>i.symbol===pair);if(!t||!numeric(t.lastPrice))return '';
         return '<button class="td-quote '+(symbol===pair?'chosen':'')+'" data-pair="'+pair+'"><strong><i>'+pair.slice(0,2)+'</i>'+pair.replace('USDT',' / USDT')+'</strong><small>24 ч <b class="'+(+t.priceChangePercent>=0?'td-up':'td-down')+'">'+n(t.priceChangePercent)+'%</b></small><span>'+n(t.lastPrice)+'</span><small>Объём · '+n(t.volume)+'</small></button>';
       }).join('');
       if(!html)throw Error();return '<div class="td-watch">'+html+'</div>';
     });
     if(!window.Feeds&&root.querySelector('[data-spot=candle],[data-spot=line]'))load('charts','klines?symbol='+symbol+'&interval='+period+'&limit=75',rows=>{
       if(!Array.isArray(rows)||!rows.length||rows.some(r=>![0,1,2,3,4].every(k=>numeric(r[k]))))throw Error();
       const header='<div class="td-chart-label">'+periods[period]+'　'+n(rows.at(-1)[4])+' USDT</div>';
       return {line:header+plot(rows,true),candle:header+plot(rows,false)};
     });
   }
   root.querySelectorAll('[data-spot=watch]').forEach(el=>el.onclick=e=>{
     const pair=e.target.closest('[data-pair]')?.dataset.pair;
     if(!pairs.includes(pair))return;
     layout.spot=pair;save();
     root.querySelectorAll('[data-spot]').forEach(node=>node.textContent='Загрузка · '+pair);
     connect(root,layout,save);
   });
   if(window.Feeds&&root.querySelector('[data-spot=depth]')){
    const renderBook=book=>{
       const rows=book.asks.slice(0,7).reverse().concat(book.bids.slice(0,7));
       if(!rows.length||rows.some(r=>!numeric(r[0])||!numeric(r[1])))throw Error();
       const max=Math.max(...rows.map(r=>+r[1]));
       return '<div class="td-book"><small>Цена · USDT</small><small>Объём</small></div>'+rows.map((r,i)=>'<div class="td-book '+(i<Math.min(7,book.asks.length)?'td-down':'td-up')+'"><span>'+n(r[0])+'</span><span style="--depth:'+100*r[1]/max+'%">'+n(r[1])+'</span></div>').join('');
     };
    offDepth=window.Feeds.subscribe({source:'Binance',asset:symbol.slice(0,-4),quote:'USDT',seconds:5},'book',p=>{
     if(control.signal.aborted)return;
     const head='<div class="td-source">Binance Spot · '+symbol+' · '+(p.error?'нет связи':p.ws?'WS':'REST')+(p.at?' · '+new Date(p.at).toLocaleTimeString():'')+'</div>';
     display('depth',head+(p.rows?renderBook(p.rows):'Данные недоступны'))
    })
   }
   if(window.Feeds&&root.querySelector('[data-spot=candle],[data-spot=line]')){
    offBars=window.Feeds.subscribe({source:'Binance',asset:symbol.slice(0,-4),quote:'USDT',minutes:{'5m':5,'15m':15,'1h':60,'4h':240,'1d':1440}[period],seconds:10},'bars',p=>{
     if(control.signal.aborted)return;
     const rows=p.rows?.slice(-75).map(b=>[b.time*1000,b.open,b.high,b.low,b.close,b.volume]);
     const label='<div class="td-source">Binance Spot · '+symbol+' · '+(p.error?'Данные недоступны · повтор':p.ws?'WS':'REST')+(p.at?' · '+new Date(p.at).toLocaleTimeString():'')+'</div>';
     for(const k of ['line','candle'])display(k,label+(rows?'<div class="td-chart-label">'+periods[period]+' '+n(rows.at(-1)[4])+' USDT · V '+n(rows.at(-1)[5])+'</div>'+plot(rows,k==='line'):''))
    })
   }
   update();timer=setInterval(update,15000);
 }
 return {apply,themeEditor,board,seed,copy,connect,stop,presets,widgets,plot};
})();
