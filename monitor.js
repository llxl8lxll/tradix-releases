'use strict';
// Runs inside the page. No cookies, storage, form values or network requests.
function readViewport() {
  const intersects = r => r.width>0 && r.height>0 && r.bottom>0 && r.right>0 && r.top<innerHeight && r.left<innerWidth;
  const visible = el => {
    if (!el || el.closest('input,textarea,select,form,[contenteditable],script,style,[hidden],[aria-hidden="true"]')) return false;
    const style=getComputedStyle(el);
    return style.visibility==='visible' && style.display!=='none' && Number(style.opacity)>0 && intersects(el.getBoundingClientRect());
  };
  const lines=[], rows=[], labels=[],deals=[];
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const range=document.createRange();
  let length=0;
  for(let i=0,node;i<30000 && length<16000 && (node=walker.nextNode());i++){
    const text=node.nodeValue.trim();
    if(!text || !visible(node.parentElement)) continue;
    range.selectNodeContents(node);
    if(!Array.from(range.getClientRects()).some(intersects)) continue;
    lines.push(text.slice(0,500)); length+=text.length;
  }
  const cellsOf = el => Array.from(el.querySelectorAll('td,th,[role="cell"],[role="gridcell"],[role="columnheader"]')).filter(visible);
  for(const row of Array.from(document.querySelectorAll('tr,[role="row"]')).filter(visible).slice(0,150)){
    const text=cellsOf(row).map(c=>c.innerText.trim()).join(' | ');
    if(text) rows.push(text.slice(0,500));
  }
  for(const el of Array.from(document.querySelectorAll('[aria-label],[title]')).slice(0,100).filter(visible)){
    labels.push((el.getAttribute('aria-label')||el.title||'').slice(0,160));
  }
  if(location.protocol==='https:' && /^(?:[a-z0-9-]+\.)*pocketoption\.com$/i.test(location.hostname)){
    for(const table of document.querySelectorAll('table')){
      const keys=Array.from(table.querySelectorAll('thead th')).filter(visible).map(h=>h.innerText.trim().toLowerCase());
      if(!keys.length || keys.length>32 || new Set(keys).size!==keys.length)continue;
      for(const row of Array.from(table.querySelectorAll('tbody tr')).filter(visible).slice(0,100)){
        const cells=Array.from(row.cells).filter(visible);
        if(cells.length===keys.length) deals.push(Object.fromEntries(keys.map((k,i)=>[k,cells[i].innerText.trim().slice(0,100)])));
      }
    }
  }
  return {text:lines.join(' '),rows,semantic:labels.join(' ').slice(0,1800),deals,
    title:document.title||location.hostname,url:location.origin+location.pathname,
    canvases:Array.from(document.querySelectorAll('canvas')).filter(visible).length,
    tables:Array.from(document.querySelectorAll('table,[role="grid"]')).filter(visible).length};
}
if(typeof module!=='undefined')module.exports=readViewport;
