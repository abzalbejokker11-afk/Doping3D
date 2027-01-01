// Run with node tools/test-drug-autocomplete.cjs from the repository root.
// Exercise the actual search.js entry point with a deterministic DOM event harness.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'../js',f),'utf8');
const target=props=>{
  const listeners={};
  return {...props,addEventListener(name,cb){(listeners[name]??=[]).push(cb);},
    emit(name,event={}){for(const cb of listeners[name]||[])cb(event);}};
};
const input=target({value:'',setAttribute(){}});
const result={innerHTML:'',replaceChildren(){this.innerHTML='';}};
const field={box:null,appendChild(n){this.box=n;}};
const create=()=>({
  style:{},innerHTML:'',setAttribute(){},
  querySelectorAll(){
    return Array.from(this.innerHTML.matchAll(/data-i="(\d+)"/g),m=>({classList:{toggle(){}}}));
  }
});
const doc=target({
  currentScript:{src:'https://example.test/js/drug-lookup.js'},readyState:'loading',activeElement:input,
  dispatchEvent(e){this.emit(e.type,e);},
  querySelector(s){return {'#ai-drug-input':input,'#ai-result':result,'.nx-ai-field':field}[s]||null;},
  getElementById(id){return this.querySelector('#'+id);},createElement:create
});
const context=target({
  document:doc,URL,AbortController,Event,setTimeout,clearTimeout,performance,
  location:{href:'https://example.test/'},localStorage:{removeItem(){}},
  fetch:async url=>({ok:true,json:async()=>JSON.parse(read(new URL(url).pathname.split('/').pop()))})
});
context.window=context;vm.createContext(context);
for(const f of ['data.js','drug-lookup.js','search.js'])vm.runInContext(read(f),context);
doc.emit('DOMContentLoaded');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const key=k=>input.emit('keydown',{key:k,preventDefault(){}});
const type=q=>{input.value=q;input.emit('input');};
const visible=()=>field.box?.style.display==='block';
const inside={closest:s=>s==='.nx-ai-field'?field:null};
const outside={closest:()=>null};
const suggestion={closest:s=>s==='.nx-sg'?suggestion:s==='.nx-ai-field'?field:null,getAttribute:()=> '0'};
(async()=>{
  await context.DrugLookup.warm();context.DrugLookup.year=()=>2027;
  for(const [lang,partial,exact] of [['uz','melD','Meldoniy'],['ru','мельд','Мельдоний']]){
    context.CUR_LANG=lang;type(partial);
    assert.equal(visible(),true);await sleep(900);
    assert.equal(visible(),true,'automatic result must not dismiss suggestions');
    assert.ok(result.innerHTML.includes(partial),'automatic result is preserved');
    key('ArrowDown');key('Enter');
    assert.equal(input.value,exact);assert.equal(visible(),false);
    assert.match(result.innerHTML,/WADA 2027 · S4/);
    type(partial);await sleep(400);
    doc.emit('pointerdown',{target:suggestion});assert.equal(visible(),true);
    doc.emit('click',{target:suggestion,preventDefault(){}});
    assert.equal(input.value,exact);assert.equal(visible(),false);
    type(partial);key('Escape');doc.dispatchEvent(new Event('drug-lookup-ready'));await sleep(300);
    assert.equal(visible(),false,'async catalogue completion must not reopen dismissed suggestions');
    type(partial);doc.emit('pointerdown',{target:inside});assert.equal(visible(),true);
    doc.emit('pointerdown',{target:outside});assert.equal(visible(),false);
    type(exact);assert.equal(visible(),true,'exact input may still be selected');
    assert.match(result.innerHTML,/WADA 2027 · S4/);
    type('');assert.equal(visible(),false);assert.equal(result.innerHTML,'');
  }
  console.log('Autocomplete: UZ/RU delayed selection, keyboard, pointer/click, escape, outside/inside, exact, clearing, asynchronous ready passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
