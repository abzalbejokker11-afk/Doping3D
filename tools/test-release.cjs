// Offline release invariants. No network, credentials or installed packages needed.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const text=name=>fs.readFileSync(path.join(root,name),'utf8');
const html=text('index.html'),worker=text('sw.js');
const body=html.match(/<script id="nx-early">([^<]+)<\/script>/)[1];
const meta=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
const key=html.match(/<meta name="turnstile-sitekey" content="([^"]*)">/)[1];
const frame=key?'frame-src https://antidoni-tg.abzalbejokker11.workers.dev/challenge':"frame-src 'none'";
assert.doesNotMatch(meta,/challenges\.cloudflare\.com/);
assert.equal(meta.split(';').filter(s=>s.trim().startsWith('frame-src ')).length,1);
for(const directive of ["base-uri 'none'","form-action 'none'","object-src 'none'",
  frame,"script-src-attr 'none'","style-src-elem 'self'","worker-src 'self'"]){
  assert.ok(meta.split(';').map(s=>s.trim()).includes(directive),directive);
}
assert.match(html,/<meta name="referrer" content="no-referrer">/);
const policy=meta.split(';').map(s=>s.trim()).find(s=>s.startsWith('script-src '));
assert.match(policy,/'strict-dynamic'/);
assert.doesNotMatch(policy,/'unsafe-inline'|'unsafe-eval'/);
assert.equal((html.match(/<script\b(?![^>]*type="application\/ld\+json")/g)||[]).length,5);
const fileHashes=JSON.parse(worker.match(/const PINS = Object\.freeze\((\{[\s\S]*?\})\);/)[1]);
for(const [file,expected] of Object.entries(fileHashes)){
  assert.match(file,/^(?:index\.html|manifest\.json|css\/styles\.css|js\/[a-z-]+\.(?:js|json)|audio\/transcripts\.json)$/);
  const actual='sha384-'+createHash('sha384').update(fs.readFileSync(path.join(root,file))).digest('base64');
  assert.equal(actual,expected,file);
}
for(const match of html.matchAll(/<(script|link) (?:rel="stylesheet" )?(?:src|href)="((?:js|css)\/[^"]+)" integrity="([^"]+)"/g)){
  assert.ok(worker.includes("'./"+match[2]+"'"),'Keep page and service worker URLs identical');
  assert.equal(fileHashes[match[2].split('?')[0]],match[3]);
  if(match[1]==='script')assert.ok(policy.includes("'"+match[3]+"'"));
}
const safeRedirect=(protocol,hostname)=>{
  let next=null;
  vm.runInNewContext(body,{location:{protocol,hostname,pathname:'/',search:'?lang=uz',hash:'#musobaqa',replace:value=>{next=value;}},
    document:{documentElement:{classList:{add(){}}}},localStorage:{getItem(){return null;}}},{timeout:1500});
  return next;
};
assert.equal(safeRedirect('http:','doping.uz'),'https://doping.uz/?lang=uz#musobaqa');
assert.equal(safeRedirect('https:','doping.uz'),null);
assert.equal(safeRedirect('http:','127.0.0.1'),null);
const lessons=JSON.parse(text('audio/transcripts.json')).lessons;
for(const [i,lesson] of lessons.entries()){
  assert.equal(Number(lesson.id),i+1);
  const name='audio/words/audio_dars_'+String(i+1).padStart(2,'0')+'.docx';
  assert.equal(lesson.docx,name);
  assert.ok(fs.existsSync(path.join(root,name)));
}
console.log('Release checks passed: policy, asset digests, HTTPS navigation, '+lessons.length+' lesson links.');
