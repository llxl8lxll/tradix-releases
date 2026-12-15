'use strict';
window.MarketChart=(host,c,persist)=>{
 const L=window.LightweightCharts;
 const chart=L.createChart(host,{autoSize:true,handleScroll:true,handleScale:true,layout:{background:{color:'#191c24'},textColor:'#b2bdca',attributionLogo:true},grid:{vertLines:{color:'#292d36'},horzLines:{color:'#292d36'}},timeScale:{timeVisible:true}});
 const valueMode=['Line','Area'].includes(c.style);
 const main=chart.addSeries(L[c.style+'Series']||L.CandlestickSeries,{});
 const markers=L.createSeriesMarkers(main,[]);
 const vol=chart.addSeries(L.HistogramSeries,{priceScaleId:'vol',priceFormat:{type:'volume'}});
 vol.priceScale().applyOptions({scaleMargins:{top:.82,bottom:0}});
 const lines=new Map(),drawings=[];
 const previous=new WeakMap();
 function feed(series,points){
  const old=previous.get(series);
  const n=old?.length||0;
  const compatible=n>0&&points.length>=n&&points.length<=n+1&&old[n-1].time===points[n-1]?.time&&
   old.every((r,i)=>i===n-1||Object.keys(r).every(k=>points[i][k]===r[k]));
  if(compatible){
   for(let i=n-1;i<points.length;i++)series.update(points[i]);
  }else series.setData(points);
  previous.set(series,points)
 }
 let disposed=false,first=true,prices=new Map(),start,channel;
 const vertical={paneViews:()=>[{renderer:()=>({draw:target=>target.useMediaCoordinateSpace(({context:g,mediaSize})=>{
  g.save();g.strokeStyle='#ffc15e';
  for(const t of c.verticals||[]){
   const x=chart.timeScale().timeToCoordinate(t);
   if(x==null)continue;
   g.beginPath();g.moveTo(x,0);g.lineTo(x,mediaSize.height);g.stroke()
  }
  g.restore()
 })})}]};
 main.attachPrimitive(vertical);
 chart.priceScale('left').applyOptions({visible:!!c.other});
 function redraw(){
  for(const s of drawings)chart.removeSeries(s);
  drawings.length=0;
  for(const points of c.lines||[]){
   const s=chart.addSeries(L.LineSeries,{color:'#ffc15e',lineWidth:2,lastValueVisible:false,priceLineVisible:false});
   s.setData(points);drawings.push(s);
  }
 }
 redraw();
 chart.subscribeClick(e=>{
  if(!e.time||!e.point||!c.tool)return;
  const point={time:e.time,value:main.coordinateToPrice(e.point.y)};
  if(!Number.isFinite(point.value))return;
  if(c.tool==='vertical'){(c.verticals||=[]).push(point.time);main.detachPrimitive(vertical);main.attachPrimitive(vertical);persist();return}
  if(channel){
   const [a,b]=channel,offset=point.value-a.value-(b.value-a.value)*(point.time-a.time)/(b.time-a.time);
   c.lines.push(channel,channel.map(r=>({...r,value:r.value+offset})));channel=null;redraw();persist();return
  }
  if(!start){start=point;return}
  if(point.time===start.time)return;
  if(c.tool==='channel'){channel=[start,point].sort((a,b)=>a.time-b.time);start=null;return}
  const levels=c.tool==='fib'?[0,.236,.382,.5,.618,.786,1]:[0];
  for(const f of levels){
   const value=start.value+(point.value-start.value)*f;
   (c.lines||=[]).push([ {...start,value},c.tool==='trend'?point:{...point,value} ].sort((a,b)=>a.time-b.time));
  }
  start=null;redraw();persist();
 });
 const sync=e=>{
  if(!c.group||e.detail.host===host||e.detail.group!==c.group)return;
  const t=e.detail.time;
  if(prices.has(t))chart.setCrosshairPosition(prices.get(t),t,main);else chart.clearCrosshairPosition();
 };
 window.addEventListener('tradix-cross',sync);
 const readout=document.createElement('output');readout.className='ohlc';host.before(readout);
 let candles=new Map();
 chart.timeScale().subscribeVisibleLogicalRangeChange(r=>{if(r)host.dataset.range=r.from+','+r.to});
 chart.subscribeCrosshairMove(e=>{
  const bar=candles.get(e.time);
  readout.textContent=bar?new Date(bar.time*1000).toLocaleString()+'  O '+bar.open+' H '+bar.high+' L '+bar.low+' C '+bar.close+' V '+(bar.volume??'—'):'';

  if(c.group&&e.sourceEvent)window.dispatchEvent(new CustomEvent('tradix-cross',{detail:{group:c.group,host,time:e.time}}));
 });
 return {
  now(){chart.timeScale().scrollToRealTime()},destroy(){if(disposed)return;disposed=true;window.removeEventListener('tradix-cross',sync);markers.detach();main.detachPrimitive(vertical);chart.remove()},
  update(rows,data,other,signals){
   if(disposed)return;
   candles=new Map(rows.map(r=>[r.time,r]));prices=new Map(rows.map(r=>[r.time,r.close]));
   feed(main,valueMode?rows.map(r=>({time:r.time,value:r.close})):rows);
   markers.setMarkers(signals.map(time=>({time,position:'belowBar',shape:'arrowUp',color:'#43ceae'})));
   feed(vol,rows.filter(r=>r.volume!=null).map(r=>({time:r.time,value:r.volume,color:r.close>=r.open?'#20877388':'#b74c6188'})));
   const sets={};
   for(const k of c.indicators.split(/[, ]+/))if(Object.hasOwn(data,k))sets[k]=rows.map((r,i)=>({time:r.time,value:data[k][i]})).filter(r=>Number.isFinite(r.value));
   if(other.length)sets.B=other.map(r=>({time:r.time,value:r.close}));
   for(const k of lines.keys())if(!sets[k]){chart.removeSeries(lines.get(k));lines.delete(k)}
   for(const [k,points] of Object.entries(sets)){
    if(!lines.has(k))lines.set(k,chart.addSeries(L.LineSeries,{title:k,priceScaleId:k==='B'?'left':'right',color:['#fb5','#76e','#3dc','#d69'][lines.size%4],lineWidth:1,priceLineVisible:false},/^(DELTA|CVD|CCI|WILLIAMS|ROC|RSI|ADX|ATR|OBV|MACD|SIGNAL|VOL.*|STOCH.*|MOMENTUM|CHANGE)$/.test(k)?1:0));
    feed(lines.get(k),points);
   }
   if(first){chart.timeScale().setVisibleLogicalRange({from:Math.max(0,rows.length-110),to:rows.length+3});first=false}
  }
 };
};
