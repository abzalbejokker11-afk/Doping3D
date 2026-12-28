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
    return {drug:{name:r.name,ru:r.ru,cls:'dr-caution',cat:r.cls&&window.DrugLookup.sources[window.DrugLookup.year()]?'WADA '+r.cls:(r.kind==='product'?'Manba':r.cls?'WADA':r.kind==='BN'?'RxNorm':'RxNorm IN')},
      score:m.score,by:r.name};
  });
  return {tier:found.exactRule?'A':out.length?'B':'C',matches:out,near:out,
    exactRule:found.exactRule,exactProduct:found.exactProduct,exactReference:found.exactReference,top:out.length?out[0].score:0};
}

function chips(list){
  return list.map(function(m){return '<button type="button" class="nxr-chip nxr-c-'+kindOf(m.drug)+'" data-q="'+esc(dField(m.drug,'name'))+'">'+ICON[kindOf(m.drug)]+' '+esc(dField(m.drug,'name'))+'</button>';}).join('');
}
function officialLinks(){
  const contact=isRu()?'Контакты UzNADA':'UzNADA bilan bog‘lanish';
  const list=isRu()?'Список WADA':'WADA ro‘yxati';
  return '<div class="nxr-links"><a href="https://www.wada-ama.org/en/prohibited-list" target="_blank" rel="noopener noreferrer">'+list+' ↗</a>'+
    '<a href="https://gov.uz/oz/uznada/contacts" target="_blank" rel="noopener noreferrer">'+contact+' ↗</a></div>';
}
function one(q,compact,ingredientOnly){
  var r=search(q),ru=isRu(),rule=r.exactRule,year=window.DrugLookup.year();
  var src=window.DrugLookup.sources[year], title, body, kind='orange', top=null;
  if(r.exactProduct&&!ingredientOnly){
    var p=r.exactProduct;
    var ingredients=p.ingredients.map(function(n){return one(n,true,true);});
    var components=ingredients.map(function(item){return '<div class="nxr-part">'+item.html+'</div>';}).join('');
    var productHtml='<div class="nxr nxr-orange"><div class="nxr-top"><div class="nxr-ico">⚠️</div><div class="nxr-ttl"><div class="nxr-st">'+
      esc(ru?'Состав по архивному источнику':'Arxiv manbasidagi tarkib')+'</div><div class="nxr-nm">'+esc(ru?p.ru:p.name)+'</div></div></div>'+
      '<div class="nxr-note">'+esc(ru?p.formRu:p.form)+' · '+esc(p.manufacturer)+' · '+esc(p.year)+'</div>'+
      '<div class="nxr-warnbox">'+esc(ru?'Сверьте состав и форму с упаковкой. Статус продукта не подтверждён.':'Tarkib va shaklni qadoqdan tekshiring. Mahsulot holati tasdiqlanmagan.')+'</div>'+
      components+'<div class="nxr-links"><a target="_blank" rel="noopener noreferrer ym-disable-tracklink" href="'+esc(p.source)+'">'+
      esc(ru?'Источник':'Manba')+' · '+esc(ru&&p.registrationRu?p.registrationRu:p.registration)+'</a></div></div>';
    return {html:productHtml,kind:'orange',status:'unknown',ingredients:ingredients,top:null};
  }
  if(rule&&src){
    top=rule.name;
    var name=ru?rule.ru:rule.name;
    if(rule.mode==='always'){
      kind='red';title=ru?'Запрещено всегда':'Har doim taqiqlangan';
    }else if(rule.mode==='competition'){
      kind='orange';title=ru?'Запрещено в соревновании':'Musobaqa davrida taqiqlangan';
    }else{
      kind='orange';title=ru?'Ограничения зависят от условий':'Cheklov shartlarga bog‘liq';
    }
    body=ru
      ?(rule.mode==='conditional'?'Уточните путь введения и, где применимо, дозу и период соревнований. См. условия WADA.':'Проверьте условия и возможное терапевтическое исключение с врачом и антидопинговой организацией.')
      :(rule.mode==='conditional'?'Qabul qilish yo‘li, zarur bo‘lsa doza va musobaqa davrini aniqlang. WADA shartlarini tekshiring.':'Shifokor va antidoping tashkiloti bilan zarur terapevtik istisno masalasini aniqlang.');
    var html='<div class="nxr nxr-'+kind+'"><div class="nxr-top"><div class="nxr-ico">'+(kind==='red'?'🚫':'⚠️')+'</div><div class="nxr-ttl"><div class="nxr-st">'+esc(title)+'</div><div class="nxr-nm">'+esc(name)+'</div></div></div>'+
      '<div class="nxr-note">'+esc(body)+'</div>'+
      (window.DrugLookup.note(rule,ru)?'<div class="nxr-note">'+esc(window.DrugLookup.note(rule,ru))+'</div>':'')+'<div class="nxr-note">'+
      esc(ru?'Результат относится к действующему веществу. Проверьте остальные компоненты препарата.':'Natija faol modda uchun. Dori tarkibidagi boshqa moddalarni ham tekshiring.')+
      '</div><div class="nxr-links"><a target="_blank" rel="noopener noreferrer ym-disable-tracklink" href="'+esc(src)+'">WADA '+year+' · '+esc(rule.cls)+'</a></div></div>';
    return {html:html,kind:kind,status:rule.mode,cls:rule.cls,top:top};
  }
  if(r.exactReference){
    var ref=r.exactReference, label=ru?'Название найдено в RxNorm':'RxNorm’da nom topildi';
    var url='https://rxnav.nlm.nih.gov/REST/rxcui/'+encodeURIComponent(ref.id)+'/properties.json';
    var refHtml='<div class="nxr nxr-orange"><div class="nxr-top"><div class="nxr-ico">🔎</div><div class="nxr-ttl"><div class="nxr-st">'+esc(label)+
      '</div><div class="nxr-nm">'+esc(ru?ref.ru:ref.name)+'</div></div></div><div class="nxr-warnbox">'+
      esc(ru?'Статус WADA для этого названия не подтверждён. Уточните состав и проверьте официальный список.':
      'Bu nom uchun WADA holati tasdiqlanmagan. Tarkibni aniqlang va rasmiy ro‘yxatni tekshiring.')+
      '</div><div class="nxr-links"><a target="_blank" rel="noopener noreferrer ym-disable-tracklink" href="'+esc(url)+'">RxNorm · '+esc(ref.id)+'</a></div></div>';
    return {html:refHtml,kind:'nf',status:'unknown',top:null};
  }
  title=ru?'Проверка не завершена':'Tekshiruv yakunlanmadi';
  body=ru?'Укажите полное название и все действующие вещества с упаковки. Похожее название само по себе не подтверждает состав.':
    'Qadoqdagi to‘liq nom va barcha faol moddalarni kiriting. O‘xshash nom mahsulot tarkibini tasdiqlamaydi.';
  var choices=r.near.filter(function(m){return m.score>=.65 && window.DrugLookup.normalize(m.drug.name)!==window.DrugLookup.normalize(q);}).slice(0,4);
  var h='<div class="nxr nxr-orange"><div class="nxr-top"><div class="nxr-ico">🔍</div><div class="nxr-ttl"><div class="nxr-st">'+esc(title)+'</div><div class="nxr-nm">'+esc(q)+'</div></div></div><div class="nxr-warnbox">'+esc(body)+'</div>';
  if(!src)h+='<div class="nxr-warnbox">'+esc(ru?'Правила на этот год ещё не добавлены.':'Bu yil uchun qoidalar hali kiritilmagan.')+'</div>';
  if(choices.length)h+='<div class="nxr-others"><small>'+esc(ru?'Возможно, вы имели в виду':'Balki quyidagilardan birini nazarda tutdingiz')+'</small><div class="nxr-chips">'+chips(choices)+'</div></div>';
  return {html:h+'</div>',kind:'nf',status:'unknown',top:null};
}
function splitQ(q){
  return q.split(/[,;+\n]+|\s(?:va|и|and|&)\s/i).map(function(s){return s.trim();}).filter(Boolean);
}
function run(q){
  var t0=(window.performance&&performance.now)?performance.now():Date.now(),t=T();
  if(q.length>2500)return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Сократите запрос.':'So‘rovni qisqartiring.')+'</div>',nf:true,tops:[]};
  const fullName=window.DrugLookup.isExact(q);
  if(!fullName && /(^\s*[+&]|[+&]\s*$|[+&]\s*[+&])/.test(q)){
    return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Введите все действующие вещества.':'Barcha faol moddalarni to‘liq kiriting.')+'</div>',nf:true,tops:[]};
  }
  var parts=fullName?[q]:splitQ(q);if(!parts.length)return {html:'',nf:false,tops:[]};
  if(parts.length>50)return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Проверяйте не более 50 веществ за раз.':'Bir vaqtda 50 tagacha moddani tekshiring.')+'</div>',nf:true,tops:[]};
  var multi=parts.length>1,res=parts.map(function(p){return {q:p,o:one(p,multi)};});
  var html='<div class="nxr-wrap">';
  if(multi){
    var c={always:0,competition:0,conditional:0,unknown:0};
    res.forEach(function(x){c[x.o.status||'unknown']++;});
    var labels=isRu()?['Запрещено всегда','Запрещено в соревновании','Условия','Не подтверждено']:
      ['Har doim taqiqlangan','Musobaqada taqiqlangan','Shartli','Tasdiqlanmagan'];
    html+='<div class="nxr-sum"><b>'+t.sumT+'</b><span class="s-red">🚫 '+c.always+' '+esc(labels[0])+'</span><span class="s-mix">⚠️ '+c.competition+' '+esc(labels[1])+' · '+c.conditional+' '+esc(labels[2])+'</span><span class="s-nf">🔍 '+c.unknown+' '+esc(labels[3])+'</span></div>';
    const ingredients=res.flatMap(x=>x.o.ingredients||[x.o]);
    if(ingredients.some(x=>x.cls==='S5') && ingredients.some(x=>['Salbutamol','Formoterol','Katin','Efedrin','Metilefedrin','Psevdoefedrin'].includes(x.top))){
      html+='<div class="nxr-warnbox">'+esc(isRu()?'При обнаружении вместе с S5 обычный порог может не применяться. Уточните в UzNADA вопрос разрешения на терапевтическое использование каждого вещества.':'WADAning qo‘shimcha qoidalari. S5 bilan birga aniqlansa, ushbu moddaga odatdagi miqdor chegarasi tatbiq etilmasligi mumkin. Har bir modda uchun terapevtik istisno (TUE) masalasini UzNADA bilan aniqlashtiring.')+'</div>';
    }
    res.forEach(function(x){html+='<div class="nxr-part"><div class="nxr-q">«'+esc(x.q)+'»</div>'+x.o.html+'</div>';});
  }else html+=res[0].o.html;
  if(!window.DrugLookup.ready() && window.DrugLookup.loading()){
    html+='<div role="status" class="nxr-warnbox">'+esc(isRu()?'Загружается справочник названий. Результат обновится автоматически.':'Nomlar bazasi yuklanmoqda. Natija avtomatik yangilanadi.')+'</div>';
  }
  html+=officialLinks();
  var ms=((window.performance&&performance.now)?performance.now():Date.now())-t0;
  html+='<div class="nxr-foot"><span>⚡ '+(ms<1?'<1':ms.toFixed(1))+' '+t.ms+'</span><span>'+esc(window.DrugLookup.ready()?(isRu()?'Правила WADA и справочные данные RxNorm. Проверяйте состав препарата.':'WADA qoidalari va RxNorm ma’lumotnomasi. Dori tarkibini tekshiring.'):(isRu()?'Справочник RxNorm пока недоступен.':'RxNorm ma’lumotnomasi hozircha yuklanmagan.'))+'</span></div></div>';
  return {html:html,nf:res.every(function(x){return x.o.kind==='nf';}),tops:res.map(function(x){return x.o.top;}).filter(Boolean)};
}

/* ═══ 7. AUTOCOMPLETE + OXIRGI QIDIRUVLAR ═══ */
function suggest(q){
  q=q.trim();if(flat(q).replace(/ /g,'').length<2||splitQ(q).length>1)return [];
  var r=search(q),seen={},out=[];
  r.near.forEach(function(m){if(m.score>=.66&&!seen[m.drug.name]){seen[m.drug.name]=1;out.push(m);}});
  return out.slice(0,6);
}
var sugBox=null,sugIdx=-1,sugList=[];
function ensureSug(){
  var f=$('.nx-ai-field');if(!f)return null;
  if(!sugBox){sugBox=D.createElement('div');sugBox.id='nx-sug';sugBox.setAttribute('role','listbox');f.appendChild(sugBox);}
  return sugBox;
}
function hideSug(){if(sugBox){sugBox.style.display='none';sugBox.innerHTML='';}sugIdx=-1;sugList=[];}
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
window.aiCheckDrug=function(){
  clearTimeout(lt);
  var inp=$('#ai-drug-input'),res=$('#ai-result');if(!inp||!res)return;
  var q=inp.value.trim();hideSug();
  if(!q){res.innerHTML='';return;}
  var o=run(q);res.innerHTML=o.html;
};
var lt=null;
window.aiLiveSuggest=function(){
  var inp=$('#ai-drug-input');if(!inp)return;var v=inp.value;
  var result=$('#ai-result');if(result)result.innerHTML='';
  clearTimeout(lt);showSug(v);
  if(window.DrugLookup.isExact(v)){hideSug();window.aiCheckDrug();return;}
  if(v.trim().length>=4)lt=setTimeout(function(){var q=inp.value.trim();if(q.length>=4){hideSug();var o=run(q);$('#ai-result').innerHTML=o.html;}},240);
  else if(!v.trim())$('#ai-result').innerHTML='';
};
window.checkDrug=function(){
  var inp=$('#drug-input'),rc=$('#drug-results'),nf=$('#drug-nf');if(!inp||!rc)return;
  var q=inp.value.trim();
  if(!q){rc.innerHTML='';if(nf)nf.classList.remove('show');return;}
  var o=run(q);rc.innerHTML=o.html;if(nf)nf.classList.remove('show');
};
window.smartAIDrugSearch=function(q){var r=search(q);return r.matches.map(function(m){return {drug:m.drug,score:m.score,matchedBy:m.by,isTypo:m.score<.985};});};

function init(){
  const box=D.getElementById('checker-sec');
  if(box && window.IntersectionObserver && !navigator.connection?.saveData){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(x=>x.isIntersecting)){observer.disconnect();window.DrugLookup.warm();}
    },{rootMargin:'240px'});
    observer.observe(box);
  }
  D.getElementById('clear-drugs')?.addEventListener('click',()=>{
    clearTimeout(lt);hideSug();
    for(const id of ['ai-drug-input','drug-input'])D.getElementById(id).value='';
    for(const id of ['ai-result','drug-results'])D.getElementById(id).replaceChildren();
  });
  D.addEventListener('drug-lookup-ready',function(){
    var ai=$('#ai-drug-input'), ar=$('#ai-result'), di=$('#drug-input'), dr=$('#drug-results');
    if(ai&&ai.value.trim()&&ar&&ar.innerHTML)ar.innerHTML=run(ai.value.trim()).html;
    if(ai&&D.activeElement===ai&&ai.value.trim()&&!ar?.innerHTML)showSug(ai.value);
    if(di&&di.value.trim()&&dr&&dr.innerHTML)window.checkDrug();
  });
  var inp=$('#ai-drug-input');
  if(inp){
    inp.addEventListener('focus',window.DrugLookup.warm);
    inp.setAttribute('autocomplete','off');inp.setAttribute('spellcheck','false');
    inp.addEventListener('input',window.aiLiveSuggest);
    inp.addEventListener('keydown',function(e){
      var open=sugBox&&sugBox.style.display==='block'&&sugList.length;
      if(e.key==='ArrowDown'&&open){e.preventDefault();setActive((sugIdx+1)%sugList.length);}
      else if(e.key==='ArrowUp'&&open){e.preventDefault();setActive((sugIdx-1+sugList.length)%sugList.length);}
      else if(e.key==='Escape'){hideSug();}
      else if(e.key==='Enter'){e.preventDefault();clearTimeout(lt);if(open&&sugIdx>=0)pickSug(sugIdx);else window.aiCheckDrug();}
    });
    inp.addEventListener('focus',function(){if(inp.value.trim())showSug(inp.value);});
  }
  var di=$('#drug-input');if(di){di.addEventListener('focus',window.DrugLookup.warm);di.addEventListener('input',window.checkDrug);}
  D.addEventListener('mousedown',function(e){
    var s=e.target.closest&&e.target.closest('.nx-sg');
    if(s){e.preventDefault();pickSug(+s.getAttribute('data-i'));return;}
    if(!(e.target.closest&&e.target.closest('.nx-ai-field')))hideSug();
  });
  D.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('.nxr-chip');if(!c)return;
    var q=c.getAttribute('data-q');if(!q)return;
    const part=c.closest('.nxr-part');
    const label=part?.querySelector('.nxr-q');
    const current=c.closest('#drug-results')?$('#drug-input'):$('#ai-drug-input');
    if(label&&current){
      const pieces=splitQ(current.value);
      const ix=pieces.indexOf(label.textContent.slice(1,-1));
      if(ix<0)return;
      pieces[ix]=q;q=pieces.join(' + ');
    }
    var inDb=c.closest&&c.closest('#drug-results');
    if(inDb&&$('#drug-input')){$('#drug-input').value=q;window.checkDrug();}
    else{var i2=$('#ai-drug-input');if(i2){i2.value=q;window.aiCheckDrug();}}
  });
}
window.NXSearch={search:search,run:run,suggest:suggest,flat:flat,size:function(){return window.DrugLookup.size();},version:'2.0'};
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
