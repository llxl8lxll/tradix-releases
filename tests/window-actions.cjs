module.exports=async function exercise(page,dest){
 const rail=page.locator('.analysisDesk aside'),plot=page.locator('.plot').first();
 for(const [width,height] of [[1280,720],[1366,768],[1920,1080],[2560,1440],[1024,576]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(250);
  if(!await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&['.analysisDesk','.analysisDesk aside','.plot'].every(k=>{const r=document.querySelector(k).getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})))throw Error('overflow '+width);console.log('bounds',await page.evaluate(()=>Array.from(document.querySelectorAll('body *')).filter(x=>x.getBoundingClientRect().right>innerWidth).slice(0,4).map(x=>x.id||x.className)));console.log(width,JSON.stringify(await page.evaluate(()=>[document.documentElement.scrollWidth,...['.analysisDesk','aside','.plot'].map(k=>{const r=document.querySelector('.analysisDesk'+(k==='.analysisDesk'?'':' '+k)).getBoundingClientRect();return [r.x,r.y,r.width,r.bottom]})])))
 }
 await rail.locator('[data-desk=pair]').click();
 await page.locator('.plot').nth(1).waitFor();
 await rail.locator('[data-desk=mx_chart]').click();
 const assert=require('node:assert/strict');
 await page.setViewportSize({width:1366,height:768});
 const click=text=>page.locator('.deskViews').getByText(text,{exact:true}).first().click();
 async function chooseVenue(names){
  const source=page.locator('.deskViews [data-field=source]');
  for(const name of names){
   if(await source.inputValue()!==name)await source.selectOption(name);
   try{
    await page.locator('.deskViews .plot[data-range]').waitFor({timeout:12500});
    assert.equal(await source.inputValue(),name);
    console.log('Live history',name);return name
   }catch(e){
    console.warn('No live history',name,(await page.locator('.deskViews').innerText()).slice(-340))
   }
  }
  throw Error('No usable live history from '+names.join(', '))
 }
 const firstVenue=await chooseVenue(['Binance','Coinbase','Bitstamp']);
 const pair=firstVenue==='Binance'?'ETH/USDT':'ETH/USD';

 const box=await plot.boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);await page.waitForFunction(()=>document.querySelector('.ohlc').textContent.includes(' V '));
 const range=()=>plot.getAttribute('data-range');
 const initial=await range();
 await page.mouse.wheel(0,-250);await page.waitForTimeout(500);
 const zoom=await range();assert.notEqual(initial,zoom);
 await page.mouse.down();await page.mouse.move(x+110,y,{steps:9});await page.mouse.up();await page.waitForTimeout(400);
 assert.notEqual(zoom,await range());console.log('ZOOM PAN OHLC',initial,zoom,await range());
 await rail.locator('button').last().scrollIntoViewIfNeeded();assert.equal((await plot.boundingBox()).y,box.y);
 await click('Ранее');await page.getByText(/История с /).first().waitFor();console.log('HISTORY');
 await click('К рынку');
 await page.locator('.deskViews summary').first().click();
 await page.getByPlaceholder('Поиск пары').fill(pair.replace('/',''));
 const pairs=page.locator('.deskViews details select');
 await page.waitForTimeout(3000);
 console.log('picker',await page.evaluate(()=>[document.querySelector('.deskViews summary')?.textContent,document.querySelector('.deskViews details select')?.value,document.querySelector('.deskViews details input')?.value]));
 await pairs.selectOption(pair,{timeout:25000});
 await click('Выбрать');await page.waitForSelector('.plot[data-range]');
 await page.locator('.deskViews [data-field=minutes]').fill('5');await page.keyboard.press('Enter');await page.keyboard.press('Tab');
 await page.waitForSelector('.plot[data-range]');
 assert.equal(await page.locator('.deskViews [data-field=asset]').inputValue(),'ETH');assert.equal(await page.locator('.deskViews [data-field=minutes]').inputValue(),'5');console.log('SYMBOL',await page.locator('.deskViews [data-field=asset]').inputValue(),await page.locator('.deskViews [data-field=minutes]').inputValue());
 await rail.locator('[data-desk=mx_site]').click();
 await page.locator('.siteTools input').first().fill('https://example.org/');
 await click('Добавить сайт');await page.locator('webview').first().waitFor({state:'attached'});
 await rail.locator('[data-desk=mx_chart]').click();await click('⛶');
 await page.waitForFunction(()=>!!document.fullscreenElement,null,{timeout:3000});
 console.log('FULLSCREEN',await page.locator(':fullscreen').first().boundingBox());
 if(dest){await page.screenshot({path:require('path').join(dest,'fullscreen.png')});await page.keyboard.press('Escape')}else await click('⛶');
 await page.waitForFunction(()=>!document.fullscreenElement);
 await chooseVenue(['Bybit','Kraken','Bitstamp','Coinbase'].filter(name=>name!==firstVenue));
 await page.waitForSelector('.plot[data-range]');
 console.log('SWITCH',await page.locator('.deskViews pre').first().innerText());
 const fold=page.locator('.railHead button');await fold.click();assert.equal(await rail.isVisible(),false);await fold.click();
 const grip=await page.locator('.analysisDesk .divider').boundingBox();
 await page.mouse.move(grip.x+2,grip.y+20);await page.mouse.down();await page.mouse.move(grip.x+55,grip.y+20,{steps:5});await page.mouse.up();
 assert.ok((await rail.boundingBox()).width>240);
 await rail.locator('[data-desk=mx_site]').click();
 await click('− / □');
 await page.locator('.siteTools input').first().fill('example.com');
 await click('Добавить сайт');assert.equal(await page.locator('.deskViews webview').count(),2);
 await page.locator('.deskViews webview:visible').first().waitFor();
 await click('example.org');assert.equal(await page.locator('.siteTools input').first().inputValue(),'https://example.org/');
 await click('×');assert.equal(await page.locator('.deskViews webview').count(),1);
 console.log('TABS DOM');
 if(process.env.TRADIX_EXTENDED==='1'){
  for(const source of ['Gate','KuCoin','MEXC']){
   for(const id of ['mx_chart','mx_depth','mx_flow']){
    await rail.locator('[data-desk='+id+']').click();
    const input=page.locator('.deskViews [data-field=source]');
    await input.selectOption(source);
    if(id==='mx_chart'){
     await page.locator('.deskViews .plot[data-range]').waitFor();
     const indicators=page.locator('.deskViews [data-field=indicators]');
     if(!(await indicators.inputValue()).includes('SUPERTREND'))await page.locator('.deskViews [data-field=toggle-indicator]').selectOption('SUPERTREND');
     await page.waitForFunction(()=>/SUPERTREND [0-9]/.test(document.querySelector('.deskViews pre').innerText));
    }else if(id==='mx_depth'){
     await page.waitForFunction(()=>document.querySelector('.deskViews pre').innerText.includes('Bid/Ask'))
    }else{
     await page.locator('.deskViews details summary').first().click();
     await page.locator('.deskViews table td').first().waitFor();
     await page.waitForFunction(()=>document.querySelector('.deskViews pre').innerText.includes('Footprint'));
     if(dest)await page.screenshot({path:require('path').join(dest,source+'-clusters.png')})
    }
    console.log('Confirmed',source,id,(await page.locator('.deskViews pre').first().innerText()).slice(0,95))
   }
  }
  await rail.locator('[data-desk=mx_strategy]').click();
  await page.getByText('Собрать условие',{exact:true}).click();
  await click('Применить условие');
  assert.ok((await page.locator('.deskViews [data-field=expression]').inputValue()).includes('AND (RSI > 50)'));
  await page.waitForFunction(()=>document.querySelector('.deskViews pre').innerText.includes('просадка'));
  console.log('Strategy builder passed');
  await rail.locator('[data-desk=mx_chart]').click()
 }
 await rail.locator('button').last().click();
 await page.locator('[data-ws-add=mx_chart]').first().click();
 await page.locator('.mx .plot:visible').first().waitFor();
 await page.locator('.mx .plot:visible').first().scrollIntoViewIfNeeded();console.log('WORKSPACE',await page.locator('.mx .plot:visible').first().boundingBox());
}
