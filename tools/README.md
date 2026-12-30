# Doping.uz saytini yangilash

Sayt oddiy HTML, CSS va JavaScript fayllaridan ishlaydi. Kodni o‘zgartirganda quyidagi sinovlarni loyiha ildizida ishga tushiring.

```sh
node tools/test-drug-search.cjs
node tools/refresh-integrity.cjs
node tools/refresh-integrity.cjs --check
node tools/test-release.cjs
```

O‘zgargan fayl manzillaridagi versiyalarni sahifa, skript va `sw.js` ichida moslang. Ikkinchi buyruq dori kataloglari va dars matnlari, skriptlar, CSS, sahifa va oflayn nusxa uchun nazorat qiymatlarini yangilaydi. Kesh nomi avtomatik belgilanadi. Keyingi ikki buyruq fayllarni o‘zgartirmasdan tekshiradi. O‘zgargan fayllarni birga chiqaring va LF satr yakunlarini saqlang.

## Dori tekshiruvi

RxNorm nomlarni topishga yordam beradi. `tools/build-rxnorm-index.ps1` PowerShell orqali [NLM ma’lumotnomasini](https://lhncbc.nlm.nih.gov/RxNav/APIs/RxNormAPIs.html) qayta yig‘adi. Dori nomi topilsa ham, tarkibi va sportdagi maqomi alohida tekshiriladi. Mahalliy mahsulotlar uchun ishlab chiqaruvchi, shakl, sana va rasmiy manba saqlanadi.

Yil almashishidan oldin [WADA ro‘yxati](https://www.wada-ama.org/en/prohibited-list) bilan qoidalarni bandma-band tekshiring. Har yilga tegishli farqlar bo‘lsa, ularni amal qilish davri bo‘yicha ajrating. Mavjud qidiruv faqat tanlangan misollarni qamraydi. Yangi yil uchun faqat havola qo‘shish yetarli emas. Mutaxassis tasdig‘idan so‘ng jadval, o‘quv matni, test va qidiruv natijasini ikkala tilda tekshiring.

## Maxfiylik sinovi

Chrome bilan `node tools/test-browser-privacy.cjs` orqali orqaga qaytishda qidiruv maydonlari tozalanishini, natijalarni o‘chirish, tashqi so‘rovlar va dars matnlarining oflayn ishlashini tekshiring.

- Misol sifatida xayoliy ism ishlating. Haqiqiy xabar jo‘natmaslik uchun sinovda tashqi xizmatlarni mahalliy javob bilan almashtiring.
- Rozilik berilmasa, yangi test natijasi ismsiz saqlanishini va Telegram so‘rovi ketmasligini tekshiring.
- Administratorga ma’lumot berish va kanalga joylash alohida tanlovdir. Kanalga joylash tasdiqlanmasa, rasm yuborilmasin.
- Tashrif hisoblagichi uchun rozilik berilmasa, analitika yuklanmasin. Qidiruv matnini URL, analitika yoki brauzer xotirasiga qo‘shmang.
- Dori tekshiruvidan so‘ng tarmoqni uzib, sahifani qayta oching. Qidiruv bazasi oldin yuklanganida ishlashini tekshiring.

Mahalliy shriftlar Fontsource orqali olingan Inter va Space Grotesk oilalaridir. Latin Extended qismlarida sayt ishlatadigan belgilar saqlandi. Litsenziyalar `assets/fonts` ichida.

## O‘zbekistondagi dorilar katalogi

`js/local-products.json` faylidagi yangi yozuvlar [Jurabek Laboratories](https://jurabek.uz/), [KRKA O‘zbekiston](https://www.krka.uz/ru/produkciya/) va [NIKA PHARM](https://nikapharm.uz/products) yo‘riqnomalari va mahsulot sahifalariga tayanadi. Har bir yozuvda bevosita manba havolasi bor. Katalog mahsulotning hozirda sotuvda ekanini yoki ro‘yxatdan o‘tganini tasdiqlamaydi.

1. Manbada savdo nomi, ishlab chiqaruvchi, shakl, faol moddalarning to‘liq ro‘yxati va miqdor birligini tekshiring. Turli dozalar yoki shakllar alohida yoziladi. `source` va manba ko‘rilgan `checked` sanasini kiriting. Oldingi arxiv yozuvlari alohida belgilanadi.
2. `ingredients` ichidagi xalqaro nomlar `substances` lug‘atida ikkala tilda bo‘lsin. `amounts` tartibi faol moddalar tartibiga mos bo‘lishi shart. Dozani manbadan to‘liq aniqlab bo‘lmasa, `amounts` bo‘sh qoladi. Boshqa ishlab chiqaruvchining dozasini ishlatmang.
3. `name` va `ru` yordamida har bir variantni yakka tanlash mumkin bo‘lsin. Bir oiladagi barcha variantlarga umumiy nomni `aliases` orqali qo‘shing. Birgina natija bo‘lsa ham tanlov talab qilinadigan umumiy nomlar `choose` ichida qayd etiladi. Taxminiy moslik sportdagi maqomni aniqlamaydi.
4. `route` belgisi yo‘riqnomaga bog‘liq. Inyeksiya, og‘iz orqali qabul, vena ichiga yuborish va nebulayzer uchun qoidalarni alohida tekshiring. `phosphate` deksametazon fosfatining inyeksiya shakli uchun ishlatiladi. Miqdorlar tarkibni aniqlash uchun beriladi.
5. [WADA 2026](https://www.wada-ama.org/sites/default/files/2025-09/2026list_en_final_clean_september_2025.pdf) va [WADA 2027](https://www.wada-ama.org/sites/default/files/2026-09/2027list_en_final_clean_26_august_2026_2.pdf) hujjatlarida S3, S5, M2.2, S6, S9 va P1 bandlari 9, 12, 13, 16, 19 va 20-betlarda berilgan. Nebulayzer uchun [WADAning astma bo‘yicha qo‘llanmasi](https://www.wada-ama.org/sites/default/files/resources/files/tue_physician_guidelines_asthma_final_november_2021.pdf) ham tekshiriladi. Manba yoki qoida yetishmasa, ruxsat xulosasi berilmaydi.

Sinovda ikkala tilda barcha variantlar, o‘nli vergul, o‘xshash nom, ko‘p komponentli mahsulot, birgalikda qidirish, qoida kiritilmagan yil va katalog yuklanmay qolishi tekshiriladi. Mobil brauzerda ikki qidiruv oynasini sinang. Bir nechta mahsulot orasidan variant tanlanganda boshqa nomlar saqlansin.

## Musobaqa rejasi

`/#musobaqa` orqali ochiladi. Reja uchun `doping.competition.v1` kaliti faqat shu brauzerda sanani, qurilma vaqti bo‘yicha startni, sport kodini va belgilangan bandlarni saqlaydi. Ism, dori nomi va tibbiy hujjat kiritilmaydi. Sana yoki vaqt mintaqasi o‘zgarganda start vaqtini tekshiring. Tozalash faqat shu rejaning ma’lumotlarini o‘chiradi.

`js/competition.js` dagi P1 sport turlari va davrlarini yangi yil qo‘shishdan oldin WADA ro‘yxatining P1 bandi bilan solishtiring. Agar biror sport turi yoki taqiq davri o‘zgarsa, uni yilga qarab alohida ko‘rsating. Qoidasi yo‘q yil uchun avtomatik xulosa berilmaydi. [WADAning TUE yo‘riqnomasi](https://www.wada-ama.org/en/athletes-support-personnel/therapeutic-use-exemptions-tues) asosidagi 30 kunlik eslatma faqat musobaqada taqiqlangan modda uchun mo‘ljallangan. Taymer musobaqa davrining huquqiy chegarasini aniqlamaydi.

Avtomatik sinov uchun Chrome va `playwright-core` kerak. Loyiha ildizida mahalliy serverni `python -m http.server 4812 --bind 127.0.0.1` bilan ishga tushiring. Ikkinchi terminalda `node tools/test-competition.cjs` buyrug‘ini bajaring. Sinov alohida brauzer profilida vaqt, sport turlari, P1, TUE eslatmasi, oflayn saqlash va o‘chirishni tekshiradi.

## Sahifani bosqichma-bosqich yuklash va dozali qidiruv

Test savollari (`js/quiz.js`) va reja oynasi (`js/competition.js`) foydalanuvchi tegishli bo‘limni ochganda yuklanadi. Har birini oflayn ishlatish uchun avval internet bilan ochish kerak. Ularni o‘zgartirganda `js/app.js` va `sw.js` dagi fayl versiyalarini va sahifadagi tegishli versiyalarni birga yangilang. `node tools/refresh-integrity.cjs` sahifa va kech yuklanadigan skriptlarning nazorat qiymatlarini yangilaydi.

Avval qadoqdagi to‘liq nom va konsentratsiya tekshiriladi. Aniq qadoq topilmasa, qidiruv faqat tanilgan miqdor va o‘lchov birligini nomdan ajratadi. Foydalanuvchi kiritgan miqdor tasdiqlangan mahsulot yoki foydalanish uchun ruxsat hisoblanmaydi. Boshqa kuchdagi mahsulot avtomatik tanlanmaydi. WADA qoidalari mavjud bazadan olinadi.

`node tools/test-drug-search.cjs` nomlar, dozalar, qo‘shma so‘rovlar va xato yozuvlarni sinaydi. `node tools/test-on-demand.cjs` uchun yuqoridagi Chrome sinovi muhitidan foydalaning. U dastlabki yuklanish, 4 ta test moduli, musobaqa rejasi, ikki qidiruv oynasi va oflayn ishlashni tekshiradi.

## WADA jadvali va ikkala dori qidiruvi

Uchala maydon ham `NXSearch.run` natijasini ko‘rsatadi. Jadvaldagi guruhlar va misollar ma’lumot uchun berilgan. Dori maqomini aniqlash uchun guruh matnidan qisman moslik olinmaydi. Bo‘sh WADA qidiruvida odatdagi jadval turadi. Guruh tanlansa jadvaldagi qidiruv tozalanadi, yangi nom kiritilganda barcha guruhlar tekshiriladi. Uch maydon mustaqil, bittasidagi so‘rov boshqasiga yozilmaydi.

Rasmiy hujjatlar — [WADA 2026](https://www.wada-ama.org/sites/default/files/2025-09/2026list_en_final_clean_september_2025.pdf) va [WADA 2027](https://www.wada-ama.org/sites/default/files/2026-09/2027list_en_final_clean_26_august_2026_2.pdf). S1 va S2 misollari 5–8-betlarda, S4 misollari 10–11-betlarda, S8 18-betda. Nomlarning yozilishini tekshirish uchun [somatropin](https://www.ema.europa.eu/en/medicines/human/referrals/somatropin), [Hematide](https://pubmed.ncbi.nlm.nih.gov/21816551/), [Turinabol](https://pubmed.ncbi.nlm.nih.gov/29544993/) va [SARM](https://pubmed.ncbi.nlm.nih.gov/31734960/) manbalari ham ishlatildi.

`node tools/test-shared-search.cjs` mahalliy Chrome sinovida uchala maydonning natija matni, manbalari va variantlarini solishtiradi. 320, 360 va 1280 piksel, UZ va RU, katalog yuklanishi, bir nechta dori, filtr, xato yozuv, oflayn rejim va tozalash tekshiriladi.
