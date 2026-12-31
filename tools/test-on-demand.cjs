// Run in a clean, isolated Chrome profile against a local server or a published build.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const url=process.argv[2]||'http://127.0.0.1:4812/';
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const profile=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
    const page=await profile.newPage(), errors=[], assets=[], catalogues=[];
    page.setDefaultTimeout(10000);
    page.on('pageerror',e=>errors.push(e.message));
    profile.on('request',req=>{
      const path=new URL(req.url()).pathname;
      if(!req.serviceWorker() && /\/(rxnorm-index|local-products)\.json$/.test(path))catalogues.push(path);
      if(/\/(quiz|competition)\.js$/.test(path))assets.push(path);
    });
    await page.goto(url);
    await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const cached=()=>page.evaluate(async()=>(await Promise.all((await caches.keys()).map(async name=>
      (await (await caches.open(name)).keys()).map(r=>new URL(r.url).pathname)))).flat());
    assert.deepEqual(assets,[]);
    await page.locator('#checker-sec').scrollIntoViewIfNeeded();
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    assert.deepEqual(catalogues,[]);
    assert.ok(!(await cached()).some(path=>path.endsWith('/rxnorm-index.json')));
    assert.ok(!(await cached()).some(p=>/\/(quiz|competition)\.js$/.test(p)));
    const begin=async role=>{
      await page.click('.role-card.'+role);
      const modal=page.locator('#modal-'+role);
      await modal.locator('[data-arg1=test]').click();
      await modal.locator('[data-action=startQuiz]').click();
      await modal.locator('.q-item').first().waitFor({state:'visible'});
      assert.equal(await modal.locator('.q-item').count(),20);
      assert.equal(await modal.locator('.q-opt').count(),80);
      await modal.locator('.modal-close').click();
    };
    await begin('sportchi');
    assert.ok(assets.includes('/js/quiz.js'));
    assert.ok(!assets.includes('/js/competition.js'));
    await page.click('.plan-home');
    await page.waitForSelector('#competition-plan[open]');
    await page.fill('#plan-date','2027-02-20');
    await page.click('#plan-close');
    assert.ok(assets.includes('/js/competition.js'));
    for(const path of ['/js/quiz.js','/js/competition.js'])assert.ok((await cached()).includes(path));
    await page.click('#nx-cta2');
    await page.fill('#ai-drug-input','Furosemid 40 mg');
    await page.waitForFunction(()=>window.DrugLookup?.productsReady()&&window.DrugLookup.ready());
    assert.deepEqual(catalogues.sort(),['/js/local-products.json','/js/rxnorm-index.json']);
    assert.match(await page.innerText('#ai-result'),/S5/);
    assert.doesNotMatch(await page.innerText('#ai-result'),/Jurabek|10 mg/);
    await page.fill('#ai-drug-input','Tramadol 50mg');
    assert.match(await page.innerText('#ai-result'),/S7/);
    await page.fill('#ai-drug-input','Mildronat 500 mg');
    assert.match(await page.innerText('#ai-result'),/S4/);
    await page.click('#tab-db');
    await page.fill('#drug-input','Salbutamol 100 mkg');
    assert.match(await page.innerText('#drug-results'),/S3/);
    assert.ok(!/salbutamol|furosemid|tramadol|mildronat/i.test(await page.evaluate(()=>JSON.stringify(localStorage)+location.href)));
    await profile.setOffline(true);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForSelector('.plan-home .plan-badge:not(:empty)');
    await page.click('#lang-btn-ru');
    for (const role of ['sportchi','rahbar','murabbiy','metodist']) await begin(role);
    await page.click('.plan-home');
    await page.waitForSelector('#competition-plan[open]');
    assert.equal(await page.inputValue('#plan-date'),'2027-02-20');
    await page.click('#plan-close');
    await page.click('#nx-cta2');
    await page.fill('#ai-drug-input','Фуросемид 40 мг');
    assert.match(await page.innerText('#ai-result'),/Запрещено всегда/);
    await page.click('#tab-db');
    await page.fill('#drug-input','Трамадол 50 мг');
    assert.match(await page.innerText('#drug-results'),/S7/);
    assert.deepEqual(errors,[]);
    console.log('Passed: no initial planner/quiz request, first use, saved badge, cached offline modules, all roles.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
