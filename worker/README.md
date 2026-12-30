# Doping.uz uçun Cloudflare Worker

Bu kod repoda bölmagan Worker örniga tayyorlandi. U jonli xizmatga örnatilmagan. Avval mavjud Worker versiyasi, marşrutlari, maxfiy parametrlar nomi va qaytariş imkoniyatini Cloudflare panelida tekşiring. Kodda akkaunt identifikatori yoki maxfiy kalit yöq.

## Mahalliy sinov

Node.js 24 bilan repo ildizidan `node --test worker/test.mjs` ni bajaring. Sinovda Turnstile, Telegram va AI javoblari dasturda taqlid qilinadi. Yiğilgan faylni ham PowerShell orqali tekşiriş mumkin.

```powershell
Set-Location worker
npx wrangler@4.177.0 deploy --dry-run --outdir=dist
$env:TEST_BUNDLE='1'
node --test test.mjs
Remove-Item Env:TEST_BUNDLE
Set-Location ..
```

`--dry-run` paketni faqat mahalliy yiğadi. `../js/rxnorm-index.json` va `../js/local-products.json` ham paketga kiradi. Kataloglar özgarganda Worker paketini qayta yiğing.

## Xizmatni yoqiş

1. Cloudflare panelida Turnstile widget yarating. Ruxsat etilgan host `antidoni-tg.abzalbejokker11.workers.dev` bölsin. Widget alohida `/challenge` freymida işlaydi. Sayt manzili va freymni oça oladigan sahifa `https://doping.uz`. Domen özgarsa `index.mjs`, `challenge.js`, sayt URL va CSP sozlamalarini birga yangilang.
2. Cloudflare Workers panelida `antidoni-tg` xizmatiga `TURNSTILE_SECRET`, `BOT_TOKEN`, `ADMIN_ID` qiymatlarini **Secret** sifatida kiriting. `CHANNEL_ID` kanal yoqilsagina kerak. ID lar raqamli, kanal ID si manfiy bölişi mumkin. Qiymatlarni sayt, Git, skrinşot yoki buyruq tarixiga yozmang. Alohida test bot va yopiq test kanalida sinaş tavsiya etiladi.
3. `wrangler.toml` dagi uçta limit identifikatori akkauntdagi boşqa xizmatlar bilan ustma-ust tuşmasin. `AI_ENABLED = "false"` va `CHANNEL_ENABLED = "false"` dastlabki holatda saqlanadi. `worker` papkasida `npx wrangler@4.177.0 whoami` bilan akkauntni tekşiring. `npx wrangler@4.177.0 deploy` şu nomli Worker’ning faol versiyasini almaştiradi. Eski sayt yuboradigan tokensiz xabarlar rad etiladi. Saytni ham şu relizda yangilang.
4. `index.html` da `turnstile-sitekey` meta tegiga faqat oçiq **site key** ni kiriting. AI kerak bölsa, Worker’da `AI_ENABLED = "true"` va saytda `drug-parse` qiymatini `on` qiling. Worker sozlamasi özgarganda uni qayta joylang. AI’ni faqat sinovdan söng hammaga oçing. Kanal uçun quyidagi çeklovni öqing.
5. Repo ildizida quyidagi tekşiruvlarni bajaring. Yangilangan sayt va Worker’ni birga sinang. Turnstile bekor qilinganda xabar ketmasligi, AI xatosida tasdiqlanmagan natija, maxfiy kalitlar brauzerda yöqligini tekşiring.

```powershell
node tools/refresh-integrity.cjs
node tools/refresh-integrity.cjs --check
node tools/test-release.cjs
node tools/test-drug-search.cjs
node --test worker/test.mjs
```

## Çeklovlar

- `POST /` faqat `sendMessage → ADMIN` (2048 belgigaça matn) va `sendPhoto → CHANNEL` (1200 × 800 PNG, 2 MiB gaça, izoh 1024 belgigaça) juftliklarini qabul qiladi. Yuboriladigan kanal izohini server tayyorlaydi. Unda ID va natija serverda tekşirilmagani körsatiladi.
- **Kanal odatda öçirilgan.** `CHANNEL_ENABLED = "true"` va saytda `certificate-channel = on` qilinganda alohida rozilik söraladi. Turnstile, `consent` belgisi va PNG sarlavhasi rasm mazmunini, haqiqiy rozilikni yoki test ballini tasdiqlamaydi. Oçiq kanalda begona rasm paydo bölişi mumkin. Serverda baholaş, rasm yaratiş yoki moderator tasdiği joriy etilgunça oçiq kanalni öçirilgan holda qoldiring.
- `POST /drug-parse` faqat `name` (100 belgigaça) va `turnstileToken` ni oladi. AI’ga dorining nomi beriladi. Aloqa ma’lumotlari va ortiqça maydonlar filtrlanadi. Erkin matnga yozilgan odam ismini işonçli ajratiş imkoni yöq. Şaxsiy ma’lumot kiritmang. Tekşiruvda kamida bitta yaroqsiz modda uçrasa javob butunlay rad etiladi. Luğat manbalari [RxNorm](https://lhncbc.nlm.nih.gov/RxNav/APIs/RxNormAPIs.html), mahalliy mahsulotlar va [WADA 2026, 11-bet](https://www.wada-ama.org/sites/default/files/2025-09/2026list_en_final_clean_september_2025.pdf#page=11). Luğat modda nomini taniydi. Dori tarkibini foydalanuvçi qadoqdan tekşiradi.
- Har sörovga bitta yangi [Turnstile tokeni](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) kerak. Maqsad nomlari `telegram` va `drug_parse`. [Cloudflare Rate Limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) bir IP uçun 60 sekundda jami 12 sörov, şundan AI uçun 4, rasm uçun 1 sörovni közda tutadi. Limitlar har bir Cloudflare markazida alohida işlaydi. Bir tarmoqda bir neça talaba bir xil IP’ni işlatganda 429 xatosi çiqişi mumkin. Bu global xarajat limiti emas.
- [Llama 3.3 70B](https://developers.cloudflare.com/workers-ai/models/llama-3.3-70b-instruct-fp8-fast/) [JSON Mode](https://developers.cloudflare.com/workers-ai/features/json-mode/) bilan işlaydi. [Workers AI tariflari](https://developers.cloudflare.com/workers-ai/platform/pricing/) böyiça kuniga 10 000 Neuron bepul. Pullik rejada ortiqça sarf uçun haq olinişi mumkin. Xizmat yoqilişidan oldin amaldagi tarifni tekşiring.
- Worker ariza va dori matnlarini logga yozmaydi. `observability` öçirilgan. Cloudflare xizmat uçun texnik ma’lumotlarni saqlaşi mumkin. [Workers AI ma’lumotlar siyosati](https://developers.cloudflare.com/workers-ai/platform/data-usage/) va [Telegram Bot API](https://core.telegram.org/bots/api#sendphoto) hujjatlariga qarang. Telegram’ga yuborilgan matn va rasm tegişli çatda qoladi.
