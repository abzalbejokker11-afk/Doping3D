// Compare rendered text, links, variants and categories in all three live search fields.
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const base=new URL(process.argv[2]||'http://127.0.0.1:4812/');
async function test(){
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    for(const width of [360,320,1280]){
      const profile=await browser.newContext({viewport:{width,height:850},isMobile:width<700,hasTouch:width<700,reducedMotion:'reduce'});
      const page=await profile.newPage(),errors=[],external=[];
      page.setDefaultTimeout(12000);
      page.on('pageerror',e=>errors.push(e.message));
      profile.on('request',r=>{
        const url=new URL(r.url());
        if(r.method()!=='GET'||(/^https?:$/.test(url.protocol)&&(url.origin!==base.origin||/furosem|lorista|bisoprol/i.test(url.href))))external.push(r.url());
      });
      await page.addInitScript(w=>{if(w===320){localStorage.setItem('site_theme','dark');localStorage.setItem('site_lang','ru');}},width);
      await page.goto(base.href);
      await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
      await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
      const initial=await page.locator('#wada-body .wada-row').count();
      assert.ok(initial>=18);
      // First input must rerender automatically when the product catalogue finishes.
      await page.fill('#wada-search','Lorista H');
      await page.waitForFunction(()=>DrugLookup.productsReady()&&DrugLookup.ready());
      await page.waitForFunction(()=>document.querySelector('#wada-body').textContent.includes('S5'));
      const compare=async queries=>page.evaluate(list=>{
        const type=(id,value)=>{
          const field=document.getElementById(id);
          field.value=value;
          field.dispatchEvent(new Event('input',{bubbles:true}));
        };
        // The elapsed milliseconds may vary. Ignore only the timer.
        const snapshot=el=>{
          const node=el.cloneNode(true);
          node.querySelector('.nxr-foot span')?.remove();
          return JSON.stringify([node.textContent.replace(/\s+/g,' ').trim(),
            [...node.querySelectorAll('a')].map(a=>a.href),
            [...node.querySelectorAll('[data-q]')].map(b=>b.dataset.q)]);
        };
        for(const [q,expected] of list){
          type('ai-drug-input',q);
          document.getElementById('ai-drug-input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
          type('drug-input',q);
          type('wada-search',q);
          const values=['#ai-result','#drug-results','#wada-body'].map(sel=>{
            const block=document.querySelector(sel);
            return snapshot(block.querySelector('tbody')||block);
          });
          if(!values[0].includes(expected)||new Set(values).size!==1)throw Error(q+' mismatch '+values.map(v=>v.slice(0,135)).join(' | '));
        }
      },queries);
      const queries=[
        ['Bisoprolol','P1'],['Furosemid 40 mg','S5'],['Фуросемид 40 мг','S5'],
        ['Tramadol 50 mg','S7'],['Mildronat 500 mg','S4'],['Сальбутамол 100 мкг','S3'],
        ['Lorista H','S5'],['Лориста Н 50 мг + 12,5 мг','S5'],['Torassa + Izivent Duo','S3'],
        ['Furosemid 40 mg + Salbutamol 100 mkg','S5'],['Paracetamol','RxNorm'],
        ['Furosemid D 40 mg','Furosemid D 40 mg'],['xyz-unlisted','xyz-unlisted'],
        ['Lorista','50'],['THC','S8'],['EPO','S2'],['Тестостерон','S1'],
        ['S5','S5'],['P1','P1'],['M2','M2'],['S0','S0'],['diuretiklar','S5'],['Бета-блокаторы','P1']
      ];
      await compare(queries);
      await page.fill('#wada-search','Torassa + Izivent');
      await page.locator('#wada-body .nxr-chip').filter({hasText:/Izivent Duo|Изивент Дуо/}).first().click();
      assert.match(await page.inputValue('#wada-search'),/^Torassa \+ (Izivent Duo|Изивент Дуо)/);
      assert.match(await page.textContent('#wada-body'),/S3/);
      assert.equal(await page.inputValue('#ai-drug-input'),'Бета-блокаторы');
      await page.fill('#wada-search','Furosemidd 40 mg');
      await page.locator('#wada-body .nxr-chip').filter({hasText:/Furosemid 40|Фуросемид 40/}).first().click();
      assert.match(await page.textContent('#wada-body'),/S5/);
      await page.selectOption('#wada-filter','P1');
      assert.equal(await page.locator('#wada-body tr[data-cat=P1]').count(),1);
      await page.fill('#wada-search','Tramadol');
      assert.equal(await page.inputValue('#wada-filter'),'all');
      assert.match(await page.textContent('#wada-body'),/S7/);
      await page.click('.wada-chip[data-cat=S5]');
      assert.equal(await page.locator('#wada-body tr[data-cat=S5]').count(),1);
      await page.fill('#wada-search','Bisoprolol');
      await page.click(width===320?'#lang-btn-uz':'#lang-btn-ru');
      assert.ok((await page.textContent('#wada-body')).includes(width===320?'Bisoprolol':'Бисопролол'));
      await page.click('#clear-drugs');
      for(const id of ['wada-search','drug-input','ai-drug-input'])assert.equal(await page.inputValue('#'+id),'');
      assert.equal(await page.locator('#wada-body .wada-row').count(),initial);
      assert.equal(await page.locator('#wada-table thead').getAttribute('hidden'),null);
      assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth+1));
      assert.ok(!/furosemid|lorista|bisoprolol/i.test(await page.evaluate(()=>JSON.stringify(localStorage)+location.href)));
      await profile.setOffline(true);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.fill('#wada-search','Lorista H');
      await page.waitForFunction(()=>DrugLookup.productsReady()&&DrugLookup.ready());
      await compare(queries);
      assert.deepEqual(errors,[]);
      assert.deepEqual(external,[]);
      console.log('Passed at',width,'px,',queries.length,'comparisons online and offline, both languages, filters, variants and privacy.');
      await profile.close();
    }
  }finally{await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
