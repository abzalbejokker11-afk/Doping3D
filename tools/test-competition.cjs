// Run against a served build in a disposable browser profile. Requires playwright-core and Chrome.
const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const base = new URL(process.argv[2] || 'http://127.0.0.1:4812/');
const key = 'doping.competition.v1';
async function test() {
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const profile=await browser.newContext({viewport:{width:360,height:810},isMobile:true,hasTouch:true,timezoneId:'Asia/Tashkent'});
    const p=await profile.newPage(),errors=[],outgoing=[];
    p.setDefaultTimeout(9000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('request',r=>{
      if(r.method()!=='GET'||(/^https?:/.test(r.url()) && new URL(r.url()).origin!==base.origin))outgoing.push(r.url());
    });
    const date=v=>p.fill('#plan-date',v);
    const choose=v=>p.selectOption('#plan-sport',v);
    // Sections below the fold use content-visibility:auto. Check the live
    // rendered text only after the browser has painted the requested section.
    const read=async id=>{
      const el=p.locator('#plan-'+id);
      await el.scrollIntoViewIfNeeded();
      await p.waitForFunction(key=>{
        const node=document.getElementById('plan-'+key);
        return node && !node.hidden && node.innerText.trim().length>0;
      },id);
      return el.innerText();
    };
    await p.goto(new URL('#musobaqa',base).href);
    await p.waitForSelector('#competition-plan[open]');
    await p.evaluate(async()=>{
      await navigator.serviceWorker.ready;
      if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
    });
    await p.clock.setFixedTime(new Date('2026-12-29T19:00:00+05:00'));
    await date('2026-12-28');
    assert.match(await read('value'),/Sana o‘tgan/);
    await date('2026-12-29');
    assert.match(await read('value'),/bugun/);
    await p.fill('#plan-time','18:00');
    assert.match(await read('value'),/Start vaqti o‘tdi/);
    await p.fill('#plan-time','');
    await date('2026-12-30');
    assert.equal(await read('value'),'1 kun');
    assert.match(await read('reminder'),/30 kundan kam/);
    assert.match(await p.getAttribute('#plan-wada','href'),/2026.*page=20/);
    await date('2027-01-28');
    assert.equal(await read('value'),'30 kun');
    assert.equal(await p.locator('#plan-cross-year').isVisible(),true);
    assert.match(await read('reminder'),/29 dekabr 2026/);
    assert.match(await p.getAttribute('#plan-wada','href'),/2027.*page=20/);
    for(const sport of ['archery','shooting','freediving','spearfishing','target']){
      await choose(sport);
      assert.match(await read('restriction'),/undan tashqarida ham/);
    }
    for(const sport of ['auto','billiards','darts','golf','minigolf']){
      await choose(sport);
      assert.match(await read('restriction'),/musobaqa davrida taqiqlangan/);
    }
    await choose('football');
    assert.match(await read('restriction'),/alohida tekshiring/);
    await choose('other');
    assert.match(await read('restriction'),/federatsiyangizdan/);
    await choose('archery');
    await date('2028-01-28');
    assert.match(await read('restriction'),/2028-yil qoidalari bu rejada yo‘q/);
    assert.equal(await p.locator('#plan-reminder').isVisible(),false);
    await date('2027-02-10');
    await p.click('#plan-jump');
    assert.equal(await p.evaluate(()=>document.activeElement.id),'plan-task-title');
    for(const item of await p.locator('.cp-task input').all())await item.check();
    assert.equal(await read('done'),'6 / 6');
    assert.equal(await p.locator('#plan-completion').isVisible(),true);
    const state=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
    assert.deepEqual(Object.keys(state).sort(),['date','done','sport','time']);
    await profile.setOffline(true);
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForSelector('#competition-plan[open]');
    assert.equal(await read('done'),'6 / 6');
    assert.equal(await p.inputValue('#plan-sport'),'archery');
    await p.click('#plan-guide summary');
    assert.equal(await p.locator('#plan-guide li').count(),5);
    p.once('dialog',d=>d.dismiss());
    await date('2027-04-30');
    assert.equal(await p.inputValue('#plan-date'),'2027-02-10');
    assert.equal(await read('done'),'6 / 6');
    p.once('dialog',d=>d.accept());
    await date('2027-04-30');
    assert.equal(await read('done'),'0 / 6');
    p.once('dialog',d=>d.accept());
    await p.click('#plan-clear');
    assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),null);
    assert.deepEqual(errors,[]);
    assert.deepEqual(outgoing,[]);
    console.log('Passed: countdown, TUE dates, P1 disciplines, unsupported years, offline checklist, reset, privacy.');
  }finally{await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
