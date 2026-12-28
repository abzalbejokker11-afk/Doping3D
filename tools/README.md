# Doping.uz saytini yangilash

Sayt oddiy HTML, CSS va JavaScript fayllaridan ishlaydi. Kodni o‘zgartirganda quyidagi sinovlarni loyiha ildizida ishga tushiring.

```sh
node tools/test-drug-search.cjs
node tools/refresh-integrity.cjs
node tools/refresh-integrity.cjs --check
```

Ikkinchi buyruq mahalliy skriptlar va mavzu sozlamasi uchun nazorat qiymatlarini `index.html` ichida yangilaydi. Yangilangan sahifa va skriptlarni birga chiqaring. GitHub Pages fayllari uchun LF satr yakunlarini saqlang. Skript, CSS yoki ma’lumotlar yangilanganda `sw.js` ichidagi kesh nomini va tegishli fayl manzillaridagi versiyani birga o‘zgartiring.

## Dori tekshiruvi

RxNorm nomlarni topishga yordam beradi. `tools/build-rxnorm-index.ps1` PowerShell orqali [NLM ma’lumotnomasini](https://lhncbc.nlm.nih.gov/RxNav/APIs/RxNormAPIs.html) qayta yig‘adi. Dori nomi topilsa ham, tarkibi va sportdagi maqomi alohida tekshiriladi. Mahalliy mahsulotlar uchun ishlab chiqaruvchi, shakl, sana va rasmiy manba saqlanadi.

Yil almashishidan oldin [WADA ro‘yxati](https://www.wada-ama.org/en/prohibited-list) bilan qoidalarni bandma-band tekshiring. Har yilga tegishli farqlar bo‘lsa, ularni amal qilish davri bo‘yicha ajrating. Mavjud qidiruv faqat tanlangan misollarni qamraydi. Yangi yil uchun faqat havola qo‘shish yetarli emas. Mutaxassis tasdig‘idan so‘ng jadval, o‘quv matni, test va qidiruv natijasini ikkala tilda tekshiring.

## Maxfiylik sinovi

- Misol sifatida xayoliy ism ishlating. Haqiqiy xabar jo‘natmaslik uchun sinovda tashqi xizmatlarni mahalliy javob bilan almashtiring.
- Rozilik berilmasa, yangi test natijasi ismsiz saqlanishini va Telegram so‘rovi ketmasligini tekshiring.
- Administratorga ma’lumot berish va kanalga joylash alohida tanlovdir. Kanalga joylash tasdiqlanmasa, rasm yuborilmasin.
- Tashrif hisoblagichi uchun rozilik berilmasa, analitika yuklanmasin. Qidiruv matnini URL, analitika yoki brauzer xotirasiga qo‘shmang.
- Dori tekshiruvidan so‘ng tarmoqni uzib, sahifani qayta oching. Qidiruv bazasi oldin yuklanganida ishlashini tekshiring.

Mahalliy shriftlar Fontsource orqali olingan Inter va Space Grotesk oilalaridir. Latin Extended qismlarida sayt ishlatadigan belgilar saqlandi. Litsenziyalar `assets/fonts` ichida.
