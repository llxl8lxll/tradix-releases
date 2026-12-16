'use strict';
window.TradixSites=function(el,c,save){
 const tabs=c.tabs||=[];
 if(window.TradixPlatform&&!window.TradixPlatform.desktop){
  const input=document.createElement('input'),open=document.createElement('button');
  input.placeholder='https://';open.textContent='Открыть в браузере';
  open.onclick=()=>{try{window.TradixPlatform.open(url(input.value).href)}catch(e){input.setCustomValidity(e.message);input.reportValidity()}};
  input.oninput=()=>input.setCustomValidity('');el.append(input,open);return
 }
 const views=new Map();
 const controls=document.createElement('div'),bar=document.createElement('div'),address=document.createElement('input'),note=document.createElement('span');
 address.className='input';address.placeholder='https://…';address.style.width='45%';
 el.classList.add('sitePanel');bar.className=controls.className='siteTools';
 const favorites=c.favorites||=[],directory=document.createElement('select');
 directory.className='input';directory.style.width='155px';
 function menu(){
  directory.replaceChildren(new Option('Каталог сайтов',''));
  for(const href of new Set([...favorites,'https://www.tradingview.com/','https://pocketoption.com/','https://www.coinglass.com/','https://www.binance.com/'])){
   try{directory.add(new Option((favorites.includes(href)?'★ ':'')+url(href).hostname,href))}catch{}
  }
 }
 directory.onchange=()=>{if(directory.value){address.value=directory.value;navigate(true);directory.value=''}};
 menu();controls.append(directory);el.append(bar,controls,note);
 if(!Number.isInteger(c.index)||c.index<0||c.index>=tabs.length)c.index=0;
 const active=()=>views.get(tabs[c.index]);
 function button(parent,title,action){
  const b=document.createElement('button');b.className='btn btn-sm';b.textContent=title;
  b.onclick=()=>{try{note.textContent='';action()}catch(e){note.textContent=e.message;window.TDLog?.error('browser',e)}};parent.append(b)
 }
 function url(text){
  let value=text.trim();
  if(!value)throw Error('Укажите адрес');
  if(!/^[a-z][a-z0-9+.-]*:/i.test(value))value='https://'+value;
  const u=new URL(value);
  if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error('Введите HTTP(S) без логина и пароля');
  return u
 }
 function display(){
  bar.replaceChildren();
  for(const [i,t] of tabs.entries()){
   button(bar,(i===c.index?'● ':'')+t.title,()=>{c.index=i;c.fold=false;display();save()});
   const v=views.get(t);if(v)v.style.display=!c.fold&&c.index===i?'flex':'none'
  }
  address.value=active()?.dataset.address||tabs[c.index]?.url||'';
  button(bar,'+',()=>navigate(true));
  button(bar,'×',()=>{
   const t=tabs[c.index];if(!t)return;
   views.get(t)?.remove();views.delete(t);tabs.splice(c.index,1);c.index=Math.max(0,c.index-1);display();save()
  });
 }
 function attach(t){
  const u=url(t.url),v=document.createElement('webview');
  v.setAttribute('partition','persist:tradix-sites');
  v.style='width:100%;flex:1;min-height:180px';
  v.addEventListener('dom-ready',()=>{v.dataset.ready='yes';v.setZoomFactor(1)});
  v.addEventListener('did-start-loading',()=>{if(v===active())note.textContent='Загрузка…'});
  v.addEventListener('did-stop-loading',()=>{if(v===active()&&note.textContent==='Загрузка…')note.textContent=''})
  const update=e=>{if(e.isMainFrame===false)return;v.dataset.address=e.url;if(v===active())address.value=e.url};
  v.addEventListener('did-navigate',update);v.addEventListener('did-navigate-in-page',update);
  v.addEventListener('did-fail-load',e=>{if(v===active()&&e.isMainFrame&&e.errorCode!==-3){note.textContent=e.errorDescription;window.TDLog?.error('browser',e.errorDescription)}});
  views.set(t,v);v.src=u.href;el.append(v)
 }
 function navigate(fresh){
  const u=url(address.value);
  c.fold=false;
  if(fresh||!active()){
   const t={url:u.href,title:u.hostname};tabs.push(t);c.index=tabs.length-1;attach(t)
  }else{tabs[c.index].url=u.href;active().dataset.address=u.href;active().src=u.href}
  display();save()
 }
 function ready(){const v=active();if(!v?.dataset.ready){note.textContent='Вкладка ещё не загружена';return}return v}
 button(controls,'←',()=>{if(ready()?.canGoBack())active().goBack()});
 button(controls,'→',()=>{if(ready()?.canGoForward())active().goForward()});
 button(controls,'↻',()=>ready()?.reload());
 controls.append(address);
 button(controls,'Добавить сайт',()=>{if(!address.value){address.focus();note.textContent='Введите адрес сайта';return}navigate(true)});
 button(controls,'★ / ☆',()=>{const href=url(address.value).href,i=favorites.indexOf(href);if(i<0)favorites.push(href);else favorites.splice(i,1);menu();save()});
 button(controls,'Открыть',()=>navigate(false));
 address.onkeydown=e=>{if(e.key==='Enter')try{navigate(false)}catch(err){note.textContent=err.message}};
 const title=document.createElement('input');title.className='input';title.style.width='100px';title.placeholder='Название';controls.append(title);
 button(controls,'Переименовать',()=>{if(active()&&title.value.trim()){tabs[c.index].title=title.value.trim();display();save()}});
 button(controls,'− / □',()=>{c.fold=!c.fold;display();save()});
 button(controls,'⛶',()=>document.fullscreenElement?document.exitFullscreen():el.requestFullscreen());
 for(const t of tabs)try{attach(t)}catch(e){note.textContent=e.message}
 display()
};
