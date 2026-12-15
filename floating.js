'use strict';
window.TradixFloating=(()=>{
  const controls=['btnOpenWorkspace','btnOpenSupport','btnOpenProfile','shellBalance','btnOpenDevGear','shellEdit','navTabs'];
  const get=id=>document.getElementById(id);
  const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
  function paint(c){
    let any=false;
    for(const id of controls){
      const el=get(id),r=c.floating?.[id];
      if(!el)continue;
      el.classList.toggle('td-floating',!!r);
      if(r){
        any=true;
        for(const k of ['x','y','w','h'])el.style.setProperty('--td-'+k,Number(r[k])+'px');
      }
    }
    document.body.classList.toggle('td-custom',any);
  }
  function arrange(c,done){
    const backup=JSON.stringify(c.floating||{});
    c.floating=JSON.parse(backup);
    const veil=document.createElement('div');
    veil.id='td-arrange';
    veil.innerHTML='<aside><b>Расстановка</b><label><input type="checkbox"> Сетка · 10 px</label><button type="button" data-clear>В панели</button><button type="button" data-cancel>Отмена</button><button type="button" data-done>Готово</button></aside>';
    document.body.append(veil);
    const grid=veil.querySelector('input');
    grid.checked=!!c.snap;
    const sync=()=>veil.classList.toggle('with-grid',grid.checked);
    grid.onchange=sync;sync();
    const rect=el=>{
      const r=el.getBoundingClientRect();
      return {x:r.left,y:r.top,w:r.width,h:r.height};
    };
    const set=(node,r)=>Object.assign(node.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
    function draw(){
      veil.querySelectorAll('div').forEach(d=>d.remove());
      for(const id of controls){
        const el=get(id),r=rect(el);
        if(!r.w||!r.h)continue;
        const node=document.createElement('div');
        node.innerHTML='<i></i>';
        node.title='Перетащите элемент или потяните за угол';
        node.dataset.control=id;set(node,r);veil.appendChild(node);
        node.onpointerdown=e=>{
          if(e.button!==0)return;
          e.preventDefault();
          const start=rect(node),resize=e.target!==node;
          node.setPointerCapture(e.pointerId);
          node.style.zIndex=2;
          node.onpointermove=ev=>{
            const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;
            const snap=v=>Math.round(v/(grid.checked?10:1))*(grid.checked?10:1);
            const b={...start};
            if(resize){
              b.w=limit(snap(start.w+dx),28,innerWidth-start.x);
              b.h=limit(snap(start.h+dy),28,innerHeight-start.y-38);
            }else{
              b.x=limit(snap(start.x+dx),0,innerWidth-b.w);
              b.y=limit(snap(start.y+dy),0,innerHeight-b.h-38);
            }
            c.floating[id]=b;paint(c);set(node,b);
          };
          node.onpointerup=node.onpointercancel=()=>{node.onpointermove=null;draw()};
        };
      }
    }
    const key=e=>{if(e.key==='Escape'){e.preventDefault();exit(false)}};
    function exit(commit){
      if(commit)c.snap=grid.checked;
      else c.floating=JSON.parse(backup);
      window.removeEventListener('keydown',key);
      window.removeEventListener('resize',draw);
      veil.remove();paint(c);done();
    }
    veil.querySelector('[data-clear]').onclick=()=>{c.floating={};paint(c);draw()};
    veil.querySelector('[data-cancel]').onclick=()=>exit(false);
    veil.querySelector('[data-done]').onclick=()=>exit(true);
    window.addEventListener('keydown',key);window.addEventListener('resize',draw);
    draw();
  }
  return {paint,arrange};
})();
