'use strict';
const {JSDOM}=require('jsdom'),fs=require('fs'),assert=require('assert/strict');
const dom=new JSDOM('<main></main>',{runScripts:'outside-only',pretendToBeVisual:true,url:'https://localhost/'});
const w=dom.window,root=w.document.querySelector('main');
const layout={cards:['mx_chart','mx_strategy','mx_metric','mx_value_CCI','mx_sessions','mx_catalog','mx_search'].map((type,i)=>({type,id:''+i}))};
const ws={};
let last,lastOther;
try{
 for(const f of ['analytics','universe','platform','feeds','archive','streams','market-ui','layouts'])w.eval(fs.readFileSync(f+'.js','utf8'));
 w.MarketChart=(host,config)=>({update(a,d,b){last=a;if(config.other)lastOther=b},destroy(){}});
 w.Worker=class{postMessage({id,name,args}){this.onmessage({data:{id,value:w.Analytics[name](...args)}})}terminate(){}};
 const bars=Array.from({length:80},(_,i)=>({time:900*(i+1),open:10,high:12,low:9,close:11,volume:1}));
 w.Feeds.subscribe=(c,kind,fn)=>{fn({source:c.source,market:'Spot',at:Date.now(),rows:bars,ms:12,gaps:0});return ()=>{}};
 function render(){
  root.innerHTML=layout.cards.map(c=>'<section data-mx="'+c.id+'"></section>').join('');
  w.TradixMarkets.mount(root,layout,ws,()=>{},render)
 }
 render();
 assert.equal(last.length,80);
 const card=layout.cards[0].market;
 card.group=layout.cards[2].market.group='a';card.other='Coinbase';card.otherMinutes=15;
 render();assert.equal(lastOther.length,80);
 const asset=root.firstChild.querySelector('input');asset.value='ETH';asset.onchange();
 assert.equal(layout.cards[2].market.asset,'ETH');assert.equal(layout.cards[1].market.asset,'BTC');
 const replay=root.children[1].querySelector('input[type=range]');replay.value=40;replay.oninput();
 assert.equal(last.length,40);
 assert.match(root.children[1].textContent,/просадка/);
 assert.match(root.children[3].textContent,/CCI =/);
 const copy=w.TradixLayouts.portable(layout,layout.cards.map(c=>c.type));
 assert.equal(copy.cards[0].market.group,'a');
 assert.ok(!JSON.stringify(copy).includes('apikey'));
 console.log('Widget group, isolated asset, comparison, replay, cost report, indicator and portable settings passed')
}finally{w.TradixMarkets?.stop();w.close()}
