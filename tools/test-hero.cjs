const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({args:['--no-proxy-server'],executablePath:process.env.CHROME_PATH});
 try{
  for(const width of [1366,320,390]){
   const p=await browser.newPage({viewport:{width,height:width===1366?900:1080},isMobile:width<800,hasTouch:width<800,reducedMotion:width===1366?'no-preference':'reduce',serviceWorkers:'block'});
   const seen=[],errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.pathname.includes('/athletes/'))seen.push(u.pathname);
    return u.origin==='http://127.0.0.1:4812'&&r.request().method()==='GET'?r.continue():r.abort();
   });
   await p.goto('http://127.0.0.1:4812/');
   const name=p.locator('.champ-gallery strong'),play=p.locator('#champ-play');
   const check=async (i)=>{
    await p.waitForFunction(i=>document.querySelectorAll('.champ-dot')[i].getAttribute('aria-current')==='true',i);
    assert.equal(await name.textContent(),['Diyora Keldiyorova','Javohir Sindarov','Bahodir Jalolov','Isroil Madrimov'][i]);
    await p.waitForTimeout(920);
    if(process.env.SHOT)await p.screenshot({clip:{x:0,y:0,width,height:Math.ceil(await p.locator(".champions").evaluate(el=>el.getBoundingClientRect().bottom))},path:process.env.SHOT+'-'+width+'-'+i+'.png'});
   };
   assert.equal(await p.locator('.champ-dot').count(),4);
   assert.deepEqual(seen,['/assets/athletes/Diyora.webp']);
   await check(0);
   const before=await p.locator('#roles').boundingBox();
   if(width===1366){
    await p.waitForFunction(()=>document.querySelector('.champ-gallery strong').textContent==='Javohir Sindarov',null,{timeout:11500});
    await play.click();
    await p.waitForTimeout(6900);
   }else{
    assert.equal(await play.textContent(),'▶');
    await p.locator('#champ-next').tap();
   }
   await check(1);
   await p.locator('#champ-next').press('ArrowRight');await check(2);
   await p.locator('#champ-next').press('End');await check(3);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   assert.equal((await p.locator('#roles').boundingBox()).height,before.height);
   await p.click('#lang-btn-ru');
   await p.click('.champ-dot:nth-child(3)');
   await p.waitForFunction(()=>document.querySelector('figcaption span').textContent.includes('шахматам'));
   assert.match(await p.innerText('#hero-title'),/Чистый спорт/);
   assert.deepEqual(errors,[]);
   console.log('Passed hero',width);
   await p.context().close();
  }
 }finally{await browser.close();}
})();
