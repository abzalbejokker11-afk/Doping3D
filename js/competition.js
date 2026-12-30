// One local plan. Never put dates, sports, checklist items or medical details in links.
(function () {
  'use strict';
  const dialog = document.getElementById('competition-plan');
  const {key, t, day, pad, ymd, stamp, heading, dateState, badges}=planCalendar;
  const byId = id => document.getElementById('plan-' + id);
  function labelDate(ms) {
    const date=new Date(ms);
    const month=t('yanvar fevral mart aprel may iyun iyul avgust sentabr oktabr noyabr dekabr',
      'января февраля марта апреля мая июня июля августа сентября октября ноября декабря');
    return date.getUTCDate()+' '+month.split(' ')[date.getUTCMonth()]+' '+date.getUTCFullYear();
  }
  // P1, page 20, verified separately for the 2026 and 2027 Lists.
  const sports = [
    ['football','Futbol','Футбол'],['athletics','Yengil atletika','Лёгкая атлетика'],
    ['swimming','Suziş','Плавание'],['wrestling','Kuraş','Борьба'],['boxing','Boks','Бокс'],
    ['judo','Dzyudo','Дзюдо'],['weightlifting','Oğir atletika','Тяжёлая атлетика'],
    ['cycling','Velosport','Велоспорт'],['gymnastics','Gimnastika','Гимнастика'],
    ['basketball','Basketbol','Баскетбол'],['volleyball','Voleybol','Волейбол'],
    ['taekwondo','Taekvondo','Тхэквондо'],['tennis','Tennis','Теннис'],
    ['archery','Kamondan otiş','Стрельба из лука','WA','always'],
    ['shooting','Öq otiş','Стрелковый спорт','ISSF, IPC','always'],
    ['freediving','Fridiving','Фридайвинг','CMAS','always'],
    ['spearfishing','Suv ostida ov','Подводная охота','CMAS','always'],
    ['target','Suv ostida nişonga otiş','Подводная стрельба по мишеням','CMAS','always'],
    ['auto','Avtosport','Автоспорт','FIA','competition'],
    ['billiards','Bilyard','Бильярд','WCBS','competition'],
    ['darts','Darts','Дартс','WDF','competition'],
    ['golf','Golf','Гольф','IGF','competition'],
    ['minigolf','Mini-golf','Мини-гольф','WMF','competition'],
    ['other','Boşqa sport turi','Другой вид спорта']
  ];
  const tasks = [
    ['list','Sport turim va musobaqa yiliga tegişli qoidalarni tekşirdim.','Проверены правила для моего вида спорта и года соревнования.'],
    ['meds','Dorilarimning faol moddalari, dozasi va qöllaş yölini tekşirdim.','Проверены действующие вещества, дозы и способы применения лекарств.'],
    ['tue','TUE kerakligini aniqladim. Zarur bölsa, ruxsat muddati va tan olinişini tekşirdim.','Необходимость ТИ уточнена. Если ТИ нужно, проверены его срок и признание.'],
    ['supplements','Qöşimçalar tarkibi va ifloslaniş xavfini mutaxassis bilan baholadim.','Риск загрязнения и состав добавок обсуждены со специалистом.'],
    ['travel','Safar rejasini tekşirdim. Talab etilsa, ADAMS ma’lumotlarini yangiladim.','Проверен план поездки. При необходимости сведения в ADAMS обновлены.'],
    ['documents','Şaxsni tasdiqlovçi hujjat va zarur tibbiy hujjatlarni tayyorladim.','Документ, удостоверяющий личность, и нужные медицинские документы подготовлены.']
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
      ? t('Reja faqat şu brauzerda saqlanadi.','План сохраняется только в этом браузере.')
      : t('Saqlaş imkonsiz. Reja sahifa yopilgunça işlaydi.','Сохранение недоступно. План действует до закрытия страницы.');
  }
  function tick() {
    const now=new Date(), s=dateState(now,plan);
    const clock=byId('clock'), value=byId('value');
    const timed=s.mode==='timed';
    const remaining=timed || s.mode==='days';
    const caption=remaining?t('Musobaqagaça','До соревнования'):t('Musobaqa sanasi','Дата соревнования');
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
      badges(plan);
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
    byId('wada').textContent=url?'WADA '+year+' · P1 ↗':t('WADA röyxati ↗','Список WADA ↗');
    if(!url){
      rule.dataset.type='alert';
      rule.textContent=t(year+'-yil qoidalari bu rejada yöq. Öşa yil uçun rasmiy röyxatni va federatsiya talablarini tekşiring.',
        'Правила на '+year+' год в план не внесены. Уточните список за нужный год и требования федерации.');
    } else if(!sport || plan.sport==='other'){
      rule.textContent=t('Beta-blokatorlar uçun P1 çeklovi sport va federatsiyaga boğliq. Yönalişingiz röyxatda bölmasa, federatsiyangizdan aniqlaştiring.',
        'Ограничения P1 для бета-блокаторов зависят от вида спорта и федерации. Если дисциплины нет, уточните в своей федерации.');
    } else if(sport[4]){
      rule.dataset.type='alert';
      rule.textContent=sport[3]+' · P1. '+(sport[4]==='always'
        ?t('Beta-blokatorlar musobaqa vaqtida ham, undan taşqarida ham taqiqlangan.','Бета-блокаторы запрещены как в соревновательный, так и во внесоревновательный период.')
        :t('Beta-blokatorlar musobaqa davrida taqiqlangan.','Бета-блокаторы запрещены в соревновательный период.'));
    } else {
      rule.textContent=t('Bu sport P1 dagi beta-blokatorlar röyxatida körsatilmagan. Har bir dorining tarkibi va boşqa çeklovlarni alohida tekşiring.',
        'Этот вид спорта не указан в разделе P1 о бета-блокаторах. Проверьте состав каждого препарата и остальные ограничения.');
    }
    const target=byId('reminder');
    target.hidden=!plan.date||!url||stamp(plan.date)<stamp(ymd(new Date()));
    if(!target.hidden){
      const ref=stamp(plan.date)-30*day;
      const soon=ref<stamp(ymd(new Date()));
      const date=labelDate(ref);
      target.textContent=soon
        ?t('Startga 30 kundan kam qoldi. Agar TUE kerak bölsa, hozir vakolatli taşkilot bilan boğlaning.',
          'До старта меньше 30 дней. Если нужно ТИ, свяжитесь с компетентной организацией сейчас.')
        :t('Agar modda faqat musobaqada taqiqlangan bölsa, TUE uçun odatda '+date+' gaça murojaat qiling (startdan 30 kun oldin).',
          'Если вещество запрещено только в соревновании, обычно заявление на ТИ подают не позднее '+date+' (за 30 дней до старта).');
    }
  }
  function progress() {
    const count=plan.done.length;
    byId('progress').value=count;
    byId('done').textContent=count+' / '+tasks.length;
    byId('jump').textContent=t('Röyxat','Список')+' · '+count+'/'+tasks.length+' ↓';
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
    badges(plan);
  }

  function build() {
    // Only predefined bilingual text is rendered as markup. Form and browser values use DOM properties.
    const units=t(['kun','soat','daqiqa','soniya'],['дни','часы','минуты','секунды']);
    const options=sports.map(([id,uz,ru,fed])=>`<option value="${id}">${t(uz,ru)}${fed?' · '+fed:''}</option>`);
    dialog.innerHTML=`
      <div class="cp-head">
        <div><p>${t('Sportçi yordamçisi','Помощник спортсмена')}</p>
          <h2 id="plan-title">${t('Musobaqa rejasi','План соревнования')}</h2></div>
        <button type="button" autofocus id="plan-close" aria-label="${t('Yopiş','Закрыть')}">×</button>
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
                'Barça sportlarda S0–S5 va M1–M3 doim, S6–S9 musobaqa davrida amal qiladi. Istisnolarni rasmiy röyxatdan tekşiring. Taymer sportdagi taqiq davrini belgilamaydi.',
                'Для всех видов спорта S0–S5 и M1–M3 действуют постоянно, S6–S9 — в соревновательный период. Сверьте исключения со списком. Таймер не определяет период запрета.')}</p>
              <p id="plan-cross-year" class="cp-hint" hidden>${t(
                'Dori qidiruvi joriy yil qoidalarini körsatadi. Musobaqa yili uçun alohida röyxatni ham tekşiring.',
                'Поиск препаратов показывает правила текущего года. Сверьтесь также со списком на год соревнования.')}</p>
              <div class="cp-links">
                <button type="button" id="plan-check">${t('Dorini tekşiriş','Проверить препарат')} →</button>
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
              <p id="plan-completion" role="status" hidden>${t('Röyxat töldirildi. Bu tibbiy ruxsat yoki TUE bermaydi.','Все пункты отмечены. Это не медицинский допуск и не разрешение на ТИ.')}</p>
            </section>
            <section class="cp-card cp-tue">
              <details id="plan-guide">
                <summary><span>${t('TUE yöriqnomasi','Как получить ТИ (TUE)')}</span></summary>
                <p>${t('Terapevtik istisno (TUE) tibbiy zaruratda taqiqlangan modda yoki usuldan belgilangan şartlarda foydalanişga beriladigan ruxsatdir.',
                  'Разрешение на терапевтическое использование (ТИ) позволяет по медицинским показаниям применять запрещённую субстанцию или метод на определённых условиях.')}</p>
                <ol>
                  <li>${t('Şifokorga sportçi ekaningizni ayting. Davolanişni özingizça özgartirmang. TUE kerakligini va ruxsat etilgan muqobillarni aniqlaştiring.',
                    'Скажите врачу, что вы спортсмен. Не меняйте лечение самостоятельно. Уточните необходимость ТИ и допустимые альтернативы.')}</li>
                  <li>${t('Davo belgilanişi bilan imkon qadar erta murojaat qiling. Modda faqat musobaqada taqiqlangan bölsa, odatda kamida 30 kun oldin ariza bering.',
                    'Обратитесь сразу после назначения лечения. Если субстанция запрещена только в соревновании, обычно заявление подают минимум за 30 дней до старта.')}</li>
                  <li>${t('Taşxis, tekşiruv natijalari, doza, qöllaş yöli va muddatini şifokor bilan rasmiylaştiring. Arizani bitta vakolatli taşkilotga yuboring.',
                    'С врачом подготовьте диагноз, результаты обследований, дозу, способ и срок применения. Подайте заявку в одну компетентную организацию.')}</li>
                  <li>${t('Özbekiston milliy darajasida UzNADAga, xalqaro darajada tegişli xalqaro federatsiyaga murojaat qiling. Darajangizni taşkilot bilan tasdiqlang.',
                    'На национальном уровне в Узбекистане обратитесь в UzNADA, на международном — в свою международную федерацию. Уточните свой уровень у организации.')}</li>
                  <li>${t('Ariza topşiriş ruxsat berilganini anglatmaydi. Qaror, amal muddati va şartlarni tekşiring. Xalqaro startda mavjud TUE tan olinişini aniqlaştiring.',
                    'Подача заявки не означает одобрения. Проверьте решение, срок и условия. Перед международным стартом уточните признание действующего ТИ.')}</li>
                </ol>
                <p class="cp-urgent">${t('Şoşilinç yordamni keçiktirmang. Tibbiy hujjatlarni saqlang va imkon qadar tez vakolatli taşkilotga murojaat qiling. Davolanişdan keyin ariza beriş faqat ayrim holatlarda mumkin.',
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
        <div class="cp-foot"><p id="plan-storage" role="status"></p><button type="button" id="plan-clear">${t('Rejani tozalaş','Очистить план')}</button></div>
      </div>`;
    byId('jump').onclick=()=>{
      const heading=byId('task-title');
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    };
    byId('close').onclick=()=>dialog.close();
    byId('clear').onclick=()=>{
      if(!confirm(t('Sana, sport turi va barça belgilar öçirilsinmi?','Удалить дату, вид спорта и все отметки?')))return;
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
        link.dataset.uz='← Musobaqa rejasiga qaytiş';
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
        if(!confirm(t('Sana özgarsa, yangi musobaqa uçun barça belgilar tozalanadi. Davom etasizmi?',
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
    badges(plan);
    if(location.hash==='#musobaqa')history.replaceState(history.state,'',location.pathname+location.search);
  });
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  window.addEventListener('storage',event=>{
    if(event.key!==key&&event.key!==null)return;
    plan=read();
    if(dialog.open){populate();startClock();}
    else badges(plan);
  });
  document.addEventListener('visibilitychange',()=>{
    if(dialog.open) startClock();
    else if(!document.hidden)badges(plan);
  });
  window.openCompetitionPlan=show;
})();
