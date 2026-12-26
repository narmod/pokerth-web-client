// ── help/content/az.mjs — Azerbaijani (Azərbaycanca) help corpus ────────────────────
//
// Same structure as en.mjs (reference): chapters[] → { id, icon, title,
// sections[] }, section = { id, t, b[], list[], keys[[kbd,label]], note }.
// Poker action terms (Fold, Check, Call, Bet, Raise, All-In) and the hand
// names of the rules chapter stay in English, as in the other help corpora.
export const help = {
  chapters: [
    {
      id: "start", icon: "🚀", title: "Başlanğıc",
      sections: [
        { id: "modes",
          t: "Oynamağın üç yolu",
          b: [
            "Giriş ekranında necə oynamaq istədiyinizi seçin."],
          list: [
            "İnternet — rəsmi pokerth.net serverində onlayn oynayın. Normal oyunları dərhal oynamaq üçün qonaq kimi daxil olun, ya da Reytinq oyunları, reytinqlər və çat üçün pulsuz pokerth.net hesabı ilə daxil olun (pokerth.net-də qeydiyyatdan keçin).",
            "Lokal / məşq — botlara qarşı oflayn oynayın. Heç nə quraşdırmaq lazım deyil, bağlantısız işləyir və irəlilədikcə kubokları açır.",
            "LAN / Xüsusi server — lokal şəbəkənizdəki, öz kompüterinizdəki və ya internetdəki PokerTH serverinə qoşulun. Hesab yoxdur: sadəcə ləqəb seçin. Server siyahısı bu saytın təqdim etdiyi serverləri göstərir, məsələn, ictimai demo serveri, “Serverimi təklif et” isə sizinkinin əlavə olunmasını xahiş edir."] },
        { id: "acehelp", t: "Tuzun köməyi",
          b: ["Tuzun köməyi veb-klientin maskotu olan Tuzu bələdçiyə çevirir: razılaşdıqdan sonra kiçik Tuz sağ aşağı küncdə yerləşir və olduğunuz yerdə vacib olanı izah edir — əsl tətbiqdə, əsl masalarda. O, ilk açılışda bir dəfə təklif olunur. Giriş ekranındakı və başlıq menyularındakı “Tuzun köməyi” düyməsi məsləhətlər söndürülü olsa belə, istənilən vaxt onun menyusunu açır: “Daha çox kömək” (bütün kömək, axtarışla), “Bu nədir?” və “Məsləhətləri yandır” və ya “Söndür” (həmçinin Əlavə seçimlər → Köməkçi bölməsində).",
              "pokerth.net lobbisində o, başlamağa ən yaxın olan reytinq oyununu göstərir və ona qoşulmağı təklif edir — açıq oyun yoxdursa, birini yaratmağı (hesabı olan istənilən oyunçu yarada bilər; qonaqlar Normal oyunlar oynayır). Oyunçu gözləyən reytinq masasında masa dolarkən reytinqi izah edir, sonra isə yerinizi və xallarınızı bildirir. Hər məsləhət bir dəfə göstərilir: “Sonra” onu Tuzun üzərindəki nişana yığır, ona toxunduqda isə yenidən göstərilir. O, əl gedərkən heç vaxt danışmır — amma masada ondan yenə də soruşa bilərsiniz. Menyusunu açmaq üçün ona toxunun: “Daha çox kömək” (bütün kömək, axtarışla), “Bu nədir?” — sonra ekranda istənilən şeyə toxunun, o, nə etdiyini izah edəcək; onun balonlarının küncündəki sarı “?” də eyni işi görür —, “Ekranın məsləhəti”, “Söndür” və ya “Bütün məsləhətləri yenidən göstər”."],
          note: "Arabir, giriş ekranında və ya lobbidə heç kim ekrana toxunmayanda Tuz qısa, əyləncəli bir səhnə oynayır. Tuzun köməyi aktiv olanda o, öz yerindən yola düşür və ora qayıdır, özü də heç vaxt gözləyən məsləhət olanda yox. Azaldılmış effektlər və ya azaldılmış hərəkət rejimində səhnələr olmur və Tuzun yerinə sadə mətn balonu görünür. Artıq gördükləriniz pokerth.net hesabınızla birlikdə saxlanılır. (⚙ Əlavə seçimlər → Köməkçi → Tuzun hərəkətləri: səhnələr, rəqslər və reaksiyalar)" },
        { id: "lan",
          t: "LAN / xüsusi server",
          b: [
            "Üçüncü rejim sizin və ya dostunuzun işlətdiyi istənilən PokerTH serverinə qoşulur — ev şəbəkəsində, şəxsi VPS-də, istənilən yerdə. Serverin ünvanını və portunu daxil edin, server şifrələnmiş port istifadə edirsə TLS-i işarələyin və ləqəblə daxil olun (server icazə verirsə qonaq girişi işləyir). Bundan sonra masada hər şey rəsmi serverdəki kimi işləyir.", "Bu sayt LAN serverlərini siyahıya aldıqda, ünvan yazmaq əvəzinə Server siyahısında birini seçin: yaşıl nöqtə onun onlayn olduğunu, yanında da oradakı oyunçuların sayını göstərir. Öz serverinizi siyahıya saldırmaq üçün siyahının sonundakı Serverimi təklif et bəndini seçin, onun ünvanını və portunu daxil edin, bağlantını yoxlayın, sonra sorğunu göndərin; adminlər onu təsdiqlədikdən sonra o, hamı üçün siyahıda görünür. Server İnternetdən əlçatan olmalıdır. Formanın son hissəsi yalnız adminlər üçündür — ləqəbiniz, qeyd və istəsəniz əlaqə, onlar qərar verən kimi silinir; tədbir serverinin son günü ola bilər, ondan sonra o, siyahıdan özü çıxır."] },
        { id: "nearby", t: "Yaxınlıqda oyna (internetsiz)",
          b: ["LAN rejimində Server siyahısındakı «👥 Yaxınlıqda oyna» eyni otaqdakı insanlara internetsiz və serversiz birlikdə oynamağa imkan verir: bir telefon oyunu qurur, digərləri eyni Wi-Fi ilə qoşulur."],
          list: ["Ev sahibi: «Oyun qur», sonra hər qonaq üçün «Oyunçu əlavə et» düyməsinə toxun (başlıq və ya oyun menyusu). Qonaq QR kodunu tətbiqdə və ya telefonun kamerası ilə skan edir; sonra sən onun ekranındakı kodu skan edirsən. «Paylaş…» və «Keçidi kopyala» da işləyir.", "Qonaq: «Oyuna qoşul» düyməsinə toxun, ev sahibinin kodunu skan et və ya yapışdır, sonra öz kodunu ev sahibinə göstər. Ev sahibinin lobbisinə düşürsən: eyni anda bir masa, boş yerləri botlar tuta bilər, 📊 isə axşamın xal cədvəlini göstərir."],
          note: "Hər iki telefon eyni Wi-Fi-da və tətbiqin eyni versiyasında olmalıdır; qonaq şəbəkələri bunu tez-tez bloklayır. Oyun zamanı əlaqən kəsilsə, yerin 2 dəqiqə gözləyir: geri almaq üçün yenidən cütləş. Ev sahibi çıxsa, oyun bitir." },
        { id: "famboard",
          t: "Ailə reytinq cədvəli",
          b: [
            "Yalnız şəxsi serverlərdə və LAN oyunlarında klient hər ləqəb üçün ümumi statistikanı saxlayır — oynanılan və qazanılan əllər və oyunlar, ən böyük qazanc, ən yaxşı seriya — və onu server vasitəsilə paylaşır ki, masa ətrafındakı hər cihaz eyni reytinq cədvəlini görsün. pokerth.net oyunları heç vaxt bu şəkildə izlənilmir, məşq rejiminin statistikası isə tamamilə ayrı saxlanılır.",
            "Bu oyunlarda kubok düyməsi reytinq pəncərəsini LAN vərəqində açır: bütün oyunçular, bir neçə meyara görə sıralana bilər.", "LAN serveri siyahısındakı hər serverin öz reytinq cədvəli var; o, server təklif edilərkən seçilmiş qrafikə uyğun olaraq sıfırlanır (bunu yalnız adminlər dəyişə bilər). Yerli server və əl ilə yazılmış ünvanlar saytın əsas reytinq cədvəlini paylaşır."] },
        { id: "language",
          t: "Dil",
          b: [
            "İnterfeys 83 dildə mövcuddur. Onu istənilən vaxt Əlavə seçimlərdə (dişli çarx menyusu) İstifadəçi interfeysi bölməsində dəyişin. Poker hərəkət terminləri (Fold, Check, Call, Bet, Raise, All-In) masaüstü klientdə olduğu kimi ənənəyə görə ingiliscə qalır."] },
        { id: "pwa",
          t: "Tətbiq kimi quraşdırın",
          b: [
            "Bu klient Progressive Web App-dır: onu brauzer menyusundan (və ya başlıqdakı quraşdırma düyməsindən) quraşdıraraq öz ikonu olan tam ekran tətbiq əldə edə bilərsiniz. Quraşdırıldıqdan sonra dərhal açılır və məşq rejimi tamamilə oflayn işləyir."],
          list: ["Android (Chrome, Edge, Samsung Internet, Firefox): başlıqdakı quraşdırma düyməsinə toxunun və ya brauzer menyusunu (⋮ və ya ≡) açıb “Tətbiqi quraşdır” və ya “Əsas ekrana əlavə et” seçin, sonra təsdiqləyin.",
            "iPhone / iPad: Paylaş düyməsinə toxunun (yuxarı oxlu kvadrat; son iOS-da ⋯ menyusunda ola bilər), “Əsas ekrana əlavə et” seçin, sonra “Əlavə et”. Safari bunu edir; son iOS versiyalarında Chrome və Edge-dən də mümkündür.",
            "Kompüter: Chrome və ya Edge-də başlıqdakı quraşdırma düyməsinə və ya ünvan çubuğunun sağındakı quraşdırma ikonuna klikləyin (yaxud menyu ⋮ / ⋯ → “Quraşdır”); Mac-də Safari-də: Fayl → “Dok-a əlavə et”."],
          note: "Tuzun köməyi cihazınız üçün addımları göstərir: Tuza toxunun → “Tətbiqi quraşdırın”. Quraşdırılmış tətbiqdən istifadə edərkən quraşdırma düyməsi və bu menyu bəndi yox olur; bundan sonra onu ikonundan açın." },
        { id: "platforms",
          t: "Platformalar və brauzerlər",
          b: [
            "Klient istənilən sistemdə istənilən müasir brauzerdə işləyir — Windows, macOS, Linux, Android, iOS. Bir neçə funksiya daha yeni brauzer API-lərinə əsaslanır; API olmadıqda funksiya sınmaq əvəzinə özünü gizlədir və ya səbəbini izah edir. Bilməli olduğunuz əsas fərqlər:"],
          list: [
            "Chrome / Edge (masaüstü): hər şey işləyir, .pdb jurnalının qovluğa yazılması da daxil.",
            "Firefox: .pdb jurnalının qovluğa yazılmasından başqa hər şey (API hələ mövcud deyil).",
            "Safari / iOS: quraşdırma Paylaş → Əsas ekrana əlavə et vasitəsilədir; vibrasiya yoxdur; iPhone-da tam ekran məhduddur; səs ilk toxunuşunuzdan sonra başlayır.",
            "Android: Chromium brauzerlərində tam dəstək, vibrasiya və Geri düyməsinin davranışı daxil."] },
        { id: "avatar",
          t: "Ləqəb və avatar",
          b: [
            "Qoşulmazdan əvvəl giriş ekranında ləqəbinizi və avatarınızı seçin. pokerth.net-də ləqəbiniz hesab adınızdır; avatarlar avatar serveri vasitəsilə digər oyunçularla paylaşılır.",
            "Avatarınız qoşulanda göndərilir və bütün oyunçular eyni avatarı görür. Qoşulu olarkən onu dəyişsəniz, yeni avatar növbəti qoşulmanızdan tətbiq olunur. Baş hərf (Aa) göndərilmir: digər oyunçular standart avatarı görür."] }
      ]
    },
    {
      id: "rules", icon: "🃏", title: "Poker qaydaları",
      sections: [
        { id: "basics",
          t: "Qısaca Texas Hold’em",
          b: [
            "PokerTH No-Limit Texas Hold’em oynayır. Hər oyunçu iki şəxsi kart (cib kartları) alır. Sonra masanın ortasına beş ümumi kart üzü yuxarı paylanır. İki kartınızın və beş ümumi kartın istənilən birləşməsindən düzələn ən yaxşı beş kartlıq kombinasiya bankı qazanır."] },
        { id: "blinds",
          t: "Blaindlər və diler düyməsi",
          b: [
            "Hər əldən əvvəl iki məcburi mərc bankı başladır: diler düyməsinin solundakı iki oyunçunun qoyduğu kiçik blaind və böyük blaind. Düymə hər əldən sonra saat əqrəbi istiqamətində bir yer irəliləyir, beləliklə hamı növbə ilə blaind ödəyir. Oyun davam etdikcə blaindlər müntəzəm aralıqlarla artır.",
            "Masada düymə və blaindlər fişkalarla işarələnir: D (diler), SB (kiçik blaind), BB (böyük blaind)."] },
        { id: "streets",
          t: "Dörd mərc raundu",
          list: [
            "Pre-flop — cib kartları paylandıqdan sonra ilk mərc raundu böyük blaindin solundan başlayır.",
            "Flop — üç ümumi kart açılır, ardınca mərc raundu gəlir.",
            "Turn — dördüncü ümumi kart, sonra daha bir mərc raundu.",
            "River — beşinci və sonuncu ümumi kart, sonra son mərc raundu."],
          b: [
            "Əldə qalan hər oyunçu banka eyni məbləğ qoyduqda (və ya all-in olduqda) mərc raundu bitir."] },
        { id: "actions",
          t: "Növbəniz gələndə nə edə bilərsiniz",
          list: [
            "Fold — əldən imtina edin. Kartlarınız atılır və artıq bank uğrunda mübarizə aparmırsınız.",
            "Check — mərc qoymadan keçin. Yalnız call ediləcək heç nə olmadıqda mümkündür.",
            "Call — cari mərcə bərabərləşdirin.",
            "Bet — bu küçədə hələ heç kim mərc qoymayıbsa, mərci açın.",
            "Raise — mövcud mərci artırın. Minimum raise əvvəlki mərcə və ya raise-ə bərabərdir.",
            "All-In — bütün stekinizi qoyun. Əhatə etdiyiniz məbləğə qədər əldə qalırsınız."] },
        { id: "showdown",
          t: "Showdown və bölünən banklar",
          b: [
            "River mərc raundundan sonra birdən çox oyunçu qalırsa, kartlar açılır və ən yaxşı kombinasiya qazanır — qalib kombinasiya ümumi kartların altında göstərilir. Oyunçu tam mərclərdən az məbləğə all-in olduqda yan banklar yaranır: hər oyunçu yalnız töhfə verdiyi bank hissəsini qazana bilər. Bərabər kombinasiyalar bankı bölür.",
            "Hamı kartlarını açmalı deyil: sonuncu mərc və ya raise edən oyunçudan başlayaraq, kart yalnız artıq açıq olanı üstələyirsə göstərilir. Kartlarını atmaq hüququ olan hər kəs onları gizli saxlayır və yenə də açmaq üçün Göstər düyməsi alır."] },
        { id: "hands",
          t: "Kombinasiyaların sıralaması",
          b: [
            "Ən zəifdən ən güclüyə:"],
          list: [
            "1. Yüksək kart — kombinasiya yoxdur; ən yüksək kart həll edir.",
            "2. Cüt — eyni dəyərli iki kart.",
            "3. İki cüt — iki fərqli cüt.",
            "4. Üçlük — eyni dəyərli üç kart.",
            "5. Streyt — ardıcıl beş kart (Tuz yüksək və ya aşağı sayılır).",
            "6. Flaş — eyni rəngdə beş kart.",
            "7. Full-hauz — üçlük üstəgəl cüt.",
            "8. Kare — eyni dəyərli dörd kart.",
            "9. Streyt flaş — hamısı eyni rəngdə olan streyt.",
            "10. Royal flaş — Ondan Tuza qədər, hamısı eyni rəngdə. Mümkün olan ən yaxşı kombinasiya."] }
      ]
    },
    {
      id: "game", icon: "🎮", title: "Oyun ekranı",
      sections: [
        { id: "actionbar",
          t: "Hərəkət paneli",
          b: [
            "Növbəniz gələndə aşağıdakı hərəkət paneli dörd düyməyə qədər işıqlanır: Fold (qırmızı), Check / Call (mavi), Bet / Raise (yaşıl — vurğulanan əsas hərəkət) və All-In (tünd qırmızı). Check / Call düyməsi call ediləcək dəqiq məbləği göstərir; Bet / Raise qoymaq üzrə olduğunuz məbləği göstərir. River-dən sonra All-In kartlarınızı açmaq üçün Göstər düyməsinə çevrilə bilər."] },
        { id: "betctl",
          t: "Mərcinizi seçmək",
          b: [
            "Raise məbləğini rəqəm sahəsi, sürüşdürücü və ya sürətli 1/3 · 1/2 · Bank düymələri (cari bankın hissələri) ilə təyin edin. Məbləğlər avtomatik yuvarlaqlaşdırılır və minimum ilə maksimum qanuni raise arasında saxlanılır. Böyük blaindlərlə düşünməyi üstün tutursunuzsa, bir seçim bütün məbləğləri fişkalar əvəzinə BB ilə göstərir.",
              'Məbləğlər big blind ilə göstəriləndə mərcini də BB ilə daxil edirsən (onluq kəsrlər olar, məs. 2,5). İstənilən stack-ə klik BB ilə fişlər arasında keçid edir. Siçanın təkəri sürgünü hərəkət etdirir: BB-də hər addımda yarım BB, fişlərdə sürgünün bir addımı.'] },
        { id: "preselect",
          t: "Hərəkəti əvvəlcədən seçmək",
          b: [
            "Növbəniz gəlməzdən əvvəl hərəkəti əvvəlcədən hazırlaya bilərsiniz: düyməyə toxunun, o qızılı çərçivə və kiçik qızılı nöqtə alır. Növbəniz gələndə hərəkət dərhal icra olunur. Əvvəlcədən seçilmiş Fold, check pulsuz olduqda avtomatik Check-ə çevrilir — heç vaxt boşuna fold etmirsiniz. Əvvəlcədən seçimlər hər yeni əldə, küçə dəyişəndə və showdown-da sıfırlanır, vəziyyət dəyişdikdə isə (məsələn call məbləği dəyişəndə) ləğv olunur."] },
        { id: "automodes",
          t: "Avto rejimlər",
          b: [
            "Hərəkət düymələrinin yanındakı açılan siyahı üç oyun rejimi təklif edir: Əl ilə, Avto Check/Call və Avto Check/Fold. Avto rejimlər siz geri keçənə qədər sizin yerinizə oynayır — hərəkətə istənilən əl ilə klik dərhal Əl ilə rejiminə qaytarır."] },
        { id: "readtable",
          t: "Masanı oxumaq",
          b: [
            "Hər oyunçu qutusu avatarı, adı, steki və cari mərci göstərir. Diler və blaindlər D / SB / BB fişkaları ilə işarələnir. Qutudakı rəngli nişan oyunçunun son hərəkətini göstərir; nazik mavi zolaq onun düşünmə vaxtını geri sayır. Növbəsi olan oyunçunun qutusu parlayır; öz qutunuz isə növbəniz gələndə döyünən qızılı çərçivə alır.",
            "Masanın üstündəki vəziyyət zolağı ümumi bankı, cari küçənin mərclərini, mərhələni (Pre-flop, Flop, Turn, River), oyun və əl nömrələrini göstərir. Fold edən oyunçuların kartları yarımşəffafdır; çıxan oyunçular solğunlaşdırılır. Əlin sonunda qalib pəncərəsi kimin nə qazandığını yekunlaşdıra bilər — onu seçimlərdə söndürmək olar."] },
        { id: "seatlayout",
          t: "Oturacaqların yerləşməsi",
          b: [
            "Veb genişləndirməsi olaraq oyunçu qutularının düzülüşünü Əlavə seçimlər → Oturacaqlar bölməsində seçmək olar: Avtomatik rəsmi klienti izləyir (portretdə sabit yerlər, albomda hesablanmış ellips), ya da Portret və ya Albom düzülüşünü məcburi edin — Fərdi isə hər oturacağı özünüz yerləşdirməyə imkan verir: hər qutunu tam istədiyiniz yerə dartdığınız redaktə rejimi açılır və düzülüş saxlanılır."] },
        { id: "zoom",
          t: "Masanın yaxınlaşdırılması (telefonlar)",
          b: [
            "Kiçik ekranlarda böyüdücü düymələri masanı yaxınlaşdırır (2×) və barmaqla sürüşdürə bilərsiniz — yalnız hərəkət paneli sabit qalır; öz qutunuz da böyüdülür və növbəniz gələndə görünüş ona qayıdır. Görünüş avtomatik olaraq aktiv oturacağı izləyir və showdown-da ümumi görünüş üçün geri uzaqlaşır. Bunu Əlavə seçimlərdə söndürmək olar. Növbənizdə ümumi kartlar görünüşdən kənardadırsa, masanın yuxarısında onların kiçik surəti görünür; kartlara keçib qayıtmaq üçün ona toxunun."],
          note: "Telefon və planşetlərdə brauzerin öz iki barmaqla yaxınlaşdırması standart olaraq bloklanıb ki, yaxınlaşdırma jesti əlin ortasında təsadüfən işə düşməsin; istəsəniz onu Əlavə seçimlər → İstifadəçi interfeysi bölməsində yenidən aktivləşdirin." },
        { id: "protections",
          t: "Anti-peek və təsadüfi call-dan qoruma",
          b: [
            "İki istəyə bağlı qoruma: Anti-peek öz kartlarınızı onlara toxunana qədər gizli saxlayır (kimsə ekranınızı görə bildikdə faydalıdır), təsadüfi call qoruması isə böyük raise-dən dərhal sonra Call düyməsini qısa müddətə bloklayır ki, daha kiçik call-a yönəlmiş toxunuş təsadüfən artırılmış məbləğə düşməsin. Hər ikisi Əlavə seçimlərdədir."] }
      ]
    },
    {
      id: "info", icon: "📊", title: "Məlumat paneli",
      sections: [
        { id: "open",
          t: "Panelin açılması",
          b: [
            "Oyun zamanı məlumat paneli başlıqdan (və ya Alt+L / Alt+I ilə) açılır və üç vərəqi var: Jurnal, Şanslar və Statistika. Telefonlarda masanın üstündə üzür; daha böyük ekranlarda dartıla və ölçüsü dəyişdirilə bilən pəncərədir — köçürmək üçün ⣿ tutacağından, ölçüsünü dəyişmək üçün kənarlarından tutun. Onun mövqeyi yadda saxlanılır."] },
        { id: "log",
          t: "Oyun jurnalı",
          b: [
            "Jurnal vərəqi bütün oyunu əl-əl qeyd edir: blaindlər, məbləğləri ilə hər hərəkət, açılan kartlar və qaliblər, tez oxunması üçün rənglərlə kodlaşdırılıb. Sessiyanı sonra nəzərdən keçirmək istəsəniz, ixrac düyməsi jurnalı fayl kimi saxlayır."] },
        { id: "odds",
          t: "Şanslar (ehtimal monitoru)",
          b: [
            "Şanslar vərəqi cari əliniz üçün 10 kombinasiya kateqoriyasının hər biri ilə — Yüksək kartdan Royal flaşa qədər — başa çatmağın canlı ehtimalını göstərir, hər biri ikonu, faizi və zolağı ilə. Fold etdikdən sonra görüntü boz rəngə keçir. O, yalnız öz kartlarınızdan və ümumi kartlardan istifadə edir: rəqiblərinizin göstərmədiyi heç nəyi görmür."] },
        { id: "journal",
          t: "Əl jurnalları və Jurnallar pəncərəsi",
          b: [
            "Canlı jurnaldan əlavə, oynadığınız hər əl rəsmi klientin .pdb jurnal faylları ilə eyni formatda brauzerinizdə lokal olaraq qeyd olunur. Jurnallar pəncərəsi (Əlavə seçimlər → Jurnal mesajları → Jurnalları idarə et…) sessiyalarınızı siyahılayır və onlarla işləməyə imkan verir: axtarış və vurğulama ilə sessiyanı önizləyin, oyuna görə filtrləyin, HTML və ya sadə mətn kimi ixrac edin, xam .pdb faylını saxlayın və ya masaüstü klientin qeyd etdiyi .pdb-ni idxal edin. Sessiyalar bir-bir və ya hamısı birdən (təsdiqlə) silinə bilər, avtomatik saxlama parametri isə yalnız son 7, 30, 90, 180 və ya 365 günü saxlaya bilər. Özünüzün idxal etdiyi jurnallar heç vaxt avtomatik silinmir. İkinci parametr neçə sessiyanın saxlanılacağını məhdudlaşdırır və siyahı sütunu dartılaraq genişləndirilə bilər.",
            "Bir anda bir neçə sessiyanı silmək üçün Seç… düyməsi siyahını işarə qutularına çevirir: silmək istədiklərinizi işarələyin və Sil düyməsi bir təsdiqdən sonra bütün dəstəni silir. Kompüterdə sessiyaları bir-bir əlavə etmək üçün Ctrl (⌘) + klik, bütöv aralığı götürmək üçün isə Shift + klik də edə bilərsiniz.",
            "Təhlil düyməsi sessiya üzrə əl təhlili aparır və jurnalı pokerth.net təhlil xidmətinə göndərə bilər. Açıq şəkildə ixrac və ya yükləmədikcə hər şey cihazınızda qalır."] },
        { id: "logopts",
          t: "Jurnal seçimləri",
          b: [
            "Əlavə seçimlər → Jurnal mesajları bölməsində jurnalı aktivləşdirə və ya söndürə və yazma intervalını seçə bilərsiniz, masaüstü klientdəki eyni üç parametrlə: hər hərəkətdən sonra, hər əldən sonra (standart) və ya hər oyundan sonra. Başqa bir seçim .pdb faylını seçdiyiniz qovluğa yazır və onu həmin intervalda, səhifədən çıxanda isə bir daha yeniləyir ki, başqa alət oyunu canlı izləyə bilsin."],
          note: "Lokal qovluğa yazmaq File System Access API tələb edir: yalnız masaüstü Chrome, Edge və Opera. Başqa yerlərdə seçim səbəbini izah edir və Jurnallar pəncərəsindən əl ilə ixrac mövcud qalır. Brauzer faylı yalnız əvəz edə bilər, heç vaxt ona əlavə edə bilməz, ona görə .pdb-ni oxuyan alət hər dəyişiklikdən sonra onu yenidən açmalıdır." },
        { id: "assist",
          t: "Köməkçi (əlin gücü)",
          b: [
            "Şanslar vərəqinin yuxarısında köməkçi banneri əlinizi sizin üçün oxuyur. Flopdan əvvəl başlanğıc əlinizi adlandırır və ulduzlarla qiymətləndirir; flopdan etibarən cari ən yaxşı kombinasiyanızı və qısa simulyasiyadan sonra əli qazanma şansınızı faizlə göstərir, qırmızıdan (zəif) yaşıla (güclü) rəngli göstərici ilə. Ehtimal monitoru kimi, yalnız görə bildiyiniz məlumatdan istifadə edir.",
            "Əlavə seçimlər → Oturacaqlar bölməsində iki görünüş üslubu mövcuddur: Seqmentlər (on blok) və ya klassik irəliləyiş zolağı. Bütün köməkçi funksiyası Əlavə seçimlər → Köməkçi bölməsində söndürülə bilər.",
            "pokerth.net-də (qonaq kimi və ya hesabla) köməkçi əlçatan deyil ki, masaüstü klientdə olduğu kimi hər oyunçu eyni məlumata malik olsun. Məşqdə və LAN / xüsusi serverlərdə isə, reytinq masaları istisna olmaqla, əlçatan qalır. Aşağıdakı ehtimal monitoru əlçatan qalır."] },
        { id: "assistwin",
          t: "Üzən vidcet kimi köməkçi",
          b: [
            "Köməkçi bloku paneldən ayrılaraq həmişə üstdə olan öz kiçik pəncərəsinə çıxarıla bilər: blokdakı ayırma düyməsindən istifadə edin, sonra onu masanın üstündə istənilən yerə köçürün və ölçüsünü dəyişin — tam panel açıq olmadan əlinizin gücünü izləmək üçün əlverişlidir. Bərkitmə düyməsi onu Şanslar vərəqinə qaytarır və mövqeyi yadda saxlanılır. Panelin içində Köməkçi ilə ehtimallar arasındakı dartma tutacağı yeri ikisi arasında bölüşdürməyə imkan verir."] },
        { id: "stats",
          t: "Statistika",
          b: [
            "Statistika vərəqi sessiyanızı izləyir: oynanılan əllər, görülən floplar, showdown-lar, qələbə faizləri və s. Statistikanın izlənilməsi Əlavə seçimlərdə söndürülə bilər."] },
        { id: "hud",
          t: "Oturacaqlarda statistika HUD-u",
          b: [
            "HUD jurnallarınızda qeyd etdiyiniz əllərdən qurulan kiçik statistika qutusunu hər oyunçunun oturacağının yanına bərkidir: müşahidə edilən əllərin sayı, sonra VPIP (pre-flopda nə qədər tez-tez könüllü pul qoyur), PFR (pre-flop raise-lər) və AF (aqressivlik əmsalı), passivdən aqressivə rənglərlə kodlaşdırılıb. Onların altında nişan oyunçunu sadə sözlərlə yekunlaşdırır — Sıx-Passiv, Boş-Aqressiv və s. — yanında kiçik siferblat var, onun işıqlı dörddəbiri soldan sağa sıxdan boşa, aşağıdan yuxarıya passivdən aqressivə oxunur. Nişan ilk əldən göstərilir, lakin 25 ələ qədər solğun qalır, sonra etibarlı olur. Tam rəqəm dəsti (3-bet, continuation bet, 3-bet-ə fold, steal cəhdləri, showdown faizləri…) olan ətraflı pəncərə üçün qutuya toxunun, bir şeyi örtürsə qutunu dartıb köçürün.",
            "HUD yalnız öz masalarınızda gördüklərinizi bilir — lokal əl jurnallarınızı oxuyur, ona görə jurnal aktiv olmalıdır və rəqəmlər kifayət qədər əldən sonra mənalı olur. Standart olaraq deaktivdir: onu Əlavə seçimlər → Köməkçi bölməsində aktivləşdirin."] },
        { id: "handsbtn",
          t: "Kombinasiyaların icmalı",
          b: [
            "Masa örtüyündəki poker kombinasiyaları ikonu istənilən vaxt 10 kombinasiyanın qısa icmalını açır — öyrənərkən əlverişlidir. Onu Əlavə seçimlərdə gizlətmək olar."] }
      ]
    },
    {
      id: "chat", icon: "💬", title: "Çat və sosial",
      sections: [
        { id: "panels",
          t: "Lobbi çatı və oyun çatı",
          b: [
            "Lobbidə bir çat, masada isə başqa bir çat var. Telefonlarda oyun çatı masanın üstündə üzür; daha böyük ekranlarda dartıla və ölçüsü dəyişdirilə bilən pəncərədir. Çat düyməsindəki nişan oxunmamış mesajları sayır.", "Oyunçu kartını açmaq üçün çatda ləqəbə toxunun; sağ klik və ya uzun basmaq menyu açır: şəxsi mesaj, sitat (daxiletmə sahəsinə “Ad: ” yazır), nəzərə alma, qeyd… Ətraflı seçimlər → Çat bölməsində söndürmək olar.",
            "Lobbidə səs yalnız mesajda ləqəbiniz olduqda və ya şəxsi mesaj gəldikdə səslənir. Çatın yuxarısındakı zəng 🔔 onu söndürür."] },
        { id: "typing",
          t: "Yazma köməkçiləri",
          list: [
            "Tab ləqəbi tamamlayır — uyğunluqlar arasında keçmək üçün Tab-ı yenidən basın.",
            "↑ / ↓ öz mesaj tarixçənizə baxır.",
            "Emoji düyməsi tam seçicini açır; : yazmaq da yazdıqca emotlar təklif edir."] },
        { id: "emotes",
          t: "Emotlar və smayliklər",
          b: [
            "Çat emot qısa kodlarını rəsmi masaüstü klientdə olduğu kimi çevirir: iki nöqtə arasında ad yazın, o emojiyə çevrilir — :sunny: → ☀, :+1: → 👍, :joy: → 😂, :four_leaf_clover: → 🍀… 1 900-dən çox kod dəstəklənir (tam GitHub dəsti). Klassik mətn smaylikləri də çevrilir: :-) ;) :D xD :P <3 və təxminən səksən başqası.",
            ": yazmaq yazdıqca kodu tamamlayan təklif pəncərəsini açır (seçmək üçün ↑/↓, qəbul etmək üçün Tab və ya Enter). Emoji çevrilməsi Əlavə seçimlər → Çat bölməsində tamamilə söndürülə bilər."] },
        { id: "commands",
          t: "Çat əmrləri",
          b: [
            "Çat slash əmrlərini başa düşür. İkisi başqalarına görünür:"],
          keys: [
            ["/me <text>", "“* adınız mətn” kimi göstərilən hərəkət mesajı"],
            ["/emoji <emoji>", "Emoji reaksiyası oxudur (reaksiya seçicisinin göndərdiyi)"]] },
        { id: "diagcmds",
          t: "Diaqnostika əmrləri",
          b: [
            "Qalan hər şey lokaldır: cavablar yalnız sizə göstərilir və masaya heç nə göndərilmir. Hamısını siyahılamaq üçün /help yazın. Ən faydalıları:"],
          keys: [
            ["/help", "Bütün əmrləri siyahıla"],
            ["/update", "Yeni versiyanı yoxla və yenilə"],
            ["/lang <code>", "Dili dəyiş (məs. /lang fr)"],
            ["/sound on|off", "Oyun səslərini aç/söndür"],
            ["/zoom", "Masa böyüdücüsünü aç/söndür"],
            ["/clear", "Çatı lokal olaraq təmizlə"],
            ["/table", "Cari oyun məlumatı (blaindlər, oyunçular, steklər)"],
            ["/diag · /netdbg · /fps", "Klient vəziyyəti, şəbəkə və kadr tezliyi diaqnostikası"],
            ["/carddbg · /msglog · /audiodbg · /storage · /logdump · /seatdbg", "Təkmil sazlama (kartlar, protokol, audio, yaddaş, oturacaqlar)"],
            ["/copy", "Son əmrin cavabını mübadilə buferinə kopyala"]] },
        { id: "privatemsg",
          t: "Şəxsi mesajlar",
          b: [
            "Bütün lobbi oxumadan bir oyunçuya yazın. Oyunçular siyahısında adın yanındakı zərf onunla yazışma açır; lobbi başlığındakı zərf isə sonuncunu yenidən açır. Yazışmalar bu cihazda saxlanılır və qayıdanda yerində olur, beləliklə günlər sonra davam etdirilən söhbət öz tarixçəsini daşıyır — zərfdəki qırmızı say hələ oxumadıqlarınızı göstərir, pəncərə başlığındakı zibil qutusu isə yazışmanı birdəfəlik silir."],
          keys: [
            ["/msg <nickname> <text>", "Lobbi çatından şəxsi mesaj göndər"],
            ["/msg \"<nickname with spaces>\" <text>", "Eyni, ləqəbdə boşluq olduqda"]],
          note: "Mesajlar 128 simvolla məhduddur. Server gedən masada oturan oyunçuya şəxsi mesaj çatdırmır və tarixçə yalnız bu brauzerdə saxlanılır — başqa cihaza sizinlə keçmir." },
        { id: "reactions",
          t: "Emoji reaksiyaları",
          b: [
            "Reaksiya düyməsi oturacağınızın üstündə effektlə oxunan 30 animasiyalı reaksiyadan (🎉, 😂, 😱, 🔥…) ibarət seçicini açır; bunu masadakı hamı görür — masaüstü klientdəki oyunçular da. Reaksiyalar Əlavə seçimlərdə tamamilə söndürülə bilər."] },
        { id: "translate",
          t: "Hamını başa düşmək",
          b: [
            "Çat tərcüməsi aktiv olduqda göstəricinizin altındakı sətirdə — sensor ekranda isə toxunduğunuz sətirdə — tərcümə düyməsi görünür və həmin mesajı brauzerin daxili tərcüməçisi ilə sizin dilinizdə göstərir. Onu Əlavə seçimlər → Çat bölməsində hər sətirdə daimi göstərmək olar; ümumi masa abreviaturalarını (gg, nh, utg…) izah edən ipucu da oradadır."],
          note: "Tərcümə Google Translate xidmətindən istifadə edir və hər brauzerdə işləyir — sadəcə internet bağlantısı lazımdır. Mesaj tərcümə xidmətinə yalnız onun tərcümə düyməsinə toxunduqda göndərilir, heç vaxt avtomatik deyil." },
        { id: "social",
          t: "Oyunçular: profil, dəvət, ignor",
          b: [
            "Kartını açmaq üçün istənilən oyunçuya — masada və ya lobbi siyahısında — toxunun: profil və statistika, onu oyununuza dəvət edin və ya ignor edin (onun çat mesajları gizlədilir; ignor istənilən vaxt geri qaytarıla bilər). Dəvət/ignordan əvvəl təsdiq seçimlərdə aktivləşdirilə bilər."] }
      ]
    },
    {
      id: "lobby", icon: "🏛️", title: "Lobbi və oyunlar",
      sections: [
        { id: "list",
          t: "Oyun siyahısı",
          b: [
            "Lobbi serverdəki bütün masaları siyahılayır. Hər qeyd oyunçu sayını, oyun növünü, parol və ya dəvət tələb olunduqda qıfılı və vəziyyət nişanını göstərir: “Gözləmə” (yaşıl — oyun başlamayıb, boş yer varsa qoşula bilərsiniz), “Davam edir” (isti rəng — izləyicilərə icazə verildikdə canlı izlənilə bilər) və “Bağlıdır” (solğun). Dolu masa sadəcə dolu say göstərir, məsələn 10/10; nişan rəngləri aktiv temanı izləyir.",
            "Filtr siyahısı masaüstü klientdə olduğu kimi siyahını daraldır, hər seçim əvvəlkindən sərtdir: yalnız açıq oyunlar → dolu masaları da gizlət → sonra yalnız şəxsi olmayan, yalnız şəxsi və ya yalnız reytinq oyunları. Seçiminiz yadda saxlanılır. Axtarış sahəsi oyunu ada görə tapır, oyunçular nişanı isə onlayn olan hər kəsin axtarıla və sıralana bilən siyahısını açır."] },
        { id: "join",
          t: "Qoşulmaq və izləmək",
          b: [
            "Açıq oyun seçin və ona qoşulun — qıfıl parolun tələb olunduğunu bildirir. İzləyicilərə icazə verən gedən oyunlar canlı izlənilə bilər: masanı və çatı görürsünüz, lakin cib kartları gizli qalır və hərəkət edə bilməzsiniz."] },
        { id: "gameinfo",
          t: "Oyun məlumatı",
          b: [
            "Qoşulmazdan əvvəl oyun məlumatı kartı masanı müəyyən edən hər şeyi göstərir: oyun növü, blaindlər və onların necə artdığı (ikiqat və ya əl ilə siyahı), başlanğıc pul, hərəkət vaxt limiti, əllər arası gecikmə və artıq kimin oturduğu."] },
        { id: "create",
          t: "Oyun yaratmaq",
          b: [
            "Öz masanızı yaradın: ad, oyunçu sayı, başlanğıc pul, ilk kiçik blaind və artım cədvəli, hərəkət vaxt limiti və izləyicilərə icazə verilib-verilmədiyi. Dörd oyun növü var: Normal (hər kəs), yalnız qeydiyyatlı oyunçular, yalnız dəvətlə və Ranking (rəsmi reytinqə sayılır — orada parola icazə yoxdur). Sevimli parametrləriniz saxlanıla və yenidən yüklənə bilər."] },
        { id: "invites",
          t: "Dəvətlər",
          b: [
            "Oyunçular sizi öz masalarına dəvət edə bilər; qəbul və ya rədd edə biləcəyiniz bildiriş alırsınız. Yalnız dəvətlə olan oyuna daxil olmağın yeganə yolu dəvət olunmaqdır."] }
      ]
    },
    {
      id: "pthnet", icon: "🌐", title: "pokerth.net",
      sections: [
        { id: "account",
          t: "Hesabınız",
          b: [
            "Rəsmi İnternet serveri pokerth.net-dir. Orada oynamaq pulsuz pokerth.net hesabı tələb edir — saytda qeydiyyatdan keçin, sonra burada eyni ləqəb və parolla daxil olun. Bu veb klient masaüstü klientlə tam eyni serverə qoşulur: eyni hesablar, eyni masalar, eyni reytinqlər və masaüstü oyunçularla bir masada otura bilərsiniz."] },
        { id: "ranked",
          t: "Reytinq oyunları və mövsümlər",
          b: [
            "Ranking növlü oyunlar rəsmi mövsüm reytinqinə sayılır. Tətbiqdaxili profiliniz nə vaxt qoşulduğunuzu, cari mövsümdəki Yerinizi, Nəticənizi, orta göstəricinizi və oynanılan oyunları, üstəgəl son nəticələrinizi göstərir. Adi (reytinqsiz) oyunlar sadəcə əyləncə üçündür və heç nəyi dəyişmir.",
            "pokerth.net hesabı olan istənilən oyunçu Ranking masası yarada bilər; qonaqlar reytinq oyunlarına nə qoşula, nə də onları yarada bilər və yalnız Normal oyunlar oynayırlar. Ranking masasında 10 oyunçu yeri var, parolu yoxdur və dolan kimi avtomatik başlayır. O, Ranking şablonundan, yəni “5/5” formatından istifadə edir: hərəkət üçün 5 saniyə, əllər arasında 5 saniyə, 10 000 fiş və hər 11 əldən bir ikiqat artan 50-lik kiçik blaind — sürətli və hamı üçün eyni, beləliklə oyunlar qısa qalır və mövsüm boyu müqayisə oluna bilir."] },
        { id: "rankhow",
          t: "Reytinq necə hesablanır",
          b: [
            "Hər reytinq oyununda tutduğunuz yer xal qazandırır: birinci yer üçün 15, sonra yeddinci yerə qədər 9, 6, 4, 3, 2 və 1; səkkizincidən onuncuya qədər heç nə almır. Beləliklə bir masa cəmi 40 xal paylayır.",
            "Nəticəniz bu xalların cəmi deyil, oyun başına ortanızdır və oynanılan oyunların sayı ilə artan əmsalla yumşaldılır: bir neçə yaxşı nəticə zirvədə yerləşmək üçün kifayət deyil, müntəzəmlik də lazımdır — nə qədər çox oynasanız, Nəticəniz həqiqi ortanıza bir o qədər yaxınlaşır. Mövsümlər rüb davam edir: keçiddə hər şey arxivləşdirilir və sayğaclar sıfırdan başlayır, keçmiş mövsümlər isə mövcud qalır. Oyunda podium düyməsi masanızdakı oyunçuların mövsüm reytinqini göstərir."],
          note: "Xal şkalası və dəqiq düstur pokerth.net reytinq serveri tərəfindən təyin olunur və dəyişə bilər; saytdakı səhifələr istinad mənbəyidir." },
        { id: "rankings",
          t: "Reytinq səhifələri",
          b: [
            "Reytinq bəndi oyunçuya görə axtarıla bilən rəsmi PokerTH reytinqini, icma reytinqləri (BBC, WEC) ilə birlikdə açır. Reytinqlər sizi maraqlandırmırsa, bəndi Əlavə seçimlər → İcma bölməsində gizlətmək olar."] },
        { id: "cups",
          t: "İcma kubokları: BBC və We Cup",
          b: [
            "İki icma pokerth.net-də öz yarışlarını keçirir, hər birinin öz saytı və reytinqi var. Best Brainies Cup (BBC) 2013-cü ildə yaranmış pilləli turnirdir: Step 1-dən Step 4-ə qədər irəliləyirsiniz və hər Step 4 oyunundan sonra, kubok təqdim olunanda yeni mövsüm başlayır. We Cup (WeC) öz şkalasına malikdir, daha geniş paylanmış — birinci yer üçün 75 xal, sonra 45, 30, 20… — və onun nəticəsi ortanızı digər üzvlərlə müqayisədə oynadığınız oyunların sayına görə normallaşdırır.",
            "Hər iki reytinq kubok düyməsindən, PokerTH reytinqinin yanından açılır. Bu yarışların masa parametrləri oyun yaradanda şablonlar kimi gəlir (BBC Step 1-dən 4-ə, WEC, WEC Monthly Final və WEC Grand Final), beləliklə eyni şərtlərdə məşq edə bilərsiniz. Rəsmi oyunları yalnız kubok adminləri yaradır: oyunçular kubokun saytında və ya onun forum mövzusunda qeydiyyatdan keçir, 22:00-dakı (server vaxtı ilə) gündəlik WEC oyunu isə qeydiyyat tələb etmir. Şablonlar yalnız məşq üçündür və əsl kubok oyunu yaratmır."],
          note: "Kuboklar sizə maraqlı deyilsə, bu məzmun Əlavə seçimlər → İcma bölməsində birdəfəyə gizlədilə bilər." },
        { id: "bbc", t: "BBC (Best Brainies Cup)",
          b: ["BBC dörd pilləli turnirdir, 2013-cü ildən pokerth.net-də öz icması tərəfindən keçirilir. Biletlərlə yüksəlirsiniz: Step 1-də ilk iki oyunçu Step 2 bileti qazanır; Step 2 və Step 3-də ilk ikisi bir pillə yüksəlir, üçüncü isə biletini saxlayır. Step 4 finaldır: kubok təqdim olunur, mövsüm sona çatır və yenisi başlayır — biletlər bu zaman sıfırlanır. Mövsümün qalibi mövsüm reytinqinə əsasən müəyyən edilir.",
              "Oyunlar hər gün 19:30, 21:30, 23:15 və 01:00-da, Berlin vaxtı ilə (CET/CEST) keçirilir. Masaları yalnız BBC adminləri açır və oyunçuları dəvət edir: heç bir admin olmasa, oyun keçirilmir. Oyun üçün 10 oyunçu lazımdır (10 nəfər qeydiyyatdan keçibsə, Step 4 9 oyunçu ilə də etibarlıdır). Step 4 10 oyunçunun Step 4 bileti olan kimi təyin olunur: ən azı 10 gün sonrakı ilk cümə günü saat 19:30-da; qeydiyyatdan keçənlər 10-dan azdırsa, 10 oyunçu qeydiyyatdan keçənə qədər növbəti BBC vaxtına 8 gün təxirə salınır.",
              "BBC saytında — və ya forum xəbərlərinin Tədbirlər vərəqində “BBC-yə qeydiyyat” ilə — başlanğıca 20 dəqiqəyə qədər qeydiyyatdan keçin. Dost və ya admin sizi qeydiyyatdan keçirə bilər, amma oynamağa və ya imtina etməyə siz məsuliyyət daşımaqda qalırsınız. Step 2, 3 və ya 4 oyununu oynaya bilmirsinizsə, başlanğıcdan ən azı 20 dəqiqə əvvəl imtina edin (və ya BBC Shoutbox-da soruşun), əks halda adətən biletinizi itirirsiniz. Hər oyunçuya bir PokerTH hesabı; sizdən ən azı 10 PokerTH reytinq oyununu yaxşı nəticə ilə oynamış olmanız gözlənilir — qərarı adminlər verir.",
              "Mövsüm reytinqi xalları yerə görə hesablayır: Step 1-də birinci yer üçün 10 xal, onuncu yer üçün 1 xaldır; Step 2 onları ikiqat artırır (20-dən 2-yə), Step 3 üçqat (30-dan 3-ə), Step 4 isə dördqat (40-dan 4-ə). Nəticəniz oyun başına xalınızın oynadığınız oyunların sayı ilə artan əmsala vurulmasıdır: 1 oyundan sonra 1, 2 oyundan sonra 2, 4 oyundan sonra 3, 8 oyundan sonra 4, 16 oyundan sonra 5. Tez-tez oynamaq kiçik bonus verir, amma yüksək nəticə yenə də yaxşı yerlər tələb edir.",
              "İlk dəqiqələrdə oyun çatına diqqət yetirin: oyun yenidən başladılmalıdırsa, adminin göstərişlərinə əməl edin. Başlanğıcdan dərhal sonra bağlantınızı itirsəniz, bunu BBC Shoutbox-da bildirin. Masanın admini nəticəni bildirir; o, sona qədər qalmasa, oyunçulardan biri nəticəni jurnal təhlilinin linki ilə Shoutbox-da paylaşa bilər (bu klientdə: Jurnallar pəncərəsi → “pokerth.net-də təhlil et”)."],
          note: "Mehriban və hörmətcil olun. Çoxsaylı hesablar və manipulyasiya edilmiş qeydiyyatlar tolerantlıqla qarşılanmır; başqa oyunçu ilə eyni internet bağlantısını bölüşürsünüzsə, oynamazdan əvvəl adminə deyin. BBC saytı və onun oyunçu təlimatı istinad mənbəyidir: qaydalar dəyişə bilər." },
        { id: "wec", t: "We Cup (WeC)",
          b: ["We Cup (WeC, həmçinin WEC kimi yazılır) pokerth.net-də öz adminləri tərəfindən keçirilən icma kubokudur, öz saytı və reytinqi var. Onun oyunlarını yalnız WeC adminləri yaradır: 22:00-dakı (server vaxtı ilə) gündəlik oyun qeydiyyat tələb etmir. Aylıq reytinq Aylıq Finala aparır, il isə Böyük Finalla başa çatır.",
              "İştirak etmək üçün ən azı 300 reytinq oyunu, profilinizdə göstərilən All-Time reytinqində ən azı 60% birlikdə 1-ci–4-cü yerlər və iki başa çatmış mövsüm lazımdır. Veteranlar üçün — 500-dən çox oyun və dörd keçmiş mövsüm — meyar son 300 oyunda 5,75 ortadır: cari mövsümün və ondan əvvəlki üç mövsümün çəkili ortası, hər mövsümün ortası həmin mövsümdə oynanan oyunların sayı qədər nəzərə alınır.",
              "Aylıq Finallar: 2019-cu ildən bəri 10 oyunçudan ibarət bir final masası. Aylıq reytinqin ilk 10-luğu vəsiqə qazanır, üç ehtiyat oyunçu ilə. Masa 22:00-a qədər açılır və lobbidə olan vəsiqə qazanmış oyunçular dəvət olunur; 10-u da orada olanda dərhal başlayır, əks halda adminlər 22:05-ə qədər gözləyir, sonra 11-ci, 12-ci və 13-cü oyunçunu dəvət edirlər. Parametrlər: 10 000 fiş, small blind 50, blaindlər hər 25 əldən bir ikiqat artır, hərəkət üçün 15 san, 7 san gecikmə.",
              "Böyük Final: növbəti ilin əvvəlində, Aylıq Finalların qalibləri ilə WeC illik reytinqinin Aylıq Final qazanmamış ilk 10-luğu arasında; vəsiqə qazanan oyunçulara Dekabr Finalından sonra şəxsi mesajla bildirilir. İki masada keçirilən yarımfinallar 10 finalçını müəyyən edir. Parametrlər: 10 000 fiş, small blind 50, blaindlər hər 35 əldən bir ikiqat artır, hərəkət üçün 25 san, 7 san gecikmə. WEC, WEC Monthly Final və WEC Grand Final şablonları məşq üçün bu parametrləri təkrarlayır."],
          note: "Hər oyunçuya bir hesab: hesabı dəyişmək üçün WeC Administrasiyasına müraciət edin. Təhqir, təqib və fırıldaqçılığa yol verilmir, istənilən qayda pozuntusu ilə WeC Administrasiyası məşğul olur. Əsas mənbə WeC saytı və onun forum mövzusudur: qaydalar dəyişə bilər." },
        { id: "forumcups",
          t: "Forum kubokları və tədbirlər",
          b: [
            "pokerth.net forumu həmçinin Monthly Cup-a ev sahibliyi edir — ayın çempionu müəyyən edilməzdən əvvəl oyunçuların Gold, Silver və Bronze masalarına bölündüyü aylıq seriya — üstəgəl il ərzində birdəfəlik xüsusi kuboklar.",
            "Qeydiyyatlar, cədvəllər, masa parametrləri və nəticələr forumda dərc olunur, oyunlar isə digərləri kimi rəsmi serverdə oynanılır. Nəticələri izləmək üçün pokerth.net hesabı kifayətdir; kubokda iştirak müvafiq forum mövzusu vasitəsilədir. Oyunçular Monthly Cup üçün birbaşa onun saytında, monthlycup.pokerth.net-də də qeydiyyatdan keçə bilərlər."] },
        { id: "forumnews",
          t: "Lobbidə forum xəbərləri",
          b: [
            "Lobbi başlığındakı qəzet düyməsi pokerth.net forumunun son yazılarını açır, hər mövzu üçün bir qeyd, hər forum öz rəngində. Düymədəki nişan oxunmamış yazıları sayır; yazını açmaq (yeni vərəqdə) onu oxunmuş kimi qeyd edir, “Hamısını oxunmuş kimi qeyd et” isə hər şeyi birdəfəyə təmizləyir.",
            "Bu, veb əlavəsidir: düymə Əlavə seçimlərdə gizlədilə bilər (“Lobbinin başlığında forum düyməsi”).",
            "“Tədbirlər” vərəqi qarşıdan gələn BBC oyunlarını, gündəlik WEC oyununu və növbəti Monthly Cup-ı qeydiyyatdan keçmiş oyunçuların sayı ilə, həmçinin son BBC, WEC və Monthly Cup qaliblərini göstərir. Vaxtlar yerli vaxtınızladır; icma saytını yalnız ↗ işarəsi açır. “İcma məzmununu göstər (BBC / WEC)” seçimi bu vərəqi gizlədir.",
            "Qarşıdan gələn oyunlar axşamlara görə qruplaşdırılır. Tədbiri seçmək üçün ona toxunun: aşağıdakı düymə onu izləyir (BBC və ya Monthly Cup üçün qeydiyyat; server vaxtı ilə 22:00-dakı gündəlik WEC oyunu qeydiyyat tələb etmir). Qeydiyyatı olan BBC oyunu kimin yazıldığını göstərmək üçün açılır, BBC adminləri qızılı rəngdə."] },
        { id: "avatars",
          t: "Avatarlar və bayraqlar",
          b: [
            "pokerth.net-də avatarınız avatar serveri vasitəsilə digər oyunçulara paylanır və oyunçu qutularında kiçik ölkə bayrağı göstərilə bilər. Hər ikisi istəyə bağlıdır və seçimlərdə tənzimlənir.", "Öz bayrağını göstərmək üçün: www.pokerth.net → User Control Panel → Profile → Edit profile → Country → Submit. Növbəti girişində görünəcək. Qonaqların bayrağı yoxdur."] }
      ]
    },
    {
      id: "offline", icon: "🏋️", title: "Məşq rejimi",
      sections: [
        { id: "what",
          t: "Bu nədir",
          b: [
            "Lokal / məşq rejimi kompüter rəqiblərə qarşı tam oyundur: bağlantı yoxdur, hesab yoxdur, heç nə riskdə deyil. Tətbiq quraşdırıldıqdan (və ya sadəcə bir dəfə ziyarət edildikdən) sonra tamamilə oflayn işləyir — oyunu öyrənmək, interfeysi sınamaq və ya təyyarə rejimində vaxt keçirmək üçün mükəmməldir."] },
        { id: "setup",
          t: "Oyunu qurmaq",
          b: [
            "Rəqiblərin sayını, başlanğıc pulu, blaindləri və artım cədvəlini, oyun sürətini seçin. Botların tərkibi və çətinliyi Əlavə seçimlər → Lokal oyun bölməsində tənzimlənə bilər — mülayim rəqiblərdən daha sərt, qarışıq masaya qədər."] },
        { id: "trophies",
          t: "Kuboklar",
          b: [
            "Məşq rejiminin öz irəliləyişi var: altı kateqoriya (irəliləyiş, bacarıq, üslub, formatlar, əyləncə və bir gizli) üzrə 28 kubok oynadıqca açılır — oynanılan əllər, qazanılan oyunlar, böyük bleflər, xüsusi kombinasiyalar və s. Kubok irəliləyişiniz toplanır və hesab parametrlərinin sinxronlaşdırılması aktiv olduqda cihazlar arasında birləşir.", "Kifayət qədər qazansan, giriş ekranında dördüncü rejim görünəcək: Mini oyunlar. Onun oyunları daha çox kubok qazandıqca bir-bir açılır — növbətinin hansı olacağı açılana qədər sirr olaraq qalır.", "Server mini oyunların Şöhrət zalı bölməsini (🏆) açıbsa, ən yaxşı xalların orada bütün oyunçulara görünə bilər — yalnız sən razı olsan. Əlavə seçimlər › İcma bölməsində Məndən soruş, Həmişə və ya Heç vaxt seç; 🏆 cədvəlindəki « Xallarımı sil » hamısını geri götürür.", "Bütün cədvəllər, oyun-oyun, həm də Reytinq › Mini oyunlar bölməsindədir."] },
        { id: 'rivals', t: 'Rəqiblər',
          b: ['Hər məşq botunun öz portreti var. Otuzu avatar studiyasının personajlarını daşıyır; qalan 25-i üzünü qazana biləcəyin rəqiblərdir. Rəqibi qazanmaq üçün onu özün oyundan çıxar; hər oyun üslubunun həm də bossu (👑) var, onun oturduğu masanı qazanmaqla əldə edilir. Qazanılan üzlər avatar studiyasında Yarat › Personajlar › Rəqiblər bölməsində, istifadəyə və fərdiləşdirməyə hazır görünür.', 'Hesabla qazanılan üzlər kuboklar kimi hər cihazda səninlə olur; ehtiyat nüsxə faylı da onları saxlayır.'] },
        { id: "learn",
          t: "Öyrənmək üçün yaxşı yer",
          b: [
            "Digər fəsillərdəki hər şey burada da işləyir: ehtimal monitoru, köməkçi görüntüsü, əvvəlcədən seçim, klaviatura qısayolları. Məşq rejimi pokerth.net-ə keçməzdən əvvəl onları təzyiqsiz sınamaq üçün ən yaxşı yerdir."] }
      ]
    },
    {
      id: "style", icon: "🎨", title: "Üslub və səs",
      sections: [
        { id: "themes",
          t: "Temalar",
          b: [
            "Əlavə seçimlərin Üslub kateqoriyası bütün klientin görünüşünü dəyişir. Şablonlar hər şeyi bir toxunuşla təyin edir (klassik yaşıl kazino, rəsmi PokerTH görünüşü…); onların altında ayrı-ayrı oxlar rəng palitrasını, masa örtüyünü və kart üzlərini ayrıca incə tənzimləməyə imkan verir — istənilən oxu dəyişin və qarışığınız fərdi temaya çevrilir. Tünd, açıq və ya avtomatik rejim İstifadəçi interfeysində seçilir, seçimləriniz dərhal, hər ekranda tətbiq olunur və yadda saxlanılır."] },
        { id: "tablelook",
          t: "Masalar, dəstələr, oturacaqlar",
          b: [
            "Temadan əlavə, bir neçə element müstəqil şəkildə dəyişdirilə bilər: masa fonu, kart dəstəsi, kartın arxası (dəstəyə avtomatik uyğunlaşdırın və ya öz şəklinizi idxal edin), diler və blaind fişkaları, hərəkət düymələrinin üslubu və oyunçu qutularının görünüşünü dəyişən tam oturacaq paketləri. Hər şeyi Əlavə seçimlər → Üslub bölməsində seçin; dəyişikliklər masada dərhal görünür."] },
        { id: 'layouts', t: "Düzən: Müasir / Klassik",
          b: ["Kompüterdə « Əlavə seçimlər → İstifadəçi interfeysi → Düzən » iki tərtibat təklif edir: adi Müasir və köhnə PokerTH masaüstü proqramının lobbisi ilə masası olan Klassik. İstənilən vaxt, oyun zamanı da dəyişə bilərsiniz; telefonda və ya kiçik pəncərədə həmişə Müasir olur.",
            "Klassik tərtibatında masanın « Parametrlər » menyusu masa üslubunu, kart dəstini və kartların arxasını önizləmə ilə dəyişir. Masadakı düymələr:"],
          keys: [["Ctrl+F", "Tam ekran"], ["Ctrl+H", "Əllər"], ["Ctrl+L", "Jurnal"], ["Ctrl+A", "Uzaqda"], ["Ctrl+C", "Ehtimallar"], ["Alt+C", "Çat"], ["Ctrl+X", "Çıx"], ["Shift", "Dayandır / Başlat"]] },
        { id: "music",
          t: "Musiqi pleyeri",
          b: ["Oyundan kənarda başlıqdakı not düyməsi pleyeri açır; musiqi çalarkən qızılı ekvalayzer zolaqlarına çevrilir. Oyun zamanı dinamik düyməsində oyun səslərinin səs səviyyəsinin altında mini pleyer var: cari trek, əvvəlki / fasilə / növbəti, musiqinin səs səviyyəsi və tam pleyerə keçid.",
              
            "Başlıq menyularındakı musiqi bəndi kiçik lounge musiqi pleyerini açır: pleylistdən trek seçin, oxut/fasilə, əvvəlki/növbəti, qarışdır və bir treki, bütün pleylisti təkrarla və ya heç nəyi. Səs səviyyəsi, seçilmiş trek və təkrar rejimi yadda saxlanılır. Oxutma heç vaxt özü başlamır — brauzerlər toxunuş tələb edir — və pleyer oyun səs effektlərindən tamamilə müstəqildir.",
            "Trekin adının altındakı iki baş barmaq oxunanın xoşunuza gəlib-gəlmədiyini bildirir. Hər cihaz üçün bir anonim səs, radiolar da daxil, istənilən vaxt onu dəyişə və ya geri götürə bilərsiniz; operator cəmləri açmasa, yalnız öz barmağınızı görürsünüz.",
            "Baş barmaqların yanındakı ulduz treki Sevimlilərə əlavə edir — Pleylistlər tabında Bütün treklərin yanında seçdiyin pleylist; çıxarmaq üçün yenidən toxun. Ulduzlu radio Radiolar tabının ən yuxarısına keçir. Sevimlilər bu cihazda qalır və qeydiyyatlı hesabla digər cihazlarına da keçir.", "iPhone və iPad-də pleyer standart olaraq sadə oxutmadan istifadə edir, beləliklə musiqi CarPlay, Bluetooth və ya kilidli ekranla davam edir; səs səviyyəsi o zaman cihazın və ya avtomobilin düymələri ilə tənzimlənir. “Tətbiqdaxili səs səviyyəsi” seçimi səs sürüşdürücüsünü, balansı və VU-metri geri qaytarır, lakin avtomobildə səs kəsilə bilər."] },
        { id: "sounds",
          t: "Səs effektləri",
          b: [
            "Oyun səsləri masaüstü klientdə olduğu kimi ayrıca aça/söndürülə bilən dörd kateqoriyada qruplaşdırılıb: oyun hərəkətləri (paylanan kartlar, Check, Call, Raise, sizin növbəniz…), lobbi çatı bildirişi, şəbəkə oyunu bildirişləri (oyunçu qoşuldu, oyun hazırdır) və blaind artımı bildirişi. Tək səs sürüşdürücüsü hamısını idarə edir, Əlavə seçimlər → Səs bölməsində."],
          note: "Bütün brauzerlər — xüsusən iOS — səhifəyə bir dəfə toxunmazdan əvvəl audio oxutmaqdan imtina edir. Oyun səssiz başlayırsa, istənilən yerə bir toxunuş səsi canlandırır; klient həmçinin iOS audio mühərrikini dayandırdıqda (gələn zəng, arxa fona keçmə…) onu avtomatik bərpa edir." },
        { id: "voice",
          t: "Səsli bildiriş və vibrasiya",
          b: [
            "İki əlavə kanal ekrana baxmadan sizi məlumatlandıra bilər. Oyun elanları oyun hadisələrini — hərəkətləri, növbənizi, qalibi — ucadan oxuyur, necə oxunacağını isə Əlçatanlıq pəncərəsi müəyyən edir: Deaktiv, Daxili səs (cihazınızın nitq sintezi) və ya Ekran oxuyucusu (NVDA, JAWS, VoiceOver və ya TalkBack onları öz səsi ilə, ikiqat səsləndirmə olmadan oxuyur). Telefonlarda qısa vibrasiya növbənizi bildirə bilər; bu seçim Əlavə seçimlər → Mərclər və növbə bölməsindədir."],
          note: "Vibrasiya Android-də (Chromium brauzerləri) işləyir; Apple vibrasiya API-sini saytlara açmır, ona görə iPhone-lar vibrasiya edə bilmir. Səsli elanlar hər yerdə işləyir, lakin mövcud səslər və dillər sisteminizdən asılıdır — klient tapdığı ən uyğun variantdan istifadə edir." }
      ]
    },
    {
      id: "options", icon: "⚙️", title: "Seçimlər və qısayollar",
      sections: [
        { id: "where",
          t: "Seçimlər haradadır",
          b: [
            "Əlavə seçimlər istənilən başlıq menyusunun dişli çarx bəndindən açılır. Onlar masaüstü klientdəki kimi qruplaşdırılıb: İstifadəçi interfeysi, Üslub, Səs, Lokal oyun, Şəbəkə oyunu, İnternet oyunu, Ləqəblər / Avatarlar, Jurnal mesajları və Ehtiyat nüsxə və sıfırlama. Hər vebə xas funksiyanın orada öz açarı var, beləliklə istifadə etmədiyiniz hər şeyi söndürə bilərsiniz."] },
        { id: "cfgxml",
          t: "Masaüstü klientlə parametr mübadiləsi",
          b: [
            "Parametrləriniz klientlər arasında keçə bilər: Ehtiyat nüsxə və sıfırlama kateqoriyası rəsmi config.xml faylının (masaüstü və QML klientlərinin istifadə etdiyi ~/.pokerth/config.xml) ixracı/idxalını təklif edir. İxrac ortaq parametrləri yazır — ad, görüntü seçimləri, səslər, masa seçimləri, blaindlər, üslublar — idxal isə masaüstü faylını burada tətbiq edir. Bu klientin tanımadığı parametrlər faylda toxunulmadan qorunur.",
            "Oyunçu qeydləriniz də faylla birlikdə keçir — mətn və ulduz qiyməti, masaüstü klientlərin oxuduğu şəkildə yazılır. Rəng etiketləri bu klientdə qalır: rəsmi formatda onlar üçün sahə yoxdur, ona görə idxal heç vaxt sizinkilərə toxunmur."] },
        { id: "sync",
          t: "Sizi izləyən parametrlər",
          b: [
            "Hesabla oynadığınız zaman seçimləriniz, temanız, düymə təyinatlarınız, diliniz və məşq kuboklarınız sinxronlaşdırılır: bir cihazda nəyisə dəyişin, daxil olduğunuz növbəti cihaz onu götürür. Kubok irəliləyişi birləşdirilir, heç vaxt üzərinə yazılmır, beləliklə iki cihazda oynamaq həmişə hər ikisinin ən yaxşısını saxlayır."] },
        { id: "backup",
          t: "Parametrlərinizin lokal ehtiyat nüsxəsi",
          b: [
            "Brauzer yaddaşı ziyarətlər arasında silinə bilər (təmizləmə, gizli rejim, diskdə az yer). Chrome, Edge və Opera brauzerlərinin masaüstü versiyalarında klient seçdiyiniz qovluqda pokerth-web-backup.json ehtiyat nüsxə faylını aktual saxlaya bilər: veb seçimləri, mövzular, kart dəstləri, avatar şəkli, kuboklar və statistika. Parolunuz və sessiyanız heç vaxt daxil edilmir.",
            "Bu brauzer boş parametrlərlə açılanda Tuz, məsləhətləri söndürülü olsa belə, bunu öz balonunda təklif edir: “Ehtiyat nüsxə yarat” qovluğu seçir və ilk faylı yazır, “Ehtiyat nüsxəni bərpa et” hər şeyi mövcud fayldan geri qaytarır, “Sonra” isə sıfırdan başlamağa imkan verir. Əlavə seçimlər → Ehtiyat nüsxə və sıfırlama bölməsində başqa qovluq seçə, avtomatik yazmanı söndürə və ya ehtiyat nüsxəni istənilən brauzerdə əl ilə ixrac və idxal edə bilərsiniz.",
            "Firefox qovluğa yaza bilmir, ona görə də Tuz bunun əvəzinə parametrlərinizi qorumağı təklif edir: Firefox-un sorğusunu qəbul etdikdən sonra o, bu saytın məlumatlarını heç vaxt öz-özünə silmir (siz isə yenə də onları özünüz silə bilərsiniz). Eyni düymə, “Parametrlərimi qoru”, Əlavə seçimlər → Ehtiyat nüsxə və sıfırlama bölməsində də var."] },
        { id: "updates",
          t: "Aktual qalmaq",
          b: [
            "Klient özünü yeniləyir: yeni versiya yerləşdirildikdə banner sizi səhifəni yeniləməyə dəvət edir (və ya əl ilə yoxlamaq üçün çatda /update yazın). Bəzən funksiya barədə fikrinizi soruşan kiçik məhsul sorğusu görünə bilər — iştirak istəyə bağlıdır və sorğular Əlavə seçimlər → İcma bölməsində tamamilə söndürülə bilər."] },
        { id: "fkeys",
          t: "Rəsmi klaviatura qısayolları",
          b: [
            "Rəsmi PokerTH funksiya düymələri oyun zamanı işləyir — Alt+S isə hər yerdə işləyir:"],
          keys: [
            ["F1 / F2 / F3 / F4", "Fold · Check/Call · Bet/Raise · All-In (sıra seçimlərdə tərsinə çevrilə bilər)"],
            ["F5", "Kartlarınızı göstərin (mümkün olduqda)"],
            ["F6 / F7 / F8", "Əl ilə · Avto Check/Fold · Avto Check/Call"],
            ["Alt+M / Alt+K / Alt+F", "Əl ilə · Avto Check/Call · Avto Check/Fold"],
            ["Alt+C / Alt+L / Alt+I", "Çat · Oyun jurnalı · Ehtimallar paneli"],
            ["Alt+S", "Parametrlər — təkcə oyun zamanı deyil, tətbiqin istənilən yerində"],
            ["F11", "Tam ekran"]],
          note: "Qısayollar fiziki klaviatura tələb edir. Mac-də F düymələri standart olaraq media idarəetməsidir: Fn düyməsini basılı saxlayın (və ya macOS parametrlərində “F1, F2 və s. düymələrini standart funksiya düymələri kimi istifadə et” seçimini aktivləşdirin). iPhone-da tam ekran iOS tərəfindən məhdudlaşdırılır — tətbiqi PWA kimi quraşdırmaq eyni tam ekran təcrübəsini verir." },
        { id: "webkeys",
          t: "Veb hərf düymələri",
          b: [
            "Veb genişləndirməsi olaraq tək hərfli düymələr və Alt+T də hərəkətləri işə salır və onların hər biri Əlavə seçimlər → Klaviatura qısayolları bölməsində yenidən təyin edilə bilər:"],
          keys: [
            ["F", "Fold"],
            ["C", "Check / Call"],
            ["R", "Raise"],
            ["A", "All-In"],
            ["1 / 2 / 3", "Mərc 1/3 · 1/2 · Bank"],
            ["Alt+T", "Statistika paneli"],
            ["Esc", "Ən üstdəki pəncərəni bağla (həmçinin Android Geri düyməsi)"],
            ["↑ ↓ · ↵", "Lobbinin masa siyahısı (Tab ilə çatın): masa seçin · ona qoşulun"],
            ["A–Z · 0–9", "Lobbi: mətn sahəsindən kənarda yazmaq birbaşa çata yazır"]],
          note: "Android-də sistemin Geri düyməsi/jesti oyundan çıxmaq əvəzinə Escape kimi pəncərələri bağlayır (seçimlərdə tənzimlənir). iOS-da ekvivalent sistem düyməsi yoxdur — hər pəncərənin ✕ düyməsindən istifadə edin." },
        { id: 'gamepad', t: "Oyun pultu",
          b: ["Oyun pultu geympadları dəstəkləyən brauzerlərdə işləyir (Xbox, PlayStation, Switch Pro və əksər Bluetooth pultları) — brauzerin onu tanıması üçün istənilən düyməsini bir dəfə basın. Select iki rejim arasında keçid edir, rejim aşağı solda nişanla göstərilir: Oyun — çat və ya jurnal açıq olsa belə masada oynamaq üçün, və Naviqasiya — ekranda və onun pəncərələrində hərəkət etmək üçün. Növbəniz gələndə oyun pultu titrəyir və özü Oyun rejiminə qayıdır."],
          keys: [
            ["Select", "Oyun və Naviqasiya arasında keçid"],
            ["Start", "Oyun pultu menyusu: çat, jurnal, ehtimallar, statistika, reaksiyalar, Tuzun köməyi, parametrlər, tam ekran, düymələr, çıx"],
            ["A / X / Y", "Oyun: Check/Call · Fold · Bet/Raise (All-In üçün Y-ni basılı saxlayın)"],
            ["LT / RT", "Oyun: mərc məbləğini azaltmaq / artırmaq"],
            ["LB / RB", "Oyun: Mərc 1/3 · 1/2 · Bank"],
            ["← / →", "Oyun: oyun rejimi (Əl ilə · Avto Check/Call · Avto Check/Fold)"],
            ["D-pad / LS", "Naviqasiya: elementdən elementə keçmək"],
            ["A / B", "Naviqasiya: seçmək · geri (Esc kimi); B heç vaxt Fold etmir"],
            ["X / Y", "Naviqasiya: çat (ekran klaviaturası ilə) · Tuzun köməyi"],
            ["LB / RB", "Naviqasiya: əvvəlki / növbəti pəncərə (masa, açıq panellər, Tuz)"],
            ["LT / RT", "Naviqasiya: əvvəlki / növbəti vərəq"],
            ["RS", "Sürüşdürmək"]],
          note: "Hərflər Xbox düzülüşünə uyğundur: PlayStation pultunda ✕ = A, ○ = B, □ = X, △ = Y olur və hərəkət düymələri öz pultunuzun simvollarını göstərir. Əsl pəncərə (parametrlər, təsdiq, oyun pultu menyusu) açıq qaldıqca həmişə Naviqasiya rejiminə keçir. Yazmaq üçün mətn sahəsində A oyun pultu klaviaturasını açır: çat üçün sürətli ifadələr, D-pad və A ilə hərflər, X silir, Y boşluq əlavə edir, LB böyük hərfləri dəyişir, RB rəqəm və simvollar, Start göndərir, B bağlayır. Parametrlər: Əlavə seçimlər → İstifadəçi interfeysi → Oyun pultu." },
        { id: 'remote', t: "Televizor pultu (Android TV)",
          b: ["Android TV və Google TV-də televizor pultu klienti oyun pultu kimi idarə edir, eyni iki rejimlə. Oyun rejimində halqa hərəkət düymələrinin üzərində qalır: onu oxlarla hərəkət etdirin və OK basın. Naviqasiya rejimində hər yerə gedir. Televizorda özü aktivləşir və Əlavə seçimlər → İstifadəçi interfeysi → Oyun pultu bölməsində məcburi yandırıla bilər."],
          keys: [
            ["↑ ↓ ← →", "Oyun: hərəkət düymələri üzərində hərəkət (sürgüdə ← → məbləği dəyişir) · Naviqasiya: hərəkət"],
            ["OK", "Halqalı düyməni basmaq / seçmək"],
            ["OK ⏱", "Menyu: Oyun / Naviqasiya, çat, jurnal, Tuzun köməyi, parametrlər…"],
            ["↩", "Geri (Esc kimi); heç vaxt Fold etmir"],
            ["⏯", "Oyun və Naviqasiya arasında keçid"],
            ["🔴 🟢 🟡 🔵", "Fold · Check/Call · Bet/Raise · All-In (bu düymələri olan pultlarda)"]],
          note: "Növbəniz gələndə klient halqa Check/Call üzərində olmaqla Oyun rejiminə qayıdır. Yazmaq üçün mətn sahəsində OK ekran klaviaturasını açır: oxlarla hərəkət edin, OK hərfi yazır, ↵ düyməsi göndərir." }
      ]
    }
  ]
};
