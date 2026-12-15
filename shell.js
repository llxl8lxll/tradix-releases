'use strict';
window.TradixShell = (() => {
  const q = s => document.querySelector(s);
  const parts = {
    workspace:['#btnOpenWorkspace','Workspace'],
    support:['#btnOpenSupport','Пополнение и вывод','showBalance'],
    profile:['#btnOpenProfile','Профиль','showProfile'],
    balance:['#shellBalance','Баланс'],
    gear:['#btnOpenDevGear','Модули'],
    edit:['#shellEdit','Редактор интерфейса']
  };
  const positions=['top','left','right','bottom'];
  const defaults=()=>({position:'top',bar:'top',width:194,size:32,skin:'slate',paint:{},font:12,round:4,space:4,accent:'#18acd6',footer:true,amount:true,order:Object.keys(parts),hidden:['balance'],tabs:[],off:[],labels:{},pins:[]});
  let context,preview,dialog,drag;
  const unique=(list,all)=>Array.from(new Set([...(Array.isArray(list)?list:[]),...all])).filter(id=>all.includes(id));
  function model(){
    const ws=context.workspace;
    const config={...defaults(),...ws.shell};
    if(!ws.shell?.skin && config.accent==='#ff802e')config.accent='#18acd6';
    config.order=unique(config.order,Object.keys(parts));
    config.tabs=unique(config.tabs,context.tabs.map(t=>t.id));
    config.menu=ws.showNav!==false && !ws.blankMode;
    config.hidden=config.order.filter(id=>parts[id][2]?ws[parts[id][2]]===false:config.hidden.includes(id));
    return config;
  }
  function paint(){
    const c=preview||model(), body=document.body,nav=q('#navTabs');
    window.TradixTerminal?.apply(c);
    const dock=positions.includes(c.position)?c.position:'top';
    if(nav.parentElement!==body)body.insertBefore(nav,q('main.container'));
    body.dataset.dock=c.menu?dock:'off';
    if(dialog)dialog.classList.toggle('opposite',dock==='right');
    body.dataset.strip=c.bar==='bottom'?'bottom':'top';
    body.style.setProperty('--rail',Math.min(296,Math.max(140,Number(c.width)||194))+'px');
    body.style.setProperty('--control',Math.min(52,Math.max(30,Number(c.size)||38))+'px');
    body.style.setProperty('--editor-accent',/^#[0-9a-f]{6}$/i.test(c.accent)?c.accent:'#ff802e');
    q('.brand-wrap').classList.remove('mod-hidden','shell-off');
    q('.bottom-bar-left').classList.toggle('shell-off',!c.footer);
    q('#headerBal').classList.toggle('shell-off',!c.amount);
    q('#shellBalance').textContent=context.balance;
    q('#shellBalance').onclick=()=>q('#btnOpenSupport').click();
    q('#shellEdit').onclick=open;
    c.order.forEach((key,i)=>{
      const el=q(parts[key][0]);
      el.style.order=i;
      el.classList.toggle('shell-off',c.hidden.includes(key));
      if(parts[key][2]) el.classList.toggle('mod-hidden',key==='profile'&&!context.profileEnabled);
    });
    nav.classList.toggle('mod-hidden',!c.menu);
    nav.querySelectorAll('[data-card-shortcut]').forEach(el=>el.remove());
    for(const card of context.workspace.terminal?.cards||[]){
      if(!card.shortcut)continue;
      const b=document.createElement('button');
      b.type='button';b.className='nav-tab';b.dataset.cardShortcut=card.id;
      b.textContent='◆ '+card.title;b.title='Показать на панели';
      b.style.order=c.tabs.length+1;
      b.onclick=()=>context.focusCard(card);
      nav.appendChild(b);
    }
    nav.querySelectorAll('[data-pin]').forEach(el=>el.remove());
    nav.querySelectorAll('[data-section]').forEach(btn=>{
      const id=btn.dataset.section;
      btn.style.order=c.tabs.indexOf(id);
      btn.textContent=c.labels[id]||context.tabs.find(t=>t.id===id)?.label||id;
      btn.classList.toggle('shell-off',c.off.includes(id));
    });
    for(const item of context.workspace.layouts||[]){
      if(!c.pins.includes(item.id))continue;
      const btn=document.createElement('button');
      btn.dataset.pin=item.id;
      btn.type='button';
      btn.className='nav-tab'+(context.active==='workspace'&&context.workspace.active===item.id?' active':'');
      btn.textContent='◇ '+item.name;
      btn.style.order=c.tabs.length;
      btn.onclick=()=>context.visit(item.id);
      nav.appendChild(btn);
    }
    window.TradixFloating?.paint(c);
    q('#shellRescue').hidden=!c.hidden.includes('edit');
  }
  function toggle(a,value,on){
    const i=a.indexOf(value);
    if(on&&i<0)a.push(value);
    if(!on&&i>=0)a.splice(i,1);
  }
  function open(){
    if(!context||preview)return;
    preview=JSON.parse(JSON.stringify(model()));
    dialog=document.createElement('dialog');
    dialog.id='shellDesigner';
    dialog.innerHTML=`<form><header><div><small>TRADIX　 /　 WORKSPACE</small><h2>Интерфейс</h2></div><button type="button" data-close aria-label="Закрыть">×</button></header>
      <section>
      <h3>Оформление терминала</h3><div data-palette></div>
      <label>Размер текста<input type="range" data-key="font" min="10" max="18"></label>
      <label>Скругление<input type="range" data-key="round" min="0" max="22"></label>
      <label>Отступы<input type="range" data-key="space" min="0" max="24"></label>
      <h3>Расположение</h3><button type="button" data-arrange>Свободная расстановка</button><p>Перетащите кнопки и меню за рамку, измените размер за угол. «В панели» возвращает их на место.</p>
      <label>Меню<select data-key="position"><option value="top">Сверху</option><option value="left">Слева</option><option value="right">Справа</option><option value="bottom">Снизу</option></select></label>
      <label>Ширина меню<input data-key="width" type="range" min="140" max="296"></label>
      <label>Панель действий<select data-key="bar"><option value="top">Сверху</option><option value="bottom">Снизу</option></select></label>
      <label>Размер кнопок<input type="range" data-key="size" min="30" max="52"></label>
      <label>Цвет акцента<input type="color" data-key="accent"></label>
      <label>Показывать меню<input type="checkbox" data-key="menu"></label>
      <label>Кнопки нижней панели<input type="checkbox" data-key="footer"></label>
      <label>Сумма в профиле<input type="checkbox" data-key="amount"></label>
      <h3>Панель действий</h3><p>Перетаскивайте строки за ⠿ или используйте стрелки.</p><div data-list="order"></div>
      <h3>Разделы меню</h3><p>Доступность разделов зависит от включённых модулей.</p><div data-list="tabs"></div>
      <h3>Закрепить рабочие пространства</h3><div data-pins></div>
      <p>Alt + I открывает редактор даже при скрытом меню. Сброс меняет только интерфейс.</p>
      <button type="button" data-reset>Сбросить интерфейс</button></section>
      <footer><button type="button" data-close>Отмена</button><button type="submit">Сохранить</button></footer></form>`;
    document.body.appendChild(dialog);
    dialog.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>finish(false));
    dialog.querySelector('[data-arrange]').onclick=()=>{
      dialog.close();
      window.TradixFloating.arrange(preview,()=>{paint();dialog.showModal()});
    };
    dialog.oncancel=e=>{e.preventDefault();finish(false)};
    dialog.querySelector('form').onsubmit=e=>{e.preventDefault();finish(true)};
    dialog.querySelector('[data-reset]').onclick=()=>{
      preview={...defaults(),tabs:context.tabs.map(t=>t.id),menu:true};
      populate();paint();
    };
    populate();paint();dialog.showModal();
  }
  function finish(commit){
    const next=preview;preview=null;
    dialog.close();dialog.remove();dialog=null;
    if(commit){
      const ws=context.workspace;
      const {menu,...shell}=next;
      ws.shell=shell;ws.showNav=menu;
      if(menu)ws.blankMode=false;
      for(const [id,def] of Object.entries(parts))if(def[2])ws[def[2]]=!shell.hidden.includes(id);
      context.save();
    }else paint();
  }
  function populate(){
    window.TradixTerminal?.themeEditor(dialog,preview,()=>{populate();paint()});
    dialog.querySelectorAll('[data-key]').forEach(input=>{
      const key=input.dataset.key;
      const check=input.type==='checkbox';
      if(check)input.checked=preview[key];else input.value=preview[key];
      input.oninput=()=>{preview[key]=check?input.checked:input.type==='range'?Number(input.value):input.value;paint()};
    });
    for(const prop of ['order','tabs']){
      const target=dialog.querySelector('[data-list="'+prop+'"]');
      target.replaceChildren();
      const list=preview[prop],tab=prop==='tabs',hidden=tab?preview.off:preview.hidden;
      const move=(from,to)=>{
        if(from===to||to<0||to>=list.length)return;
        list.splice(to,0,list.splice(from,1)[0]);populate();paint();
      };
      list.forEach((id,i)=>{
        const row=document.createElement('div');
        row.className='shell-row';
        row.innerHTML='<span draggable="true">⠿</span><input type="checkbox"><input maxlength="32"><button type="button" aria-label="Выше">↑</button><button type="button" aria-label="Ниже">↓</button>';
        const [handle,check,label,up,down]=row.children;
        const name=tab?context.tabs.find(t=>t.id===id).label:parts[id][1];
        check.checked=!hidden.includes(id);check.setAttribute('aria-label','Показать '+name);
        check.onchange=()=>{toggle(hidden,id,!check.checked);paint()};
        label.value=tab?preview.labels[id]||name:name;
        label.setAttribute('aria-label',name);label.readOnly=!tab;
        label.oninput=()=>{preview.labels[id]=label.value.trim();paint()};
        up.disabled=!i;down.disabled=i===list.length-1;
        up.onclick=()=>move(i,i-1);down.onclick=()=>move(i,i+1);
        handle.ondragstart=e=>{drag={prop,i};e.dataTransfer.setData('text/plain',id)};
        handle.ondragend=()=>{drag=null};
        row.ondragover=e=>{if(drag?.prop===prop)e.preventDefault()};
        row.ondrop=e=>{e.preventDefault();if(drag?.prop===prop)move(drag.i,i);drag=null};
        target.appendChild(row);
      });
    }
    const pins=dialog.querySelector('[data-pins]');pins.replaceChildren();
    for(const item of context.workspace.layouts||[]){
      const label=document.createElement('label'),check=document.createElement('input');
      check.type='checkbox';check.checked=preview.pins.includes(item.id);
      check.onchange=()=>{toggle(preview.pins,item.id,check.checked);paint()};
      label.append(item.name,check);pins.appendChild(label);
    }
  }
  if(window.ResizeObserver){
    const measure=new ResizeObserver(()=>{
      const bar=q('.topbar'),body=document.body;
      body.style.setProperty('--actual-height',bar.offsetHeight+'px');
    });
    measure.observe(q('.topbar'));
  }
  window.addEventListener('keydown',e=>{if(e.altKey&&e.code==='KeyI'){e.preventDefault();open()}});
  return {render(ctx){context=ctx;q('#shellRescue').onclick=open;paint()},open};
})();
