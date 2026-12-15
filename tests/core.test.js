(async()=>{
const assert = require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const core=require('../core'), db=require('../storage');
const row={'trade id':'389',asset:'EUR/USD','open time':'2026-12-12 12:02:05',direction:'up',amount:'10',pnl:'8,5',result:'WIN',account:'real'};
const state={days:[{entries:[]}]};
const add=(_,entry)=>state.days[0].entries.push(entry);
assert.equal(core.ingest(state,[row,row],add,42),1);
assert.equal(state.days[0].entries[0].pnlOverride,8.5);
assert.equal(core.closedDeal({...row,result:'LOSE',pnl:'-10'}).entry.result,'-');
for(const change of [{account:'demo'},{pnl:''},{amount:'0'},{result:'LOSE'},{'open time':'2026-02-30 12:00:00'},{asset:'<b>'}]) assert.equal(core.closedDeal({...row,...change}),undefined);
const layout={cards:[{id:'a',config:{period:3}}]};
core.duplicate(layout,'a','b').config.period=9;
assert.equal(layout.cards[0].config.period,3);
state.workspace={layouts:[layout]};
const dir=fs.mkdtempSync(path.join(__dirname,'tmp-')), file=path.join(dir,'db.json');
try{
 assert.ok((await Promise.all([db.save(file,state),db.save(file,state)])).every(r=>r.ok));
 const loaded=db.load(file);
 assert.deepEqual(loaded,state);
 loaded.days[0].entries=[];
 assert.equal(core.ingest(loaded,[row],add,43),0);
 assert.ok((await db.save(file,loaded)).ok);
 assert.deepEqual(db.load(file+'.bak'),state);
 fs.writeFileSync(file,'broken');
 assert.equal((await db.save(file,state)).ok,false);
 assert.equal(fs.readFileSync(file,'utf8'),'broken');
}finally{fs.rmSync(dir,{recursive:true});}
console.log('CORE: journal, duplicate, restart, backups and corruption checks passed');

})().catch(e=>{console.error(e); process.exitCode=1});