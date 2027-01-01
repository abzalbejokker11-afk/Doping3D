// Run with node tools/test-drug-search.cjs from the repository root.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { performance } = require('node:perf_hooks');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'js', name), 'utf8');
const document = {
  currentScript: { src: 'https://example.test/js/drug-lookup.js' },
  readyState: 'loading', addEventListener() {}, dispatchEvent() {},
  querySelector() { return null; }, getElementById() { return null; }
};
const context = {
  document, URL, AbortController, Event, setTimeout, clearTimeout, performance,
  location: { href: 'https://example.test/' },
  fetch: async url => ({ ok: true, json: async () => JSON.parse(read(new URL(url).pathname.split('/').pop())) })
};
context.window = context;
vm.createContext(context);
vm.runInContext(read('data.js'), context);
vm.runInContext(read('drug-lookup.js'), context);
vm.runInContext(read('search.js'), context);
(async () => {
  await context.DrugLookup.warm();
  const lookup = context.DrugLookup;
  lookup.year=()=>2026;
  const run = q => context.NXSearch.run(q).html;
  assert.equal(lookup.ready(), true);
  for(const q of ['ösiş gormoni','o‘sish gormoni',"o'sish gormoni"])assert.equal(lookup.find(q).exactRule?.cls,'S2',q);
  // The group/code lookup is informational. Only verified exact names receive a status.
  for(const cls of ['S0','S1','S2','S3','S4','S5','S6','S7','S8','S9','M1','M2','M3','P1','Monitoring']){
    const group=context.NXSearch.run(cls);
    assert.ok(group.groups.length && group.groups.every(row=>row.cat===cls),cls);
    assert.equal(group.tops.length,0);
  }
  assert.match(run('WADA S5'),/Diuretiklar/);
  assert.match(run('Р1'),/Beta-blokatorlar/);
  for(const [cls,names] of Object.entries({
    S1:['Boldenon','Trenbolon','Metandienon','Turinabol','Epitestosteron','Ligandrol','Andarin','MK-2866','LGD-4033'],
    S2:['Darbepoetin alfa','CERA','Hematid','Somatropin','hGH','IGF-1','MGF','Mecasermin','ЭПО'],
    S4:['Letrozol','Fulvestrant'],S5:['Probenetsid'],S6:['DMAA','Dimetilbutilamin','Dekstroamfetamin'],
    S7:['Hidromorfon'],S8:['THC','ТГК'],P1:['Bisoprolol','Бисопролол']
  })){
    for(const q of names){
      assert.equal(lookup.find(q).exactRule?.cls,cls,q);
      assert.ok(run(q).includes('WADA 2026 · '+cls),q);
      assert.doesNotMatch(run(q),/class="wada-row"/,q);
    }
  }
  assert.doesNotMatch(run('CBD'),/WADA 2026 · S8/);
  assert.doesNotMatch(run('THC D'),/WADA 2026 · S8/);
  assert.doesNotMatch(run('Unknown S5'),/class="wada-row"|WADA 2026 · S5/);
  assert.ok(lookup.size() > 19000);
  assert.equal(lookup.find('Фуросемид').exactRule.cls, 'S5');
  assert.equal(lookup.find('Furosemid D').exactRule, null);
  assert.ok(lookup.find('Furosemid D').matches.length);
  assert.equal(lookup.find('Paracetamol').exactReference.id, '161');
  assert.equal(lookup.find('Mildronate').exactProduct.ingredients[0], 'Meldonium');
  assert.match(run('Mildronate'), /S4/);
  assert.match(run('Furosemid'), /S5/);
  assert.match(run('Tramadol + Morfin'), /2 Musobaqada taqiqlangan/);
  assert.match(run('Furosemid + Salbutamol'), /qöşimça qoidalari/);
  assert.doesNotMatch(run('Furosemid D'), /Har doim taqiqlangan/);
  assert.doesNotMatch(run('Paracetamol'), /Har doim taqiqlangan/);
  assert.match(run('Salbutamol'), /1600 mkg/);
  assert.equal(lookup.find('A+D Original').exactRule, null);
  assert.match(run('Furosemid + Psevdoefedrin'), /qöşimça qoidalari/);
  assert.doesNotMatch(run('Furosemid + Salmeterol'), /qöşimça qoidalari/);
  assert.match(run('A+D Original'), /705892/);
  assert.doesNotMatch(run('A+D Original'), /nxr-sum/);
  assert.doesNotMatch(run('Furosemid +'), /Har doim taqiqlangan/);
  assert.match(run('Furosemid + 未確認'), /1 Tasdiqlanmagan/);
  assert.match(run('Deksametazon'), /böğim içiga/);
  assert.match(run('Paratsetamol'), /gov\.uz\/oz\/uznada\/contacts/);
  assert.match(run('Kardarin'), /S4/);
  assert.match(run('Insulin'), /S4/);
  assert.match(run('Terbutalin'), /S3/);
  // A recognized amount must not choose a different product, route or strength.
  for(const [text,cls] of [
    ['Furosemid 40 mg','S5'],['Фуросемид 40мг','S5'],['Furosemide40MG','S5'],
    ['Tramadol 50 mg','S7'],['Трамадол 50 мг','S7'],['Tramadol 0,05 g','S7'],
    ['Salbutamol 100 mkg','S3'],['Salbutamol 100mcg','S3'],['Salbutamol 100 µg','S3'],
    ['Сальбутамол 100 мкг/доза','S3'],['Deksametazon 2 mg/ml','S9'],['Dexamethasone 2 mg/5 ml','S9'],
    ['Bisoprolol 2,5 mg','P1'],['Meldoniy 500 mg','S4']
  ]){
    assert.equal(lookup.find(text).exactRule?.cls,cls,text);
    assert.equal(lookup.find(text).exactProduct,null,text);
    assert.ok(run(text).includes('WADA 2026 · '+cls),text);
    assert.match(run(text),/Siz kiritgan miqdor/,text);
  }
  assert.match(run('Furosemid 40 mg'),/40 mg/);
  assert.doesNotMatch(run('Furosemid 40 mg'),/Jurabek|10 mg|nxr-chip/);
  assert.equal(context.NXSearch.suggest('Furosemid 40 mg').length,0);
  assert.match(run('Furosemid 10 mg/ml'),/Jurabek/);
  assert.doesNotMatch(run('Furosemid 40 m'),/Jurabek/);
  assert.match(run('Mildronat 500 mg'),/#page=11/);
  assert.match(run('Mildronat 500 mg'),/S4/);
  assert.match(run('Mildronat 500 mg'),/Doza va dori şakli tasdiqlanmagan/);
  assert.match(run('Salbutamol 100 mkg'),/Çeklov şartlarga/);
  assert.match(run('Ibuprofen 400 mg'),/RxNorm/);
  assert.doesNotMatch(run('Ibuprofen 400 mg'),/Har doim taqiqlangan/);
  assert.match(run('Furosemid 40 mg + Salbutamol 100 mkg'),/qöşimça qoidalari/);
  assert.match(run('Tramadol 50 mg, Furosemid 40 mg'),/1 Musobaqada taqiqlangan/);
  assert.match(run('Furosemid 40mg + Unknown 1mg'),/1 Tasdiqlanmagan/);
  assert.match(run('Furosemidd 40 mg'),/data-q="Furosemid 40 mg"/);
  for(const text of ['Furosemid D 40 mg','Furosemid TD 40 mg','Furosemidd 40 mg',
    'Furosemid 40','Furosemid 40 mg D','Furosemid 40 mg + 5 mg','Furosemid 40/5 mg',
    'Furosemid 40.5.5 mg','Furosemid 40 mg/ml/5','Furosemid 40 mg test',
    'Mildronat Plus 500 mg','Niperten 99 mg','Torassa 40 mg','Lorista H 50 mg']){
    assert.equal(lookup.find(text).exactRule,null,text);
    assert.doesNotMatch(run(text),/Har doim taqiqlangan|Işlab çiqaruvçi körsatgan tarkib|WADA 2026 · S5/,text);
  }
  context.CUR_LANG='ru';
  assert.match(run('Милдронат 500 мг'),/S4/);
  assert.match(run('Фуросемид 40 мг'),/Запрещено всегда/);
  assert.doesNotMatch(run('Фуросемид 40 мг'),/10 мг|Jurabek/);
  assert.match(run('Трамадол 50мг'),/Запрещено в соревновании/);
  assert.match(run('Сальбутамол 100 мкг'),/Дозировка и форма не подтверждены/);
  context.CUR_LANG='uz';
  // Every displayed variant must round-trip. A typo or a partial name must not choose a formula.
  const catalogue=JSON.parse(read('local-products.json'));
  const local=catalogue.products.filter(p=>p.checked);
  assert.ok(local.filter(p=>!p.registry).length>=93);
  const registered=local.filter(p=>p.registry);
  assert.ok(registered.length>=16);
  assert.equal(new Set(registered.map(p=>p.source)).size,registered.length);
  assert.equal(lookup.productsReady(),true);
  for(const p of local){
    assert.ok(p.manufacturer && p.form && p.formRu);
    assert.match(p.checked,/^\d{4}-\d{2}-\d{2}$/);
    if(p.registry){
      assert.match(p.source,/^https:\/\/www\.uzpharm-control\.uz\/registry\/drugs\/[1-9]\d*$/);
      assert.match(p.registration,/^DV\/[MX] \d{5}\/\d{2}\/\d{2}(?:\/\d+)?$/);
      assert.equal(p.amounts.length,p.ingredients.length);
    }else assert.match(p.source,/^https:\/\/(?:jurabek\.uz\/f\/|www\.krka\.uz\/_assets\/|nikapharm\.uz\/product\/)/);
    assert.ok(p.amounts.length===0||p.amounts.length===p.ingredients.length);
    for(const [lang,name] of [['uz',p.name],['ru',p.ru]]){
      context.CUR_LANG=lang;
      assert.equal(lookup.find(name).exactProduct?.name,p.name,name);
      const card=run(name);
      assert.ok(card.includes(p.source),name);
      if(p.registry){
        assert.ok(card.includes(p.registration),name);
        assert.ok(card.includes(lang==='ru'?'Состав по госреестру':'Davlat reyestridagi tarkib'),name);
        assert.ok(card.includes(lang==='ru'?'Статус WADA не подтверждён':'WADA holati tasdiqlanmagan'),name);
      }
      for(const inn of p.ingredients){
        assert.ok(card.includes(catalogue.substances[inn][lang==='ru'?1:0]),name+' · '+inn);
        const rule=lookup.find(inn).exactRule;
        if(rule)assert.ok(card.includes(rule.cls),name+' · '+rule.cls);
      }
      assert.doesNotMatch(card,/nxr-sum|undefined/);
      assert.equal(lookup.isExact(name+' TEST'),false);
    }
  }
  context.CUR_LANG='uz';
  for(const [q,count] of [['Sitramon',4],['Citramon',4],['Цитрамон',4],['Цитрамон-П',3],
    ['Trimol',2],['Тримол',2],['Panadol',3],['Nurofen',3],['Ibuklin',2],['Theraflu',2]]){
    const result=lookup.find(q);
    assert.equal(result.variants.length,count,q);
    assert.equal(result.exactProduct,null,q);
    assert.match(run(q),/Qadoqdagi variantni tanlang/,q);
    assert.doesNotMatch(run(q),/Davlat reyestridagi tarkib|WADA kuzatuvida/,q);
  }
  assert.match(run('Sitramon-P Radiks'),/Paratsetamol · 180 mg/);
  assert.match(run('Цитрамон-Боримед'),/Paratsetamol · 200 mg/);
  assert.match(run('Trimol 250 mg + 150 mg + 30 mg'),/Paratsetamol · 250 mg/);
  assert.match(run('Тримол Форте'),/Paratsetamol · 500 mg/);
  assert.match(run('Trimol Forte'),/Propifenazon · 150 mg/);
  assert.match(run('Trimol Forte'),/Kofein · 30 mg/);
  assert.doesNotMatch(run('Teraflu Ekstra'),/Askorbin/);
  for(const q of ['Trimol 500 mg','Trimol 250/150/40 mg','Sitramon 250 mg','Nurofen 400 mg','Panadol Plus','Sitramon-P test']){
    assert.ok(!lookup.find(q).exactProduct,q);
    assert.doesNotMatch(run(q),/Davlat reyestridagi tarkib/,q);
  }
  for(const q of ['Paratsetamol','Ibuprofen']){
    assert.match(run(q),/WADA holati tasdiqlanmagan/,q);
    assert.doesNotMatch(run(q),/taqiqlanmagan/i,q);
  }
  for(const q of ['Izivent','Lorista','Enap','Rinomaks','Нипертен','Риноксил Кидс','Лориста','Ko-Amlessa','Rinomaks Hot','Deksametazon 4 mg/ml']){
    assert.ok(!lookup.find(q).exactProduct,q);
    assert.match(run(q),/Qadoqdagi variantni tanlang/,q);
    assert.doesNotMatch(run(q),/Har doim taqiqlangan|Işlab çiqaruvçi körsatgan tarkib/);
  }
  assert.match(run('Izivent Duo'),/Salbutamol · 1 mg\/ml/);
  assert.match(run('Izivent Duo'),/Nebulayzer/);
  assert.doesNotMatch(run('Izivent 250 mkg/ml'),/Salbutamol|S3/);
  assert.match(run('Diklofenak'),/Qadoqdagi variantni/);
  assert.match(run('Лориста® Н 50 мг + 12,5 мг'),/Gidroxlorotiazid/);
  assert.match(run('Ko-Amlessa 4 mg + 5 mg + 1,25 mg'),/Indapamid/);
  assert.match(run('Lorista H'),/Gidroxlorotiazid · 12.5 mg/);
  assert.match(run('Лориста Н 50\/12,5 мг'),/S5/);
  assert.doesNotMatch(run('Lorista 50 mg'),/Gidroxlorotiazid|S5/);
  assert.match(run('Torassa + Izivent Duo'),/qöşimça qoidalari/);
  assert.match(run('Torassa + Izivent Duo'),/1 Har doim taqiqlangan/);
  assert.match(run('Ko-Prenessa 4/1,25 mg + Izivent Duo'),/qöşimça qoidalari/);
  assert.match(run('Kenalog 40'),/Musobaqa davrida taqiqlangan/);
  assert.match(run('Pressimol 0,5%'),/P1/);
  assert.match(run('Mannitol 10%'),/M2.2/);
  assert.match(run('Mannitol 10%'),/S5/);
  assert.match(run('Rinomaks Aktiv Tab'),/WADA kuzatuvida/);
  assert.doesNotMatch(run('Rinomaks Aktiv Tab'),/Psevdoefedrin|Har doim taqiqlangan/);
  assert.match(run('Риноксил Формула+ + Torassa'),/Oksimetazolin/);
  assert.match(run('Rinoksil Formula+'),/Oksimetazolin/);
  assert.match(run('Rinoksil 0.1%'),/Ksilometazolin/);
  assert.match(run('Fenoterol'),/S3/);
  for(const q of ['Lorista H 50/125 mg','Nikaten','Lorisat H','Izivent D','Izivent Duo T','Torassa +','Furosemid D','Lorista H 50.12.5 mg','Lorista H 💊']){
    assert.doesNotMatch(run(q),/Işlab çiqaruvçi körsatgan tarkib|Har doim taqiqlangan/,q);
  }
  context.CUR_LANG='ru';
  assert.match(run('Изивент Дуо'),/Сальбутамол · 1 мг\/мл/);
  assert.match(run('Лориста Н'),/Гидрохлоротиазид · 12,5 мг/);
  assert.match(run('Нипертен 5мг'),/стрельбе/);
  assert.match(run('Кеналог 40'),/внутрисуставные/);
  assert.match(run('Фуросемид'), /Запрещено всегда/);
  assert.match(run('Дексаметазон'), /внутрисуставные/);
  // Six examples explicitly named in the 2027 list; no retroactive clearance.
  const added=[
    ['Eplerenone','Eplerenon','Эплеренон','S5'],
    ['Finerenone','Finerenon','Финеренон','S5'],
    ['Imlunestrant','Imlunestrant','Имлунестрант','S4'],
    ['Seladelpar','Seladelpar','Селаделпар','S4'],
    ['SLU-PP-332','SLU-PP-332','СЛУ-ПП-332','S4'],
    ['SLU-PP-915','SLU-PP-915','СЛУ-ПП-915','S4']
  ];
  for(const names of added){
    assert.equal(lookup.find(names[0]).exactRule,null);
    assert.doesNotMatch(run(names[0]),/WADA 2026 · S[45]/);
  }
  assert.match(run('Дексаметазон'),/перианальное/);
  assert.doesNotMatch(run('Дексаметазон'),/вагинальное/);
  lookup.year=()=>2027;
  for(const lang of ['uz','ru']){
    context.CUR_LANG=lang;
    for(const [en,uz,ru,cls] of added){
      for(const q of [en,lang==='ru'?ru:uz]){
        assert.equal(lookup.find(q).exactRule?.cls,cls,q);
        assert.equal(lookup.find(q).exactRule?.mode,'always',q);
        assert.ok(run(q).includes('WADA 2027 · '+cls),q);
        const page=cls==='S5'?12:en==='Imlunestrant'?10:11;
        assert.ok(run(q).includes('href="https://www.wada-ama.org/sites/default/files/2026-11/2027list_en_final_clean_4_nov_2026.pdf#page='+page+'"'),q);

        assert.match(run(q),lang==='ru'?/Запрещено всегда/:/Har doim taqiqlangan/,q);
      }
    }
    assert.ok(run('Dexamethasone').includes('href="https://www.wada-ama.org/sites/default/files/2026-11/2027list_en_final_clean_4_nov_2026.pdf#page=19"'));
    assert.match(run('Dexamethasone'),lang==='ru'?/перианальное и вагинальное.*дозировок и показаний/:/perianal va vaginal.*dozalar va davolaş körsatmalariga/);
    assert.match(run('UnrecognizedMedicineXYZ'),lang==='ru'?/Статус WADA не подтверждён/:/WADA holati tasdiqlanmagan/);
    assert.doesNotMatch(run('UnrecognizedMedicineXYZ'),/WADA 2027 ·/);
  }
  context.CUR_LANG='ru';
  assert.match(run('Фуросемид'), /WADA 2027/);
  assert.match(run('Лориста Н'), /WADA 2027 · S5/);
  assert.match(run('Фуросемид 40 мг'),/WADA 2027 · S5/);
  assert.match(run('THC'),/WADA 2027 · S8/);
  lookup.year=()=>2028;
  assert.doesNotMatch(run('S5'),/class="wada-row"/);
  assert.doesNotMatch(run('THC'),/WADA 2027 · S8|Запрещено в соревновании/);
  assert.doesNotMatch(run('Фуросемид 40 мг'), /Запрещено всегда|WADA 2027 · S5/);
  assert.doesNotMatch(run('Лориста Н'),/Запрещено всегда|WADA 2027|WADA 2028/);
  assert.match(run('Лориста Н'),/Правила на этот год/);
  assert.doesNotMatch(run('Фуросемид'), /Запрещено всегда/);
  // Independently exercise each local file when the other one is offline.
  for (const missing of ['rxnorm-index.json','local-products.json']){
    const offline={...context,CUR_LANG:'uz',fetch:async url=>{
      if(url.includes(missing))throw Error('offline');
      return context.fetch(url);
    }};
    offline.window=offline;
    vm.createContext(offline);
    vm.runInContext(read('drug-lookup.js'),offline);
    vm.runInContext(read('search.js'),offline);
    offline.DrugLookup.year=()=>2026;
    await offline.DrugLookup.warm();
    const result=offline.NXSearch.run('Izivent Duo').html;
    if(missing==='rxnorm-index.json')assert.match(result,/Salbutamol · 1 mg/);
    else {
      assert.match(result,/katalogi yuklanmadi/);
      assert.doesNotMatch(result,/Salbutamol · 1 mg/);
    }
    assert.match(offline.NXSearch.run('Furosemid').html,/S5/);
    assert.match(offline.NXSearch.run('Furosemid 40 mg').html,/S5/);
  }
  const active=new Set(local.flatMap(p=>p.ingredients));
  const checked=inn=>!!lookup.ingredientRule(inn);
  console.log('Drug search regression checks passed:', lookup.size(), 'entries', {
    variants:local.length, sources:new Set(local.map(p=>p.source)).size, substances:active.size,
    matchedSubstances:[...active].filter(checked).length,
    withAnyRule:local.filter(p=>p.ingredients.some(checked)).length,
    withAllRules:local.filter(p=>p.ingredients.every(checked)).length
  });
})().catch(error => { console.error(error); process.exitCode = 1; });
