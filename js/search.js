// Doping.uz — Local ingredient and brand search (UZ / RU)
(function(){
'use strict';
var D=document;
function $(s,r){return (r||D).querySelector(s);}
function esc(s){return typeof window.escapeHTML==='function'?window.escapeHTML(s):String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function isRu(){return window.CUR_LANG==='ru';}
function flat(value){return window.DrugLookup.normalize(value);}
function T(){return isRu()?{sumT:'Сводка',ms:'мс'}:{sumT:'Umumiy natija',ms:'ms'};}
function dField(d,key){return key==='name' && isRu() && d.ru ? d.ru : d[key];}
function kindOf(){return 'orange';}
const ICON={orange:'🔍'};
function search(q){
  window.DrugLookup.warm();
  var found=window.DrugLookup.find(q);
  var out=found.matches.map(function(m){
    var r=m.record;
    return {drug:{name:r.name,ru:r.ru,cls:'dr-caution',cat:r.cls&&r.verifiedFrom<=window.DrugLookup.year()&&window.DrugLookup.sources[window.DrugLookup.year()]?'WADA '+r.cls:(r.kind==='product'?(isRu()?'Препарат':'Dori'):r.cls?'WADA':r.kind==='BN'?'RxNorm':'RxNorm IN')},
      score:m.score,by:r.name};
  });
  return {tier:found.exactRule?'A':out.length?'B':'C',matches:out,near:out,
    dose:found.dose,brand:found.brand,variants:found.variants,exactRule:found.exactRule,exactProduct:found.exactProduct,exactReference:found.exactReference,top:out.length?out[0].score:0};
}

function chips(list,dose){
  return list.map(function(m){return '<button type="button" class="nxr-chip nxr-c-'+kindOf(m.drug)+'" data-q="'+esc(dField(m.drug,'name')+(dose?' '+dose:''))+'">'+ICON[kindOf(m.drug)]+' '+esc(dField(m.drug,'name')+(dose?' '+dose:''))+'</button>';}).join('');
}
function officialLinks(){
  const contact=isRu()?'Контакты UzNADA':'UzNADA bilan boğlaniş';
  const list=isRu()?'Список WADA':'WADA röyxati';
  return '<div class="nxr-links"><a href="https://www.wada-ama.org/en/prohibited-list" target="_blank" rel="noopener noreferrer">'+list+' ↗</a>'+
    '<a href="https://gov.uz/oz/uznada/contacts" target="_blank" rel="noopener noreferrer">'+contact+' ↗</a></div>';
}
function variantPicker(variants,ru){
  if(!variants?.length)return '';
  const title=ru?'Выберите вариант с упаковки':'Qadoqdagi variantni tanlang';
  const help=ru?'Сверьте полное название, дозировку и производителя. Если варианта нет, введите все действующие вещества.':
    'Töliq nom, doza va işlab çiqaruvçini soliştiring. Variant topilmasa, barça faol moddalarni kiriting.';
  const buttons=variants.map(p=>{
    const name=ru?p.ru:p.name;
    return '<button type="button" class="nxr-chip" data-q="'+esc(name)+'">'+esc(name)+' · '+esc(p.manufacturer)+'</button>';
  });
  return '<div class="nxr nxr-orange"><div class="nxr-nm">'+title+'</div><div class="nxr-note">'+help+
    '</div><div class="nxr-chips">'+buttons.join('')+'</div></div>';
}
function listSection(src,cls,name){
  const page={S1:['Boldenon','Epitestosteron','Turinabol'].includes(name)?5:6,
    S2:['Somatropin','IGF-1','MGF'].includes(name)?8:7,S3:9,S4:['Meldoniy','Insulin','Trimetazidin','Kardarin','Seladelpar','SLU-PP-332','SLU-PP-915'].includes(name)?11:10,S5:12,'M2.2':13,S6:['Amfetamin','Modafinil','Dekstroamfetamin'].includes(name)?15:16,S7:17,S8:18,S9:19,P1:20}[cls];
  return page?src+'#page='+page:src;
}
function productCard(p,ru,src,year){
  const reviewed=!!p.checked;
  const ingredients=p.ingredients.map((inn,i)=>{
    const rule=window.DrugLookup.ingredientRule(inn);
    const label=reviewed?p.labels[i][ru?1:0]:inn;
    const amount=p.amounts?.[i]||'';
    const display=ru?amount.replace('mg','мг').replace('ml','мл').replace('mkg','мкг').replace('.',','):amount;
    const name=label+(p.route==='phosphate'?(ru?' (фосфат)':' (fosfat)'):'');
    const text=esc(name)+(display?' · '+esc(display):'');
    if(!rule||!src)return {text,status:'unknown'};
    let status=rule.mode;
    if(rule.cls==='S9'&&['injection','phosphate','oral'].includes(p.route))status='competition';
    if(inn==='Mannitol'&&p.route==='iv')status='always';
    return {text,status,cls:rule.cls,top:rule.name,rule};
  });
  const red=ingredients.some(x=>x.status==='always');
  const kind=red?'red':'orange';
  const title=reviewed&&red?(ru?'Есть запрещённое вещество':'Taqiqlangan modda bor'):
    p.registry?(ru?'Состав по госреестру':'Davlat reyestridagi tarkib'):
    reviewed?(ru?'Состав по данным производителя':'Işlab çiqaruvçi körsatgan tarkib'):
    (ru?'Состав по архивному источнику':'Arxiv manbasidagi tarkib');
  const warning=red
    ?(ru?'Сверьте упаковку. Если состав и форма совпадают, запрет действует даже при неполной проверке других компонентов.':
      'Qadoqdagi tarkib va şakl mos bölsa, boşqa moddalar hali tekşirilmagan bölsa ham taqiq amal qiladi.')
    :(ru?'Сверьте с упаковкой. Результат не разрешает применение препарата.':
      'Tarkibni qadoq bilan soliştiring. Bu natija dorini qöllaşga ruxsat bermaydi.');
  const link=p.registry?p.registration:reviewed?(ru?'Инструкция':'Yöriqnoma'):(ru?p.registrationRu||p.registration:p.registration);
  let h='<div class="nxr nxr-'+kind+'"><div class="nxr-top"><div class="nxr-ico">'+(red?'🚫':'⚠️')+
    '</div><div class="nxr-ttl"><div class="nxr-st">'+esc(title)+'</div><div class="nxr-nm">'+esc(ru?p.ru:p.name)+'</div></div></div>'+
    '<div class="nxr-note">'+esc(ru?p.formRu:p.form)+' · '+esc(p.manufacturer)+'</div>';
  if(!src)h+='<div class="nxr-warnbox">'+(ru?'Правила на этот год ещё не добавлены.':'Bu yil uçun qoidalar hali kiritilmagan.')+'</div>';
  const modes=ru?{always:'Запрещено всегда',competition:'Запрещено в соревновании',conditional:'Зависит от условий',monitor:'Мониторинг WADA',unknown:'Статус WADA не подтверждён'}:
    {always:'Har doim taqiqlangan',competition:'Musobaqa davrida taqiqlangan',conditional:'Şartlarga boğliq',monitor:'WADA kuzatuvida',unknown:'WADA holati tasdiqlanmagan'};
  const linked=new Set();
  // Keep each quantity attached to its label when placing restrictions first.
  const rank={always:0,competition:1,conditional:2,monitor:3,unknown:4};
  for(const item of ingredients.slice().sort((a,b)=>rank[a.status]-rank[b.status])){
    const status=(item.status==='always'?'🚫 ':item.status==='competition'?'⚠️ ':'')+modes[item.status];
    h+='<div class="nxr-note"><b>'+item.text+'</b><br>'+esc(status)+(item.cls?' · '+esc(item.cls):'')+'</div>';
    if(!item.rule)continue;
    linked.add(item.cls);
    const note=window.DrugLookup.note(item.rule,ru);
    if(note)h+='<div class="nxr-note">'+esc(note)+'</div>';
  }
  if(src&&p.route==='nebulizer')h+='<div class="nxr-warnbox">'+(ru?
    'Концентрация раствора не равна вдыхаемой дозе. При использовании небулайзера есть риск превышения порога. Обсудите ТИ с врачом и UzNADA.':
    'Eritma konsentratsiyasi va nafas orqali olingan doza turli ölçovlardir. Nebulayzerda namuna çegarasidan oşiş xavfi bor. TUE masalasini şifokor va UzNADA bilan aniqlaştiring.')+'</div>';
  if(p.route==='spray')h+='<div class="nxr-note">'+(ru?'Указано содержание в одной дозе спрея.':'Miqdorlar spreyning bir dozasiga tegişli.')+'</div>';
  if(src&&(p.route==='iv'||p.form.startsWith('Infuzion'))){
    linked.add('M2.2');
    h+='<div class="nxr-warnbox">'+(ru?
      'M2.2. Внутривенные инфузии и инъекции суммарно более 100 мл за 12 часов запрещены всегда, кроме законного лечения в стационаре, операций или клинической диагностики. Запреты для веществ действуют отдельно.':
      'M2.2. 12 soat içida vena içiga jami 100 ml dan ortiq infuziya va inyeksiya har doim taqiqlangan. Şifoxonada qonuniy davolaniş, jarrohlik amaliyoti va klinik diagnostika bundan mustasno. Moddalarga oid qoidalar alohida amal qiladi.')+'</div>';
  }
  if(reviewed&&!p.amounts.length)h+='<div class="nxr-note">'+(ru?'Уточните дозировку каждого компонента на упаковке.':'Har bir moddaning dozasini qadoqdan aniqlang.')+'</div>';
  h+='<div class="nxr-warnbox">'+warning+' '+(ru?'Не меняйте лечение самостоятельно. Уточните условия и ТИ у врача и UzNADA.':
    'Davolanişni özingizça özgartirmang. Şartlar va TUE masalasini şifokor va UzNADA bilan aniqlaştiring.')+'</div>';
  if(reviewed)h+='<div class="nxr-note">'+(ru?'Источник проверен ':'Manba tekşirildi ')+esc(p.checked)+'</div>';
  h+='<div class="nxr-links"><a target="_blank" rel="noopener noreferrer" href="'+esc(p.source)+'">'+esc(link)+(reviewed?'':' · '+esc(p.year))+' ↗</a>';
  for(const cls of linked)h+='<a target="_blank" rel="noopener noreferrer" href="'+esc(listSection(src,cls,ingredients.find(x=>x.cls===cls)?.top))+'">WADA '+year+' · '+esc(cls)+'</a>';
  if(src&&p.route==='nebulizer')h+='<a target="_blank" rel="noopener noreferrer" href="https://www.wada-ama.org/sites/default/files/resources/files/tue_physician_guidelines_asthma_final_november_2021.pdf">WADA · '+(ru?'Астма':'Astma')+'</a>';
  return {html:h+'</div></div>',kind,status:'unknown',ingredients,top:null};
}
function one(q){
  var r=search(q),ru=isRu(),rule=r.exactRule,year=window.DrugLookup.year();
  var src=window.DrugLookup.sources[year], title, body, kind='orange', top=null;
  const picker=variantPicker(r.variants,ru);
  if(r.exactProduct)return productCard(r.exactProduct,ru,src,year);
  const doseInfo=r.dose?'<div class="nxr-note">'+esc((ru?'Введено вами — ':'Siz kiritgan miqdor — ')+r.dose+
    (ru?'. Дозировка и форма не подтверждены. Это не разрешение на применение.':
        '. Doza va dori şakli tasdiqlanmagan. Bu natija qöllaşga ruxsat bermaydi.'))+'</div>':'';
  if(r.brand){
    const card=productCard(r.brand,ru,src,year);
    card.html=doseInfo+card.html;
    return card;
  }
  if(picker&&!rule)return {html:picker,kind:'orange',status:'unknown',top:null};
  if(rule&&src){
    top=rule.name;
    var name=ru?rule.ru:rule.name;
    if(rule.mode==='monitor'){
      title=ru?'Мониторинг WADA':'WADA kuzatuvida';
    }else if(rule.mode==='always'){
      kind='red';title=ru?'Запрещено всегда':'Har doim taqiqlangan';
    }else if(rule.mode==='competition'){
      kind='orange';title=ru?'Запрещено в соревновании':'Musobaqa davrida taqiqlangan';
    }else{
      kind='orange';title=ru?'Ограничения зависят от условий':'Çeklov şartlarga boğliq';
    }
    body=ru
      ?(rule.mode==='conditional'?'Уточните путь введения и, где применимо, дозу и период соревнований. См. условия WADA.':'Проверьте условия и возможное терапевтическое исключение с врачом и антидопинговой организацией.')
      :(rule.mode==='conditional'?'Qabul qiliş yöli, zarur bölsa doza va musobaqa davrini aniqlang. WADA şartlarini tekşiring.':'Şifokor va antidoping taşkiloti bilan zarur terapevtik istisno masalasini aniqlang.');
    if(rule.mode==='monitor')body=ru?'Сверьте точное название с упаковкой.':'Qadoqdagi nomni soliştiring.';
    if(rule.cls==='P1')body=ru?'Для бета-блокаторов важны вид спорта и дисциплина.':'Beta-blokatorlarda sport turi va yönalişi muhim.';
    var html='<div class="nxr nxr-'+kind+'"><div class="nxr-top"><div class="nxr-ico">'+(kind==='red'?'🚫':'⚠️')+'</div><div class="nxr-ttl"><div class="nxr-st">'+esc(title)+'</div><div class="nxr-nm">'+esc(name)+'</div></div></div>'+
      doseInfo+'<div class="nxr-note">'+esc(body)+'</div>'+
      (window.DrugLookup.note(rule,ru)?'<div class="nxr-note">'+esc(window.DrugLookup.note(rule,ru))+'</div>':'')+'<div class="nxr-note">'+
      esc(ru?'Результат относится к действующему веществу. Проверьте остальные компоненты препарата.':'Natija faol modda uçun. Dori tarkibidagi boşqa moddalarni ham tekşiring.')+
      '</div><div class="nxr-links"><a target="_blank" rel="noopener noreferrer ym-disable-tracklink" href="'+esc(listSection(src,rule.cls,rule.name))+'">WADA '+year+' · '+esc(rule.cls)+'</a></div></div>';
    return {html:html+picker,kind:kind,status:rule.mode,cls:rule.cls,top:top};
  }
  if(r.exactReference){
    var ref=r.exactReference, label=ru?'Название найдено в RxNorm':'RxNorm’da nom topildi';
    var url='https://rxnav.nlm.nih.gov/REST/rxcui/'+encodeURIComponent(ref.id)+'/properties.json';
    var refHtml='<div class="nxr nxr-orange"><div class="nxr-top"><div class="nxr-ico">🔎</div><div class="nxr-ttl"><div class="nxr-st">'+esc(label)+
      '</div><div class="nxr-nm">'+esc(ru?ref.ru:ref.name)+'</div></div></div>'+doseInfo+'<div class="nxr-warnbox">'+
      esc(ru?'Статус WADA для этого названия не подтверждён. Уточните состав и проверьте официальный список.':
      'Bu nom uçun WADA holati tasdiqlanmagan. Tarkibni aniqlang va rasmiy röyxatni tekşiring.')+
      '</div><div class="nxr-links"><a target="_blank" rel="noopener noreferrer ym-disable-tracklink" href="'+esc(url)+'">RxNorm · '+esc(ref.id)+'</a></div></div>';
    return {html:refHtml,kind:'nf',status:'unknown',top:null};
  }
  title=ru?'Проверка не завершена':'Tekşiruv yakunlanmadi';
  body=ru?'Статус WADA не подтверждён. Укажите полное название и все действующие вещества с упаковки. Похожее название само по себе не подтверждает состав.':
    'WADA holati tasdiqlanmagan. Qadoqdagi töliq nom va barça faol moddalarni kiriting. Öxşaş nom mahsulot tarkibini tasdiqlamaydi.';
  if(r.dose)body=ru?'Статус WADA не подтверждён. Для этого названия и дозировки нет точного совпадения. Сверьте название и введите все действующие вещества с упаковки.':
    'WADA holati tasdiqlanmagan. Bu nom va doza böyiça aniq moslik topilmadi. Nomni tekşiring va qadoqdagi barça faol moddalarni kiriting.';
  var choices=r.near.filter(function(m){return m.score>=.65 && window.DrugLookup.normalize(m.drug.name)!==window.DrugLookup.normalize(q);}).slice(0,4);
  var h='<div class="nxr nxr-orange"><div class="nxr-top"><div class="nxr-ico">🔍</div><div class="nxr-ttl"><div class="nxr-st">'+esc(title)+'</div><div class="nxr-nm">'+esc(q)+'</div></div></div><div class="nxr-warnbox">'+esc(body)+'</div>';
  if(!src)h+='<div class="nxr-warnbox">'+esc(ru?'Правила на этот год ещё не добавлены.':'Bu yil uçun qoidalar hali kiritilmagan.')+'</div>';
  if(choices.length)h+='<div class="nxr-others"><small>'+esc(ru?'Возможно, вы имели в виду':'Balki quyidagilardan birini nazarda tutdingiz')+'</small><div class="nxr-chips">'+chips(choices,r.dose)+'</div></div>';
  return {canParse:!r.dose&&!rule&&!picker,html:h+'</div>'+picker,kind:'nf',status:'unknown',top:null};
}
// This prompt is rendered only after both local catalogues have answered.
// Never send as-you-type input, a list of drugs, contacts, dose or user profile.
function offerAI(q){
  if(typeof remoteChecks==='undefined'||!remoteChecks.ai||q.length>100||
    !/^[\p{L}][\p{L}'’‘ʻʼ-]{1,99}(?: (?:forte|plus|max|extra|duo|neo|retard|xr|sr))?$/iu.test(q))return '';
  const ru=isRu();
  const consent=ru?'Разрешаю отправить только название «'+q+'» в Cloudflare Workers AI и пройти проверку Turnstile. Не указывайте личные данные.':
    'Faqat «'+q+'» nomini Cloudflare Workers AI xizmatiga yuborişga va Turnstile tekşiruviga roziman. Şaxsiy ma’lumot kiritmang.';
  return '<div class="nxr nxr-orange parse-box ym-hide-content"><label><input type="checkbox" autocomplete="off" class="parse-opt"> '+esc(consent)+'</label>'+
    '<button type="button" class="parse-send" disabled>'+(ru?'Уточнить с помощью ИИ':'AI yordamida aniqlaş')+'</button>'+
    '<div class="parse-answer" role="status"></div></div>';
}
function readCandidates(data){
  if(!data||Object.keys(data).length!==1||!Array.isArray(data.candidates)||
      !data.candidates.length||data.candidates.length>6)return null;
  const list=[];
  for(const row of data.candidates){
    const name=row?.ingredient;
    if(typeof name!=='string'||Object.keys(row).length!==1||!/^[a-z][a-z0-9 -]{1,79}$/.test(name)||
       name.trim()!==name||list.includes(name))return null;
    const hit=window.DrugLookup.find(name);
    if(!hit.exactRule&&!['IN','reference'].includes(hit.exactReference?.kind))return null;
    list.push(name);
  }
  return list;
}
function initParse(){
  D.addEventListener('change',e=>{
    if(!e.target.matches('.parse-opt'))return;
    const box=e.target.closest('.parse-box');
    $('.parse-send',box).disabled=!e.target.checked||box.hasAttribute('aria-busy');
    $('.parse-answer',box).replaceChildren();
  });
  D.addEventListener('click',async e=>{
    const btn=e.target.closest('.parse-send');
    if(!btn||btn.disabled)return;
    const box=btn.closest('.parse-box'), opt=$('.parse-opt',box), out=$('.parse-answer',box);
    const field=box.closest('#wada-body')?$('#wada-search'):box.closest('#drug-results')?$('#drug-input'):$('#ai-drug-input');
    const name=field.value.trim(),ru=isRu();
    const valid=()=>box.isConnected&&opt.checked&&field.value.trim()===name&&ru===isRu();
    if(!valid()||!offerAI(name)||window.DrugLookup.isExact(name))return;
    btn.disabled=true;
    box.setAttribute('aria-busy','true');
    out.textContent=ru?'Идёт проверка…':'Tekşirilmoqda…';
    const list=readCandidates(await remoteChecks.submit({name},valid));
    box.removeAttribute('aria-busy');
    btn.disabled=!opt.checked;
    if(!valid())return;
    if(!list){
      out.textContent=ru?'Состав не подтверждён. Введите вещества с упаковки.':'Tarkib tasdiqlanmadi. Qadoqdagi faol moddalarni kiriting.';
      return;
    }
    const prompt=D.createElement('p');
    prompt.textContent=(ru?'Предположение ИИ: ':'AI taxmini: ')+list.join(' + ')+
      (ru?'. Сверьте все вещества с упаковкой. Это не разрешение на применение.':
       '. Qadoqdagi barça faol moddalar bilan soliştiring. Taxmin dorini qöllaşga ruxsat bermaydi.');
    const confirm=D.createElement('button');
    confirm.type='button';
    confirm.textContent=ru?'Весь состав совпадает. Проверить по базе':'Tarkib töliq mos. Bazadan tekşiriş';
    confirm.onclick=()=>{
      if(!valid())return;
      const result=D.createElement('div');
      result.innerHTML=run(list.join(' + ')).html;
      confirm.replaceWith(result);
    };
    out.replaceChildren(prompt,confirm);
  });
}

function splitQ(q){
  return window.DrugLookup.dosageText(q).split(/[,;+\n]+|\s(?:va|и|and|&)\s/i).map(function(s){return s.trim();}).filter(Boolean);
}
// Explicit WADA codes and group names use the same educational rows in all fields.
// No substring in a table row is sufficient to assign a status to a medicine.
function wadaGroups(q){
  if(typeof wadaData==='undefined' || !q || q.length>120)return null;
  const code=q.toUpperCase().replace(/^WADA\s+/,'').replace(/^Р(?=1$)/,'P')
    .replace(/^С(?=\d$)/,'S').replace(/^М(?=[123]$)/,'M');
  if(/^(?:S[0-9]|P1|M[1-3]|MONITORING|МОНИТОРИНГ)$/.test(code)){
    const cat=code==='МОНИТОРИНГ'?'MONITORING':code;
    return wadaData.filter(row=>row.cat.toUpperCase()===cat);
  }
  if(q.length<4 || /[+,;\n&]/.test(q) || window.DrugLookup.isExact(q))return null;
  const norm=s=>flat(s.toLowerCase().replace(/ö/g,'o').replace(/ş/g,'sh').replace(/ç/g,'ch').replace(/ğ/g,'g'));
  const key=norm(q);
  if(key.length<4)return null;
  const rows=wadaData.filter(row=>{
    const terms=[row.name,row.ru[0]];
    if(row.cat.startsWith('M'))terms.push(row.ex,row.ru[1]);
    return terms.some(s=>norm(s).includes(key));
  });
  return rows.length?rows:null;
}
function run(q){
  q=q.trim();
  const groups=wadaGroups(q);
  if(groups?.length && window.DrugLookup.sources[window.DrugLookup.year()]){
    const ru=isRu();
    const html='<div class="wada-table-wrap"><table class="wada-table"><thead>'+wadaHead(ru)+
      '</thead><tbody>'+wadaRows(groups,ru,esc)+'</tbody></table></div>';
    return {html,groups,nf:false,tops:[]};
  }
  var t0=(window.performance&&performance.now)?performance.now():Date.now(),t=T();
  if(q.length>2500)return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Сократите запрос.':'Sörovni qisqartiring.')+'</div>',nf:true,tops:[]};
  const fullName=window.DrugLookup.isExact(q);
  if(!fullName && /(^\s*[+&]|[+&]\s*$|[+&]\s*[+&])/.test(window.DrugLookup.dosageText(q))){
    return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Введите все действующие вещества.':'Barça faol moddalarni töliq kiriting.')+'</div>',nf:true,tops:[]};
  }
  var parts=fullName?[q]:splitQ(q);if(!parts.length)return {html:q?'<div class="nxr-warnbox">'+esc(isRu()?'Введите название препарата.':'Dori nomini kiriting.')+'</div>':'',nf:!!q,tops:[]};
  if(parts.length>50)return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Проверяйте не более 50 веществ за раз.':'Bir vaqtda 50 tagaça moddani tekşiring.')+'</div>',nf:true,tops:[]};
  var multi=parts.length>1,res=parts.map(function(p){return {q:p,o:one(p)};});
  var html='<div class="nxr-wrap">';
  if(multi){
    const ingredients=res.flatMap(x=>x.o.ingredients||[x.o]);
    var c={always:0,competition:0,conditional:0,monitor:0,unknown:0};
    ingredients.forEach(function(x){c[x.status||'unknown']++;});
    if(res.some(x=>x.o.ingredients))t.sumT=isRu()?'По компонентам и неуточнённым названиям':'Moddalar va aniqlanmagan nomlar';
    var labels=isRu()?['Запрещено всегда','Запрещено в соревновании','Условия','Не подтверждено']:
      ['Har doim taqiqlangan','Musobaqada taqiqlangan','Şartli','Tasdiqlanmagan'];
    html+='<div class="nxr-sum"><b>'+t.sumT+'</b><span class="s-red">🚫 '+c.always+' '+esc(labels[0])+'</span><span class="s-mix">⚠️ '+c.competition+' '+esc(labels[1])+' · '+c.conditional+' '+esc(labels[2])+'</span><span class="s-nf">🔍 '+c.unknown+' '+esc(labels[3])+'</span></div>';
    if(c.monitor)html+='<div class="nxr-note">'+(isRu()?'Мониторинг WADA · ':'WADA kuzatuvida · ')+c.monitor+'</div>';
    if(ingredients.some(x=>x.cls==='S5') && ingredients.some(x=>['Salbutamol','Formoterol','Katin','Efedrin','Metilefedrin','Psevdoefedrin'].includes(x.top))){
      html+='<div class="nxr-warnbox">'+esc(isRu()?'При обнаружении вместе с S5 обычный порог может не применяться. Уточните в UzNADA вопрос разрешения на терапевтическое использование каждого вещества.':'WADAning qöşimça qoidalari. S5 bilan birga aniqlansa, uşbu moddaga odatdagi miqdor çegarasi tatbiq etilmasligi mumkin. Har bir modda uçun terapevtik istisno (TUE) masalasini UzNADA bilan aniqlaştiring.')+'</div>';
    }
    res.forEach(function(x){html+='<div class="nxr-part"><div class="nxr-q">«'+esc(x.q)+'»</div>'+x.o.html+'</div>';});
  }else html+=res[0].o.html;
  if(!window.DrugLookup.productsReady()&&!window.DrugLookup.loading()){
    html+='<div role="status" class="nxr-warnbox">'+(isRu()?'Каталог препаратов Узбекистана не загрузился. Проверьте связь и повторите поиск.':'Özbekiston dori katalogi yuklanmadi. Internetni tekşirib, qidiruvni takrorlang.')+'</div>';
  }
  if((!window.DrugLookup.ready()||!window.DrugLookup.productsReady()) && window.DrugLookup.loading()){
    html+='<div role="status" class="nxr-warnbox">'+esc(isRu()?'Загружается справочник названий. Результат обновится автоматически.':'Nomlar bazasi yuklanmoqda. Natija avtomatik yangilanadi.')+'</div>';
  }
  if(!multi&&res[0].o.canParse&&window.DrugLookup.ready()&&window.DrugLookup.productsReady())html+=offerAI(q);
  html+=officialLinks();
  var ms=((window.performance&&performance.now)?performance.now():Date.now())-t0;
  html+='<div class="nxr-foot"><span>⚡ '+(ms<1?'<1':ms.toFixed(1))+' '+t.ms+'</span><span>'+esc(window.DrugLookup.ready()?(isRu()?'Правила WADA и справочные данные RxNorm. Проверяйте состав препарата.':'WADA qoidalari va RxNorm ma’lumotnomasi. Dori tarkibini tekşiring.'):(isRu()?'Справочник RxNorm пока недоступен.':'RxNorm ma’lumotnomasi hozirça yuklanmagan.'))+'</span></div></div>';
  return {html:html,nf:res.every(function(x){return x.o.kind==='nf';}),tops:res.map(function(x){return x.o.top;}).filter(Boolean)};
}

/* ═══ 7. AUTOCOMPLETE + OXIRGI QIDIRUVLAR ═══ */
function suggest(q){
  q=q.trim();if(window.DrugLookup.splitStrength(q)||flat(q).replace(/ /g,'').length<2||splitQ(q).length>1)return [];
  var r=search(q),seen={},out=[];
  r.near.forEach(function(m){if(m.score>=.66&&!seen[m.drug.name]){seen[m.drug.name]=1;out.push(m);}});
  return out.slice(0,6);
}
var sugBox=null,sugIdx=-1,sugList=[],suggestionsRequested=false;
function ensureSug(){
  var f=$('.nx-ai-field');if(!f)return null;
  if(!sugBox){sugBox=D.createElement('div');sugBox.id='nx-sug';sugBox.setAttribute('role','listbox');f.appendChild(sugBox);}
  return sugBox;
}
function hideSug(){if(sugBox){sugBox.style.display='none';sugBox.innerHTML='';}sugIdx=-1;sugList=[];}
function closeSug(){suggestionsRequested=false;hideSug();}
function showSug(q){
  var b=ensureSug();if(!b)return;
  sugList=suggest(q);sugIdx=-1;
  if(!sugList.length){hideSug();return;}
  b.innerHTML=sugList.map(function(m,i){var k=kindOf(m.drug);
    return '<div class="nx-sg" role="option" data-i="'+i+'"><i class="d-'+k+'"></i><b>'+esc(dField(m.drug,'name'))+'</b><small>'+esc(dField(m.drug,'cat')||'')+'</small></div>';}).join('');
  b.style.display='block';
}
function pickSug(i){
  var m=sugList[i];if(!m)return;var inp=$('#ai-drug-input');inp.value=dField(m.drug,'name');hideSug();window.aiCheckDrug();
}
function setActive(n){
  var items=sugBox?sugBox.querySelectorAll('.nx-sg'):[];
  for(var i=0;i<items.length;i++)items[i].classList.toggle('on',i===n);
  sugIdx=n;
}
function renderAIResult(){
  var inp=$('#ai-drug-input'),res=$('#ai-result');if(!inp||!res)return;
  var q=inp.value.trim();
  res.innerHTML=q?run(q).html:'';
}
window.aiCheckDrug=function(){
  clearTimeout(lt);closeSug();renderAIResult();
};
var lt=null;
window.aiLiveSuggest=function(){
  var inp=$('#ai-drug-input');if(!inp)return;var v=inp.value;
  var result=$('#ai-result');if(result)result.innerHTML='';
  clearTimeout(lt);
  if(!v.trim()){closeSug();return;}
  if(wadaGroups(v.trim())){window.aiCheckDrug();return;}
  suggestionsRequested=true;
  showSug(v);
  // Results may refresh automatically, but never dismiss intentional selection.
  if(window.DrugLookup.isExact(v)||window.DrugLookup.splitStrength(v)){renderAIResult();return;}
  if(v.trim().length>=4)lt=setTimeout(renderAIResult,240);
};
window.checkDrug=function(){
  var inp=$('#drug-input'),rc=$('#drug-results'),nf=$('#drug-nf');if(!inp||!rc)return;
  var q=inp.value.trim();
  if(!q){rc.innerHTML='';if(nf)nf.classList.remove('show');return;}
  var o=run(q);rc.innerHTML=o.html;if(nf)nf.classList.remove('show');
};
window.smartAIDrugSearch=function(q){var r=search(q);return r.matches.map(function(m){return {drug:m.drug,score:m.score,matchedBy:m.by,isTypo:m.score<.985};});};

function init(){
  initParse();
  // Remove historical entries from early releases. Never persist current queries.
  try { localStorage.removeItem('nx_recent'); } catch {}
  function clearDrugFields(){
    clearTimeout(lt);closeSug();
    for(const id of ['ai-drug-input','drug-input'])D.getElementById(id).value='';
    for(const id of ['ai-result','drug-results'])D.getElementById(id).replaceChildren();
    window.setWadaChip('all');
  }
  D.getElementById('clear-drugs')?.addEventListener('click',clearDrugFields);
  // Do not leave medicine names visible when the browser restores a history snapshot.
  window.addEventListener('pagehide',clearDrugFields);
  window.addEventListener('pageshow',event=>{if(event.persisted)clearDrugFields();});
  D.addEventListener('drug-lookup-ready',function(){
    var ai=$('#ai-drug-input'), ar=$('#ai-result'), di=$('#drug-input'), dr=$('#drug-results');
    if(ai&&ai.value.trim()&&ar&&ar.innerHTML)ar.innerHTML=run(ai.value.trim()).html;
    if(ai&&D.activeElement===ai&&ai.value.trim()&&suggestionsRequested&&sugIdx<0)showSug(ai.value);
    if(di&&di.value.trim()&&dr&&dr.innerHTML)window.checkDrug();
    if($('#wada-search')?.value.trim())window.filterWada();
  });
  const wada=$('#wada-search');
  if(wada){
    wada.addEventListener('keydown',e=>{
      if(e.key==='Enter'){e.preventDefault();window.filterWada();}
    });
    if(wada.value.trim())window.filterWada();
  }
  var inp=$('#ai-drug-input');
  if(inp){
    inp.addEventListener('focus',window.DrugLookup.warm);
    inp.setAttribute('autocomplete','off');inp.setAttribute('spellcheck','false');
    inp.addEventListener('input',window.aiLiveSuggest);
    inp.addEventListener('keydown',function(e){
      var open=sugBox&&sugBox.style.display==='block'&&sugList.length;
      if(e.key==='ArrowDown'&&open){e.preventDefault();setActive((sugIdx+1)%sugList.length);}
      else if(e.key==='ArrowUp'&&open){e.preventDefault();setActive(sugIdx<0?sugList.length-1:(sugIdx-1+sugList.length)%sugList.length);}
      else if(e.key==='Escape'){closeSug();}
      else if(e.key==='Enter'){e.preventDefault();clearTimeout(lt);if(open&&sugIdx>=0)pickSug(sugIdx);else window.aiCheckDrug();}
    });
    inp.addEventListener('focus',function(){if(inp.value.trim()&&!wadaGroups(inp.value.trim())){suggestionsRequested=true;showSug(inp.value);}});
  }
  var di=$('#drug-input');if(di){di.addEventListener('focus',window.DrugLookup.warm);di.addEventListener('input',window.checkDrug);}
  D.addEventListener('pointerdown',function(e){
    if(!(e.target.closest&&e.target.closest('.nx-ai-field')))closeSug();
  });
  D.addEventListener('mousedown',function(e){
    if(e.target.closest&&e.target.closest('.nx-sg'))e.preventDefault();
  });
  D.addEventListener('click',function(e){
    var option=e.target.closest&&e.target.closest('.nx-sg');
    if(option){e.preventDefault();pickSug(+option.getAttribute('data-i'));return;}
    var c=e.target.closest&&e.target.closest('.nxr-chip');if(!c)return;
    var q=c.getAttribute('data-q');if(!q)return;
    const part=c.closest('.nxr-part');
    const label=part?.querySelector('.nxr-q');
    const inWada=!!c.closest('#wada-body'), inDb=!!c.closest('#drug-results');
    const current=inWada?wada:inDb?$('#drug-input'):$('#ai-drug-input');
    if(label&&current){
      const pieces=splitQ(current.value);
      const ix=Array.from(part.parentElement.children).filter(el=>el.classList.contains('nxr-part')).indexOf(part);
      if(ix<0)return;
      pieces[ix]=q;q=pieces.join(' + ');
    }
    if(!current)return;
    current.value=q;
    if(inWada)window.filterWada();
    else if(inDb)window.checkDrug();
    else window.aiCheckDrug();
  });
}
window.NXSearch={search:search,run:run,suggest:suggest,flat:flat,size:function(){return window.DrugLookup.size();},version:'2.4'};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();

window.NXSearch.refreshLang = function(){ try{ var ai=$('#ai-drug-input'), ar=$('#ai-result'); if(ai&&ai.value.trim()&&ar&&ar.innerHTML) window.aiCheckDrug(); var di=$('#drug-input'), dr=$('#drug-results'); if(di&&di.value.trim()&&dr&&dr.innerHTML) window.checkDrug(); }catch(e){} };
})();

/* ═══ QUICK DRUG CHIPS & CHECKER TABS ═══ */
(function(){
  var AI_QUICK = ['Meldoniy','Furosemid','Klenbuterol','Salbutamol','Deksametazon','Tramadol','Paratsetamol','Ibuprofen','Kofein','Testosteron','EPO','Ostarine'];
  var aqDiv = document.getElementById('ai-quick-list');
  var AQ_COLORS = [
    'linear-gradient(135deg,#f59e0b,#f97316)',
    'linear-gradient(135deg,#ec4899,#f43f5e)',
    'linear-gradient(135deg,#22c55e,#10b981)',
    'linear-gradient(135deg,#3b82f6,#06b6d4)',
    'linear-gradient(135deg,#a855f7,#8b5cf6)',
    'linear-gradient(135deg,#eab308,#facc15)'
  ];
  if (aqDiv && !aqDiv.children.length) {
    AI_QUICK.forEach(function(n, i) {
      var s = document.createElement('button');
      s.type = 'button';
      s.textContent = n;
      s.style.cssText = 'background:'+AQ_COLORS[i%6]+';border:none;border-radius:20px;padding:6px 14px;font-size:12px;font-weight:800;cursor:pointer;color:#fff;transition:.2s;box-shadow:0 3px 10px rgba(0,0,0,.3);text-shadow:0 1px 2px rgba(0,0,0,.25)';
      s.onclick = function() {
        var inp = document.getElementById('ai-drug-input');
        if (inp) { inp.value = n; if (typeof window.aiCheckDrug === 'function') window.aiCheckDrug(); }
      };
      aqDiv.appendChild(s);
    });
  }
  var quickList = ['Paratsetamol','Ibuprofen','Salbutamol','Kofein','Testosteron','EPO','Furosemid','Deksametazon','Melatonin','Vitamin D','Creatine','Ostarin','Amfetamin','CBD','Psevdoefedrin'];
  var qdiv = document.getElementById('quick-drugs-list');
  if (qdiv && !qdiv.children.length) {
    quickList.forEach(function(n) {
      var s = document.createElement('button');
      s.type = 'button';
      s.className = 'quick-drug';
      s.textContent = n;
      s.onclick = function() {
        var inp = document.getElementById('drug-input');
        if (inp) { inp.value = n; if (typeof window.checkDrug === 'function') window.checkDrug(); }
      };
      qdiv.appendChild(s);
    });
  }
})();

window.switchChecker = function(tab) {
  var ai = document.getElementById('checker-ai'), db = document.getElementById('checker-db');
  var tai = document.getElementById('tab-ai'), tdb = document.getElementById('tab-db');
  if (!ai || !db || !tai || !tdb) return;
  ai.style.display = tab === 'ai' ? 'block' : 'none';
  db.style.display = tab === 'db' ? 'block' : 'none';
  tai.style.color = tab === 'ai' ? '#f0c040' : '#8faac8';
  tai.style.borderBottomColor = tab === 'ai' ? '#f0c040' : 'transparent';
  tai.style.fontWeight = tab === 'ai' ? '700' : '600';
  tdb.style.color = tab === 'db' ? '#f0c040' : '#8faac8';
  tdb.style.borderBottomColor = tab === 'db' ? '#f0c040' : 'transparent';
  tdb.style.fontWeight = tab === 'db' ? '700' : '600';
};
