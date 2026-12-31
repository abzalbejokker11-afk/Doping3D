// Chrome emulation only. Requires the same local server as test-on-demand.cjs.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const base=process.argv[2]||'http://127.0.0.1:4812/';
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    let passed=0;
    for(const width of [320,360,390,430]){
      const ctx=await browser.newContext({viewport:{width,height:840},isMobile:true,hasTouch:true,reducedMotion:'reduce',serviceWorkers:'block'});
      const p=await ctx.newPage(),errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      await p.goto(base);
      await p.evaluate(()=>document.fonts.ready);
      for(const dark of [false,true]){
        if(dark)await p.click('#theme-btn');
        for(const lang of ['uz','ru']){
          await p.click('#lang-btn-'+lang);
          const result=await p.evaluate(async()=>{
            for(const el of document.querySelectorAll('main>*,footer'))el.scrollIntoView({behavior:'instant'});
            window.scrollTo({top:0,behavior:'instant'});
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            const issues=[];
            for(const el of document.body.querySelectorAll('*')){
              const box=el.getBoundingClientRect(),style=getComputedStyle(el);
              if(!box.width||!box.height||style.visibility==='hidden'||el.closest('[hidden]'))continue;
              const ref=el.id||el.className||el.tagName;
              if(el.matches('button,[role=button],a[href],summary,[data-action],input,select')){
                const target=(el.type==='checkbox'?el.closest('label')||el:el).getBoundingClientRect();
                if(target.width<44||target.height<44)issues.push('target '+ref);
              }
              if(parseFloat(style.fontSize)<12&&[...el.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim()))issues.push('text '+ref);
            }
            for(const id of ['faq-search','gloss-search']){
              if(!document.getElementById(id).getAttribute('aria-label'))issues.push('label '+id);
            }
            const input=document.getElementById('ai-drug-input'),s=getComputedStyle(input);
            const ctx=document.createElement('canvas').getContext('2d');
            ctx.font=s.font;
            if(ctx.measureText(input.placeholder).width>input.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight))issues.push('placeholder');
            const notice=getComputedStyle(document.querySelector('.nlm-notice'));
            function lum(color){
              const [r,g,b]=color.match(/\d+/g).map(n=>Number(n)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
              return .2126*r+.7152*g+.0722*b;
            }
            const a=lum(notice.color),b=lum(notice.backgroundColor);
            return {issues,contrast:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),width:document.documentElement.scrollWidth,
              dark:document.documentElement.classList.contains('dark'),lang:document.documentElement.lang};
          });
          assert.deepEqual(result.issues,[]);
          assert.equal(result.lang,lang);
          assert.equal(result.dark,dark);
          assert.ok(result.width<=width);
          assert.ok(result.contrast>=4.5);
          passed++;
        }
      }
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Passed '+passed+' phone layouts, both languages and themes, labels, targets, NLM contrast and placeholder.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
