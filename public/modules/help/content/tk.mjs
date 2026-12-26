// ── help/content/tk.mjs — Turkmen (Türkmençe) help corpus ────────────────────
//
// Same structure as en.mjs (reference): chapters[] → { id, icon, title,
// sections[] }, section = { id, t, b[], list[], keys[[kbd,label]], note }.
// Poker action terms (Fold, Check, Call, Bet, Raise, All-In) and the hand
// names of the rules chapter stay in English, as in the other help corpora.
export const help = {
  chapters: [
    {
      id: "start", icon: "🚀", title: "Başlamak",
      sections: [
        { id: "modes",
          t: "Oýnamagyň üç ýoly",
          b: [
            "Giriş ekranynda nähili oýnamak isleýändigiňizi saýlaň."],
          list: [
            "Onlaýn — resmi pokerth.net serwerinde internetde oýnaň. Adaty oýunlary derrew oýnamak üçin myhman hökmünde giriň ýa-da Reýting oýunlary, reýtingler we çat üçin mugt pokerth.net hasaby bilen giriň (pokerth.net-de hasaba alnyň).",
            "Ýerli / türgenleşik — botlar bilen oflaýn oýnaň. Hiç zat sazlamak gerek däl, birikmesiz işleýär we öňe gidişiňize görä baýraklary açýar.",
            "LAN / Aýratyn serwer — ýerli toruňyzdaky, öz kompýuteriňizdäki ýa-da internetdäki PokerTH serwerine birigiň. Hasap gerek däl: diňe lakam saýlaň. Serwer sanawy bu saýtyň hödürleýän serwerlerini, meselem, açyk demo serweri görkezýär, «Serwerimi teklip et» bolsa siziňkini goşmagy haýyş edýär."] },
        { id: "acehelp", t: "Tuzuň kömegi",
          b: ["Tuzuň kömegi web müşderiniň maskoty bolan Tuzy ýol görkezijä öwürýär: razylyk bereniňizden soň, kiçijik Tuz aşaky sag burçda oturýar we bolýan ýeriňizde möhüm zatlary düşündirýär — hakyky programmada, hakyky stollarda. Ol ilkinji açylyşda bir gezek hödürlenýär. Giriş ekranyndaky we sözbaşy menýularyndaky «Tuzuň kömegi» düwmesi onuň menýusyny islän wagtyňyz, maslahatlar öçük bolsa-da açýar: «Has köp kömek» (gözleg bilen doly kömek), «Bu näme?» we «Maslahatlary aç» ýa-da «Öçür» (şeýle hem Giňişleýin sazlamalar → Kömekçi).",
              "pokerth.net lobbisinde ol başlamaga iň ýakyn reýting oýnuny görkezýär we oňa goşulmagy teklip edýär — ýa-da açyk oýun ýok bolsa, täzesini döretmegi (hasaby bolan islendik oýunçy döredip biler; myhmanlar adaty oýunlary oýnaýarlar). Oýunçylara garaşýan reýting stolunda ol stol dolýança reýtingi düşündirýär, soňra bolsa size ornuňyzy we utuklaryňyzy aýdýar. Her maslahat bir gezek görkezilýär: «Soňrak» ony Tuzuň üstündäki nyşana öwrüp ýygnaýar, Tuza basanyňyzda bolsa ol täzeden görkezilýär. Ol el dowam edýärkä hiç haçan gürlemeýär. Menýusyny açmak üçin oňa basyň: «Has köp kömek» (gözleg bilen doly kömek), «Bu näme?» (soň ekrandaky islendik zada basyň, ol näme edýändigini aýdar; onuň gepleşik bulutlarynyň burçundaky sary «?» hem şony edýär), «Ekranyň maslahaty», «Öçür» ýa-da «Ähli maslahatlary täzeden görkez»."],
          note: "Wagtal-wagtal, giriş sahypasynda ýa-da lobbide hiç kim ekrana degmese, Tuz gysga gülkünç sahna görkezýär. Tuzuň kömegi açyk wagty ol öz ýerinden ugraýar we ýene şol ýere dolanýar, garaşýan maslahat bolanda bolsa hiç haçan. Azaldylan effektlerde ýa-da azaldylan hereketde sahnalar bolmaýar, Tuzuň ýerine ýönekeý habar köpürjigi görünýär. Eýýäm gören zatlaryňyz pokerth.net hasabyňyza baglanýar. (⚙ Giňişleýin sazlamalar → Kömekçi → Tuzuň oýunlary: sahnalar, tanslar we reaksiýalar)" },
        { id: "lan",
          t: "LAN / aýratyn serwer",
          b: [
            "Üçünji režim siziň ýa-da dostuňyzyň işledýän islendik PokerTH serwerine birigýär — öý torunda, hususy VPS-de, islendik ýerde. Serweriň salgysyny we portuny giriziň, serwer şifrlenen port ulanýan bolsa TLS-i belläň we lakam bilen giriň (serwer rugsat berse, myhman girişi işleýär). Şondan soň stoldaky ähli zat resmi serwerdäki ýaly işleýär.", "Bu saýt LAN serwerlerini sanawda görkezende, salgy ýazmagyň ýerine Serwer sanawyndan birini saýlaň: ýaşyl nokat onuň onlaýndygyny we ondaky oýunçylaryň sanyny görkezýär. Öz serweriňizi sanawa goşdurmak üçin sanawyň iň aşagyndaky Serwerimi teklip et setirini saýlaň, onuň salgysyny we portuny giriziň, birikmäni barlaň, soňra haýyşy iberiň; administratorlar ony tassyklandan soň, ol hemmeler üçin sanawda peýda bolýar. Serwer internetden elýeterli bolmaly. Formanyň soňky bölümi diňe administratorlar üçin — lakamyňyz, bellik we isleseňiz, habarlaşmak üçin maglumat, olar karar bereninden soň pozulýar; çäre serweriniň soňky güni bolup biler, şondan soň ol sanawdan özbaşdak aýrylýar."] },
        { id: "nearby", t: "Golaýda oýna (internetsiz)",
          b: ["LAN tertibinde Serwer sanawyndaky «👥 Golaýda oýna» bir otagdaky adamlara internetsiz we serwersiz bile oýnamaga mümkinçilik berýär: bir telefon oýny gurnaýar, beýlekiler şol bir Wi-Fi arkaly goşulýar."],
          list: ["Öý eýesi: «Oýun gurna», soňra her myhman üçin «Oýunçy goş» düwmesine bas (sözbaşy ýa-da oýun menýusy). Myhman QR koduňy programmada ýa-da telefonyň kamerasy bilen skanirleýär; soňra sen onuň ekranyndaky kody skanirleýärsiň. «Paýlaş…» we «Baglanyşygy göçür» hem işleýär.", "Myhman: «Oýuna goşul» düwmesine bas, öý eýesiniň koduny skanirle ýa-da goý, soňra öz koduňy öý eýesine görkez. Öý eýesiniň lobbisine düşýärsiň: bir wagtda bir stol, boş orunlary botlar doldurup biler, 📊 bolsa agşamyň bal tablisasyny görkezýär."],
          note: "Iki telefona hem şol bir Wi-Fi we programmanyň şol bir wersiýasy gerek; myhman torlary muny köplenç petikleýär. Oýun wagtynda baglanyşygyň kesilse, ornuň 2 minut garaşýar: yzyna almak üçin täzeden jübütle. Öý eýesi gitse, oýun tamamlanýar." },
        { id: "famboard",
          t: "Maşgala ýeňijiler sanawy",
          b: [
            "Diňe hususy serwerlerde we LAN oýunlarynda müşderi her lakam üçin ähli döwürleriň statistikasyny saklaýar — oýnalan we utulan eller hem oýunlar, iň uly utuş, iň gowy ýeňiş yzygiderliligi — we stoluň töweregindäki her enjam birmeňzeş sanawy görer ýaly, olary serwer arkaly paýlaşýar. pokerth.net oýunlary hiç haçan beýle hasaba alynmaýar, türgenleşik režiminiň statistikasy bolsa düýbünden aýratyn saklanýar.",
            "Bu oýunlarda kubok düwmesi reýting penjiresini onuň LAN goýmasynda açýar: ähli oýunçylar, birnäçe görkeziji boýunça tertipläp bolýar.", "LAN serweri sanawyndaky her serweriň öz reýtingi bar, ol serwer teklip edilende saýlanan möhlete görä arassalanýar (ony diňe administratorlar üýtgedip biler). Ýerli serwer we el bilen ýazylan salgylar saýtyň esasy reýtingini paýlaşýar."] },
        { id: "language",
          t: "Dil",
          b: [
            "Interfeýs 83 dilde elýeterli. Ony islän wagtyňyz Giňişleýin sazlamalarda (dişli tigir menýusy) Ulanyjy interfeýsi bölüminde üýtgediň. Poker hereketleriniň adalgalary (Fold, Check, Call, Bet, Raise, All-In) iş stoly müşderisindäki ýaly däp boýunça iňlis dilinde galýar. Kombinasiýalaryň atlary rus dilinden gelen poker adalgalary bilen berilýär (roýal-fleş, strit, full-haus)."] },
        { id: "pwa",
          t: "Programma hökmünde gurnamak",
          b: [
            "Bu müşderi Progressive Web App: öz nyşany bolan doly ekranly programma almak üçin ony brauzeriňiziň menýusyndan (ýa-da sözbaşydaky gurnamak düwmesinden) gurnap bilersiňiz. Gurnalandan soň ol derrew açylýar, türgenleşik režimi bolsa internetsiz doly işleýär."],
          list: ["Android (Chrome, Edge, Samsung Internet, Firefox): sözbaşydaky gurnamak düwmesine basyň ýa-da brauzeriň menýusyny (⋮ ýa-da ≡) açyp «Programmany gurna» ýa-da «Baş ekrana goş» saýlaň, soň tassyklaň.",
            "iPhone / iPad: Paýlaş düwmesine basyň (ýokaryk ok bilen inedördül; soňky iOS-da ol ⋯ menýusynda bolup biler), «Baş ekrana goş» saýlaň, soň «Goş». Muny Safari edýär; soňky iOS wersiýalary Chrome we Edge-den hem rugsat berýär.",
            "Kompýuter: Chrome ýa-da Edge-de sözbaşydaky gurnamak düwmesine ýa-da salgy setiriniň sag tarapyndaky gurnamak nyşanyna basyň (ýa-da ⋮ / ⋯ menýusy → «Gurna»); Mac-daky Safari-de: Faýl → «Dock-a goş»."],
          note: "Tuzuň kömegi enjamyňyz üçin ädimleri görkezýär: Tuza basyň → «Programmany gurnaň». Gurnalan programmany ulananyňyzda gurnamak düwmesi we menýudaky bu bölüm ýitýär; şondan soň ony nyşanyndan açyň." },
        { id: "platforms",
          t: "Platformalar we brauzerler",
          b: [
            "Müşderi islendik ulgamda islendik döwrebap brauzerde işleýär — Windows, macOS, Linux, Android, iOS. Käbir aýratynlyklar täze brauzer API-lerine bagly; API ýok bolsa, aýratynlyk döwülmegiň deregine özüni gizleýär ýa-da sebäbini düşündirýär. Bilmeli esasy tapawutlar:"],
          list: [
            "Chrome / Edge (iş stoly): hemme zat işleýär, şol sanda .pdb žurnallaryny bukja ýazmak hem.",
            "Firefox: .pdb žurnallaryny bukja ýazmakdan başga hemme zat (API entek ýok).",
            "Safari / iOS: Paýlaş → Baş ekrana goş arkaly gurnamak; titreme ýok; iPhone-da doly ekran çäklendirilen; ses ilkinji degmegiňizden soň başlaýar.",
            "Android: Chromium brauzerlerinde doly goldaw, şol sanda titreme we «Yza» düwmesiniň hereketi."] },
        { id: "avatar",
          t: "Lakam we awatar",
          b: [
            "Birikmezden öň giriş ekranynda lakamyňyzy we awataryňyzy saýlaň. pokerth.net-de lakamyňyz hasabyňyzyň ady; awatar beýleki oýunçylar bilen awatar serweri arkaly paýlaşylýar.",
            "Awataryňyz birikeniňizde ugradylýar we her oýunçy birmeňzeşini görýär. Birikip durkaňyz ony üýtgetseňiz, täze awatar indiki birikmäňizden başlap işleýär. Baş harp (Aa) ugradylmaýar: beýleki oýunçylar deslapky awatary görýär."] }
      ]
    },
    {
      id: "rules", icon: "🃏", title: "Poker düzgünleri",
      sections: [
        { id: "basics",
          t: "Texas Hold’em gysgaça",
          b: [
            "PokerTH No-Limit Texas Hold’em oýnaýar. Her oýunçy iki gizlin kart alýar (şahsy kartlar). Soňra stoluň ortasyna bäş umumy kart açyk goýulýar. Iki kartyňyz bilen bäş umumy kartyň islendik utgaşmasyndan düzülen iň gowy bäş kartly kombinasiýa banky utýar."] },
        { id: "blinds",
          t: "Blaýndlar we diler düwmesi",
          b: [
            "Her eliň öňünden iki hökmany stawka banky başlaýar: kiçi blaýnd we uly blaýnd, olary diler düwmesiniň çep tarapyndaky iki oýunçy goýýar. Düwme her elden soň sagat diliniň ugruna bir orun süýşýär, şonuň üçin her kim blaýndlary öz nobatynda tölýär. Oýun dowam etdigiçe blaýndlar yzygiderli ýokarlanýar.",
            "Stolda düwme we blaýndlar fişkalar bilen bellenilýär: D (diler), SB (kiçi blaýnd), BB (uly blaýnd)."] },
        { id: "streets",
          t: "Dört stawka tapgyry",
          list: [
            "Pre-flop — şahsy kartlar paýlanandan soň birinji tapgyr uly blaýndyň çep tarapyndan başlaýar.",
            "Flop — üç umumy kart açylýar, soňra stawka tapgyry.",
            "Tern — dördünji umumy kart, soňra ýene bir stawka tapgyry.",
            "Riwer — bäşinji we soňky umumy kart, soňra soňky stawka tapgyry."],
          b: [
            "Elde galan ähli oýunçylar banka deň mukdar goýanda (ýa-da all-in bolanda) stawka tapgyry gutarýar."] },
        { id: "actions",
          t: "Nobatyňyzda näme edip bilersiňiz",
          list: [
            "Fold — eli taşlamak. Kartlaryňyz taşlanýar we indi bank üçin göreşmeýärsiňiz.",
            "Check — stawka goýman geçmek. Diňe call etmeli zat ýok bolanda mümkin.",
            "Call — häzirki stawka deňleşmek.",
            "Bet — bu tapgyrda hiç kim stawka goýmadyk bolsa, stawkany açmak.",
            "Raise — bar bolan stawkany ýokarlandyrmak. Iň kiçi raise öňki stawka ýa-da raise deňdir.",
            "All-In — ähli stegiňizi goýmak. Ýapan mukdaryňyza çenli elde galýarsyňyz."] },
        { id: "showdown",
          t: "Şoudaun we bölünen bank",
          b: [
            "Riwerdäki stawka tapgyryndan soň birden köp oýunçy galsa, kartlar açylýar we iň gowy kombinasiýa utýar — ýeňiji kombinasiýa umumy kartlaryň aşagynda görkezilýär. Oýunçy doly stawkadan az mukdar bilen all-in bolanda goşmaça bank döredilýär: her oýunçy diňe özüniň goşant goşan bölegini utup bilýär. Deň kombinasiýalar banky bölüşýär.",
            "Hemmeler görkezmäge borçly däl: soňky stawka ýa-da raise eden oýunçydan başlap, el diňe öň görkezileninden gowy bolsa açylýar. Kartlaryny taşlamaga hukugy bolan her kim olary gizleýär we isläp açmak üçin «Görkez» düwmesini alýar."] },
        { id: "hands",
          t: "Kombinasiýalaryň tertibi",
          b: [
            "Iň gowşakdan iň güýçlä çenli:"],
          list: [
            "1. Uly kart — kombinasiýa ýok; iň uly kart çözýär.",
            "2. Jübüt — birmeňzeş bahaly iki kart.",
            "3. Iki jübüt — iki dürli jübüt.",
            "4. Üçlük — birmeňzeş bahaly üç kart.",
            "5. Strit — yzygiderli bäş kart (tuz ýokary ýa-da aşaky bolup biler).",
            "6. Fleş — bir mastdaky bäş kart.",
            "7. Full-haus — üçlük we jübüt.",
            "8. Kare — birmeňzeş bahaly dört kart.",
            "9. Strit-fleş — hemmesi bir mastdaky strit.",
            "10. Roýal-fleş — ondan tuza çenli, hemmesi bir masty. Mümkin bolan iň gowy kombinasiýa."] }
      ]
    },
    {
      id: "game", icon: "🎮", title: "Oýun ekrany",
      sections: [
        { id: "actionbar",
          t: "Hereket paneli",
          b: [
            "Nobatyňyz gelende aşakdaky hereket paneli dört düwmä çenli ýanýar: Fold (gyzyl), Check / Call (gök), Bet / Raise (ýaşyl — bellenen esasy hereket) we All-In (goýy gyzyl). Check / Call düwmesi call üçin takyk mukdary görkezýär; Bet / Raise goýjak mukdaryňyzy görkezýär. Riwerden soň All-In kartlaryňyzy açmak üçin «Görkez» düwmesine öwrülip biler."] },
        { id: "betctl",
          t: "Stawkaňyzy saýlamak",
          b: [
            "Raise mukdaryny san meýdançasy, süýşüriji ýa-da 1/3 · 1/2 · Pot çalt düwmeleri (häzirki bankyň paýlary) bilen belläň. Mukdarlar awtomatik tegelekleşdirilýär we kanuny iň kiçi we iň uly raise aralygynda saklanýar. Uly blaýndlar bilen pikirlenmegi halaýan bolsaňyz, bir opsiýa ähli mukdarlary çipleriň deregine BB-de görkezýär.",
              'Möçberler big blind görnüşinde görkezilende, stawkaňy hem BB bilen girizýärsiň (onluk sanlar bolýar, mysal üçin 2,5). Islendik stack-a basmak BB bilen fişkalaryň arasynda geçirýär. Syçanyň tigirjigi süýşgüjini hereketlendirýär: BB-de her basganda ýarym BB, fişkalarda süýşgüjiň bir ädimi.'] },
        { id: "preselect",
          t: "Hereketi öňünden saýlamak",
          b: [
            "Nobatyňyzdan öň hereketi öňünden taýýarlap bilersiňiz: düwmä basyň, ol altyn gyra we kiçijik altyn nokat alýar. Nobatyňyz gelende hereket derrew ýerine ýetirilýär. Öňünden taýýarlanan Fold, check mugt bolanda awtomatik Check-e öwrülýär — hiç haçan biderek fold etmeýärsiňiz. Öňünden saýlawlar her täze elde, tapgyr çalşanda we şoudaunda arassalanýar, ýagdaý üýtgese (mysal üçin call mukdary üýtgese) ýatyrylýar."] },
        { id: "automodes",
          t: "Awtomatik režimler",
          b: [
            "Hereket düwmeleriniň ýanyndaky menýu üç oýun režimini hödürleýär: El bilen, Awtomatik Check/Call we Awtomatik Check/Fold. Awtomatik režimler siz yzyna geçýänçäňiz siziň deregiňize oýnaýar — hereketi el bilen basmak derrew «El bilen» režimine gaýtarýar."] },
        { id: "readtable",
          t: "Stoly okamak",
          b: [
            "Her oýunçynyň gutusy awatary, ady, stegi we häzirki stawkany görkezýär. Diler we blaýndlar D / SB / BB fişkalary bilen bellenilýär. Gutudaky reňkli belgi oýunçynyň soňky hereketini görkezýär; inçe gök zolak onuň pikirlenmek wagtyny yza sanaýar. Nobaty gelen oýunçynyň gutusy ýalpyldaýar; siziň gutuňyz nobatyňyzda urýan altyn çarçuwa alýar.",
            "Stoluň üstündäki ýagdaý zolagy jemi banky, häzirki tapgyryň stawkalaryny, tapgyry (Pre-flop, Flop, Tern, Riwer) we oýun hem-de el belgilerini görkezýär. Fold eden oýunçylaryň kartlary ýarym-aýdyň; çykanlar öçügsi. Eliň ahyrynda ýeňijiniň penjiresi kimiň näme utandygyny jemläp biler — ony opsiýalarda öçürip bolýar."] },
        { id: "seatlayout",
          t: "Orunlaryň ýerleşişi",
          b: [
            "Web goşundysy hökmünde oýunçy gutularynyň ýerleşişini Giňişleýin sazlamalar → Orunlar bölüminde saýlap bolýar: «Awtomatik» resmi müşderini yzarlaýar (dik ýagdaýda durnukly orunlar, ýatyk ýagdaýda hasaplanan ellips), ýa-da «Dik» ýa-da «Ýatyk» ýerleşişi mejbur ediň — «Özüňiziňki» bolsa her orny özüňiz goýmaga mümkinçilik berýär: üýtgetmek režimi peýda bolýar, onda her gutuny isleýän ýeriňize takyk süýräp barýarsyňyz we ýerleşiş ýatda saklanýar."] },
        { id: "zoom",
          t: "Stoly ulaltmak (telefonlar)",
          b: [
            "Kiçi ekranlarda lupa düwmeleri stoly ulaldýar (2×) we ony barmak bilen süýşürip bilersiňiz — diňe hereket paneli ýerinde galýar; siziň gutuňyz hem ulalýar, nobatyňyz gelende görnüş oňa dolanýar. Görnüş işjeň orny awtomatik yzarlaýar we şoudaunda umumy görnüş üçin kiçelýär. Muny Giňişleýin sazlamalarda öçürip bolýar. Nobatyňyzda umumy kartlar görünmeýän bolsa, olaryň kiçijik nusgasy stoluň ýokarsynda peýda bolýar; kartlara geçip, yzyna dolanmak üçin oňa basyň."],
          note: "Telefonlarda we planşetlerde brauzeriň çümdikläp ulaltmagy deslapky ýagdaýda petiklenen, ulaltma hereketi eliň ortasynda tötänleýin işlemez ýaly; isleseňiz ony Giňişleýin sazlamalar → Ulanyjy interfeýsi bölüminde täzeden açyň." },
        { id: "protections",
          t: "Kartlara göz aýlamakdan we tötänleýin call-dan gorag",
          b: [
            "Iki goşmaça gorag: «Göz aýlamakdan gorag» kartlaryňyzy olara degýänçäňiz gizleýär (kimdir biri ekranyňyzy görüp bilýän bolsa peýdaly), tötänleýin call-dan gorag bolsa uly raise-den soň Call düwmesini gysga wagtlyk petikleýär, kiçi call üçin niýetlenen degme tötänleýin raise mukdaryna düşmez ýaly. Ikisi hem Giňişleýin sazlamalarda."] }
      ]
    },
    {
      id: "info", icon: "📊", title: "Maglumat paneli",
      sections: [
        { id: "open",
          t: "Paneli açmak",
          b: [
            "Oýun wagtynda maglumat paneli sözbaşydan (ýa-da Alt+L / Alt+I) açylýar we üç goýmasy bar: Žurnal, Mümkinçilikler we Statistika. Telefonlarda ol stoluň üstünde ýüzýär; uly ekranlarda süýrenip we ölçegi üýtgedip bolýan penjire — süýşürmek üçin ⣿ tutawajyny, ölçegini üýtgetmek üçin gyralaryny tutuň. Onuň ýeri ýatda saklanýar."] },
        { id: "log",
          t: "Oýun žurnaly",
          b: [
            "Žurnal goýmasy tutuş oýny el-elden ýazga alýar: blaýndlar, mukdarlary bilen her hereket, açylan kartlar we ýeňijiler, çalt okamak üçin reňkler bilen bellenen. Eksport düwmesi sessiýany soňra gözden geçirmek isleseňiz, žurnaly faýl hökmünde ýatda saklaýar."] },
        { id: "odds",
          t: "Mümkinçilikler (ähtimallyk monitory)",
          b: [
            "Mümkinçilikler goýmasy häzirki eliňiz üçin 10 kombinasiýa kategoriýasynyň her birine — uly kartdan roýal-fleşe çenli — ýetmegiň janly ähtimallygyny görkezýär, her biri öz nyşany, göterimi we zolagy bilen. Fold edeniňizden soň görkeziş çal reňke öwrülýär. Ol diňe öz kartlaryňyzy we umumy kartlary ulanýar: garşydaşlaryňyzyň görkezmeýän zadyny görmeýär."] },
        { id: "journal",
          t: "El žurnallary we «Žurnallar» penjiresi",
          b: [
            "Janly žurnaldan başga-da, oýnaýan her eliňiz brauzeriňizde resmi müşderiniň .pdb žurnal faýllary bilen birmeňzeş formatda ýazga alynýar. «Žurnallar» penjiresi (Giňişleýin sazlamalar → Žurnal habarlary → Žurnallary dolandyr…) sessiýalaryňyzy sanaýar we olar bilen işlemäge mümkinçilik berýär: sessiýany gözleg we bellemek bilen deslapky görmek, oýun boýunça süzmek, HTML ýa-da ýönekeý tekst hökmünde eksport etmek, çig .pdb faýlyny ýatda saklamak ýa-da iş stoly müşderisiniň ýazga alan .pdb-sini import etmek. Sessiýalary birme-bir ýa-da hemmesini birbada (tassyklama bilen) pozup bolýar, awtomatik saklamak sazlamasy bolsa diňe soňky 7, 30, 90, 180 ýa-da 365 güni saklap biler. Özüňiz import eden žurnallaryňyz hiç haçan awtomatik pozulmaýar. Ikinji sazlama saklanýan sessiýalaryň sanyny çäklendirýär, sanawyň sütünini bolsa giňeltmek üçin süýräp bolýar.",
            "Birnäçe sessiýany birbada arassalamak üçin «Saýla…» düwmesi sanawy bellik gutularyna öwürýär: pozmak isleýänleriňizi belläň, «Poz» bolsa bir tassyklamadan soň tutuş topary aýyrýar. Kompýuterde sessiýalary birme-bir goşmak üçin Ctrl (⌘) + basmagy, ýa-da tutuş aralygy almak üçin Shift + basmagy hem ulanyp bilersiňiz.",
            "«Derňe» düwmesi sessiýa boýunça elleriň derňewini geçirýär we žurnaly pokerth.net derňew hyzmatyna ugradyp biler. Siz aç-açan eksport etmeseňiz ýa-da ýüklemeseňiz, hemme zat enjamyňyzda galýar."] },
        { id: "logopts",
          t: "Ýazgy opsiýalary",
          b: [
            "Giňişleýin sazlamalar → Žurnal habarlary bölüminde ýazgy etmegi açyp ýa-da öçürip, iş stoly müşderisindäki ýaly üç sazlama bilen ýazmak aralygyny saýlap bilersiňiz: her hereketden soň, her elden soň (deslapky) ýa-da her oýundan soň. Başga bir opsiýa .pdb faýlyny saýlan bukjaňyza ýazýar we ony şol aralykda hem-de sahypadan çykanyňyzda ýene bir gezek täzeleýär, başga gural oýny janly yzarlar ýaly."],
          note: "Ýerli bukja ýazmak File System Access API talap edýär: diňe iş stoly üçin Chrome, Edge we Opera. Beýleki ýerlerde opsiýa özüni düşündirýär, «Žurnallar» penjiresinden el bilen eksport etmek bolsa elýeterli bolup galýar. Brauzer faýly diňe çalşyp bilýär, oňa goşup bilmeýär, şonuň üçin .pdb-ni okaýan gural her üýtgeşmeden soň ony täzeden açmaly." },
        { id: "assist",
          t: "Kömekçi (eliň güýji)",
          b: [
            "Mümkinçilikler goýmasynyň ýokarsynda kömekçi banneri eliňizi siziň üçin okaýar. Flopdan öň ol başlangyç eliňizi atlandyrýar we ýyldyzlar bilen bahalandyrýar; flopdan başlap häzirki iň gowy utgaşmaňyzy we çalt modellemeden soň eli utmak mümkinçiligiňizi göterimde, gyzyldan (gowşak) ýaşyla (güýçli) çenli reňk şkalasy bilen görkezýär. Ähtimallyk monitory ýaly, ol diňe siziň görüp bilýän maglumatyňyzy ulanýar.",
            "Giňişleýin sazlamalar → Orunlar bölüminde iki görkeziş stili bar: Segmentler (on blok) ýa-da klassiki öňegidiş zolagy. Kömekçi aýratynlygyny doly Giňişleýin sazlamalar → Kömekçi bölüminde öçürip bolýar.",
            "pokerth.net-de (myhman hökmünde ýa-da hasap bilen) kömekçi elýeterli däl, şeýlelikde kompýuter programmasyndaky ýaly ähli oýunçylarda birmeňzeş maglumat bolýar. Ol türgenleşikde we LAN / aýratyn serwerlerde elýeterli bolup galýar, reýting stollaryndan başga. Aşakdaky ähtimallyk monitory elýeterli bolup galýar."] },
        { id: "assistwin",
          t: "Kömekçi ýüzýän widžet hökmünde",
          b: [
            "Kömekçi bölegini panelden aýryp, hemişe ýokarda durýan öz kiçijik penjiresine geçirip bolýar: bölekdäki aýyrmak düwmesini ulanyň, soňra ony stoluň islendik ýerine süýşüriň we ölçegini üýtgediň — tutuş paneli açman eliňiziň güýjüni gözegçilikde saklamak üçin amatly. Gaýtarmak düwmesi ony Mümkinçilikler goýmasyna gaýtarýar we ýeri ýatda saklanýar. Paneliň içinde Kömekçi bilen ähtimallyklaryň arasyndaky tutawaç ikisiniň arasyndaky ýeri paýlamaga mümkinçilik berýär."] },
        { id: "stats",
          t: "Statistika",
          b: [
            "Statistika goýmasy sessiýaňyzy hasaba alýar: oýnalan eller, görlen floplar, şoudaunlar, ýeňiş derejeleri we başgalar. Statistikany hasaba almagy Giňişleýin sazlamalarda öçürip bolýar."] },
        { id: "hud",
          t: "Orunlarda statistika HUD-y",
          b: [
            "HUD her oýunçynyň ornunyň ýanyna žurnallaryňyzda ýazga alnan elleriň esasynda düzülen kiçijik statistika gutusyny berkidýär: gözegçilik edilen elleriň sany, soňra VPIP (flopdan öň näçe ýygy öz islegi bilen pul goýýar), PFR (flopdan öňki raise-ler) we AF (agressiýa koeffisiýenti), passiwden agressiwe çenli reňkler bilen. Olaryň aşagynda belgi oýunçyny ýönekeý sözler bilen jemleýär — Taýt-passiw, Luz-agressiw we ş.m. — kiçijik diskiň ýanynda, onuň ýanýan çärýegi çepden saga taýtdan luza, aşakdan ýokary passiwden agressiwe tarap okalýar. Belgi ilkinji elden görünýär, ýöne ygtybarly bolýan 25 ele çenli öçügsi galýar. Ähli sanlar bolan jikme-jik penjire üçin gutä basyň (3-bet, continuation bet, 3-bet-e fold, steal synanyşyklary, şoudaun görkezijileri…), bir zady ýapýan bolsa, gutuny süýräp süýşüriň.",
            "HUD diňe öz stollaryňyzda gören zadyňyzy bilýär — ol ýerli el žurnallaryňyzy okaýar, şonuň üçin ýazgy açyk bolmaly we sanlar ýeterlik elden soň many alýar. Deslapky ýagdaýda öçük: ony Giňişleýin sazlamalar → Kömekçi bölüminde açyň."] },
        { id: "handsbtn",
          t: "Kombinasiýalara umumy syn",
          b: [
            "Matadaky poker kombinasiýalarynyň nyşany islän wagtyňyz 10 kombinasiýa çalt syn açýar — öwrenýän wagtyňyz amatly. Ony Giňişleýin sazlamalarda gizläp bolýar."] }
      ]
    },
    {
      id: "chat", icon: "💬", title: "Çat we jemgyýet",
      sections: [
        { id: "panels",
          t: "Lobbi çaty we oýun çaty",
          b: [
            "Lobbide bir çat we stolda bir çat bar. Telefonlarda oýun çaty stoluň üstünde ýüzýär; uly ekranlarda süýrenip we ölçegi üýtgedip bolýan penjire. Çat düwmesindäki belgi okalmadyk habarlary sanaýar.", "Oýunçy kartjasyny açmak üçin çatdaky lakama basyň; sag basyş ýa-da uzak basmak menýu açýar: şahsy hat, sitata (meýdana “At: ” ýazýar), äsgermezlik, bellik… Giňişleýin sazlamalar → Çat bölüminde öçürip bolýar.",
            "Lobbide ses diňe hatda siziň lakamyňyz bolanda ýa-da şahsy hat gelende çalynýar. Çatyň ýokarsyndaky jaň 🔔 ony öçürýär."] },
        { id: "typing",
          t: "Ýazmak kömekçileri",
          list: [
            "Tab lakamy doldurýar — gabat gelýänleriň arasynda geçmek üçin Tab-y ýene basyň.",
            "↑ / ↓ öz habarlaryňyzyň taryhyny aýlaýar.",
            "Emoji düwmesi doly saýlaýjyny açýar; : ýazmak hem ýazyp durkaňyz emotlary teklip edýär."] },
        { id: "emotes",
          t: "Emotlar we smaýlikler",
          b: [
            "Çat emot gysga kodlaryny resmi iş stoly müşderisindäki ýaly öwürýär: ady iki nokadyň arasynda ýazyň, ol emoji öwrülýär — :sunny: → ☀, :+1: → 👍, :joy: → 😂, :four_leaf_clover: → 🍀… 1,900-den gowrak kod goldanýar (GitHub-yň doly toplumy). Klassiki tekst smaýlikleri hem öwrülýär: :-) ;) :D xD :P <3 we ýene segsene golaýy.",
            ": ýazmak teklipler penjiresini açýar, ol ýazyp durkaňyz kody doldurýar (saýlamak üçin ↑/↓, kabul etmek üçin Tab ýa-da Enter). Emoji öwrülişini Giňişleýin sazlamalar → Çat bölüminde doly öçürip bolýar."] },
        { id: "commands",
          t: "Çat buýruklary",
          b: [
            "Çat / bilen başlaýan buýruklara düşünýär. Ikisi beýlekilere görünýär:"],
          keys: [
            ["/me <text>", "Hereket habary, “* siziňadyňyz tekst” görnüşinde görkezilýär"],
            ["/emoji <emoji>", "Emoji reaksiýasyny çalýar (reaksiýa saýlaýjynyň ugradýan zady)"]] },
        { id: "diagcmds",
          t: "Diagnostika buýruklary",
          b: [
            "Galanlarynyň hemmesi ýerli: jogaplar diňe size görkezilýär we stola hiç zat ugradylmaýar. Hemmesini görmek üçin /help ýazyň. Iň peýdalylary:"],
          keys: [
            ["/help", "Ähli buýruklary görkez"],
            ["/update", "Täze wersiýany barla we täzele"],
            ["/lang <code>", "Dili çalyş (mysal üçin /lang fr)"],
            ["/sound on|off", "Oýun seslerini aç / öçür"],
            ["/zoom", "Stoluň lupasyny aç / öçür"],
            ["/clear", "Çaty şu enjamda arassala"],
            ["/table", "Häzirki oýun barada maglumat (blaýndlar, oýunçylar, stekler)"],
            ["/diag · /netdbg · /fps", "Müşderiniň ýagdaýy, tor we kadr tizligi boýunça diagnostika"],
            ["/carddbg · /msglog · /audiodbg · /storage · /logdump · /seatdbg", "Giňişleýin näsazlyk düzedişi (kartlar, protokol, ses, ammar, orunlar)"],
            ["/copy", "Soňky buýrugyň jogabyny alyş-çalyş buferine göçür"]] },
        { id: "privatemsg",
          t: "Hususy habarlar",
          b: [
            "Tutuş lobbi okamaz ýaly bir oýunça ýazyň. Oýunçylar sanawynda adyň ýanyndaky konwert onuň bilen söhbetdeşligi açýar; lobbiniň sözbaşysyndaky konwert soňkusyny täzeden açýar. Söhbetdeşlikler şu enjamda saklanýar we siz gaýdyp geleniňizde ýerinde bolýar, şonuň üçin birnäçe günden soň dowam etdirilen söhbetdeşligiň öz taryhy bar — konwertdäki gyzyl san entek okamadyk zatlaryňyzy görkezýär, penjiräniň sözbaşysyndaky sebet bolsa söhbetdeşligi düýbünden pozýar."],
          keys: [
            ["/msg <nickname> <text>", "Lobbi çatyndan hususy habar ugrat"],
            ["/msg \"<nickname with spaces>\" <text>", "Edil şeýle, lakamda boşluklar bar bolanda"]],
          note: "Habarlar 128 nyşan bilen çäklendirilýär. Serwer dowam edýän stolda oturan oýunça hususy habar ýetirmeýär, taryh bolsa diňe şu brauzerde saklanýar — ol sizi başga enjama yzarlamaýar." },
        { id: "reactions",
          t: "Emoji reaksiýalary",
          b: [
            "Reaksiýa düwmesi 30 animasiýaly reaksiýanyň (🎉, 😂, 😱, 🔥…) saýlaýjysyny açýar, olar orunyňyzyň üstünde effekt bilen çalynýar we stoldaky hemmelere görünýär — iş stoly müşderisindäki oýunçylara hem. Reaksiýalary Giňişleýin sazlamalarda doly öçürip bolýar."] },
        { id: "translate",
          t: "Hemmä düşünmek",
          b: [
            "Çat terjimesi açyk bolanda kursoryňyzyň astyndaky setirde — ýa-da sensor ekranda degilen setirde — terjime düwmesi peýda bolýar we şol habary siziň diliňizde görkezýär. Ony Giňişleýin sazlamalar → Çat bölüminde her setirde hemişe görkezip bolýar, şol ýerde stoldaky giňden ýaýran gysgaltmalary (gg, nh, utg…) düşündirýän maslahat hem bar."],
          note: "Terjime Google Translate hyzmatyny ulanýar we ähli brauzerlerde işleýär — oňa diňe internet birikmesi gerek. Habar terjime hyzmatyna diňe siz onuň terjime düwmesine basanyňyzda ugradylýar, hiç haçan awtomatik däl." },
        { id: "social",
          t: "Oýunçylar: profil, çakylyk, äsgermezlik",
          b: [
            "Onuň kartyny açmak üçin islendik oýunça — stolda ýa-da lobbi sanawynda — basyň: profil we statistika, ony oýnuňyza çagyrmak ýa-da äsgermezlik (onuň çat habarlary gizlenýär; äsgermezligi islän wagtyňyz ýatyryp bolýar). Çagyrmazdan/äsgermezden öň tassyklamany opsiýalarda açyp bolýar."] }
      ]
    },
    {
      id: "lobby", icon: "🏛️", title: "Lobbi we oýunlar",
      sections: [
        { id: "list",
          t: "Oýunlaryň sanawy",
          b: [
            "Lobbi serwerdäki ähli stollary sanaýar. Her ýazgy oýunçylaryň sanyny, oýnuň görnüşini, parol ýa-da çakylyk gerek bolanda gulpy we ýagdaý belgisini görkezýär: «Garaşylýar» (ýaşyl — oýun başlamady, boş orun bar bolsa goşulyp bilersiňiz), «Dowam edýär» (ýyly reňk — tomaşaçylara rugsat bar bolsa göni görüp bolýar) we «Ýapyk» (öçügsi). Doly stol diňe doly sany görkezýär, mysal üçin 10/10; belgileriň reňkleri işjeň temany yzarlaýar.",
            "Süzgüç menýusy sanawy iş stoly müşderisindäki ýaly daraldýar, her saýlaw öňkisinden berkräk: diňe açyk oýunlar → doly stollary hem gizle → soňra diňe hususy däller, diňe hususylar ýa-da diňe reýting oýunlary. Saýlawyňyz ýatda saklanýar. Gözleg meýdany oýny ady boýunça tapýar, oýunçylar belgisi bolsa onlaýndakylaryň hemmesiniň sanawyny açýar, onda gözläp we tertipläp bolýar."] },
        { id: "join",
          t: "Goşulmak we tomaşa etmek",
          b: [
            "Açyk oýny saýlap, oňa goşulyň — gulp paroluň gerekdigini aňladýar. Tomaşaçylara rugsat berýän dowam edýän oýunlary göni görüp bolýar: stoly we çaty görýärsiňiz, ýöne şahsy kartlar gizlin galýar we hereket edip bilmeýärsiňiz."] },
        { id: "gameinfo",
          t: "Oýun barada maglumat",
          b: [
            "Goşulmazdan öň oýun maglumat kartoçkasy stoly kesgitleýän ähli zady görkezýär: oýnuň görnüşi, blaýndlar we olaryň nähili ýokarlanýandygy (iki esselenme ýa-da el bilen goýlan sanaw), başlangyç pul, hereket wagty, elleriň arasyndaky gijikme we kimiň eýýäm oturandygy."] },
        { id: "create",
          t: "Oýun döretmek",
          b: [
            "Öz stoluňyzy dörediň: ady, oýunçylaryň sany, başlangyç pul, ilkinji kiçi blaýnd we ýokarlanma tertibi, hereket wagty we tomaşaçylara rugsat berilýärmi. Oýnuň dört görnüşi bar: Adaty (islendik kişi), diňe hasaba alnan oýunçylar, diňe çakylyk bilen we Ranking (resmi reýtinge hasaplanýar — ol ýerde parola rugsat ýok). Halaýan sazlamalaryňyzy ýatda saklap, täzeden ýükläp bolýar."] },
        { id: "invites",
          t: "Çakylyklar",
          b: [
            "Oýunçylar sizi öz stolyna çagyryp bilýär; siz kabul edip ýa-da ret edip bilýän duýduryş alýarsyňyz. Çagyrylmak diňe çakylyk bilen oýna girmegiň ýeke-täk ýoludyr."] }
      ]
    },
    {
      id: "pthnet", icon: "🌐", title: "pokerth.net",
      sections: [
        { id: "account",
          t: "Siziň hasabyňyz",
          b: [
            "Resmi internet serweri pokerth.net. Onda oýnamak üçin mugt pokerth.net hasaby gerek — saýtda hasaba alnyň, soňra şu ýere şol bir lakam we parol bilen giriň. Bu web müşderi iş stoly müşderisi bilen şol bir serwere birigýär: şol bir hasaplar, şol bir stollar, şol bir reýtingler, iş stoly oýunçylary bilen bir stolda oturyp hem bilersiňiz."] },
        { id: "ranked",
          t: "Reýting oýunlary we möwsümler",
          b: [
            "Ranking görnüşli oýunlar resmi möwsüm reýtingine hasaplanýar. Programmadaky profiliňiz haçan goşulandygyňyzy, häzirki möwsümdäki ornuňyzy, utugyňyzy, ortaça görkezijiňizi we oýnalan oýunlary, şeýle hem soňky netijeleriňizi görkezýär. Adaty (reýting däl) oýunlar diňe güýmenje üçin we hiç zady üýtgetmeýär.",
            "pokerth.net hasaby bolan islendik oýunçy Ranking stolunu döredip biler; myhmanlar reýting oýunlaryna ne goşulyp, ne-de olary döredip bilýärler we diňe adaty oýunlary oýnaýarlar. Ranking stolunda 10 orun bar, paroly ýok we dolan badyna awtomatik başlaýar. Ol Ranking şablonyny, ýagny «5/5» formatyny ulanýar: her hereket üçin 5 sekunt, elleriň arasynda 5 sekunt, 10 000 fişka we her 11 elde iki esse artýan 50-lik kiçi blaýnd — çalt we hemmeler üçin birmeňzeş, şonuň üçin oýunlar gysga bolýar we tutuş möwsümiň dowamynda deňeşdirip bolýar."] },
        { id: "rankhow",
          t: "Reýting nähili hasaplanýar",
          b: [
            "Her reýting oýnunda eýelän ornuňyz utuk getirýär: birinji orun üçin 15, soňra ýedinji orna çenli 9, 6, 4, 3, 2 we 1; sekizinjiden onunja çenli hiç zat almaýar. Şeýlelikde bir stol jemi 40 utuk paýlaýar.",
            "Siziň utugyňyz şol utuklaryň jemi däl-de, oýnalan oýunlaryň sany bilen artýan koeffisiýent arkaly ýumşadylan bir oýna düşýän ortaça görkezijiňizdir: birnäçe gowy netije ýokarda durmak üçin ýeterlik däl, durnuklylyk hem gerek — näçe köp oýnasaňyz, utugyňyz hakyky ortaça görkezijiňize şonça ýakynlaşýar. Möwsümler çärýek dowam edýär: çalşylanda hemme zat arhiwlenýär we hasaplaýjylar noldan başlaýar, geçen möwsümler bolsa elýeterli bolup galýar. Oýunda münber düwmesi stoluňyzdaky oýunçylaryň möwsüm reýtingini görkezýär."],
          note: "Utuk şkalasyny we takyk formulany pokerth.net reýting serweri kesgitleýär we olar üýtgäp biler; saýtdaky sahypalar esasy çeşmedir." },
        { id: "rankings",
          t: "Reýting sahypalary",
          b: [
            "Reýting bölümi oýunçy boýunça gözläp bolýan resmi PokerTH reýtingini, şeýle hem jemgyýet reýtinglerini (BBC, WEC) açýar. Reýtingler sizi gyzyklandyrmaýan bolsa, bölümi Giňişleýin sazlamalar → Jemgyýet bölüminde gizläp bolýar."] },
        { id: "cups",
          t: "Jemgyýet kuboklary: BBC we We Cup",
          b: [
            "pokerth.net-de iki jemgyýet öz ýaryşlaryny geçirýär, olaryň her biriniň öz saýty we reýtingi bar. Best Brainies Cup (BBC) — 2013-nji ýylda döredilen basgançakly ýaryş: Step 1-den Step 4-e çenli ýokary galýarsyňyz, her Step 4 oýnundan soň, kubok gowşurylanda, täze möwsüm başlaýar. We Cup (WeC) has giň öz şkalasyna eýe — birinji orun üçin 75 utuk, soňra 45, 30, 20… — onuň utugy bolsa ortaça görkezijiňizi beýleki agzalar bilen deňeşdirilende oýnan oýunlaryňyzyň sanyna görä kadalaşdyrýar.",
            "Iki reýting hem PokerTH reýtinginiň ýanyndaky kubok düwmesinden açylýar. Bu ýaryşlaryň stol sazlamalary oýun döredilende şablon hökmünde berilýär (BBC Step 1-den 4-e çenli, WEC, WEC Monthly Final we WEC Grand Final), şonuň üçin şol bir şertlerde türgenleşip bilersiňiz. Resmi oýunlary diňe kubogyň administratorlary döredýär: oýunçylar kubogyň saýtynda ýa-da onuň forum temasynda hasaba durýarlar, 22:00-daky (serwer wagty bilen) gündelik WEC oýnuna bolsa hasaba durmak gerek däl. Şablonlar diňe türgenleşik üçin bolup, hakyky kubok oýnuny döretmeýär."],
          note: "Kuboklar sizi gyzyklandyrmaýan bolsa, bu mazmuny Giňişleýin sazlamalar → Jemgyýet bölüminde bir gezekde gizläp bolýar." },
        { id: "bbc", t: "BBC (Best Brainies Cup)",
          b: ["BBC — 2013-nji ýyldan bäri pokerth.net-de öz jemgyýeti tarapyndan geçirilýän dört basgançakly ýaryş. Biletler bilen ýokary galýarsyňyz: Step 1-de ilkinji iki oýunçy Step 2 biletini gazanýar; Step 2 we Step 3-de ilkinji ikisi bir basgançak ýokary çykýar, üçünjisi bolsa biletini saklaýar. Step 4 — final: kubok gowşurylýar, möwsüm tamamlanýar we täzesi başlaýar — şonda biletler nollanýar. Möwsümiň ýeňijisi möwsüm reýtinginden kesgitlenýär.",
              "Oýunlar her gün Berlin wagty bilen (CET/CEST) 19:30, 21:30, 23:15 we 01:00-da geçirilýär. Stollary diňe BBC administratorlary açýar we oýunçylary çagyrýar: administrator ýok bolsa, oýun geçirilmeýär. Oýun üçin 10 oýunçy gerek (10 oýunçy hasaba alynan bolsa, Step 4 9 oýunçy bilen hem dogry hasaplanýar). Step 4 10 oýunçynyň Step 4 bileti bolan badyna bellenilýär: iň azyndan 10 günden soňky ilkinji anna güni sagat 19:30-da; hasaba alynanlar 10-dan az bolsa, ol indiki BBC wagtyna 8 gün yza süýşürilýär, 10 oýunçy hasaba alynýança.",
              "BBC saýtynda — ýa-da forum habarlarynyň Çäreler goýmasynda «BBC-ä hasaba dur» arkaly — başlanmagyna 20 minut galýança hasaba duruň. Dostuňyz ýa-da administrator sizi hasaba alyp biler, ýöne oýnamak ýa-da ýatyrmak üçin jogapkärçilik size degişli bolup galýar. Step 2, 3 ýa-da 4 oýnuny oýnap bilmeseňiz, başlanmagyna iň azyndan 20 minut galanda ýatyryň (ýa-da BBC Shoutbox-da soraň), ýogsam biletiňizi adatça ýitirýärsiňiz. Her oýunçyda bir PokerTH hasaby bolmaly; iň azyndan 10 PokerTH reýting oýnuny kabul ederlik netije bilen oýnan bolmagyňyz garaşylýar — karary administratorlar çykarýar.",
              "Möwsüm reýtingi orun boýunça utuklary hasaplaýar: Step 1-de birinji orun üçin 10 utuk, onunjy orun üçin 1 utuga çenli; Step 2 olary iki esse (20-den 2-ä çenli), Step 3 üç esse (30-dan 3-e çenli), Step 4 bolsa dört esse (40-dan 4-e çenli) köpeldýär. Siziň utugyňyz bir oýna düşýän utugyňyzyň oýnan oýunlaryňyzyň sanyna görä artýan koeffisiýente köpeldilmegidir: 1 oýundan soň 1, 2 oýundan soň 2, 4 oýundan soň 3, 8 oýundan soň 4, 16 oýundan soň 5. Köp oýnamak kiçi goşmaça berýär, ýöne ýokary utuk üçin ýene-de gowy netijeler gerek.",
              "Ilkinji minutlarda oýun çatyna üns beriň: oýun täzeden başlamaly bolsa, administratoryň görkezmelerine eýeriň. Oýun başlanandan soň derrew baglanyşygy ýitirseňiz, muny BBC Shoutbox-da ýazyň. Stoluň administratory netijäni habar berýär; ol ahyryna çenli galman gitse, oýunçy netijäni Shoutbox-da log derňewiniň salgysy bilen ýerleşdirip biler (bu programmada: Žurnallar penjiresi → «pokerth.net-de derňe»)."],
          note: "Mähirli we hormatly boluň. Birnäçe hasap we üýtgedilen hasaba alyşlar çydamlylyk bilen garşylanmaýar; başga bir oýunçy bilen bir Internet baglanyşygyny paýlaşýan bolsaňyz, oýnamazdan öň administratora aýdyň. BBC saýty we onuň oýunçylar gollanmasy esasy çeşmedir: düzgünler üýtgäp biler." },
        { id: "wec", t: "We Cup (WeC)",
          b: ["We Cup (WeC, WEC görnüşinde hem ýazylýar) — pokerth.net-de öz administratorlary tarapyndan geçirilýän, öz saýty we reýtingi bolan jemgyýet kubogy. Onuň oýunlaryny diňe WeC administratorlary döredýär: 22:00-daky (serwer wagty bilen) gündelik oýna hasaba durmak gerek däl. Aýlyk reýting Aýlyk finala alyp barýar, ýyl bolsa Uly final bilen tamamlanýar.",
              "Gatnaşmak üçin iň azyndan 300 reýting oýny, profiliňizde görkezilýän All-Time reýtinginde jemi 1-den 4-e çenli orunlaryň iň azyndan 60 %-i we tamamlanan iki möwsüm gerek. Weteranlar üçin — 500-den gowrak oýun we geçen dört möwsüm — ölçeg soňky 300 oýunda 5,75 ortaça görkezijidir: bu häzirki möwsümiň we ondan öňki üç möwsümiň agramly ortaçasy bolup, her möwsümiň ortaçasy onda oýnalan oýunlaryň sanyna görä hasaplanýar.",
              "Aýlyk finallar: 2019-njy ýyldan bäri 10 oýunçyly ýeke-täk final stoly. Aýlyk reýtingiň ilkinji 10 oýunçysy üç ätiýaçlyk oýunçy bilen saýlanyp alynýar. Stol iň giçi 22:00-da açylýar we lobbide bar bolan saýlanan oýunçylar çagyrylýar; 10-sy hem bar bolsa, oýun derrew başlaýar, ýogsam administratorlar 22:05-e çenli garaşýarlar, soňra 11-nji, 12-nji we 13-nji oýunçylary çagyrýarlar. Sazlamalar: 10 000 fişka, kiçi blaýnd 50, blaýndlar her 25 elde iki esse artýar, hereket üçin 15 sekunt, 7 sekunt gijikme.",
              "Uly final: indiki ýylyň başynda, Aýlyk finallaryň ýeňijileri bilen Aýlyk finalda ýeňmedik WeC ýyllyk reýtinginiň ilkinji 10 oýunçysynyň arasynda; saýlanan oýunçylara dekabr finalyndan soň şahsy habar arkaly habar berilýär. Iki stoldaky ýarym finallar 10 finalçyny kesgitleýär. Sazlamalar: 10 000 fişka, kiçi blaýnd 50, blaýndlar her 35 elde iki esse artýar, hereket üçin 25 sekunt, 7 sekunt gijikme. WEC, WEC Monthly Final we WEC Grand Final şablonlary türgenleşik üçin şu sazlamalary gaýtalaýar."],
          note: "Her oýunçyda bir hasap: hasaby çalyşmak üçin WeC administrasiýasyna ýüz tutuň. Kemsitmeler, azar bermek we aldaw çydamlylyk bilen garşylanmaýar, islendik nädogry hereket bilen WeC administrasiýasy meşgul bolýar. WeC saýty we onuň forum temasy esasy çeşmedir: düzgünler üýtgäp biler." },
        { id: "forumcups",
          t: "Forum kuboklary we çäreler",
          b: [
            "pokerth.net forumy Monthly Cup-y hem geçirýär — aýyň çempiony kesgitlenmezden öň oýunçylaryň Gold, Silver we Bronze stollaryna paýlanýan aýlyk tapgyry, şeýle hem ýylyň dowamynda birgezeklik ýörite kuboklar.",
            "Hasaba alyş, tertipler, stol sazlamalary we netijeler forumda çap edilýär, oýunlar bolsa beýlekiler ýaly resmi serwerde oýnalýar. Netijeleri yzarlamak üçin pokerth.net hasaby ýeterlik; kuboga gatnaşmak degişli forum temasy arkaly bolýar. Oýunçylar Monthly Cup-a göni onuň saýtynda, monthlycup.pokerth.net-de hem hasaba durup bilýärler."] },
        { id: "forumnews",
          t: "Lobbidäki forum habarlary",
          b: [
            "Lobbiniň sözbaşysyndaky gazet düwmesi pokerth.net forumynyň iň soňky ýazgylaryny açýar, her tema üçin bir ýazgy, her forumyň öz reňki bar. Düwmedäki belgi okalmadyk ýazgylary sanaýar; ýazgyny açmak (täze goýma) ony okalan diýip belleýär, «Hemmesini okalan diýip belle» bolsa hemme zady birbada arassalaýar.",
            "Bu web goşundysy: düwmäni Giňişleýin sazlamalarda gizläp bolýar («Lobbiniň sözbaşysynda forum düwmesi»).",
            "«Çäreler» goýmasy geljek BBC oýunlaryny, gündelik WEC oýnuny we indiki Monthly Cup-y hasaba alnan oýunçylaryň sany bilen, şeýle hem BBC, WEC we Monthly Cup-yň soňky ýeňijilerini görkezýär. Wagtlar ýerli wagtyňyz boýunça; jemgyýetiň saýtyny diňe ↗ nyşany açýar. «Jemgyýet mazmunyny görkez (BBC / WEC)» opsiýasy bu goýmany gizleýär.",
            "Geljek oýunlar agşamlar boýunça toparlanýar. Wakany saýlamak üçin oňa basyň: aşakdaky düwme oňa eýerýär (BBC ýa-da Monthly Cup-a hasaba durmak; serwer wagty bilen 22:00-daky gündelik WEC oýnuna hasaba durmak gerek däl). Hasaba alyşlary bolan BBC oýny kimleriň hasaba durandygyny görkezmek üçin hem açylýar, BBC administratorlary altyn reňkde."] },
        { id: "avatars",
          t: "Awatarlar we baýdaklar",
          b: [
            "pokerth.net-de awataryňyz beýleki oýunçylara awatar serweri arkaly ýaýradylýar, oýunçy gutularynda bolsa kiçijik ýurt baýdagy görkezilip bilner. Ikisi hem hökmany däl we opsiýalarda sazlanýar.", "Öz baýdagyňy görkezmek üçin: www.pokerth.net → User Control Panel → Profile → Edit profile → Country → Submit. Ol indiki girişiňde peýda bolar. Myhmanlaryň baýdagy ýok."] }
      ]
    },
    {
      id: "offline", icon: "🏋️", title: "Türgenleşik režimi",
      sections: [
        { id: "what",
          t: "Bu näme",
          b: [
            "Ýerli / türgenleşik režimi — kompýuter garşydaşlaryna garşy doly oýun: birikme ýok, hasap ýok, howp astynda hiç zat ýok. Programma gurnalandan soň (ýa-da diňe bir gezek açylandan soň) ol internetsiz doly işleýär — oýny öwrenmek, interfeýsi synamak ýa-da uçar režiminde wagt geçirmek üçin ajaýyp."] },
        { id: "setup",
          t: "Oýny sazlamak",
          b: [
            "Garşydaşlaryň sanyny, başlangyç puly, blaýndlary we ýokarlanma tertibini, şeýle hem oýnuň tizligini saýlaň. Botlaryň düzümini we kynlygyny Giňişleýin sazlamalar → Ýerli oýun bölüminde sazlap bolýar — ýumşak garşydaşlardan has berk, garyşyk stola çenli."] },
        { id: "trophies",
          t: "Baýraklar",
          b: [
            "Türgenleşik režiminiň öz öňegidişligi bar: alty kategoriýadaky 28 baýrak (öňegidişlik, ussatlyk, stil, formatlar, güýmenje we bir syr) oýnadygyňyzça açylýar — oýnalan eller, utulan oýunlar, uly bleflar, ýörite kombinasiýalar we başgalar. Baýraklardaky öňegidişligiňiz toplanýar we hasap sazlamalaryny sinhronlamak işjeň bolanda enjamlaryň arasynda birleşdirilýär.", "Ýeterlik kubok gazansaň, giriş ekranynda dördünji režim peýda bolar: Mini oýunlar. Soňra has köp kubok gazandygyňça onuň oýunlary birin-birin açylar — indikisiniň haýsydygy açylýança syr bolup galar.", "Serwer mini oýunlaryň Şöhrat zaly (🏆) bölümini açan bolsa, iň gowy ballaryň ol ýerde ähli oýunçylara görnüp biler — diňe sen razy bolsaň. Giňişleýin sazlamalar › Jemgyýet bölüminde Menden sora, Hemişe ýa-da Hiç haçan saýla; 🏆 tablisasyndaky « Ballarymy aýyr » olaryň hemmesini yzyna alýar.", "Ähli tablisalar, oýun-oýun boýunça, Reýting › Mini oýunlar bölüminde-de bar."] },
        { id: 'rivals', t: 'Bäsdeşler',
          b: ['Her türgenleşik botunyň öz portreti bar. Otuzysy awatar studiýasynyň keşplerini geýýär; galan 25-si ýüzüni gazanyp boljak bäsdeşler. Bäsdeşi gazanmak üçin ony özüň oýundan çykar; her oýun usulynyň başlygy hem (👑) bar, ol oturan stolda ýeňmek bilen gazanylýar. Gazanylan ýüzler awatar studiýasynda Döret › Gahrymanlar › Bäsdeşler bölüminde, ulanmaga we sazlamaga taýýar görnüşde peýda bolýar.', 'Hasap bilen gazanylan ýüzler kuboklar ýaly her enjamda seniň bilen bolýar; ätiýaçlyk faýly hem olary saklaýar.'] },
        { id: "learn",
          t: "Öwrenmek üçin gowy ýer",
          b: [
            "Beýleki baplardaky ähli zat şu ýerde hem işleýär: ähtimallyk monitory, kömekçiniň görkezilişi, öňünden saýlamak, klawiatura gysga ýollary. Türgenleşik režimi olary pokerth.net-e gitmezden öň basyşsyz synap görmek üçin iň gowy ýer."] }
      ]
    },
    {
      id: "style", icon: "🎨", title: "Stil we ses",
      sections: [
        { id: "themes",
          t: "Temalar",
          b: [
            "Giňişleýin sazlamalardaky Stil kategoriýasy tutuş müşderiniň görnüşini üýtgedýär. Şablonlar hemme zady bir basmak bilen bellenýär (klassiki ýaşyl kazino, PokerTH-iň resmi görnüşi…); olaryň aşagynda aýratyn oklar palitrany, stol matasyny we kartlaryň ýüzüni aýratynlykda takyklamaga mümkinçilik berýär — islendik oky üýtgediň, utgaşmaňyz öz temaňyza öwrüler. Garaňky, ýagty ýa-da awtomatik režim Ulanyjy interfeýsinde saýlanýar, saýlawyňyz her ekranda derrew ulanylýar we ýatda saklanýar."] },
        { id: "tablelook",
          t: "Stollar, kart desteleri, orunlar",
          b: [
            "Temadan başga-da birnäçe elementi garaşsyz çalşyp bolýar: stoluň fony, kart destesi, kartyň arka tarapy (destä awtomatik laýyk ýa-da öz suratyňyzy import ediň), diler we blaýnd fişkalary, hereket düwmeleriniň stili we oýunçy gutularynyň görnüşini üýtgedýän doly orun toplumlary. Hemmesini Giňişleýin sazlamalar → Stil bölüminde saýlaň; üýtgeşmeler stolda derrew görünýär."] },
        { id: 'layouts', t: "Ýerleşiş: Häzirki zaman / Klassiki",
          b: ["Kompýuterde « Giňişleýin sazlamalar → Ulanyjy interfeýsi → Ýerleşiş » iki görnüş hödürleýär: adaty Häzirki zaman we öňki PokerTH kompýuter programmasynyň lobbisi hem stoly bolan Klassiki. Islendik wagt, hatda oýun wagtynda-da çalşyp bilersiňiz; telefonda ýa-da kiçi penjirede hemişe Häzirki zaman bolýar.",
            "Klassiki görnüşinde stoluň « Sazlamalar » menýusy stoluň stilini, kart toplumyny we kartlaryň arkasyny deslapky syn bilen üýtgedýär. Stoldaky düwmeler:"],
          keys: [["Ctrl+F", "Doly ekran"], ["Ctrl+H", "Eller"], ["Ctrl+L", "Žurnal"], ["Ctrl+A", "Ýok"], ["Ctrl+C", "Mümkinçilikler"], ["Alt+C", "Çat"], ["Ctrl+X", "Çyk"], ["Shift", "Dur / Başla"]] },
        { id: "music",
          t: "Aýdym-saz pleýeri",
          b: ["Oýundan daşarda sözbaşydaky nota düwmesi pleýeri açýar; aýdym-saz çalynýarka ol altyn reňkli ekwalaýzer zolaklaryna öwrülýär. Oýun wagtynda dinamik düwmesinde oýun sesleriniň ses derejesiniň aşagynda kiçi pleýer bar: häzirki trek, öňki / arakesme / indiki, aýdym-sazyň ses derejesi we doly pleýere salgylanma.",
              
            "Sözbaşy menýularyndaky aýdym-saz bölümi launž aýdym-sazy üçin kiçijik pleýeri açýar: çalyş sanawyndan trek saýlaň, çal/arakesme, öňki/indiki, garyşdyr we bir treki, tutuş sanawy gaýtala ýa-da hiç zady gaýtalama. Ses güýji, saýlanan trek we gaýtalama režimi ýatda saklanýar. Çalmak hiç haçan özbaşdak başlamaýar — brauzerler basmagy talap edýär — pleýer bolsa oýun seslerinden doly garaşsyz.",
            "Trekiň adynyň aşagyndaky iki başam barmak çalynýan zadyň size ýaraýandygyny ýa-da ýaramaýandygyny aýdýar. Her enjama bir anonim ses, radiolar hem, ony islän wagtyňyz üýtgedip ýa-da yzyna alyp bilersiňiz; operator jemleri açmasa, diňe öz başam barmagyňyzy görýärsiňiz.",
            "Başam barmaklaryň ýanyndaky ýyldyz aýdymy Halanlaryma goşýar — «Çalyş sanawlary» goýmasynda «Ähli aýdymlar» bilen ýanaşyk saýlaýan sanawyňa; aýyrmak üçin ýene bas. Ýyldyzly radio «Radiolar» goýmasynyň iň ýokarsyna geçýär. Halanlar şu enjamda galýar we hasaba alnan hasap bilen beýleki enjamlaryňa-da geçýär.", "iPhone we iPad-de pleýer deslapky ýagdaýda ýönekeý çalyşy ulanýar, şonuň üçin aýdym-saz CarPlay, Bluetooth ýa-da gulplanan ekran bilen dowam edýär; ses güýji şonda enjamyň ýa-da awtoulagyň düwmeleri bilen bellenýär. «Programmanyň içindäki ses güýji» opsiýasy ses güýjüniň süýşürijisini, deňagramlylygy we VU ölçeýjini gaýtarýar, ýöne ses awtoulagda kesilip biler."] },
        { id: "sounds",
          t: "Ses effektleri",
          b: [
            "Oýun sesleri iş stoly müşderisindäki ýaly aýratyn açyp ýa-da öçürip bolýan dört kategoriýa bölünýär: oýun hereketleri (paýlanan kartlar, Check, Call, Raise, siziň nobatyňyz…), lobbi çatynyň duýduryşy, tor oýnunyň duýduryşlary (oýunçy goşuldy, oýun taýýar) we blaýndlaryň ýokarlanmagy barada duýduryş. Ýeke-täk ses güýji süýşürijisi hemmesini dolandyrýar, Giňişleýin sazlamalar → Ses bölüminde."],
          note: "Ähli brauzerler — esasanam iOS — sahypa bir gezek degmezden öň ses çalmakdan ýüz öwürýär. Oýun sessiz başlasa, islendik ýere bir basmak sesi janlandyrýar; müşderi hem iOS ony saklanda (gelýän jaň, fonda işlemek…) ses hereketlendirijisini awtomatik dikeldýär." },
        { id: "voice",
          t: "Ses we titreme",
          b: [
            "Iki goşmaça kanal ekrana seretmezden hem sizi habarly saklap biler. Oýun habarlary oýun wakalaryny — hereketleri, nobatyňyzy, ýeňijini — okaýar, nähili okaljagyny bolsa Elýeterlilik penjiresi kesgitleýär: Öçük, Içki ses (enjamyňyzyň gürleýiş sintezi) ýa-da Ekran okaýjy (NVDA, JAWS, VoiceOver ýa-da TalkBack olary öz sesi bilen, iki gezek gürlemezden okaýar). Telefonlarda gysga titreme nobatyňyzy belläp biler; ol Giňişleýin sazlamalar → Stawkalar we nobat bölüminde ýerleşýär."],
          note: "Titreme Android-de (Chromium brauzerleri) işleýär; Apple saýtlara titreme API-sini bermeýär, şonuň üçin iPhone titräp bilmeýär. Ses bilen habar bermek hemme ýerde işleýär, ýöne elýeterli sesler we diller ulgamyňyza bagly — müşderi tapan iň laýygyny ulanýar." }
      ]
    },
    {
      id: "options", icon: "⚙️", title: "Opsiýalar we gysga ýollar",
      sections: [
        { id: "where",
          t: "Opsiýalar nirede",
          b: [
            "Giňişleýin sazlamalar islendik sözbaşy menýusyndaky dişli tigir bölüminden açylýar. Olar iş stoly müşderisindäki ýaly toparlanýar: Ulanyjy interfeýsi, Stil, Ses, Ýerli oýun, Tor oýny, Internet oýny, Lakamlar / Awatarlar, Žurnal habarlary we Ätiýaçlyk nusga we dikeltmek. Her web aýratynlygynyň şol ýerde öz açary bar, şonuň üçin ulanmaýan zadyňyzy öçürip bilersiňiz."] },
        { id: "cfgxml",
          t: "Iş stoly müşderisi bilen sazlamalary alyş-çalyş etmek",
          b: [
            "Sazlamalaryňyz müşderileriň arasynda geçip biler: Ätiýaçlyk nusga we dikeltmek kategoriýasy resmi config.xml faýlyny (iş stoly we QML müşderileriniň ulanýan ~/.pokerth/config.xml) eksport/import etmegi hödürleýär. Eksport umumy sazlamalary ýazýar — at, görkeziş opsiýalary, sesler, stol saýlawlary, blaýndlar, stiller — import bolsa iş stoly faýlyny şu ýerde ulanýar. Bu müşderiniň bilmeýän sazlamalary faýlda üýtgedilmän saklanýar.",
            "Oýunçylar baradaky bellikleriňiz hem faýl bilen bile geçýär — tekst we ýyldyz bahasy, iş stoly müşderileriniň okaýşy ýaly ýazylan. Reňkli belgiler bu müşderide galýar: resmi formatda olar üçin meýdan ýok, şonuň üçin import hiç haçan siziňkilere degmeýär."] },
        { id: "sync",
          t: "Sizi yzarlaýan sazlamalar",
          b: [
            "Hasap bilen oýnanyňyzda opsiýalaryňyz, temaňyz, klawiatura gysga ýollaryňyz, diliňiz we türgenleşik baýraklaryňyz sinhronlanýar: bir enjamda bir zady üýtgediň, indiki giren enjamyňyz ony kabul eder. Baýraklardaky öňegidişlik birleşdirilýär, hiç haçan üstünden ýazylmaýar, şonuň üçin iki enjamda oýnamak hemişe ikisiniň iň gowusyny saklaýar."] },
        { id: "backup",
          t: "Sazlamalaryňyzyň bu enjamdaky ätiýaçlyk nusgasy",
          b: [
            "Brauzeriň ammary iki girişiň arasynda arassalanyp bilner (arassalamak, şahsy brauzing, diskde ýeriň azlygy). Kompýuterdäki Chrome, Edge we Opera brauzerlerinde müşderi siziň saýlan bukjaňyzda pokerth-web-backup.json ätiýaçlyk faýlyny hemişe täzelenen ýagdaýda saklap biler: web opsiýalary, temalar, kart desteleri, awatar suraty, baýraklar we statistika. Parolyňyz we sessiýaňyz hiç haçan goşulmaýar.",
            "Bu brauzer boş sazlamalar bilen açylanda, Tuz muny öz köpürjiginde hödürleýär, onuň maslahatlary öçük bolsa-da: «Ätiýaçlyk nusga döret» bukjany saýlaýar we ilkinji faýly ýazýar, «Ätiýaçlyk nusgany dikelt» bar bolan faýldan hemme zady yzyna getirýär, «Soňra» bolsa täzeden başlamaga mümkinçilik berýär. Giňişleýin sazlamalar → Ätiýaçlyk nusga we dikeltmek bölüminde başga bukja saýlap, awtomatik ýazmagy öçürip ýa-da islendik brauzerde ätiýaçlyk nusgany el bilen eksport we import edip bilersiňiz.",
            "Firefox bukja faýl ýazyp bilmeýär, şonuň üçin Tuz onuň ýerine sazlamalaryňyzy goramagy teklip edýär: Firefox-yň haýyşyny kabul edeniňizden soň, ol bu saýtyň maglumatlaryny hiç haçan öz-özünden pozmaýar (siz olary henizem özüňiz pozup bilersiňiz). Şol bir «Sazlamalarymy gora» düwmesi Giňişleýin sazlamalar → Ätiýaçlyk nusga we dikeltmek bölüminde hem bar."] },
        { id: "updates",
          t: "Täzelenip durmak",
          b: [
            "Müşderi özüni täzeleýär: täze wersiýa ýerleşdirilende banner sizi täzelemäge çagyrýar (ýa-da el bilen barlamak üçin çatda /update ýazyň). Käwagt bir aýratynlyk barada pikiriňizi soraýan kiçijik önüm soragy peýda bolup biler — gatnaşmak hökmany däl we soraglary Giňişleýin sazlamalar → Jemgyýet bölüminde doly öçürip bolýar."] },
        { id: "fkeys",
          t: "Resmi klawiatura gysga ýollary",
          b: [
            "Oýun wagtynda PokerTH-iň resmi funksional düwmeleri işleýär — Alt+S islendik ýerde işleýär:"],
          keys: [
            ["F1 / F2 / F3 / F4", "Fold · Check/Call · Bet/Raise · All-In (tertibi opsiýalarda tersine öwrüp bolýar)"],
            ["F5", "Kartlaryňyzy görkeziň (mümkin bolanda)"],
            ["F6 / F7 / F8", "El bilen · Awtomatik Check/Fold · Awtomatik Check/Call"],
            ["Alt+M / Alt+K / Alt+F", "El bilen · Awtomatik Check/Call · Awtomatik Check/Fold"],
            ["Alt+C / Alt+L / Alt+I", "Çat · Oýun žurnaly · Ähtimallyklar paneli"],
            ["Alt+S", "Sazlamalar — programmanyň islendik ýerinde, diňe oýun wagtynda däl"],
            ["F11", "Doly ekran"]],
          note: "Gysga ýollar fiziki klawiaturany talap edýär. Mac-da F düwmeleri deslapky ýagdaýda mediany dolandyrýar: Fn-i basyp saklaň (ýa-da macOS sazlamalarynda “Use F1, F2, etc. as standard function keys” opsiýasyny açyň). iPhone-da doly ekrany iOS çäklendirýär — programmany PWA hökmünde gurnamak şol bir doly ekran tejribesini berýär." },
        { id: "webkeys",
          t: "Web harp düwmeleri",
          b: [
            "Web goşundysy hökmünde bir harply düwmeler we Alt+T hem hereketleri ýerine ýetirýär, olaryň her birini Giňişleýin sazlamalar → Klawiatura gysga ýollary bölüminde täzeden bellemek bolýar:"],
          keys: [
            ["F", "Fold"],
            ["C", "Check / Call"],
            ["R", "Raise"],
            ["A", "All-In"],
            ["1 / 2 / 3", "Stawka 1/3 · 1/2 · Pot"],
            ["Alt+T", "Statistika paneli"],
            ["Esc", "Iň ýokarky penjiräni ýap (Android-iň «Yza» düwmesi hem)"],
            ["↑ ↓ · ↵", "Lobbidäki stollaryň sanawy (oňa Tab bilen ýetiň): stol saýla · goşul"],
            ["A–Z · 0–9", "Lobbi: tekst meýdançasyndan daşarda ýazmak gönüden-göni çata ýazýar"]],
          note: "Android-de ulgamyň «Yza» düwmesi/hereketi oýundan çykmagyň deregine penjireleri Escape ýaly ýapýar (opsiýalarda sazlap bolýar). iOS-da beýle ulgam düwmesi ýok — her penjiräniň ✕ belgisini ulanyň." },
        { id: 'gamepad', t: "Geýmpad",
          b: ["Oýun kontrolleri geýmpadlary goldaýan brauzerlerde işleýär (Xbox, PlayStation, Switch Pro we Bluetooth geýmpadlaryň köpüsi) — brauzer ony tanar ýaly, onuň islendik düwmesine bir gezek basyň. Select aşaky çepdäki nyşan bilen görkezilýän iki tertibiň arasynda çalşyrýar: Oýun — çat ýa-da žurnal açyk bolsa-da stolda oýnamak üçin, we Nawigasiýa — ekranda we onuň penjirelerinde hereket etmek üçin. Nobatyňyz gelende geýmpad titreýär we özbaşdak Oýun tertibine dolanýar."],
          keys: [
            ["Select", "Oýun bilen Nawigasiýanyň arasynda çalyşmak"],
            ["Start", "Geýmpad menýusy: çat, žurnal, mümkinçilikler, statistika, reaksiýalar, Tuzuň kömegi, sazlamalar, doly ekran, düwmeler, çyk"],
            ["A / X / Y", "Oýun: Check/Call · Fold · Bet/Raise (All-In üçin Y basyp saklaň)"],
            ["LT / RT", "Oýun: stawka mukdaryny azalt / köpelt"],
            ["LB / RB", "Oýun: Stawka 1/3 · 1/2 · Pot"],
            ["← / →", "Oýun: oýnamak tertibi (El bilen · Awtomatik Check/Call · Awtomatik Check/Fold)"],
            ["D-pad / LS", "Nawigasiýa: bir elementden beýlekisine geçmek"],
            ["A / B", "Nawigasiýa: saýlamak · yza (Esc ýaly); B hiç haçan Fold etmeýär"],
            ["X / Y", "Nawigasiýa: çat (ekran klawiaturasy bilen) · Tuzuň kömegi"],
            ["LB / RB", "Nawigasiýa: öňki / indiki penjire (stol, açyk paneller, Tuz)"],
            ["LT / RT", "Nawigasiýa: öňki / indiki goýma"],
            ["RS", "Aýlamak"]],
          note: "Harplar Xbox ýerleşişine laýyk gelýär: PlayStation geýmpadynda ✕ = A, ○ = B, □ = X, △ = Y, hereket düwmeleri bolsa öz geýmpadyňyzyň nyşanlaryny görkezýär. Hakyky penjire (sazlamalar, tassyklama, geýmpad menýusy) açyk durka hemişe Nawigasiýa tertibine geçýär. Ýazmak üçin tekst meýdançasynda A geýmpadyň klawiaturasyny açýar: çat üçin çalt sözlemler, D-pad we A bilen harplar, X öçürýär, Y boşluk goşýar, LB baş harplary çalyşýar, RB sanlary we nyşanlary, Start iberýär, B ýapýar. Sazlamalar: Giňişleýin sazlamalar → Ulanyjy interfeýsi → Geýmpad." },
        { id: 'remote', t: "Telewizor pulty (Android TV)",
          b: ["Android TV we Google TV-de pult klienti geýmpad ýaly, şol bir iki tertip bilen dolandyrýar. Oýun tertibinde halka hereket düwmeleriniň üstünde galýar: ony oklar bilen süýşüriň we OK basyň. Nawigasiýa tertibinde ol hemme ýere gidýär. Telewizorda özbaşdak işleýär we ony Giňişleýin sazlamalar → Ulanyjy interfeýsi → Geýmpad bölüminde mejbury açyp bolýar."],
          keys: [
            ["↑ ↓ ← →", "Oýun: hereket düwmeleriniň üstünde hereket (süýşgüçde ← → mukdary üýtgedýär) · Nawigasiýa: hereket"],
            ["OK", "Halkaly düwmä basmak / saýlamak"],
            ["OK ⏱", "Menýu: Oýun / Nawigasiýa, çat, žurnal, Tuzuň kömegi, sazlamalar…"],
            ["↩", "Yza (Esc ýaly); hiç haçan Fold etmeýär"],
            ["⏯", "Oýun bilen Nawigasiýanyň arasynda çalyşmak"],
            ["🔴 🟢 🟡 🔵", "Fold · Check/Call · Bet/Raise · All-In (olary bolan pultlarda)"]],
          note: "Nobatyňyz gelende klient halkany Check/Call üstünde goýup, Oýun tertibine dolanýar. Ýazmak üçin tekst meýdançasynda OK ekran klawiaturasyny açýar: oklar bilen hereket ediň, OK harpy ýazýar, ↵ düwmesi iberýär." }
      ]
    }
  ]
};
