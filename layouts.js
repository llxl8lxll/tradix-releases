'use strict';
const Layouts=(()=>{
 function portable(layout,types){
  if(!Array.isArray(layout.cards))throw Error('Нет карточек');
  const id='layout_'+Date.now();
  const name=String(layout.name||'Импорт').slice(0,100);
  const cards=layout.cards.map((row,i)=>{
   if(!types.includes(row.type))throw Error('Неизвестная карточка');
   const card={id:id+'_'+i,type:row.type,title:String(row.title||row.type).slice(0,150),size:['small','medium','large','wide','full'].includes(row.size)?row.size:'large'};
   if(row.box&&['x','y','w','h'].every(k=>Number.isFinite(row.box[k])&&row.box[k]>=0&&row.box[k]<100000))card.box={x:row.box.x,y:row.box.y,w:row.box.w,h:row.box.h};
   for(const k of ['bg','accent','color','textColor','border'])if(/^#[0-9a-f]{6}$/i.test(row[k]))card[k]=row[k];
   if(row.market&&row.type!=='mx_site'){
    const m=row.market;
    if(!['Candlestick','Line','Area','Bar'].includes(m.style)||!Number.isInteger(m.period)||m.period<2||m.period>500)throw Error('Параметры графика');
    const data={};
    for(const key of ['source','asset','quote','style','indicators','expression','other','otherAsset','group','formula','currency','venue']){
     if(typeof m[key]==='string')data[key]=m[key].slice(0,512)
    }
    for(const k of ['minutes','otherMinutes','seconds']){
     if(!Number.isInteger(m[k])||m[k]<(k==='seconds'?2:1)||m[k]>1440)throw Error('Интервал');
     data[k]=m[k]
    }
    for(const k of ['fee','slip'])if(Number.isFinite(m[k])&&m[k]>=0&&m[k]<10000)data[k]=m[k];
    if(!data.asset||!data.source||typeof data.indicators!=='string'||typeof data.expression!=='string')throw Error('Неполные настройки');
    data.period=m.period;
    if([1,5,15,30,60,300].includes(m.clusterSeconds))data.clusterSeconds=m.clusterSeconds;
    if(Number.isFinite(m.priceStep)&&m.priceStep>0)data.priceStep=m.priceStep;
    if(Array.isArray(m.verticals))data.verticals=m.verticals.filter(Number.isSafeInteger);
    if(Array.isArray(m.lines))data.lines=m.lines.filter(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isSafeInteger(v.time)&&Number.isFinite(v.value))&&p[0].time<p[1].time).map(p=>p.map(({time,value})=>({time,value})));
    card.market=data
   }
   return card
  });
  return {id,name,cards,sandboxMode:'live',marketContext:'all'}
 }
 function attach(root,ws,layout,types,repaint){
  const anchor=root.querySelector('#wsBlankLayout');if(!anchor)return;
  function btn(label,handler){
   const button=document.createElement('button');button.textContent=label;button.className='btn btn-sm';
   button.onclick=handler;anchor.before(button)
  }
  btn('Экспорт макета',()=>{
   try{
    const blob=new Blob([JSON.stringify({schema:'tradix.layout.1',layout:portable(layout,types)},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='TRADIX-layout.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
   }catch(e){window.alert(e.message)}
  });
  btn('Импорт макета',()=>{
   const input=document.createElement('input');input.type='file';input.accept='.json';
   input.onchange=async()=>{
    try{
     const file=input.files[0];if(!file)return;
     const envelope=JSON.parse(await file.text());
     if(envelope.schema!=='tradix.layout.1')throw Error('Нужен файл макета TRADIX');
     const next=portable(envelope.layout,types);
     ws.layouts.push(next);ws.active=next.id;ws.selectedCardId=null;ws.blankMode=!next.cards.length;repaint()
    }catch(e){window.alert(e.message)}
   };
   input.click()
  });
  const sections=document.createElement('div');sections.style='display:flex;gap:4px;flex-wrap:wrap';
  for(const l of ws.layouts){
   const b=document.createElement('button');b.className='btn btn-sm';b.textContent=l.name;b.disabled=l===layout;
   b.onclick=()=>{ws.active=l.id;ws.selectedCardId=null;ws.blankMode=!l.cards.length;repaint()};sections.append(b)
  }
  anchor.parentElement.after(sections)
 }
 return {portable,attach}
})();
if(typeof module!=='undefined')module.exports=Layouts;else window.TradixLayouts=Layouts;
