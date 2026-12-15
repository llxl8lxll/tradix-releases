const assert=require('assert/strict'),A=require('../analytics'),F=require('../feeds'),TI=require('technicalindicators');
const near=(a,b,e=1e-7)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<e,JSON.stringify({a,b,e}));
const b=Array.from({length:230},(_,i)=>{const close=150+Math.sin(i/5)*10+i/6;return {time:60*i+60,open:close-1,high:close+2,low:close-3,close,volume:i+1}});
const a=A.technical(b),o={period:14,open:a.OPEN,high:a.HIGH,low:a.LOW,close:a.CLOSE,volume:a.VOLUME,values:a.CLOSE};
for(const k of ['SMA','EMA','WMA','ATR','ADX','RSI','OBV','VWAP']){
 const expected=TI[k].calculate(o).at(-1);
 near(a[k].at(-1),k==='ADX'?expected.adx:expected,k==='RSI'?.006:1e-6);
}
near(a.MACD.at(-1),TI.MACD.calculate({...o,fastPeriod:12,slowPeriod:26,signalPeriod:9,SimpleMAOscillator:false,SimpleMASignal:false}).at(-1).MACD);
near(a.STOCH.at(-1),TI.Stochastic.calculate({...o,signalPeriod:3}).at(-1).k);
near(a.BB_UP.at(-1),TI.BollingerBands.calculate({...o,stdDev:2}).at(-1).upper);
for(const [k,v] of Object.entries(A.technical(b.slice(0,120))))assert.deepEqual(v,a[k].slice(0,120),k+' future leakage');
const test={period:14,minutes:1,otherMinutes:5,expression:'(CLOSE > SMA AND NOT RSI < 50) OR B_CLOSE > 0'};
const second=b.filter((r,i)=>i%5===0);
const a1=A.test(b,second,test,6000),a2=A.test(b.slice(0,99),second.slice(0,20),test,6000);
assert.deepEqual(a1,a2);assert.ok(a1.count);
assert.deepEqual(A.test(b,second,{...test,expression:'B_CLOSE > 0'},300).signals,[]);
assert.throws(()=>A.compile('process.exit()',a));assert.equal(A.compile('CLOSE / 0',a)(0),null);
const p=A.profile([{price:1,side:'buy',size:4},{price:2,side:'sell',size:8},{price:3,side:'buy',size:1}]);
assert.deepEqual([p.poc,p.val,p.vah,p.delta],[2,1,2,-3]);
near(A.liquidity({bids:[[1,8]],asks:[[2,2]]}).imbalance,.6);
near(A.compare(b,b).correlation,1);
const c=F.aggregate(b,1,5,1e8);assert.equal(c[0].time,300);assert.equal(c[0].volume,35);
assert.ok(!F.aggregate(b.filter(r=>r.time!==420),1,5,1e8).some(r=>r.time===300));
console.log('Independent numerical checks, indicator prefixes, strategy timing, liquidity, gaps and profile passed');

const cost=A.test(b,[],{...test,expression:'1',fee:10,slip:5},6000);
assert.ok(cost.drawdown>=0&&cost.history.length===cost.count);
near(cost.history[0].net,100*(b[1].close*.9995*.999/(b[1].open*1.0005*1.001)-1));
assert.throws(()=>A.test(b,[],{...test,fee:-1},6000));
assert.equal(A.evaluate(b.filter((_,i)=>i!==20),[],test,6000,false)[0].SMA[20],null);
for(const [key,id] of [['CCI','CCI'],['ROC','ROC'],['WILLIAMS','WilliamsR']])near(a[key].at(-1),TI[id].calculate(o).at(-1));
console.log('Costs, gaps, CCI, ROC and Williams R passed');

const signed=A.technical(b.slice(0,3).map((r,i)=>({...r,volume:10,takerBuy:[6,4,8][i]})));
assert.deepEqual(signed.DELTA,[2,-2,6]);assert.deepEqual(signed.CVD,[2,0,6]);
assert.ok(a.DELTA.every(v=>v===null));
