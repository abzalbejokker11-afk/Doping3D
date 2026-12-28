// Doping.uz — Unified Phonetic WADA 2026 Drug Search Engine (UZ / RU)
(function(){
'use strict';
var D=document;
function $(s,r){return (r||D).querySelector(s);}
function esc(s){return typeof window.escapeHTML==='function'?window.escapeHTML(s):String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function isRu(){return window.CUR_LANG==='ru';}
/* ═══ 1. BAZA KENGAYTMASI (uzoq yillik WADA qoidalari; 2026 ro'yxati bilan tasdiqlash tavsiya etiladi) ═══ */
var STE="Oğiz orqali, vena yoki muşak içiga yoki töğri içak orqali qabul qilinsa musobaqa davrida taqiqlangan. Teriga surtma, köz/quloq tomçilari va ingalyatsiya odatda ruxsat etiladi — lekin har safar şifokor va UzNADO bilan aniqlang.";
var NSA="NSAID (ibuprofen, diklofenak) — şifokor bilan kelişgan holda.";
var DIU="S5 Diuretik (Siydik haydovçi)";
function X(name,alias,status,cls,cat,tue,risk,note,alt){return {name:name,alias:alias,status:status,cls:cls,cat:cat,tue:tue,risk:risk,note:note,alt:alt||'',ext:1};}
var EXT=[
X("Efedrin",["ephedrine","efedrin","ephedra","efedra","ma huang","mahuang","эфедрин","эфедра"],"Musobaqada taqiqlangan (>10 mkg/ml)","dr-caution","S6 Stimulyator","Tibbiy zaruratda TUE körib çiqiladi","Yuqori","Ba’zi şamollaş va burun dorilarida hamda 'yoğ yoqiş' BADlarida uçraydi. Efedra (ma huang) ösimlik ekstrakti ham şu hisobda.","Paratsetamol, C vitamini, burunni şör eritma bilan yuviş."),
X("Prednizolon / Prednizon",["prednisolone","prednisone","prednizolon","prednizon","prednizalon","prednisalon","преднизолон","преднизон"],"Musobaqada tabletka/inyeksiya TAQIQLANGAN","dr-prohibited","S9 Glyukokortikoid","Tibbiy körsatmada TUE şart","Yuqori",STE,NSA),
X("Metilprednizolon (Medrol)",["methylprednisolone","metilprednizolon","metipred","medrol","solu-medrol","depo-medrol","метилпреднизолон","метипред","медрол"],"Musobaqada tabletka/inyeksiya TAQIQLANGAN","dr-prohibited","S9 Glyukokortikoid","Tibbiy körsatmada TUE şart","Yuqori",STE,NSA),
X("Gidrokortizon",["hydrocortisone","gidrokortizon","kortef","гидрокортизон"],"Musobaqada tabletka/inyeksiya TAQIQLANGAN","dr-prohibited","S9 Glyukokortikoid","Tibbiy körsatmada TUE şart","Yuqori",STE,NSA),
X("Terbutalin",["terbutaline","terbutalin","bricanyl","brikanil","тербуталин","бриканил"],"Har doim taqiqlangan (TUE şart)","dr-tue","S3 Beta-2 Agonist","HA — astma uçun TUE şart","Yuqori","Faqat ayrim ingalyatsion preparatlar (salbutamol, formoterol, salmeterol) belgilangan çegara dozada ruxsat. Terbutalin ular qatorida emas.","Ruxsat etilgan ingalyatsiya (masalan salbutamol) — şifokor dozasi böyiça."),
X("Formoterol",["formoterol","foradil","symbicort","simbikort","foster","формотерол","форадил","симбикорт","фостер"],"Ingalyatsiya dozasi böyiça ruxsat (≤54 mkg/24 soat)","dr-tue","S3 Beta-2 Agonist","Çegaradan oşsa yoki boşqa yöl bilan qabul qilinsa TUE şart","Örta","Ba’zi astma ingalyatorlarida (budesonid yoki beklometazon bilan kombinatsiyada) böladi. Faqat ingalyatsiya orqali va belgilangan dozadan oşmasa ruxsat.","Şifokor tayinlagan ingalyator dozasi."),
X("Salmeterol",["salmeterol","serevent","seretide","салметерол","серевент","серетид"],"Ingalyatsiya dozasi böyiça ruxsat (≤200 mkg/24 soat)","dr-tue","S3 Beta-2 Agonist","Çegaradan oşsa yoki boşqa yöl bilan qabul qilinsa TUE şart","Örta","Astma ingalyatorlarida (masalan flutikazon bilan kombinatsiyada) böladi. Faqat ingalyatsiya orqali va belgilangan dozadan oşmasa ruxsat.","Şifokor tayinlagan ingalyator dozasi."),
X("Ibutamoren (MK-677)",["ibutamoren","mk677","mk-677","mk 677","nutrobal","ибутаморен"],"Har doim taqiqlangan","dr-prohibited","S2 Ösiş gormoni sekretagoglari","Yöq","Oliy (4 yil)","Sport zalida 'ösiş gormonini kötariş' uçun sotiladigan tadqiqot moddasi. Ösiş gormoni sekretagogi sifatida taqiqlangan; qand diabeti xavfini oşiradi.","Maşq, uyqu va ovqatlaniş rejasi."),
X("Xlortalidon",["chlortalidone","chlorthalidone","xlortalidon","hlortalidon","hygroton","gigroton","хлорталидон","гигротон"],"Har doim taqiqlangan","dr-prohibited",DIU,"Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yilgaça)","Qon bosimi dorilarida uçraydi. Siydik haydovçi sifatida vaznni tuşiriş va boşqa moddalarni yaşiriş uçun suiiste’mol qilinadi.","Ruxsat etilgan qon bosimi dorisi bilan almaştiriş — faqat şifokor bilan."),
X("Bumetanid",["bumetanide","bumetanid","буметанид"],"Har doim taqiqlangan","dr-prohibited",DIU,"Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yilgaça)","Kuçli halqali diuretik (furosemid bilan bir guruh). Har doim taqiqlangan.","Şifokor bilan muqobil davo."),
X("Triamteren / Amilorid",["triamterene","triamteren","amiloride","amilorid","триамтерен","амилорид"],"Har doim taqiqlangan","dr-prohibited",DIU,"Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yilgaça)","Kaliy saqlovçi siydik haydovçilar. Ba’zan boşqa dorilar bilan kombinatsiyada (masalan gidroxlorotiazid) uçraydi.","Şifokor bilan muqobil davo."),
X("Atsetazolamid",["acetazolamide","atsetazolamid","asetazolamid","diacarb","diakarb","diamox","ацетазоламид","диакарб","диамокс"],"Har doim taqiqlangan","dr-prohibited",DIU,"Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yilgaça)","Toğ (balandlik) kasalligi va glaukomada ham işlatiladi — sportçi uçun baribir taqiqlangan: siydik haydovçi va boşqa moddalarni yaşiruvçi (maskirovka) vosita.","Şifokor bilan TUE yoki muqobil davo rejasi."),
X("Indapamid",["indapamide","indapamid","arifon","ravel","индапамид","арифон","равел"],"Har doim taqiqlangan","dr-prohibited",DIU,"Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yilgaça)","Qon bosimi dorilarida (masalan Arifon, Ravel) uçraydi. Gipertoniya uçun dori qabul qilsangiz, tarkibini şifokor bilan tekşiring.","Ruxsat etilgan qon bosimi dorisi bilan almaştiriş — faqat şifokor bilan."),
X("Anastrozol",["anastrozole","anastrozol","arimidex","анастрозол","аримидекс"],"Har doim taqiqlangan","dr-prohibited","S4 Gormon antagonisti va modulyatori","Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yil)","Aromataza inhibitori. Anabolik steroid sikllaridan keyin estrogenni bostiriş uçun suiiste’mol qilinadi.","Faqat şifokor nazoratida."),
X("Letrozol",["letrozole","letrozol","femara","летрозол","фемара"],"Har doim taqiqlangan","dr-prohibited","S4 Gormon antagonisti va modulyatori","Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yil)","Aromataza inhibitori. Anabolik steroid sikllaridan keyin estrogenni bostiriş uçun suiiste’mol qilinadi.","Faqat şifokor nazoratida."),
X("Modafinil",["modafinil","provigil","modalert","модафинил","провигил"],"Musobaqada taqiqlangan","dr-prohibited","S6 Stimulyator","Tibbiy zaruratda (masalan narkolepsiya) TUE şart","Yuqori","Uyğoq turiş va diqqatni oşiriş uçun işlatiladigan stimulyator. Musobaqa davrida taqiqlangan.","Uyqu gigienasi, kofeinni me’yorida iste’mol qiliş."),
X("Metilfenidat",["methylphenidate","metilfenidat","ritalin","concerta","метилфенидат","риталин"],"Musobaqada taqiqlangan","dr-prohibited","S6 Stimulyator","Tibbiy zaruratda (masalan DEHB) TUE şart","Yuqori","Diqqat yetişmasligi dorilarida böladi. Musobaqa davrida taqiqlangan.","Şifokor bilan TUE masalasi."),
X("Beta-blokatorlar (Anaprilin, Egilok, Konkor)",["propranolol","anaprilin","atenolol","metoprolol","egilok","bisoprolol","concor","konkor","carvedilol","karvedilol","beta blocker","betablokator","пропранолол","анаприлин","атенолол","метопролол","эгилок","бисопролол","конкор","карведилол"],"Ayrim sport turlarida taqiqlangan","dr-caution","P1 Beta-blokator (ayrim sport turlari)","Ayrim sport turlarida TUE kerak","Sportga boğliq","Qon bosimi va yurak dorilari. Köpçilik sport turlarida ruxsat, lekin öq otiş, kamondan otiş, bilyard, golf, dart, ayrim çanği va suv osti sportlarida taqiqlangan. Sport turingiz böyiça federatsiya/UzNADO bilan aniqlang.","Sport turingizga mos muqobilni şifokor bilan tanlang."),
X("Kannabis (marixuana, gashish, THC)",["cannabis","marijuana","marixuana","marihuana","gashish","hashish","thc","ganja","anaşa","naşa","конопля","марихуана","гашиш","анаша","план"],"Musobaqada taqiqlangan","dr-prohibited","S8 Kannabinoidlar","Tibbiy zaruratda TUE körib çiqiladi","Yuqori","THC (marixuana, gashish) musobaqa davrida taqiqlangan. Kannabidiol (CBD) ruxsat etilgan, lekin CBD mahsulotlarida THC aralaşmasi bölişi mumkin — bu xavfli.","Meditatsiya, uyqu gigienasi, şifokor tayinlagan dorilar."),
X("Narkotik analgetiklar (Morfin, Fentanil, Metadon, Oksikodon)",["morphine","morfin","fentanyl","fentanil","methadone","metadon","oxycodone","oksikodon","buprenorphine","buprenorfin","heroin","geroin","опиоид","морфин","фентанил","метадон","оксикодон","героин"],"Musobaqada taqiqlangan","dr-prohibited","S7 Narkotiklar","Tibbiy zaruratda TUE şart","Yuqori (2-4 yil)","Kuçli opioid oğriq qoldiruvçilar musobaqa davrida taqiqlangan.","Paratsetamol, Ibuprofen — şifokor bilan."),
X("Trenbolon",["trenbolone","trenbolon","tren","parabolan","тренболон"],"Har doim taqiqlangan","dr-prohibited","S1 Anabolik steroid","Yöq","Oliy (4 yil)","Kuçli anabolik steroid. Yurak, jigar va ruhiyatga jiddiy zarar yetkazadi.","Maşq va ovqatlaniş rejasi, kreatin (ruxsat etilgan)."),
X("Boldenon",["boldenone","boldenon","equipoise","болденон"],"Har doim taqiqlangan","dr-prohibited","S1 Anabolik steroid","Yöq","Oliy (4 yil)","Anabolik steroid. Köpinça veterinar preparat sifatida uçraydi.","Maşq va ovqatlaniş rejasi."),
X("DHEA (Prasteron)",["dhea","dehydroepiandrosterone","prasterone","prasteron","дегидроэпиандростерон","дгэа"],"Har doim taqiqlangan","dr-prohibited","S1 Anabolik agent","Yöq","Oliy (4 yil)","Ba’zi 'gormonal' BADlarda sotiladi. Organizmda testosteronga aylanadi.","Faqat sertifikatlangan, tarkibi tekşirilgan qöşimçalar."),
X("hCG (xorionik gonadotropin)",["hcg","chorionic gonadotropin","horiogonin","pregnil","pregnyl","хгч","хорионический гонадотропин","хориогонин"],"Erkaklarda har doim taqiqlangan","dr-prohibited","S2 Peptid gormonlar","Tibbiy zaruratda TUE körib çiqiladi","Oliy (4 yil)","Erkaklarda tabiiy testosteron işlab çiqarişni rağbatlantiradi; steroid sikllaridan keyin işlatiladi.","Faqat şifokor nazoratida."),
X("Kardarin (GW1516) / SR9009",["cardarine","kardarin","gw1516","gw501516","gw-1516","stenabolic","sr9009","sr-9009","кардарин","стенаболик"],"Har doim taqiqlangan","dr-prohibited","S4 Metabolik modulyator","Yöq","Oliy (4 yil)","Sport zalida 'çidamlilik' uçun sotiladigan tadqiqot kimyoviy moddasi. Taqiqlangan va soğliq uçun xavfli (saraton xavfi örganilgan).","Aerob maşqlar rejasi, töğri ovqatlaniş."),
X("SARMlar (Ligandrol, Andarin, RAD-140)",["ligandrol","lgd4033","lgd-4033","andarine","andarin","rad140","rad-140","radarine","testolone","sarms","sarm lar","лигандрол","андарин"],"Har doim taqiqlangan","dr-prohibited","S1 Anabolik agent (SARM)","Yöq","Oliy (4 yil)","Selektiv androgen reseptor modulyatorlari. Köpinça 'tadqiqot uçun' deb sotiladi va BADlarda yaşirin uçraydi.","Maşq va ovqatlaniş rejasi."),
X("BPC-157",["bpc157","bpc-157","bpc 157","body protection compound"],"Har doim taqiqlangan","dr-prohibited","S0 Tasdiqlanmagan moddalar","Yöq","Oliy (4 yil)","Jarohatni tezroq tiklaş uçun sotiladigan peptid. Tibbiyotda tasdiqlanmagan modda sifatida taqiqlangan.","Fizioterapiya, tiklaniş rejasi."),
X("Higenamin (BAD tarkibida)",["higenamine","higenamin","norcoclaurine","хигенамин"],"Har doim taqiqlangan","dr-prohibited","S3 Beta-2 Agonist","Yöq","Yuqori","Pre-workout va 'yoğ yoqiş' BADlarida köp uçraydi — ba’zan 'nandina' yoki 'lotus' ekstrakti deb yaşiriladi.","Tarkibi töliq oçiq, sertifikatlangan mahsulotlar."),
X("Diklofenak",["diclofenac","diklofenak","voltaren","ortofen","диклофенак","вольтарен","ортофен"],"✅ RUXSAT ETILGAN","dr-allowed","Analgetik (NSAID)","Yöq","Past","WADA röyxatida yöq. Oşqozon va yurak-qon tomir yon ta’siri bor — şifokor maslahati bilan va me’yorida qabul qiling.","Ibuprofen."),
X("Ketorolak (Ketanov)",["ketorolac","ketorolak","ketanov","ketorol","кеторолак","кетанов","кеторол"],"✅ RUXSAT ETILGAN","dr-allowed","Analgetik (NSAID)","Yöq","Past","WADA röyxatida yöq. Kuçli oğriq qoldiruvçi, yon ta’siri köp — qisqa muddat va şifokor maslahati bilan.","Paratsetamol, Ibuprofen."),
X("Analgin (Metamizol)",["metamizole","metamizol","analgin","analgine","анальгин","метамизол"],"✅ RUXSAT ETILGAN","dr-allowed","Analgetik-antipiretik","Yöq","Past","WADA röyxatida yöq. Ba’zi mamlakatlarda qon kasalliklari xavfi tufayli çeklangan — şifokor bilan maslahatlaşing.","Paratsetamol."),
X("Omeprazol",["omeprazole","omeprazol","omez","омепразол","омез"],"✅ RUXSAT ETILGAN","dr-allowed","Oşqozon kislotasi dorisi","Yöq","Past","WADA röyxatida yöq.",""),
X("Antigistaminlar (Loratadin, Tsetirizin, Suprastin)",["loratadine","loratadin","claritin","cetirizine","tsetirizin","setirizin","zodak","zyrtec","suprastin","chloropyramine","лоратадин","кларитин","цетиризин","зодак","супрастин"],"✅ RUXSAT ETILGAN","dr-allowed","Allergiya dorisi","Yöq","Past","Oddiy antigistaminlar taqiqlanmagan. Diqqat: 'D' şaklidagi kombinatsiyalangan allergiya dorilari tarkibida psevdoefedrin bölişi mumkin — qadoqni tekşiring.",""),
X("Antibiotiklar (Amoksitsillin, Azitromitsin, Seftriakson)",["amoxicillin","amoksitsillin","amoksisilin","azithromycin","azitromitsin","azitromisin","ceftriaxone","seftriakson","antibiotik","antibiotic","амоксициллин","азитромицин","цефтриаксон","антибиотик"],"✅ RUXSAT ETILGAN","dr-allowed","Antibiotik","Yöq","Past","Antibiotiklarning özi taqiqlanmagan. Lekin vena içiga katta hajmli infuziya (100 ml dan ortiq / 12 soat) alohida qoida böyiça taqiqlangan bölişi mumkin.",""),
X("Vitaminlar (C, D, B12, Magniy)",["vitamin c","vitamin d","vitamin b12","vitamin","vitaminlar","magniy","magnesium","витамин","магний"],"✅ RUXSAT ETILGAN","dr-allowed","Vitamin / mineral","Yöq","Past","Vitaminlar taqiqlanmagan. Lekin 'kompleks' BADlarda yaşirin moddalar bölişi mumkin — faqat sertifikatlangan mahsulotlarni tanlang.",""),
X("Kapelnitsa (vena içiga infuziya)",["kapelnitsa","kapelnica","infuziya","infusion","iv drip","drip","tomir içiga","venaga","капельница","инфузия","укол в вену"],"100 ml dan ortiq bölsa TAQIQLANGAN","dr-caution","M2 Kimyoviy va fizik manipulyatsiya","Şoşilinç/klinik holatda istisno bor","Yuqori","12 soat içida 100 ml dan ortiq vena içiga infuziya yoki in’ektsiya taqiqlangan (kasalxonaga yotqiziş, şoşilinç yordam yoki klinik tekşiruv bundan mustasno). Kapelnitsa qöydirişdan oldin şifokor va UzNADO bilan maslahatlaşing.","Oğiz orqali suyuqlik va elektrolitlar (şifokor bilan).")
];
var have={};drugDB.forEach(function(d){have[String(d.name).toLowerCase()]=1;});
EXT.forEach(function(d){if(!have[d.name.toLowerCase()])drugDB.push(d);});
var XA={
 'Ibuprofen':['nurofen','brufen','ibuprofin','ибупрофен','нурофен','бруфен'],
 'Aspirin':['acetylsalicylic acid','atsetilsalitsil kislota','аспирин','ацетилсалициловая кислота'],
 'Kofein':['coffee','qahva','кофе'],
 'Paratsetamol':['asetaminofen','парацетамол']
};
drugDB.forEach(function(d){var a=XA[d.name];if(!a)return;d.alias=d.alias||[];a.forEach(function(x){if(d.alias.indexOf(x)<0)d.alias.push(x);});});

/* ═══ 2. NORMALIZATSIYA / FONETIKA ═══ */
var C2L={'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'j','з':'z','и':'i','й':'i','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'s','ч':'ch','ш':'sh','щ':'sh','ъ':'','ы':'i','ь':'','э':'e','ю':'yu','я':'ya','ў':'o','қ':'k','ғ':'g','ҳ':'h','ö':'o','ó':'o','ō':'o','ğ':'g','ǵ':'g','ḡ':'g','ş':'sh','ç':'ch'};
function flat(s){ // kichik harf + kirill→lotin + apostroflarsiz, bo'shliqlar saqlanadi
  s=String(s==null?'':s).toLowerCase().replace(/[ʻʼ’‘`´']/g,'');
  var r='';for(var i=0;i<s.length;i++){var c=s.charAt(i);r+=(C2L[c]!==undefined?C2L[c]:c);}
  return r.replace(/[^a-z0-9]+/g,' ').trim();
}
function core(raw){
  return raw.replace(/ph/g,'f').replace(/ck/g,'k').replace(/q/g,'k').replace(/w/g,'v').replace(/x/g,'ks').replace(/th/g,'t')
    .replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/y/g,'i').replace(/ts/g,'s').replace(/(.)\1+/g,'$1');
}
var SK={d:'t',b:'p',g:'k',z:'s',v:'f'};
function skel(c){return c.replace(/[aeiou]/g,'').replace(/[dbgzv]/g,function(m){return SK[m];});}
function mk(raw){var c=core(raw);return {raw:raw,core:c,skel:skel(c)};}

/* vaznli Damerau–Levenshtein: o'xshash harflar arzon almashadi (d↔t, a↔o, i↔e ...) */
var VW='aeiou';
function isV(c){return VW.indexOf(c)>=0;}
var SC={dt:.3,bp:.35,gk:.3,ck:.3,cs:.4,sz:.3,fv:.3,hk:.5,hs:.6,jz:.3,mn:.6};
function subc(a,b){if(a===b)return 0;var av=isV(a),bv=isV(b);if(av&&bv)return .4;if(av!==bv)return 1;var k=a<b?a+b:b+a;return SC[k]!==undefined?SC[k]:1;}
function insc(c){return isV(c)?.55:1;}
function wdl(a,b){
  var n=a.length,m=b.length,i,j;if(!n)return m;if(!m)return n;
  var d=[];for(i=0;i<=n;i++){d.push(new Array(m+1));d[i][0]=i?d[i-1][0]+insc(a.charAt(i-1)):0;}
  for(j=1;j<=m;j++)d[0][j]=d[0][j-1]+insc(b.charAt(j-1));
  for(i=1;i<=n;i++)for(j=1;j<=m;j++){
    var ca=a.charAt(i-1),cb=b.charAt(j-1);
    var v=Math.min(d[i-1][j]+insc(ca),d[i][j-1]+insc(cb),d[i-1][j-1]+subc(ca,cb));
    if(i>1&&j>1&&ca===b.charAt(j-2)&&a.charAt(i-2)===cb)v=Math.min(v,d[i-2][j-2]+.7);
    d[i][j]=v;
  }
  return d[n][m];
}
function simPair(c,k){
  if(c.raw===k.raw)return 1;
  if(c.core===k.core)return .985;
  var cl=c.core.length,kl=k.core.length,best=0;
  if(cl>=4&&kl>=4&&c.skel===k.skel&&c.skel.length>=3&&Math.abs(cl-kl)<=3&&c.core.charAt(0)===k.core.charAt(0))best=.93;
  if(cl>=3&&cl<kl&&k.core.indexOf(c.core)===0)best=Math.max(best,.78+.15*cl/kl);
  if(kl>=4&&cl>kl&&c.core.indexOf(k.core)===0)best=Math.max(best,.9);
  if(cl>=5&&kl>cl&&k.core.indexOf(c.core)>0)best=Math.max(best,.8);
  if(cl>=4&&kl>=4&&Math.abs(cl-kl)<=Math.max(3,.4*Math.max(cl,kl))){
    var s=1-wdl(c.core,k.core)/Math.max(cl,kl);
    if(c.core.charAt(0)!==k.core.charAt(0))s-=.05;
    best=Math.max(best,s);
  }
  return best;
}

/* ═══ 3. INDEKS (bir marta quriladi) ═══ */
var KEYS=[];
function keyOf(label,txt){var r=flat(txt).replace(/ /g,'');return r?{label:label,k:mk(r)}:null;}
function buildIndex(){
  KEYS=drugDB.map(function(d){
    var ks=[],nm=String(d.name),m=/^(.*?)\s*\((.*?)\)\s*$/.exec(nm);
    var main=m?m[1]:nm,alt=m?m[2]:'';
    main.split('/').forEach(function(p){var k=keyOf(p.trim(),p);if(k)ks.push(k);});
    if(alt){var k2=keyOf(alt,alt);if(k2)ks.push(k2);}
    (d.alias||[]).forEach(function(a){var k=keyOf(a,a);if(k)ks.push(k);});
    return ks;
  });
}
buildIndex();

var STOP={tabletka:1,tabletkasi:1,tabletkalari:1,tab:1,kapsula:1,kapsulasi:1,kaps:1,sirop:1,ampula:1,inhaler:1,ingalyator:1,sprey:1,spray:1,krem:1,malham:1,tomchi:1,shamcha:1,mg:1,mkg:1,mcg:1,ml:1,iu:1,dona:1,marta:1,kuniga:1,dori:1,dorisi:1,preparat:1,haqida:1,tarkibi:1,ichsam:1,ichsa:1,boladimi:1,bormi:1,mumkinmi:1,ruxsatmi:1,taqiqlanganmi:1,doping:1,qabul:1,qilsam:1,nima:1,bu:1,va:1,i:1,and:1,tablet:1,capsule:1,таблетка:1,таблетки:1,капсулы:1,сироп:1,спрей:1,мазь:1,ампулы:1,капли:1,укол:1,можно:1,нельзя:1,принимать:1,пить:1,препарат:1,лекарство:1,допинг:1,ли:1};
var UNITNUM=/^\d+(mg|mkg|mcg|ml|iu|gr|g|mm|ta|dona)?$/;
function candsOf(q){
  var toks=flat(q).split(' ').filter(Boolean).slice(0,8);
  var lists=[];
  var a=toks.filter(function(t){return !/^\d+(mg|mkg|mcg|ml|iu|gr|g|mm|ta|dona)$/.test(t)&&!STOP[t];});
  var b=a.filter(function(t){return !UNITNUM.test(t);});
  if(!a.length)a=toks;if(!b.length)b=a;
  lists.push(a);if(b.join()!==a.join())lists.push(b);
  var seen={},out=[];
  function add(s){if(s&&s.length>=2&&!seen[s]){seen[s]=1;out.push(mk(s));}}
  lists.forEach(function(L){
    add(L.join(''));
    L.forEach(function(t){add(t);});
    for(var i=0;i<L.length-1;i++)add(L[i]+L[i+1]);
    for(var j=0;j<L.length-2;j++)add(L[j]+L[j+1]+L[j+2]);
  });
  return out;
}

/* ═══ 4. QIDIRUV ═══ */
var SEV={'dr-prohibited':5,'dr-tue':4,'dr-caution':3,'dr-monitoring':2,'dr-allowed':1};
function sev(d){return SEV[d.cls]||3;}
function search(q){
  window.DrugLookup.warm();
  var found=window.DrugLookup.find(q);
  var out=found.matches.map(function(m){
    var r=m.record;
    return {drug:{name:r.name,cls:'dr-caution',cat:r.cls&&window.DrugLookup.sources[window.DrugLookup.year()]?'WADA '+r.cls:(r.kind==='product'?'Manba':r.cls?'WADA':r.kind==='BN'?'RxNorm':'RxNorm IN')},
      score:m.score,by:r.name};
  });
  return {tier:found.exactRule?'A':out.length?'B':'C',matches:out,near:out,
    exactRule:found.exactRule,exactProduct:found.exactProduct,exactReference:found.exactReference,top:out.length?out[0].score:0};
}

/* Savol (simptom) bo'yicha ogohlantirishlar */
var INTENTS=[
 {k:["şamollaş","tumov","gripp","grip","yötal","burun bitiş","isitma","harorat","простуда","грипп","насморк","кашель","температура"],
  t:{uz:"Şamollaş dorilarining köpida psevdoefedrin yoki efedrin böladi (musobaqada taqiqlangan). Faqat paratsetamol/ibuprofen aniq ruxsat. Kombinatsiyalangan 'issiq çoy' va tumov dorilarida har bir faol moddani alohida tekşiring.",ru:"Во многих комбинированных средствах от простуды есть псевдоэфедрин или эфедрин (запрещены в соревновании). Однозначно разрешены только парацетамол/ибупрофен. Проверяйте каждое действующее вещество отдельно."},
  d:["Psevdoefedrin","Efedrin","Paratsetamol","Ibuprofen"]},
 {k:["astma","bronx","nafas qisiş","nafas yetişmasligi","ingalyator","астма","бронх","одышка","ингалятор"],
  t:{uz:"Astmada faqat ayrim ingalyatsion preparatlar (salbutamol, formoterol, salmeterol) belgilangan çegara dozada ruxsat. Tabletka/inyeksiya şakllari va boşqa beta-2 agonistlar taqiqlangan (TUE kerak).",ru:"При астме разрешены только некоторые ингаляционные препараты (сальбутамол, формотерол, сальметерол) в пределах доз. Таблетки/инъекции и другие бета-2 агонисты запрещены (нужно ТИ)."},
  d:["Salbutamol","Formoterol","Salmeterol","Terbutalin"]},
 {k:["siydik haydov","suv haydaş","vazn taşlaş","vazn","oziş","quritiş","şiş","отеки","мочегонн","похуден","сушка"],
  t:{uz:"Siydik haydovçi dorilar har doim taqiqlangan — ular vazn taşlaş va boşqa moddalarni yaşiriş uçun işlatiladi. 'Vaznni tez tuşiriş' dorilaridan ehtiyot böling.",ru:"Мочегонные запрещены всегда — их используют для сброса веса и маскировки. Остерегайтесь средств «быстрого похудения»."},
  d:["Furosemid","Torasemid","Spironolakton","Gidroxlorotiazid","Atsetazolamid","Indapamid"]},
 {k:["muşak","massa","anabolik","kuç oşiriş","мышц","масса","анаболик"],
  t:{uz:"Muşak va kuç uçun 'tez natija' va’da qiladigan mahsulotlar köpinça yaşirin steroid/SARM saqlaydi. Tarkibi noma’lum mahsulotni qabul qilmang.",ru:"Продукты с обещанием «быстрого результата» часто содержат скрытые стероиды/SARM. Не принимайте продукты с неизвестным составом."},
  d:["Testosteron","Nandrolon","Stanozolol","Ostarin (SARM)"]},
 {k:["yoğ yoq","yog yoq","fat burner","jiroj","жиросжиг","сжигатель"],
  t:{uz:"'Yoğ yoqiş' va pre-workout BADlari köpinça yaşirin stimulyator, klenbuterol yoki higenamin saqlaydi. Faqat tarkibi töliq oçiq, sertifikatlangan mahsulotlarni tanlang.",ru:"Жиросжигатели и пред-тренировочные добавки часто содержат скрытые стимуляторы, кленбутерол или хигенамин. Выбирайте только сертифицированные продукты с открытым составом."},
  d:["Klenbuterol","Sibutramin","DMAA (Geranamin)","Efedrin","Higenamin (BAD tarkibida)"]},
 {k:["çarçoq","energiya","quvvat","yurak quvvat","усталость","энергия"],
  t:{uz:"Quvvat va 'yurak uçun' dorilar orasida meldoniy va trimetazidin taqiqlangan. Kofein taqiqlanmagan, lekin me’yorida.",ru:"Среди «энергетических» и «сердечных» средств мельдоний и триметазидин запрещены. Кофеин не запрещён, но в меру."},
  d:["Meldoniy (Mildronat)","Trimetazidin","Kofein"]},
 {k:["ogriq","oğriq","böğim","jarohat","боль","травма","сустав"],
  t:{uz:"Oğriq qoldiruvçilarda: paratsetamol, ibuprofen, diklofenak ruxsat; tramadol musobaqada taqiqlangan; kortikosteroid in’ektsiya/tabletkalar musobaqada çeklangan.",ru:"Среди обезболивающих: парацетамол, ибупрофен, диклофенак разрешены; трамадол запрещён в соревновании; кортикостероиды (инъекции/таблетки) ограничены."},
  d:["Paratsetamol","Ibuprofen","Diklofenak","Tramadol","Prednizolon / Prednizon"]}
];
INTENTS.forEach(function(it){it.kf=it.k.map(function(x){return flat(x);});});
function intentOf(q){var f=' '+flat(q)+' ';for(var i=0;i<INTENTS.length;i++)for(var j=0;j<INTENTS[i].kf.length;j++){if(INTENTS[i].kf[j]&&f.indexOf(INTENTS[i].kf[j])>=0)return INTENTS[i];}return null;}
function byName(n){for(var i=0;i<drugDB.length;i++)if(drugDB[i].name===n)return drugDB[i];return null;}

/* INN qo'shimchalari bo'yicha EHTIMOLIY ogohlantirish (hech qachon "ruxsat" demaydi) */
var STEMS=[
 [/olol$/,{uz:"«-olol» — beta-blokator (P1): öq otiş, kamondan otiş va boşqa ayrim sport turlarida taqiqlangan.",ru:"«-олол» — бета-блокатор (P1): запрещён в стрельбе, стрельбе из лука и некоторых других видах."}],
 [/terol$/,{uz:"«-terol» — beta-2 agonist (S3): ruxsat etilgan ingalyatsiya çegarasidan taşqarida taqiqlangan.",ru:"«-терол» — бета-2 агонист (S3): вне разрешённых ингаляционных доз запрещён."}],
 [/(semid|semide|tanid|tanide|tiazid|thiazide|lakton|lactone|erenon|erenone|tizid)$/,{uz:"Siydik haydovçi (diuretik) tuzilmasi (S5): har doim taqiqlangan bölişi ehtimoli yuqori.",ru:"Структура мочегонного (S5): высока вероятность запрета во все время."}],
 [/(bol|drol)$/,{uz:"Anabolik steroid tuzilmasi (S1): har doim taqiqlangan.",ru:"Структура анаболического стероида (S1): запрещён всегда."}],
 [/(olon|olone)$/,{uz:"Steroid tuzilma («-olon»): anabolik (S1) yoki glyukokortikoid (S9) bölişi mumkin — ikkalasi ham taqiqlangan yoki çeklangan.",ru:"Стероидная структура («-олон»): анаболик (S1) или глюкокортикоид (S9) — оба запрещены или ограничены."}],
 [/(solon|solone|sone|metazon)$/,{uz:"Glyukokortikoid tuzilmasi (S9): oğiz/in’ektsiya şakllari musobaqada taqiqlangan.",ru:"Структура глюкокортикоида (S9): пероральные/инъекционные формы запрещены в соревновании."}],
 [/(fedrin|ephedrine)$/,{uz:"Efedrin guruhi stimulyatori (S6): musobaqada çegaradan oşsa taqiqlangan.",ru:"Стимулятор группы эфедрина (S6): в соревновании выше порога запрещён."}],
 [/(fetamin|fetamine|amfetamin)$/,{uz:"Amfetamin guruhi stimulyatori (S6): musobaqada taqiqlangan.",ru:"Стимулятор группы амфетамина (S6): запрещён в соревновании."}],
 [/(poetin|poietin)$/,{uz:"EPO turidagi modda (S2): har doim taqiqlangan.",ru:"Вещество типа ЭПО (S2): запрещено всегда."}],
 [/(tropin)$/,{uz:"Ösiş gormoni / gonadotropin turi (S2): taqiqlangan bölişi ehtimoli yuqori.",ru:"Тип гормона роста / гонадотропина (S2): высока вероятность запрета."}],
 [/(relin)$/,{uz:"GHRH/GnRH peptid turi (S2): taqiqlangan bölişi ehtimoli yuqori.",ru:"Пептид типа GHRH/GnRH (S2): высока вероятность запрета."}],
 [/arine$/,{uz:"«-arin» (SARM/metabolik modulyator): odatda S1/S4 — taqiqlangan.",ru:"«-арин» (SARM/метаболический модулятор): обычно S1/S4 — запрещён."}],
 [/(trozol|trozole)$/,{uz:"Aromataza inhibitori (S4): har doim taqiqlangan.",ru:"Ингибитор ароматазы (S4): запрещён всегда."}],
 [/(oxifen|oxifene|oksifen|mifen|mifene)$/,{uz:"Estrogen modulyatori (S4): har doim taqiqlangan bölişi ehtimoli yuqori.",ru:"Модулятор эстрогена (S4): высока вероятность запрета."}]
];
function stemHints(q){
  var out=[],seen={};
  flat(q).split(' ').forEach(function(w){
    if(w.length<6)return;
    STEMS.forEach(function(s){if(s[0].test(w)&&!seen[s[1].uz]){seen[s[1].uz]=1;out.push(s[1]);}});
  });
  return out.slice(0,2);
}

/* ═══ 5. MATNLAR ═══ */
var TX={
 uz:{red:"TAQIQLANGAN",blue:"TUE / ÇEKLOV BILAN",amber:"NAZORATDA (taqiqlanmagan)",orange:"EHTIYOT — ŞARTLI",green:"RUXSAT ETILGAN",
  wada:"WADA toifasi",hol:"Holat",tue:"TUE talabi",risk:"Xavf darajasi",note:"Muhim eslatma",alt:"Xavfsiz muqobil",todo:"Nima qiliş kerak",
  you:"Siz yozdingiz",found:"Tizim aniqladi",conf:"Aniqlik",syn:"Sinonimlar / savdo nomlari",
  confirm:"Eng yaqin moslik topildi — şu dorimi? Qadoqdagi xalqaro nomni (INN) tekşirib tasdiqlang.",
  amb:"Bir neçta yaqin nom bor — quyidagilarning hammasini körib çiqing:",others:"Yana yaqin nomlar",
  nfT:"bazada topilmadi",nfWarn:"«Topilmadi» — bu «ruxsat etilgan» degani EMAS. Şubha bölsa qabul qilmang.",
  didyou:"Aytmoqçimisiz?",stem:"Tuzilma böyiça ehtimoliy ogohlantiriş",
  src:"Manba: WADA Prohibited List 2026 (01.01.2026 dan kuçga kirgan) böyiça öquv bazasi. Rasmiy ruxsat emas — yakuniy javobgarlik sportçida (Strict Liability).",
  official:"Rasmiy manbalar",wl:"📜 WADA röyxati",gd:"🔎 Global DRO",un:"🇺🇿 UzNADO",
  sumT:"Natija xulosasi",sP:"taqiqlangan",sC:"shartli/cheklangan",sA:"ruxsat/nazorat",sN:"topilmadi",
  adv:"Savol böyiça eslatma",rel:"Tegişli dorilar",recent:"🕘 Oxirgi qidiruvlar",
  actR:["Qabul qilmang.","Şifokor tayinlagan bölsa — davolovçi şifokor va UzNADO bilan TUE masalasini OLDINDAN hal qiling.","Qadoq va retseptni saqlab qöying."],
  actB:["Faqat belgilangan şakl, doza va yöl bilan qabul qilinadi.","TUE kerak bölsa, ariza oldindan topşiriladi.","Şifokor bilan aniq reja tuzing."],
  actO:["Ruxsat musobaqa vaqti, sport turi va dozaga boğliq — şifokor/UzNADO bilan aniqlang.","Kombinatsiyalangan preparat bölsa, tarkibidagi har bir moddani alohida tekşiring."],
  actA:["Taqiqlanmagan, lekin WADA kuzatuvida.","Me’yorida qabul qiling, tarkibni öqing."],
  actG:["Dori özi taqiqlanmagan. Kombinatsiyalangan preparatda har bir faol modda alohida tekşiriladi.","Qöşimça (BAD) bölsa, Informed Sport / NSF Certified for Sport kabi sertifikatli mahsulot xavfni kamaytiradi (100% kafolat emas)."],
  ph:"Dori nomini yozing…",ms:"ms",in:"moddada"},
 ru:{red:"ЗАПРЕЩЕНО",blue:"ТИ / С ОГРАНИЧЕНИЯМИ",amber:"МОНИТОРИНГ (не запрещено)",orange:"ОСТОРОЖНО — УСЛОВНО",green:"РАЗРЕШЕНО",
  wada:"Категория WADA",hol:"Статус",tue:"Требование ТИ",risk:"Уровень риска",note:"Важное примечание",alt:"Безопасная альтернатива",todo:"Что делать",
  you:"Вы ввели",found:"Система определила",conf:"Точность",syn:"Синонимы / торговые названия",
  confirm:"Найдено ближайшее совпадение — это тот препарат? Подтвердите по международному названию (МНН) на упаковке.",
  amb:"Есть несколько близких названий — посмотрите все:",others:"Другие близкие названия",
  nfT:"не найдено в базе",nfWarn:"«Не найдено» НЕ значит «разрешено». При сомнении не принимайте.",
  didyou:"Вы имели в виду?",stem:"Предположение по структуре названия",
  src:"Источник: учебная база по WADA Prohibited List 2026 (в силе с 01.01.2026). Не является разрешением — ответственность на спортсмене (Strict Liability).",
  official:"Официальные источники",wl:"📜 Список WADA",gd:"🔎 Global DRO",un:"🇺🇿 UzNADO",
  sumT:"Итог проверки",sP:"запрещено",sC:"условно/ограничено",sA:"разрешено/мониторинг",sN:"не найдено",
  adv:"Напоминание по запросу",rel:"Связанные препараты",recent:"🕘 Недавние запросы",
  actR:["Не принимайте.","Если назначил врач — заранее решите вопрос ТИ с лечащим врачом и UzNADO.","Сохраните упаковку и рецепт."],
  actB:["Только в указанной форме, дозе и способе введения.","Если нужен ТИ — заявка подаётся заранее.","Составьте чёткий план с врачом."],
  actO:["Разрешение зависит от времени соревнования, вида спорта и дозы — уточните у врача/UzNADO.","Для комбинированных препаратов проверяйте каждое вещество отдельно."],
  actA:["Не запрещено, но под наблюдением WADA.","Принимайте умеренно, читайте состав."],
  actG:["Сам препарат не запрещён. В комбинированных препаратах каждое действующее вещество проверяется отдельно.","Для добавок сертифицированные продукты (Informed Sport / NSF Certified for Sport) снижают риск (не 100%)."],
  ph:"Введите название препарата…",ms:"мс",in:"веществ в базе"}
};
function T(){return TX[isRu()?'ru':'uz'];}
function kindOf(d){return {'dr-prohibited':'red','dr-tue':'blue','dr-monitoring':'amber','dr-caution':'orange','dr-allowed':'green'}[d.cls]||'orange';}
var ICON={red:'🚫',blue:'📝',amber:'👁',orange:'⚠️',green:'✅'};
function acts(kind){var t=T();return {red:t.actR,blue:t.actB,orange:t.actO,amber:t.actA,green:t.actG}[kind];}
function pct(s){return Math.round(Math.min(.99,s)*100);}


/* ═══ BILINGUAL DRUG TRANSLATOR (UZ -> RU) ═══ */
var RU_DRUG_DATA = {
  "Testosteron": {name:"Тестостерон",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года дисквалификации)",note:"Мужской половой гормон. Применяется для искусственного роста мышечной массы и силы. 100% запрещён WADA. ТИ не выдаётся.",alt:"Естественный баланс белка, полноценное восстановление и сон (22:00–06:00)."},
  "Nandrolon": {name:"Нандролон",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Классический анаболический стероид. Метаболиты (19-норандростерон) выявляются в организме до 18 месяцев. Строго запрещён.",alt:"Разрешённый креатин моногидрат."},
  "Stanozolol": {name:"Станозолол",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Сильный анаболитик. Выраженная токсичность для печени, пересушивает связки и повышает риск травм. Запрещён.",alt:"Изолят сывороточного белка, коллаген, хондроитин/глюкозамин."},
  "Metandienon": {name:"Метандиенон",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Таблетки «метан». Резко повышает печёночные ферменты и риск аденомы печени. Категорически запрещён.",alt:"Незаменимые аминокислоты (EAA), качественное питание."},
  "Oksandrolon": {name:"Оксандролон",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Пероральный стероид. Нарушает гормональный фон и фертильность. Всегда запрещён.",alt:"Сывороточный протеин (Whey), витаминно-минеральные комплексы."},
  "Klenbuterol": {name:"Кленбутерол",cat:"S1 Анаболическое средство",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Анаболический и жиросжигающий эффект. Повышает риск гипертрофии сердца и инфаркта. Может попадать через мясо (осторожно!).",alt:"Кардионагрузки, грамотный дефицит калорий, L-карнитин."},
  "Ostarin (SARM)": {name:"Остарин (SARM)",cat:"S1 Модуляторы SARM",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Селективный модулятор андрогеновых рецепторов. Часто скрыт в БАДах. Не принимайте добавки без независимой сертификации!",alt:"Протеин и креатин с сертификатом Informed Sport или NSF."},
  "Eritropoetin (EPO)": {name:"Эритропоэтин (ЭПО)",cat:"S2 Пептидные гормоны",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (от 4 лет до пожизненного)",note:"Сгущает кровь, повышая риск тромбозов, инсульта и внезапной остановки сердца. Строго запрещён.",alt:"Высокогорные сборы (гипоксия), контроль ферритина и B12."},
  "Somatropin (hGH)": {name:"Соматропин (ГР / hGH)",cat:"S2 Факторы роста",status:"Всегда запрещён",tue:"ТИ только при тяжёлой патологии гипофиза",risk:"Высокий (4 года)",note:"Гормон роста. Вызывает акромегалию, деформацию костей, рост внутренних органов и диабет. Запрещён.",alt:"Глубокий сон (естественная секреция СТГ), аргинин и орнитин."},
  "Insulin": {name:"Инсулин",cat:"S2 Пептиды",status:"Требуется ТИ (только при диабете)",tue:"ДА — обязательно ТИ при диабете 1 или 2 типа",risk:"Высокий без диабета (4 года)",note:"У здорового спортсмена вызывает тяжёлую гипогликемическую кому и смерть. Без ТИ запрещён.",alt:"Естественный гликемический баланс углеводов и белков."},
  "Meldoniy (Mildronat)": {name:"Мельдоний (Милдронат)",cat:"S4 Гормональные и метаболические модуляторы",status:"Всегда запрещён",tue:"Нет (в спорте не выдаётся)",risk:"Высокий (2–4 года)",note:"В списке WADA (S4.4) с 2016 года. Блокирует биосинтез карнитина, сохраняется в организме месяцами. ТИ почти не выдаётся.",alt:"L-карнитин (разрешён), Коэнзим Q10, Магне B6, Аспаркам."},
  "Trimetazidin": {name:"Триметазидин",cat:"S4 Метаболический модулятор",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Меняет энергетический обмен миокарда. Запрещён во все время (S4).",alt:"Инозин (Рибоксин — разрешён), препараты калия и магния."},
  "Klomifen": {name:"Кломифен",cat:"S4 Антиэстроген",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Антиэстроген (ПКТ). Запрещён WADA как гормональный модулятор во все время.",alt:"Витамин D3, цинк и естественное восстановление."},
  "Tamoksifen": {name:"Тамоксифен",cat:"S4 Антиэстроген",status:"Всегда запрещён",tue:"ТИ только в онкологии",risk:"Высокий (4 года)",note:"Блокатор эстрогеновых рецепторов. Запрещён во все время.",alt:"Не применяется в здоровом спорте."},
  "Furosemid": {name:"Фуросемид (Лазикс)",cat:"S5 Диуретик (мочегонное)",status:"Всегда запрещён",tue:"Нет (в спорте ТИ не даётся)",risk:"Высокий (до 4 лет дисквалификации)",note:"Мощный петлевой диуретик. Используется для сгонки веса и маскировки допинга. Запрещён во все время!",alt:"Естественное регулирование водно-солевого баланса с врачом."},
  "Torasemid": {name:"Торасемид",cat:"S5 Диуретик",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Более мощный диуретик, чем фуросемид. Запрещённое маскирующее средство.",alt:"Естественный контроль водного баланса."},
  "Spironolakton": {name:"Спиронолактон (Верошпирон)",cat:"S5 Диуретик",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Калийсберегающий диуретик — тем не менее полностью запрещён в классе S5.",alt:"Магне B6, коррекция питания с врачом."},
  "Gidroxlorotiazid": {name:"Гидрохлоротиазид",cat:"S5 Диуретик",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Часто входит в состав комбинированных лекарств от давления! Проверяйте состав каждой таблетки.",alt:"Разрешённые кардиологические препараты под контролем врача."},
  "Kokain": {name:"Кокаин",cat:"S6 Стимулятор / Наркотическое средство",status:"Всегда запрещён / Запрещён в соревновании (особая категория)",tue:"Нет",risk:"Высокий + уголовная ответственность",note:"Тяжёлое наркотическое средство. Строго запрещено спортивными и государственными правилами.",alt:"Только здоровый режим."},
  "Amfetamin": {name:"Амфетамин",cat:"S6 Стимулятор",status:"Запрещён в соревновании",tue:"Нет",risk:"Высокий (4 года)",note:"Искусственно подавляет усталость, провоцирует острые сердечно-сосудистые нарушения. Запрещён.",alt:"Креатин, витамины группы B, полноценный сон."},
  "Sibutramin": {name:"Сибутрамин",cat:"S6 Стимулятор",status:"Запрещён в соревновании",tue:"Нет",risk:"Высокий (4 года)",note:"Часто скрывается в капсулах и «чаях» для похудения!",alt:"Сбалансированный рацион питания."},
  "DMAA (Geranamin)": {name:"ДМАА (Геранамин)",cat:"S6 Стимулятор",status:"Запрещён в соревновании",tue:"Нет",risk:"Высокий (4 года)",note:"Встречается в предтренировочных комплексах. Резко повышает давление.",alt:"Цитрат магния, умеренный кофеин, изотоники."},
  "Psevdoefedrin": {name:"Псевдоэфедрин",cat:"S6 Стимулятор",status:"Запрещён в соревновании (>150 мкг/мл)",tue:"Нет",risk:"Высокий",note:"Содержится во многих противопростудных порошках («Терафлю», «Тайлол Хот» и др.). Отменить минимум за 24–48 часов до старта!",alt:"Парацетамол, витамин C, тёплое питьё."},
  "Kofein": {name:"Кофеин",cat:"Программа мониторинга WADA",status:"МОНИТОРИНГ (Разрешён)",tue:"Нет",risk:"Низкий (в меру безопасен)",note:"Кофеин НЕ запрещён WADA (пороговый лимит в моче отменён с 2004 года), наблюдается в Программе мониторинга. Обычный кофе/чай безопасны; энергетики не рекомендуются из-за риска скрытых стимуляторов.",alt:"Зелёный чай, натуральный зерновой кофе."},
  "Salbutamol": {name:"Сальбутамол (ингалятор)",cat:"S3 Бета-2 агонист",status:"Разрешён в ингаляции до 1600 мкг/24 ч (не более 600 мкг/8 ч)",tue:"До лимита ТИ не нужно; свыше — обязательно ТИ",risk:"Средний",note:"Разрешён только ингаляционно в пределах суточного лимита WADA. Инъекции и таблетки ПОЛНОСТЬЮ ЗАПРЕЩЕНЫ!",alt:"Согласованная с врачом доза ингалятора."},
  "Tramadol": {name:"Трамадол",cat:"S7 Наркотический анальгетик",status:"ЗАПРЕЩЁН в соревновании с 2024 года",tue:"Требуется ТИ по медпоказаниям",risk:"Высокий (2–4 года)",note:"С 1 января 2024 года трамадол запрещён в соревновательный период! Оставьте достаточный период выведения до старта.",alt:"Парацетамол, Ибупрофен, местные НПВС."},
  "Deksametazon": {name:"Дексаметазон",cat:"S9 Глюкокортикоид",status:"Запрещён в соревновании (орально/инъекции)",tue:"Требуется ТИ при медпоказаниях",risk:"Высокий",note:"Таблетки, инъекции (в/в, в/м) и ректально запрещены в соревновании. Наружные мази, капли и ингаляции обычно допустимы — уточняйте у врача.",alt:"НПВС (Ибупрофен, Диклофенак)."},
  "Paratsetamol": {name:"Парацетамол",cat:"Анальгетик-антипиретик",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно (до 3–4 г/сут)",note:"Самое безопасное жаропонижающее и обезболивающее для спортсменов. Разрешено и на соревнованиях.",alt:"Ибупрофен."},
  "Ibuprofen": {name:"Ибупрофен",cat:"НПВС (противовоспалительное)",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно",note:"Разрешён при болях в мышцах и суставах. Принимать после еды.",alt:"Парацетамол."},
  "Aspirin": {name:"Аспирин",cat:"НПВС / Антиагрегант",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно",note:"Полностью разрешён на тренировках и соревнованиях.",alt:"Парацетамол."},
  "Kreatin Monogidrat": {name:"Креатин моногидрат",cat:"Спортивная добавка",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно",note:"Самая изученная спортивная добавка. Выбирайте бренды с сертификатом Informed Sport / NSF.",alt:"Мясо, рыба."},
  "Zardob Oqsili (Whey Protein)": {name:"Сывороточный протеин (Whey)",cat:"Спортивное питание",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно (при сертификации)",note:"Белок для восстановления. Используйте только сертифицированные бренды (Informed Sport / NSF / Cologne List).",alt:"Яйца, говядина, творог."},
  "L-Karnitin": {name:"L-Карнитин",cat:"Метаболическое средство",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно",note:"Легальная и безопасная альтернатива мельдонию!",alt:"Говядина, молочные продукты."},
  "Omega-3": {name:"Омега-3 (рыбий жир)",cat:"Полезные жирные кислоты",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Безопасно",note:"Полностью разрешено для поддержки сердца и суставов.",alt:"Жирная рыба, льняное масло."},
  "Efedrin": {name:"Эфедрин",cat:"S6 Стимулятор",status:"Запрещён в соревновании (>10 мкг/мл)",tue:"ТИ по медпоказаниям",risk:"Высокий",note:"Встречается в каплях от насморка и жиросжигателях (экстракт эфедры / Ma Huang).",alt:"Парацетамол, витамин C, солевой раствор для носа."},
  "Prednizolon / Prednizon": {name:"Преднизолон / Преднизон",cat:"S9 Глюкокортикоид",status:"Запрещён в соревновании (таблетки/инъекции)",tue:"Требуется ТИ при медпоказаниях",risk:"Высокий",note:"Запрещён в соревновании системно (орально, в/в, в/м, ректально). Мази и капли обычно допустимы — уточните у врача и UzNADO.",alt:"НПВС (ибупрофен, диклофенак) по согласованию с врачом."},
  "Metilprednizolon (Medrol)": {name:"Метилпреднизолон (Медрол)",cat:"S9 Глюкокортикоид",status:"Запрещён в соревновании (таблетки/инъекции)",tue:"Требуется ТИ при медпоказаниям",risk:"Высокий",note:"Запрещён в соревновании системно (орально, в/в, в/м, ректально). Уточняйте путь введения и период выведения.",alt:"НПВС (ибупрофен, диклофенак)."},
  "Gidrokortizon": {name:"Гидрокортизон",cat:"S9 Глюкокортикоид",status:"Запрещён в соревновании (таблетки/инъекции)",tue:"Требуется ТИ при медпоказаниях",risk:"Высокий",note:"Системный приём запрещён в соревновании. Наружные кремы и мази обычно допустимы — проверьте с врачом.",alt:"НПВС по назначению врача."},
  "Terbutalin": {name:"Тербуталин",cat:"S3 Бета-2 агонист",status:"Всегда запрещён (требуется ТИ)",tue:"ДА — обязательно ТИ при астме",risk:"Высокий",note:"В отличие от сальбутамола, ингаляция и другие формы тербуталина не имеют исключения по дозе без ТИ.",alt:"Разрешённый ингалятор (например, сальбутамол) по назначению врача."},
  "Formoterol": {name:"Формотерол",cat:"S3 Бета-2 агонист",status:"Разрешён в ингаляции до 54 мкг/24 ч",tue:"При превышении лимита или другом пути введения — ТИ",risk:"Средний",note:"Входит в состав некоторых ингаляторов (Симбикорт, Фостер). Разрешён только ингаляционно в пределах лимита.",alt:"Доза ингалятора строго по назначению врача."},
  "Salmeterol": {name:"Салметерол",cat:"S3 Бета-2 агонист",status:"Разрешён в ингаляции до 200 мкг/24 ч",tue:"При превышении лимита или другом пути введения — ТИ",risk:"Средний",note:"Входит в состав ингаляторов от астмы (Серетид). Только ингаляционно в рамках суточной дозы.",alt:"Доза ингалятора строго по назначению врача."},
  "Ibutamoren (MK-677)": {name:"Ибутаморен (MK-677)",cat:"S2 Секретагог гормона роста",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Исследовательское вещество для повышения гормона роста. Запрещено и повышает риск диабета.",alt:"Режим тренировок, сна и питания."},
  "Xlortalidon": {name:"Хлорталидон",cat:"S5 Диуретик (мочегонное)",status:"Всегда запрещён",tue:"ТИ рассматривается по медпоказаниям",risk:"Высокий (до 4 лет)",note:"Встречается в препаратах от давления. Запрещён как маскирующее средство.",alt:"Разрешённый препарат от давления под контролем врача."},
  "Bumetanid": {name:"Буметанид",cat:"S5 Диуретик (мочегонное)",status:"Всегда запрещён",tue:"ТИ рассматривается по медпоказаниям",risk:"Высокий (до 4 лет)",note:"Мощный петлевой диуретик. Всегда запрещён.",alt:"Альтернативное лечение с врачом."},
  "Triamteren / Amilorid": {name:"Триамтерен / Амилорид",cat:"S5 Диуретик (мочегонное)",status:"Всегда запрещён",tue:"ТИ рассматривается по медпоказаниям",risk:"Высокий (до 4 лет)",note:"Калийсберегающие диуретики, нередко в комбинированных лекарствах от гипертонии.",alt:"Альтернативное лечение с врачом."},
  "Atsetazolamid": {name:"Ацетазоламид (Диакарб)",cat:"S5 Диуретик (мочегонное)",status:"Всегда запрещён",tue:"ТИ рассматривается по медпоказаниям",risk:"Высокий (до 4 лет)",note:"Применяется при горной болезни и глаукоме — в спорте всё равно запрещён без ТИ.",alt:"План ТИ или альтернатива с врачом."},
  "Indapamid": {name:"Индапамид",cat:"S5 Диуретик (мочегонное)",status:"Всегда запрещён",tue:"ТИ рассматривается по медпоказаниям",risk:"Высокий (до 4 лет)",note:"Встречается в лекарствах от давления (Арифон, Равел). Проверяйте состав с врачом.",alt:"Разрешённый препарат от давления."},
  "Anastrozol": {name:"Анастрозол",cat:"S4 Гормональный антагонист и модулятор",status:"Всегда запрещён",tue:"ТИ только по медпоказаниям",risk:"Высокий (4 года)",note:"Ингибитор ароматазы. Запрещён во все время.",alt:"Только под медицинским контролем."},
  "Letrozol": {name:"Летрозол",cat:"S4 Гормональный антагонист и модулятор",status:"Всегда запрещён",tue:"ТИ только по медпоказаниям",risk:"Высокий (4 года)",note:"Ингибитор ароматазы. Запрещён во все время.",alt:"Только под медицинским контролем."},
  "Modafinil": {name:"Модафинил",cat:"S6 Стимулятор",status:"Запрещён в соревновании",tue:"ТИ при нарколепсии",risk:"Высокий",note:"Стимулятор бодрствования. Запрещён в соревновательный период.",alt:"Гигиена сна, умеренный кофеин."},
  "Metilfenidat": {name:"Метилфенидат (Риталин)",cat:"S6 Стимулятор",status:"Запрещён в соревновании",tue:"ТИ при СДВГ",risk:"Высокий",note:"Препарат при СДВГ. В соревновании требуется ТИ.",alt:"Консультация врача для оформления ТИ."},
  "Beta-blokatorlar (Anaprilin, Egilok, Konkor)": {name:"Бета-блокаторы (Анаприлин, Эгилок, Конкор)",cat:"P1 Бета-блокаторы (отдельные виды спорта)",status:"Запрещены в отдельных видах спорта",tue:"Требуется ТИ в профильных видах",risk:"Зависит от вида спорта",note:"Запрещены в стрельбе, стрельбе из лука, автоспорте, бильярде, гольфе, дартсе и некоторых других видах. Уточните правила вашей федерации.",alt:"Подбор безопасного аналога с врачом."},
  "Kannabis (marixuana, gashish, THC)": {name:"Каннабис (ТГК / марихуана)",cat:"S8 Каннабиноиды",status:"Запрещён в соревновании",tue:"ТИ по медпоказаниям",risk:"Высокий",note:"ТГК запрещён в соревновании. Чистый КБД (CBD) формально допустим, но многие продукты содержат следы ТГК.",alt:"Немедикаментозное восстановление, сон, врач."},
  "Narkotik analgetiklar (Morfin, Fentanil, Metadon, Oksikodon)": {name:"Наркотические анальгетики (Морфин, Фентанил, Метадон)",cat:"S7 Наркотики",status:"Запрещены в соревновании",tue:"Требуется ТИ",risk:"Высокий (2–4 года)",note:"Сильные опиоидные анальгетики запрещены в соревновательный период.",alt:"Парацетамол, Ибупрофен по назначению врача."},
  "Trenbolon": {name:"Тренболон",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Мощный анаболический стероид, крайне токсичен для сердца, печени и психики.",alt:"Тренировки, питание, разрешённый креатин."},
  "Boldenon": {name:"Болденон",cat:"S1 Анаболический стероид",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Анаболический стероид (часто ветеринарного происхождения). Строго запрещён.",alt:"Грамотный режим тренировок и питания."},
  "DHEA (Prasteron)": {name:"ДГЭА (Прастерон)",cat:"S1 Анаболический агент",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Превращается в организме в тестостерон; встречается в некоторых БАД.",alt:"Только сертифицированные добавки с чистым составом."},
  "hCG (xorionik gonadotropin)": {name:"ХГЧ (хорионический гонадотропин)",cat:"S2 Пептидные гормоны",status:"Всегда запрещён у мужчин",tue:"ТИ только по медпоказаниям",risk:"Высокий (4 года)",note:"Стимулирует выработку тестостерона у мужчин. Запрещён во все время.",alt:"Только по медпоказаниям у врача."},
  "Kardarin (GW1516) / SR9009": {name:"Кардарин (GW1516) / SR9009",cat:"S4 Метаболический модулятор",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Исследовательское химическое соединение. Строго запрещено WADA и опасно для здоровья.",alt:"Аэробная подготовка и рациональное питание."},
  "SARMlar (Ligandrol, Andarin, RAD-140)": {name:"SARM (Лигандрол, Андарин, RAD-140)",cat:"S1 Анаболический агент (SARM)",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Селективные модуляторы андрогеновых рецепторов. Часто скрываются в БАД.",alt:"Тренировки и сертифицированное питание."},
  "BPC-157": {name:"BPC-157",cat:"S0 Неутверждённые субстанции",status:"Всегда запрещён",tue:"Нет",risk:"Высокий (4 года)",note:"Неодобренный пептид для восстановления. Запрещён WADA по классу S0.",alt:"Физиотерапия и реабилитация."},
  "Higenamin (BAD tarkibida)": {name:"Хигенамин (в составе БАД)",cat:"S3 Бета-2 агонист",status:"Всегда запрещён",tue:"Нет",risk:"Высокий",note:"Часто встречается в жиросжигателях — иногда под названием экстракта нандины или лотоса.",alt:"Проверенные продукты с открытым составом."},
  "Diklofenak": {name:"Диклофенак",cat:"Анальгетик (НПВС)",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Не входит в список WADA. Учитывайте побочные эффекты на ЖКТ и сердце — принимайте по назначению врача.",alt:"Ибупрофен."},
  "Ketorolak (Ketanov)": {name:"Кеторолак (Кетанов)",cat:"Анальгетик (НПВС)",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Не запрещён WADA. Сильное обезболивающее — принимать коротким курсом по совету врача.",alt:"Парацетамол, Ибупрофен."},
  "Analgin (Metamizol)": {name:"Анальгин (Метамизол)",cat:"Анальгетик-антипиретик",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Не входит в список WADA. Принимайте по рекомендации врача.",alt:"Парацетамол."},
  "Omeprazol": {name:"Омепразол (Омез)",cat:"Препарат для желудка (ИПП)",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Не входит в список WADA.",alt:""},
  "Antigistaminlar (Loratadin, Tsetirizin, Suprastin)": {name:"Антигистаминные (Лоратадин, Цетиризин, Супрастин)",cat:"Препарат от аллергии",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Обычные антигистаминные разрешены. Внимание: формы с пометкой «D» могут содержать псевдоэфедрин — проверяйте состав!",alt:""},
  "Antibiotiklar (Amoksitsillin, Azitromitsin, Seftriakson)": {name:"Антибиотики (Амоксициллин, Азитромицин, Цефтриаксон)",cat:"Антибиотик",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Сами антибиотики не запрещены. Однако внутривенные вливания свыше 100 мл за 12 часов могут нарушать правило M2!",alt:""},
  "Vitaminlar (C, D, B12, Magniy)": {name:"Витамины (C, D, B12, Магний)",cat:"Витамины / минералы",status:"✅ РАЗРЕШЕНО",tue:"Нет",risk:"Низкий",note:"Витамины не запрещены, но комплексные БАД могут содержать скрытые примеси — выбирайте сертифицированные марки.",alt:""},
  "Kapelnitsa (vena içiga infuziya)": {name:"Капельница (внутривенная инфузия)",cat:"M2 Химическая и физическая манипуляция",status:"ЗАПРЕЩЕНО свыше 100 мл / 12 ч",tue:"Исключение в стационаре и при экстренной помощи",risk:"Высокий",note:"Внутривенные инфузии свыше 100 мл за 12 часов запрещены (кроме стационара, операции или клинической диагностики). Перед капельницей советуйтесь с врачом и UzNADO.",alt:"Пероральные жидкости и электролиты по назначению врача."}
};

function dField(d, key){
  if(isRu()){
    var ru = RU_DRUG_DATA[d.name];
    if(ru && ru[key] !== undefined) return ru[key];
  }
  return d[key] || '';
}

/* ═══ 6. RENDER ═══ */
function card(m,q,opts){
  opts=opts||{};var d=m.drug,t=T(),kind=kindOf(d),ac=acts(kind);
  var al=(d.alias||[]).filter(function(a){return isRu() ? /[а-яё]/i.test(a) : !/[а-яё]/i.test(a);}).slice(0,6).join(', '); if(!al && d.alias) al=d.alias.slice(0,5).join(', ');
  var fix=(m.score<.985&&!opts.noFix)?'<div class="nxr-fix"><span>'+t.you+': <b>«'+esc(q)+'»</b></span><i>→</i><span>'+t.found+': <b>'+esc(dField(d,'name'))+'</b></span></div>':'';
  var conf=opts.conf?'<div class="nxr-conf" title="'+t.conf+'">'+t.conf+'<b>'+pct(m.score)+'%</b></div>':'';
  var det=
   '<div class="nxr-grid">'+
    '<div><small>'+t.wada+'</small><b>'+esc(dField(d,'cat')||'—')+'</b></div>'+
    '<div><small>'+t.hol+'</small><b>'+esc(dField(d,'status')||'—')+'</b></div>'+
    '<div><small>'+t.tue+'</small><b>'+esc(dField(d,'tue')||'—')+'</b></div>'+
    '<div><small>'+t.risk+'</small><b class="nxr-rk">'+esc(dField(d,'risk')||'—')+'</b></div>'+
   '</div>'+
   (dField(d,'note')?'<div class="nxr-note"><span>📋</span><div><small>'+t.note+'</small>'+esc(dField(d,'note'))+'</div></div>':'')+
   (dField(d,'alt')?'<div class="nxr-alt"><span>🌿</span><div><small>'+t.alt+'</small>'+esc(dField(d,'alt'))+'</div></div>':'')+
   '<div class="nxr-act"><small>'+t.todo+'</small><ul>'+ac.map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ul></div>';
  var head='<div class="nxr-top"><div class="nxr-ico">'+ICON[kind]+'</div><div class="nxr-ttl"><div class="nxr-st">'+t[kind]+'</div><div class="nxr-nm">'+esc(dField(d,'name'))+'</div>'+(al?'<div class="nxr-al">'+t.syn+': '+esc(al)+'</div>':'')+'</div>'+conf+'</div>';
  if(opts.compact){
    return '<details class="nxr nxr-'+kind+'"'+(kind==='red'?' open':'')+'><summary>'+head+'</summary>'+fix+det+'</details>';
  }
  return '<div class="nxr nxr-'+kind+'">'+head+fix+det+'</div>';
}
function chips(list){
  return list.map(function(m){return '<button type="button" class="nxr-chip nxr-c-'+kindOf(m.drug)+'" data-q="'+esc(dField(m.drug,'name'))+'">'+ICON[kindOf(m.drug)]+' '+esc(dField(m.drug,'name'))+'</button>';}).join('');
}
function officialLinks(){
  var t=T();
  return '<div class="nxr-links"><small>'+t.official+'</small><a href="https://www.wada-ama.org/en/prohibited-list" target="_blank" rel="noopener noreferrer">'+t.wl+'</a><a href="https://www.globaldro.com/" target="_blank" rel="noopener noreferrer">'+t.gd+'</a><a href="https://talim-uznada.uz/landing" target="_blank" rel="noopener noreferrer">'+t.un+'</a></div>';
}
function intentBox(it){
  var t=T(),rel=(it.d||[]).map(byName).filter(Boolean).map(function(d){return {drug:d};});
  return '<div class="nxr-adv"><div class="nxr-adv-h">💡 '+t.adv+'</div><p>'+esc(it.t[isRu()?'ru':'uz'])+'</p>'+(rel.length?'<small>'+t.rel+'</small><div class="nxr-chips">'+chips(rel)+'</div>':'')+'</div>';
}
function notFound(q,r,it){
  var t=T(),sh=stemHints(q),near=(r.near||[]).filter(function(m){return m.score>=.72;}).slice(0,4);
  return '<div class="nxr nxr-nf"><div class="nxr-top"><div class="nxr-ico">🔍</div><div class="nxr-ttl"><div class="nxr-st">'+t.sN.toUpperCase()+'</div><div class="nxr-nm">«'+esc(q)+'» '+t.nfT+'</div></div></div>'+
   '<div class="nxr-warnbox">⚠️ '+t.nfWarn+'</div>'+
   (sh.length?'<div class="nxr-stem"><small>'+t.stem+'</small>'+sh.map(function(s){return '<p>🧬 '+esc(s[isRu()?'ru':'uz'])+'</p>';}).join('')+'</div>':'')+
   (near.length?'<div class="nxr-near"><small>'+t.didyou+'</small><div class="nxr-chips">'+chips(near)+'</div></div>':'')+
   officialLinks()+'</div>';
}
function one(q,compact,ingredientOnly){
  var r=search(q),ru=isRu(),rule=r.exactRule,year=window.DrugLookup.year();
  var src=window.DrugLookup.sources[year], title, body, kind='orange', top=null;
  if(r.exactProduct&&!ingredientOnly){
    var p=r.exactProduct;
    var components=p.ingredients.map(function(n){return '<div class="nxr-part">'+one(n,true,true).html+'</div>';}).join('');
    var productHtml='<div class="nxr nxr-orange"><div class="nxr-top"><div class="nxr-ico">⚠️</div><div class="nxr-ttl"><div class="nxr-st">'+
      esc(ru?'Состав по архивному источнику':'Arxiv manbasidagi tarkib')+'</div><div class="nxr-nm">'+esc(ru?p.ru:p.name)+'</div></div></div>'+
      '<div class="nxr-note">'+esc(p.form)+' · '+esc(p.manufacturer)+' · '+esc(p.year)+'</div>'+
      '<div class="nxr-warnbox">'+esc(ru?'Сверьте состав и форму с упаковкой. Статус продукта не подтверждён.':'Tarkib va shaklni qadoqdan tekshiring. Mahsulot holati tasdiqlanmagan.')+'</div>'+
      components+'<div class="nxr-links"><a target="_blank" rel="noopener noreferrer ym-disable-tracklink" href="'+esc(p.source)+'">'+
      esc(ru?'Источник':'Manba')+' · '+esc(p.registration)+'</a></div></div>';
    return {html:productHtml,kind:'orange',status:'unknown',top:null};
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
  return {html:h+officialLinks()+'</div>',kind:'nf',status:'unknown',top:null};
}
function splitQ(q){
  return q.split(/[,;+\n]+|\s(?:va|и|and|&)\s/i).map(function(s){return s.trim();}).filter(Boolean);
}
function run(q){
  var t0=(window.performance&&performance.now)?performance.now():Date.now(),t=T();
  if(q.length>2500)return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Сократите запрос.':'So‘rovni qisqartiring.')+'</div>',nf:true,tops:[]};
  var parts=window.DrugLookup.isExact(q)?[q]:splitQ(q);if(!parts.length)return {html:'',nf:false,tops:[]};
  if(parts.length>1&&!window.DrugLookup.ready()&&parts.some(function(p){return !window.DrugLookup.isExact(p);})){
    window.DrugLookup.warm();
    return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Справочник загружается. Уточните полное название или повторите поиск.':'Ma’lumotnoma yuklanmoqda. To‘liq nomni aniqlang yoki qidiruvni takrorlang.')+'</div>',nf:true,tops:[]};
  }
  if(parts.length>50)return {html:'<div class="nxr-warnbox">'+esc(isRu()?'Проверяйте не более 50 веществ за раз.':'Bir vaqtda 50 tagacha moddani tekshiring.')+'</div>',nf:true,tops:[]};
  var multi=parts.length>1,res=parts.map(function(p){return {q:p,o:one(p,multi)};});
  var html='<div class="nxr-wrap">';
  if(multi){
    var c={always:0,competition:0,conditional:0,unknown:0};
    res.forEach(function(x){c[x.o.status||'unknown']++;});
    var labels=isRu()?['Запрещено всегда','Запрещено в соревновании','Условия','Не подтверждено']:
      ['Har doim taqiqlangan','Musobaqada taqiqlangan','Shartli','Tasdiqlanmagan'];
    html+='<div class="nxr-sum"><b>'+t.sumT+'</b><span class="s-red">🚫 '+c.always+' '+esc(labels[0])+'</span><span class="s-mix">⚠️ '+c.competition+' '+esc(labels[1])+' · '+c.conditional+' '+esc(labels[2])+'</span><span class="s-nf">🔍 '+c.unknown+' '+esc(labels[3])+'</span></div>';
    if(res.some(function(x){return x.o.cls==='S5';})&&res.some(function(x){return x.o.cls==='S3';})){
      html+='<div class="nxr-warnbox">'+esc(isRu()?'Для сочетания диуретиков S5 с некоторыми веществами с порогом действуют дополнительные правила WADA. Уточните их у антидопинговой организации.':'S5 diuretiklari ayrim chegaraviy moddalar bilan qo‘llanganda WADAning qo‘shimcha qoidalari bor. Antidoping tashkiloti bilan aniqlashtiring.')+'</div>';
    }
    res.forEach(function(x){html+='<div class="nxr-part"><div class="nxr-q">«'+esc(x.q)+'»</div>'+x.o.html+'</div>';});
  }else html+=res[0].o.html;
  var ms=((window.performance&&performance.now)?performance.now():Date.now())-t0;
  html+='<div class="nxr-foot"><span>⚡ '+(ms<1?'<1':ms.toFixed(1))+' '+t.ms+'</span><span>'+esc(window.DrugLookup.ready()?(isRu()?'Правила WADA и справочные данные RxNorm. Проверяйте состав препарата.':'WADA qoidalari va RxNorm ma’lumotnomasi. Dori tarkibini tekshiring.'):(isRu()?'Справочник RxNorm пока недоступен.':'RxNorm ma’lumotnomasi hozircha yuklanmagan.'))+'</span></div></div>';
  return {html:html,nf:res.every(function(x){return x.o.kind==='nf';}),tops:res.map(function(x){return x.o.top;}).filter(Boolean)};
}

/* ═══ 7. AUTOCOMPLETE + OXIRGI QIDIRUVLAR ═══ */
function suggest(q){
  q=q.trim();if(flat(q).replace(/ /g,'').length<2)return [];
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
  var m=sugList[i];if(!m)return;var inp=$('#ai-drug-input');inp.value=m.drug.name;hideSug();window.aiCheckDrug();
}
function setActive(n){
  var items=sugBox?sugBox.querySelectorAll('.nx-sg'):[];
  for(var i=0;i<items.length;i++)items[i].classList.toggle('on',i===n);
  sugIdx=n;
}
function getRecent(){return [];}
function remember(names){}
function paintRecent(){
  var box=$('#nx-recent');if(!box)return;
  var r=getRecent();
  box.innerHTML=r.length?('<small>'+T().recent+'</small>'+r.map(function(n){return '<button type="button" class="nxr-chip" data-q="'+esc(n)+'">'+esc(n)+'</button>';}).join('')):'';
}

/* ═══ 8. ULASH (eski funksiyalar o'rniga) ═══ */
window.aiCheckDrug=function(){
  var inp=$('#ai-drug-input'),res=$('#ai-result');if(!inp||!res)return;
  var q=inp.value.trim();hideSug();
  if(!q){res.innerHTML='';return;}
  var o=run(q);res.innerHTML=o.html;remember(o.tops);
};
var lt=null;
window.aiLiveSuggest=function(){
  var inp=$('#ai-drug-input');if(!inp)return;var v=inp.value;
  var result=$('#ai-result');if(result)result.innerHTML='';
  showSug(v);clearTimeout(lt);
  if(v.trim().length>=4)lt=setTimeout(function(){var q=inp.value.trim();if(q.length>=4){hideSug();var o=run(q);$('#ai-result').innerHTML=o.html;}},450);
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
  D.addEventListener('drug-lookup-ready',function(){
    var ai=$('#ai-drug-input'), ar=$('#ai-result'), di=$('#drug-input'), dr=$('#drug-results');
    if(ai&&ai.value.trim()&&ar&&ar.innerHTML)ar.innerHTML=run(ai.value.trim()).html;
    if(ai&&D.activeElement===ai&&ai.value.trim())showSug(ai.value);
    if(di&&di.value.trim()&&dr&&dr.innerHTML)window.checkDrug();
  });
  var inp=$('#ai-drug-input');
  if(inp){
    inp.removeAttribute('oninput');inp.removeAttribute('onkeydown');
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
    var rc=D.createElement('div');rc.id='nx-recent';rc.className='nx-recent';
    var ql=$('#ai-quick-list');if(ql&&ql.parentNode)ql.parentNode.insertBefore(rc,ql);paintRecent();
  }
  var di=$('#drug-input');if(di){di.removeAttribute('oninput');di.addEventListener('input',window.checkDrug);}
  D.addEventListener('mousedown',function(e){
    var s=e.target.closest&&e.target.closest('.nx-sg');
    if(s){e.preventDefault();pickSug(+s.getAttribute('data-i'));return;}
    if(!(e.target.closest&&e.target.closest('.nx-ai-field')))hideSug();
  });
  D.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('.nxr-chip');if(!c)return;
    var q=c.getAttribute('data-q');if(!q)return;
    var inDb=c.closest&&c.closest('#drug-results');
    if(inDb&&$('#drug-input')){$('#drug-input').value=q;window.checkDrug();}
    else{var i2=$('#ai-drug-input');if(i2){i2.value=q;window.aiCheckDrug();}}
  });
}
window.NXSearch={search:search,run:run,suggest:suggest,flat:flat,size:function(){return drugDB.length;},version:'2.0'};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();

window.NXSearch.refreshLang = function(){ try{ paintRecent(); var ai=$('#ai-drug-input'), ar=$('#ai-result'); if(ai&&ai.value.trim()&&ar&&ar.innerHTML) window.aiCheckDrug(); var di=$('#drug-input'), dr=$('#drug-results'); if(di&&di.value.trim()&&dr&&dr.innerHTML) window.checkDrug(); }catch(e){} };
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
