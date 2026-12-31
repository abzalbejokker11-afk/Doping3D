// Doping.uz — Antidoping Ta'lim Portali Core Application

function safeJSONParse(raw, fallback) {
  try { return JSON.parse(raw); } catch(e) { return fallback; }
}
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ═══ SCROLL ═══
function scrollToSec(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
window.__scrollTopBtn = document.getElementById('scrollTop');
let __scrollTicking = false;
function __onScrollUpdate(){
  const s = document.documentElement;
  if (window.__scrollTopBtn) window.__scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  const pct = (s.scrollTop / (s.scrollHeight - s.clientHeight)) * 100;
  if (window.__progressBar) window.__progressBar.style.width = pct + '%';
  __scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!__scrollTicking) {
    requestAnimationFrame(__onScrollUpdate);
    __scrollTicking = true;
  }
}, { passive: true });

// ═══ DASHBOARD TOGGLE ═══
function toggleDash(){
  const sec=document.getElementById('dashboard-sec');
  const icon=document.getElementById('dash-toggle-icon');
  const isHidden=sec.style.display==='none'||sec.style.display==='';
  sec.style.display=isHidden?'block':'none';
  if(icon)icon.style.transform=isHidden?'rotate(180deg)':'rotate(0deg)';
  if(isHidden){setTimeout(updateDashboard,100);}
}

// ═══ MODAL ═══
let _scrollY=0;
function openModal(id){
  const modal=document.getElementById('modal-'+id);
  const template=modal?.querySelector('template.role-content');
  if (template) {
    template.replaceWith(template.content);
    collectI18n(modal);
    applyTranslations(window.CUR_LANG);
    modal.querySelectorAll('[data-uz]').forEach(el=>el.textContent=el.dataset[window.CUR_LANG==='ru'?'ru':'uz']);
    modal.querySelectorAll('.acc-head').forEach(el=>{
      el.tabIndex=0;
      el.setAttribute('role','button');
      el.setAttribute('aria-expanded','false');
    });
  }
  _scrollY=window.scrollY;
  document.getElementById('modal-'+id).classList.add('open');
  if (id === 'audio') window.refreshAudioLang?.();
  if (id === 'glossary' && !document.getElementById('gloss-list').children.length) {
    buildAlpha(); renderGloss(glossData);
  }
  document.body.style.overflow='hidden';
  document.body.style.position='fixed';
  document.body.style.top='-'+_scrollY+'px';
  document.body.style.width='100%';
}
function closeModal(id){
  document.getElementById('modal-'+id).classList.remove('open');
  if(id==='audio'){var aud=document.getElementById('antidopingAudio');if(aud&&!aud.paused)aud.pause();}
  document.body.style.overflow='';
  document.body.style.position='';
  document.body.style.top='';
  document.body.style.width='';
  window.scrollTo(0,_scrollY);
}
document.querySelectorAll('.modal-overlay').forEach(m=>{
  m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id.replace('modal-',''))});
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && !document.querySelector('#competition-plan[open]'))document.querySelectorAll('.modal-overlay.open').forEach(m=>{
    closeModal(m.id.replace('modal-',''));
  });
});

// ═══ ACCORDION ═══
function toggleAcc(head){const item=head.parentElement;const wasOpen=item.classList.contains('open');item.closest('.modal-body').querySelectorAll('.acc-item.open').forEach(i=>i.classList.remove('open'));if(!wasOpen)item.classList.add('open')}

// ═══ TABS ═══
function switchTab(modal,tab) {
  const body=document.getElementById('modal-'+modal).querySelector('.modal-body');
  body.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id===modal+'-'+tab));
  body.querySelectorAll('.tab-btn').forEach(b=>{
    b.classList.toggle('active', b.dataset.arg1===tab);
    b.setAttribute('aria-pressed',String(b.dataset.arg1===tab));
  });
  body.scrollTop=0;
  if(tab==='test')loadFeature('quiz').catch(()=>{});
}

function toggleFaq(head){head.parentElement.classList.toggle('open')}
function filterFaq(){
  const q=_normUz(document.getElementById('faq-search').value);
  document.querySelectorAll('.faq-item').forEach(item=>{
    item.style.display=_normUz(item.textContent).includes(q)?'':'none';
  });
}



function _cyrToLat(s) {
  const map = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'x','ц':'ts','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya','ғ':'g','қ':'q','ҳ':'h','ў':'o'};
  return String(s||'').toLowerCase().split('').map(c => map[c] !== undefined ? map[c] : c).join('');
}
function _normUz(s){
  return _cyrToLat(String(s||'').toLowerCase())
    .replace(/[öóō]/g,'o')
    .replace(/[ğǵḡ]/g,'g')
    .replace(/ş/g,'sh')
    .replace(/ç/g,'ch')
    .replace(/[ʻʼ’‘`´']/g,'');
}

function renderWada(rows,answer){
  const table=document.getElementById('wada-table');
  const body=document.getElementById('wada-body');
  const count=document.getElementById('wada-count');
  const ru=window.CUR_LANG==='ru';
  table.tHead.hidden=Boolean(answer);
  if(answer){
    count.textContent=ru?'Проверка препарата':'Dori tekşiruvi';
    body.innerHTML='<tr><td class="wada-answer" colspan="5">'+answer.html+'</td></tr>';
    return;
  }
  table.tHead.innerHTML=wadaHead(ru);
  count.textContent=rows.length+(ru?' групп и примеров':' ta guruh va misol');
  body.innerHTML=wadaRows(rows,ru,escapeHTML);
}

// A selected category browses examples. A new query searches every category,
// so an old filter can never hide a warning or one ingredient of a combination.
function filterWada(){
  const query=document.getElementById('wada-search').value.trim();
  const category=document.getElementById('wada-filter').value;
  if(query && window.NXSearch){
    if(category!=='all')syncWadaFilter('all');
    const answer=window.NXSearch.run(query);
    if(answer.groups)return renderWada(answer.groups);
    if(answer.html)return renderWada([],answer);
  }
  renderWada(category==='all'?wadaData:wadaData.filter(row=>row.cat===category));
}
function syncWadaFilter(cat){
  document.getElementById('wada-filter').value=cat;
  document.querySelectorAll('.wada-chip').forEach(b=>b.classList.toggle('active',b.dataset.cat===cat));
}
function setWadaChip(cat){
  document.getElementById('wada-search').value='';
  syncWadaFilter(cat);
  filterWada();
}
window.setWadaChip=setWadaChip;
document.getElementById('wada-filter').addEventListener('change',e=>setWadaChip(e.target.value));
renderWada(wadaData);

function buildAlpha(){
  const box=document.getElementById('gloss-alpha');
  if(!box)return;
  const letters=[...new Set(glossData.map(g=>g.term[0].toUpperCase()))].sort();
  letters.forEach(l=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>filterGlossLetter(l,b);box.appendChild(b);});
}
function filterGlossLetter(l,btn){
  document.querySelectorAll('.gloss-alpha button').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  renderGloss(glossData.filter(g=>g.term[0].toUpperCase()===l));
  document.getElementById('gloss-search').value='';
}
function filterGloss(){
  const q=_normUz((document.getElementById('gloss-search').value||'').trim());
  document.querySelectorAll('.gloss-alpha button').forEach(b=>b.classList.remove('active'));
  renderGloss(q?glossData.filter(g=>_normUz(g.term).includes(q)||_normUz(g.en).includes(q)||_normUz(g.def).includes(q)):glossData);
}
function renderGloss(data){
  const gl=document.getElementById('gloss-list');
  if(!gl)return;
  if(!data.length){gl.innerHTML='<p style="text-align:center;padding:24px;color:var(--muted)">Topilmadi</p>';return;}
  gl.innerHTML=data.map(g=>`<div class="gloss-item"><div class="gi-term">${escapeHTML(g.term)}<span class="gi-en">(${escapeHTML(g.en)})</span></div><div class="gi-def">${escapeHTML(g.def)}</div></div>`).join('');
}


// ═══════════════════════════════════════════════════════════════
// The bot credential stays on the server. The client only talks to the existing proxy.
const TG_PROXY_URL = 'https://antidoni-tg.abzalbejokker11.workers.dev';
const ADMIN_ID='ADMIN', CERT_CHANNEL='CHANNEL';

const roleNames = {
  rahbar:  '🧑‍💼 Rahbar',
  murabbiy:'🏋️ Murabbiy',
  metodist:'📋 Metodist',
  sportchi:'🏃 Sportçi'
};

const userInfo    = {rahbar:{},murabbiy:{},metodist:{},sportchi:{}};
const userAnswers = {rahbar:{},murabbiy:{},metodist:{},sportchi:{}};
const _quizDone = {};

// ── Röyxatga oliş va test boşlaş ──
function _cleanName(s, max) {
  return String(s || '').replace(/[<>&"`\\\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, max || 60);
}
function _validName(s) {
  return typeof s === 'string' && s.length >= 3 && /\p{L}{2,}/u.test(s);
}
async function startQuiz(role) {
  const ism  = _cleanName(document.getElementById(role+'-ism').value, 60);
  const tash = _cleanName(document.getElementById(role+'-tashkilot').value, 80);

  if ((ism || document.getElementById(role+'-notify').checked) && !_validName(ism)) {
    const el = document.getElementById(role+'-ism');
    el.style.borderColor='var(--red)';
    el.focus();
    el.placeholder=tr('err_name');
    return;
  }
  document.getElementById(role+'-ism').style.borderColor='';

  const button=document.querySelector('#'+role+'-reg [data-action="startQuiz"]');
  if(button.disabled)return;
  button.disabled=true;
  try { await loadFeature('quiz'); }
  catch { featureUnavailable(); return; }
  finally { button.disabled=false; }
  if(!button.closest('.modal-overlay.open') || !button.closest('.tab-panel.active'))return;

  userInfo[role] = {
    ism,
    tashkilot: ism ? (tash || '—') : '—',
    notify: Boolean(ism && document.getElementById(role+'-notify').checked),
    vaqt: new Date()
  };

  // Telegram ga röyxatga oliş xabari yuboriş (adminga)
  if (userInfo[role].notify) sendRegNotify(role);

  document.getElementById(role+'-reg').style.display = 'none';
  const qDiv = document.getElementById(role+'-q');
  qDiv.style.display = 'block';
  renderQuiz(role);
  document.getElementById(role+'-actions').style.display = 'block';
  qDiv.scrollIntoView({behavior:'smooth', block:'start'});
}

// ── Röyxat xabari adminga ──
async function sendRegNotify(role) {
  const info = userInfo[role];
  const sana = new Date().toLocaleString('uz-UZ', {
    timeZone:'Asia/Tashkent', day:'2-digit', month:'2-digit',
    year:'numeric', hour:'2-digit', minute:'2-digit'
  });
  const text =
`📋 <b>YANGI IŞTIROKÇI RÖYXATDAN ÖTDI</b>
━━━━━━━━━━━━━━━━━━━━
👤 <b>Ism:</b> ${escapeHTML(info.ism)}
🏢 <b>Taşkilot:</b> ${escapeHTML(info.tashkilot)}
📂 <b>Toifa:</b> ${roleNames[role]}
🕐 <b>Vaqt:</b> ${sana}
━━━━━━━━━━━━━━━━━━━━
⏳ Test boşlandi...`;

  await tgSend(role, text);
}

// ── Savollarni çiziş ──
function renderQuiz(role) {
  const container = document.getElementById(role+'-q');
  if (!container || container.children.length > 0) return;
  const qs = (window.CUR_LANG==='ru' && window.quizDataRu && quizDataRu[role]) ? quizDataRu[role] : quizData[role];
  container.innerHTML = qs.map((q, qi) => `
    <div class="q-item" id="${role}-qi-${qi}">
      <div class="q-num">${tr('savol')} ${qi+1} / ${qs.length}</div>
      <div class="q-text">${escapeHTML(q.q)}</div>
      <div class="q-opts">
        ${q.opts.map((o,oi) => `<div class="q-opt" tabindex="0" role="button" id="${role}-opt-${qi}-${oi}" data-action="selectOpt" data-arg0="${role}" data-arg1="${qi}" data-option="${oi}">${String.fromCharCode(65+oi)}. ${escapeHTML(o)}</div>`).join('')}
      </div>
    </div>`).join('');
}

function selectOpt(role, qi, oi) {
  if (userAnswers[role][qi] !== undefined) return;
  userAnswers[role][qi] = oi;
  document.querySelectorAll(`#${role}-qi-${qi} .q-opt`)
    .forEach((el,i) => el.classList.toggle('selected', i===oi));
}

// ── Natijani tekşiriş ──
function checkQuiz(role) {
  if (_quizDone[role]) return;
  const qs = (window.CUR_LANG==='ru' && window.quizDataRu && quizDataRu[role]) ? quizDataRu[role] : quizData[role];
  const unanswered = qs.filter((_,i) => userAnswers[role][i] === undefined).length;
  if (unanswered > 0) {
    if (!confirm(tr('unanswered').replace('{n}', unanswered))) return;
  }

  _quizDone[role] = true;
  let score = 0;
  qs.forEach((q, qi) => {
    const ua = userAnswers[role][qi];
    if (ua === undefined) return;
    qs[qi].opts.forEach((_,oi) => {
      const el = document.getElementById(`${role}-opt-${qi}-${oi}`);
      if (!el) return;
      el.classList.remove('correct','wrong','selected');
      if (oi === q.a)  el.classList.add('correct');
      else if (oi===ua) el.classList.add('wrong');
    });
    if (ua === q.a) score++;
  });

  const pct    = Math.round(score / qs.length * 100);
  const passed = pct >= 75;
  const res    = document.getElementById(role+'-res');
  res.style.display     = 'block';
  res.style.borderColor = passed ? '#16a34a' : 'var(--blue)';
  res.style.background  = passed ? '#dcfce7' : '#eff6ff';
  const emoji = passed ? '🏆' : pct >= 60 ? '👍' : '📚';
  res.innerHTML = `
    <div style="font-size:24px;margin-bottom:6px">${emoji}</div>
    <div style="font-size:20px;font-weight:900;color:var(--navy)">${score} / ${qs.length} — ${pct}%</div>
    <div style="font-size:13px;margin-top:6px;color:${passed?'#15803d':'var(--muted)'}">
      ${passed ? tr('res_pass') : pct>=60 ? tr('res_mid') : tr('res_low')}
    </div>`;

  // Admin ga natija yuboriş
  if (userInfo[role].notify) sendResultToAdmin(role, score, pct, passed);

  // Natijani saqlaş (localStorage)
  saveQuizResult(role, score, qs.length);
  updateDashboard();
  window.dispatchEvent(new Event('quiz-progress'));

  if (passed && userInfo[role].ism) showCertificate(role, score, pct);
  else if (passed) {
    const note=document.createElement('p');
    note.textContent=window.CUR_LANG==='ru'?'Тест пройден без имени. Для именного подтверждения укажите имя перед следующим тестом.':'Testni ismsiz topşirdingiz. Tasdiqnoma oliş uçun keyingi test oldidan ism kiriting.';
    res.appendChild(note);
  }

  res.scrollIntoView({behavior:'smooth', block:'start'});
}

// ── Qayta boşlaş ──
function resetQuiz(role) {
  document.getElementById(role+'-notify').checked = false;
  delete certMeta[role];
  _quizDone[role] = false;
  userAnswers[role] = {};
  userInfo[role]    = {};
  const q = document.getElementById(role+'-q');
  q.innerHTML = '';
  q.style.display = 'none';
  document.getElementById(role+'-actions').style.display = 'none';
  const res = document.getElementById(role+'-res');
  res.style.display = 'none';
  res.innerHTML = '';
  document.getElementById(role+'-cert').innerHTML = '';
  document.getElementById(role+'-reg').style.display = 'block';
  document.getElementById(role+'-ism').value = '';
  document.getElementById(role+'-tashkilot').value = '';
  document.getElementById(role+'-ism').style.borderColor = '';
}

// ════════════════════════════════════════
// ── TELEGRAM FUNKSIYALARI ──
// ════════════════════════════════════════

// The challenge runs on the Worker origin. Third-party code never runs
// alongside test participants' names, results or medicine inputs.
const remoteChecks = (() => {
  const setting = key => document.querySelector('meta[name="'+key+'"]')?.content || '';
  const key = setting('turnstile-sitekey');
  const enabled = window.isSecureContext && window.top===window &&
    location.origin==='https://doping.uz' && /^[a-zA-Z0-9_-]{8,100}$/.test(key);
  const channel = enabled && setting('certificate-channel')==='on';
  const ai = enabled && setting('drug-parse')==='on';
  let active=false;
  function challenge(action) {
    if(active || !enabled || !navigator.onLine)return Promise.resolve(null);
    return new Promise(resolve=>{
      const ru=window.CUR_LANG==='ru';
      const dialog=document.createElement('dialog');
      dialog.className='worker-check';
      const label=ru?'Проверка Cloudflare':'Cloudflare tekşiruvi';
      dialog.setAttribute('aria-label',label);
      const frame=document.createElement('iframe');
      frame.title=label;
      frame.referrerPolicy='no-referrer';
      frame.width='175';frame.height='165';
      frame.src=TG_PROXY_URL+'/challenge';
      const cancel=document.createElement('button');
      cancel.type='button';
      cancel.textContent=ru?'Отменить':'Bekor qiliş';
      dialog.append(frame,cancel);
      document.body.append(dialog);
      const timer=setTimeout(()=>finish(null),90000);
      function finish(token){
        clearTimeout(timer);
        window.removeEventListener('message',receive);
        window.removeEventListener('pagehide',abort);
        dialog.remove();
        active=false;
        resolve(token);
      }
      function abort(){finish(null);}
      function receive(event){
        if(event.origin!==TG_PROXY_URL || event.source!==frame.contentWindow)return;
        if(event.data?.type==='doping-ready'){
          frame.contentWindow.postMessage({type:'doping-config',sitekey:key,action},TG_PROXY_URL);
        } else if(event.data?.type==='doping-challenge'){
          const token=event.data.token;
          finish(typeof token==='string' && token.length<=2048 ? token : null);
        }
      }
      active=true;
      cancel.onclick=abort;
      dialog.oncancel=abort;
      window.addEventListener('message',receive);
      window.addEventListener('pagehide',abort);
      try {dialog.showModal();} catch {abort();}
    });
  }
  async function submit(payload,stillValid=()=>true){
    const parse=Object.hasOwn(payload,'name');
    if(!enabled || (parse&&!ai) || (payload.chatId===CERT_CHANNEL&&!channel))return null;
    const token=await challenge(parse?'drug_parse':'telegram');
    if(!token || !stillValid())return null;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(TG_PROXY_URL+(parse?'/drug-parse':'/'),{
        method:'POST', credentials:'omit', cache:'no-store', redirect:'error', referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...payload,turnstileToken:token}), signal:controller.signal
      });
      if(!response.ok)return null;
      return await response.json();
    }catch{return null;}finally{clearTimeout(timer);}
  }
  return Object.freeze({enabled,ai,channel,submit});
})();
if(!remoteChecks.enabled){
  document.querySelectorAll('input[id$="-notify"]').forEach(input=>{
    input.checked=false;
    input.disabled=true;
    const label=input.closest('label');
    if(label){
      const uz='Telegram vaqtinça ulanmagan. Testni qurilmangizda topşirişingiz mumkin.';
      const ru='Telegram временно недоступен. Тест можно пройти на устройстве.';
      const note=label.querySelector('span');
      if(note){
        note.dataset.uz=uz;
        note.dataset.ru=ru;
        note.textContent=note.dataset.uz;
      }
    }
  });
}
async function tgSend(role,text) {
  const current=userInfo[role];
  if(!current?.notify)return;
  const response=await remoteChecks.submit({action:'sendMessage',chatId:ADMIN_ID,text},
    ()=>userInfo[role]===current && current.notify);
  if(response?.ok!==true && userInfo[role]===current){
    const box=document.getElementById(role+'-q');
    const note=document.createElement('p');
    note.setAttribute('role','status');
    note.textContent=window.CUR_LANG==='ru'?'Отправка в Telegram не подтверждена.':'Telegramga yuborilgani tasdiqlanmadi.';
    box.prepend(note);
  }
}
async function tgSendPhoto(canvas,caption,stillValid) {
  // Keep the original download at full resolution. A Telegram preview
  // is rendered separately so that it fits the Worker's 2 MiB bound.
  const preview=document.createElement('canvas');
  preview.width=1200;preview.height=800;
  const ctx=preview.getContext('2d',{alpha:false});
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(canvas,0,0,preview.width,preview.height);
  const photoBase64=await new Promise(resolve=>{
    preview.toBlob(blob=>{
      if(!blob || blob.size>2*1024*1024)return resolve(null);
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>resolve(null);
      reader.readAsDataURL(blob);
    },'image/png');
  });
  if(!photoBase64) return null;
  return remoteChecks.submit({action:'sendPhoto',chatId:CERT_CHANNEL,photoBase64,caption,consent:true},stillValid);
}

// Admin ga natija
async function sendResultToAdmin(role, score, pct, passed) {
  const info = userInfo[role];
  const sana = new Date().toLocaleString('uz-UZ', {
    timeZone:'Asia/Tashkent', day:'2-digit', month:'2-digit',
    year:'numeric', hour:'2-digit', minute:'2-digit'
  });
  const bars   = '█'.repeat(Math.round(pct/10)) + '░'.repeat(10-Math.round(pct/10));
  const isRu = (window.CUR_LANG === 'ru');
  const status = passed
    ? (isRu ? '✅ СДАНО — ОСВОЕНО' : '✅ ÖTDI — ÖZLAŞTIRILDI')
    : pct>=60 ? (isRu ? '⚠️ НЕ ДОСТАТОЧНО' : '⚠️ YETARLI EMAS')
    : (isRu ? '❌ НЕ СДАНО' : '❌ ÖTMADI');

  const text =
`🎓 <b>TEST NATIJASI</b>
━━━━━━━━━━━━━━━━━━━━
👤 <b>Ism:</b> ${escapeHTML(info.ism)}
🏢 <b>Taşkilot:</b> ${escapeHTML(info.tashkilot)}
📂 <b>Toifa:</b> ${roleNames[role]}
━━━━━━━━━━━━━━━━━━━━
📊 <b>Natija:</b> ${score}/20 töğri
📈 <b>Foiz:</b> ${pct}%
${bars}
🏅 <b>Status:</b> ${status}
━━━━━━━━━━━━━━━━━━━━
🕐 <b>Sana:</b> ${sana}
🌐 sportedu.uz | UzNADA`;

  await tgSend(role, text);
}

// ════════════════════════════════════════
// ── SERTIFIKAT (Canvas) ──
// ════════════════════════════════════════
function tgErrText() {
  return window.CUR_LANG==='ru'?'Публикация не подтверждена.':'Kanalga joylangani tasdiqlanmadi.';
}

const certMeta = {}; // har bir rol uçun sertifikat ma'lumotlari (qayta yuboriş uçun)


function _certDate(isRu) {
  /* Chrome'da uz-UZ oy nomlari buzilmasligi uçun Toşkent vaqti bilan toza oy nomlari */
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Tashkent', day:'numeric', month:'numeric', year:'numeric'}).formatToParts(new Date());
  const g = t => +parts.find(p => p.type === t).value;
  const uz = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
  const ru = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
  return isRu ? g('day') + ' ' + ru[g('month') - 1] + ' ' + g('year') : g('day') + '-' + uz[g('month') - 1] + ', ' + g('year');
}

window.CERT_TEMPLATE_CLEAN = true;
window.CERT_QR_OVERLAY = true;
window.CERT_VERIFY_URL = 'https://t.me/antidopi';

// Imzo ostidagi ism: Ustoz Muhammad Sodiq
window.drawCertSignature = function(ctx){
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#282736';
  ctx.font = '500 15px Poppins, Arial, sans-serif';
  ctx.fillText('Saydaliyev Muhammad Sodiq', 723, 1301);
  ctx.restore();
};

window.drawCertQR = function(ctx){
  var fx = 1790, fy = 982, fw = 152, fh = 154;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(fx, fy, fw, fh);
  var cell = 5, size = QR_N * cell;
  var x0 = fx + Math.round((fw - size) / 2), y0 = fy + Math.round((fh - size) / 2);
  ctx.fillStyle = '#0a1f3d';
  for(var r = 0; r < QR_N; r++){
    var rowInt = parseInt(QR_ROWS[r], 16);
    for(var c = 0; c < QR_N; c++){
      if((rowInt >> (QR_N - 1 - c)) & 1){
        ctx.fillRect(x0 + c * cell, y0 + r * cell, cell, cell);
      }
    }
  }
};

function showCertificate(role, score, pct) {
  const info    = userInfo[role];
  if (!info || !_validName(info.ism || '')) {
    const _cd = document.getElementById(role+'-cert');
    if (_cd) _cd.innerHTML = '<div style="font-size:13px;font-weight:700;color:#991b1b;padding:12px 14px;background:#fee2e2;border-radius:10px">⚠️ Ism-familiya kiritilmagan yoki notöğri — özlaştiriş tasdiqnomasi berilmadi. «Qayta boşlaş» tugmasini bosib, ismingizni töğri yozing.</div>';
    return;
  }
  const isRu    = (window.CUR_LANG === 'ru');
  const certId  = 'AD-' + Date.now().toString(36).toUpperCase();
  const sana    = _certDate(isRu);
  const certDiv = document.getElementById(role+'-cert');
  certMeta[role] = { score, pct, certId, sana };

  certDiv.innerHTML = `
    <div class="cert-wrap show">
      <div style="font-size:13px;font-weight:700;color:var(--navy);margin-bottom:10px;padding:10px 14px;background:linear-gradient(135deg,#dcfce7,#d1fae5);border-radius:10px;border-left:4px solid #16a34a">
        ${tr('cert_ready')}
      </div>
      <div class="cert-canvas-wrap">
        <canvas id="${role}-canvas" width="2000" height="1333"></canvas>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px">
        <button class="cert-dl-btn" disabled data-action="downloadCert" data-arg0="${role}">
          ${tr('cert_dl')}
        </button>
        <button class="cert-tg-btn" id="cert-channel-btn-${role}" disabled data-action="sendCertToChannel" data-arg0="${role}">
          ${tr('cert_ch_btn')}
        </button>
        <div id="cert-channel-status-${role}" style="font-size:12px;color:var(--muted);padding:6px 10px;background:var(--surface);border-radius:20px">
          ${isRu?'Публикация в @antidopi только после подтверждения.':'@antidopi kanaliga faqat tasdiqlasangiz joylanadi.'}
        </div>
      </div>
    </div>`;

  if(!remoteChecks.channel){
    certDiv.querySelector('.cert-tg-btn').remove();
    document.getElementById('cert-channel-status-'+role).remove();
  }
  const meta = certMeta[role];
  drawCert(role, info.ism, info.tashkilot, roleNames[role], score, pct, certId, sana).then(()=>{
    if (certMeta[role]!==meta) return;
    meta.ready=true;
    certDiv.querySelectorAll('button').forEach(button=>button.disabled=false);
  });
}

async function sendCertToChannel(role) {
  const canvas = document.getElementById(role+'-canvas');
  const info   = userInfo[role];
  const meta   = certMeta[role];
  const status = document.getElementById(`cert-channel-status-${role}`);
  const btn    = document.getElementById(`cert-channel-btn-${role}`);
  if (!canvas || !meta?.ready || !info.ism || !btn || btn.disabled) return;
  const consent=window.CUR_LANG==='ru'
    ?'Опубликовать подтверждение с именем, организацией и баллами в открытом Telegram-канале @antidopi? Его смогут видеть другие люди.'
    :'Ismingiz, taşkilotingiz va ballingiz yozilgan tasdiqnomani oçiq @antidopi Telegram kanaliga joylaysizmi? Uni boşqalar ham köra oladi.';
  if (!window.confirm(consent)) return;
  if (btn) { btn.disabled = true; btn.textContent = tr('cert_ch_sending'); }
  if (status) {
    status.style.background='var(--surface)'; status.style.color='var(--muted)';
    status.textContent = tr('cert_sending');
  }

  const isRu = (window.CUR_LANG === 'ru');
  const roleNamesRu = { rahbar: '🧑‍💼 Руководитель', murabbiy: '🏋️ Тренер', metodist: '📋 Методист', sportchi: '🏃 Спортсмен' };
  const captionTitle = isRu ? '🏆 <b>ANTIDOPING KURSI — ОСВОЕН</b>' : '🏆 <b>ANTIDOPING FANINI ÖZLAŞTIRDI</b>';
  const roleDisplay = isRu ? (roleNamesRu[role] || roleNames[role]) : roleNames[role];
  const scoreLabel = isRu ? 'правильных' : 'töğri';
  const statusLabel = isRu ? '✅ Успешно освоено' : '✅ Muvaffaqiyatli özlaştirildi';

  const resLabel = isRu ? 'Результат' : 'Natija';
  const caption =
`${captionTitle}
━━━━━━━━━━━━━━━━━━
👤 <b>${escapeHTML(info.ism)}</b>
🏢 ${escapeHTML(info.tashkilot)}
📂 ${roleDisplay}
📊 ${meta.score}/20 (${scoreLabel}) — ${meta.pct}%
📅 ${meta.sana}
🆔 ${meta.certId}
🏅 <b>${resLabel}:</b> ${statusLabel}
━━━━━━━━━━━━━━━━━━
🌐 sportedu.uz | UzNADA`;

  try {
    const result = await tgSendPhoto(canvas,caption,()=>certMeta[role]===meta && canvas.isConnected);
    const ok = result?.ok === true;
    const errText = tgErrText(result);
    if (status) {
      status.style.background = ok ? '#dcfce7' : '#fee2e2';
      status.style.color      = ok ? '#15803d' : '#991b1b';
      status.textContent      = ok ? tr('cert_ch_ok') : errText;
    }
    if (btn) {
      if (ok) {
        btn.textContent = tr('cert_ch_done');
        btn.style.background = '#16a34a';
        btn.disabled = true;
      } else {
        btn.textContent = tr('cert_ch_retry');
        btn.disabled = false;
      }
    }
  } catch(e) {
    if (status) {
      status.style.background='#fee2e2'; status.style.color='#991b1b';
      status.textContent = tr('cert_ch_net');
    }
    if (btn) { btn.textContent = tr('cert_ch_retry'); btn.disabled = false; }
  }
}

// ═══ SERTIFIKAT — zamonaviy feruza dizayn ═══
// QR kod: https://t.me/antidopi (oldindan hisoblangan matritsa — kutubxona kerak emas)
const QR_N=25;
const QR_ROWS=["1fd4c7f","104b541","1755f5d","1745e5d","174945d","105cc41","1fd557f","000e500","1460225","10be74b","137af3d","1420368","1ee3141","011db63","1851e0d","04a34b8","1fd8ff2","0014911","1fde151","1044b12","174bbf1","174d396","1755cbb","10475b0","1fd8f49"];

// ═══ SERTIFIKAT ŞABLONI — haqiqiy dizayn rasmi (base64, offlayn işlaydi) ═══
const CERT_W = 2000, CERT_H = 1333;
const CERT_TEAL = '#1BA5B0', CERT_NAVY = '#16283c', CERT_GRAY = '#6b7a92';
const CERT_ROW_BG = '#f6f5fb';   // panel/qator foni (namunadan olingan)
const CERT_NAME_BG = '#fdfaff'; // ism maydoni foni (sal oçroq)
// Piksel maydonlari (2000x1333 şablon ölçamida, taxminiy aniqlangan):
const CERT_TITLE_BOX  = [710, 275, 1700, 412]; // Özlaştirildi sarlavhasi
const CERT_MAZKUR_BOX = [538, 538, 1872, 575]; // Tasdiq matni qatori
const CERT_NAME_BOX   = [751, 607, 1676, 674];   // Ism-familiya
const CERT_ORG_BOX   = [751, 690, 1676, 730];   // Taşkilot / muassasa nomi
const CERT_ROLE_BOX  = [995, 818, 1600, 864];   // "... böyiça malaka testi"
const CERT_SCORE_BOX = [995, 870, 1600, 924];   // "N/20 töğri javob — X%"
const CERT_DATE_BOX  = [900, 1020, 1075, 1090]; // Berilgan sana
const CERT_ID_BOX    = [1350, 1015, 1650, 1090];// Qayd ID
const CERT_TEMPLATE_SRC = 'assets/img/ozlashtirildi-template.jpg?v=20261115_v35';

let _certTemplateImg = null, _certTemplatePromise = null;
function loadCertTemplate(){
  if (_certTemplatePromise) return _certTemplatePromise;
  _certTemplatePromise = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => { _certTemplateImg = img; resolve(img); };
    img.onerror = () => { console.warn('Sertifikat şabloni yuklanmadi'); resolve(null); };
    img.src = CERT_TEMPLATE_SRC;
  });
  // Poppins şrifti tayyor bölişini ham kutamiz (mavjud bölsa)
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load('700 40px Poppins'),
      document.fonts.load('400 40px Poppins')
    ]).catch(()=>{});
  }
  return _certTemplatePromise;
}
// Şablon faqat tasdiqnoma yaratilayotganda (lazy) yuklanadi



function drawCert(role, ism, tashkilot, roleName, score, pct, certId, sana) {
  const canvas = document.getElementById(role+'-canvas');
  if (!canvas) return Promise.resolve();
  canvas.width = CERT_W; canvas.height = CERT_H;
  const ctx = canvas.getContext('2d');

  const finish = (img) => {
    // 1) Haqiqiy sertifikat şablonini çiziş (özgarmas dizayn)
    if (img) ctx.drawImage(img, 0, 0, CERT_W, CERT_H);
    else { ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,CERT_W,CERT_H); }

    ctx.textBaseline = 'alphabetic';

    const isRu = (window.CUR_LANG === 'ru');
    const roleNamesRu = { rahbar: 'Руководитель', murabbiy: 'Тренер', metodist: 'Методист', sportchi: 'Спортсмен' };

    // ── 1. SARLAVHA: ÖZLAŞTIRILDI (RU: ОСВОЕНО) ──
    const titleText = isRu ? "ОСВОЕНО" : "ÖZLAŞTIRILDI";
    drawCertField(ctx, img, CERT_TITLE_BOX, titleText, {
      font: 'Poppins', weight: 800, color: CERT_NAVY, align:'center',
      maxSizeRatio: 0.85, minSize: 60, bg: '#fbfbfd'
    });

    // ── 2. TASDIQ MATNI: Mazkur hujjat... (RU: Настоящий документ...) ──
    const mazkurText = isRu
      ? "Настоящий документ подтверждает успешное освоение курса:"
      : "Mazkur hujjat antidoping ta’lim kursini muvaffaqiyatli özlaştirganligini tasdiqlaydi:";
    drawCertField(ctx, img, CERT_MAZKUR_BOX, mazkurText, {
      font: 'Poppins', weight: 500, color: CERT_GRAY, align:'center',
      maxSizeRatio: 0.72, minSize: 14, bg: '#fdfaff'
    });

    // ── ISM (aniq piksel koordinatasi bilan, teal rangda) ──
    drawCertField(ctx, img, CERT_NAME_BOX, ism.toUpperCase(), {
      font: 'Poppins', weight: 700, color: CERT_TEAL, align:'center',
      maxSizeRatio: 0.86, minSize: 18, bg: CERT_NAME_BG
    });

    // ── TAŞKILOT / MUASSASA ──
    // Taşkilot kiritilmasa ham şablondagi namuna matn (boşqa muassasa nomi) tozalanadi
    drawCertField(ctx, img, CERT_ORG_BOX, (tashkilot && tashkilot !== '—') ? tashkilot : '', {
      font: 'Poppins', weight: 500, color: CERT_GRAY, align:'center',
      maxSizeRatio: 0.7, minSize: 14
    });

    // ── TEST TURI (rol) ──
    const roleText = isRu
      ? 'Квалификационный тест: ' + (roleNamesRu[role] || roleName.replace(/^\S+\s/,''))
      : roleName.replace(/^\S+\s/,'')+' böyiça malaka testi';

    drawCertField(ctx, img, CERT_ROLE_BOX, roleText, {
      font: 'Poppins', weight: 600, color: CERT_GRAY, align:'left',
      maxSizeRatio: 0.62, minSize: 14
    });

    // ── NATIJA (ball / foiz) ──
    const scoreText = isRu
      ? score+'/20 правильных ответов  \u2014  '+pct+'%'
      : score+'/20 töğri javob  \u2014  '+pct+'%';

    drawCertField(ctx, img, CERT_SCORE_BOX, scoreText, {
      font: 'Poppins', weight: 700, color: CERT_TEAL, align:'left',
      maxSizeRatio: 0.72, minSize: 20
    });

    // ── SANA ──
    drawCertLabelValue(ctx, img, CERT_DATE_BOX, tr('cert_field_date'), sana);

    // ── SERTIFIKAT ID ──
    drawCertLabelValue(ctx, img, CERT_ID_BOX, tr('cert_field_id'), certId);
    if (typeof window.drawCertSignature === 'function') window.drawCertSignature(ctx);
    if (window.CERT_QR_OVERLAY && typeof window.drawCertQR === 'function') window.drawCertQR(ctx);
    if (window.CERT_QR_OVERLAY && typeof window.drawCertQR === 'function') window.drawCertQR(ctx);
  };

  return loadCertTemplate().then(finish);
}

// Ma'lum bir maydonni fon rangi bilan tozalab, yangi matnni markazlaştirib yozadi
function drawCertField(ctx, img, box, text, opt) {
  const [left, top, right, bottom] = box;
  const w = right-left, h = bottom-top;
  // Fonni tozalaş: şu maydon atrofidagi neytral (deyarli oq) fon rangi bilan tekis qoplaymiz.
  // Şablonning bu qismlari deyarli bir xil oç rangda bölgani uçun (oq/oç lavanda),
  // tekis töldiriş original dizaynni buzmaydi va qöşni matnlarga tegmaydi.
  if (!window.CERT_TEMPLATE_CLEAN) {
    ctx.fillStyle = opt.bg || CERT_ROW_BG;
    ctx.fillRect(left-6, top-6, w+12, h+12);
  }

  let size = Math.round(h*opt.maxSizeRatio);
  const minSize = opt.minSize;
  ctx.fillStyle = opt.color;
  ctx.textAlign = opt.align;
  const maxW = w*0.96;
  while (size > minSize) {
    ctx.font = `${opt.weight} ${size}px ${opt.font}, Arial, sans-serif`;
    if (ctx.measureText(text).width <= maxW) break;
    size -= 2;
  }
  const x = opt.align === 'center' ? left + w/2 : left;
  const y = top + h/2 + size*0.35;
  ctx.fillText(text, x, y);
}

// Yorliq (label) + qiymat juftligini çizadi (masalan "Berilgan sana:" + sana)
function drawCertLabelValue(ctx, img, box, label, value) {
  const [left, top, right, bottom] = box;
  const w = right-left, h = bottom-top;
  if (!window.CERT_TEMPLATE_CLEAN) {
    ctx.fillStyle = CERT_ROW_BG;
    ctx.fillRect(left-6, top-6, w+12, h+12);
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = CERT_NAVY;
  ctx.font = `700 ${Math.round(h*0.34)}px Poppins, Arial, sans-serif`;
  ctx.fillText(label, left, top + h*0.32);
  ctx.fillStyle = CERT_GRAY;
  let _vs = Math.round(h*0.34);
  ctx.font = `400 ${_vs}px Poppins, Arial, sans-serif`;
  while (_vs > 14 && ctx.measureText(String(value)).width > w) {
    _vs--;
    ctx.font = `400 ${_vs}px Poppins, Arial, sans-serif`;
  }
  ctx.fillText(value, left, top + h*0.82);
}

// Matnni yoy böylab çiziş
function arcText(ctx, text, cx, cy, r, a1, a2, font, color, flip){
  ctx.save(); ctx.fillStyle=color; ctx.font=font;
  ctx.textAlign='center';
  const n=text.length;
  for(let i=0;i<n;i++){
    const a=a1+(a2-a1)*(n===1?0.5:i/(n-1));
    const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r;
    ctx.save(); ctx.translate(px,py);
    ctx.rotate(a+(flip?-Math.PI/2:Math.PI/2));
    ctx.fillText(text[i],0,0);
    ctx.restore();
  }
  ctx.restore();
}

// Oltiburçak yöli
function hexPath(ctx,cx,cy,r){
  ctx.beginPath();
  for(let i=0;i<6;i++){
    const a=Math.PI/6+i*Math.PI/3;
    const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r;
    i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
  }
  ctx.closePath();
}


function downloadCert(role, ism) {
  ism = (userInfo[role] && userInfo[role].ism) || ism || 'ozlaştirildi';
  const canvas = document.getElementById(role+'-canvas');
  if (!canvas) return;
  const isRu = (window.CUR_LANG === 'ru');
  const prefix = isRu ? 'Osvoeno_' : 'Ozlaştirildi_';
  const a = document.createElement('a');
  a.download = prefix + ism.replace(/\s+/g,'_') + '_Antidoping.png';
  canvas.toBlob(blob=>{
    if(!blob) return;
    a.href = URL.createObjectURL(blob);
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  },'image/png');
}

// ════════════════════════════════════════════


// ════════════════════════════════════════════
// 📊 PROGRESS DASHBOARD
// ════════════════════════════════════════════
function updateDashboard(){
  const roles=['rahbar','murabbiy','metodist','sportchi'];
  const icons={rahbar:'🧑‍💼',murabbiy:'🏋️',metodist:'📋',sportchi:'🏃'};
  const isRu = window.CUR_LANG === 'ru';
  const names=isRu
    ? {rahbar:'Руководители',murabbiy:'Тренеры',metodist:'Методисты',sportchi:'Спортсмены'}
    : {rahbar:'Rahbarlar',murabbiy:'Murabbiylar',metodist:'Metodistlar',sportchi:'Sportçilar'};
  const progress=readProgress();
  const data=roles.map(r=>{
    const saved=progress[r];
    return{role:r,icon:icons[r],name:names[r],saved};
  });
  const hasDone=data.some(d=>d.saved);
  const dashMod=document.getElementById('dash-modules');
  const dashCert=document.getElementById('dash-certs');
  const dashLb=document.getElementById('dash-leaderboard');
  if(!dashMod)return;

  if(!hasDone){
    dashMod.innerHTML=`<div style="text-align:center;padding:24px;color:var(--muted)"><div style="font-size:32px;margin-bottom:8px">📋</div><p style="font-size:13px">${isRu?'Тесты ещё не пройдены':'Hali test topşirilmagan'}</p></div>`;
    if(dashCert) dashCert.innerHTML=`<p style="font-size:13px;color:var(--muted);text-align:center;padding:12px">${isRu?'При 75%+ выдаётся документ «Освоено»':'75%+ da Özlaştirildi tasdiqnomasi beriladi'}</p>`;
    if(dashLb) dashLb.innerHTML=`<p style="font-size:12px;color:#8faac8;text-align:center">${isRu?'Результатов пока нет':'Natijalar yöq'}</p>`;
    return;
  }
  dashMod.innerHTML=data.map(d=>{
    const pct=d.saved?d.saved.pct:0;
    const score=d.saved?d.saved.score:0;
    const passed=pct>=75;
    const barColor=passed?'#16a34a':pct>=60?'#d97706':'#dc2626';
    return`<div style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <span style="font-size:13px;font-weight:700;color:var(--navy)">${d.icon} ${d.name}</span>
        <span style="font-size:12px;font-weight:800;color:${barColor}">${d.saved?`${score}/20 — ${pct}%`:tr('not_taken')}</span>
      </div>
      <div style="background:#f1f5f9;border-radius:30px;height:10px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:${barColor};border-radius:30px;transition:width 1s"></div>
      </div>
      ${passed?'<div style="font-size:11px;color:#15803d;font-weight:700;margin-top:3px">'+tr('cert_got')+'</div>':''}
    </div>`;
  }).join('');

  const certs=data.filter(d=>d.saved&&d.saved.pct>=75);
  dashCert.innerHTML=certs.length?certs.map(d=>`
    <div style="display:flex;align-items:center;gap:10px;padding:10px;background:#f0fdf4;border-radius:10px;margin-bottom:8px">
      <div style="font-size:24px">${d.icon}</div>
      <div><div style="font-size:13px;font-weight:800;color:var(--navy)">${d.name}</div>
      <div style="font-size:11px;color:var(--green)">${d.saved.score}/20 — ${d.saved.pct}%</div></div>
      <span style="margin-left:auto;font-size:18px">🏆</span>
    </div>`).join(''):`<p style="font-size:13px;color:var(--muted);text-align:center;padding:12px">${isRu?'При 75%+ выдаётся документ «Освоено»':'75%+ da Özlaştirildi tasdiqnomasi beriladi'}</p>`;

  const all=roles.flatMap(r=>{const s=progress[r];return s?[{...s,role:r,icon:icons[r]}]:[]});
  all.sort((a,b)=>b.pct-a.pct);
  dashLb.innerHTML=all.length?all.slice(0,5).map((s,i)=>`
    <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.1)">
      <span style="font-size:14px">${['🥇','🥈','🥉','4️⃣','5️⃣'][i]}</span>
      <span style="font-size:12px;color:#e2e8f0;flex:1">${escapeHTML(names[s.role])} ${s.icon}</span>
      <span style="font-size:12px;font-weight:800;color:${s.pct>=75?'#86efac':'#fbbf24'}">${s.pct}%</span>
    </div>`).join(''):`<p style="font-size:12px;color:#8faac8;text-align:center">${isRu?'Результатов пока нет':'Natijalar yöq'}</p>`;
}
setTimeout(updateDashboard, 500);

let scenarioExpanded = false;

function activeScenarios(){
  return (window.CUR_LANG==='ru' && window.scenariosRu) ? scenariosRu : scenarios;
}

function updateScenarioToggleBtn(){
  const btnText=document.getElementById('scenario-toggle-text');
  const btnIcon=document.getElementById('scenario-toggle-icon');
  if(!btnText)return;
  const isRu=(window.CUR_LANG==='ru');
  const total=activeScenarios().length;
  if(scenarioExpanded){
    btnText.textContent = isRu ? 'Свернуть (показать 3) ▴' : 'Yopiş (3 taga qaytiş) ▴';
    if(btnIcon)btnIcon.style.transform='rotate(180deg)';
  } else {
    btnText.textContent = isRu ? `Все сценарии (${total}) ▾` : `Barça ssenariylar (${total} ta) ▾`;
    if(btnIcon)btnIcon.style.transform='rotate(0deg)';
  }
}

function toggleScenarios(){
  scenarioExpanded = !scenarioExpanded;
  const cards = document.querySelectorAll('.scenario-card-item');
  cards.forEach(card => {
    const idx = parseInt(card.getAttribute('data-index') || '0', 10);
    if(idx >= 3){
      if(scenarioExpanded){
        card.style.display = 'block';
        card.style.opacity = '0';
        card.style.transform = 'translateY(24px)';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, (idx - 3) * 60);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(24px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 280);
      }
    }
  });
  updateScenarioToggleBtn();
  if(!scenarioExpanded){
    const sec = document.getElementById('scenario-sec');
    if(sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderScenarios(){
  const cont=document.getElementById('scenario-cards');
  if(!cont)return;
  const allSc = activeScenarios();
  cont.innerHTML=allSc.map((sc,si)=>{
    const isHidden = (!scenarioExpanded && si >= 3);
    return `
    <div style="background:${sc.bg};border:2px solid ${sc.color}22;border-radius:20px;padding:24px;position:relative;overflow:hidden;transition:transform .35s cubic-bezier(.4,0,.2,1), opacity .35s cubic-bezier(.4,0,.2,1);${isHidden ? 'display:none;' : 'display:block;'}" class="scenario-card-item" id="sc-${sc.id}" data-index="${si}">
      <div style="position:absolute;top:0;left:0;right:0;height:3px;background:${sc.color}"></div>
      <div style="font-size:32px;margin-bottom:10px">${sc.icon}</div>
      <h4 style="font-size:16px;font-weight:800;color:var(--navy);margin-bottom:6px">${sc.title}</h4>
      <p style="font-size:13px;color:var(--muted);margin-bottom:16px;line-height:1.6">${sc.desc}</p>
      <div style="display:flex;flex-direction:column;gap:8px" id="sc-choices-${sc.id}">
        ${sc.choices.map((ch,ci)=>`
          <button data-action="pickScenario" data-arg0="${sc.id}" data-arg1="${ci}"
            style="text-align:left;padding:10px 14px;border-radius:10px;border:1.5px solid ${sc.color}33;background:#fff;cursor:pointer;font-size:13px;font-family:inherit;color:var(--navy);transition:.2s;font-weight:500"
            id="sc-btn-${sc.id}-${ci}">
            ${String.fromCharCode(65+ci)}. ${ch.text}
          </button>`).join('')}
      </div>
      <div id="sc-result-${sc.id}" style="display:none;margin-top:14px;padding:12px 16px;border-radius:10px;font-size:13px;line-height:1.6"></div>
    </div>`;
  }).join('');
  updateScenarioToggleBtn();
}

function pickScenario(id,ci){
  const sc=activeScenarios().find(s=>s.id===id);
  const ch=sc.choices[ci];
  // Barça tugmalarni öçiriş
  sc.choices.forEach((_,i)=>{
    const btn=document.getElementById(`sc-btn-${id}-${i}`);
    btn.disabled=true;
    btn.style.opacity=i===ci?'1':'0.5';
    btn.style.borderColor=i===ci?(ch.correct?'#16a34a':'#dc2626'):'#e2e8f0';
    btn.style.background=i===ci?(ch.correct?'#dcfce7':'#fee2e2'):'#fff';
  });
  const res=document.getElementById(`sc-result-${id}`);
  res.style.display='block';
  res.style.background=ch.correct?'#dcfce7':'#fee2e2';
  res.style.border=`1.5px solid ${ch.correct?'#86efac':'#fca5a5'}`;
  res.style.color=ch.correct?'#14532d':'#7f1d1d';
  res.innerHTML=ch.result;
  // Qayta öynaş tugmasi
  setTimeout(()=>{
    const resetBtn=document.createElement('button');
    resetBtn.textContent=tr('retry');
    resetBtn.style.cssText='margin-top:10px;padding:6px 14px;border-radius:20px;border:1.5px solid currentColor;background:transparent;cursor:pointer;font-size:12px;font-weight:700;font-family:inherit';
    resetBtn.onclick=()=>renderScenarios();
    res.appendChild(resetBtn);
  },500);
}
renderScenarios();

// ═══ HAMBURGER MENU ═══
function toggleMobileNav() {
  const nav = document.getElementById('mobile-nav');
  const btn = document.getElementById('hamburger');
  nav.classList.toggle('open');
  btn.classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}
document.addEventListener('click', e => {
  const nav = document.getElementById('mobile-nav');
  const btn = document.getElementById('hamburger');
  if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) {
    closeMobileNav();
  }
});

// ═══ AKTIV NAVIGATSIYA (IntersectionObserver) ═══
const navSections = ['roles','wada-sec','checker-sec','toza-sec','faq-sec','links-sec'];
const navLinks = document.querySelectorAll('nav a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        a.classList.toggle('active', a.dataset.arg0===id);
      });
    }
  });
}, { threshold: 0.3 });
navSections.forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// ═══ SCROLL PROGRESS BAR ═══
window.__progressBar = document.createElement('div');
window.__progressBar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,var(--gold),var(--gold-light));z-index:9999;transition:width .1s;width:0%';
document.body.prepend(window.__progressBar);

// ═══ QUIZ NATIJASINI SAQLAŞ (localStorage) ═══
// Only retain progress on this device. Older named entries are not re-saved.
function readProgress() {
  try {
    const data=JSON.parse(localStorage.getItem('antidoping_results') || '{}');
    const out={};
    for (const role of Object.keys(roleNames)) {
      const item=data?.[role];
      if (!item || !Number.isInteger(item.score) || item.score<0 || item.score>20 || item.total!==20) continue;
      out[role]={score:item.score,total:20,pct:item.score*5,date:typeof item.date==='string'?item.date.slice(0,24):''};
    }
    return out;
  } catch {return {};}
}
function saveQuizResult(role,score,total) {
  try {
    const data=readProgress();
    data[role]={score,total,pct:Math.round(score/total*100),date:new Date().toISOString()};
    localStorage.setItem('antidoping_results',JSON.stringify(data));
    localStorage.removeItem('quiz_'+role);
    loadSavedResults();
  } catch {}
}
function loadSavedResults() {
  try {
    document.querySelectorAll('.local-score').forEach(el=>el.remove());
    const data=readProgress();
    Object.entries(data).forEach(([role, r]) => {
      const card = document.querySelector('.role-card.'+role);
      if (card && r.score !== undefined) {
        const badge = document.createElement('div');badge.className='local-score';
        badge.style.cssText = 'position:absolute;top:10px;right:36px;background:#dcfce7;color:#15803d;font-size:10px;font-weight:800;padding:2px 8px;border-radius:20px;border:1px solid #86efac';
        badge.textContent = '✓ '+r.score+'/'+r.total;
        card.appendChild(badge);
      }
    });
  } catch(e) {}
}
loadSavedResults();


// ── Yiğiş va almaştiriş dvigateli ──
const _i18nTextNodes=[], _htmlSwaps=[], _phSwaps=[];
function collectI18n(root){
  try{
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
    let n;
    while(n=w.nextNode()){
      const t=n.nodeValue.trim();
      if(t && Object.prototype.hasOwnProperty.call(RU_DICT,t)){
        _i18nTextNodes.push({node:n,uz:n.nodeValue,ru:n.nodeValue.replace(t,RU_DICT[t])});
      }
    }
    HTML_SWAP_LIST.forEach(pair=>{
      root.querySelectorAll(pair[0]).forEach(el=>_htmlSwaps.push({el,uz:el.innerHTML,ru:pair[1]}));
    });
    PH_I18N.forEach(pair=>{
      const el=root.querySelector('#'+pair[0]);
      if(el)_phSwaps.push({el,uz:el.placeholder,ru:pair[1],labelUz:el.getAttribute('aria-label'),labelRu:pair[2]});
    });
  }catch(e){console.warn('i18n collect xato:',e);}
}
collectI18n(document.body);

// FAQ bölimini oçiş/yopiş
function toggleFaqSection(){
  const body=document.getElementById('faq-section-body');
  const arrow=document.getElementById('faq-section-arrow');
  if(!body)return;
  const open=body.style.display==='none'||body.style.display==='';
  body.style.display=open?'block':'none';
  if(arrow)arrow.style.transform=open?'rotate(180deg)':'rotate(0deg)';
}

function applyTranslations(lang){
  _i18nTextNodes.forEach(o=>{o.node.nodeValue = lang==='ru'?o.ru:o.uz;});
  _htmlSwaps.forEach(o=>{o.el.innerHTML = lang==='ru'?o.ru:o.uz;});
  _phSwaps.forEach(o=>{
    o.el.placeholder = lang==='ru'?o.ru:o.uz;
    if(o.labelRu)o.el.setAttribute('aria-label',lang==='ru'?o.labelRu:o.labelUz);
  });
}
function setLang(lang){
  window.CUR_LANG = lang;
  try{localStorage.setItem('site_lang',lang);}catch(e){}
  document.documentElement.lang = lang;
  const bu=document.getElementById('lang-btn-uz'), br=document.getElementById('lang-btn-ru');
  if(bu)bu.classList.toggle('active',lang==='uz');
  if(br)br.classList.toggle('active',lang==='ru');
  applyTranslations(lang);
  filterWada();
  if(typeof renderScenarios==='function')renderScenarios();
  if(typeof updateDashboard==='function')updateDashboard();
  if(window.NXSearch&&typeof window.NXSearch.refreshLang==='function')window.NXSearch.refreshLang();
  if(typeof window.refreshAudioLang==='function')window.refreshAudioLang();
}

if(window.CUR_LANG==='ru') setLang('ru');

(function(){
'use strict';

/* ── CSV EKSPORT (PhD tadqiqot statistikasi uçun) ── */
window.exportResultsCSV = function(){
  var data = readProgress();
  var roles = Object.keys(data);
  if(!roles.length){ alert("Hozirça natija yöq — avval test topşiring."); return; }
  var names = {rahbar:'Rahbar',murabbiy:'Murabbiy',metodist:'Metodist',sportchi:'Sportçi'};
  var rows = [['Rol','Ball','Jami','Foiz','Sana']];
  roles.forEach(function(r){
    var d = data[r]||{};
    var pct = d.total ? Math.round(d.score/d.total*100) : '';
    rows.push([names[r]||r, d.score, d.total, pct+'%', (d.date||'').slice(0,10)]);
  });
  var csv = '\uFEFF' + rows.map(function(row){
    return row.map(function(c){
      var s = String(c==null?'':c);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"'+s.replace(/"/g,'""')+'"';
    }).join(';');
  }).join('\r\n');
  var url = URL.createObjectURL(new Blob([csv], {type:'text/csv;çarset=utf-8'}));
  var a = document.createElement('a');
  a.href = url;
  a.download = 'antidoping_natijalar.csv';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
};

window.clearMyResults = function(){
  var isRu = window.CUR_LANG === 'ru';
  var msg = isRu ? 'Удалить все сохранённые результаты тестов с этого устройства?' : "Qurilmada saqlangan barça test natijalarini öçirişni tasdiqlaysizmi?";
  if(!confirm(msg)) return;
  try{
    localStorage.removeItem('antidoping_results');
    localStorage.removeItem('nx_recent');
    ['rahbar','murabbiy','metodist','sportchi'].forEach(function(r){ localStorage.removeItem('quiz_'+r); });
  }catch(e){}
  // Clear completed results in the current tab too, including any named certificate.
  // Leave unfinished tests and the separately stored competition plan alone.
  for(const role of Object.keys(roleNames)){
    if(_quizDone[role] && document.getElementById(role+'-reg'))resetQuiz(role);
  }
  loadSavedResults();
  if(typeof updateDashboard==='function') updateDashboard();
  window.dispatchEvent(new Event('storage'));
};

/* ── TASDIQNOMAGA OFLAYN QR-KOD (https://t.me/antidopi) ── */
window.CERT_QR_OVERLAY = true;
window.CERT_VERIFY_URL = 'https://t.me/antidopi';
window.drawCertQR = function(ctx){
  if (typeof QR_ROWS === 'undefined') return;
  var fx = 1790, fy = 982, fw = 152, fh = 154;
  ctx.fillStyle = '#ffffff'; ctx.fillRect(fx, fy, fw, fh);
  ctx.fillStyle = '#0a1f3d';
  var cell = Math.floor(130 / QR_N), size = cell * QR_N;
  var x0 = fx + Math.round((fw - size) / 2), y0 = fy + Math.round((fh - size) / 2);
  for(var r = 0; r < QR_N; r++){
    var bits = parseInt(QR_ROWS[r], 16);
    for(var c = 0; c < QR_N; c++)
      if((bits >> (QR_N - 1 - c)) & 1) ctx.fillRect(x0 + c * cell, y0 + r * cell, cell, cell);
  }
};
})();


/* ── TUNGI REJIM (CLEAN CSS VARIABLE DARK MODE) ── */
(function(){
  'use strict';
  function syncThemeBtn(dark){
    var b = document.getElementById('theme-btn');
    if (b) {
      b.textContent = dark ? '☀️' : '🌙';
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
  }
  window.toggleTheme = function(){
    var dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('site_theme', dark ? 'dark' : 'light'); } catch(e){}
    syncThemeBtn(dark);
  };
  try { syncThemeBtn(document.documentElement.classList.contains('dark')); } catch(e){}
})();

/* ── YUMŞOQ MODAL OVOZI (SCROLL ŞIVIRLAŞISIZ, MURABBIY/METODIST/MODAL UÇUN SOKIN OHANG) ── */
(function(){
  'use strict';
  var ctx = null, enabled = true, lastT = 0;
  try { enabled = localStorage.getItem('site_sound') !== 'off'; } catch(e){}
  function initBtn(){
    var b = document.getElementById('sound-btn');
    if (b) {
      b.textContent = enabled ? '🔊' : '🔇';
      b.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
  }
  initBtn();
  function getCtx(){
    if(!ctx){ try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ return null; } }
    if(ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function softTone(freq, delay, peak, dur){
    var c = getCtx(); if(!c) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function softChime(){
    if(!enabled) return;
    var now = Date.now(); if(now - lastT < 160) return; lastT = now;
    // Yumşoq, mayin G4 -> C5 ohangi (heç qanday keskin çiyillaşsiz)
    softTone(392.00, 0.00, 0.026, 0.28);
    softTone(523.25, 0.08, 0.022, 0.36);
  }
  window.toggleSound = function(){
    enabled = !enabled;
    try { localStorage.setItem('site_sound', enabled ? 'on' : 'off'); } catch(e){}
    initBtn();
    if(enabled) softTone(440.00, 0.00, 0.025, 0.22);
  };
  if(typeof window.openModal === 'function'){
    var _om = window.openModal;
    window.openModal = function(id){
      if(id !== 'audio') softChime();
      return _om.apply(this, arguments);
    };
  }
  // Klaviatura bilan role/extra kartalarni oçiş
  document.addEventListener('keydown', function(e){
    if(e.key !== 'Enter' && e.key !== ' ') return;
    var card = e.target && e.target.closest && e.target.closest('.role-card, .extra-card, .lc-guide-bar');
    if(card){ e.preventDefault(); card.click(); }
  });
})();

(function(){
'use strict';
var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var band = document.getElementById('infoband');
if(!band) return;

var grid = band.querySelector(':scope > div > div:first-child');
var panels = grid ? Array.prototype.slice.call(grid.children) : [];
var flips = ['l','b','r'];
panels.forEach(function(p, i){
  p.classList.add('flip3d');
  p.setAttribute('data-flip', flips[i % 3]);
  p.style.transitionDelay = (i * 180) + 'ms';
  // panel içidagi qatorlar ketma-ket çapdan kirib keladi
  var rows = p.querySelectorAll(':scope > div:last-child > div');
  Array.prototype.forEach.call(rows, function(r, j){
    r.classList.add('rowslide');
    r.style.transitionDelay = (500 + i*180 + j*110) + 'ms';
  });
});
if(grid) grid.classList.add('flip-wrap');

// S1–M3 çiplari pop bölib çiqadi
var chipWrap = band.querySelector('div[style*="flex-wrap"]');
var chips = chipWrap ? Array.prototype.slice.call(chipWrap.children) : [];
chips.forEach(function(c, i){
  c.classList.add('popçip');
  c.style.transitionDelay = (700 + i * 65) + 'ms';
});

if(!('IntersectionObserver' in window) || reduced){
  band.classList.add('gathered');
} else {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        band.classList.add('gathered');
        io.unobserve(band); // bir marta
      }
    });
  }, {threshold: 0.15});
  io.observe(band);
}
})();


(function(){
'use strict';
var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var lastFire = 0;

/* 3D şar spritelari (oldindan çizib olinadi — sekin qurilmalarga yengil) */
var SPRITES = [];
['#f0c040','#ffd700','#e8a020','#fff3c4','#ffedb0'].forEach(function(col){
  var s = document.createElement('canvas'); s.width = s.height = 32;
  var g = s.getContext('2d');
  var gr = g.createRadialGradient(11, 11, 2, 16, 16, 16);
  gr.addColorStop(0, '#ffffff');
  gr.addColorStop(0.3, col);
  gr.addColorStop(1, 'rgba(120,80,0,0.9)');
  g.fillStyle = gr;
  g.beginPath(); g.arc(16, 16, 15, 0, 7); g.fill();
  SPRITES.push(s);
});
var STAR = document.createElement('canvas'); STAR.width = STAR.height = 48;
(function(){
  var g = STAR.getContext('2d');
  var gr = g.createRadialGradient(24,24,3,24,24,24);
  gr.addColorStop(0,'#fffbe6'); gr.addColorStop(.5,'#ffd700'); gr.addColorStop(1,'#c8860a');
  g.fillStyle = gr;
  g.beginPath();
  for(var i=0;i<10;i++){var r=i%2?10:23;var a=-Math.PI/2+i*Math.PI/5;
    g[i?'lineTo':'moveTo'](24+Math.cos(a)*r,24+Math.sin(a)*r);}
  g.closePath(); g.fill();
})();

function fanfare(){
  try{ if(localStorage.getItem('site_sound') === 'off') return; }catch(e){}
  var C = window.AudioContext || window.webkitAudioContext;
  if(!C) return;
  try{
    var c = new C();
    // Ğalaba arpejio (yumşoqroq): do-mi-sol-do + yakuniy akkord
    [[523.25,0],[659.25,.12],[783.99,.24],[1046.5,.36]].forEach(function(n){
      var o=c.createOscillator(), g=c.createGain();
      o.type='sine'; o.frequency.value=n[0];
      var t=c.currentTime+n[1];
      g.gain.setValueAtTime(0.0001,t);
      g.gain.linearRampToValueAtTime(.045,t+0.02);
      g.gain.exponentialRampToValueAtTime(.0001,t+.34);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+.36);
    });
    [523.25,659.25,783.99].forEach(function(f){
      var o=c.createOscillator(), g=c.createGain();
      o.type='sine'; o.frequency.value=f;
      var t=c.currentTime+.52;
      g.gain.setValueAtTime(0.0001,t);
      g.gain.linearRampToValueAtTime(.03,t+0.03);
      g.gain.exponentialRampToValueAtTime(.0001,t+.9);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+.92);
    });
    setTimeout(function(){ c.close(); }, 2000);
  }catch(e){}
}

window.celebrate3D = function(){
  var now = Date.now();
  if(now - lastFire < 5000) return;
  lastFire = now;
  fanfare();
  if(reduced) return;

  var cv = document.createElement('canvas');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:99999;pointer-events:none';
  document.body.appendChild(cv);
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  var ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  var W = innerWidth, H = innerHeight;

  /* 3D zarraçalar: z-çuqurlik bilan */
  var parts = [];
  var bursts = [[W*.5, H*.32, 0], [W*.25, H*.42, 18], [W*.75, H*.42, 36], [W*.5, H*.55, 54]];
  bursts.forEach(function(b){
    for(var i=0;i<(W<760?16:60);i++){
      var a = Math.random()*Math.PI*2;
      var sp = 2.5 + Math.random()*6;
      parts.push({
        x:b[0], y:b[1], z: Math.random()*2 - 1,
        vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, vz:(Math.random()-.5)*.05,
        g:.075, delay:b[2], life:1, fade:.006+Math.random()*.006,
        rot:Math.random()*6.28, vr:(Math.random()-.5)*.25,
        sp: SPRITES[i%5], star: i%8===0,
        r: 3 + Math.random()*5
      });
    }
  });

  var frames = 0, raf;
  function loop(){
    ctx.clearRect(0,0,W,H);
    var alive = false;
    frames++;
    for(var i=0;i<parts.length;i++){
      var p = parts[i];
      if(frames < p.delay) { alive = true; continue; }
      p.vy += p.g; p.vx *= .988;
      p.x += p.vx; p.y += p.vy; p.z += p.vz;
      p.rot += p.vr; p.life -= p.fade;
      if(p.life <= 0 || p.y > H + 30) continue;
      alive = true;
      var depth = 1 + p.z * .55;               // 3D: yaqin — katta, uzoq — kiçik
      var size = Math.max(p.r * depth, 1.2);
      ctx.globalAlpha = Math.max(Math.min(p.life, .3 + p.z*.2 + .7), 0) * Math.max(p.life,0);
      if(p.star){
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.abs(Math.cos(frames*.06 + i)) * .6 + .55, 1); // 3D aylaniş illyuziyasi
        var ss = size * 3.2;
        ctx.drawImage(STAR, -ss/2, -ss/2, ss, ss);
        ctx.restore();
      } else {
        ctx.drawImage(p.sp, p.x - size, p.y - size, size*2, size*2);
      }
    }
    ctx.globalAlpha = 1;
    if(alive && frames < 300){ raf = requestAnimationFrame(loop); }
    else { cancelAnimationFrame(raf); cv.remove(); }
  }
  loop();
};

/* Sertifikat çizilganda avtomatik işga tuşadi */
if(typeof drawCert === 'function'){
  var _dc2 = drawCert;
  drawCert = function(){
    var res = _dc2.apply(this, arguments);
    if(res && res.then){ res.then(function(){ celebrate3D(); }); }
    else celebrate3D();
    return res;
  };
}
})();

(function(){
'use strict';
var overlay = null, placeholder = null;

function buildOverlay(){
  overlay = document.createElement('div');
  overlay.id = 'toza-modal';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:99990;background:rgba(10,31,61,.65);display:none;overflow-y:auto;padding:30px 14px;backdrop-filter:blur(3px)';
  var inner = document.createElement('div');
  inner.id = 'toza-modal-inner';
  inner.style.cssText = 'max-width:1150px;margin:0 auto;position:relative;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)';
  var x = document.createElement('button');
  x.textContent = '✕';
  x.title = 'Yopiş';
  x.style.cssText = 'position:absolute;top:14px;right:14px;z-index:5;width:38px;height:38px;border-radius:50%;border:none;background:rgba(10,31,61,.85);color:#fff;font-size:16px;font-weight:800;cursor:pointer';
  x.onclick = closeTozaModal;
  inner.appendChild(x);
  overlay.appendChild(inner);
  overlay.addEventListener('click', function(e){ if(e.target === overlay) closeTozaModal(); });
  document.body.appendChild(overlay);
}

window.openTozaModal = function(){
  var sec = document.getElementById('toza-sec');
  if(!sec) return;
  if(!overlay) buildOverlay();
  if(!placeholder){
    placeholder = document.createComment('toza-sec-joyi');
    sec.parentNode.insertBefore(placeholder, sec);
  }
  document.getElementById('toza-modal-inner').appendChild(sec);
  sec.style.display = 'block';
  overlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
};
window.closeTozaModal = function(){
  var sec = document.getElementById('toza-sec');
  if(overlay) overlay.style.display = 'none';
  document.body.style.overflow = '';
  if(sec && placeholder){
    sec.style.display = 'none';
    placeholder.parentNode.insertBefore(sec, placeholder.nextSibling);
  }
};
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' && overlay && overlay.style.display === 'block') closeTozaModal();
});

/* Yaşil panel ham, menyu ham — bir xil: darhol oynada oçadi */
window.toggleToza = function(){ openTozaModal(); };
if(typeof scrollToSec === 'function'){
  var _sts = scrollToSec;
  scrollToSec = function(id){
    if(id === 'toza-sec'){ openTozaModal(); return; } // skroll YÖQ — oyna darhol oçiladi
    return _sts.apply(this, arguments);
  };
}


})();

(function(){
'use strict';
var overlay = null, placeholder = null;

function buildOverlay(){
  overlay = document.createElement('div');
  overlay.id = 'dash-modal';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:99990;background:rgba(10,31,61,.65);display:none;overflow-y:auto;padding:30px 14px;backdrop-filter:blur(3px)';
  var inner = document.createElement('div');
  inner.id = 'dash-modal-inner';
  inner.style.cssText = 'max-width:1150px;margin:0 auto;position:relative;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45);background:linear-gradient(160deg,#f0f6ff,#eafaf6)';
  var x = document.createElement('button');
  x.textContent = '✕';
  x.title = 'Yopiş';
  x.style.cssText = 'position:absolute;top:14px;right:14px;z-index:5;width:38px;height:38px;border-radius:50%;border:none;background:rgba(10,31,61,.85);color:#fff;font-size:16px;font-weight:800;cursor:pointer';
  x.onclick = closeDashModal;
  inner.appendChild(x);
  overlay.appendChild(inner);
  overlay.addEventListener('click', function(e){ if(e.target === overlay) closeDashModal(); });
  document.body.appendChild(overlay);
}

window.openDashModal = function(){
  var sec = document.getElementById('dashboard-sec');
  if(!sec) return;
  if(!overlay) buildOverlay();
  if(!placeholder){
    placeholder = document.createComment('dash-sec-joyi');
    sec.parentNode.insertBefore(placeholder, sec);
  }
  document.getElementById('dash-modal-inner').appendChild(sec);
  sec.style.display = 'block';
  overlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
  if(typeof updateDashboard === 'function') setTimeout(updateDashboard, 80);
};
window.closeDashModal = function(){
  var sec = document.getElementById('dashboard-sec');
  if(overlay) overlay.style.display = 'none';
  document.body.style.overflow = '';
  if(sec && placeholder){
    sec.style.display = 'none';
    placeholder.parentNode.insertBefore(sec, placeholder.nextSibling);
  }
};
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' && overlay && overlay.style.display === 'block') closeDashModal();
});

/* Panel ham, menyu ham darhol oynada oçadi */
window.toggleDash = function(){ openDashModal(); };
if(typeof scrollToSec === 'function'){
  var _sts = scrollToSec;
  scrollToSec = function(id){
    if(id === 'dashboard-sec'){ openDashModal(); return; }
    return _sts.apply(this, arguments);
  };
}
})();

(function(){
'use strict';
var D=document,H=D.documentElement;
function $(s,r){return (r||D).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s));}
function lang(){return window.CUR_LANG==='ru'?'ru':'uz';}
function go(id){
  if(id==='top'){window.scrollTo({top:0,behavior:'smooth'});return;}
  if(typeof window.scrollToSec==='function')window.scrollToSec(id);
  else{var e=D.getElementById(id);if(e)e.scrollIntoView({behavior:'smooth',block:'start'});}
}
function openAI(){
  if(typeof window.switchChecker==='function'){try{window.switchChecker('ai');}catch(e){}}
  go('checker-sec');
  var i=$('#ai-drug-input');if(i)try{i.focus({preventScroll:true});}catch(e){}
}

/* AI orb — animatsiyalangan ikonka */
function orb(sz,cls){
  return '<span class="nx-orb'+(cls?' '+cls:'')+'" style="--s:'+sz+'px" aria-hidden="true"><i class="rg"></i><i class="rg r2"></i><i class="od"></i><i class="od o2"></i>'+
  '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 6.3 6.3 2.2-6.3 2.2L12 19l-2.2-6.3L3.5 10.5l6.3-2.2z"/><path d="M19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z" opacity=".85"/></svg></span>';
}

var T={
  cta1:{uz:'🚀 Darsni hoziroq boşlaş',ru:'🚀 Начать урок сейчас'},
  cta2:{uz:'🔍 Dorini tekşiriş',ru:'🔍 Проверить препарат'},
  c1:{uz:'📚 64 mavzu',ru:'📚 64 тем'},c2:{uz:'📝 80 test savol',ru:'📝 80 тестов'},
  c3:{uz:'🏅 Özlaştirildi (75%+)',ru:'🏅 Освоено (75%+)'},c4:{uz:'🌐 UZ · RU',ru:'🌐 UZ · RU'},
  fab:{uz:'Dorini tekşiriş',ru:'Проверить препарат'},
  dwHead:{uz:'📊 Mening progressim',ru:'📊 Мой прогресс'},dwMod:{uz:'Modullar',ru:'Модули'},dwCert:{uz:'Özlaştirildi',ru:'Освоено'},
  dwHint:{uz:'Hali test topşirilmagan. Birinçi darsni boşlang va natijangizni bu yerda kuzating!',ru:'Тестов пока нет. Начните первый урок и следите за результатом здесь!'},
  dwBtn:{uz:'Darsni boşlaş →',ru:'Начать урок →'},dwFull:{uz:'Töliq dashboard →',ru:'Полный дашборд →'},
};
function t(k){return T[k][lang()];}
function tx(k){return 'data-t="'+k+'"';}

function build(){
  const cta=document.getElementById('nx-cta2');
  if(cta) cta.addEventListener('click',e=>{e.preventDefault();openAI();});

  /* 2. AI bölimi: qidiruv maydoni içidagi kiçik orb */
  var inp=$('#ai-drug-input');
  if(inp&&!$('.nx-ai-field')){
    var f=D.createElement('div');f.className='nx-ai-field';
    inp.parentNode.insertBefore(f,inp);f.appendChild(inp);
    f.insertAdjacentHTML('afterbegin',orb(34,'sm'));
  }

  /* 4. AI suzuvçi tugma */
  if(!$('.nx-fab')){
    var fab=D.createElement('button');fab.type='button';fab.className='nx-fab nx-ui';fab.setAttribute('aria-label',t('fab'));
    fab.innerHTML=orb(58)+'<span class="nx-tip" '+tx('fab')+'></span>';
    fab.onclick=openAI;D.body.appendChild(fab);
  }

  /* 5. Öng çet: glass mini-dashboard */
  if(!$('#nx-dashw')){
    var w=D.createElement('aside');w.className='nx-dashw nx-ui';w.id='nx-dashw';
    w.innerHTML='<button type="button" class="nx-dw-tab" aria-label="Dashboard">📊</button>'+
     '<div class="nx-dw-body"><button type="button" class="nx-dw-x" aria-label="Yopiş">✕</button><div class="nx-dw-head" '+tx('dwHead')+'></div>'+
     '<div class="nx-dw-ring" id="nx-dw-ring"><span id="nx-dw-pct">0%</span></div>'+
     '<div class="nx-dw-row"><span '+tx('dwMod')+'></span><b id="nx-dw-m">0/4</b></div>'+
     '<div class="nx-dw-row"><span '+tx('dwCert')+'></span><b id="nx-dw-c">0</b></div>'+
     '<div class="nx-dw-hint" id="nx-dw-hint" '+tx('dwHint')+'></div>'+
     '<button type="button" class="nx-btn nx-btn-sm" id="nx-dw-btn"></button></div>';
    D.body.appendChild(w);
    var tab=$('.nx-dw-tab',w);
    function setOpen(v){w.classList.toggle('open',v);tab.setAttribute('aria-expanded',v?'true':'false');}
    tab.setAttribute('aria-expanded','false');
    tab.onclick=function(e){e.stopPropagation();setOpen(!w.classList.contains('open'));};
    $('.nx-dw-x',w).onclick=function(e){e.stopPropagation();setOpen(false);};
    D.addEventListener('click',function(e){if(w.classList.contains('open')&&!w.contains(e.target))setOpen(false);});
    D.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
    $('#nx-dw-btn').onclick=function(){
      setOpen(false);
      var s=stats2();
      if(s.done===0)go('roles');
      else if(typeof window.openDashModal==='function')window.openDashModal();
      else go('dashboard-sec');
    };
  }

}

/* Navdagi AI havolasini orb bilan bezaş */
function decorateNav(){
  var a=$('header nav a[data-arg0="checker-sec"]');
  if(!a)return;
  if(!$('.nx-orb',a)){
    a.innerHTML='<span class="nx-emo">🔍 </span>'+orb(20,'sm')+'<span class="nx-nav-lbl" data-uz="Dorilar" data-ru="Лекарства">Dorilar</span>';
  }
  var lbl=$('.nx-nav-lbl',a);
  if(lbl)lbl.textContent=lbl.getAttribute('data-'+lang());
}

/* Til böyiça matnlar */
function applyLang(){
  $$('[data-t]').forEach(function(e){
    var k=e.getAttribute('data-t');
    if(T[k])e.textContent=t(k);
  });
  $$('[data-uz]').forEach(function(e){e.textContent=e.getAttribute('data-'+lang());});
  $('.nx-fab')?.setAttribute('aria-label',t('fab'));
  decorateNav();
  updateDash();
}

/* Mini-dashboard ma'lumotlari (asl localStorage: quiz_<rol>) */
function stats2(){
  var roles=['rahbar','murabbiy','metodist','sportchi'],done=0,sum=0,cert=0;
  const progress=readProgress();
  roles.forEach(function(r){
    try{var s=progress[r];
      if(s&&typeof s.pct==='number'){done++;sum+=s.pct;if(s.pct>=75)cert++;}}catch(e){}
  });
  return {done:done,avg:done?Math.round(sum/done):0,cert:cert};
}
function updateDash(){
  var w=$('#nx-dashw');if(!w)return;
  var s=stats2();
  $('#nx-dw-ring').style.setProperty('--p',s.avg);
  $('#nx-dw-pct').textContent=s.avg+'%';
  $('#nx-dw-m').textContent=s.done+'/4';
  $('#nx-dw-c').textContent=s.cert;
  var hint=$('#nx-dw-hint');hint.style.display=s.done===0?'block':'none';
  $('#nx-dw-btn').textContent=s.done===0?t('dwBtn'):t('dwFull');
}

/* Hero raqamlari: sanaş animatsiyasi */
function countUp(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  $$('.hero-stats .num').forEach(function(el){
    var m=/^(\d+)(.*)$/.exec(el.textContent.trim());if(!m||el.__nx)return;el.__nx=1;
    var end=+m[1],suf=m[2],t0=null;
    function step(ts){
      if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1100),e=1-Math.pow(1-p,3);
      el.textContent=Math.round(end*e)+suf;
      if(p<1)requestAnimationFrame(step);
    }
    el.textContent='0'+suf;requestAnimationFrame(step);
  });
}

/* Kartalar sekin paydo bölişi */
function reveal(){
  if(!('IntersectionObserver' in window))return;
  H.classList.add('nx-js');
  var els=$$('.ec-film,.ec-case,.ec-gloss,.stat-item,.deco-card,.link-card,.toza-card,.toza-stat,.faq-item');
  els.forEach(function(e){e.classList.add('nx-rv');});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting){
        var e=en.target;e.classList.add('nx-in');io.unobserve(e);
        setTimeout(function(){e.classList.remove('nx-rv','nx-in');e.style.transitionDelay='';},1100);
      }
    });
  },{threshold:.08,rootMargin:'0px 0px -4% 0px'});
  els.forEach(function(e,i){e.style.transitionDelay=(i%4)*70+'ms';io.observe(e);});
  setTimeout(function(){els.forEach(function(e){e.classList.add('nx-in');});},4000);
}

/* Klaviatura va ekran öquvçi: onclick bor, lekin tugma bölmagan elementlarni (kartalar, mavzular, test variantlari) fokuslanadigan qiliş */
function a11y(){
  var sel='.acc-head,.q-opt,.faq-q,[data-action=toggleFaqSection]';
  function mark(e){if(e.getAttribute('tabindex')===null){e.setAttribute('tabindex','0');e.setAttribute('role','button');}}
  function prep(root){$$(sel,root).forEach(mark);}
  prep(D);
  if(window.MutationObserver){
    var mo=new MutationObserver(function(ms){ms.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){
      if(n.nodeType===1){if(n.matches&&n.matches(sel))mark(n);prep(n);}});});});
    $$('[id$="-q"]').forEach(function(c){mo.observe(c,{childList:true,subtree:true});});
  }
  D.addEventListener('keydown',function(e){
    if(e.defaultPrevented)return;
    var t=e.target;
    if((e.key==='Enter'||e.key===' ')&&t&&t.matches&&t.matches(sel)){e.preventDefault();t.click();}
  });
  var ta=window.toggleAcc;
  if(typeof ta==='function'&&!ta.__nx){
    window.toggleAcc=function(h){var r=ta.apply(this,arguments);
      try{var it=h&&h.closest?h.closest('.acc-item'):null;if(it)h.setAttribute('aria-expanded',it.classList.contains('open')?'true':'false');}catch(e){}return r;};
    window.toggleAcc.__nx=1;
  }
  $$('.acc-head').forEach(function(h){h.setAttribute('aria-expanded','false');});
}

function hookLang(){
  if(typeof window.setLang==='function'&&!window.setLang.__nx){
    var o=window.setLang;
    window.setLang=function(){var r=o.apply(this,arguments);try{applyLang();}catch(e){}return r;};
    window.setLang.__nx=1;
  }
}

function init(){
  try{
    build();hookLang();applyLang();countUp();reveal();a11y();
    window.addEventListener('storage',updateDash);
    window.addEventListener('focus',updateDash);
    window.addEventListener('quiz-progress',updateDash);
  }catch(e){if(window.console)console.warn('[neon]',e);}
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();



/* ── ANTIDOPING AUDIO PLAYER (13 MP3 LESSONS, LAZY LOAD) ── */
(function(){
  'use strict';
  const lessons = [
    {"id":1,"file":"antidoping_audio_01.mp3","duration":178.207347,"title_uz":"Antidoping tizimi va biotexnologiya xavflari","title_ru":"Антидопинговая система и биотехнологические риски","sub_uz":"Doping nazorati va biologik pasport tizimi","sub_ru":"Допинг-контроль и система биологического паспорта"},
    {"id":2,"file":"antidoping_audio_02.mp3","duration":209.998367,"title_uz":"Toza sport madaniyati va sanksiyalar tizimi","title_ru":"Культура чистого спорта и система санкций","sub_uz":"Antidoping nazorati sportçilarning soğliğini himoya qiladi","sub_ru":"Антидопинговый контроль защищает здоровье спортсменов"},
    {"id":3,"file":"antidoping_audio_03.mp3","duration":191.947755,"title_uz":"WADA tizimi, test nazorati va Biologik pasport","title_ru":"Система WADA, тестирование и Биологический паспорт","sub_uz":"Musobaqadan taşqari testlar va WADA platformasi","sub_ru":"Внесоревновательное тестирование и платформа WADA"},
    {"id":4,"file":"antidoping_audio_04.mp3","duration":184.555102,"title_uz":"Terapevtik istisnolar (TUE) va sportçi salomatligi","title_ru":"Терапевтические исключения (ТИ) и здоровье спортсмена","sub_uz":"Terapevtik istisnolar sportda halollikni va soğliqni ta’minlaydi","sub_ru":"Терапевтические исключения обеспечивают честность и здоровье"},
    {"id":5,"file":"antidoping_audio_05.mp3","duration":154.618776,"title_uz":"Biologik faol qöşimçalar (BAD) va kontaminatsiya","title_ru":"Биологически активные добавки и контаминация","sub_uz":"Sanoat kontaminatsiyasi va soxta yorliqlar xavfi","sub_ru":"Риск промышленной контаминации и скрытых ингредиентов"},
    {"id":6,"file":"antidoping_audio_06.mp3","duration":142.28898,"title_uz":"Psixologik bosim, xato qaror va diskvalifikatsiya","title_ru":"Психологическое давление, ошибки и дисквалификация","sub_uz":"Professional sportda psixologik bosim va antidoping qoidalari","sub_ru":"Психологическое давление в спорте и антидопинговые правила"},
    {"id":7,"file":"antidoping_audio_07.mp3","duration":166.426122,"title_uz":"Yakka kuraşlarda vazn taşlaş va diuretiklar","title_ru":"Сгонка веса в единоборствах и риск диуретиков","sub_uz":"Vazn ölçaş, suvsizlantiriş va diuretiklar xavfi","sub_ru":"Взвешивание, обезвоживание и опасность диуретиков"},
    {"id":8,"file":"antidoping_audio_08.mp3","duration":222.61551,"title_uz":"Şamollaş dorilari: psevdoefedrin va stimulyatorlar","title_ru":"Препараты от простуды: псевдоэфедрин и стимуляторы","sub_uz":"Psevdoefedrin sportçining doping xavfini oşiradi","sub_ru":"Псевдоэфедрин повышает риск допингового нарушения"},
    {"id":9,"file":"antidoping_audio_09.mp3","duration":168.907755,"title_uz":"Taqiqlangan hamkorlik (Kodeks 2.10) va jamoa mas’uliyati","title_ru":"Запрещённое сотрудничество (Кодекс 2.10) и роль окружения","sub_uz":"Antidoping kodeksi sportçilarning hamkorligini qat’iy nazorat qiladi","sub_ru":"Кодекс строго контролирует сотрудничество в команде"},
    {"id":10,"file":"antidoping_audio_10.mp3","duration":129.227755,"title_uz":"Niqoblovçi vositalar: WADA S5 diuretiklar sinfi","title_ru":"Маскирующие агенты: класс диуретиков WADA S5","sub_uz":"Diuretik preparatlarning mexanizmi va S5 taqiqlari","sub_ru":"Механизм действия диуретиков и запреты класса S5"},
    {"id":11,"file":"antidoping_audio_11.mp3","duration":163.395918,"title_uz":"Qasdli dopingning yuridik tabiati va javobgarlik","title_ru":"Умышленный допинг и неотвратимость ответственности","sub_uz":"Qasdli doping holatlari va sanksiyalarni tahlil qiliş","sub_ru":"Юридическая природа умышленного допинга и санкции"},
    {"id":12,"file":"antidoping_audio_12.mp3","duration":181.890612,"title_uz":"Gripp kukunlari va farmakologik savodxonlik","title_ru":"Порошки от гриппа и фармакологическая грамотность","sub_uz":"Psevdoefedrin va efedrin sportçilarga qanday xavf tuğdiradi","sub_ru":"Какую угрозу несут псевдоэфедрин и эфедрин спортсмену"},
    {"id":13,"file":"antidoping_audio_13.mp3","duration":224.626939,"title_uz":"Sport ozuqalari, BADlar va yaşirin moddalar","title_ru":"Спортивное питание, БАДы и скрытые субстанции","sub_uz":"Biologik faol moddalar va sport ozuqalari nazorati","sub_ru":"Контроль спортивного питания и скрытых добавок"}
  ];
  const audio = document.getElementById('antidopingAudio');
  const list  = document.getElementById('audioLessonList');
  if (!audio || !list) return;
  const $ = id => document.getElementById(id);
  let current = 0, loadedSrc = '', scriptFont = 14.5, transcriptsLoaded = false, transcriptsPromise = null;
  try {
    const savedRate = parseFloat(localStorage.getItem('audio_rate') || '1');
    if (savedRate >= 0.75 && savedRate <= 2 && $('audioRate')) {
      $('audioRate').value = String(savedRate);
      audio.playbackRate = savedRate;
    }
  } catch(e){}

  const fmt = s => {
    if (typeof s === 'string' && /^\d+:\d+$/.test(s)) return s;
    if (!Number.isFinite(s)) return '00:00';
    s = Math.max(0, Math.floor(s));
    return String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  };
  const isRu = () => window.CUR_LANG === 'ru';
  const trackTitle = x => isRu() ? x.title_ru : x.title_uz;
  const trackSub = x => isRu() ? x.sub_ru : x.sub_uz;

  function ensureTranscripts() {
    if (transcriptsLoaded) return Promise.resolve();
    if (transcriptsPromise) return transcriptsPromise;
    const transcriptIntegrity='sha384-CbMy10dgqkbXauZMJGoZosAD2If9DdkBJ1nAmw/r5pDpNe3WDEpMTTnCDZK3qXos';
    transcriptsPromise = fetch('audio/transcripts.json?v=audit1',{
      integrity:transcriptIntegrity, mode:'same-origin', redirect:'error', credentials:'omit'
    })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data && Array.isArray(data.lessons)) {
          data.lessons.forEach(item => {
            const idx = lessons.findIndex(x => x.id === Number(item.id));
            if (idx >= 0) {
              lessons[idx].title_uz = item.title_uz || lessons[idx].title_uz;
              lessons[idx].title_ru = item.title_ru || lessons[idx].title_ru;
              lessons[idx].sub_uz = item.sub_uz || lessons[idx].sub_uz;
              lessons[idx].sub_ru = item.sub_ru || lessons[idx].sub_ru;
              lessons[idx].text_uz = item.text_uz || '';
              lessons[idx].text_ru = item.text_ru || '';
            }
          });
          transcriptsLoaded = true;
          renderList();
          updateLabels();
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!transcriptsLoaded) {
          transcriptsPromise=null;
          $('audioScriptText').textContent=isRu()?'Не удалось загрузить текст. Откройте урок снова.':'Matn yuklanmadi. Darsni qayta oçing.';
        }
      });
    return transcriptsPromise;
  }

  function showErr(msg){
    const err = $('audioError');
    if (!err) return;
    err.textContent = msg || '';
    err.style.display = msg ? 'block' : 'none';
  }
  function renderScript() {
    const box = $('audioScriptText');
    if (!box) return;
    const x = lessons[current];
    const ru = isRu();
    const rawText = ru ? (x.text_ru || '') : (x.text_uz || '');
    box.innerHTML = '';
    if (!rawText) {
      const p = document.createElement('p');
      p.textContent = ru ? 'Загрузка полного текста аудиоурока...' : 'Audio darsning töliq matni yuklanmoqda...';
      box.appendChild(p);
      ensureTranscripts();
      return;
    }
    rawText.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).forEach(par => {
      const p = document.createElement('p');
      p.textContent = par;
      box.appendChild(p);
    });
    box.scrollTop = 0;
  }
  function renderList() {
    list.innerHTML = '';
    lessons.forEach((x, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'audio-item' + (i === current ? ' active' : '');
      b.setAttribute('aria-current', i === current ? 'true' : 'false');
      b.innerHTML = '<span class="num">' + String(i+1).padStart(2,'0') + '</span><span class="info"><strong>' +
        escapeHTML(trackTitle(x)) + '</strong><small>' + fmt(x.duration) + ' · ' + (isRu() ? 'Аудиоурок' : 'Audio dars') +
        '</small></span><span aria-hidden="true">▶</span>';
      b.addEventListener('click', () => load(i, true));
      list.appendChild(b);
    });
  }
  function updateList() {
    Array.prototype.forEach.call(list.children, (b, i) => {
      b.classList.toggle('active', i === current);
      b.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
  }
  function updateLabels() {
    const ru = isRu(), x = lessons[current];
    $('audioNowTitle').textContent = String(x.id).padStart(2,'0') + '. ' + trackTitle(x);
    $('audioNowSub').textContent = trackSub(x);
    if (audio.paused) $('audioPlay').textContent = ru ? '▶ Слушать' : '▶ Tinglaş';
    else $('audioPlay').textContent = ru ? 'Ⅱ Пауза' : 'Ⅱ Pauza';
    $('audioStop').textContent = ru ? '■ Стоп' : '■ Stop';
    if ($('audioScriptTitle')) $('audioScriptTitle').textContent = ru ? 'Полный текст урока (для чтения)' : 'Darsning töliq matni (öqiş uçun)';
    const dlOne = $('audioDlOne');
    if (dlOne) {
      const fileNum = String(x.id).padStart(2, '0');
      dlOne.href = 'audio/words/audio_dars_' + fileNum + '.docx';
      dlOne.textContent = ru ? ('📄 Скачать урок ' + fileNum + ' (Word)') : ('📄 ' + fileNum + '-darsni yuklaş (Word)');
    }
    const dlAll = $('audioDlAll');
    if (dlAll) {
      dlAll.textContent = ru ? '📚 Все 13 уроков (Word)' : '📚 Barça 13 dars (Word)';
    }
    const sel = $('audioRate');
    if (sel && sel.options[1]) sel.options[1].textContent = ru ? '1x — обычный' : '1x — odatiy';
    if ($('modal-audio')?.classList.contains('open')) renderScript();
  }
  function applyScriptFont(sz) {
    scriptFont = Math.max(12, Math.min(22, sz));
    const box = $('audioScriptText');
    if (box) box.style.fontSize = scriptFont + 'px';
  }
  function load(i, autoplay) {
    current = (i + lessons.length) % lessons.length;
    const targetSrc = 'audio/' + lessons[current].file;
    showErr('');
    audio.pause();
    if (loadedSrc !== targetSrc) {
      audio.src = targetSrc;
      loadedSrc = targetSrc;
      if (autoplay) audio.load();
    }
    audio.playbackRate = Number($('audioRate') ? $('audioRate').value : 1) || 1;
    $('audioSeek').value = 0;
    $('audioCurrent').textContent = '00:00';
    $('audioDuration').textContent = fmt(lessons[current].duration);
    updateList();
    updateLabels();
    if (autoplay) audio.play().catch(() => {});
  }

  $('audioPlay').addEventListener('click', () => {
    showErr('');
    ensureTranscripts();
    if (audio.paused) {
      const targetSrc = 'audio/' + lessons[current].file;
      if (loadedSrc !== targetSrc) { audio.src = targetSrc; loadedSrc = targetSrc; }
      audio.playbackRate = Number($('audioRate') ? $('audioRate').value : 1) || 1;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });
  $('audioStop').addEventListener('click', () => { audio.pause(); audio.currentTime = 0; $('audioSeek').value = 0; $('audioCurrent').textContent = '00:00'; updateLabels(); });
  $('audioBack').addEventListener('click', () => load(current - 1, true));
  $('audioNext').addEventListener('click', () => load(current + 1, true));
  $('audioRate').addEventListener('change', e => {
    const rate = Number(e.target.value) || 1;
    audio.playbackRate = rate;
    try { localStorage.setItem('audio_rate', String(rate)); } catch(err){}
  });
  audio.addEventListener('play', updateLabels);
  audio.addEventListener('pause', updateLabels);
  audio.addEventListener('error', () => {
    showErr(isRu() ? '⚠️ Не удалось загрузить аудиофайл. Проверьте подключение и попробуйте снова.' : '⚠️ Audio faylni yuklaşda xatolik. Internetni tekşirib qayta urinib köring.');
    updateLabels();
  });
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      $('audioSeek').value = Math.round(audio.currentTime / audio.duration * 1000);
      $('audioCurrent').textContent = fmt(audio.currentTime);
    }
  });
  audio.addEventListener('loadedmetadata', () => { if (audio.duration) $('audioDuration').textContent = fmt(audio.duration); });
  audio.addEventListener('ended', () => {
    if (current < lessons.length - 1) load(current + 1, true);
    else $('audioPlay').textContent = isRu() ? '▶ Слушать снова' : '▶ Qayta tinglaş';
  });
  $('audioSeek').addEventListener('input', e => { if (audio.duration) audio.currentTime = Number(e.target.value) / 1000 * audio.duration; });
  if ($('audioScriptDown')) $('audioScriptDown').addEventListener('click', () => applyScriptFont(scriptFont - 1));
  if ($('audioScriptUp')) $('audioScriptUp').addEventListener('click', () => applyScriptFont(scriptFont + 1));

  window.refreshAudioLang = function(){ renderList(); updateLabels(); applyScriptFont(scriptFont); };
  window.loadAudioTranscripts = ensureTranscripts;
  renderList();
  $('audioDuration').textContent = fmt(lessons[0].duration);
  updateLabels();
  applyScriptFont(scriptFont);
  // Transcripts load on demand when user opens audio modal (saves ~106KB initial payload)
})();

// Keep markup declarative. Only the listed operations can be dispatched.
(function () {
  const actions = {
    scrollToSec: id => scrollToSec(id), openModal: id => openModal(id),
    closeModal: id => closeModal(id), setLang: lang => setLang(lang),
    switchTab: (role, tab) => switchTab(role, tab),
    setWadaChip: (cat, _, el) => setWadaChip(cat, el),
    startQuiz: role => startQuiz(role), checkQuiz: role => checkQuiz(role),
    resetQuiz: role => resetQuiz(role), downloadCert: role => downloadCert(role),
    sendCertToChannel: role => sendCertToChannel(role),
    selectOpt: (role, index, el) => selectOpt(role, Number(index), Number(el.dataset.option)),
    pickScenario: (key, index) => pickScenario(key, Number(index)),
    toggleAcc: (_, __, el) => toggleAcc(el), toggleFaq: (_, __, el) => toggleFaq(el),
    toggleFaqSection, toggleMobileNav, toggleScenarios,
    clearMyResults: () => window.clearMyResults(), exportResultsCSV: () => window.exportResultsCSV(),
    toggleSound: () => window.toggleSound(), toggleTheme: () => window.toggleTheme(),
    switchChecker: tab => window.switchChecker(tab), checkDrug: () => window.checkDrug(),
    aiCheckDrug: () => window.aiCheckDrug(), top: () => window.scrollTo({top:0,behavior:'smooth'})
  };
  document.addEventListener('click', event => {
    const el=event.target.closest('[data-action]');
    if (!el || el.disabled || !Object.prototype.hasOwnProperty.call(actions, el.dataset.action)) return;
    if (el.tagName === 'A') event.preventDefault();
    const {action, arg0, arg1}=el.dataset;
    if (el.hasAttribute('data-close-menu')) closeMobileNav();
    actions[action](arg0,arg1,el);
  });
  for (const [id,fn] of [['wada-search',filterWada],['faq-search',filterFaq],['gloss-search',filterGloss]]) {
    document.getElementById(id)?.addEventListener('input',fn);
  }
  // Only a page-view pixel, after opt-in. No tracker script, session replay or link tracking.
  const metrics=document.getElementById('page-metrics');
  function countVisit() {
    if (!metrics.checked || !window.isSecureContext || window.top!==window || location.hostname !== 'doping.uz') return;
    const image=new Image(1,1);
    image.referrerPolicy='no-referrer';
    image.src='https://mc.yandex.ru/watch/114124242';
  }
  try {metrics.checked=localStorage.getItem('site_metrics')==='yes';} catch {metrics.checked=false;}
  metrics.addEventListener('change',()=>{
    try {localStorage.setItem('site_metrics', metrics.checked?'yes':'no');} catch {}
    countVisit();
  });
  countVisit();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js?v=audit1',{updateViaCache:'none'})
      .catch(() => console.warn('Offline cache unavailable.')), {once:true});
  }
})();

// Only these two versioned scripts can be requested. Their digests are built into the page.
const loadFeature = (() => {
  const pending=new Map();
  return function(name) {
    if (pending.has(name)) return pending.get(name);
    const src={quiz:'./js/quiz.js?v=audit1',competition:'./js/competition.js?v=audit1'}[name];
    const integrity=document.querySelector('meta[name="integrity-'+name+'"]')?.content;
    if (!src || !integrity) return Promise.reject(new Error('Missing asset integrity'));
    const ready=new Promise((resolve,reject)=>{
      const tag=document.createElement('script');
      tag.integrity=integrity;
      tag.src=src;
      tag.onload=()=>{
        // First visit via a deep link can precede installation of the offline worker.
        const sw=navigator.serviceWorker;
        if(sw && !sw.controller)sw.ready.then(reg=>reg.active?.postMessage({cacheFeature:name})).catch(()=>{});
        resolve();
      };
      tag.onerror=()=>{
        pending.delete(name);
        tag.remove();
        reject(new Error('Feature unavailable'));
      };
      document.head.append(tag);
    });
    pending.set(name,ready);
    return ready;
  };
})();
function featureUnavailable() {
  alert(window.CUR_LANG==='ru'?'Раздел не загрузился. Проверьте подключение и попробуйте ещё раз.':
    'Bölim yuklanmadi. Internetni tekşirib, qayta urinib köring.');
}

// The saved date badge stays available without loading the planner or quiz bank.
const planCalendar = (() => {
  const key = 'doping.competition.v1';
  const t = (uz, ru) => window.CUR_LANG === 'ru' ? ru : uz;
  const day = 86400000;
  const pad = n => String(n).padStart(2, '0');
  const ymd = date => [date.getFullYear(), pad(date.getMonth()+1), pad(date.getDate())].join('-');
  const stamp = date => Date.parse(date + 'T00:00:00Z');
  function dateState(now, plan) {
    if (!plan.date) return {mode:'empty'};
    // Compare calendar dates independently of DST. Only use elapsed time for a timed start.
    const days=(stamp(plan.date)-stamp(ymd(now)))/day;
    if (!plan.time) return {mode:days>0?'days':days===0?'today':'past',days};
    const start=new Date(plan.date+'T'+plan.time+':00');
    if (ymd(start)!==plan.date || pad(start.getHours())+':'+pad(start.getMinutes())!==plan.time) return {mode:'invalid'};
    const seconds=Math.ceil((start-now)/1000);
    return {mode:seconds>0?'timed':'started',days,seconds};
  }
  function dayLabel(n) {
    const ru=n%10===1 && n%100!==11?'день':n%10>=2 && n%10<=4 && (n%100<12||n%100>14)?'дня':'дней';
    return n+' '+t('kun',ru);
  }
  function heading(state) {
    switch(state.mode){
      case 'empty': return t('Sanani tanlang','Выберите дату');
      case 'past': return t('Sana ötgan','Дата прошла');
      case 'today': return t('Musobaqa bugun','Соревнование сегодня');
      case 'started': return t('Start vaqti ötdi','Время старта прошло');
      case 'invalid': return t('Vaqtni tekşiring','Проверьте время');
      default: return state.days ? dayLabel(state.days) : t('Bugun','Сегодня');
    }
  }
  function badges(plan) {
    if (!plan) {
      try { plan=JSON.parse(localStorage.getItem(key)); } catch {}
    }
    const valid=plan && typeof plan.date==='string' && /^\d{4}-\d\d-\d\d$/.test(plan.date) && Number.isFinite(stamp(plan.date));
    const value=valid ? heading(dateState(new Date(),plan)) : '';
    document.querySelectorAll('.plan-badge').forEach(el=>{
      if(el.textContent!==value)el.textContent=value;
    });
  }
  const refresh=()=>badges();
  window.addEventListener('storage',e=>{if(e.key===key || e.key===null)refresh();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  new MutationObserver(refresh).observe(document.getElementById('modal-sportchi'),{attributes:true,attributeFilter:['class']});
  refresh();
  return {key, t, day, pad, ymd, stamp, heading, dateState, badges};
})();

(() => {
  const dialog=document.getElementById('competition-plan');
  let opening=false;
  async function syncLocation() {
    if(location.hash!=='#musobaqa'){
      if(dialog.open)dialog.close();
      return;
    }
    if(opening||dialog.open)return;
    opening=true;
    try {
      await loadFeature('competition');
      if(location.hash==='#musobaqa')window.openCompetitionPlan();
    } catch {
      if(location.hash==='#musobaqa'){
        history.replaceState(history.state,'',location.pathname+location.search);
        featureUnavailable();
      }
    } finally { opening=false; }
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('a.plan-link');
    if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(location.hash!=='#musobaqa')history.pushState(null,'','#musobaqa');
    syncLocation();
  });
  window.addEventListener('hashchange',syncLocation);
  document.addEventListener('DOMContentLoaded',syncLocation);
})();

// Only the photo and caption rotate. Manual navigation keeps the reader in control.
(()=>{
 const gallery=document.querySelector('.champ-gallery');
 if(!gallery)return;
 const photos=[...gallery.querySelectorAll('img')],dots=[...gallery.querySelectorAll('.champ-dot')];
 const prev=gallery.querySelector('#champ-prev'),next=gallery.querySelector('#champ-next'),play=gallery.querySelector('#champ-play');
 const caption=gallery.querySelector('figcaption');
 const layers=photos.map(()=>{const layer=document.createElement("img");layer.alt="";layer.className="atmosphere";gallery.parentNode.prepend(layer);return layer});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const sport=[['Dzyudo','Дзюдо'],['2026-yilgi shaxmat bo‘yicha jahon chempioni','Чемпион мира по шахматам 2026 года'],['Boks','Бокс'],['Boks','Бокс']];
 let position=0,paused=motion.matches,timer,generation=0,visible=true;
 function render(){
  const ru=document.documentElement.lang==='ru';
  const label=(el,uz,rus)=>el.setAttribute('aria-label',ru?rus:uz);
  gallery.setAttribute('aria-roledescription',ru?'Карусель':'Slayder');
  label(gallery,'Sportchilar','Спортсмены');
  label(prev,'Oldingi surat','Предыдущее фото');
  label(next,'Keyingi surat','Следующее фото');
  label(play,paused?'Avtomatik almashishni yoqish':'Pauza',paused?'Включить смену фото':'Пауза');
  play.textContent=paused?'▶':'Ⅱ';
  caption.setAttribute('aria-live',paused?'polite':'off');
  caption.querySelector('strong').textContent=photos[position].alt;
  caption.querySelector('span').textContent=sport[position][Number(ru)];
  photos.forEach((photo,i)=>{
   photo.classList.toggle('shown',position===i);
   if(position===i&&!layers[i].hasAttribute('src'))layers[i].src=photo.src;layers[i].classList.toggle('current',position===i);
   photo.setAttribute('aria-hidden',String(position!==i));
   dots[i].setAttribute('aria-current',String(position===i));
  });
 }
 function schedule(){
  clearTimeout(schedule.warm);
  if(visible&&!paused&&!document.hidden) schedule.warm=setTimeout(async()=>{const current=photos[position],upcoming=photos[(position+1)%photos.length];try{await current.decode()}catch{return}if(!paused&&visible&&!document.hidden&&!upcoming.hasAttribute("src")){upcoming.fetchPriority="low";upcoming.src=upcoming.dataset.src}},1800);
  clearTimeout(timer);
  if(visible&&!paused&&!document.hidden)timer=setTimeout(()=>show(position+1,false),6500);
 }
 function pause(){generation++;paused=true;render();schedule();}
 async function show(index,manual=true){
  if(manual)pause();
  const turn=++generation;
  const target=(index+photos.length)%photos.length;
  const img=photos[target];
  if(!img.hasAttribute('src')||img.complete&&!img.naturalWidth)img.src=img.dataset.src||img.src;
  try{await img.decode();}catch{if(turn===generation)pause();return;}
  if(turn!==generation)return;
  position=target;
  render();schedule();
 }
 prev.onclick=()=>show(position-1);
 next.onclick=()=>show(position+1);
 dots.forEach((dot,i)=>dot.onclick=()=>show(i));
 play.onclick=()=>{if(!paused)return pause();paused=false;render();schedule();};
 gallery.addEventListener('focusin',event=>{
  if(event.target.matches(':focus-visible')&&!gallery.contains(event.relatedTarget))pause();
 });
 gallery.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  const target={ArrowLeft:position-1,ArrowRight:position+1,Home:0,End:photos.length-1}[event.key];
  show(target);
 });
 motion.addEventListener('change',()=>{if(motion.matches)pause();});
 document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(!visible)generation++;
  schedule();
 }).observe(gallery);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render();schedule();
})();
