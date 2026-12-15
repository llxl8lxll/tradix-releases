'use strict';
const TradixCore = (() => {
  function duplicate(layout, id, newId) {
    const index = layout.cards.findIndex(c => c.id === id);
    if (index < 0 || layout.cards.some(c => c.id === newId)) return;
    const copy = JSON.parse(JSON.stringify(layout.cards[index]));
    copy.id = newId;
    layout.cards.splice(index + 1, 0, copy);
    return copy;
  }

  // Parse only explicitly named columns of closed real-account rows.
  function closedDeal(row) {
    const get = (...keys) => keys.map(k => row[k]).find(Boolean) || '';
    const id = get('trade id','deal id','id сделки');
    const asset = get('asset','instrument','актив','инструмент').toUpperCase();
    const date = get('open time','время открытия');
    const direction = get('direction','направление').toLowerCase();
    const result = get('result','результат').toUpperCase();
    const amount = get('amount','сумма');
    const pnl = get('p&l','net profit','чистая прибыль','pnl');
    const number = s => /^[+-]?\d{1,10}(?:[.,]\d{1,10})?$/.test(s) ? Number(s.replace(',','.')) : NaN;
    const stake = number(amount), profit = number(pnl);
    if (!/^(real|реальный)$/i.test(get('account','счёт','счет')) ||
        !/^[\w-]{1,80}$/.test(id) || !/^[A-Z0-9][A-Z0-9 /.-]{1,28}$/.test(asset) ||
        !/^\d{4}-\d\d-\d\d [0-2]\d:[0-5]\d:[0-5]\d$/.test(date) ||
        !Number.isFinite(Date.parse(date.replace(' ','T')+'Z')) ||
        new Date(date.replace(' ','T')+'Z').toISOString().slice(0,19) !== date.replace(' ','T') ||
        !/^(up|down|call|put|вверх|вниз)$/.test(direction) ||
        !(stake > 0) || !(result === 'WIN' && profit > 0 || result === 'LOSE' && profit < 0)) return;
    const price = s => number(s) > 0 ? number(s) : null;
    return {date:date.slice(0,10), entry:{
      id:'po_'+id, asset, stake, entryTime:date.slice(11), source:'po',
      direction:/^(up|call|вверх)$/.test(direction)?'Вверх':'Вниз',
      result:result==='WIN'?'+':'-', pnlOverride:profit,
      mkEntry:price(get('entry price','цена входа')), mkExit:price(get('exit price','цена выхода')),
      note:'Pocket Option · '+id, payoutOverride:'', durationSec:0
    }};
  }
  function ingest(state, rows, add, observedAt) {
    const known = new Set(state.days.flatMap(day => day.entries.map(e => e.id)));
    const seen = state.pocketImported ||= [];
    for (const id of seen) known.add(id);
    let count = 0;
    for (const row of rows) {
      const deal = closedDeal(row);
      if (!deal || known.has(deal.entry.id)) continue;
      const {entry,date} = deal;
      entry.marketContext = {sourceId:'po', observedAt, asset:entry.asset, entry:entry.mkEntry, exit:entry.mkExit};
      add(date,entry);
      known.add(entry.id);
      seen.push(entry.id);
      count++;
    }
    return count;
  }
  return {duplicate, closedDeal, ingest};
})();
if (typeof module !== 'undefined') module.exports = TradixCore;
