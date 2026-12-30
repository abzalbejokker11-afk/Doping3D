// Doping.uz — Antidoping Ta'lim Portali Data & i18n Dictionaries

const wadaData=[
{cat:"S1",name:"Testosteron va anabolik steroidlar",ex:"Testosteron, Nandrolon, Stanozolol, Metandienon, Boldenon, Trenbolon, Oksandrolon, Turinabol, Epitestosteron",eff:"Oqsil sintezi oşiriş, muşak ösişi, kuç va bardoşlilik",risk:"Oliy",ru:["Тестостерон и анаболические стероиды","Тестостерон, нандролон, станозолол, метандиенон, болденон, тренболон, оксандролон, туринабол, эпитестостерон","Анаболическое действие."]},
{cat:"S1",name:"SARM (Selektiv androgen reseptor modulyatori)",ex:"Ostarine (MK-2866), Ligandrol (LGD-4033), Andarine (S-4)",eff:"Anabolik — BAD tarkibida yaşirin holda topiladi",risk:"Oliy",ru:["Селективные модуляторы андрогенных рецепторов (SARM)","Остарин, лигандрол, андарин","Могут присутствовать в добавках."]},
{cat:"S1",name:"Klenbuterol",ex:"Klenbuterol HCl — göşt orqali kirişi mumkin!",eff:"Anabolik + yoğ yoqiş. Mahalliy sertifikatsiz göşt xavfi katta",risk:"Oliy",ru:["Кленбутерол","Кленбутерол","Анаболическое действие."]},
{cat:"S2",name:"Eritropoetin (EPO) va qon gormonlari",ex:"EPO, Darbepoetin alfa, CERA, Hematid",eff:"Qon kislorod taşiş qobiliyatini oşiriş — çidamlilik uçun",risk:"Oliy",ru:["Эритропоэтин (ЭПО) и другие стимуляторы эритропоэза","ЭПО, дарбэпоэтин альфа, CERA, пегинесатид","Влияют на образование эритроцитов."]},
{cat:"S2",name:"Ösiş gormoni va insulinsimon omillar",ex:"Somatropin (hGH), IGF-1, MGF, Mecasermin",eff:"Muşak ösişi, tiklaniş tezlaştiriş, yoğ kuyiş",risk:"Oliy",ru:["Гормон роста и факторы роста","Соматропин (hGH), ИФР-1, MGF, мекасермин","Влияют на рост тканей."]},
{cat:"S4",name:"Metabolik modulyatorlar",ex:"Insulinlar, insulin ta’sirini takrorlovchi moddalar, meldoniy, trimetazidin, kardarin (GW501516)",eff:"Tibbiy zarurat bo‘lsa, TUE masalasini mutaxassis bilan aniqlang.",risk:"Oliy",ru:["Модуляторы метаболизма","Инсулины, миметики инсулина, мельдоний, триметазидин, кардарин (GW501516)","При необходимости лечения уточните вопрос ТИ со специалистом."]},
{cat:"S3",name:"Beta-2 agonistlar",ex:"Salbutamol, formoterol, salmeterol, vilanterol, terbutalin",eff:"Har doim taqiqlanadi. Faqat ayrim ingalyatsion moddalar uchun doza va vaqtga bog‘liq istisnolar bor.",risk:"Oliy",ru:["Бета-2-агонисты","Сальбутамол, формотерол, салметерол, вилантерол, тербуталин","Запрещены всегда. Для отдельных ингаляционных веществ действуют исключения с ограничениями дозы и времени."]},
{cat:"S4",name:"Gormon antagonistlari va modulyatorlar",ex:"Tamoksifen, Klomifen, Anastrozol, Letrozol, Fulvestrant",eff:"Estrogen kamaytiradi — testosteron effektini oşiriş uçun işlatiladi (maskirovka)",risk:"Oliy",ru:["Антагонисты и модуляторы гормонов","Тамоксифен, кломифен, анастрозол, летрозол, фулвестрант","Влияют на гормональную регуляцию."]},
{cat:"S5",name:"Diuretiklar va maskirovka vositalari",ex:"Furosemid, Gidroxlorotiazid, Spironolakton, Triamteren, Probenetsid",eff:"Siydik miqdorini oşiriş — taqiqlangan moddalarni suyultiriş uçun işlatiladi",risk:"Oliy",ru:["Диуретики и маскирующие агенты","Фуросемид, гидрохлоротиазид, спиронолактон, триамтерен, пробенецид","Возможен маскирующий эффект."]},
{cat:"S6",name:"Amfetamin va derivatlari",ex:"Amfetamin, Dekstroamfetamin, Metilfenidat, DMAA, Dimetilbutilamin",eff:"CNS stimulyatsiya, çarçoqni kamaytiriş, agressivlik oşiriş",risk:"Oliy",ru:["Амфетамин и производные","Амфетамин, декстроамфетамин, метилфенидат, DMAA, диметилбутиламин","Стимулируют центральную нервную систему."]},
{cat:"S6",name:"Efedrin va psevdoefedrin",ex:"Efedrin, psevdoefedrin",eff:"Siydik namunasidagi chegaralar dorining qabul qilish dozasini bildirmaydi.",risk:"Oliy",ru:["Эфедрин и псевдоэфедрин","Эфедрин, псевдоэфедрин","Пороги в пробе мочи не равны дозе лекарства."]},
{cat:"Monitoring",name:"Kofein (monitoring dasturi)",ex:"Kofein",eff:"Monitoring taqiqni anglatmaydi. Mahsulotdagi boshqa moddalarni ham tekshiring.",risk:"Past",ru:["Кофеин (программа мониторинга)","Кофеин","Мониторинг отличается от запрета. Проверьте остальные вещества в составе."]},
{cat:"S7",name:"Narkotik analgetiklar",ex:"Morfin, Metadon, Oksikodon, Hidromorfon, Buprenorfin, Tramadol",eff:"Oğriqni bartaraf etiş, ruhiy holat özgartiriş",risk:"Oliy",ru:["Наркотические анальгетики","Морфин, метадон, оксикодон, гидроморфон, бупренорфин, трамадол","Обезболивающее действие."]},
{cat:"S8",name:"Kannabinoidlar",ex:"THC, tabiiy va sintetik kannabinoidlar",eff:"Musobaqa davrida taqiqlanadi. Kannabidiol (CBD) istisno. CBD mahsulotlarida boshqa kannabinoidlar ham bo‘lishi mumkin.",risk:"Oliy",ru:["Каннабиноиды","ТГК, природные и синтетические каннабиноиды","Запрещены в соревновании. Каннабидиол (CBD) является исключением. Средства с CBD могут содержать другие каннабиноиды."]},
{cat:"S9",name:"Glyukokortikoidlar",ex:"Deksametazon, prednizolon, metilprednizolon",eff:"Musobaqada har qanday inyeksiya, jumladan bo‘g‘im ichiga, og‘iz orqali (og‘iz shilliq qavati ham) va rektal qo‘llash taqiqlanadi.",risk:"Oliy",ru:["Глюкокортикоиды","Дексаметазон, преднизолон, метилпреднизолон","В соревновании запрещены все инъекционные, пероральные (включая слизистую рта) и ректальный пути."]},
{cat:"M1",name:"Qon va oksigen manipulyatsiyasi",ex:"Avtogemotransfuziya (öz qoni), allogenik qon quyiş, sun’iy O2 taşuvçilar (HBOC)",eff:"Qon kislorod siğimini sun’iy oşiriş — EPO muqobili",risk:"Oliy",ru:["Манипуляции с кровью и её компонентами","Переливание крови, искусственные переносчики кислорода","Влияют на перенос кислорода. См. исключения в разделе M1."]},
{cat:"M2",name:"Kimyoviy va fizik manipulyatsiya",ex:"Namuna almashtirish, namunaga boshqa modda qo‘shish",eff:"Doping nazorati namunasining yaxlitligi yoki haqiqiyligini buzish.",risk:"Oliy",ru:["Химические и физические манипуляции","Подмена пробы, добавление в неё постороннего вещества","Нарушение целостности или подлинности пробы."]},
{cat:"M3",name:"Gen va hujayralar dopingi",ex:"EPO geni, IGF-1 geni, miostatin blokeri, CRISPR asosida manipulyatsiya",eff:"Genetik darajada qobiliyatni özgartiriş — hali töliq aniqlanmaydi",risk:"Oliy",ru:["Генный и клеточный допинг","Манипуляции с генами ЭПО или ИФР-1, редактирование генов","Подробные условия приведены в разделе M3."]},
{cat:"P1",name:"Beta-blokatorlar",ex:"Bisoprolol, propranolol, timolol",eff:"Cheklov sport turi va musobaqa davriga bog‘liq. Modda nomini kiriting va federatsiya talablarini tekshiring.",risk:"Shartli",ru:["Бета-блокаторы","Бисопролол, пропранолол, тимолол","Ограничения зависят от вида спорта и периода. Введите название вещества и сверьтесь с правилами федерации."]},
{cat:"S0",name:"Tasdiqlanmagan moddalar",ex:"Boshqa bo‘limlarga kirmaydigan, insonni davolash uchun hech bir davlat sog‘liqni saqlash organi tasdiqlamagan farmakologik moddalar",eff:"S0 shartlariga mos moddalar har doim taqiqlangan. Qidiruvda topilmagan nomga avtomatik S0 maqomi berilmaydi.",risk:"—",ru:["Неодобренные вещества","Фармакологические вещества вне других разделов, не одобренные ни одним государственным органом здравоохранения для лечения людей","Вещества, соответствующие критериям S0, запрещены всегда. Отсутствие названия в поиске само по себе не означает S0."]}
];



// Shared browsing view. Only catalogue text is used for group rows. Individual
// drug decisions are made by DrugLookup, never by matching a description here.
function wadaHead(ru){
  return '<tr>'+(ru?['Кат.','Название','Примеры','Действие','Риск']:
    ['Kat.','Modda nomi','Misollar','Ta’siri','Xavf darajasi']).map(x=>'<th>'+x+'</th>').join('')+'</tr>';
}
function wadaRows(rows,ru,escape){
  return rows.map(item=>{
    const [name,examples,effect]=ru?item.ru:[item.name,item.ex,item.eff];
    const risk=ru?({Oliy:'Высокий',Past:'Низкий',Shartli:'Зависит от условий'}[item.risk]||item.risk):item.risk;
    return '<tr class="wada-row" data-cat="'+escape(item.cat)+'">'+
      '<td class="wada-col-cat"><span class="'+(item.cat[0]==='S'?'badge-s':'badge-m')+'">'+escape(item.cat)+'</span></td>'+
      '<td class="wada-col-name"><strong>'+escape(name)+'</strong></td>'+
      '<td class="wada-col-ex"><span class="wada-mob-lbl">🧪 '+(ru?'Примеры':'Misollar')+': </span>'+escape(examples)+'</td>'+
      '<td class="wada-col-eff"><span class="wada-mob-lbl">⚡ '+(ru?'Действие':'Ta’siri')+': </span>'+escape(effect)+'</td>'+
      '<td class="wada-col-risk"><span class="'+(item.risk==='Oliy'?'badge-s':'badge-m')+'">'+escape(risk)+'</span></td></tr>';
  }).join('');
}

const glossData=[
{term:"AAF",en:"Adverse Analytical Finding",def:"Doping-kontrol namunasida taqiqlangan modda yoki uning metaboliti aniqlanişi. ADRV boşlaş uçun asos. Sportçi 10 kun içida B-namuna söraş huquqiga ega."},
{term:"ABP",en:"Athlete Biological Passport",def:"Sportçi qon körsatkiçlarini vaqt ötişi bilan kuzatiş orqali EPO va qon dopingini bilvosita aniqlaş tizimi. Moddaning özi izlanmaydi — biologik özgarişlar kuzatiladi."},
{term:"ADAMS",en:"Anti-Doping Admin & Management System",def:"WADA tomonidan yaratilgan global onlayn boşqaruv tizimi. Whereabouts kiritiş, test natijalari, TUE arizalari, sportçi profili va sertifikatlar boşqariladi."},
{term:"ADEL",en:"Anti-Doping Education & Learning",def:"WADA ning bepul onlayn ta’lim platformasi. 20+ til, 50+ kurs. RTP sportçilari uçun asosiy kurs majburiy. adel.wada-ama.org"},
{term:"ADRV",en:"Anti-Doping Rule Violation",def:"Antidoping qoidasini buziş. WADA Kodeksida 11 turi bor: taqiqlangan modda (2.1), usul (2.2), namuna berişdan boş tortiş (2.3), Whereabouts buzilişi (2.4), nazoratga tösqinlik (2.5), taqiqlangan modda saqlaş (2.6), noqonuniy muomala (2.7), beriş yoki uriniş (2.8), şerikçilik (2.9), taqiqlangan şaxs bilan hamkorlik (2.10), xabar beruvçiga bosim/ta’qib (2.11)."},
{term:"ATF",en:"Atypical Finding",def:"Şubhali modda — laboratoriya tomonidan töliq tasdiqlanmagan, lekin tekşiruv davom etadigan natija. 10 kun içida yakuniy qaror. AAF ga aylanişi yoki yöq qilinişi mumkin."},
{term:"CAS",en:"Court of Arbitration for Sport",def:"Sport nizomlarini körib çiqadigan xalqaro arbitraj sudi. Lausanneda (Şveysariya). TUE rad, jazo muddati, oqlaniş böyiça apellyatsiya instansiyasi."},
{term:"DCO",en:"Doping Control Officer",def:"Doping-kontrolni ötkazadigan rasmiy şaxs. Vakolatnoma va ID körsatadi, sportçini tuşuntiradi, namuna oladi, hujjatlaştiradi. DCO ga qarşi turiş = ADRV 2.3."},
{term:"EPO",en:"Erythropoietin",def:"Qon qizil jismçalarini işlab çiqarişni oşiradigan gormon. Doping sifatida işlatilsa — kislorod taşişni oşiradi. Tromboz, insult, tösatdan ölim xavfi. S2 kategoriya."},
{term:"Filing Failure",en:"Filing Failure",def:"Whereabouts ma’lumotlarini çorak oxirigaça töliq kiritmaslik. 12 oyda 3 ta (missed test bilan birgalikda) = 2 yilgaça diskvalifikatsiya."},
{term:"hGH",en:"Human Growth Hormone",def:"Inson ösiş gormoni. Muşak ösişi, tiklaniş tezlaştiriş, yoğ kuyişda işlatiladi. S2 kategoriya — butunlay taqiqlangan."},
{term:"ISE",en:"International Standard for Education",def:"Antidoping ta’lim uçun WADA xalqaro standarti (2021 yangilanma — ISE 3.0). 5 komponent: maqsad guruhlar, mazmun, format, baholaş, sertifikatlaş."},
{term:"ISTI",en:"International Standard for Testing",def:"Doping-nazorat rejalaştiriş va amalga oşiriş uçun xalqaro standart. Kim, qaçon, qayerda va qanday test ötkazişni belgilaydi."},
{term:"ISL",en:"International Standard for Laboratories",def:"WADA akkreditatsiya laboratoriyalari uçun standart. Sifat boşqaruvi, metodologiya, konfidensialllik. Hozirda ~34 akkreditatsiyalangan laboratoriya."},
{term:"Missed Test",en:"Missed Test",def:"DCO körsatilgan joyda sportçi bölmasligi. 14 kun içida dalil bilan javob beriş kerak. 12 oyda 3 ta = 2 yil."},
{term:"No Fault",en:"No Fault or Negligence",def:"Sportçi uçun töliq oqlaniş — faqat sabotaj yoki uçinçi şaxs hiylasi isbotlanganda. Juda kamdan-kam qöllaniladi."},
{term:"No Significant Fault",en:"No Significant Fault",def:"ADRVda jazo kamaytiriş uçun dalil. Sportçi özini töğri tutgan, lekin taşqi omil sababli qoidabuzarlik yuzaga kelgan — masalan, sertifikatlangan mahsulot kontaminatsiyasi."},
{term:"Play True",en:"Play True",def:"WADA toza sport kampaniyasi. Har yili aprel oyida WADA e’lon qiladigan kunda — Play True Day (#PlayTrue). Doping oldini oliş, halollik va hurmatni tarğib qiluvçi global harakat."},
{term:"Prohibited List",en:"Prohibited List",def:"WADA tomonidan har yil 1-yanvar yangilanadigan taqiqlangan moddalar va usullar röyxati. S1-S9 (moddalar), M1-M3 (usullar), P (maxsus sport) kategoriyalarga bölinadi."},
{term:"RTP",en:"Registered Testing Pool",def:"Whereabouts kiritişi majburiy bölgan sportçilar röyxati. WADA, xalqaro federatsiyalar va milliy antidoping agentliklari tomonidan tuziladi. Özbekistonda ~200+ sportçi."},
{term:"Safe Harbor",en:"Safe Harbor (Whistleblower)",def:"WADA whistleblower himoya siyosati — ma’lumot beruvçiga noma’lumlik, huquqiy va moliyaviy himoya. Anonim murojaat: intel@wada-ama.org"},
{term:"SARM",en:"Selective Androgen Receptor Modulator",def:"Anabolik ta’sir körsatuvçi, lekin klassik steroid emas bölgan modda guruhi. BAD tarkibida yaşirin holda topiladi. S1 — butunlay taqiqlangan."},
{term:"Strict Liability",en:"Strict Liability",def:"WADA Kodeksining asosiy prinsipi: sportçi organizmidagi har qanday taqiqlangan modda uçun şaxsan javobgar. 'Bilmadim', 'şifokor berdi', 'sabotaj böldi' — oqlaniş uçun yetarli emas."},
{term:"TDP",en:"Test Distribution Plan",def:"Doping nazorat rejasi — kim, qaçon, qayerda test ötkazilişi belgilanadi. WADA, IF va milliy agentliklar tomonidan yillik tasdiqlanadi."},
{term:"TUE",en:"Therapeutic Use Exemption",def:"Tibbiy zarurat bo‘lsa, taqiqlangan modda yoki usulni muayyan shartlarda qo‘llashga beriladigan ruxsat. Ariza bo‘yicha sport shifokori va antidoping tashkilotiga murojaat qiling."},
{term:"TUEC",en:"TUE Committee",def:"TUE arizalarini körib çiqadigan, 3 nafar mustaqil şifokordan iborat qömita. Tasdiqlaş, rad etiş yoki qöşimça ma’lumot söraş huquqi bor."},
{term:"USADA",en:"US Anti-Doping Agency",def:"AQŞ Milliy Antidoping Agentligi. Lance Armstrong ni 2012-yilda umrbod diskvalifitsiya qilgan va 7 Tour de France ğalasini bekor qildirgan agentlik."},
{term:"WADA",en:"World Anti-Doping Agency",def:"Jahon Antidoping Agentligi. 1999-yil taşkil etilgan. Boş qarorgoh — Monreal (Kanada). Kodeks, Prohibited List, standartlar, ADEL, laboratoriya akkreditatsiyasi — barçasi WADA tomonidan."},
{term:"Whereabouts",en:"Whereabouts Information",def:"RTP sportçisi tomonidan ADAMS ga kiritiladigan kunlik 60 daqiqalik aniq vaqt va joy. DCO şu vaqtda kutilmagan test ötkazişi mumkin."},
{term:"Whereabouts Failure",en:"Whereabouts Failure",def:"Missed test yoki filing failure. 12 oyda 3 ta = ADRV 2.4 = 2 yilgaça diskvalifikatsiya. ADAMSni kundalik tekşiriş — eng oson himoya."},
{term:"UzNADO",en:"Uzbekistan National Anti-Doping Organization",def:"Özbekiston Milliy Antidoping Taşkiloti. 2005-yil taşkil etilgan. Rasmiy ta’lim platformasi: talim-uznada.uz. Yilik 25,000+ test ötkazadi."},
];

const scenarios=[
  {
    id:'dco',
    icon:'👮',
    title:'DCO keldi!',
    desc:'Musobaqadan keyin doping nazorat xodimi sizni töxtatdi.',
    color:'#dc2626',
    bg:'#fef2f2',
    choices:[
      {text:'Vakolatnomasini körib, metodistni çaqiraman',correct:true,result:'✅ TöĞRI! DCO ning ID va vakolatnomasini tekşiriş — birinçi qadam. Metodist kelganda tinç turib namuna berasiz. Bu protsedura Kodeks 2.3 böyiça töğri.'},
      {text:'Hozir dam olişim kerak, ertaga kelsin',correct:false,result:'❌ XATO! Boş tortiş = ADRV 2.3 = 4 yilgaça diskvalifikatsiya. "Dam olaman" — qonuniy sabab emas.'},
      {text:'Boş tortaman va ketib qolaman',correct:false,result:'❌ JUDA XAVFLI! Bu Kodeks 2.3 böyiça eng oğir qoidabuzarlik — 4 yilgaça ban. DCO bilan heç qaçon munozara qilmang.'}
    ]
  },
  {
    id:'bad',
    icon:'💊',
    title:'Döst BAD taklif qildi',
    desc:'Musobaqa oldida döstingiz "100% tabiiy, xavfsiz" protein qöşimçasini taklif qildi.',
    color:'#d97706',
    bg:'#fffbeb',
    choices:[
      {text:'Rahmat, lekin sertifikatini körsatsin, keyin koordinatorga sörayman',correct:true,result:'✅ TÖĞRI! Har qanday qöşimçani olişdan oldin: Informed Sport/NSF sertifikati + koordinator tasdiqi. "Tabiiy" sözi kafolat emas.'},
      {text:'"Tabiiy" deydi, içib köraman',correct:false,result:'❌ XATO! Sertifikatsiz BADlarning 12-25% da taqiqlangan modda izlari topilgan. "Tabiiy" yozuvi heç narsani kafolatlamaydi.'},
      {text:'Musobaqadan keyin içaman',correct:false,result:'⚠️ NOTÖĞRI! Taqiqlangan moddalar musobaqadan taşqarida ham taqiqlangan (M1, S1, S2 va boşqalar). Musobaqadan keyingisi ham xavfli.'}
    ]
  },
  {
    id:'gripp',
    icon:'🤧',
    title:'Musobaqa oldida kasal böldingiz',
    desc:'Musobaqadan 2 kun oldin gripp belgilari. Şifokor siz bilmagan dori yozdi.',
    color:'#2563eb',
    bg:'#eff6ff',
    choices:[
      {text:'Dorining faol moddasini WADA röyxatida tekşiraman, keyin içaman',correct:true,result:'✅ TÖĞRI! Har qanday dorida: (1) faol moddalarni aniqlaş, (2) WADA Prohibited List da tekşiriş, (3) taqiqlangan bölsa — muqobil söraş yoki TUE. Retsept — himoya emas!'},
      {text:'Şifokor yozdi, işonçli, içaman',correct:false,result:'❌ XATO! Köp sovuq dorilarda psevdoefedrin bor — bu S6 stimulyator. "Şifokor yozdi" — WADA uçun bahona emas. Strict Liability amal qiladi.'},
      {text:'Heç narsa içmay musobaqaga boraman',correct:true,result:'✅ YAXŞI! Agar xavfsiz dori topa olmasangiz — kasallik bilan musobaqaga boriş xavfli bölsa ham, dozasiz ketiş xavfsizroq. Koordinator bilan maslahatlaşing.'}
    ]
  },
  {
    id:'whereabouts',
    icon:'📍',
    title:'Whereabouts: Manzil özgardi!',
    desc:'Yangi mehmonxonaga köçdingiz, lekin ADAMS tizimida eski uy manzili turibdi.',
    color:'#7c3aed',
    bg:'#f5f3ff',
    choices:[
      {text:'Darhol ADAMS ilovasida manzilni yangilayman va koordinatorga xabar beraman',correct:true,result:'✅ TÖĞRI! Whereabouts ma’lumotini o‘z vaqtida yangilash shart. Joylashuv xatosi test o‘tkazib yuborilishiga (Missed Test) olib keladi.'},
      {text:'Bir martaga heç narsa qilmaydi, keyingi safar töğrilayman',correct:false,result:'❌ XATO! 12 oy ichida 3 ta Whereabouts failure (Kodeks 2.4) = 2 yilgacha diskvalifikatsiya! E’tiborsiz bo‘lmang.'},
      {text:'Tekşiruvçi kelmasligi uçun telefonimni öçirib qöyaman',correct:false,result:'❌ JUDA XAVFLI! Telefonni o‘chirish nazoratdan qasddan bo‘yin tovlash deb baholanib, og‘ir sanksiyaga sabab bo‘ladi.'}
    ]
  },
  {
    id:'murabbiy',
    icon:'🤫',
    title:'Murabbiy "nomsiz dori" berdi',
    desc:'Murabbiy qadoqsiz oq tabletka berdi: "Mushaklarni tez tiklaydi, hamma içadi, iç!".',
    color:'#b91c1c',
    bg:'#fef2f2',
    choices:[
      {text:'Xuşmuomala rad etaman, şifokor tekşirmagunça içmayman',correct:true,result:'✅ TÖĞRI! Strict Liability (Kodeks 2.1) bo‘yicha organizmingizdagi moddaga shaxsan o‘zingiz javobgarsiz. Murabbiy buyrug‘i bahona bo‘lmaydi.'},
      {text:'Murabbiyim tajribali, unga işonib içaman',correct:false,result:'❌ XATO! Doping aniqlansa, diskvalifikatsiya avvalo sportchining o‘ziga beriladi. Nomsiz tabletka — tuzoq!'},
      {text:'Kamroq ta’sir qilsin deb yarmini içaman',correct:false,result:'❌ XATO! Mikrogramm darajadagi taqiqlangan modda ham laboratoriyada aniqlanadi va sanksiya qo‘llanadi.'}
    ]
  },
  {
    id:'kapelnitsa',
    icon:'💉',
    title:'Çarçoqdan keyin kapelnitsa (IV)',
    desc:'Klinikada oddiy vitaminli fizioz eritma (250 ml) tomchilatib quyishni taklif qilişdi.',
    color:'#059669',
    bg:'#ecfdf5',
    choices:[
      {text:'Boş tortaman: 12 soatda 100 ml dan ortiq vena içiga quyish — M2 taqiqlangan usul',correct:true,result:'✅ TÖĞRI! WADA M2.2 bo‘yicha kasalxona statsionaridan tashqari 12 soatda 100 ml dan ortiq IV infuziya (eritma taqiqlanmagan bo‘lsa ham) taqiqlangan usuldir!'},
      {text:'Tarkibida faqat vitamin va tuz bölsa, bemalol quydiraman',correct:false,result:'❌ XATO! Modda toza bo‘lsa ham, usulning o‘zi (infuziya hajmi >100 ml) qoidabuzarlik hisoblanadi (M2.2).'},
      {text:'Faqat musobaqa kuni emas, maşğulot davrida quydiraman',correct:false,result:'⚠️ NOTÖĞRI! M2 taqiqlangan usullar musobaqa davrida ham, musobaqadan tashqari davrda ham qat’iyan taqiqlangan!'}
    ]
  },
  {
    id:'malham',
    icon:'🩹',
    title:'Yaraga surtiladigan malham',
    desc:'Jarohatga terini tez bitkazuvchi malham (masalan Trofodermin) surtmoqçisiz.',
    color:'#db2777',
    bg:'#fdf2f8',
    choices:[
      {text:'Tarkibini öqiyman: agar Klostebol (steroid) bölsa, rad etaman',correct:true,result:'✅ TÖĞRI! Trofodermin kabi malhamlarda Klostebol (S1 anabolik) mavjud. U teri orqali so‘rilib, ijobiy tahlil beradi (Jannik Sinner va Therese Johaug keysi).'},
      {text:'Bu faqat teriga surtiladi, siydikda çiqmaydi deb surtaman',correct:false,result:'❌ XATO! Teri orqali so‘rilgan steroidlar siydik va qon tahlilida pikogramm darajasida ham aniqlanadi.'},
      {text:'Surtib, 5 daqiqadan keyin yuvib taşlayman',correct:false,result:'❌ XATO! Modda teriga darhol singib qonga o‘tadi, yuvish yordam bermaydi.'}
    ]
  },
  {
    id:'analog',
    icon:'🌍',
    title:'Xorijda doringiz tugab qoldi',
    desc:'Çet el dorixonaçisi: "Bu xuddi öşa dori, faqat nomi boşqa" deb analog taklif qildi.',
    color:'#0284c7',
    bg:'#f0f9ff',
    choices:[
      {text:'Faol moddasini (INN) va WADA maqomini Global DRO orqali tekşiraman',correct:true,result:'✅ TÖĞRI! Turli mamlakatlarda bir xil savdo nomi ostida boshqa faol moddalar bo‘lishi mumkin. Faqat INN (xalqaro modda nomi) tekshirilishi kerak.'},
      {text:'Dorixonaçi mutaxassis, uning tavsiyasiga işonaman',correct:false,result:'❌ XATO! Oddiy farmatsevt sport antidoping ro‘yxati (Prohibited List) talablarini bilmaydi.'},
      {text:'Qadoqdagi rasm va şakli öxşaş bölsa içaman',correct:false,result:'❌ XATO! Tashqi dizayn dori tarkibini kafolatlamaydi.'}
    ]
  },
  {
    id:'qochish',
    icon:'🏃',
    title:'Döst "qoçib qolaylik" dedi',
    desc:'Keçqurun jamoadoşingiz: "Ertaga tekşiruv kelişi mumkin, qoçib ketaylik" dedi.',
    color:'#475569',
    bg:'#f8fafc',
    choices:[
      {text:'Rad etaman va xonamda qolaman: toza sportçi tekşiruvdan qoçmaydi',correct:true,result:'✅ TÖĞRI! Qochish yoki yashirinish (Kodeks 2.3) avtomatik ravishda 4 yillik diskvalifikatsiyaga tenglashtiriladi.'},
      {text:'Döstim bilan birga bir kunga boşqa joyga ketaman',correct:false,result:'❌ FOJIALI XATO! Testdan qochish qasddan qilingan qoidabuzarlik deb baholanadi.'},
      {text:'Döstimga ham qoçişga yordam beraman',correct:false,result:'❌ JUDA XAVFLI! Boshqalarga yordam berish sheriklik (Kodeks 2.9 Complicity) bo‘lib, sizga ham og‘ir jazo beriladi.'}
    ]
  },
  {
    id:'tue',
    icon:'🫁',
    title:'Nafas qisişi va TUE (istisno)',
    desc:'Maşğulotda og‘ir nafas qisişi (astma). Şifokor ingalyator (salbutamol) berdi, lekin TUE rasmiylaştirilmagan.',
    color:'#0891b2',
    bg:'#ecfeff',
    choices:[
      {text:'Shoshilinch yordamni olaman, hujjatlarni saqlayman va TUE zarurligini aniqlayman',correct:true,result:'✅ To‘g‘ri. Yordamni kechiktirmang. Ingalyatsion salbutamol uchun WADA shartlarini tekshiring. Zarur bo‘lsa, retroaktiv TUEga ariza berish masalasini aniqlang.'},
      {text:'TUE ruxsatnomam yöq deb dori qabul qilmayman, nafas siqilishiga chidab turaman',correct:false,result:'❌ XATO! Hayotingizni xavf ostiga qo‘ymang! Sport qoidalari inson hayotidan ustun emas. Shoshilinch tibbiy yordam darhol olinishi shart.'},
      {text:'Ingalyatordan foydalanaman va buni doping-kontrol kelganda aytmay yaşiraman',correct:false,result:'❌ JUDA XAVFLI! Yashirish — qasddan qoidabuzarlik. Doping protokoliga barcha qabul qilingan dori vositalarini kiritish majburiydir.'}
    ]
  },
  {
    id:'gosht',
    icon:'🥩',
    title:'Xorijda göşt iste’moli (Klenbuterol)',
    desc:'Lotin Amerikasi yoki Osiyoda yiğindasiz. Köçadagi kafeda mazali qovurilgan mol göşti taklif qilişdi.',
    color:'#ea580c',
    bg:'#fff7ed',
    choices:[
      {text:'Köçadagi göştni yemayman, faqat terma jamoa oşpazi yoki sertifikatlangan mehmonxona ovqatini tanlayman',correct:true,result:'✅ TÖĞRI! Ayrim mamlakatlarda chorvachilikda noqonuniy klenbuterol ishlatiladi va go‘sht orqali sportchi bilmagan holda dopingga tushishi mumkin.'},
      {text:'Göşt oddiy oziq-ovqat, doping bölmaydi deb bemalol yeyman',correct:false,result:'❌ XATO! Tarixda yuzlab xalqaro darajadagi sportchilar klenbuterol bilan ifloslangan go‘sht sababli musbat test topshirgan.'},
      {text:'Faqat qovurilganini yeyman, olovda moddalar yöqoladi deb öylayman',correct:false,result:'❌ XATO! Termik ishlov (qovurish yoki qaynatish) klenbuterol molekulasini yo‘qotmaydi, u to‘qimalarda saqlanadi.'}
    ]
  },
  {
    id:'xabarnoma',
    icon:'📩',
    title:'Laboratoriyadan "Musbat natija" xati',
    desc:'Rasmiy xabarnoma keldi: "A" namunangizda taqiqlangan modda topilgan. Siz uni qasddan içmagansiz!',
    color:'#991b1b',
    bg:'#fef2f2',
    choices:[
      {text:'Belgilangan muddatda (10 kun) "B" namunasini ochtirishni talab qilaman va advokat bilan barcha dalillarni yiğaman',correct:true,result:'✅ TÖĞRI! Bu sportchining fundamental huquqi. Muddat ichida B-namunani ochtirish, dori/ovqat cheklari va mustaqil tahlillarni to‘plash kerak.'},
      {text:'Xatga javob bermayman, özlari xatoni tuşunib yopib yuboradi deb kutaman',correct:false,result:'❌ FOJIALI XATO! Xabarnomaga o‘z vaqtida javob bermaslik aybni tan olishga tenglashtiriladi va maksimal (4 yil) sanksiya belgilanadi.'},
      {text:'Ijtimoiy tarmoqqa çiqib laboratoriya va taşkilotni tuhmatda ayblab video qöyaman',correct:false,result:'❌ EMOTSIONAL XATO! Ommaviy haqoratlar huquqiy himoyani yo‘qqa chiqaradi va konfidentsiallik qoidalarini buzadi.'}
    ]
  }
];


const remindMessages={
  whereabouts:{
    emoji:'📍',
    title:'WHEREABOUTS ESLATMASI',
    text:`📍 <b>WHEREABOUTS ESLATMASI</b>
━━━━━━━━━━━━━━━━━━━━
Assalomu alaykum, {ism}! 

⏰ <b>Bugun ADAMS ni yangilaş vaqti!</b>

📋 Nima qiliş kerak:
1. ADAMS ga kiring: adams.wada-ama.org
2. Ertalab soat 06:00—07:00 → joyingizni kiriting
3. Çorak (3 oylik) ma’lumotni tekşiring
4. Joy özgarsa — DARHOL yangilang

⚠️ Eslatma: 12 oyda 3 ta missed test = 2 yil!

🌐 doping.uz | sportedu.uz | UzNADO`
  },
  tue:{
    emoji:'💊',
    title:'TUE MUDDAT ESLATMASI',
    text:`💊 <b>TUE MUDDAT ESLATMASI</b>
━━━━━━━━━━━━━━━━━━━━
Assalomu alaykum, {ism}!

⚠️ <b>TUE muddatingiz yaqinlaşmoqda!</b>

📋 Nima qiliş kerak:
1. ADAMS da TUE holatini tekşiring
2. Muddati tugaşiga 30+ kun qolganida yangilaş arizasini bering
3. Şifokordan yangi tibbiy hujjatlar oling
4. TUEC javobini 21 kun içida kuting

⚠️ TUE siz taqiqlangan dori içiş = AAF!

📞 UzNADO: talim-uznada.uz`
  },
  seminar:{
    emoji:'🎓',
    title:'SEMINAR ESLATMASI',
    text:`🎓 <b>TA’LIM SEMINARI ESLATMASI</b>
━━━━━━━━━━━━━━━━━━━━
Assalomu alaykum, {ism}!

📅 <b>Yaqinlaşayotgan ta’lim tadbirlari:</b>

✅ ADEL platformasida yangi kurslar: adel.wada-ama.org
✅ UzNADO ta’lim: talim-uznada.uz
✅ Institut yangiliklari: sportedu.uz

💡 Yillik malaka yangilaniş — majburiy!

🌐 Antidoping Ta’lim Portali | doping.uz`
  },
  test:{
    emoji:'📝',
    title:'TEST ESLATMASI',
    text:`📝 <b>YILLIK MALAKA TESTI ESLATMASI</b>
━━━━━━━━━━━━━━━━━━━━
Assalomu alaykum, {ism}!

🔔 <b>Antidoping bilim testini yangilaş vaqti keldi!</b>

📋 Nima qiliş kerak:
1. https://doping.uz portaliga kiring
2. Öz toifangizni tanlang (rahbar/murabbiy/metodist/sportçi)
3. 20 savollik testni toping
4. 75% va undan yuqori natijada ism bilan tasdiqnoma olish mumkin

⚠️ Yangilanmagan bilim — xatolar keltirib çiqaradi!

🌐 Antidoping Ta’lim Portali | doping.uz`
  }
};


try { window.CUR_LANG = localStorage.getItem('site_lang') || 'uz'; } catch(e) { window.CUR_LANG = 'uz'; }

const STR = {
uz:{
  savol:'Savol',
  res_pass:'✅ Tabriklaymiz! Test muvaffaqiyatli özlaştirildi! Quyida tasdiqlovçi hujjatni yuklab oling.',
  res_mid:"👍 Yaxşi natija, lekin 75% kerak. Mavzularni takrorlab, qayta urinib köring.",
  res_low:"📚 Köproq öqib, qayta sinab köring.",
  unanswered:"{n} ta savolga javob bermagansiz. Baribir natijani körmoqçimisiz?",
  err_name:'❗ Ism va Familiya kiritiş majburiy!',
  cert_ready:'🏆 75% yoki yuqori — Fan muvaffaqiyatli özlaştirildi! Hujjatni yuklab oling.',
  cert_field_date:"Berilgan sana:",
  cert_field_id:"Qayd ID:",
  cert_dl:'⬇️ PNG yuklab oliş',
  cert_sending:'⏳ @antidopi kanaliga yuborilmoqda...',
  cert_ch_btn:'📢 Kanalga yuboriş',
  cert_ch_sending:'⏳ Yuborilmoqda...',
  cert_ch_done:'✅ Kanalga yuborildi',
  cert_ch_retry:'🔄 Qayta yuboriş',
  cert_ch_ok:'✅ @antidopi kanaliga yuborildi!',
  cert_ch_fail:"⚠️ Yuborilmadi — bot @antidopi kanalida admin bölişi kerak",
  cert_ch_nocfg:'⚠️ Telegram sozlanmagan (BOT_TOKEN yoki Worker URL kerak)',
  cert_ch_net:"⚠️ Internet xatosi — tasdiqnomani yuklab oling",
  tg_e_chat:"⚠️ Kanal topilmadi — kanal username’i notöğri yoki kanal maxfiy (public bölişi kerak)",
  tg_e_rights:'⚠️ Botga kanalda "Post messages" (xabar yuboriş) huquqi berilmagan',
  tg_e_kicked:"⚠️ Bot kanalga qöşilmagan yoki çiqarib yuborilgan",
  tg_e_token:"⚠️ Bot token notöğri — @BotFather dan qayta tekşiring",
  tg_e_other:'⚠️ Telegram xatosi',
  tg_e_cors:"⚠️ Brauzer sörovni tösdi — Adblock/kengaytmalarni öçirib, boşqa brauzerda sinab köring",
  tg_e_blocked:"⚠️ api.telegram.org oçilmayapti — provayder bloklagan bölişi mumkin. VPN yoqib sinab köring yoki Cloudflare Worker usulini işlating (SOZLAŞ-YORIQNOMA.md)",
  tg_e_wcode:"⚠️ Worker oçilyapti, lekin içida kerakli kod YÖQ — Cloudflare’da workeringizni oçing → Edit code → cloudflare-worker.js dagi kodni töliq joylaştiring → Deploy",
  tg_e_wpost:"⚠️ Worker işlayapti, lekin yuboriş amalga oşmadi — sahifani yangilab (Ctrl+F5) qayta urining",
  tg_e_wblocked:"⚠️ Worker manziliga ulanib bölmadi — internetni tekşiring yoki provayder workers.dev ni bloklagan (VPN bilan sinang)",
  retry:'🔄 Qayta sinaş',
  not_taken:'Topşirilmagan',
  cert_got:'✅ Özlaştirildi'
},
ru:{
  savol:'Вопрос',
  res_pass:'✅ Поздравляем! Тест успешно освоен! Скачайте подтверждающий документ ниже.',
  res_mid:'👍 Хороший результат, но нужно 75%. Повторите темы и попробуйте снова.',
  res_low:'📚 Изучите материалы и попробуйте ещё раз.',
  unanswered:'Вы не ответили на {n} вопрос(ов). Всё равно показать результат?',
  err_name:'❗ Имя и фамилия обязательны!',
  cert_ready:'🏆 Не менее 75% — Тест успешно освоен! Скачайте документ.',
  cert_field_date:"Дата выдачи:",
  cert_field_id:"ID подтверждения:",
  cert_dl:'⬇️ Скачать PNG',
  cert_sending:'⏳ Отправляется в канал @antidopi...',
  cert_ch_btn:'📢 Отправить в канал',
  cert_ch_sending:'⏳ Отправляется...',
  cert_ch_done:'✅ Отправлено в канал',
  cert_ch_retry:'🔄 Отправить снова',
  cert_ch_ok:'✅ Отправлено в канал @antidopi!',
  cert_ch_fail:'⚠️ Не отправлено — бот должен быть админом канала @antidopi',
  cert_ch_nocfg:'⚠️ Telegram не настроен (нужен BOT_TOKEN или Worker URL)',
  cert_ch_net:'⚠️ Ошибка сети — скачайте документ об освоении',
  tg_e_chat:'⚠️ Канал не найден — неверный username канала или канал приватный (нужен публичный)',
  tg_e_rights:'⚠️ У бота нет права «Post messages» в канале',
  tg_e_kicked:'⚠️ Бот не добавлен в канал или удалён из него',
  tg_e_token:'⚠️ Неверный токен бота — проверьте в @BotFather',
  tg_e_other:'⚠️ Ошибка Telegram',
  tg_e_cors:'⚠️ Браузер заблокировал запрос — отключите Adblock/расширения, попробуйте другой браузер',
  tg_e_blocked:'⚠️ api.telegram.org недоступен — возможно, заблокирован провайдером. Попробуйте VPN или метод Cloudflare Worker (SOZLASH-YORIQNOMA.md)',
  tg_e_wcode:'⚠️ Worker открывается, но в нём НЕТ нужного кода — откройте воркер в Cloudflare → Edit code → вставьте код из cloudflare-worker.js → Deploy',
  tg_e_wpost:'⚠️ Worker работает, но отправка не удалась — обновите страницу (Ctrl+F5) и попробуйте снова',
  tg_e_wblocked:'⚠️ Адрес воркера недоступен — проверьте интернет, либо провайдер блокирует workers.dev (попробуйте VPN)',
  retry:'🔄 Попробовать снова',
  not_taken:'Не сдан',
  cert_got:'✅ Освоено'
}};

function tr(k){ return (STR[window.CUR_LANG]&&STR[window.CUR_LANG][k]) || STR.uz[k] || k; }


const RU_DICT = {
"Qadoqdagi faol moddalarni yozing. Bir nechta bo‘lsa, + bilan ajrating. Qidiruv qurilmangizda bajariladi.":"Введите действующие вещества с упаковки через +. Поиск выполняется на вашем устройстве.",
"ANTIDOPING KOMPETENSIYASI":"АНТИДОПИНГОВАЯ КОМПЕТЕНТНОСТЬ",
"PhD Ta’lim Portali · 2026":"Образовательный портал PhD · 2026",
"Modullar":"Модули","🤖 AI Dori":"🤖 ИИ Лекарства","📊 Dashboard":"📊 Дашборд","🎯 Trening":"🎯 Тренинг","Toza Sport":"Чистый спорт",
"📚 Modullar":"📚 Модули","🔍 Dorilar":"🔍 Лекарства","🎯 Toza Sport":"🎯 Чистый спорт","🔗 Resurslar":"🔗 Ресурсы",
"🎓 PhD Ilmiy Tadqiqot Loyihasi · sportedu.uz":"🎓 Научно-исследовательский проект PhD · sportedu.uz",
"Tuzuvçi · PhD tadqiqotçisi · sportedu.uz":"Автор · исследователь PhD · sportedu.uz",
"Sport tizimidagi rahbarlar, murabbiylar, metodistlar va sportçilar uçun WADA hamda UzNADO xalqaro standartlariga asoslangan ilmiy-metodologik ta’lim tizimi.":"Научно-методическая система обучения для руководителей, тренеров, методистов и спортсменов, основанная на международных стандартах WADA и UzNADO.",
"Auditoriya":"Аудитории","Mavzu":"Тем","Test savol":"Тест-вопросов","WADA kategoriya":"Категорий WADA","Dorilar bazasi":"База лекарств","Luğat atama":"Терминов",
"Rahbarlar":"Руководители","Murabbiylar":"Тренеры","Metodistlar":"Методисты","Sportçilar":"Спортсмены",
"Öquv Modullar":"Учебные модули","Öz toifangizni tanlang":"Выберите свою категорию",
"Har bir modul şu toifa uçun maxsus işlab çiqilgan. Har bir modulda 16 ta mavzu, amaliy checklist va 20 ta test savoli mavjud.":"Каждый модуль разработан специально для своей категории. В каждом модуле 16 тем, практический чек-лист и 20 тестовых вопросов.",
"Antidoping siyosati, taşkiliy tuzilma, ovqatlaniş nazorati, safar checklist, byudjet va hujjatlar.":"Антидопинговая политика, оргструктура, контроль питания, чек-лист поездок, бюджет и документы.",
"Maşğulot rejalaştiriş, ovqatlaniş nazorati, sportçi salomatligi, TUE va şaxsiy javobgarlik.":"Планирование тренировок, контроль питания, здоровье спортсмена, TUE и личная ответственность.",
"WADA hujjatlari, ADAMS tizimi, SMS-tahlil, federatsiyalar koordinatsiyasi, TUE va hisobotlar.":"Документы WADA, система ADAMS, SMS-анализ, координация федераций, TUE и отчёты.",
"Toza sport, BAD xavfi, TUE, Whereabouts, şaxsiy javobgarlik va doping-kontrol protsedurasi.":"Чистый спорт, риски БАД, TUE, Whereabouts, личная ответственность и процедура допинг-контроля.",
"📋 16 mavzu":"📋 16 тем","🏅 16 mavzu":"🏅 16 тем","📄 16 mavzu":"📄 16 тем","✅ Checklist":"✅ Чек-лист","📝 20 test":"📝 20 тестов","✅ Kunlik reja":"✅ Дневной план",
"Hujjatli Filmlar":"Документальные фильмы","Oskar sovrindori va dunyo miqyosida e’tirof etilgan filmlar — pedagogik tahlil bilan.":"Оскароносные и всемирно признанные фильмы — с педагогическим анализом.",
"Klinik Holatlar":"Клинические случаи","Haqiqiy doping voqealari asosida örganiş — xato va töğri yöl, WADA qoidalari.":"Обучение на реальных допинг-случаях — ошибки и верный путь, правила WADA.",
"Antidoping Luğat":"Антидопинговый словарь","WADA atamalarining özbekça izohli luğati — 35+ atama, qidiruv va alifbo filtri.":"Толковый словарь терминов WADA — 35+ терминов, поиск и алфавитный фильтр.",
"🎥 5 film":"🎥 5 фильмов","🏆 Оскар":"🏆 Оскар","📖 Tahlil":"📖 Анализ","📋 12 holat":"📋 12 случаев","❌→✅ Tahlil":"❌→✅ Анализ","📜 WADA qoida":"📜 Правила WADA","🔤 35+ atama":"🔤 35+ терминов","🔍 Qidiruv":"🔍 Поиск","📌 Harflar":"📌 Алфавит",
"WADA Ma’lumotlar Bazasi":"База данных WADA","Taqiqlangan moddalar va usullar":"Запрещённые вещества и методы",
"✨ Barchasi":"✨ Все","P1 Beta-blokatorlar":"P1 Бета-блокаторы","S0 Tasdiqlanmagan":"S0 Неодобренные","Monitoring":"Мониторинг",
"S1 Anaboliklar":"S1 Анаболики","S2 Peptidlar":"S2 Пептиды","S3 Beta-2":"S3 Бета-2","S4 Gormonlar":"S4 Гормоны","S5 Diuretiklar":"S5 Диуретики","S6 Stimulyator":"S6 Стимуляторы","S7 Narkotik":"S7 Наркотики","S8 Kannabinoid":"S8 Каннабиноиды","S9 Glyukokort.":"S9 Глюкокорт.","M1 Qon":"M1 Кровь","M2 Kimyoviy":"M2 Химические","M3 Gen":"M3 Гены",
"S1 Anabolik steroidlar":"S1 Анаболические стероиды","S2 Peptid gormonlar":"S2 Пептидные гормоны","S3 Beta-2 agonistlar":"S3 Бета-2-агонисты","S4 Gormon antagonistlari":"S4 Антагонисты гормонов","S6 Stimulyatorlar":"S6 Стимуляторы","S7 Narkotiklar":"S7 Наркотики","S8 Kannabinoidlar":"S8 Каннабиноиды","S9 Glyukokortikoidlar":"S9 Глюкокортикоиды","M1 Qon manipulyatsiyasi":"M1 Манипуляции с кровью","M2 Kimyoviy manipulyatsiya":"M2 Химические манипуляции","M3 Gen dopingi":"M3 Генный допинг",
"📱 Mobil qurilmada to'liq qulay ko'rinish":"📱 Мобильный вид",
"Barça kategoriyalar":"Все категории","Modda nomi":"Название вещества","Misollar":"Примеры","Ta’siri":"Действие","Xavf darajasi":"Уровень риска",
"Özbekistonda birinçi":"Впервые в Узбекистане","AI Dori Tekşirgiç":"ИИ-проверка лекарств",
"Istalgan dori, qöşimça yoki mahsulot nomini yozing — AI Dori Tekşirgiç WADA 2026 qoidalari asosida javob beradi":"Введите название любого лекарства, добавки или продукта — ИИ-проверка ответит по правилам WADA 2026",
"🤖 AI Tekşirgiç":"🤖 ИИ-проверка","📋 Tezkor Qidiruv":"📋 Быстрый поиск","🤖 AI Tekşir":"🤖 Проверить","🔍 Qidiriş":"🔍 Поиск",
"Topilmadi — AI Tekşirgiçdan foydalaning":"Не найдено — воспользуйтесь ИИ-проверкой",
"Mening Progress Dashboard":"Мой дашборд прогресса","Test natijalarim, özlaştiriş tasdiqnomalari, reyting":"Мои результаты, подтверждения освоения, рейтинг",
"📊 Şaxsiy Natijalar":"📊 Личные результаты","Test topşirgan bölsangiz — natijalaringiz şu yerda saqlanadi":"Если вы сдавали тест — результаты сохраняются здесь",
"📈 Modul Natijalari":"📈 Результаты модулей","🏆 Özlaştirilgan modullar":"🏆 Освоенные модули","🏅 Top Natijalar":"🏅 Лучшие результаты",
"Hali heç qanday test topşirilmagan.":"Пока ни один тест не сдан.","Yuqoridagi modullardan birini tanlang.":"Выберите один из модулей выше.",
"75% dan yuqori natijada Özlaştirildi tasdiqnomasi beriladi":"Подтверждение освоения выдаётся при результате выше 75%",
"Test topşiring va reytingda körining!":"Сдайте тест и попадите в рейтинг!",
"🎯 Interaktiv Trening":"🎯 Интерактивный тренинг","Real Hayot Ssenarilari":"Сценарии из реальной жизни",
"Haqiqiy vaziyatda nima qilardingiz? Tanlang va oqibatini köring":"Что бы вы сделали в реальной ситуации? Выберите и увидите последствия",
"🎯 Toza Sport Tarğiboti":"🎯 Пропаганда чистого спорта","Dopingga Qarşi Kuraşiş va Öqitiş":"Борьба с допингом и обучение",
"Xalqaro tajribalar, öqitiş metodikasi, tarğibot va amaliy dasturlar":"Международный опыт, методика обучения, пропаганда и практические программы",
"Dunyo antidoping agentliklari":"Антидопинговых агентств мира","Yillik testlar (Özbekiston)":"Тестов в год (Узбекистан)","Play True kuni":"День Play True","2024 toza natija foizi":"Чистых результатов (2024)",
"Halollik":"Честность","Sun’iy yordamsiz, raqibga hurmat.":"Без искусственной помощи, уважение к сопернику.",
"Salomatlik":"Здоровье","Tanangiz — asosiy kapital. Doping uni buzadi.":"Ваше тело — главный капитал. Допинг его разрушает.",
"Javobgarlik":"Ответственность","Strict Liability — organizmingizda topilgan har qanday modda uçun şaxsan javobgarsiz.":"Strict Liability — вы лично отвечаете за любое вещество, найденное в организме.",
"❓ Köp Beriladigan Savollar":"❓ Часто задаваемые вопросы","Antidoping böyiça FAQ":"FAQ по антидопингу",
"14 ta savol-javob — bosib oçing":"14 вопросов и ответов — нажмите, чтобы открыть",
"Rasmiy Resurslar":"Официальные ресурсы","WADA, UzNADO, Institut va boşqa rasmiy platformalar":"WADA, UzNADO, институт и другие официальные платформы",
"© 2026 · Antidoping Kompetensiyasi Ta’lim Portali · PhD Ilmiy Tadqiqot · sportedu.uz":"© 2026 · Образовательный портал антидопинговой компетентности · Научное исследование PhD · sportedu.uz",
"📝 Rahbarlar testi — 20 savol":"📝 Тест для руководителей — 20 вопросов",
"📝 Murabbiylar testi — 20 savol":"📝 Тест для тренеров — 20 вопросов",
"📝 Metodistlar testi — 20 savol":"📝 Тест для методистов — 20 вопросов",
"📝 Sportçilar testi — 20 savol":"📝 Тест для спортсменов — 20 вопросов",
"@antidopi kanali (ixtiyoriy)":"Канал @antidopi (по желанию)",
"Tasdiqnomani yuklab olish yoki kanalga joylashni o‘zingiz tanlaysiz.":"Вы сами решаете, скачать подтверждение или поделиться им в канале.",
"📢 Kanalga ötiş →":"📢 Перейти в канал →",
"Ma’lumotlaringizni kiriting":"Введите ваши данные",
"🚀 Testni boşlaş":"🚀 Начать тест","✅ Natijani köriş":"✅ Показать результат","🔄 Qayta boşlaş":"🔄 Начать заново",
"Rahbarlar uçun modul":"Модуль для руководителей","Taşkil etiş, nazorat, byudjet, siyosat":"Организация, контроль, бюджет, политика",
"Murabbiylar uçun modul":"Модуль для тренеров","Maşğulot, ovqat, salomatlik, javobgarlik":"Тренировки, питание, здоровье, ответственность",
"Metodistlar uçun modul":"Модуль для методистов","WADA hujjatlari, ADAMS, SMS, federatsiyalar":"Документы WADA, ADAMS, SMS, федерации",
"Sportçilar uçun modul":"Модуль для спортсменов","Toza sport, BAD, TUE, javobgarlik, doping-kontrol":"Чистый спорт, БАД, TUE, ответственность, допинг-контроль",
"📚 Mavzular":"📚 Темы","✅ Oylik checklist":"✅ Месячный чек-лист","📝 Test (20)":"📝 Тест (20)",
"Oskar sovrindori va e’tirof etilgan filmlar — pedagogik tahlil":"Оскароносные и признанные фильмы — педагогический анализ",
"Klinik Holatlar (Case Studies)":"Клинические случаи (Case Studies)","Haqiqiy doping voqealari asosida — xato va töğri yöl":"На основе реальных допинг-случаев — ошибки и верный путь",
"Antidoping Luğati":"Антидопинговый словарь","WADA atamalarining özbekça izohli luğati — 35+ atama":"Толковый словарь терминов WADA — 35+ терминов"
,"🧪 WADA":"🧪 WADA","🏅 Toza Sport":"🏅 Чистый спорт","❓ FAQ":"❓ FAQ"

,"🎓 PhD Ilmiy Tadqiqot Loyihasi · doping.uz · sportedu.uz":"🎓 Научно-исследовательский проект PhD · doping.uz · sportedu.uz"
,"Muallif · Jismoniy tarbiya va sport böyiça mutaxassislarni qayta tayyorlaş va malakasini oşiriş instituti · PhD tadqiqotçi":"Автор · Институт переподготовки и повышения квалификации специалистов по ФКиС · PhD-исследователь"
,"Saydaliyev Muhammad Sodiq Möminjon öğli":"Сайдалиев Мухаммад Содик Муминжон угли"
,"Jismoniy tarbiya va sport böyiça mutaxassislarni qayta tayyorlaş va malakasini oşiriş instituti (PhD tadqiqotçi Saydaliyev M.S.) tomonidan sportçilar, murabbiylar va mutaxassislarning malakasini oşiriş hamda bilmasdan dopingga tuşib qolişning oldini oliş maqsadida yaratilgan milliy antidoping ta’lim portali.":"Национальный антидопинговый образовательный портал, созданный Институтом переподготовки и повышения квалификации специалистов по физической культуре и спорту (PhD-исследователь Сайдалиев М.С.) для повышения квалификации и профилактики непреднамеренного допинга."
,"Antidoping audio darslari":"Антидопинговые аудиоуроки"
,"Sportçilar va tinglovçilar uçun 13 ta audio dars. Tinglang, töliq matnini öqing va Word shaklida yuklab oling.":"13 аудиоуроков для спортсменов и слушателей. Слушайте, читайте полный текст и скачивайте в Word."
,"🎙 13 ta audio":"🎙 13 аудио"
,"📄 Word matn":"📄 Текст Word"
,"13 ta audio maşğulot · tinglaş va mustaqil örganiş":"13 аудиозанятий · прослушивание и самообучение"
,"Tinglaş uçun darsni tanlang":"Выберите урок для прослушивания"
,"Tinglaş tezligi":"Скорость воспроизведения"
,"Natijalarni yuklab oliş (CSV)":"Скачать результаты (CSV)"
,"📥 Natijalarni yuklab oliş (CSV)":"📥 Скачать результаты (CSV)"
,"© 2026 · Doping.uz — Antidoping Ta’lim Portali · Muallif: Saydaliyev Muhammad Sodiq Möminjon öğli (Malaka oşiriş instituti, PhD tadqiqotçi)":"© 2026 · Doping.uz — Антидопинговый портал · Автор: Сайдалиев М.С. (Институт повышения квалификации, PhD-исследователь)"
,"Sportçilar va murabbiylar malakasini oşiriş, dopingga tuşib qolişining oldini oliş böyiça milliy ta’lim tizimi":"Национальная система обучения спортсменов и тренеров по профилактике допинга"

};

const HTML_SWAP_LIST = [
[".hero h1","Антидопинговая <em>Образовательная</em> Платформа"],
[".hero-lead-text","Для честного спорта, чистой конкуренции и здорового поколения — 4 целевые аудитории, 64 темы и национальная система подтверждения освоения."],
["#wada-sec .section-sub","Примеры из списка WADA. S0–S5 и M1–M3 запрещены всегда, S6–S9 в соревновательный период. P1 относится к отдельным видам спорта. Сверьте исключения с официальным списком."],
["#rahbar-reg div[style*='border-radius:8px']","Тест можно пройти без имени. Для именного подтверждения нужно указать имя и набрать не менее 75%. Баллы сохраняются на устройстве без имени."],
["#murabbiy-reg div[style*='border-radius:8px']","Тест можно пройти без имени. Для именного подтверждения нужно указать имя и набрать не менее 75%. Баллы сохраняются на устройстве без имени."],
["#metodist-reg div[style*='border-radius:8px']","Тест можно пройти без имени. Для именного подтверждения нужно указать имя и набрать не менее 75%. Баллы сохраняются на устройстве без имени."],
["#sportchi-reg div[style*='border-radius:8px']","Тест можно пройти без имени. Для именного подтверждения нужно указать имя и набрать не менее 75%. Баллы сохраняются на устройстве без имени."]
];


const PH_I18N = [
["wada-search","Поиск вещества..."],
["drug-input","Введите название лекарства..."],
["ai-drug-input","Например: Ибупрофен, Сальбутамол, Витамин C..."],
["faq-search","Поиск вопроса..."],
["gloss-search","Поиск термина..."],
["rahbar-ism","Имя и фамилия (например: Алишер Каримов)"],
["rahbar-tashkilot","Организация / институт"],
["murabbiy-ism","Имя и фамилия"],
["murabbiy-tashkilot","Организация / вид спорта"],
["metodist-ism","Имя и фамилия"],
["metodist-tashkilot","Организация / федерация"],
["sportchi-ism","Имя и фамилия"],
["sportchi-tashkilot","Вид спорта / организация"]
];


window.scenariosRu=[
  {id:'dco',icon:'👮',title:'Пришёл DCO!',desc:'После соревнования вас остановил офицер допинг-контроля.',color:'#dc2626',bg:'#fef2f2',
   choices:[
    {text:'Проверю удостоверение и позову методиста',correct:true,result:'✅ ВЕРНО! Проверка ID и полномочий DCO — первый шаг. Когда придёт методист, спокойно сдаёте пробу. Это правильная процедура по ст. 2.3 Кодекса.'},
    {text:'Мне нужно отдохнуть, пусть придёт завтра',correct:false,result:'❌ ОШИБКА! Отказ = ADRV 2.3 = дисквалификация до 4 лет. «Хочу отдохнуть» — не является уважительной причиной.'},
    {text:'Откажусь и уйду',correct:false,result:'❌ ОЧЕНЬ ОПАСНО! Это одно из самых тяжких нарушений по ст. 2.3 Кодекса — бан до 4 лет. Никогда не спорьте с DCO.'}
   ]},
  {id:'bad',icon:'💊',title:'Друг предложил БАД',desc:'Перед соревнованием друг предложил «100% натуральную, безопасную» протеиновую добавку.',color:'#d97706',bg:'#fffbeb',
   choices:[
    {text:'Спасибо, но пусть покажет сертификат, потом спрошу координатора',correct:true,result:'✅ ВЕРНО! Перед приёмом любой добавки: сертификат Informed Sport/NSF + одобрение координатора. Слово «натуральный» — не гарантия.'},
    {text:'Говорит «натуральный» — попробую',correct:false,result:'❌ ОШИБКА! В 12-25% несертифицированных БАД найдены следы запрещённых веществ. Надпись «натуральный» ничего не гарантирует.'},
    {text:'Выпью после соревнования',correct:false,result:'⚠️ НЕВЕРНО! Запрещённые вещества запрещены и вне соревнований (M1, S1, S2 и др.). После соревнования тоже опасно.'}
   ]},
  {id:'gripp',icon:'🤧',title:'Заболели перед стартом',desc:'За 2 дня до соревнования признаки гриппа. Врач выписал незнакомое лекарство.',color:'#2563eb',bg:'#eff6ff',
   choices:[
    {text:'Проверю действующее вещество в списке WADA, потом приму',correct:true,result:'✅ ВЕРНО! Для любого лекарства: (1) определить действующие вещества, (2) проверить в Prohibited List WADA, (3) если запрещено — просить замену или TUE. Рецепт — не защита!'},
    {text:'Врач выписал — надёжно, приму',correct:false,result:'❌ ОШИБКА! Во многих лекарствах от простуды есть псевдоэфедрин — стимулятор S6. «Врач выписал» — не оправдание для WADA. Действует Strict Liability.'},
    {text:'Ничего не приму и поеду на соревнование',correct:true,result:'✅ ХОРОШО! Если не нашли безопасное лекарство — ехать без препаратов безопаснее. Посоветуйтесь с координатором.'}
   ]},
  {id:'whereabouts',icon:'📍',title:'Whereabouts: адрес изменился!',desc:'Переехали в другой отель, но в ADAMS остался старый адрес.',color:'#7c3aed',bg:'#f5f3ff',
   choices:[
    {text:'Срочно обновлю адрес в ADAMS и сообщу координатору',correct:true,result:'✅ ВЕРНО! Своевременное обновление данных Whereabouts обязательно. Ошибка адреса ведёт к пропуску теста (Missed Test).'},
    {text:'Один раз ничего страшного, потом исправлю',correct:false,result:'❌ ОШИБКА! 3 нарушения Whereabouts за 12 месяцев (ст. 2.4 Кодекса) = дисквалификация до 2 лет!'},
    {text:'Выключу телефон, чтобы проверяющий не дозвонился',correct:false,result:'❌ ОЧЕНЬ ОПАСНО! Выключение телефона расценивается как умышленное уклонение от допинг-контроля.'}
   ]},
  {id:'murabbiy',icon:'🤫',title:'Тренер дал белую таблетку',desc:'Тренер протянул таблетку без упаковки: «Быстро снимет усталость, все пьют, пей!».',color:'#b91c1c',bg:'#fef2f2',
   choices:[
    {text:'Вежливо откажусь, пока не проверит врач',correct:true,result:'✅ ВЕРНО! По принципу Strict Liability (ст. 2.1) только спортсмен несёт ответственность за всё, что найдено в его организме. Приказ тренера — не оправдание.'},
    {text:'Тренер опытный, доверюсь и выпью',correct:false,result:'❌ ОШИБКА! В случае положительной пробы бан получит в первую очередь спортсмен. Безымянная таблетка — смертельная ловушка!'},
    {text:'Выпью половинку, чтобы доза была меньше',correct:false,result:'❌ ОШИБКА! Даже микрограммы запрещённого вещества обнаруживаются в лаборатории.'}
   ]},
  {id:'kapelnitsa',icon:'💉',title:'Капельница от усталости (IV)',desc:'В клинике предложили прокапать физраствор с витаминами (250 мл).',color:'#059669',bg:'#ecfdf5',
   choices:[
    {text:'Откажусь: в/в инфузии более 100 мл за 12 часов — запрещённый метод M2',correct:true,result:'✅ ВЕРНО! По ст. M2.2 WADA внутривенные инфузии более 100 мл за 12 часов вне стационара запрещены, даже если сам раствор разрешён!'},
    {text:'Если там только витамины и соль — соглашусь',correct:false,result:'❌ ОШИБКА! Даже если вещество разрешено, сам метод (объём инфузии > 100 мл) является нарушением (M2.2).'},
    {text:'Капать вне соревнований можно, поэтому соглашусь',correct:false,result:'⚠️ НЕВЕРНО! Запрещённые методы M2 запрещены как в соревновательный, так и во внесоревновательный период!'}
   ]},
  {id:'malham',icon:'🩹',title:'Мазь для заживления ран',desc:'Хотите нанести заживляющую мазь (например, Трофодермин) на ссадину.',color:'#db2777',bg:'#fdf2f8',
   choices:[
    {text:'Изучу состав: если есть клостебол (стероид) — откажусь',correct:true,result:'✅ ВЕРНО! В таких мазях содержится клостебол (S1 анаболик). Он всасывается через кожу и даёт положительный тест (кейсы Янника Синнера и Терезы Йохауг).'},
    {text:'Это мазь для кожи, в мочу не попадёт — намажу',correct:false,result:'❌ ОШИБКА! Стероиды через кожу попадают в кровь и мочу, определяясь в пикограммах.'},
    {text:'Намажу и смою через 5 минут',correct:false,result:'❌ ОШИБКА! Вещество впитывается моментально, смывание не поможет.'}
   ]},
  {id:'analog',icon:'🌍',title:'За рубежом закончилось лекарство',desc:'Фармацевт предложил аналог: «Это то же самое, просто название другое».',color:'#0284c7',bg:'#f0f9ff',
   choices:[
    {text:'Проверю МНН (активное вещество) в Global DRO перед покупкой',correct:true,result:'✅ ВЕРНО! В разных странах под схожими торговыми названиями могут быть разные вещества. Проверять нужно только МНН.'},
    {text:'Фармацевт — специалист, доверюсь ему',correct:false,result:'❌ ОШИБКА! Обычный фармацевт не знает антидопинговых требований WADA.'},
    {text:'Если упаковка и цвет похожи — куплю',correct:false,result:'❌ ОШИБКА! Внешнее сходство не гарантирует безопасность состава.'}
   ]},
  {id:'qochish',icon:'🏃',title:'Предложение сбежать от контроля',desc:'Вечером сокомандник зовёт: «Завтра контроль, давай уедем из отеля!».',color:'#475569',bg:'#f8fafc',
   choices:[
    {text:'Откажусь и останусь: чистый спортсмен не бежит от теста',correct:true,result:'✅ ВЕРНО! Уклонение или побег от контроля (ст. 2.3 Кодекса) приравнивается к 4 годам дисквалификации.'},
    {text:'Уеду с ним на один день за город',correct:false,result:'❌ РОКОВАЯ ОШИБКА! Побег расценивается как умышленное грубое нарушение.'},
    {text:'Помогу другу незаметно скрыться',correct:false,result:'❌ ОЧЕНЬ ОПАСНО! Пособничество (ст. 2.9 Соучастие) наказывается столь же сурово.'}
   ]},
  {id:'tue',icon:'🫁',title:'Приступ астмы и TUE (исключение)',desc:'На тренировке сильный приступ удушья. Врач дал ингалятор (сальбутамол), но TUE ещё не оформлен.',color:'#0891b2',bg:'#ecfeff',
   choices:[
    {text:'Приму помощь, сохраню документы и уточню необходимость ТИ',correct:true,result:'✅ Верно. Не откладывайте помощь. Сверьте условия WADA для ингаляционного сальбутамола. При необходимости уточните порядок подачи на ретроактивное ТИ.'},
    {text:'Откажусь от лекарства из-за отсутствия TUE и буду терпеть удушье',correct:false,result:'❌ ОШИБКА! Ни в коем случае не рискуйте жизнью! Спортивные правила не стоят выше жизни человека. Скорая помощь оказывается немедленно.'},
    {text:'Воспользуюсь ингалятором, а на допинг-контроле скрою этот факт',correct:false,result:'❌ ОЧЕНЬ ОПАСНО! Сокрытие факта приёма — прямое нарушение. В протокол допинг-контроля обязательно вносятся все принятые препараты.'}
   ]},
  {id:'gosht',icon:'🥩',title:'Мясо за рубежом (кленбутерол)',desc:'На сборах в Латинской Америке или Азии. В уличном кафе предлагают блюдо из говядины.',color:'#ea580c',bg:'#fff7ed',
   choices:[
    {text:'Не буду есть подозрительное мясо, выберу проверенное питание в отеле или от повара команды',correct:true,result:'✅ ВЕРНО! В ряде стран в животноводстве нелегально применяют кленбутерол, и через мясо спортсмен может неумышленно получить положительную допинг-пробу.'},
    {text:'Мясо — это просто еда, допинга там быть не может, съем',correct:false,result:'❌ ОШИБКА! В истории спорта сотни атлетов становились жертвами загрязнённого кленбутеролом мяса.'},
    {text:'Съем только хорошо прожаренное — огонь уничтожит допинг',correct:false,result:'❌ ОШИБКА! Термическая обработка не разрушает молекулу кленбутерола, она сохраняется в тканях.'}
   ]},
  {id:'xabarnoma',icon:'📩',title:'Уведомление о положительной пробе',desc:'Пришло официальное письмо: в пробе «А» обнаружен запрещённый метаболит. Вы уверены, что не принимали его умышленно!',color:'#991b1b',bg:'#fef2f2',
   choices:[
    {text:'В срок (10 дней) потребую вскрытия пробы «Б» и с адвокатом соберу все доказательства',correct:true,result:'✅ ВЕРНО! Это фундаментальное право спортсмена. Нужно уложиться в сроки, потребовать анализ пробы «Б» и собрать чеки, упаковки и медицинские записи.'},
    {text:'Не буду отвечать, пусть сами поймут ошибку и закроют дело',correct:false,result:'❌ РОКОВАЯ ОШИБКА! Игнорирование письма приравнивается к признанию вины и влечёт максимальную дисквалификацию (4 года).'},
    {text:'Опубликую видео в соцсетях с обвинениями лаборатории во лжи',correct:false,result:'❌ ЭМОЦИОНАЛЬНАЯ ОШИБКА! Публичные скандалы разрушают юридическую защиту и нарушают правила конфиденциальности.'}
   ]}
];
