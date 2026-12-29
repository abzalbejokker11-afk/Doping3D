// One local plan. Never put dates, sports, checklist items or medical details in links.
(function () {
  'use strict';
  const dialog = document.getElementById('competition-plan');
  const key = 'doping.competition.v1';
  const byId = id => document.getElementById('plan-' + id);
  const t = (uz, ru) => window.CUR_LANG === 'ru' ? ru : uz;
  const day = 86400000;
  const pad = n => String(n).padStart(2, '0');
  const ymd = date => [date.getFullYear(), pad(date.getMonth()+1), pad(date.getDate())].join('-');
  const stamp = date => Date.parse(date + 'T00:00:00Z');
  function labelDate(ms) {
    const date=new Date(ms);
    const month=t('yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr',
      'января февраля марта апреля мая июня июля августа сентября октября ноября декабря');
    return date.getUTCDate()+' '+month.split(' ')[date.getUTCMonth()]+' '+date.getUTCFullYear();
  }
  // P1, page 20, verified separately for the 2026 and 2027 Lists.
  const sports = [
    ['football','Futbol','Футбол'],['athletics','Yengil atletika','Лёгкая атлетика'],
    ['swimming','Suzish','Плавание'],['wrestling','Kurash','Борьба'],['boxing','Boks','Бокс'],
    ['judo','Dzyudo','Дзюдо'],['weightlifting','Og‘ir atletika','Тяжёлая атлетика'],
    ['cycling','Velosport','Велоспорт'],['gymnastics','Gimnastika','Гимнастика'],
    ['basketball','Basketbol','Баскетбол'],['volleyball','Voleybol','Волейбол'],
    ['taekwondo','Taekvondo','Тхэквондо'],['tennis','Tennis','Теннис'],
    ['archery','Kamondan otish','Стрельба из лука','WA','always'],
    ['shooting','O‘q otish','Стрелковый спорт','ISSF, IPC','always'],
    ['freediving','Fridiving','Фридайвинг','CMAS','always'],
    ['spearfishing','Suv ostida ov','Подводная охота','CMAS','always'],
    ['target','Suv ostida nishonga otish','Подводная стрельба по мишеням','CMAS','always'],
    ['auto','Avtosport','Автоспорт','FIA','competition'],
    ['billiards','Bilyard','Бильярд','WCBS','competition'],
    ['darts','Darts','Дартс','WDF','competition'],
    ['golf','Golf','Гольф','IGF','competition'],
    ['minigolf','Mini-golf','Мини-гольф','WMF','competition'],
    ['other','Boshqa sport turi','Другой вид спорта']
  ];
  const tasks = [
    ['list','Sport turim va musobaqa yiliga tegishli qoidalarni tekshirdim.','Проверены правила для моего вида спорта и года соревнования.'],
    ['meds','Dorilarimning faol moddalari, dozasi va qo‘llash yo‘lini tekshirdim.','Проверены действующие вещества, дозы и способы применения лекарств.'],
    ['tue','TUE kerakligini aniqladim. Zarur bo‘lsa, ruxsat muddati va tan olinishini tekshirdim.','Необходимость ТИ уточнена. Если ТИ нужно, проверены его срок и признание.'],
    ['supplements','Qo‘shimchalar tarkibi va ifloslanish xavfini mutaxassis bilan baholadim.','Риск загрязнения и состав добавок обсуждены со специалистом.'],
    ['travel','Safar rejasini tekshirdim. Talab etilsa, ADAMS ma’lumotlarini yangiladim.','Проверен план поездки. При необходимости сведения в ADAMS обновлены.'],
    ['documents','Shaxsni tasdiqlovchi hujjat va zarur tibbiy hujjatlarni tayyorladim.','Документ, удостоверяющий личность, и нужные медицинские документы подготовлены.']
  ];
  const empty = () => ({date:'',time:'',sport:'',done:[]});
  let persistent = true;
  function read() {
    const p = empty();
    let saved;
    try { saved=JSON.parse(localStorage.getItem(key)); }
    catch { persistent=false; return p; }
    if (!saved || typeof saved !== 'object') return p;
    if (typeof saved.date==='string' && /^\d{4}-\d\d-\d\d$/.test(saved.date) &&
        Number.isFinite(stamp(saved.date)) && new Date(stamp(saved.date)).toISOString().startsWith(saved.date+'T')) {
      p.date=saved.date;
      if (typeof saved.time==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(saved.time)) p.time=saved.time;
    }
    if (sports.some(row=>row[0]===saved.sport)) p.sport=saved.sport;
    if (Array.isArray(saved.done)) p.done=tasks.map(row=>row[0]).filter(id=>saved.done.includes(id));
    return p;
  }
  let plan=read(), timer;
  function save(remove=false) {
    try {
      if (remove) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(plan));
      persistent=true;
    } catch { persistent=false; }
    storageNotice();
  }
  function storageNotice() {
    byId('storage').textContent=persistent
      ? t('Reja faqat shu brauzerda saqlanadi.','План сохраняется только в этом браузере.')
      : t('Saqlash imkonsiz. Reja sahifa yopilguncha ishlaydi.','Сохранение недоступно. План действует до закрытия страницы.');
  }
  function dateState(now) {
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
      case 'past': return t('Sana o‘tgan','Дата прошла');
      case 'today': return t('Musobaqa bugun','Соревнование сегодня');
      case 'started': return t('Start vaqti o‘tdi','Время старта прошло');
      case 'invalid': return t('Vaqtni tekshiring','Проверьте время');
      default: return state.days ? dayLabel(state.days) : t('Bugun','Сегодня');
    }
  }
  function badges() {
    const s=dateState(new Date());
    document.querySelectorAll('.plan-badge').forEach(el=>{
      el.textContent=plan.date ? heading(s) : '';
    });
  }
  function tick() {
    const now=new Date(), s=dateState(now);
    const clock=byId('clock'), value=byId('value');
    const timed=s.mode==='timed';
    const remaining=timed || s.mode==='days';
    const caption=remaining?t('Musobaqagacha','До соревнования'):t('Musobaqa sanasi','Дата соревнования');
    if(byId('caption').textContent!==caption)byId('caption').textContent=caption;
    clock.hidden=!timed;
    value.hidden=timed;
    if(timed){
      const seconds=s.seconds;
      const fields=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
      fields.forEach((n,i)=>{
        const cell=clock.children[i].firstElementChild;
        if(cell.textContent!==pad(n))cell.textContent=pad(n);
      });
    } else if(value.textContent!==heading(s))value.textContent=heading(s);
    const today=ymd(now);
    if (dialog.dataset.day!==today) {
      dialog.dataset.day=today;
      renderGuidance();
      badges();
    }
  }
  function startClock() {
    clearInterval(timer);
    if(!dialog.open || document.hidden)return;
    tick();
    timer=setInterval(tick,plan.time?1000:15000);
  }
  function renderGuidance() {
    const sport=sports.find(row=>row[0]===plan.sport);
    const year=plan.date?Number(plan.date.slice(0,4)):new Date().getFullYear();
    const url=[2026,2027].includes(year) && window.DrugLookup?.sources[year];
    const rule=byId('restriction');
    rule.dataset.type='';
    byId('common').hidden=!url;
    byId('cross-year').hidden=year===new Date().getFullYear();
    byId('wada').href=url?url+'#page=20':'https://www.wada-ama.org/en/prohibited-list';
    byId('wada').textContent=url?'WADA '+year+' · P1 ↗':t('WADA ro‘yxati ↗','Список WADA ↗');
    if(!url){
      rule.dataset.type='alert';
      rule.textContent=t(year+'-yil qoidalari bu rejada yo‘q. O‘sha yil uchun rasmiy ro‘yxatni va federatsiya talablarini tekshiring.',
        'Правила на '+year+' год в план не внесены. Уточните список за нужный год и требования федерации.');
    } else if(!sport || plan.sport==='other'){
      rule.textContent=t('Beta-blokatorlar uchun P1 cheklovi sport va federatsiyaga bog‘liq. Yo‘nalishingiz ro‘yxatda bo‘lmasa, federatsiyangizdan aniqlashtiring.',
        'Ограничения P1 для бета-блокаторов зависят от вида спорта и федерации. Если дисциплины нет, уточните в своей федерации.');
    } else if(sport[4]){
      rule.dataset.type='alert';
      rule.textContent=sport[3]+' · P1. '+(sport[4]==='always'
        ?t('Beta-blokatorlar musobaqa vaqtida ham, undan tashqarida ham taqiqlangan.','Бета-блокаторы запрещены как в соревновательный, так и во внесоревновательный период.')
        :t('Beta-blokatorlar musobaqa davrida taqiqlangan.','Бета-блокаторы запрещены в соревновательный период.'));
    } else {
      rule.textContent=t('Bu sport P1 dagi beta-blokatorlar ro‘yxatida ko‘rsatilmagan. Har bir dorining tarkibi va boshqa cheklovlarni alohida tekshiring.',
        'Этот вид спорта не указан в разделе P1 о бета-блокаторах. Проверьте состав каждого препарата и остальные ограничения.');
    }
    const target=byId('reminder');
    target.hidden=!plan.date||!url||stamp(plan.date)<stamp(ymd(new Date()));
    if(!target.hidden){
      const ref=stamp(plan.date)-30*day;
      const soon=ref<stamp(ymd(new Date()));
      const date=labelDate(ref);
      target.textContent=soon
        ?t('Startga 30 kundan kam qoldi. Agar TUE kerak bo‘lsa, hozir vakolatli tashkilot bilan bog‘laning.',
          'До старта меньше 30 дней. Если нужно ТИ, свяжитесь с компетентной организацией сейчас.')
        :t('Agar modda faqat musobaqada taqiqlangan bo‘lsa, TUE uchun odatda '+date+' gacha murojaat qiling (startdan 30 kun oldin).',
          'Если вещество запрещено только в соревновании, обычно заявление на ТИ подают не позднее '+date+' (за 30 дней до старта).');
    }
  }
  function progress() {
    const count=plan.done.length;
    byId('progress').value=count;
    byId('done').textContent=count+' / '+tasks.length;
    byId('jump').textContent=t('Ro‘yxat','Список')+' · '+count+'/'+tasks.length+' ↓';
    byId('completion').hidden=count!==tasks.length;
  }
  function populate() {
    for(const field of ['date','time','sport'])byId(field).value=plan[field];
    byId('time').disabled=!plan.date;
    byId('selected').textContent=plan.date?labelDate(stamp(plan.date))+(plan.time?' · '+plan.time:''):'';
    const zone=Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    byId('zone').textContent=(plan.time?'':t('Vaqt ixtiyoriy. ','Время необязательно. '))+
      t('Qurilma vaqti','Часовой пояс устройства')+(zone?' · '+zone:'');
    for(const [id] of tasks)byId('task-'+id).checked=plan.done.includes(id);
    storageNotice();
    progress();
    renderGuidance();
    badges();
  }

  function build() {
    // Only predefined bilingual text is rendered as markup. Form and browser values use DOM properties.
    const units=t(['kun','soat','daqiqa','soniya'],['дни','часы','минуты','секунды']);
    const options=sports.map(([id,uz,ru,fed])=>`<option value="${id}">${t(uz,ru)}${fed?' · '+fed:''}</option>`);
    dialog.innerHTML=`
      <div class="cp-head">
        <div><p>${t('Sportchi yordamchisi','Помощник спортсмена')}</p>
          <h2 id="plan-title">${t('Musobaqa rejasi','План соревнования')}</h2></div>
        <button type="button" autofocus id="plan-close" aria-label="${t('Yopish','Закрыть')}">×</button>
      </div>
      <div class="cp-scroll">
        <div class="cp-grid">
          <div class="cp-side">
            <section class="cp-card cp-schedule">
              <div class="cp-hero">
                <div class="cp-row"><div id="plan-caption"></div><button id="plan-jump" type="button" aria-controls="plan-task-title"></button></div>
                <strong id="plan-value"></strong>
                <div id="plan-clock" role="timer" aria-live="off" hidden>
                  ${units.map(label=>`<div><strong>00</strong><span>${label}</span></div>`).join('')}
                </div>
              </div>
              <div class="cp-when">
                <label>${t('Sana','Дата')}<input type="date" id="plan-date" min="2000-01-01" max="9999-12-31" autocomplete="off" aria-describedby="plan-zone"></label>
                <label>${t('Start vaqti','Время старта')}<input type="time" id="plan-time" autocomplete="off" aria-describedby="plan-zone"></label>
              </div>
              <p id="plan-selected"></p><p class="cp-hint" id="plan-zone"></p>
            </section>
            <section class="cp-card">
              <label for="plan-sport" class="cp-heading">${t('Sport turi','Вид спорта')}</label>
              <select id="plan-sport"><option value="">${t('Sport turini tanlang','Выберите вид спорта')}</option>${options.join('')}</select>
              <p id="plan-restriction" aria-live="polite"></p>
              <p class="cp-hint" id="plan-common">${t(
                'Barcha sportlarda S0–S5 va M1–M3 doim, S6–S9 musobaqa davrida amal qiladi. Istisnolarni rasmiy ro‘yxatdan tekshiring. Taymer sportdagi taqiq davrini belgilamaydi.',
                'Для всех видов спорта S0–S5 и M1–M3 действуют постоянно, S6–S9 — в соревновательный период. Сверьте исключения со списком. Таймер не определяет период запрета.')}</p>
              <p id="plan-cross-year" class="cp-hint" hidden>${t(
                'Dori qidiruvi joriy yil qoidalarini ko‘rsatadi. Musobaqa yili uchun alohida ro‘yxatni ham tekshiring.',
                'Поиск препаратов показывает правила текущего года. Сверьтесь также со списком на год соревнования.')}</p>
              <div class="cp-links">
                <button type="button" id="plan-check">${t('Dorini tekshirish','Проверить препарат')} →</button>
                <a id="plan-wada" target="_blank" rel="noopener noreferrer"></a>
              </div>
            </section>
          </div>
          <div class="cp-side">
            <section class="cp-card cp-tasks" aria-labelledby="plan-task-title">
              <div class="cp-row"><h3 id="plan-task-title" tabindex="-1">${t('Start oldidan','Перед стартом')}</h3>
                <strong id="plan-done" aria-live="polite"></strong></div>
              <progress id="plan-progress" max="${tasks.length}" aria-labelledby="plan-task-title" value="0"></progress>
              ${tasks.map(([id,uz,ru])=>`<label class="cp-task"><input type="checkbox" id="plan-task-${id}" value="${id}" autocomplete="off"><span>${t(uz,ru)}</span></label>`).join('')}
              <p id="plan-completion" role="status" hidden>${t('Ro‘yxat to‘ldirildi. Bu tibbiy ruxsat yoki TUE bermaydi.','Все пункты отмечены. Это не медицинский допуск и не разрешение на ТИ.')}</p>
            </section>
            <section class="cp-card cp-tue">
              <details id="plan-guide">
                <summary><span>${t('TUE yo‘riqnomasi','Как получить ТИ (TUE)')}</span></summary>
                <p>${t('Terapevtik istisno (TUE) tibbiy zaruratda taqiqlangan modda yoki usuldan belgilangan shartlarda foydalanishga beriladigan ruxsatdir.',
                  'Разрешение на терапевтическое использование (ТИ) позволяет по медицинским показаниям применять запрещённую субстанцию или метод на определённых условиях.')}</p>
                <ol>
                  <li>${t('Shifokorga sportchi ekaningizni ayting. Davolanishni o‘zingizcha o‘zgartirmang. TUE kerakligini va ruxsat etilgan muqobillarni aniqlashtiring.',
                    'Скажите врачу, что вы спортсмен. Не меняйте лечение самостоятельно. Уточните необходимость ТИ и допустимые альтернативы.')}</li>
                  <li>${t('Davo belgilanishi bilan imkon qadar erta murojaat qiling. Modda faqat musobaqada taqiqlangan bo‘lsa, odatda kamida 30 kun oldin ariza bering.',
                    'Обратитесь сразу после назначения лечения. Если субстанция запрещена только в соревновании, обычно заявление подают минимум за 30 дней до старта.')}</li>
                  <li>${t('Tashxis, tekshiruv natijalari, doza, qo‘llash yo‘li va muddatini shifokor bilan rasmiylashtiring. Arizani bitta vakolatli tashkilotga yuboring.',
                    'С врачом подготовьте диагноз, результаты обследований, дозу, способ и срок применения. Подайте заявку в одну компетентную организацию.')}</li>
                  <li>${t('O‘zbekiston milliy darajasida UzNADAga, xalqaro darajada tegishli xalqaro federatsiyaga murojaat qiling. Darajangizni tashkilot bilan tasdiqlang.',
                    'На национальном уровне в Узбекистане обратитесь в UzNADA, на международном — в свою международную федерацию. Уточните свой уровень у организации.')}</li>
                  <li>${t('Ariza topshirish ruxsat berilganini anglatmaydi. Qaror, amal muddati va shartlarni tekshiring. Xalqaro startda mavjud TUE tan olinishini aniqlashtiring.',
                    'Подача заявки не означает одобрения. Проверьте решение, срок и условия. Перед международным стартом уточните признание действующего ТИ.')}</li>
                </ol>
                <p class="cp-urgent">${t('Shoshilinch yordamni kechiktirmang. Tibbiy hujjatlarni saqlang va imkon qadar tez vakolatli tashkilotga murojaat qiling. Davolanishdan keyin ariza berish faqat ayrim holatlarda mumkin.',
                  'Не откладывайте экстренную помощь. Сохраните документы и как можно скорее свяжитесь с организацией. Подать заявление после лечения можно лишь в определённых случаях.')}</p>
              </details>
              <p id="plan-reminder" hidden></p>
              <div class="cp-links">
                <a href="https://www.wada-ama.org/en/athletes-support-personnel/therapeutic-use-exemptions-tues" target="_blank" rel="noopener noreferrer">WADA · TUE ↗</a>
                <a href="https://gov.uz/${t('oz','ru')}/uznada/contacts" target="_blank" rel="noopener noreferrer">${t('UzNADA bilan aloqa','Контакты UzNADA')} ↗</a>
              </div>
            </section>
          </div>
        </div>
        <div class="cp-foot"><p id="plan-storage" role="status"></p><button type="button" id="plan-clear">${t('Rejani tozalash','Очистить план')}</button></div>
      </div>`;
    byId('jump').onclick=()=>{
      const heading=byId('task-title');
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    };
    byId('close').onclick=()=>dialog.close();
    byId('clear').onclick=()=>{
      if(!confirm(t('Sana, sport turi va barcha belgilar o‘chirilsinmi?','Удалить дату, вид спорта и все отметки?')))return;
      plan=empty();
      save(true);
      populate();
      byId('guide').open=false;
      dialog.querySelector('.cp-scroll').scrollTop=0;
      startClock();
    };
    byId('check').onclick=()=>{
      dialog.close();
      if(document.querySelector('#modal-sportchi.open'))window.closeModal('sportchi');
      const checker=document.getElementById('checker-sec');
      if(!document.querySelector('.plan-return')){
        const link=document.createElement('a');
        link.href='#musobaqa';
        link.className='plan-link plan-return';
        link.setAttribute('aria-haspopup','dialog');
        link.dataset.uz='← Musobaqa rejasiga qaytish';
        link.dataset.ru='← Вернуться к плану';
        link.textContent=t(link.dataset.uz,link.dataset.ru);
        checker.querySelector('#ai-sub').after(link);
      }
      document.getElementById('nx-cta2').click();
    };
    byId('guide').ontoggle=()=>{
      if(byId('guide').open)byId('guide').scrollIntoView({block:'nearest',behavior:'instant'});
    };
  }
  dialog.addEventListener('change',event=>{
    const el=event.target;
    if(el===byId('date')){
      if(!el.validity.valid){el.reportValidity();el.value=plan.date;return;}
      if(plan.date && plan.date!==el.value && plan.done.length){
        if(!confirm(t('Sana o‘zgarsa, yangi musobaqa uchun barcha belgilar tozalanadi. Davom etasizmi?',
          'При смене даты отметки для нового соревнования будут сброшены. Продолжить?'))){
          el.value=plan.date;return;
        }
        plan.done=[];
      }
      plan.date=el.value;
      if(!plan.date)plan.time='';
    }else if(el===byId('time')){
      if(!el.validity.valid){el.reportValidity();el.value=plan.time;return;}
      plan.time=el.value;
    }else if(el===byId('sport')){
      plan.sport=el.value;
      plan.done=plan.done.filter(x=>x!=='list');
    }else if(el.type==='checkbox'){
      plan.done=tasks.filter(([id])=>byId('task-'+id).checked).map(([id])=>id);
      save();progress();return;
    }else return;
    save();populate();startClock();
  });

  function show() {
    if(dialog.open)return;
    build();
    populate();
    dialog.showModal();
    startClock();
  }
  dialog.addEventListener('close',()=>{
    clearInterval(timer);
    badges();
    if(location.hash==='#musobaqa')history.replaceState(history.state,'',location.pathname+location.search);
  });
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  document.addEventListener('click',e=>{
    const link=e.target.closest('a.plan-link');
    if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    if(location.hash!=='#musobaqa')history.pushState(null,'','#musobaqa');
    show();
  });
  function syncLocation(){
    if(location.hash==='#musobaqa')show();
    else if(dialog.open)dialog.close();
  }
  window.addEventListener('hashchange',syncLocation);
  window.addEventListener('storage',event=>{
    if(event.key!==key&&event.key!==null)return;
    plan=read();
    if(dialog.open){populate();startClock();}
    else badges();
  });
  document.addEventListener('visibilitychange',()=>{
    if(dialog.open) startClock();
    else if(!document.hidden)badges();
  });
  document.addEventListener('DOMContentLoaded',()=>{badges();syncLocation();});
  new MutationObserver(badges).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  new MutationObserver(badges).observe(document.getElementById('modal-sportchi'),{attributes:true,attributeFilter:['class']});
})();
