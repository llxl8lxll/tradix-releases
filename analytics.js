'use strict';
const Analytics=(()=>{
const sum=a=>a.reduce((x,y)=>x+y,0),avg=a=>sum(a)/a.length;
const roll=(a,n,fn=avg)=>a.map((_,i)=>{
 if(i+1<n)return null;
 const w=a.slice(i+1-n,i+1);
 return w.every(Number.isFinite)?fn(w):null
});
const sigma=a=>{const m=avg(a);return Math.sqrt(avg(a.map(x=>(x-m)**2)))};
function smooth(a,n,k=2/(n+1)){
 let v=null,count=0,total=0;
 return a.map(x=>{
  if(!Number.isFinite(x)){v=null;count=total=0;return null}
  if(v!==null)return v+=k*(x-v);
  total+=x;return ++count===n?(v=total/n):null;
 })
}
function technical(b,n=14){
 if(!Number.isInteger(n)||n<2||n>500)throw Error('Период 2–500');
 const C=b.map(r=>r.close),H=b.map(r=>r.high),L=b.map(r=>r.low),V=b.map(r=>r.volume);
 const change=C.map((x,i)=>i?x-C[i-1]:null);
 const plus=smooth(change.map(x=>x===null?null:Math.max(0,x)),n,1/n);
 const minus=smooth(change.map(x=>x===null?null:Math.max(0,-x)),n,1/n);
 const tr=b.map((r,i)=>i?Math.max(H[i]-L[i],Math.abs(H[i]-C[i-1]),Math.abs(L[i]-C[i-1])):null);
 const atr=smooth(tr,n,1/n);
 const dm=dir=>smooth(b.map((r,i)=>{
  if(!i)return null;
  const u=H[i]-H[i-1],d=L[i-1]-L[i],x=dir?u:d;
  return x>0&&x>(dir?d:u)?x:0
 }),n,1/n);
 const pos=dm(true),neg=dm(false);
 const dx=pos.map((x,i)=>x==null||!atr[i]||!(x+neg[i])?null:100*Math.abs(x-neg[i])/(x+neg[i]));
 const sma=roll(C,n),std=roll(C,n,sigma),fast=smooth(C,12),slow=smooth(C,26);
 const macd=slow.map((v,i)=>v===null?null:fast[i]-v);
 const mid=p=>{const lo=roll(L,p,w=>Math.min(...w));return roll(H,p,w=>Math.max(...w)).map((v,i)=>v===null?null:(v+lo[i])/2)};
 const ten=mid(9),kij=mid(26),span=mid(52);
 const low=roll(L,n,w=>Math.min(...w)),high=roll(H,n,w=>Math.max(...w));
 const stoch=C.map((v,i)=>high[i]===low[i]?null:100*(v-low[i])/(high[i]-low[i]));
 let ceiling,floor,trend,total=0,pv=0,obv=0,valid=true;
 const supertrend=C.map((v,i)=>{
  if(atr[i]===null)return null;
  const center=(H[i]+L[i])/2,top=center+3*atr[i],bottom=center-3*atr[i];
  const prev=ceiling;
  ceiling=prev==null||top<prev||C[i-1]>prev?top:prev;
  floor=floor==null||bottom>floor||C[i-1]<floor?bottom:floor;
  return trend=trend===prev?(v>ceiling?floor:ceiling):(v<floor?ceiling:floor)
 });
 const vwap=b.map((r,i)=>{
  if(!Number.isFinite(V[i]))valid=false;
  if(!valid)return null;
  total+=V[i];pv+=(H[i]+L[i]+C[i])/3*V[i];
  return total?pv/total:null
 });
 const volumes=roll(V,n),vs=roll(V,n,sigma);
 const typical=b.map(r=>(r.high+r.low+r.close)/3);
 const cci=roll(typical,n,w=>{const mean=avg(w),dev=avg(w.map(x=>Math.abs(x-mean)));return dev?(w.at(-1)-mean)/(.015*dev):null});
 const roc=C.map((v,i)=>i<n?null:100*(v/C[i-n]-1));
 const williams=C.map((v,i)=>{if(i<n-1)return null;const h=Math.max(...H.slice(i-n+1,i+1)),l=Math.min(...L.slice(i-n+1,i+1));return h===l?null:-100*(h-v)/(h-l)});
 const delta=b.map(r=>Number.isFinite(r.volume)&&Number.isFinite(r.takerBuy)&&r.takerBuy>=0&&r.takerBuy<=r.volume?2*r.takerBuy-r.volume:null);
 let cumulative=0;
 const cvd=delta.map(v=>{if(v===null){cumulative=0;return null}return cumulative+=v});
 return {DELTA:delta,CVD:cvd,CCI:cci,ROC:roc,WILLIAMS:williams,OPEN:b.map(r=>r.open),HIGH:H,LOW:L,CLOSE:C,VOLUME:V,SMA:sma,EMA:smooth(C,n),
 WMA:roll(C,n,w=>sum(w.map((x,j)=>x*(j+1)))*2/(n*(n+1))),
 RSI:plus.map((x,i)=>x===null||x+minus[i]===0?null:100*x/(x+minus[i])),
 MACD:macd,SIGNAL:smooth(macd,9),ATR:atr,ADX:smooth(dx,n,1/n),
 BB_UP:sma.map((x,i)=>x===null?null:x+2*std[i]),BB_LOW:sma.map((x,i)=>x===null?null:x-2*std[i]),
 STOCH:stoch,STOCH_D:roll(stoch,3),TENKAN:ten,KIJUN:kij,
 SPAN_A:C.map((_,i)=>i>=26&&kij[i-26]!=null?(ten[i-26]+kij[i-26])/2:null),
 SPAN_B:C.map((_,i)=>span[i-26]??null),SUPERTREND:supertrend,VWAP:vwap,
 OBV:C.map((_,i)=>obv=obv==null||V[i]==null?null:obv+(i?Math.sign(change[i])*V[i]:0)),
 MOMENTUM:C.map((x,i)=>i<n?null:x-C[i-n]),SUPPORT:low,RESISTANCE:high,
 VOLATILITY:roll(C.map((x,i)=>i?Math.log(x/C[i-1]):null),n,w=>100*sigma(w)),
 CHANGE:C.map((x,i)=>i<n?null:100*(x/C[i-n]-1)),
 VOL_Z:V.map((x,i)=>i&&vs[i-1]&&x!=null?(x-volumes[i-1])/vs[i-1]:null)};
}
function liquidity(book){
 const top=book.bids[0][0],ask=book.asks[0][0],sizes=a=>sum(a.map(v=>v[1]));
 const buy=sizes(book.bids),sell=sizes(book.asks);
 const all=[...book.bids,...book.asks],peak=Math.max(...all.map(v=>v[1]));
 return {bid:top,ask,spread:ask-top,imbalance:(buy-sell)/(buy+sell),buy,sell,peak,concentration:peak/(buy+sell),threshold:3*(buy+sell)/all.length}
}
function clusters(rows,seconds,step){
 if(!Number.isInteger(seconds)||seconds<1||!(step>0)||!Number.isFinite(step))throw Error('Интервал и шаг цены должны быть положительными');
 const buckets=new Map();
 for(const t of rows){
  const time=Math.floor(t.time/(seconds*1000))*seconds*1000;
  const price=Math.floor(t.price/step+1e-9)*step;
  if(!buckets.has(time))buckets.set(time,new Map());
  const levels=buckets.get(time);
  if(!levels.has(price))levels.set(price,{price,buy:0,sell:0});
  levels.get(price)[t.side]+=t.size
 }
 return [...buckets].sort(([a],[b])=>a-b).map(([time,levels])=>({time,levels}))
}
function profile(rows){
 const levels=new Map(),cvd=[];let delta=0;
 for(const r of rows){
  const a=levels.get(r.price)||{price:r.price,buy:0,sell:0,volume:0};
  a[r.side]+=r.size;a.volume+=r.size;levels.set(r.price,a);
  delta+=r.side==='buy'?r.size:-r.size;
  cvd.push({time:r.time,value:delta});
 }
 const list=[...levels.values()].sort((x,y)=>x.price-y.price);
 if(!list.length)return null;
 const volume=sum(list.map(r=>r.volume)),poc=list.reduce((x,y)=>x.volume>=y.volume?x:y);
 let lo=list.indexOf(poc),hi=lo,va=poc.volume;
 while(va<.7*volume&&(lo||hi+1<list.length)){
  if((list[lo-1]?.volume||0)>(list[hi+1]?.volume||0))va+=list[--lo].volume;
  else va+=list[++hi].volume;
 }
 return {list,poc:poc.price,val:list[lo].price,vah:list[hi].price,delta,volume,cvd}
}
function compare(A,B){
 const byTime=new Map(B.map(r=>[r.time,r.close]));
 const together=A.filter(r=>byTime.has(r.time)).map(r=>[r.close,byTime.get(r.time)]);
 if(!together.length)return {};
 const [a,b]=together.at(-1);
 const returns=k=>together.slice(1).map((p,i)=>Math.log(p[k]/together[i][k]));
 const x=returns(0),y=returns(1),mx=avg(x),my=avg(y),den=sigma(x)*sigma(y);
 return {count:x.length,correlation:x.length>=3&&den?avg(x.map((v,i)=>(v-mx)*(y[i]-my)))/den:null,difference:a-b,percent:100*(a/b-1)}
}
// Restricted expression grammar. No JS, property access, function calls or lookahead.
function compile(expression,names){
 const s=String(expression).trim().toUpperCase();
 if(!s||s.length>512)throw Error('Формула 1–512 символов');
 const tokens=s.match(/\d+(?:\.\d+)?|[A-Z_][A-Z_0-9]*|>=|<=|!=|==|[()+*/<>-]/g)||[];
 if(tokens.join('')!==s.replace(/\s/g,''))throw Error('Недопустимый символ');
 const rank={OR:1,AND:2,'>':3,'<':3,'>=':3,'<=':3,'==':3,'!=':3,'+':4,'-':4,'*':5,'/':5};
 let p=0;
 function read(min){
  const t=tokens[p++];let fn;
  if(t==='('){fn=read(1);if(tokens[p++]!==')')throw Error('Нужна скобка )')}
  else if(t==='-'||t==='NOT'){const child=read(t==='NOT'?3:6);fn=i=>{const v=child(i);return v==null?null:t==='-'?-v:Number(!v)}}
  else if(/^\d/.test(t))fn=()=>Number(t);
  else if(Object.hasOwn(names,t))fn=i=>names[t][i];
  else throw Error('Неизвестное поле '+String(t));
  while((rank[tokens[p]]||0)>=min){
   const op=tokens[p++],left=fn,right=read(rank[op]+1);
   fn=i=>{
    const a=left(i),b=right(i);
    if(!Number.isFinite(a)||!Number.isFinite(b))return null;
    switch(op){
     case '+':return a+b;case '-':return a-b;case '*':return a*b;case '/':return b?a/b:null;
     case '>':return +(a>b);case '<':return +(a<b);case '<=':return +(a<=b);case '>=':return +(a>=b);
     case '==':return +(a===b);case '!=':return +(a!==b);case 'AND':return +(!!a&&!!b);case 'OR':return +(!!a||!!b);
    }
   };
  }
  return fn;
 }
 const evalAt=read(1);
 if(p!==tokens.length)throw Error('Лишнее выражение');
 return evalAt;
}
function stats(history){
 let capital=1,high=1,drawdown=0,profit=0,loss=0;
 for(const trade of history){
  const v=trade.net;
  if(v>0)profit+=v;else loss-=v;
  capital*=1+v/100;high=Math.max(high,capital);
  drawdown=Math.max(drawdown,100*(1-capital/high))
 }
 return {profitFactor:loss?profit/loss:null,drawdown,net:100*(capital-1),history}
}
function contiguous(a,step,n){
 let start=0;const out={};
 for(let i=1;i<=a.length;i++)if(i===a.length||a[i].time-a[i-1].time!==step){
  const part=technical(a.slice(start,i),n);
  for(const [k,v] of Object.entries(part))(out[k]||=[]).push(...v);
  start=i
 }
 return a.length?out:technical([],n)
}
function test(a,b,c,now){
 const step=c.minutes*60,stepB=c.otherMinutes*60;
 const fields=contiguous(a,step,c.period);
 const fee=Number(c.fee??0)/10000,slip=Number(c.slip??0)/10000,history=[];
 if(![fee,slip].every(v=>Number.isFinite(v)&&v>=0&&v<1))throw Error('Расходы 0–9999 б.п.');
 if(b.length){
  const data=contiguous(b,stepB,c.period);let j=-1;
  const indices=a.map(r=>{const t=r.time+step;while(j+1<b.length&&b[j+1].time+stepB<=t)j++;return j<0||t-b[j].time>=2*stepB?-1:j});
  for(const k of Object.keys(data))fields['B_'+k]=indices.map(index=>data[k][index]??null);
 }
 const fn=compile(c.expression,fields),signals=[],outcomes=[];let latest=null;
 for(let i=0;i<a.length&&a[i].time+step<=now;i++){
  const value=fn(i);
  latest=Number.isFinite(value)?value:null;
  if(!latest)continue;
  signals.push(a[i].time);
  const next=a[i+1];
  if(next&&next.time===a[i].time+step&&next.time+step<=now){
   const entry=next.open*(1+slip),exit=next.close*(1-slip);
   const net=100*(exit*(1-fee)/(entry*(1+fee))-1);
   outcomes.push(net);history.push({signal:a[i].time,entryTime:next.time,exitTime:next.time+step,entry,exit,net})
  }
 }
 return {...stats(history),signals,latest,count:outcomes.length,wins:outcomes.filter(x=>x>0).length,mean:outcomes.length?avg(outcomes):null}
}
function evaluate(a,b,c,end,strategy){return [contiguous(a,c.minutes*60,c.period),strategy?test(a,b,c,end):null]}
return {clusters,evaluate,technical,profile,liquidity,compare,compile,test};
})();
if(typeof module!=='undefined')module.exports=Analytics;else if(typeof window!=='undefined')window.Analytics=Analytics;
else self.onmessage=({data:d})=>{
 try{self.postMessage({id:d.id,value:Analytics[d.name](...d.args)})}
 catch(e){self.postMessage({id:d.id,error:e.message})}
};
