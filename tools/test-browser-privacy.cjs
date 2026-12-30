// Check normal flows in a fresh profile. Do not send analytics or Telegram messages.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const base=new URL(process.argv[2]||'http://127.0.0.1:4812/');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const context=await browser.newContext({viewport:{width:390,height:850},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const p=await context.newPage();
    const errors=[],external=[];
    p.setDefaultTimeout(14000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,150));});
    await context.route('**/*',route=>{
      const req=route.request(),url=new URL(req.url());
      if((url.origin===base.origin && req.method()==='GET')||['data:','blob:'].includes(url.protocol))return route.continue();
      external.push(url.hostname);
      return route.abort();
    });
    await p.goto(base.href);
    await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
    assert.ok(!await p.isChecked('#page-metrics'));
    assert.ok(await p.evaluate(()=>document.querySelector('link[rel="stylesheet"]').integrity.startsWith('sha384-')&&document.styleSheets.length>0));
    await p.click('.extra-card[data-arg0="audio"]');
    await p.waitForFunction(()=>document.querySelector('#audioScriptText')?.textContent.length>100);
    assert.equal(await p.getAttribute('#audioDlOne','href'),'audio/words/audio_dars_01.docx');
    await p.click('#modal-audio .modal-close');
    await p.click('.role-card.sportchi');
    await p.click('#modal-sportchi [data-arg1=test]');
    await p.fill('#sportchi-ism','Demo Sportchi');
    assert.equal(await p.isChecked('#sportchi-notify'),false);
    await p.click('#sportchi-reg [data-action=startQuiz]');
    await p.waitForSelector('#sportchi-q .q-item');
    p.once('dialog',d=>d.accept());
    await p.click('#modal-sportchi [data-action=checkQuiz]');
    await p.waitForSelector('#sportchi-res',{state:'visible'});
    await p.click('#modal-sportchi .modal-close');
    assert.ok(await p.evaluate(()=>!!localStorage.getItem('antidoping_results')));
    p.once('dialog',d=>d.accept());
    await p.evaluate(()=>window.clearMyResults());
    assert.equal(await p.inputValue('#sportchi-ism'),'');
    assert.equal(await p.textContent('#sportchi-res'),'');
    assert.equal(await p.evaluate(()=>localStorage.getItem('antidoping_results')),null);
    await p.fill('#wada-search','Bisoprolol');
    await p.waitForFunction(()=>DrugLookup.ready()&&DrugLookup.productsReady());
    await p.fill('#ai-drug-input','Furosemid 40 mg');
    await p.waitForFunction(()=>document.getElementById('ai-result').textContent.includes('S5'));
    const saved=await p.evaluate(async()=>{
      const data=await Promise.all((await caches.keys()).map(async name=>(await (await caches.open(name)).keys()).map(x=>x.url)));
      return JSON.stringify([data,localStorage,sessionStorage,location.href]);
    });
    assert.doesNotMatch(saved,/Furosemid|Bisoprolol|Demo Sportchi/i);
    assert.match(saved,/local-products\.json/);
    await p.goto(new URL('manifest.json',base).href);
    await p.goBack({waitUntil:'domcontentloaded'});
    await p.waitForSelector('#wada-search',{state:'attached'});
    for(const id of ['wada-search','ai-drug-input','drug-input'])assert.equal(await p.inputValue('#'+id),'');
    await context.setOffline(true);
    await p.reload({waitUntil:'domcontentloaded'});
    await p.click('.extra-card[data-arg0="audio"]');
    await p.waitForFunction(()=>document.querySelector('#audioScriptText')?.textContent.length>100);
    assert.deepEqual(external,[]);
    assert.deepEqual(errors,[]);
    console.log('Passed: stylesheet, transcript, anonymous network behavior, results cleanup, search privacy and offline text.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
