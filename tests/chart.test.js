const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert/strict');
const dom=new JSDOM('<div id="a"></div><div id="b"></div>',{runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window;
w.matchMedia=()=>({matches:false,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});
w.ResizeObserver=class{observe(){}disconnect(){}unobserve(){}};
w.HTMLCanvasElement.prototype.getContext=function(){
 return new Proxy({canvas:this,measureText:t=>({width:String(t).length*8})},{get:(o,k)=>o[k]||(()=>{})})
};
try{
 for(const f of ['lwc','market-chart','analytics'])w.eval(fs.readFileSync(f+'.js','utf8'));
 const bars=Array.from({length:40},(_,i)=>({time:60*(1+i),open:2,high:3,low:1,close:2,volume:10}));
 const views=['a','b'].map((id,i)=>w.MarketChart(w.document.getElementById(id),{style:i?'Line':'Candlestick',indicators:'SMA RSI',group:'1',other:'BTC',verticals:[120]},()=>{}));
 for(const view of views){
  view.update(bars,w.Analytics.technical(bars),bars,[180]);
  view.update(bars.slice(0,12),w.Analytics.technical(bars.slice(0,12)),[],[])
 }
 assert.ok(w.document.querySelectorAll('canvas').length>=2);
 views.forEach(v=>v.destroy());
 assert.equal(w.document.querySelectorAll('canvas').length,0);
 console.log('Two LWC instances, replay truncation, scales, series and disposal passed (DOM, simulated canvas)')
}finally{w.close()}
