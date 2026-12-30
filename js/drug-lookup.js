// Local drug search. RxNorm names help find candidates; only reviewed WADA
// rules can produce a status. No user query is sent to RxNorm.
(function (root) {
  'use strict';
  var scriptUrl = document.currentScript && document.currentScript.src;
  var indexUrl = new URL('rxnorm-index.json?v=uzmed1', scriptUrl || location.href).href;
  var productsUrl = new URL('local-products.json?v=uzmed1', scriptUrl || location.href).href;
  var sources = {
    2026: 'https://www.wada-ama.org/sites/default/files/2025-09/2026list_en_final_clean_september_2025.pdf',
    2027: 'https://www.wada-ama.org/sites/default/files/2026-09/2027list_en_final_clean_26_august_2026_2.pdf'
  };
  var translit = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'j','з':'z','и':'i','й':'i','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya','ў':'o','қ':'q','ғ':'g','ҳ':'h'};
  function normalize(value) {
    var s = String(value || '').toLowerCase().normalize('NFKC')
      .replace(/[а-яёўқғҳ]/g, function (c) { return translit[c] || ''; })
      .replace(/[ʻʼ’‘`´']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    return s;
  }
  var rules = [
    ['Furosemid','Фуросемид','furosemide','S5','always'],
    ['Torasemid','Торасемид','torasemide|torsemide','S5','always'],
    ['Spironolakton','Спиронолактон','spironolactone','S5','always'],
    ['Gidroxlorotiazid','Гидрохлоротиазид','hydrochlorothiazide|gidroxlortiazid','S5','always'],
    ['Indapamid','Индапамид','indapamide','S5','always'],
    ['Meldoniy','Мельдоний','meldonium|meldoniy','S4','always'],
    ['Trimetazidin','Триметазидин','trimetazidine','S4','always'],
    ['Testosteron','Тестостерон','testosterone','S1','always'],
    ['Nandrolon','Нандролон','nandrolone','S1','always'],
    ['Stanozolol','Станозолол','stanozolol','S1','always'],
    ['Oksandrolon','Оксандролон','oxandrolone','S1','always'],
    ['Klenbuterol','Кленбутерол','clenbuterol|clenbuterol hcl|klenbuterol hcl','S1','always'],
    ['Ostarin','Остарин','ostarine|enobosarm|энобосарм|mk-2866|mk2866','S1','always'],
    ['Eritropoetin','Эритропоэтин','erythropoietin|epo|эпо','S2','always'],
    ['Anastrozol','Анастрозол','anastrozole','S4','always'],
    ['Klomifen','Кломифен','clomifene|clomiphene','S4','always'],
    ['Tamoksifen','Тамоксифен','tamoxifen','S4','always'],
    ['Insulin','Инсулин','insulin','S4','always'],
    ['Kardarin','Кардарин','cardarine|gw501516|gw 501516','S4','always'],
    ['Terbutalin','Тербуталин','terbutaline','S3','always'],
    ['Vilanterol','Вилантерол','vilanterol','S3','conditional'],
    ['Amfetamin','Амфетамин','amfetamine|amphetamine','S6','competition'],
    ['Katin','Катин','cathine','S6','conditional'],
    ['Efedrin','Эфедрин','ephedrine','S6','conditional'],
    ['Metilefedrin','Метилэфедрин','methylephedrine','S6','conditional'],
    ['Psevdoefedrin','Псевдоэфедрин','pseudoephedrine|psevdoefedrin','S6','conditional'],
    ['Modafinil','Модафинил','modafinil','S6','competition'],
    ['Metilfenidat','Метилфенидат','methylphenidate','S6','competition'],
    ['Tramadol','Трамадол','tramadol','S7','competition'],
    ['Salbutamol','Сальбутамол','albuterol|salbutamol|salbutamol sulfate|сальбутамола сульфат|salbutamol sulfat','S3','conditional'],
    ['Formoterol','Формотерол','formoterol','S3','conditional'],
    ['Salmeterol','Салметерол','salmeterol','S3','conditional'],
    ['Deksametazon','Дексаметазон','dexamethasone|dexamethasone phosphate|дексаметазона фосфат|deksametazon fosfat','S9','conditional'],
    ['Prednizolon','Преднизолон','prednisolone','S9','conditional'],
    ['Prednizon','Преднизон','prednisone','S9','conditional'],
    ['Betametazon','Бетаметазон','betamethasone','S9','conditional']
    ,['Atsetazolamid','Ацетазоламид','acetazolamide','S5','always']
    ,['Amilorid','Амилорид','amiloride','S5','always']
    ,['Bumetanid','Буметанид','bumetanide','S5','always']
    ,['Kanrenon','Канренон','canrenone','S5','always']
    ,['Xlortalidon','Хлорталидон','chlortalidone|chlorthalidone','S5','always']
    ,['Metolazon','Метолазон','metolazone','S5','always']
    ,['Triamteren','Триамтерен','triamterene','S5','always']
    ,['Xipamid','Ксипамид','xipamide','S5','always']
    ,['Tolvaptan','Толваптан','tolvaptan','S5','always']
    ,['Morfin','Морфин','morphine','S7','competition']
    ,['Fentanil','Фентанил','fentanyl','S7','competition']
    ,['Oksikodon','Оксикодон','oxycodone','S7','competition']
    ,['Metadon','Метадон','methadone','S7','competition']
    ,['Buprenorfin','Бупренорфин','buprenorphine','S7','competition']
    ,['Gidromorfon','Гидроморфон','hydromorphone|hidromorfon','S7','competition']
    ,['Budesonid','Будесонид','budesonide','S9','conditional']
    ,['Flutikazon','Флутиказон','fluticasone','S9','conditional']
    ,['Metilprednizolon','Метилпреднизолон','methylprednisolone','S9','conditional']
    ,['Gidrokortizon','Гидрокортизон','hydrocortisone','S9','conditional']
    ,['Triamsinolon atsetonid','Триамцинолона ацетонид','triamcinolone acetonide','S9','conditional']
  ];
  // Additional exact names from the educational table, checked against both lists.
  // Classification is never inferred from a substring in an example or a group heading.
  rules.push(
    ['Metandienon','Метандиенон','metandienone','S1','always'],
    ['Boldenon','Болденон','boldenone','S1','always'],
    ['Trenbolon','Тренболон','trenbolone','S1','always'],
    ['Turinabol','Туринабол','dehydrochlormethyltestosterone|dehydrochloromethyltestosterone|oral turinabol','S1','always'],
    ['Epitestosteron','Эпитестостерон','epitestosterone','S1','always'],
    ['Ligandrol','Лигандрол','lgd-4033|lgd4033','S1','always'],
    ['Andarin','Андарин','andarine','S1','always'],
    ['Darbepoetin alfa','Дарбэпоэтин альфа','darbepoetin|darbepoetin alfa|дарбепоэтин альфа','S2','always'],
    ['CERA','CERA','continuous erythropoietin receptor activator','S2','always'],
    ['Peginesatid','Пегинесатид','peginesatide|hematid|hematide','S2','always'],
    ['Somatropin','Соматропин','hgh|human growth hormone|growth hormone|o‘sish gormoni|гормон роста','S2','always'],
    ['IGF-1','ИФР-1','igf1|mecasermin|mekasermin|мекасермин','S2','always'],
    ['MGF','MGF','mechano growth factor','S2','always'],
    ['Letrozol','Летрозол','letrozole','S4','always'],
    ['Fulvestrant','Фулвестрант','fulvestrant','S4','always'],
    ['Probenetsid','Пробенецид','probenecid|probenesid','S5','always'],
    ['Dekstroamfetamin','Декстроамфетамин','dexamfetamine|dextroamphetamine','S6','competition'],
    ['DMAA','DMAA','methylhexaneamine|1 3 dimethylamylamine','S6','competition'],
    ['Dimetilbutilamin','Диметилбутиламин','1 3 dimethylbutylamine|dmba','S6','competition'],
    ['THC','ТГК','tetrahydrocannabinol|tetragidrokannabinol|тетрагидроканнабинол','S8','competition']
  );
  // P1 and S3 examples listed in both editions (pp. 20 and 9).
  [
    ['Atsebutolol','Ацебутолол','acebutolol'],['Alprenolol','Альпренолол','alprenolol'],
    ['Atenolol','Атенолол','atenolol'],['Betaksolol','Бетаксолол','betaxolol'],
    ['Bisoprolol','Бисопролол','bisoprolol|bisoprolol fumarate|бисопролола фумарат|bisoprolol fumarat'],
    ['Bunolol','Бунолол','bunolol'],['Karteolol','Картеолол','carteolol'],
    ['Karvedilol','Карведилол','carvedilol'],['Seliprolol','Целипролол','celiprolol'],
    ['Esmolol','Эсмолол','esmolol|esmolol hydrochloride|эсмолола гидрохлорид|esmolol gidroxlorid'],
    ['Labetalol','Лабеталол','labetalol'],['Metipranolol','Метипранолол','metipranolol'],
    ['Metoprolol','Метопролол','metoprolol'],['Nadolol','Надолол','nadolol'],
    ['Nebivolol','Небиволол','nebivolol'],['Oksprenolol','Окспренолол','oxprenolol'],
    ['Pindolol','Пиндолол','pindolol'],['Propranolol','Пропранолол','propranolol'],
    ['Sotalol','Соталол','sotalol'],['Timolol','Тимолол','timolol|timolol maleate|тимолола малеат|timolol maleat']
  ].forEach(r => rules.push([...r, 'P1', 'conditional']));
  [
    ['Arformoterol','Арформотерол','arformoterol'],['Fenoterol','Фенотерол','fenoterol'],
    ['Higenamin','Гигенамин','higenamine|хигенамин'],['Indakaterol','Индакатерол','indacaterol'],
    ['Levosalbutamol','Левосальбутамол','levosalbutamol|levalbuterol'],
    ['Olodaterol','Олодатерол','olodaterol'],['Prokaterol','Прокатерол','procaterol'],
    ['Reproterol','Репротерол','reproterol'],['Tretoquinol','Третоквинол','tretoquinol|trimetoquinol'],
    ['Tulobuterol','Тулобутерол','tulobuterol']
  ].forEach(r => rules.push([...r, 'S3', 'always']));
  rules.push(
    ['Mannitol','Маннитол','mannitol|маннит','S5','conditional'],
    ['Oksimetazolin','Оксиметазолин','oxymetazoline|oxymetazoline hydrochloride|оксиметазолина гидрохлорид','S6','conditional'],
    ['Ksilometazolin','Ксилометазолин','xylometazoline|xylometazoline hydrochloride|ксилометазолина гидрохлорид','S6','conditional'],
    ['Kofein','Кофеин','caffeine','S6','monitor'],
    ['Fenilefrin','Фенилэфрин','phenylephrine|phenylephrine hydrochloride|фенилэфрина гидрохлорид|fenilefrin gidroxlorid','S6','monitor']
  );
  var records = [], exact = new Map(), grams = new Map(), prefixes = new Map(), loaded = false, productsLoaded = false, pending = null, retryAfter = 0;
  function addMap(map, key, index) {
    if (!key) return;
    var list = map.get(key);
    if (!list) map.set(key, list = []);
    if (list[list.length-1] !== index) list.push(index);
  }
  function trigrams(s) {
    var t = ' ' + s + ' ', out = new Set();
    for (var i = 0; i < t.length - 2; i++) out.add(t.slice(i, i + 3));
    return Array.from(out);
  }
  function register(name, ru, aliases, cls, mode, kind, id) {
    var keys = (!ru && !aliases.length) ? [normalize(name)] :
      Array.from(new Set([name, ru].concat(aliases).filter(Boolean).map(normalize).filter(Boolean)));
    var index = records.length;
    records.push({name:name, ru:ru || name, keys:keys, cls:cls || '', mode:mode || 'unknown', kind:kind, id:id || ''});
    keys.forEach(function (key) {
      addMap(exact, key, index);
      addMap(prefixes, key.slice(0, 2), index);
      trigrams(key).forEach(function (g) { addMap(grams, g, index); });
    });
  }
  rules.forEach(function (r) { register(r[0], r[1], r[2].split('|'), r[3], r[4], 'rule'); });
  // NLM RxNorm identifiers and ingredient synonyms. These do not imply a WADA decision.
  [
    ['Paratsetamol','Парацетамол','acetaminophen|paracetamol|paracetamolum','161'],
    ['Ibuprofen','Ибупрофен','ibuprofen','5640'],
    ['Diklofenak','Диклофенак','diclofenac','3355'],
    ['Amoksitsillin','Амоксициллин','amoxicillin','723'],
    ['Tsetirizin','Цетиризин','cetirizine','20610'],
    ['Loratadin','Лоратадин','loratadine','28889'],
    ['Omeprazol','Омепразол','omeprazole','7646'],
    ['Flukonazol','Флуконазол','fluconazole','4450']
  ].forEach(function (r) { register(r[0], r[1], r[2].split('|'), '', 'unknown', 'reference', r[3]); });
  // Unlike fuzzy keys, package keys retain decimal points, concentration and unit separators.
  const packageIndex = new Map();
  // This conversion is only for strengths printed as e.g. 50 mg + 12,5 mg.
  function dosageText(q){
    return String(q).replace(/(\d),(?=\d)/g,'$1.')
      .replace(/(\d)\s*(?:mg|мг)\s*\+\s*(?=\d+(?:\.\d+)?\s*(?:mg|мг))/gi,'$1/')
      .replace(/(formula|формула)\+(?=\s|$)/gi,'$1 Plus');
  }
  // A strength is a literal on the package, never a dose recommendation.
  // Parse only a complete suffix. Do not strip brand qualifiers, unknown words,
  // combined strengths or the second ingredient in a multi-drug query.
  function splitStrength(query) {
    const text=String(query).normalize('NFKC').trim();
    if(text.length>180 || !/\d/.test(text))return null;
    const match=/^(.*?)(\d{1,8}(?:[.,]\d{1,6})?\s*(?:mg|мг|mkg|mcg|μg|ug|мкг|g|г|ml|мл|iu|ме|%)(?:\s*\/\s*(?:\d{1,6}(?:[.,]\d{1,4})?\s*)?(?:ml|мл|g|г|dose|doza|доза|дозу))?)$/iu.exec(text);
    if(!match)return null;
    const name=match[1].trim().replace(/®$/,'').trim().replace(/\s+/g,' ');
    if(!/^[a-zа-яёўқғҳ]+(?:[ ’ʻʼ'‐‑–-][a-zа-яёўқғҳ]+)*$/iu.test(name))return null;
    return {name,value:match[2]};
  }
  function strengthLookup(dose) {
    // Only an exact standalone ingredient inherits a reviewed rule. Product
    // variants of a different strength must never be substituted.
    const key=normalize(dose.name);
    const ids=exact.get(key)||[];
    const candidates=ids.map(i=>records[i]);
    const rule=ingredientRule(dose.name);
    const baseProducts=packageIndex.get(packageKey(dose.name))||[];
    const item=baseProducts.length===1?baseProducts[0]:null;
    // Legacy brand records identify ingredients but have no verified package strength.
    const brand=item && !item.checked && !item.amounts?.length &&
      [item.name,item.ru].some(n=>packageKey(n)===packageKey(dose.name)) ? item : null;
    const refs=candidates.filter(r=>['IN','reference','BN'].includes(r.kind));
    const ref=!baseProducts.length && refs.length===1?refs[0]:null;
    const result={dose:dose.value,exactRule:rule,exactProduct:null,variants:[],
      brand:rule?null:brand,exactReference:rule?null:ref,matches:[]};
    if(rule || brand || ref){
      const record=rule || (brand && candidates.find(r=>r.product===brand)) || ref;
      if(record)result.matches=[{record,score:1}];
    }else if(!candidates.length){
      // A correction still requires a click. Never suggest a different formulation.
      result.matches=find(dose.name).matches.filter(m=>m.record.kind!=='product' && !/\d/.test(m.record.name));
    }
    return result;
  }
  function ingredientRule(inn){
    const ids=(exact.get(normalize(inn))||[]).filter(i=>records[i].kind==='rule');
    return ids.length===1?records[ids[0]]:null;
  }
  function packageKey(value) {
    return dosageText(value).normalize('NFKC').toLowerCase().trim().replace(/®/g,'')
      .replace(/[а-яёўқғҳ]/g,c=>translit[c] || '')
      .replace(/(\d)\s*(?:μg|mcg|ug)(?=\s|$|\/)/g,'$1 mkg')
      .replace(/(\d)\s*(mg|mkg|ml)(?=\s|$|\/)/g,'$1 $2')
      .replace(/\s*\/\s*/g,'/').replace(/\s*%/g,'%')
      .replace(/([a-z])[-‐‑–](?=[a-z])/g,'$1 ').replace(/\s+/g,' ');
  }
  function loadProducts(local) {
    if (!local || !Array.isArray(local.products)) return;
    for (const p of local.products) {
      if (!p.name || !p.ru || !Array.isArray(p.ingredients) || !p.ingredients.length ||
          !/^https:\/\/(?:back\.uzpharm-control\.uz\/media\/documents\/|grindeks\.com\/en\/|jurabek\.uz\/f\/|www\.krka\.uz\/_assets\/|nikapharm\.uz\/product\/)/.test(p.source || '')) continue;
      if (p.checked) {
        if (!Array.isArray(p.amounts) || (p.amounts.length && p.amounts.length !== p.ingredients.length) ||
            !p.ingredients.every(n=>Array.isArray(local.substances?.[n]))) continue;
        p.labels=p.ingredients.map(n=>local.substances[n]);
      }
      const aliases=p.aliases || [];
      register(p.name,p.ru,aliases,'','unknown','product',p.registration);
      records[records.length-1].product=p;
      for (const key of new Set([p.name,p.ru,...aliases].map(packageKey))) addMap(packageIndex,key,p);
    }
    productsLoaded = packageIndex.size>0;
    if (productsLoaded) document.dispatchEvent(new Event('drug-lookup-ready'));
  }
  function warm() {
    if (pending) return pending;
    if ((loaded && productsLoaded) || Date.now() < retryAfter) return Promise.resolve();
    function read(url) {
      var controller = new AbortController(), timeout = setTimeout(function () { controller.abort(); }, 15000);
      return fetch(url, {signal:controller.signal}).then(function (res) { return res.ok ? res.json() : null; })
        .catch(function () { return null; }).finally(function () { clearTimeout(timeout); });
    }
    // A slow RxNorm download must not delay the smaller Uzbek package catalogue.
    const products = productsLoaded ? null : read(productsUrl).then(loadProducts);
    const references = loaded ? null : read(indexUrl).then(function (data) {
      if (!loaded && data && Array.isArray(data.entries)) return new Promise(function (resolve) {
        var pos = 0;
        function chunk() {
          var start = Date.now();
          var end = Math.min(pos + 1200, data.entries.length);
          for (; pos < end; pos++) {
            if (pos % 64 === 0 && Date.now()-start >= 9) break;
            var e = data.entries[pos];
            if (!Array.isArray(e) || !e[0] || !e[1] || !['IN','BN'].includes(e[2])) continue;
            // Keep one ingredient record for each reviewed rule or synonym.
            if (e[2] === 'IN' && (exact.get(normalize(e[0])) || []).some(function (i) {
              return ['rule','reference'].includes(records[i].kind);
            })) continue;
            register(e[0], '', [], '', 'unknown', e[2], String(e[1]));
          }
          if (pos < data.entries.length) setTimeout(chunk, 0);
          else { loaded = true; resolve(); }
        }
        chunk();
      });
    });
    pending = Promise.all([products,references]).then(function () {
      if (!loaded || !productsLoaded) retryAfter = Date.now() + 30000;
      document.dispatchEvent(new Event('drug-lookup-ready'));
    }).catch(function () { retryAfter = Date.now() + 30000; }).finally(function () { pending = null; });
    return pending;
  }
  function distance(a, b) {
    var prev2 = null, prev = Array.from({length:b.length + 1}, function (_, i) { return i; });
    for (var i = 1; i <= a.length; i++) {
      var row = [i];
      for (var j = 1; j <= b.length; j++) {
        var n = Math.min(row[j-1]+1, prev[j]+1, prev[j-1]+(a[i-1] === b[j-1] ? 0 : 1));
        if (prev2 && i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) n = Math.min(n, prev2[j-2]+1);
        row.push(n);
      }
      prev2 = prev; prev = row;
    }
    return prev[b.length];
  }
  function find(query) {
    var q = normalize(query);
    if (!q || q.length > 180) return {exactRule:null, matches:[]};
    var hits = exact.get(q) || [];
    var ruleHits = hits.filter(function (i) { return records[i].kind === 'rule'; });
    // Only an exact, unambiguous ingredient rule can produce a WADA result.
    const hasUnparsedText = /[^a-zа-яёўқғҳ0-9\sʼʻ‘’'.\-]/i.test(String(query).normalize('NFKC'));
    var exactRule = !hasUnparsedText && ruleHits.length === 1 ? records[ruleHits[0]] : null;
    const key=packageKey(query), productHits=packageIndex.get(key)||[];
    if(!productHits.length && !exactRule) {
      const dose=splitStrength(query);
      if(dose)return strengthLookup(dose);
    }
    const choose=exactRule||productHits.length>1||productHits[0]?.choose?.some(alias=>packageKey(alias)===key);
    var refHits = hits.filter(function (i) { return ['reference','IN','BN'].includes(records[i].kind); });
    var exactReference = !exactRule && !productHits.length && refHits.length ? records[refHits[0]] : null;
    if (hits.length || productHits.length) return {
      exactRule:exactRule, exactProduct:!choose && productHits.length===1 ? productHits[0] : null,
      variants:choose ? productHits : [],
      exactReference:exactReference,
      matches:hits.slice(0,6).map(function (i) { return {record:records[i], score:1}; })
    };
    var counts = new Map();
    trigrams(q).forEach(function (g) {
      (grams.get(g) || []).forEach(function (i) { counts.set(i, (counts.get(i) || 0) + 1); });
    });
    (prefixes.get(q.slice(0,2)) || []).slice(0,500).forEach(function (i) {
      if (!counts.has(i)) counts.set(i, 0);
    });
    var candidates = Array.from(counts.keys()).sort(function (a,b) { return counts.get(b)-counts.get(a); }).slice(0,350);
    var matches = candidates.map(function (i) {
      var r = records[i], score = 0;
      // A partial or malformed strength must not offer a different package.
      if (r.kind==='product' && /\d/.test(q))return {record:r, score:0};
      r.keys.forEach(function (k) {
        if (q === k) { score = 1; return; }
        if (Math.abs(q.length-k.length) > Math.max(4, q.length * .5)) return;
        var s = 1 - distance(q,k) / Math.max(q.length,k.length);
        if (k.indexOf(q) === 0 && q.length >= 3) s = Math.max(s, .78 + .15*q.length/k.length);
        score = Math.max(score,s);
      });
      return {record:r, score:score};
    }).filter(function (m) { return m.score >= .58; }).sort(function (a,b) {
      return b.score-a.score || Number(b.record.kind === 'rule')-Number(a.record.kind === 'rule');
    });
    var seen = new Set();
    matches = matches.filter(function (m) {
      var k = normalize(m.record.name);
      if (seen.has(k)) return false;
      seen.add(k); return true;
    }).slice(0,6);
    return {exactRule:null, matches:matches};
  }
  function note(rule, ru) {
    var name = rule.name;
    if (rule.cls==='P1') return ru
      ?'Запрещено в соревновании в автоспорте, бильярде, дартсе, гольфе и мини-гольфе. В стрельбе из лука, спортивной стрельбе и дисциплинах CMAS (фридайвинг, подводная охота и стрельба по мишеням) запрет действует и вне соревнований. Уточните федерацию и дисциплину по P1.'
      :'Avtosport, bilyard, darts, golf va mini-golfda musobaqa vaqtida taqiqlangan. Kamondan otish, o‘q otish va CMASning fridiving, suv ostida ov va nishonga otish yo‘nalishlarida musobaqadan tashqarida ham taqiqlangan. Federatsiya va yo‘nalishni P1 bandida tekshiring.';
    if (name==='Mannitol') return ru
      ?'Внутривенное введение маннитола как плазмозаменителя запрещено всегда. Для других путей уточните условия в UzNADA.'
      :'Mannitolni plazma hajmini oshiruvchi vosita sifatida vena ichiga yuborish har doim taqiqlangan. Boshqa usullarni UzNADA bilan aniqlashtiring.';
    if (rule.mode==='monitor') return ru
      ?'Вещество включено в программу мониторинга WADA и не запрещено по S6. Другие компоненты проверяются отдельно.'
      :'Modda WADA kuzatuv dasturida. S6 bo‘yicha taqiqlanmagan. Boshqa moddalar alohida tekshiriladi.';
    if (['Oksimetazolin','Ksilometazolin'].includes(name)) return ru
      ?'Исключение S6 действует при применении в нос, глаза, уши или на кожу. Проверьте путь введения и другие вещества.'
      :'S6 istisnosi burun, ko‘z, quloq yoki teriga mahalliy qo‘llashga tegishli. Qo‘llash yo‘li va boshqa moddalarni tekshiring.';
    if (rule.cls==='S6' && rule.mode==='conditional') return ru
      ?'В соревновании действует порог WADA в пробе мочи. Это не дозировка лекарства. Уточните условия у спортивного врача и антидопинговой организации.'
      :'Musobaqa davrida WADA siydik namunasidagi miqdorga chegara belgilaydi. Bu dori dozasi emas. Sport shifokori va antidoping tashkilotiga murojaat qiling.';
    var limits = {
      Vilanterol:ru?'Ингаляционно до 25 мкг за 24 ч.':'Ingalyatsiyada 24 soatda 25 mkg gacha.',
      Salbutamol:ru?'Ингаляционно в несколько приёмов до 1600 мкг за 24 ч и не более 600 мкг за 8 ч.':'Bo‘lib qabul qilingan ingalyatsiyada 24 soatda 1600 mkg gacha, har qanday 8 soatda 600 mkg gacha.',
      Formoterol:ru?'Разделённые ингаляции, доставленная доза до 54 мкг за 24 ч и не более 36 мкг за 12 ч.':'Bo‘lib qabul qilingan ingalyatsiyada yetkazilgan doza 24 soatda 54 mkg gacha, har qanday 12 soatda 36 mkg gacha.',
      Salmeterol:ru?'Ингаляционно в несколько приёмов до 200 мкг за 24 ч и не более 100 мкг за 8 ч.':'Bo‘lib qabul qilingan ingalyatsiyada 24 soatda 200 mkg gacha, har qanday 8 soatda 100 mkg gacha.'
    };
    if (limits[name]) return (ru?'Запрещено всегда, кроме ингаляции на условиях WADA. ':'Har doim taqiqlangan. WADA shartlariga mos ingalyatsiya istisno. ') + limits[name] + (ru?' Учитывайте все условия и пороги WADA.':' WADAning barcha shartlari va namuna chegaralarini tekshiring.');
    if (rule.cls === 'S9') return ru
      ?'В соревновании запрещены все инъекционные (в том числе внутрисуставные), пероральные (включая слизистую рта) и ректальный пути. Для других путей действуют условия WADA.'
      :'Musobaqada har qanday inyeksiya (bo‘g‘im ichiga ham), og‘iz orqali (og‘iz shilliq qavati ham) va rektal yo‘llar taqiqlangan. Boshqa yo‘llar uchun WADA shartlarini tekshiring.';
    return '';
  }
  root.DrugLookup = {ingredientRule, dosageText, splitStrength, find:find, warm:warm, sources:sources, normalize:normalize,
    note:note, isExact:function(q){
      if (packageIndex.has(packageKey(q))) return true;
      const ids=exact.get(normalize(q)) || [];
      if (/[,;+\n&]/.test(q)) return ids.some(i=>records[i].name.toLowerCase()===q.toLowerCase().trim());
      return ids.length>0;
    },
    year:function () { return new Date().getFullYear(); },
    loading:function () {return !!pending && Date.now() >= retryAfter;},
    productsReady:function () {return productsLoaded;},
    size:function () { return records.length; }, ready:function () { return loaded; }};
})(window);
