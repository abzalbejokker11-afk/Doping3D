# Doping.uz · 30-dekabr 2026

Asosiy versiya — `a0dc5d2`. Özgarişlar alohida Git tarmoğida sinovdan ötdi. Jonli Worker kodi repoda yöq edi. Bu yerda taklif qilingan Worker uni almaştirişi mumkin. Amaldagi xizmatni panelda tekşirmasdan uning himoyasi haqida xulosa çiqarib bölmaydi.

## Relizda nimalar özgardi

| Bölim | Bajarilgan iş | Tekşiriş |
|---|---|---|
| V1 | Worker faqat ADMIN’ga matn va alohida yoqilsa CHANNEL’ga rasm qabul qiladi. Haqiqiy ID va bot kaliti serverda. Hajm, Turnstile, domen va tezlik çeklovlari bor. | [Örnatiş tartibi va çeklovlar](../worker/README.md). 7 ta sinov manba va yiğilgan paketda ötdi. |
| V2 | Mobil tugmalar, matn, NLM ogohlantirişi, qisqa qidiruv namunasi, savol va luğat maydonlari yorliqlari yangilandi. Suzuvçi tugma telefonda yaşirildi. | Chrome’da 320, 360, 390, 430 px. UZ va RU, yoruğ va qoronği rejim. 16 holatda gorizontal taşiş, 12 px dan kiçik matn yoki 44 × 44 px dan kiçik faol maydon topilmadi. Katakçaning bosiladigan yorliği hisobga olindi. NLM kontrasti 13,68 ga 1. |
| V3 | [16 ta qadoq va manbalar](mahsulotlar.md) qöşildi. Sitramon uçun 4 ta, Trimol uçun 2 ta variant bor. Noma’lum tarkibga ruxsat berilmaydi. | Nomni kiriting, qadoqni tanlang, miqdor va işlab çiqaruvçini reyestr bilan soliştiring. Sudafed uçun mahalliy formula tasdiqlanmadi. |
| V4 | AI dastlab öçirilgan. U yoqilganda, faqat mahalliy moslik topilmagan va nom filtrlardan ötgan holatda rozilik söraladi. Qadoq tasdiqlansa, tekşiruvni mahalliy baza bajaradi. | [30 nomli jadval](sinov-30.md). 24 holatda AI’ga murojaat qilinmadi. 6 holatda sinov modeli böş javob berdi. Jonli model sifati baholanmadi. |
| V5 | Serverda baholaş va tekşiriladigan sertifikat rejasi quyida. | Hozirgi tasdiqnoma brauzerda yaratiladi. Uni server tasdiqlamaydi. |
| V6 | UzNADA va RUSADA nomlari, 2018-yil, dori bölimi nomi, özbekça matnlar va atamalar birxillaştirildi. | Dori va savollar qidiruvida `ş/ç/ö/ğ` hamda `sh/ch/o‘/g‘` taniladi. Fayl nomlari, URL, savdo nomlari va taşqi hujjatlar asl şaklida qoldi. |
| V7 | Katalog endi sahifani aylantirganda yuklanmaydi. | Dori maydoniga kirilgunça yoki qidiruv boşlangunça RxNorm va mahalliy katalog uçun tarmoq sörovi yöq. Birinçi foydalanişdan keyin oflayn sinov ötdi. |

## V5. Test va tasdiqnoma rejasi

1. **Maşq va yakuniy testni ajratiş.** Hozirgi oflayn savollar maşq uçun qolsin. Yakuniy sinov uçun alohida savollar banki kerak. Töğri javoblar ommaviy Git, statik fayl, API javobi va keşga tuşmasin. Savollar versiyasi va ikkala tildagi variantlar bir xil identifikatorga boğlansin.
2. **Urinişni oçiş.** `POST /exam/start` rol va tilni tekşiradi. Server tasodifiy uriniş identifikatori, savol va variant tartibini, amal qiliş vaqtini belgilaydi. Brauzerga savol matni va variant ID’lari beriladi. Şaxsni tasdiqlaş talab etilsa, muassasa akkaunti orqali alohida kiriş kerak. Turnstile odamning kimligini aniqlamaydi.
3. **Baholaş.** `POST /exam/submit` uriniş ID va tanlangan variant ID’larini oladi. Bitta tranzaksiyada muddati, savollar töliqligi, begona yoki takroriy variantlar tekşiriladi. Server 20 savoldan kamida 15 tasi töğri bölsa, amaldagi 75% mezoniga köra tasdiqnoma beradi. Bir xil sörov qayta kelsa, avvalgi natija qaytadi. Brauzer yuborgan ball va sana işlatilmaydi.
4. **Tasdiqnoma.** Server tasodifiy 128 bitli ID yaratadi. Bazadagi noyoblik şarti bitta urinişga faqat bitta hujjat beradi. QR kod `/verify/#<id>` ga olib boradi. Tekşiriş sahifasi ID ni POST orqali yuboradi. Javoblar `no-store`, sahifa `noindex` va analitikasiz. Holatlar — amal qiladi, bekor qilingan, topilmadi yoki xizmatga ulanib bölmadi. Oflayn holatda haqiqiylik tasdiqlanmaydi.
5. **Ma’lumot.** Uriniş jadvalida ID, rol, til, test versiyasi, savol ID’lari, boşlaniş va tugaş vaqti saqlanadi. Baholangandan söng xom javoblarni saqlamaslik taklif etiladi. Tasdiqnoma jadvalida ID, uriniş ID, ball, jami savollar, berilgan vaqt, bekor qiliş holati saqlanadi. Faqat rozilik bilan ism va zarur bölsa taşkilot yopiq saqlanadi. Ommaviy sahifada sukut böyiça faqat modul, sana va holat körinadi. Ismga moslikni tekşiriş alohida tasdiqni talab qiladi. Dori nomlari va Telegram ID saqlanmaydi.
6. **Boşqariş.** Yakunlanmagan urinişlarni 24 soatda tozalaş taklif etiladi. Hujjatni saqlaş muddati, rozilikni qaytarib oliş va öçiriş tartibini muassasa va yurist belgilaydi. Bekor qiliş faqat vakolatli administratorga beriladi. Eski lokal ID’lar avtomatik tasdiqlanmaydi. Sinovlar 14/20, 15/20, bir vaqtda ikki yuboriş, uziliş, bekor qiliş va tasodifiy ID’larni qamrasin.

## V7. Uzun sahifani qisqartiriş rejasi

| Tartib | Özgariş | Tekşiriş mezoni |
|---|---|---|
| 1 | Klinik holatlarni `holatlar/` sahifasiga ajratiş. Boş sahifada qisqa mazmun va oddiy havola qoldiriş. | JavaScript öçirilganda ham matn va havolalar oçilsin. Avvalgi içki havolalar va orqaga qaytiş işlasin. |
| 2 | FAQ uçun asosiy savollarni boş sahifada saqlaş, töliq matnni `savollar/` da beriş. FAQPage ma’lumotini faqat körinadigan savollar bilan moslaş. | Savol qidiruvi, tillar, klaviatura va bölimgaça töğridan-töğri ötiş tekşirilsin. |
| 3 | Qöllanmani `qollanma/` va rol bölimlariga ajratiş. Audio va yuklamalarni tanlanganda oçiş. | Har sahifada noyob sarlavha, canonical, tavsif va sitemap yozuvi. Taşqi havolalar asl manbaga borsin. |
| 4 | Yangi HTML va modullarni reliz röyxati, SHA-384 nazorati va service worker’ga kiritiş. Keş nomini fayllardan hosil qiliş. | Asosiy sahifa tarmoqsiz qayta oçilsin. Qöşimça bölim birinçi oçilişdan keyin oflayn işlasin. Oldin oçilmagan bölimga aniq xabar çiqsin. Şaxsiy API sörovlari keşga yozilmasin. |

Har bosqiçda 320–430 px, iş stoli, UZ/RU, ikkita rang rejimi, tarmoqsiz qayta oçiş, eski keşdan yangi versiyaga ötiş va manba yaxlitligini sinaş kerak. Tarmoq hajmi va sahifa uzunligini kontent töliq köringandan keyin soliştiring. Hozirgi `content-visibility` sabab boşlanğiç balandlik yakuniy uzunlikni aks ettirmaydi.

## Matn va manbalar

- [UzNADA haqida](https://gov.uz/oz/uznada/pages/about) va [rasmiy qisqartma](https://gov.uz/oz/uznada/activity_page/uznada) böyiça agentlik 2018-yil 3-yanvardagi PQ-3457 bilan taşkil etilgan. [WADA izohi](https://www.wada-ama.org/sites/default/files/rusadacompliance_qa.pdf) RUSADA nomini tasdiqlaydi.
- «25K+ yillik test», «99.1% toza natija» va «34 WADA laboratoriyasi» uçun saytdagi hudud, yil va mezonga mos rasmiy tasdiq topilmadi. Örniga UzNADA va WADA resurslari berildi. [WADA hisobotlari](https://www.wada-ama.org/sites/default/files/2025-06/2023_anti_doping_testing_figures_en_0.pdf)dagi namuna natijasini toza sportçilar uluşi deb talqin qilib bölmaydi.
- Qöşimçalar böyiça manbasiz «12–25%» örniga [ITA qöllanmasi, 2-bet](https://ita.sport/uploads/2025/12/Supplements_Quick_Guide-2.pdf#page=2) asosida partiyani tekşiriş xavfni kamaytirişi tuşuntirildi. Har bir dars va tibbiy da’voni klinik ekspertizadan ötkaziş bu sinovga kirmagan.

## Qayta sinaş va çiqariş

Loyiha ildizida Node.js 24 bilan quyidagilarni bajaring.

```sh
node tools/refresh-integrity.cjs
node tools/refresh-integrity.cjs --check
node tools/test-release.cjs
node tools/test-drug-search.cjs
node --test worker/test.mjs
```

Chrome va `playwright-core` bilan `node tools/test-remote.cjs --report` sinov javoblarini yaratadi. Sinov vaqtida haqiqiy xizmatlarga ulanmaydi. Qolgan Chrome sinovlari uçun `python -m http.server 4812 --bind 127.0.0.1` ni işga tuşiring va ikkinçi terminalda quyidagilarni bajaring.

```sh
node tools/test-mobile.cjs
node tools/test-browser-privacy.cjs
node tools/test-on-demand.cjs
node tools/test-shared-search.cjs
node tools/test-competition.cjs
```

**Jonli çiqarişgaça.** [Worker sozlamalari](../worker/README.md)ni tekşiring. Bot va AI sukut böyiça öçirilgan. Turnstile va Worker’ni sinov muhitida ulang. Jonli modelni qadoqlardagi haqiqiy tarkib bilan alohida baholang. Haqiqiy iPhone va Android’da saytni sinang. Dori bazasini antidoping mutaxassisi, rozilik matnini yurist körib çiqsin. GitHub, Cloudflare va domen akkauntlarining ikki bosqiçli himoyasi, `main` himoyasi va HTTPS sozlamalari alohida tekşiriladi. Uşbu paket akkaunt sozlamalarini özgartirmaydi.
