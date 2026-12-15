'use strict';
window.TradixFree = (()=>{
  const positive=(n,min)=>Math.max(min,Math.round(Number(n)||0));
  const snap=(n,on)=>on?Math.round(n/10)*10:Math.round(n);
  function geometry(start,dx,dy,edge,on){
    const r={...start};
    if(!edge){
      r.x=positive(snap(start.x+dx,on),0);
      r.y=positive(snap(start.y+dy,on),0);
    }
    if(edge.includes('e'))r.w=positive(snap(start.w+dx,on),80);
    if(edge.includes('s'))r.h=positive(snap(start.h+dy,on),50);
    if(edge.includes('w')){
      r.x=Math.max(0,Math.min(start.x+start.w-80,snap(start.x+dx,on)));
      r.w=start.x+start.w-r.x;
    }
    if(edge.includes('n')){
      r.y=Math.max(0,Math.min(start.y+start.h-50,snap(start.y+dy,on)));
      r.h=start.y+start.h-r.y;
    }
    return r;
  }
  function style(el,r){
    Object.assign(el.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
  }
  function attach(root,layout,ws,persist,repaint){
    const canvas=root.querySelector('#workspaceGrid');
    const cards=[...canvas.querySelectorAll('[data-ws-card]')];
    const gap=Number(ws.theme?.gap??12),width=canvas.clientWidth||840;
    let right=0,y=0,line=0;
    const grid=root.querySelector('#wsSnap');
    grid.checked=layout.snap===true;
    canvas.classList.toggle('snap-on',grid.checked);
    grid.onchange=()=>{layout.snap=grid.checked;canvas.classList.toggle('snap-on',grid.checked);persist()};
    const fields=['x','y','w','h'];
    function sync(card){
      if(ws.selectedCardId!==card.id)return;
      fields.forEach(k=>{const node=root.querySelector('#wsBox_'+k);if(node)node.value=card.box[k]});
    }
    const elevated=card=>{
      layout.cards.slice().sort((a,b)=>(a.layer||0)-(b.layer||0)).forEach((c,i)=>c.layer=i+1);
      card.layer=cards.length+1;
      cards.forEach((el,i)=>el.style.zIndex=layout.cards[i].layer);
    };
    cards.forEach((el,i)=>{
      const card=layout.cards[i];
      const fraction=card.columns?Number(card.columns)/12:({small:1/3,medium:1/2,large:1}[card.size]||.5);
      const w=Math.max(100,Math.round((width+gap)*fraction-gap));
      const h=positive(card.height||(['mx_chart','mx_strategy','mx_site'].includes(card.type)?490:230),50);
      if(!card.box){
        if(right && right+w>width+1){y+=line+gap;right=0;line=0}
        card.box={x:right,y,w,h};
      }
      const r=card.box;
      for(const k of fields)r[k]=positive(r[k],k==='w'?80:k==='h'?50:0);
      if(r.y>y){line=0;right=0;y=r.y}
      line=Math.max(line,r.y+r.h-y);right=Math.max(right,r.x+r.w+gap);
      style(el,r);sync(card);
      el.style.zIndex=card.layer||i+1;
      el.classList.toggle('is-narrow',r.w<285);
      el.querySelector('[data-ws-resize]').dataset.edge='se';
      for(const side of ['n','s','e','w','ne','nw','sw']){
        const handle=document.createElement('span');
        handle.dataset.edge=side;el.appendChild(handle);
      }
      el.addEventListener('pointerdown',e=>{
        if(e.button!==0||e.isPrimary===false||e.target.closest('button,input,select,textarea,a'))return;
        const grab=e.target.closest('[data-edge],.ws-card-head');
        if(!grab)return;
        e.preventDefault();e.stopPropagation();
        const edge=grab.dataset.edge||'',start={...card.box};
        const x=e.clientX+canvas.scrollLeft,top=e.clientY+canvas.scrollTop;
        let moved=false;
        grab.setPointerCapture?.(e.pointerId);
        function move(ev){
          if(ev.pointerId!==e.pointerId)return;
          const dx=ev.clientX+canvas.scrollLeft-x,dy=ev.clientY+canvas.scrollTop-top;
          if(!moved&&!dx&&!dy)return;
          if(!moved){moved=true;elevated(card);el.classList.add('is-moving')}
          card.box=geometry(start,dx,dy,edge,grid.checked);
          style(el,card.box);sync(card);
          el.classList.toggle('is-narrow',card.box.w<285);
        }
        function end(ev){
          if(ev.pointerId!==e.pointerId)return;
          grab.removeEventListener('pointermove',move);
          grab.removeEventListener('pointerup',end);
          grab.removeEventListener('pointercancel',end);
          grab.removeEventListener('lostpointercapture',end);
          if(!moved)return;
          if(ev.type==='pointercancel'){card.box=start;style(el,start);sync(card)}
          el.classList.remove('is-moving');
          ws.selectedCardId=card.id;
          persist();
          repaint();
        }
        grab.addEventListener('pointermove',move);
        for(const name of ['pointerup','pointercancel','lostpointercapture'])grab.addEventListener(name,end);
      });
    });
    const selected=layout.cards.find(c=>c.id===ws.selectedCardId);
    for(const key of fields){
      const input=root.querySelector('#wsBox_'+key);
      if(!input||!selected)continue;
      input.onchange=()=>{
        if(input.value!==''&&Number.isFinite(input.valueAsNumber)){
          selected.box[key]=positive(snap(input.valueAsNumber,grid.checked),key==='w'?80:key==='h'?50:0);
        }
        repaint();
      };
    }
    const front=root.querySelector('#wsFront');
    if(front&&selected)front.onclick=()=>{elevated(selected);repaint()};
    const reset=root.querySelector('#wsFit');
    reset.onclick=()=>{
      if(!confirm('Заново разместить карточки на холсте? Данные журнала сохранятся.'))return;
      layout.cards.forEach(c=>{delete c.box;delete c.layer});
      repaint();
    };
    canvas.scrollLeft=layout.scrollX||0;canvas.scrollTop=layout.scrollY||0;
    canvas.onscroll=()=>{layout.scrollX=canvas.scrollLeft;layout.scrollY=canvas.scrollTop};
  }
  return {attach,geometry};
})();

// Independent coordinates for the built-in sections, including cards that can
// be hidden by the module chooser. Never use the translated title as a key.
window.TradixSections=(()=>{
  let observer,container,ctx;
  function mount(){
    if(!container?.isConnected)return;
    container.querySelectorAll('.module-grid').forEach((board,group)=>{
      if(board.dataset.positioned)return;
      const nodes=Array.from(board.children).filter(el=>el.classList.contains('card'));
      if(!nodes.length)return;
      const counts={};
      const entries=nodes.map((el,i)=>{
        const name=Array.from(el.classList).find(v=>v.startsWith('td-key-'))||'item'+i;
        counts[name]=(counts[name]||0)+1;
        return {el,id:name+'-'+counts[name]};
      });
      board.dataset.positioned='yes';
      const key=ctx.tab+'-'+group;
      const store=ctx.ws.sectionPositions ||= {};
      const data=store[key] ||= {boxes:{}};
      const tools=document.createElement('div');
      tools.className='td-place-tools';
      tools.innerHTML='<button type="button" class="btn btn-xs">Расстановка</button><label hidden><input type="checkbox"> Сетка · 10 px</label><button type="button" class="btn btn-xs" hidden>Вернуть размеры и позиции</button>';
      board.before(tools);
      const [edit,label,reset]=tools.children;
      const grid=label.firstElementChild;
      grid.checked=!!data.snap;
      grid.onchange=()=>{data.snap=grid.checked;board.classList.toggle('snap-on',grid.checked);ctx.save()};
      let editing=false;
      function fit(){
        board.style.height=Math.max(160,...entries.map(({el,id})=>el.classList.contains('mod-hidden')?0:(data.boxes[id]?.y||0)+(data.boxes[id]?.h||0)))+24+'px';
      }
      function put(el,r){
        Object.assign(el.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px',zIndex:r.z||1});
      }
      function arrange(){
        const base=board.getBoundingClientRect();
        const measured=entries.map(({el})=>el.getBoundingClientRect());
        entries.forEach(({el,id},i)=>{
          const rect=measured[i];
          if(!rect.width||!rect.height)return;
          const r=data.boxes[id] ||= {x:Math.round(rect.left-base.left),y:Math.round(rect.top-base.top),w:Math.round(rect.width),h:Math.round(rect.height)};
          put(el,r);
          if(el.querySelector(':scope > .td-grab'))return;
          for(const edge of ['','se','nw','sw','ne','n','w','s','e']){
            const handle=document.createElement('span');
            handle.className=edge?'td-edge':'td-grab';
            if(edge)handle.dataset.edge=edge;
            handle.textContent=edge?'':'⠿';
            handle.title=edge?'Изменить размер':'Переместить';
            el.append(handle);
            handle.onpointerdown=e=>{
              if(e.button!==0)return;
              e.preventDefault();e.stopPropagation();
              handle.setPointerCapture?.(e.pointerId);
              const start={...data.boxes[id]},x=e.clientX+board.scrollLeft,y=e.clientY;
              start.z=Math.max(0,...Object.values(data.boxes).map(b=>b.z||0))+1;
              handle.onpointermove=ev=>{
                const box=window.TradixFree.geometry(start,ev.clientX+board.scrollLeft-x,ev.clientY-y,edge,grid.checked);
                put(el,box);data.boxes[id]=box;fit();
              };
              handle.onpointerup=handle.onpointercancel=ev=>{
                handle.onpointermove=null;
                if(ev.type==='pointercancel'){data.boxes[id]=start;put(el,start);fit()}
                ctx.save();
              };
            };
          }
        });
        board.classList.add('td-board');fit();
      }
      function mode(on){
        editing=on;
        edit.textContent=on?'Готово':'Расстановка';
        label.hidden=reset.hidden=!on;
        board.classList.toggle('td-editing',on);
        board.classList.toggle('snap-on',on&&grid.checked);
      }
      edit.onclick=()=>{if(!editing)arrange();mode(!editing);ctx.save()};
      reset.onclick=()=>{
        data.boxes={};board.classList.remove('td-board');board.style.height='';
        entries.forEach(({el})=>{
          for(const p of ['left','top','width','height','zIndex'])el.style[p]='';
        });
        mode(false);ctx.save();
      };
      if(Object.keys(data.boxes).length)arrange();
    });
  }
  return {render(tab,ws,save){
    observer?.disconnect();ctx={tab,ws,save};
    container=document.getElementById('tab-'+tab);
    if(!container||tab==='workspace')return;
    mount();observer=new MutationObserver(mount);
    observer.observe(container,{childList:true});
  }};
})();
