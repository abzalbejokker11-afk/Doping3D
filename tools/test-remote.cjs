// Run from repo root. Simulate enabled production origins in a disposable
// Chrome context. Every request is fulfilled locally or rejected.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const site='https://doping.uz', host='antidoni-tg.abzalbejokker11.workers.dev';
const names=['Sitramon','Sitramon-P Radiks','Sitramon-Borimed','Trimol','Trimol Forte','Ibuklin','Ibuklin Junior','Nurofen','Panadol','Teraflu','Lorista','Lorista H','Mildronat','Sudafed','Paracetamol','Ibuprofen','Meldonium','Salbutamol','Tramadol','Furosemid','Deksametazon','Bisoprolol','Rinomaks','Izivent','Daleron','Spazmalgon','Antigrippin','Koldreks','Askofen','Pentalgin'];
async function check(){
  const {default:worker}=await import('../worker/index.mjs');
  const tokens=new Set(),calls=[],errors=[],sent=[];
  let mode='empty';
  const pass={limit:async()=>({success:true})};
  const env={TURNSTILE_SECRET:'offline',ADMIN_ID:'1234',CHANNEL_ID:'-1234',BOT_TOKEN:'1:offline',CHANNEL_ENABLED:'true',AI_ENABLED:'true',
    REQUEST_LIMITER:pass,PHOTO_LIMITER:pass,AI_LIMITER:{limit:async()=>({success:mode!=='limit'})},
    AI:{run:async()=>({response:{candidates:mode==='empty'?[]:mode==='invalid'?[{ingredient:'invalid',verdict:'ok'}]:[{ingredient:'furosemide'}]}})}};
  const original=global.fetch;
  global.fetch=async (url,opts)=>{
    if(url==='https://challenges.cloudflare.com/turnstile/v0/siteverify'){
      const token=opts.body.get('response');
      assert.ok(!tokens.has(token));tokens.add(token);
      return Response.json({success:true,action:token.split(':')[0],hostname:host});
    }
    if(url.startsWith('https://api.telegram.org/bot1:offline/')){
      sent.push(opts.body.get('chat_id'));
      return Response.json({ok:true});
    }
    throw Error('Unexpected Worker network request');
  };
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:320,height:800},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    const p=await ctx.newPage(); p.setDefaultTimeout(15000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(/violates.*content security policy/i.test(m.text()))errors.push(m.text().slice(0,120));});
    await ctx.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      if(url.origin===site && req.method()==='GET'){
        if(url.pathname==='/'){
          const html=fs.readFileSync(path.join(root,'index.html'),'utf8')
            .replace(/name="turnstile-sitekey" content="[^"]*"/,'name="turnstile-sitekey" content="test-site-only"')
            .replace(/name="(drug-parse|certificate-channel)" content="off"/g,'name="$1" content="on"')
            .replace(/frame-src [^;]+;/,'frame-src https://'+host+'/challenge;');
          return route.fulfill({contentType:'text/html; charset=utf-8',body:html});
        }
        const file=path.resolve(root,'.'+url.pathname);
        if(file.startsWith(root+path.sep)&&fs.existsSync(file))return route.fulfill({path:file});
      }
      if(url.hostname===host){
        const headers={...req.headers(),'cf-connecting-ip':'192.0.2.22'};
        const res=await worker.fetch(new Request(url,{method:req.method(),headers,body:req.postData()??undefined}),env);
        if(req.method()==='POST')calls.push({body:req.postDataJSON(),status:res.status});
        return route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:await res.text()});
      }
      if(url.href==='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'){
        return route.fulfill({contentType:'application/javascript',body:"window.turnstile={render:(el,options)=>options.callback(options.action+':'+crypto.randomUUID())}"});
      }
      errors.push(url.hostname+url.pathname);return route.abort();
    });
    await p.goto(site+'/');
    await p.fill('#ai-drug-input','Trimol');
    await p.waitForFunction(()=>DrugLookup.ready()&&DrugLookup.productsReady());
    const rows=await p.evaluate(list=>list.map(q=>{
      const f=DrugLookup.find(q),res=NXSearch.run(q);
      const result=f.exactProduct?'Qadoq topildi':f.exactRule?'Qoida '+f.exactRule.cls+(f.variants?.length?', '+f.variants.length+' ta variant':''):f.variants?.length?f.variants.length+' ta variant':
        f.exactReference?'RxNorm, maqom tasdiqlanmagan':'Aniq moslik yöq';
      return {q,result,show:res.html.includes('parse-send')};
    }),names);
    assert.equal(rows.length,30);
    assert.ok(rows.some(r=>r.show));
    assert.ok(rows.filter(r=>r.show).every(r=>r.result==='Aniq moslik yöq'));
    assert.equal(calls.length,0);
    for(const q of ['Meldonium','Sitramon','Trimol','Furosemid 40 mg','Sample User','test@example.org','+998901234567','test + other','x'.repeat(101)]){
      assert.equal(await p.evaluate(v=>NXSearch.run(v).html.includes('parse-send'),q),false,q);
    }
    async function parse(q){
      await p.fill('#ai-drug-input',q);
      await p.press('#ai-drug-input','Enter');
      const box=p.locator('#ai-result .parse-box');
      await box.waitFor();
      assert.ok(await box.locator('.parse-send').isDisabled());
      const n=calls.length;
      await box.locator('label').click();
      assert.equal(calls.length,n);
      await box.locator('.parse-send').click();
      await p.waitForFunction(()=>!document.querySelector('.parse-box').hasAttribute('aria-busy'));
      assert.equal(calls.length,n+1);
      assert.deepEqual(Object.keys(calls[n].body).sort(),['name','turnstileToken']);
      assert.equal(calls[n].body.name,q);
      return box;
    }
    for(const row of rows.filter(r=>r.show)){
      const box=await parse(row.q);
      assert.match(await box.innerText(),/tasdiqlanmadi/);
      assert.equal(calls.at(-1).status,200);
    }
    for(mode of ['limit','invalid','valid']){
      const box=await parse('Sinov-Med');
      assert.equal(calls.at(-1).status,mode==='limit'?429:mode==='invalid'?502:200);
      assert.doesNotMatch(await box.innerText(),/S5|Har doim taqiqlangan/);
      if(mode!=='valid'){assert.match(await box.innerText(),/tasdiqlanmadi/);continue;}
      assert.match(await box.innerText(),/AI taxmini/);
      await box.locator('.parse-answer button').click();
      assert.match(await box.innerText(),/S5/);
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    assert.doesNotMatch(await p.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage])),/Sinov-Med|furosemide/i);
    await p.click('#clear-drugs');
    await p.click('.role-card.sportchi');
    await p.click('#modal-sportchi [data-arg1=test]');
    await p.fill('#sportchi-ism','Demo Sportçi');
    await p.fill('#sportchi-tashkilot','Demo');
    await p.check('#sportchi-notify');
    await p.click('#sportchi-reg [data-action=startQuiz]');
    await p.waitForSelector('#sportchi-q .q-item');
    await p.waitForFunction(()=>!document.querySelector('.worker-check'));
    await p.evaluate(()=>quizData.sportchi.forEach((q,i)=>selectOpt('sportchi',i,q.a)));
    await p.click('#modal-sportchi [data-action=checkQuiz]');
    await p.waitForSelector('#sportchi-cert .cert-dl-btn:enabled');
    await p.waitForFunction(()=>!document.querySelector('.worker-check'));
    p.once('dialog',d=>d.dismiss());
    await p.click('#cert-channel-btn-sportchi');
    assert.deepEqual(sent,['1234','1234']);
    p.once('dialog',d=>d.accept());
    const next=p.waitForResponse(r=>r.url()==='https://'+host+'/'&&r.request().method()==='POST');
    await p.click('#cert-channel-btn-sportchi');
    assert.equal((await next).status(),200);
    assert.deepEqual(sent,['1234','1234','-1234']);
    assert.deepEqual(errors,[]);
    const table=['# Dori qidiruvi sinovi','',
      'Chrome, 320 px. «AI» ustuni xizmat yoqilganda tugma qayerda çiqişini körsatadi. 30 nom mahalliy bazada tekşirildi. AI tugmasi çiqqan qatorlarda rozilik berilib, sinov modeli böş röyxat qaytardi. Jonli modelning aniqligi ölçanmadi. Jadval dori qabul qiliş uçun tavsiya bermaydi.','',
      '| № | Kiritilgan nom | Mahalliy natija | AI | Sinov javobi |','|---|---|---|---|---|',
      ...rows.map(({q,result,show},i)=>'| '+(i+1)+' | '+q+' | '+result+' | '+(show?'Bor | Tarkib tasdiqlanmadi':'Yöq | Sörov yuborilmadi')+' |'),
      '','Alohida sinovda limit (429) va yaroqsiz javob (502) tarkibni tasdiqlamadi. Sun’iy misolda qadoq tasdiqlangunça WADA xulosasi çiqmadi. Telegram, Turnstile va model taqlid qilindi.',''].join('\n');
    if(process.argv.includes('--report'))fs.writeFileSync(path.join(root,'docs/sinov-30.md'),table);
    console.log('Passed: 30 local searches,',rows.filter(r=>r.show).length,'opt-in empty responses, 429/502, confirmation, private quiz and public consent. No live network.');
  }finally{global.fetch=original;await browser.close();}
}
check().catch(e=>{console.error(e);process.exitCode=1;});
