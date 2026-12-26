// ── help/content/zu.mjs — Zulu (isiZulu) help corpus ────────────────────
//
// Same structure as en.mjs (reference): chapters[] → { id, icon, title,
// sections[] }, section = { id, t, b[], list[], keys[[kbd,label]], note }.
// Poker action terms (Fold, Check, Call, Bet, Raise, All-In) and the hand
// names of the rules chapter stay in English, as in the other help corpora.
export const help = {
  chapters: [
    {
      id: "start", icon: "🚀", title: "Ukuqala",
      sections: [
        { id: "modes",
          t: "Izindlela ezintathu zokudlala",
          b: [
            "Esikrinini sokungena, khetha ukuthi ufuna ukudlala kanjani."],
          list: [
            "Ku-inthanethi — dlala ku-inthanethi kuseva esemthethweni ye-pokerth.net. Ngena njengesivakashi ukuze udlale imidlalo ethi “Okujwayelekile” ngokushesha, noma nge-akhawunti ye-pokerth.net yamahhala (bhalisa ku-pokerth.net) emidlalweni yezinga, ezingeni nakwi-chat.",
            "Okwasendaweni / ukuziqeqesha — dlala ungaxhunyiwe namabhothi. Akukho okumele kusethwe, kusebenza ngaphandle koxhumano, futhi kuvula izindondo njengoba uqhubeka.",
            "LAN / Iseva ezinikele — xhuma kuseva ye-PokerTH kunethiwekhi yakho yendawo, kukhompyutha yakho noma ku-inthanethi. Ayikho i-akhawunti: khetha igama lokudlala kuphela. Uhlu lwamaseva lubonisa amaseva afakwe ohlwini yile sayithi, isibonelo iseva yokubonisa yomphakathi, futhi u-“Phakamisa iseva yami” ucela ukuthi eyakho yengezwe."] },
        { id: "acehelp", t: "Usizo luka-Ace",
          b: ["Usizo luka-Ace lwenza i-Ace, uphawu lweklayenti lewebhu, lube umhlahlandlela: uma usuvumile, i-Ace encane ihlala ezansi ngakwesokudla futhi ichaze okubalulekile lapho ukhona — kuhlelo lokusebenza langempela, ematafuleni angempela. Lunikezwa kanye lapho uqala ukuvula. Inkinobho ethi “Usizo luka-Ace” esikrinini sokungena nakumamenyu enhloko ivula imenyu ka-Ace noma nini, ngisho nalapho izeluleko zivaliwe: “Usizo olwengeziwe” (usizo lonke, olunosesho), “Kuyini lokhu?” kanye “Vula izeluleko” noma “Cisha” (futhi ku-Izinketho ezithuthukisiwe → Umsizi).",
              "Emnyango we-pokerth.net ikhomba umdlalo wezinga oseduze kakhulu nokuqala futhi ikunikeze ukuwujoyina — noma ukudala owodwa uma kungekho ovuliwe (noma yimuphi umdlali one-akhawunti angakwenza; izivakashi zidlala imidlalo ejwayelekile). Etafuleni lezinga elilinde abadlali, ichaza izinga ngesikhathi itafula ligcwala, bese ikutshela indawo yakho namaphuzu akho. Iseluleko ngasinye siboniswa kanye: “Kamuva” kusigoqela ebhejini eliku-Ace, futhi ukuyithepha kuphinde kusibonise. Ayikhulumi neze ngesikhathi kudlalwa isandla. Yithephe ukuze uvule imenyu yayo: “Usizo olwengeziwe” (usizo lonke, olunosesho), “Kuyini lokhu?” (bese uthepha noma yini esikrinini futhi iyakutshela ukuthi yenzani; u-“?” ophuzi ekhoneni lamabhamuza ayo wenza okufanayo), “Iseluleko sale skrini”, “Cisha” noma “Bonisa zonke izeluleko futhi”."],
          note: "Ngezikhathi ezithile, uma kungekho muntu othinta lutho esikrinini sokungena noma emnyango, i-Ace idlala isigcawu esifushane esihlekisayo. Uma Usizo luka-Ace lukhanyisiwe, isuka endaweni yayo bese ibuyela kuyo, futhi ayenzi lokho neze uma kukhona iseluleko esilindile. Uma imiphumela incishisiwe noma ukunyakaza kuncishisiwe, azikho izigcawu, futhi ibhamuza elilula lithatha indawo ye-Ace. Okuseke wakubona kulandela i-akhawunti yakho ye-pokerth.net. (⚙ Izinketho ezithuthukisiwe → Umsizi → Imigilingwane ye-Ace: izigcawu, imidanso nokusabela)" },
        { id: "lan",
          t: "LAN / iseva ezinikele",
          b: [
            "Imodi yesithathu ixhuma kunoma iyiphi iseva ye-PokerTH eqhutshwa nguwe noma ngumngane — kunethiwekhi yasekhaya, ku-VPS yangasese, noma kuphi. Faka ikheli nembobo yeseva, maka i-TLS uma iseva isebenzisa imbobo ebethelwe, bese ungena ngesiteketiso (ukungena kwesivakashi kuyasebenza uma iseva ikuvumela). Emva kwalokho yonke into etafuleni isebenza njengakuseva esemthethweni.", "Uma le sayithi ibala amaseva e-LAN, khetha eyodwa ohlwini oluthi Iseva esikhundleni sokuthayipha ikheli: ichashazi eliluhlaza libonisa ukuthi ikhona ku-inthanethi, kanye nenani labadlali abakuyo. Ukuze iseva yakho ifakwe ohlwini, khetha okuthi Phakamisa iseva yami ezansi ohlwini, faka ikheli nembobo yayo, hlola uxhumano, bese uthumela isicelo; uma abalawuli beyivuma, izovela ohlwini kuwo wonke umuntu. Iseva kumele ifinyeleleke ku-inthanethi. Ingxenye yokugcina yefomu ingeyabalawuli kuphela — isiteketiso sakho, inothi, nendlela yokuxhumana uma uyifuna, esuswa lapho sebenqumile; iseva yomcimbi ingaba nosuku lokugcina, emva kwalo iyaziphumela yona ohlwini."] },
        { id: "nearby", t: "Dlala eduze (ngaphandle kwe-inthanethi)",
          b: ["Kumodi ye-LAN, « 👥 Dlala eduze » ohlwini lweSeva ivumela abantu abasegumbini elilodwa ukuthi badlale ndawonye ngaphandle kwe-inthanethi nangaphandle kweseva: ifoni eyodwa iyaphatha, ezinye zijoyina nge-Wi-Fi efanayo."],
          list: ["Umphathi: thepha « Phatha umdlalo », bese « Engeza umdlali » esivakashini ngasinye (isihloko noma imenyu yomdlalo). Isivakashi siskena ikhodi yakho ye-QR, ku-app noma ngekhamera yefoni; bese wena uskena ikhodi esesikrinini saso. « Yabelana… » kanye no « Kopisha isixhumanisi » nakho kuyasebenza.", "Isivakashi: thepha « Joyina umdlalo », skena noma unamathisele ikhodi yomphathi, bese ubonisa umphathi ikhodi yakho. Ufika endaweni yokulinda yomphathi: itafula elilodwa ngesikhathi, ama-bot angagcwalisa izihlalo ezingenalutho, futhi 📊 ibonisa ibhodi lamaphuzu lakusihlwa."],
          note: "Womabili amafoni adinga i-Wi-Fi efanayo nenguqulo efanayo ye-app; amanethiwekhi ezivakashi avame ukukuvimba. Uma ukuxhumana kwakho kunqamuka phakathi komdlalo, isihlalo sakho silinda imizuzu engu-2: phinda uxhume ukuze usibuyise. Uma umphathi ehamba, umdlalo uyaphela." },
        { id: "famboard",
          t: "Uhlu lwabanqobi lomndeni",
          b: [
            "Kumaseva angasese nasemidlalweni ye-LAN kuphela, iklayenti ligcina izibalo zesikhathi sonke zesiteketiso ngasinye — izandla nemidlalo edlaliwe newiniwe, ukuwina okukhulu, uchungechunge lokuwina olungcono kakhulu — futhi lizabelana ngazo ngeseva ukuze yonke idivayisi ezungeze itafula ibone uhlu olufanayo. Imidlalo ye-pokerth.net ayilandelelwa neze ngale ndlela, futhi izibalo zemodi yokuziqeqesha zigcinwa zihlukene ngokuphelele.",
            "Kule midlalo, inkinobho yendondo ivula iwindi lezinga ekhasini layo le-LAN: bonke abadlali, abangahlelwa ngezilinganiso eziningana.", "Iseva ngayinye ohlwini oluthi Iseva ye-LAN inohlu lwayo lwabanqobi, olusethwa kabusha ngokohlelo olukhethwe lapho iseva iphakanyiswa (abalawuli kuphela abangalushintsha). Iseva yasendaweni namakheli athayiphwe ngesandla kwabelana ngohlu oluyinhloko lwabanqobi lwesayithi."] },
        { id: "language",
          t: "Ulimi",
          b: [
            "Isixhumi esibonakalayo sitholakala ngezilimi ezingu-83. Sishintshe noma nini ku-Izinketho ezithuthukisiwe (imenyu yegiya) ngaphansi kokuthi Isixhumi esibonakalayo. Amagama ezenzo ze-poker (Fold, Check, Call, Bet, Raise, All-In) ahlala esesiNgisini ngokwesiko, njengasekhasimendeni ledeskithophu. Amagama ezandla ze-poker nawo asesiNgisini."] },
        { id: "pwa",
          t: "Faka njengohlelo",
          b: [
            "Leli klayenti liyi-Progressive Web App: ungalifaka usebenzisa imenyu yesiphequluli sakho (noma inkinobho yokufaka esihlokweni) ukuze uthole uhlelo lwesikrini esigcwele olunesithonjana salo. Uma selifakiwe, liqala ngokushesha futhi imodi yokuziqeqesha isebenza ngokuphelele ngaphandle kwe-inthanethi."],
          list: ["Android (Chrome, Edge, Samsung Internet, Firefox): thepha inkinobho yokufaka esihlokweni, noma vula imenyu yesiphequluli (⋮ noma ≡) bese ukhetha “Faka uhlelo” noma “Engeza esikrinini sasekhaya”, bese uqinisekisa.",
            "iPhone / iPad: thepha inkinobho ethi Yabelana (isikwele esinomcibisholo oya phezulu; ku-iOS entsha kungase kube semenyu ethi ⋯), khetha “Engeza Esikrinini Sasekhaya”, bese “Engeza”. I-Safari iyakwenza; izinguqulo ze-iOS ezintsha ziyakuvumela nase-Chrome ne-Edge.",
            "Ikhompyutha: ku-Chrome noma ku-Edge, chofoza inkinobho yokufaka esihlokweni noma isithonjana sokufaka ngakwesokudla sebha yekheli (noma imenyu ⋮ / ⋯ → “Faka”); ku-Safari ku-Mac: Ifayela → “Engeza ku-Dock”."],
          note: "Usizo luka-Ace lubonisa izinyathelo zedivayisi yakho: thepha i-Ace → “Faka uhlelo”. Inkinobho yokufaka nale nketho yemenyu kuyanyamalala lapho usebenzisa uhlelo olufakiwe; kusukela lapho, luvule esithonjaneni salo." },
        { id: "platforms",
          t: "Izinkundla neziphequluli",
          b: [
            "Iklayenti lisebenza kunoma yisiphi isiphequluli sesimanje kunoma yiluphi uhlelo — Windows, macOS, Linux, Android, iOS. Izici ezimbalwa zincike kuma-API esiphequluli amasha; lapho i-API ingekho, isici siyazifihla noma sichaze isizathu esikhundleni sokuphuka. Umehluko obalulekile okufanele uwazi:"],
          list: [
            "Chrome / Edge (deskithophu): konke kuyasebenza, kuhlanganise nokubhala amalogi e-.pdb kufolda.",
            "Firefox: konke ngaphandle kokubhala amalogi e-.pdb kufolda (i-API ayikabi khona).",
            "Safari / iOS: ukufaka nge-Yabelana → Engeza Esikrinini Sasekhaya; akukho ukudlidliza; isikrini esigcwele sinemikhawulo ku-iPhone; umsindo uqala ngemuva kokuthinta kwakho kokuqala.",
            "Android: ukusekelwa okugcwele kuziphequluli ze-Chromium, kuhlanganise nokudlidliza nokuziphatha kwenkinobho ethi Emuva."] },
        { id: "avatar",
          t: "Isiteketiso ne-avatar",
          b: [
            "Khetha isiteketiso sakho ne-avatar esikrinini sokungena ngaphambi kokuxhuma. Ku-pokerth.net, isiteketiso sakho yigama le-akhawunti yakho; i-avatar yabelwana nabanye abadlali ngeseva yama-avatar.",
            "I-avatar yakho ithunyelwa lapho uxhuma, futhi wonke umdlali ubona efanayo. Uma uyishintsha usuxhunyiwe, i-avatar entsha iqala ukusebenza ekuxhumeni kwakho okulandelayo. Uhlamvu lokuqala (Aa) aluthunyelwa: abanye abadlali babona i-avatar ezenzakalelayo."] }
      ]
    },
    {
      id: "rules", icon: "🃏", title: "Imithetho ye-poker",
      sections: [
        { id: "basics",
          t: "I-Texas Hold’em ngamafuphi",
          b: [
            "I-PokerTH idlala i-No-Limit Texas Hold’em. Umdlali ngamunye uthola amakhadi amabili ayimfihlo (amakhadi ephakethe). Bese amakhadi omphakathi amahlanu abekwa obala phakathi netafula. Isandla esingcono kakhulu samakhadi amahlanu esivela kunoma iyiphi inhlanganisela yamakhadi akho amabili namakhadi omphakathi amahlanu siwina i-pot."] },
        { id: "blinds",
          t: "Ama-blinds nenkinobho yomabi",
          b: [
            "Ngaphambi kwesandla ngasinye, ukubheja okuphoqelekile okubili kuqala i-pot: i-blind encane ne-blind enkulu, ezibekwa ngabadlali ababili abangakwesokunxele senkinobho yomabi. Inkinobho idlulela esihlalweni esisodwa ngendlela yewashi ngemuva kwesandla ngasinye, ngakho wonke umuntu ukhokha ama-blinds ngethuba lakhe. Ama-blinds ayakhuphuka njalo njengoba umdlalo uqhubeka.",
            "Etafuleni, inkinobho nama-blinds kumakwe ngama-puck: D (umabi), SB (i-blind encane), BB (i-blind enkulu)."] },
        { id: "streets",
          t: "Imizuliswano emine yokubheja",
          list: [
            "Pre-flop — ngemuva kokwabiwa kwamakhadi ephakethe, umzuliswano wokuqala uqala ngakwesokunxele se-blind enkulu.",
            "Flop — amakhadi omphakathi amathathu aphendulwa, bese kuba umzuliswano wokubheja.",
            "Turn — ikhadi lomphakathi lesine, bese kuba omunye umzuliswano wokubheja.",
            "River — ikhadi lomphakathi lesihlanu nelokugcina, bese kuba umzuliswano wokubheja wokugcina."],
          b: [
            "Umzuliswano wokubheja uyaphela lapho bonke abadlali abasesesandleni sebefake inani elifanayo ku-pot (noma bengu-all-in)."] },
        { id: "actions",
          t: "Ongakwenza ngethuba lakho",
          list: [
            "Fold — shiya isandla. Amakhadi akho ayalahlwa futhi awusancintisani nge-pot.",
            "Check — dlula ungabhejanga. Kuyenzeka kuphela uma kungekho lutho okufanele wenze i-call kulo.",
            "Call — lingana nokubheja kwamanje.",
            "Bet — vula ukubheja lapho kungekho muntu obhejile kulo mzuliswano.",
            "Raise — khulisa ukubheja okukhona. I-raise encane kunazo zonke ilingana nokubheja noma i-raise yangaphambilini.",
            "All-In — faka isitaki sakho sonke. Uhlala esandleni kuze kube yinani olimbozile."] },
        { id: "showdown",
          t: "I-showdown ne-pot ehlukanisiwe",
          b: [
            "Uma kusele umdlali ongaphezu koyedwa ngemuva komzuliswano wokubheja we-river, amakhadi ayavezwa futhi isandla esingcono kakhulu siyawina — isandla esiwinayo siboniswa ngaphansi kwamakhadi omphakathi. Lapho umdlali engu-all-in ngenani elingaphansi kokubheja okugcwele, kudalwa i-pot eseceleni: umdlali ngamunye angawina ingxenye ye-pot abe nesandla kuyo kuphela. Izandla ezilinganayo zihlukanisa i-pot.",
            "Akuwona wonke umuntu okufanele abonise: kuqala ngomdlali owenze ukubheja noma i-raise yokugcina, isandla siyavezwa kuphela uma sihlula lokho osekuboniswe kakade. Noma ubani onelungelo lokulahla amakhadi akhe uyawafihla futhi uthola inkinobho ethi Bonisa ukuze awaveze uma ethanda."] },
        { id: "hands",
          t: "Ukulandelana kwezandla",
          b: [
            "Kusukela kobuthakathaka kakhulu kuya koqine kakhulu:"],
          list: [
            "1. High Card — akukho nhlanganisela; ikhadi eliphezulu liyanquma.",
            "2. One Pair — amakhadi amabili anenani elifanayo.",
            "3. Two Pair — ama-pair amabili ahlukene.",
            "4. Three of a Kind — amakhadi amathathu anenani elifanayo.",
            "5. Straight — amakhadi amahlanu alandelanayo (i-Ace ingaba phezulu noma phansi).",
            "6. Flush — amakhadi amahlanu anombala ofanayo.",
            "7. Full House — Three of a Kind kanye ne-pair.",
            "8. Four of a Kind — amakhadi amane anenani elifanayo.",
            "9. Straight Flush — i-straight yombala ofanayo wonke.",
            "10. Royal Flush — kusukela ku-Ten kuya ku-Ace, konke umbala ofanayo. Isandla esingcono kakhulu esingenzeka."] }
      ]
    },
    {
      id: "game", icon: "🎮", title: "Isikrini somdlalo",
      sections: [
        { id: "actionbar",
          t: "Ibha yezenzo",
          b: [
            "Lapho kuyithuba lakho, ibha yezenzo ngezansi iyakhanya ngezinkinobho ezifika kwezine: Fold (bomvu), Check / Call (luhlaza okwesibhakabhaka), Bet / Raise (luhlaza — isenzo esiyinhloko esigqanyisiwe) ne-All-In (bomvu okumnyama). Inkinobho ethi Check / Call ibonisa inani eliqondile le-call; i-Bet / Raise ibonisa inani ozolifaka. Ngemuva kwe-river, i-All-In ingaba yinkinobho ethi Bonisa ukuze uveze amakhadi akho."] },
        { id: "betctl",
          t: "Ukukhetha ukubheja kwakho",
          b: [
            "Setha inani le-raise ngenkambu yezinombolo, isilayida, noma izinkinobho ezisheshayo 1/3 · 1/2 · Pot (izingxenye ze-pot yamanje). Amanani ayahlanganiswa ngokuzenzakalelayo futhi agcinwe phakathi kwe-raise encane nenkulu evumelekile. Uma ukhetha ukucabanga ngama-blind amakhulu, inketho ibonisa wonke amanani nge-BB esikhundleni sama-chip.",
              'Uma amanani eboniswa ngama-big blind, ufaka nokubheja kwakho nge-BB (amadesimali avunyelwe, isb. 2,5). Ukuchofoza kunoma iyiphi i-stack kushintsha phakathi kwe-BB namachips. Isondo legundane lihambisa isilayida: uhhafu we-BB ngesigaba ngasinye ku-BB, isinyathelo esisodwa sesilayida kumachips.'] },
        { id: "preselect",
          t: "Ukukhetha isenzo kusengaphambili",
          b: [
            "Ngaphambi kwethuba lakho, ungalungiselela isenzo kusengaphambili: thepha inkinobho futhi izothola umngcele wegolide nechashazi elincane legolide. Lapho ithuba lakho lifika, isenzo senzeka ngokushesha. I-Fold elungiselelwe iba yi-Check ngokuzenzakalelayo lapho i-check imahhala — awulokothi wenze i-fold ngeze. Ukukhetha kusengaphambili kuyazisetha kabusha esandleni ngasinye esisha, ekushintsheni komzuliswano naku-showdown, futhi kuyakhanselwa uma isimo sishintsha (isibonelo uma inani le-call lishintsha)."] },
        { id: "automodes",
          t: "Amamodi azenzakalelayo",
          b: [
            "Imenyu eseduze nezinkinobho zezenzo inikeza amamodi amathathu okudlala: Mathupha, I-Check/Call ezenzakalelayo ne-Check/Fold ezenzakalelayo. Amamodi azenzakalelayo akudlalela kuze kube ubuyela emuva — noma yikuphi ukuchofoza isenzo mathupha kubuyela ku-Mathupha ngokushesha."] },
        { id: "readtable",
          t: "Ukufunda itafula",
          b: [
            "Ibhokisi lomdlali ngamunye libonisa i-avatar, igama, isitaki nokubheja kwamanje. Umabi nama-blinds kumakwe ngama-puck D / SB / BB. Uphawu olunombala ebhokisini lubonisa isenzo sokugcina somdlali; ibha encane eluhlaza okwesibhakabhaka ibala emuva isikhathi sakhe sokucabanga. Ibhokisi lomdlali okuyithuba lakhe liyakhanya; ibhokisi lakho lithola ifreyimu yegolide eshaya ngethuba lakho.",
            "Ibha yesimo ngaphezu kwetafula ibonisa isamba se-pot, ukubheja komzuliswano wamanje, isigaba (Pre-flop, Flop, Turn, River) nezinombolo zomdlalo nezesandla. Abadlali abenze i-fold banamakhadi abonakala kancane; abakhishiwe bafiphele. Ekupheleni kwesandla, iwindi lomnqobi lingafingqa ukuthi ubani owine ini — lingavalwa ezinketho."] },
        { id: "seatlayout",
          t: "Ukuhlelwa kwezihlalo",
          b: [
            "Njengengezo lewebhu, ukuhlelwa kwamabhokisi abadlali kungakhethwa ku-Izinketho ezithuthukisiwe → Izihlalo: Okuzenzakalelayo kulandela iklayenti elisemthethweni (izindawo ezingaguquki ngokuma, i-ellipse ebaliwe ngokulala), noma uphoqe ukuhlelwa Okuqondile noma Okulele — futhi Okwakho kukuvumela ukubeka isihlalo ngasinye ngokwakho: kuvela imodi yokuhlela lapho uhudula khona ibhokisi ngalinye uliyise lapho ulifuna khona, futhi ukuhlelwa kuyalondolozwa."] },
        { id: "zoom",
          t: "Ukusondeza itafula (amafoni)",
          b: [
            "Ezikrinini ezincane, izinkinobho zengilazi ekhulisayo zisondeza itafula (2×) futhi ungalihambisa ngomunwe — ibha yezenzo kuphela ehlala ingashukumi; ibhokisi lakho nalo liyakhuliswa, futhi ukubuka kubuyela kulo lapho kuyithuba lakho. Ukubuka kulandela isihlalo esisebenzayo ngokuzenzakalelayo futhi kuyahlehla ku-showdown ukuze kubonakale konke. Lokhu kungavalwa ku-Izinketho ezithuthukisiwe. Ngethuba lakho, uma amakhadi omphakathi engabonakali, ikhophi yawo encane ivela phezulu etafuleni; yithephe ukuze ugxumele kumakhadi bese ubuya."],
          note: "Kumafoni nakumathebhulethi, ukusondeza ngokuncinza kwesiphequluli kuvinjwe ngokuzenzakalelayo ukuze ukunyakaza kokusondeza kungenzeki ngephutha phakathi nesandla; kuvule futhi ku-Izinketho ezithuthukisiwe → Isixhumi esibonakalayo uma uthanda." },
        { id: "protections",
          t: "Ukuvikela ekulunguzeni nase-call engahlosiwe",
          b: [
            "Ukuvikela okubili ongakukhetha: Ukuvikela ekulunguzeni kugcina amakhadi akho efihliwe uze uwathinte (kuwusizo lapho othile engabona isikrini sakho), futhi ukuvikela i-call engahlosiwe kuvimba inkinobho ethi Call isikhashana ngemuva kwe-raise enkulu, ukuze ukuthinta okuhloselwe i-call encane kungashayi inani le-raise ngephutha. Kokubili kuku-Izinketho ezithuthukisiwe."] }
      ]
    },
    {
      id: "info", icon: "📊", title: "Iphaneli yolwazi",
      sections: [
        { id: "open",
          t: "Ukuvula iphaneli",
          b: [
            "Phakathi nomdlalo, iphaneli yolwazi ivuleka esihlokweni (noma i-Alt+L / Alt+I) futhi inamathebhu amathathu: Ilogi, Amathuba nezibalo. Kumafoni intanta phezu kwetafula; ezikrinini ezinkulu iyiwindi elingahudulwa futhi lishintshwe usayizi — bamba isibambo ⣿ ukuze ulihambise, imiphetho ukuze ushintshe usayizi. Indawo yalo iyakhunjulwa."] },
        { id: "log",
          t: "Ilogi yomdlalo",
          b: [
            "Ithebhu yeLogi irekhoda umdlalo wonke isandla ngesandla: ama-blinds, isenzo ngasinye namanani, amakhadi avezwe nabanqobi, ngemibala ukuze kufundeke ngokushesha. Inkinobho yokuthumela ilondoloza ilogi njengefayela uma ufuna ukubuyekeza iseshini kamuva."] },
        { id: "odds",
          t: "Amathuba (isiqapheli samathuba)",
          b: [
            "Ithebhu yamaThuba ibonisa, esandleni sakho samanje, amathuba abukhoma okugcina nesigaba ngasinye sezigaba zezandla eziyi-10 — kusukela ku-High Card kuya ku-Royal Flush — ngasinye nesithonjana saso, iphesenti nebha. Ukubonisa kuba mpunga uma usenze i-fold. Kusebenzisa amakhadi akho namakhadi omphakathi kuphela: akuboni lutho abaphikisi bakho abangalubonisi."] },
        { id: "journal",
          t: "Amalogi ezandla newindi lamaLogi",
          b: [
            "Ngaphandle kwelogi ebukhoma, isandla ngasinye osidlalayo sirekhodwa esipheqululini sakho, ngefomethi efanayo namafayela elogi e-.pdb eklayenti elisemthethweni. Iwindi lamaLogi (Izinketho ezithuthukisiwe → Imilayezo yelogi → Phatha amalogi…) libala amaseshini akho futhi likuvumela ukusebenza ngawo: buka iseshini kuqala ngokusesha nokugqamisa, hlunga ngomdlalo, thumela njenge-HTML noma umbhalo ongenalutho, londoloza ifayela le-.pdb elingaphathwanga, noma ungenise i-.pdb erekhodwe yiklayenti ledeskithophu. Amaseshini angasulwa ngalinye noma wonke kanyekanye (ngokuqinisekisa), futhi isilungiselelo sokugcina esizenzakalelayo singagcina izinsuku zokugcina ezingu-7, 30, 90, 180 noma 365 kuphela. Amalogi owangenisa ngokwakho awasuswa neze ngokuzenzakalelayo. Isilungiselelo sesibili sibeka umkhawulo wamaseshini agcinwayo, futhi ikholomu yohlu ingahudulwa ibe banzi.",
            "Ukuze usule amaseshini amaningana kanyekanye, inkinobho ethi Khetha… iguqula uhlu lube amabhokisi okumaka: maka lawo ofuna ukuwasusa bese u-Susa ususa iqoqo lonke ngemuva kokuqinisekisa okukodwa. Ekhompyutheni ungasebenzisa futhi i-Ctrl (⌘) + chofoza ukuze wengeze amaseshini ngalinye, noma i-Shift + chofoza ukuze uthathe uhla lonke.",
            "Inkinobho ethi Hlaziya iqhuba ukuhlaziywa kwezandla eseshinini futhi ingathumela ilogi kusevisi yokuhlaziya ye-pokerth.net. Konke kuhlala kudivayisi yakho ngaphandle kokuthi ukuthumele noma ukulayishe ngokucacile."] },
        { id: "logopts",
          t: "Izinketho zokurekhoda",
          b: [
            "Ku-Izinketho ezithuthukisiwe → Imilayezo yelogi ungavula noma uvale ukurekhoda futhi ukhethe isikhawu sokubhala, ngezilungiselelo ezintathu ezifanayo neklayenti ledeskithophu: ngemuva kwesenzo ngasinye, ngemuva kwesandla ngasinye (okuzenzakalelayo) noma ngemuva komdlalo ngamunye. Enye inketho ibhala ifayela le-.pdb kufolda oyikhethayo futhi ilibuyekeze ngaleso sikhawu, naphinde lapho ushiya ikhasi, ukuze elinye ithuluzi lilandele umdlalo bukhoma."],
          note: "Ukubhala kufolda yendawo kudinga i-File System Access API: i-Chrome, i-Edge ne-Opera zedeskithophu kuphela. Kwezinye izindawo inketho iyazichaza futhi ukuthumela mathupha kusuka ewindini lamaLogi kuhlala kutholakala. Isiphequluli singathatha indawo yefayela kuphela, hhayi ukwengeza kulo, ngakho ithuluzi elifunda i-.pdb kufanele liyivule kabusha ngemuva koshintsho ngalunye." },
        { id: "assist",
          t: "Umsizi (amandla esandla)",
          b: [
            "Phezulu kwethebhu yamaThuba, isibhengezo somsizi sikufundela isandla sakho. Ngaphambi kwe-flop siqamba isandla sakho sokuqala futhi sisilinganise ngezinkanyezi; kusukela ku-flop sibonisa inhlanganisela yakho engcono kakhulu yamanje futhi, ngemuva kokulingisa okusheshayo, amathuba akho alinganisiwe okuwina isandla njengephesenti, nesilinganiso sombala kusukela kokubomvu (okubuthakathaka) kuya kokuluhlaza (okuqinile). Njengesiqapheli samathuba, sisebenzisa ulwazi ongalubona kuphela.",
            "Kunezitayela ezimbili zokubonisa ku-Izinketho ezithuthukisiwe → Izihlalo: Izingxenye (amabhlogo ayishumi) noma ibha yenqubekelaphambili yakudala. Isici somsizi sonke singavalwa ku-Izinketho ezithuthukisiwe → Umsizi.",
            "Ku-pokerth.net (njengesivakashi noma nge-akhawunti) umsizi akatholakali, ukuze wonke umdlali abe nolwazi olufanayo, njengasohlelweni lwekhompyutha. Usatholakala ekuziqeqesheni nakumaseva e-LAN / ezinikele, ngaphandle kwasematafuleni ezinga. Isiqapheli samathuba esingezansi sisatholakala."] },
        { id: "assistwin",
          t: "Umsizi njengewijethi entantayo",
          b: [
            "Ibhlogo yomsizi ingasuswa kuphaneli ibe yiwindi layo elincane elihlala phezulu njalo: sebenzisa inkinobho yokukhipha ebhlogweni, bese uyihambisa futhi ushintshe usayizi wayo noma kuphi phezu kwetafula — kuwusizo ukuqaphela amandla esandla sakho ngaphandle kokuvula iphaneli yonke. Inkinobho yokubuyisela iyibuyisela kuthebhu yamaThuba, futhi indawo yayo iyakhunjulwa. Ngaphakathi kwephaneli, isibambo sokuhudula phakathi komsizi namathuba sikuvumela ukwabelana ngendawo phakathi kwakho kokubili."] },
        { id: "stats",
          t: "Izibalo",
          b: [
            "Ithebhu yezibalo ilandelela iseshini yakho: izandla ezidlaliwe, ama-flop abonwe, ama-showdown, amazinga okuwina nokunye. Ukulandelela izibalo kungavalwa ku-Izinketho ezithuthukisiwe."] },
        { id: "hud",
          t: "I-HUD yezibalo ezihlalweni",
          b: [
            "I-HUD inamathisela ibhokisi elincane lezibalo eduze kwesihlalo somdlali ngamunye, elakhiwe ngezandla ozirekhode kumalogi akho: inani lezandla eziqashelwe, bese i-VPIP (kangaki efaka imali ngokuzithandela ngaphambi kwe-flop), i-PFR (ama-raise angaphambi kwe-flop) ne-AF (isici sonya), ngemibala kusukela konesineke kuya konolaka. Ngaphansi kwazo uphawu lufingqa umdlali ngamagama alula — Oqinile, onesineke; Oxegayo, onolaka njalonjalo — eduze kwedayela encane ingxenye yayo ekhanyayo ifundwa kusukela kwesokunxele kuya kwesokudla kusuka koqinile kuya koxegayo, nangezansi kuya phezulu kusuka konesineke kuya konolaka. Uphawu luvela kusukela esandleni sokuqala kodwa luhlala lufiphele kuze kube yizandla ezingu-25, lapho luthembeka khona. Thepha ibhokisi ukuze uthole iwindi lemininingwane elinazo zonke izinombolo (3-bet, continuation bet, fold ku-3-bet, imizamo ye-steal, amazinga e-showdown…), futhi uhudule ibhokisi ukuze ulihambise uma limboza okuthile.",
            "I-HUD yazi kuphela lokho okubonile ematafuleni akho — ifunda amalogi akho ezandla endawo, ngakho ukurekhoda kufanele kuvulwe futhi izinombolo ziba nomqondo ngemuva kwezandla ezanele. Ivaliwe ngokuzenzakalelayo: yivule ku-Izinketho ezithuthukisiwe → Umsizi."] },
        { id: "handsbtn",
          t: "Ukubuka konke kwezinhlanganisela zezandla",
          b: [
            "Isithonjana sezandla ze-poker endwangwini sivula ukubuka okusheshayo kwezinhlanganisela eziyi-10 noma nini — kuwusizo uma usafunda. Singafihlwa ku-Izinketho ezithuthukisiwe."] }
      ]
    },
    {
      id: "chat", icon: "💬", title: "Ingxoxo nezenhlalo",
      sections: [
        { id: "panels",
          t: "Ingxoxo yelobhi nengxoxo yomdlalo",
          b: [
            "Kunengxoxo elobhini neyodwa etafuleni. Kumafoni ingxoxo yomdlalo intanta phezu kwetafula; ezikrinini ezinkulu iyiwindi elingahudulwa futhi lishintshwe usayizi. Uphawu enkinobhweni yengxoxo lubala imilayezo engafundiwe.", "Thepha igama lokudlala engxoxweni ukuze uvule ikhadi lomdlali; ukuchofoza kwesokudla noma ukucindezela isikhathi eside kuvula imenyu: umlayezo oyimfihlo, caphuna (kubhala “Igama: ” ebhokisini), ziba, inothi… Kungacishwa ku-Izinketho ezithuthukisiwe → Ingxoxo.",
            "Elobhi, umsindo ukhala kuphela uma umlayezo uqukethe igama lakho lokudlala, noma uma kufika umlayezo oyimfihlo. Insimbi 🔔 engenhla kwengxoxo iyawuvala."] },
        { id: "typing",
          t: "Abasizi bokubhala",
          list: [
            "I-Tab iqedela isiteketiso — cindezela i-Tab futhi ukuze uhambe phakathi kwalokho okufanayo.",
            "↑ / ↓ kuhamba emlandweni wemilayezo yakho.",
            "Inkinobho ye-emoji ivula isikhethi esigcwele; ukubhala u-: nakho kuphakamisa ama-emote njengoba ubhala."] },
        { id: "emotes",
          t: "Ama-emote nama-smiley",
          b: [
            "Ingxoxo iguqula amakhodi amafushane ama-emote ngendlela efanayo neklayenti ledeskithophu elisemthethweni: bhala igama phakathi kwamakholoni futhi liba yi-emoji — :sunny: → ☀, :+1: → 👍, :joy: → 😂, :four_leaf_clover: → 🍀… amakhodi angaphezu kuka-1,900 ayasekelwa (isethi ephelele ye-GitHub). Ama-smiley ombhalo akudala nawo ayaguqulwa: :-) ;) :D xD :P <3 nabanye abangaba ngamashumi ayisishiyagalombili.",
            "Ukubhala u-: kuvula iwindi lokuphakamisa eliqedela ikhodi njengoba ubhala (↑/↓ ukukhetha, Tab noma Enter ukwamukela). Ukuguqulwa kwe-emoji kungavalwa ngokuphelele ku-Izinketho ezithuthukisiwe → Ingxoxo."] },
        { id: "commands",
          t: "Imiyalo yengxoxo",
          b: [
            "Ingxoxo iyayiqonda imiyalo eqala ngo-/. Emibili ibonakala kwabanye:"],
          keys: [
            ["/me <text>", "Umlayezo wesenzo, oboniswa ngokuthi “* igamalakho umbhalo”"],
            ["/emoji <emoji>", "Idlala ukusabela kwe-emoji (lokho okuthunyelwa yisikhethi sokusabela)"]] },
        { id: "diagcmds",
          t: "Imiyalo yokuxilonga",
          b: [
            "Konke okunye kungokwendawo: izimpendulo ziboniswa kuwe kuphela futhi akukho okuthunyelwa etafuleni. Bhala /help ukuze ubone yonke. Ewusizo kakhulu:"],
          keys: [
            ["/help", "Bonisa yonke imiyalo"],
            ["/update", "Hlola inguqulo entsha bese uvuselela"],
            ["/lang <code>", "Shintsha ulimi (isib. /lang fr)"],
            ["/sound on|off", "Vula / vala imisindo yomdlalo"],
            ["/zoom", "Vula / vala ingilazi ekhulisayo yetafula"],
            ["/clear", "Sula ingxoxo kule divayisi"],
            ["/table", "Ulwazi lomdlalo wamanje (ama-blinds, abadlali, izitaki)"],
            ["/diag · /netdbg · /fps", "Ukuxilongwa kwesimo seklayenti, kwenethiwekhi nezinga lamafreyimu"],
            ["/carddbg · /msglog · /audiodbg · /storage · /logdump · /seatdbg", "Ukulungisa amaphutha okuthuthukisiwe (amakhadi, iphrothokholi, umsindo, isitoreji, izihlalo)"],
            ["/copy", "Kopisha impendulo yomyalo wokugcina ebhodini lokunamathisela"]] },
        { id: "privatemsg",
          t: "Imilayezo yangasese",
          b: [
            "Bhalela umdlali oyedwa ngaphandle kokuthi ilobhi lonke lifunde. Imvilophu eduze kwegama ohlwini lwabadlali ivula ingxoxo naye; imvilophu esihlokweni selobhi ivula kabusha eyokugcina. Izingxoxo zigcinwa kule divayisi futhi zisekhona lapho ubuya, ngakho ingxoxo oqhubeka nayo ngemuva kwezinsuku inomlando wayo — inombolo ebomvu emvilophini ibonisa lokho ongakakufundi, futhi umgqomo osihlokweni sewindi usula ingxoxo unomphela."],
          keys: [
            ["/msg <nickname> <text>", "Thumela umlayezo wangasese usuka engxoxweni yelobhi"],
            ["/msg \"<nickname with spaces>\" <text>", "Kuyafana, uma isiteketiso sinezikhala"]],
          note: "Imilayezo ilinganiselwe ezinhlamvwini eziyi-128. Iseva ayiwulethi umlayezo wangasese kumdlali ohlezi etafuleni eliqhubekayo, futhi umlando ugcinwa kulesi siphequluli kuphela — awukulandeli uye kwenye idivayisi." },
        { id: "reactions",
          t: "Ukusabela kwe-emoji",
          b: [
            "Inkinobho yokusabela ivula isikhethi sokusabela okugqwayizayo okungu-30 (🎉, 😂, 😱, 🔥…) okudlala nomphumela ngaphezu kwesihlalo sakho, okubonwa yibo bonke etafuleni — kuhlanganise nabadlali abasekhasimendeni ledeskithophu. Ukusabela kungavalwa ngokuphelele ku-Izinketho ezithuthukisiwe."] },
        { id: "translate",
          t: "Ukuqonda wonke umuntu",
          b: [
            "Lapho ukuhumusha ingxoxo kuvuliwe, inkinobho yokuhumusha ivela emugqeni onekhesa lakho — noma emugqeni owuthephayo, esikrinini sokuthinta — futhi ibonisa lowo mlayezo ngolimi lwakho. Ingaboniswa njalo kuwo wonke umugqa ku-Izinketho ezithuthukisiwe → Ingxoxo, lapho kukhona nethiphu echaza izifinyezo ezijwayelekile zetafula (gg, nh, utg…)."],
          note: "Ukuhumusha kusebenzisa isevisi ye-Google Translate futhi kusebenza kuzo zonke iziphequluli — kudinga nje uxhumano lwe-inthanethi. Umlayezo uthunyelwa kusevisi yokuhumusha kuphela lapho uthepha inkinobho yawo yokuhumusha, hhayi neze ngokuzenzakalelayo." },
        { id: "social",
          t: "Abadlali: iphrofayela, isimemo, ukuziba",
          b: [
            "Thepha noma yimuphi umdlali — etafuleni noma ohlwini lwelobhi — ukuze uvule ikhadi lakhe: iphrofayela nezibalo, mmeme emdlalweni wakho, noma umzibe (imilayezo yakhe yengxoxo iyafihlwa; ukuziba kungahlehliswa noma nini). Ukuqinisekisa ngaphambi kokumema/ukuziba kungavulwa ezinketho."] }
      ]
    },
    {
      id: "lobby", icon: "🏛️", title: "Ilobhi nemidlalo",
      sections: [
        { id: "list",
          t: "Uhlu lwemidlalo",
          b: [
            "Ilobhi ibala wonke amatafula aseseva. Ukufakwa ngakunye kubonisa inani labadlali, uhlobo lomdlalo, ingidi lapho kudingeka iphasiwedi noma isimemo, nophawu lwesimo: “Kulindiwe” (kuluhlaza — umdlalo awukaqali, ungajoyina uma kunesihlalo esingenalutho), “Kuyaqhubeka” (umbala ofudumele — kungabukwa bukhoma uma ababukeli bevunyelwe) no-“Kuvaliwe” (kufiphele). Itafula eligcwele libonisa nje inani eligcwele, njengo-10/10; imibala yezimpawu ilandela itimu esebenzayo.",
            "Imenyu yesihlungi inciphisa uhlu ngendlela efanayo neklayenti ledeskithophu, ukukhetha ngakunye kuqinile kunokwangaphambilini: imidlalo evuliwe kuphela → ifihla namatafula agcwele → bese kuba engeyona eyangasese kuphela, eyangasese kuphela, noma imidlalo yezinga kuphela. Ukukhetha kwakho kuyakhunjulwa. Inkambu yokusesha ithola umdlalo ngegama, futhi uphawu lwabadlali luvula uhlu lwabo bonke abaku-inthanethi, olungaseshwa futhi luhlelwe."] },
        { id: "join",
          t: "Ukujoyina nokubuka",
          b: [
            "Khetha umdlalo ovuliwe bese uyajoyina — ingidi isho ukuthi kudingeka iphasiwedi. Imidlalo eqhubekayo evumela ababukeli ingabukwa bukhoma: ubona itafula nengxoxo, kodwa amakhadi ephakethe ahlala efihliwe futhi awukwazi ukwenza lutho."] },
        { id: "gameinfo",
          t: "Ulwazi lomdlalo",
          b: [
            "Ngaphambi kokujoyina, ikhadi lolwazi lomdlalo libonisa konke okuchaza itafula: uhlobo lomdlalo, ama-blinds nendlela akhuphuka ngayo (ukuphinda kabili noma uhlu lwamathupha), imali yokuqala, isikhathi sesenzo, ukubambezeleka phakathi kwezandla, nokuthi ubani osehlezi."] },
        { id: "create",
          t: "Ukudala umdlalo",
          b: [
            "Dala itafula lakho: igama, inani labadlali, imali yokuqala, i-blind encane yokuqala nohlelo lokukhuphula, isikhathi sesenzo, nokuthi ababukeli bavunyelwe yini. Kunezinhlobo ezine zemidlalo: Okujwayelekile (noma ubani), abadlali ababhalisiwe kuphela, ngesimemo kuphela, ne-Ranking (ibalelwa ezingeni elisemthethweni — ayikho iphasiwedi evunyelwe lapho). Izilungiselelo zakho ozithandayo zingalondolozwa futhi zilayishwe kabusha."] },
        { id: "invites",
          t: "Izimemo",
          b: [
            "Abadlali bangakumema etafuleni labo; uthola isaziso ongasamukela noma usenqabe. Ukumenywa ukuphela kwendlela yokungena emdlalweni wesimemo kuphela."] }
      ]
    },
    {
      id: "pthnet", icon: "🌐", title: "pokerth.net",
      sections: [
        { id: "account",
          t: "I-akhawunti yakho",
          b: [
            "Iseva esemthethweni ye-inthanethi yi-pokerth.net. Ukudlala lapho kudinga i-akhawunti ye-pokerth.net yamahhala — bhalisa kuwebhusayithi, bese ungena lapha ngesiteketiso nephasiwedi efanayo. Leli klayenti lewebhu lixhuma kuseva efanayo neklayenti ledeskithophu: ama-akhawunti afanayo, amatafula afanayo, amazinga afanayo, futhi ungahlala etafuleni nabadlali bedeskithophu."] },
        { id: "ranked",
          t: "Imidlalo yezinga namasizini",
          b: [
            "Imidlalo yohlobo lwe-Ranking ibalelwa ezingeni lesizini elisemthethweni. Iphrofayela yakho ohlelweni ibonisa ukuthi wajoyina nini, iZinga lakho lesizini yamanje, Amaphuzu, isilinganiso nemidlalo edlaliwe, kanye nemiphumela yakho yakamuva. Imidlalo ejwayelekile (engeyona eyezinga) ingeyokuzijabulisa nje futhi ayishintshi lutho.",
            "Noma yimuphi umdlali one-akhawunti ye-pokerth.net angadala itafula le-Ranking; izivakashi azikwazi ukujoyina noma ukudala imidlalo yezinga futhi zidlala imidlalo ejwayelekile kuphela. Itafula le-Ranking linezindawo eziyi-10, alinayo iphasiwedi futhi liqala ngokuzenzakalelayo ngokushesha nje uma seligcwele. Lisebenzisa isilungiselelo esingaphambili se-Ranking, ifomethi ethi “5/5”: imizuzwana emi-5 yokwenza isenzo, imizuzwana emi-5 phakathi kwezandla, ama-chip ayi-10,000 ne-blind encane engu-50 ephindeka kabili njalo ngemuva kwezandla eziyi-11 — kuyashesha futhi kuyafana kubo bonke, ngakho imidlalo ihlala imifushane futhi iqhathaniseka kuyo yonke isizini."] },
        { id: "rankhow",
          t: "Indlela izinga elibalwa ngayo",
          b: [
            "Emdlalweni wezinga ngamunye, indawo oqeda kuyo ikunika amaphuzu: 15 kowokuqala, bese kuba ngu-9, 6, 4, 3, 2 no-1 kuze kube owesikhombisa; owesishiyagalombili kuya kowesishumi abatholi lutho. Ngakho itafula linikeza amaphuzu angu-40 esewonke.",
            "Amaphuzu akho awasona isamba salawo maphuzu kodwa isilinganiso sakho ngomdlalo ngamunye, silungiswa yisici esikhula ngenani lemidlalo edlaliwe: imiphumela emihle embalwa ayanele ukuhlala phezulu, kudingeka nokuzinza — lapho udlala kakhulu, amaphuzu akho asondela kakhulu esilinganisweni sakho sangempela. Amasizini athatha ikota yonyaka: ekushintsheni konke kuyagcinwa futhi izibali ziqala kabusha kusukela ku-zero, amasizini angaphambilini esatholakala. Emdlalweni, inkinobho yesiteji ibonisa izinga lesizini labadlali abasetafuleni lakho."],
          note: "Isikali samaphuzu nefomula eqondile kusethwa yiseva yezinga ye-pokerth.net futhi kungashintsha; amakhasi awebhusayithi ayireferensi." },
        { id: "rankings",
          t: "Amakhasi ezinga",
          b: [
            "Into yezinga ivula izinga elisemthethweni le-PokerTH, elingaseshwa ngomdlali, kanye namazinga omphakathi (BBC, WEC). Uma ungenandaba namazinga, into ingafihlwa ku-Izinketho ezithuthukisiwe → Umphakathi."] },
        { id: "cups",
          t: "Izindebe zomphakathi: BBC ne-We Cup",
          b: [
            "Imiphakathi emibili iqhuba imiqhudelwano yayo ku-pokerth.net, ngamunye unewebhusayithi nezinga lawo. I-Best Brainies Cup (BBC) ingumqhudelwano wezinyathelo owazalwa ngo-2013: ukhuphuka kusukela ku-Step 1 kuya ku-Step 4, futhi isizini entsha iqala ngemuva komdlalo ngamunye we-Step 4, lapho kunikezwa indebe. I-We Cup (WeC) inesikali sayo, esisabalele kakhulu — amaphuzu angu-75 endaweni yokuqala, bese kuba ngu-45, 30, 20… — futhi amaphuzu ayo alungisa isilinganiso sakho ngokwenani lemidlalo oyidlalile uma kuqhathaniswa namanye amalungu.",
            "Womabili amazinga avuleka enkinobhweni yendondo, eduze kwezinga le-PokerTH. Izilungiselelo zamatafula ale miqhudelwano zitholakala njengezilungiselelo ezingaphambili lapho udala umdlalo (BBC Step 1 kuya ku-4, WEC, WEC Monthly Final ne-WEC Grand Final), ukuze uziqeqeshe ngaphansi kwezimo ezifanayo. Abaphathi bendebe kuphela abadala imidlalo esemthethweni: abadlali babhalisa kuwebhusayithi yendebe noma endikimbeni yayo yeforamu, futhi umdlalo wansuku zonke we-WEC ngo-22:00 (ngesikhathi seseva) awudingi ukubhalisa. Izilungiselelo ezingaphambili zingezokuzijwayeza kuphela futhi azidali umdlalo wendebe wangempela."],
          note: "Lokhu okuqukethwe kungafihlwa kanye ku-Izinketho ezithuthukisiwe → Umphakathi uma izindebe zingakuthandi." },
        { id: "bbc", t: "BBC (Best Brainies Cup)",
          b: ["I-BBC ingumqhudelwano onezigaba ezine, oqhutshwa umphakathi wawo ku-pokerth.net kusukela ngo-2013. Ukhuphuka ngamathikithi: ku-Step 1 abadlali ababili bokuqala bawina ithikithi le-Step 2; ku-Step 2 naku-Step 3 ababili bokuqala bakhuphukela esinyathelweni esilandelayo, kanti owesithathu ugcina ithikithi lakhe. I-Step 4 iwumdlalo wokugcina: kunikezwa indebe, isizini iyaphela futhi kuqala entsha — amathikithi asethwa kabusha ngaleso sikhathi. Owinile wesizini unqunywa ngezinga lesizini.",
              "Imidlalo idlalwa nsuku zonke ngo-19:30, 21:30, 23:15 no-01:00, ngesikhathi saseBerlin (CET/CEST). Abaphathi be-BBC kuphela abavula amatafula futhi bameme abadlali: uma kungekho muphathi otholakalayo, umdlalo awuwenzeki. Umdlalo udinga abadlali abangu-10 (i-Step 4 isebenza nangabadlali abangu-9 uma kubhalise abangu-10). I-Step 4 isethwa ngokushesha nje lapho abadlali abangu-10 benamathikithi e-Step 4: ngolwesihlanu lokuqala ngo-19:30 okungenani ezinsukwini eziyi-10 kamuva; uma kubhalise abangaphansi kuka-10, ihlehliselwa ezinsukwini ezi-8 ngemuva esikhathini esilandelayo se-BBC, kuze kubhaliswe abadlali abangu-10.",
              "Bhalisa kusayithi le-BBC — noma nge-“Bhalisela i-BBC” kuthebhu yemicimbi yezindaba zeforamu — kuze kube yimizuzu engu-20 ngaphambi kokuqala. Umngane noma umphathi angakubhalisa, kodwa usahlala unesibopho sokudlala noma sokukhansela. Uma ungakwazi ukudlala umdlalo we-Step 2, 3 noma 4, khansela (noma buza ku-BBC Shoutbox) okungenani imizuzu engu-20 ngaphambi kokuqala, uma kungenjalo ngokujwayelekile uphelelwa yithikithi. I-akhawunti ye-PokerTH eyodwa kumdlali ngamunye; kulindeleke ukuthi ube usudlale okungenani imidlalo eyi-10 yezinga le-PokerTH enomphumela omuhle — abaphathi bayanquma.",
              "Izinga lesizini libala amaphuzu ngokwendawo: ku-Step 1, amaphuzu angu-10 endaweni yokuqala kuze kube ngu-1 endaweni yeshumi; i-Step 2 iwaphinda kabili (20 kuya ku-2), i-Step 3 iwaphinda kathathu (30 kuya ku-3) kanti i-Step 4 iwaphinda kane (40 kuya ku-4). Amaphuzu akho aphelele (score) angamaphuzu omdlalo ngamunye aphindaphindwe ngesilinganiso esikhula ngenani lemidlalo oyidlalayo: 1 emva komdlalo o-1, 2 emva kwemidlalo emi-2, 3 emva kwemi-4, 4 emva kwemi-8, 5 emva kwemi-16. Ukudlala kaningi kunikeza isibonelelo esincane, kodwa amaphuzu aphezulu asadinga imiphumela emihle.",
              "Qaphela ingxoxo yomdlalo emizuzwini yokuqala: uma umdlalo kumele uqalwe kabusha, landela iziqondiso zomphathi. Uma ulahlekelwa uxhumano ngokushesha ngemuva kokuqala, shono lokho ku-BBC Shoutbox. Umphathi wetafula unikeza umphumela; uma ehamba ngaphambi kokuphela, umdlali angathumela umphumela ku-Shoutbox ngesixhumanisi sokuhlaziywa kwelogi (kulolu hlelo: iwindi lamalogi → “Hlaziya ku-pokerth.net”)."],
          note: "Yiba nomusa futhi uhloniphe. Ama-akhawunti amaningi nokubhalisa okukhohlisiwe akubekezelelwa; uma wabelana ngoxhumano lwe-Inthanethi nomunye umdlali, tshela umphathi ngaphambi kokudlala. Iwebhusayithi ye-BBC nencwadi yayo yabadlali kungumthombo oyinhloko: imithetho ingashintsha." },
        { id: "wec", t: "I-We Cup (WeC)",
          b: ["I-We Cup (WeC, ebhalwa nangokuthi WEC) iyindebe yomphakathi eqhutshwa ku-pokerth.net ngabaphathi bayo, enewebhusayithi nezinga layo. Abaphathi be-WeC kuphela abadala imidlalo yayo: umdlalo wansuku zonke ngo-22:00 (ngesikhathi seseva) awudingi ukubhalisa. Izinga lenyanga liholela eMdlalweni Wamanqamu Wenyanga, futhi unyaka uphela ngoMdlalo Wamanqamu Omkhulu.",
              "Ukuze uhlanganyele udinga okungenani imidlalo yezinga engu-300, okungenani u-60% wezindawo zokuqala kuya kwezesine zihlangene ezingeni le-All-Time elikhonjiswa kuphrofayela yakho, kanye namasizini amabili aqediwe. Komakadebona — imidlalo engaphezu kuka-500 namasizini amane adlule — inkomba yisilinganiso esingu-5.75 emidlalweni engu-300 yokugcina: isilinganiso esinesisindo sesizini yamanje namasizini amathathu angaphambi kwayo, lapho isilinganiso sesizini ngayinye sibalwa ngokwenani lemidlalo edlalwe kuyo.",
              "Imidlalo Yamanqamu Yenyanga: kusukela ngo-2019, itafula elilodwa lamanqamu labadlali abangu-10. Abangu-10 abaphezulu bezinga lenyanga bayaphumelela, kanye nabangena esikhundleni abathathu. Itafula livulwa kungakadluli u-22:00, futhi kumenywa abadlali abaphumelele abakhona elobhini; uma bonke abangu-10 bekhona umdlalo uqala ngokushesha, uma kungenjalo abaphathi balinda kuze kube ngu-22:05, bese bemema owe-11, owe-12 nowe-13. Izilungiselelo: ama-chip ayi-10,000, i-blind encane engu-50, ama-blind aphindeka kabili njalo ngemuva kwezandla ezingu-25, imizuzwana engu-15 yokwenza isenzo, ukubambezeleka kwemizuzwana engu-7.",
              "Umdlalo Wamanqamu Omkhulu: ekuqaleni konyaka olandelayo, phakathi kwabanqobi beMidlalo Yamanqamu Yenyanga nabangu-10 abaphezulu bezinga lonyaka le-WeC abangazange banqobe uMdlalo Wamanqamu Wenyanga; abadlali abaphumelele baziswa ngomlayezo oyimfihlo ngemuva koMdlalo Wamanqamu kaDisemba. Imidlalo yama-semi-final ematafuleni amabili inquma abangu-10 abazongena kowamanqamu. Izilungiselelo: ama-chip ayi-10,000, i-blind encane engu-50, ama-blind aphindeka kabili njalo ngemuva kwezandla ezingu-35, imizuzwana engu-25 yokwenza isenzo, ukubambezeleka kwemizuzwana engu-7. Izilungiselelo ezingaphambili i-WEC, i-WEC Monthly Final ne-WEC Grand Final zikopisha lezi zilungiselelo ukuze uzijwayeze."],
          note: "I-akhawunti eyodwa kumdlali ngamunye: ukuze ushintshe i-akhawunti, cela Abaphathi be-WeC. Ukuthuka, ukuhlukumeza nokukopela akubekezelelwa, futhi Abaphathi be-WeC babhekana nanoma yikuphi ukuziphatha okubi. Iwebhusayithi ye-WeC nendikimba yayo yeforamu yizo eziyinkomba: imithetho ingashintsha." },
        { id: "forumcups",
          t: "Izindebe zeforamu nemicimbi",
          b: [
            "Iforamu ye-pokerth.net iphinde isingathe i-Monthly Cup, uchungechunge lwanyanga zonke lapho abadlali behlukaniswa ngamatafula e-Gold, Silver ne-Bronze ngaphambi kokuthweswa umqhele iqhawe lenyanga, kanye nezindebe ezikhethekile ngezikhathi ezithile ngonyaka.",
            "Ukubhalisa, izinhlelo, izilungiselelo zamatafula nemiphumela kushicilelwa kuforamu, futhi imidlalo idlalwa kuseva esemthethweni njenganoma yimuphi omunye. I-akhawunti ye-pokerth.net yanele ukulandela imiphumela; ukungena endebeni kwenziwa ngendikimba yeforamu efanele. Abadlali bangabhalisela i-Monthly Cup ngqo nakuwebhusayithi yayo, monthlycup.pokerth.net."] },
        { id: "forumnews",
          t: "Izindaba zeforamu elobhini",
          b: [
            "Inkinobho yephephandaba esihlokweni selobhi ivula okuthunyelwe kwakamuva kweforamu ye-pokerth.net, into eyodwa ngendikimba ngayinye, iforamu ngayinye inombala wayo. Uphawu enkinobhweni lubala okuthunyelwe okungafundiwe; ukuvula okuthunyelwe (ithebhu entsha) kukumaka njengokufundiwe, futhi u-“Maka konke njengokufundiwe” usula konke kanyekanye.",
            "Lokhu kuyingezo lewebhu: inkinobho ingafihlwa ku-Izinketho ezithuthukisiwe (“Inkinobho yeforamu esihlokweni selobhi”).",
            "Ithebhu ethi “Imicimbi” ibonisa imidlalo ye-BBC ezayo, umdlalo wansuku zonke we-WEC kanye ne-Monthly Cup elandelayo nenani labadlali ababhalisile, kanye nabawine bakamuva be-BBC, WEC ne-Monthly Cup. Izikhathi zisesikhathini sakho sendawo; isithonjana ↗ kuphela esivula isayithi lomphakathi. Inketho ethi “Bonisa okuqukethwe komphakathi (BBC / WEC)” iyayifihla le thebhu.",
            "Imidlalo ezayo ihlelwe ngokwakusihlwa. Thepha umcimbi ukuze uwukhethe: inkinobho engezansi iyawulandela (ukubhalisela i-BBC noma i-Monthly Cup; umdlalo wansuku zonke we-WEC ngo-22:00 ngesikhathi seseva awudingi ukubhalisa). Umdlalo we-BBC onababhalisile nawo uyavuleka ukuze ubonise ababhalisile, abaphathi be-BBC ngegolide."] },
        { id: "avatars",
          t: "Ama-avatar namafulegi",
          b: [
            "Ku-pokerth.net i-avatar yakho isatshalaliswa kwabanye abadlali ngeseva yama-avatar, futhi ifulegi elincane lezwe lingaboniswa emabhokisini abadlali. Kokubili kungokuzikhethela futhi kuyahleleka ezinketho.", "Ukuze ubonise ifulegi lakho: www.pokerth.net → User Control Panel → Profile → Edit profile → Country → Submit. Lizovela uma ungena ngemva kwalokhu. Izivakashi azinalo ifulegi."] }
      ]
    },
    {
      id: "offline", icon: "🏋️", title: "Imodi yokuziqeqesha",
      sections: [
        { id: "what",
          t: "Iyini",
          b: [
            "Imodi yendawo / yokuziqeqesha ingumdlalo ogcwele nabaphikisi bekhompyutha: akukho uxhumano, akukho i-akhawunti, akukho okusengcupheni. Uma uhlelo selufakiwe (noma nje luvakashelwe kanye), lusebenza ngokuphelele ngaphandle kwe-inthanethi — kulungele ukufunda umdlalo, ukuhlola isixhumi esibonakalayo noma ukuchitha isikhathi kumodi yendiza."] },
        { id: "setup",
          t: "Ukusetha umdlalo",
          b: [
            "Khetha inani labaphikisi, imali yokuqala, ama-blinds nohlelo lokukhuphula, nesivinini somdlalo. Ukuhlelwa kwamabhothi nobunzima bawo kungalungiswa ku-Izinketho ezithuthukisiwe → Umdlalo wendawo — kusukela kubaphikisi abamnene kuya etafuleni elixubile elinzima kakhudlwana."] },
        { id: "trophies",
          t: "Izindondo",
          b: [
            "Imodi yokuziqeqesha inenqubekelaphambili yayo: izindondo ezingu-28 ezigabeni eziyisithupha (intuthuko, ikhono, isitayela, amafomethi, ubumnandi neyimfihlo eyodwa) ziyavuleka njengoba udlala — izandla ezidlaliwe, imidlalo ewiniwe, ama-bluff amakhulu, izandla ezikhethekile nokunye. Inqubekelaphambili yakho yezindondo iyanqwabelana futhi ihlangana phakathi kwamadivayisi lapho ukuvumelaniswa kwezilungiselelo ze-akhawunti kusebenza.", "Wina izindebe ezanele bese kuvela imodi yesine esikrinini sokungena: Imidlalo emincane. Bese imidlalo yayo ivuleka ngamunye ngamunye njengoba uwina izindebe eziningi — okulandelayo kuhlala kuyimfihlakalo kuze kuvuleke.", "Uma iseva ivule i-Ihholo Lodumo yemidlalo emincane (🏆), amaphuzu akho angcono angavela lapho abonwe yibo bonke abadlali — kuphela uma uvuma. Khetha Ngibuze, Njalo noma Neze ku-Izinketho ezithuthukisiwe › Umphakathi; « Susa amaphuzu ami » etafuleni le-🏆 kuwasusa wonke.", "Wonke amabhodi, umdlalo ngomdlalo, nawo akhona ku-Izinga › Imidlalo emincane."] },
        { id: 'rivals', t: 'Izimbangi',
          b: ['Ibhothi ngayinye yokuzilolonga inesithombe sayo. Amashumi amathathu agqoka abalingiswa be-studio ye-avatar; abanye abangu-25 bayizimbangi ongawina ubuso bazo. Khipha imbangi ngokwakho ukuze uyiwine; isitayela ngasinye sokudlala sinomphathi (👑), owinwa ngokuwina itafula ahlala kulo. Ubuso owubuwinile buvela ku-studio ye-avatar ngaphansi kokuthi Dala › Abalingiswa › Izimbangi, bulungele ukusetshenziswa nokushintshwa.', 'Nge-akhawunti, ubuso obuwinile bukulandela kuyo yonke idivayisi, njengezindebe; ifayela lesipele nalo liyabugcina.'] },
        { id: "learn",
          t: "Indawo enhle yokufunda",
          b: [
            "Konke okusezahlukweni ezinye kusebenza nalapha: isiqapheli samathuba, ukubonisa komsizi, ukukhetha kusengaphambili, izinqamuleli zekhibhodi. Imodi yokuziqeqesha iyindawo engcono kakhulu yokukuzama ngaphandle kwengcindezi ngaphambi kokuya ku-pokerth.net."] }
      ]
    },
    {
      id: "style", icon: "🎨", title: "Isitayela nomsindo",
      sections: [
        { id: "themes",
          t: "Amatimu",
          b: [
            "Isigaba sesiTayela ku-Izinketho ezithuthukisiwe sishintsha ukubukeka kweklayenti lonke. Izilungiselelo ezingaphambili zisetha konke ngokuthepha kanye (ikhasino eluhlaza yakudala, ukubukeka okusemthethweni kwe-PokerTH…); ngaphansi kwazo, izingxenye ezihlukene zikuvumela ukulungisa imibala, indwangu yetafula nobuso bamakhadi ngokwehlukana — shintsha noma iyiphi ingxenye futhi inhlanganisela yakho iba yitimu yakho. Imodi emnyama, ekhanyayo noma ezenzakalelayo ikhethwa ku-Isixhumi esibonakalayo, futhi ukukhetha kwakho kusebenza ngokushesha, kuzo zonke izikrini, futhi kuyakhunjulwa."] },
        { id: "tablelook",
          t: "Amatafula, amakhadi, izihlalo",
          b: [
            "Ngaphandle kwetimu, izinto eziningana zingashintshwa ngokuzimela: ingemuva letafula, amakhadi, ingemuva lekhadi (hambisana namakhadi ngokuzenzakalelayo noma ungenise isithombe sakho), ama-puck omabi nawama-blinds, isitayela sezinkinobho zezenzo, namaphakethe ezihlalo agcwele ashintsha ukubukeka kwamabhokisi abadlali. Khetha konke ku-Izinketho ezithuthukisiwe → Isitayela; izinguquko zibonakala ngokushesha etafuleni."] },
        { id: 'layouts', t: "Isakhiwo: Isimanje / Ikilasikhi",
          b: ["Kukhompyutha, i-« Izinketho ezithuthukisiwe → Isixhumi esibonakalayo → Isakhiwo » inikeza izakhiwo ezimbili: Isimanje, esijwayelekile, no-Ikilasikhi, ilobhi netafula lohlelo lwakudala lwekhompyutha lwe-PokerTH. Ungashintsha noma nini, ngisho naphakathi nomdlalo; efonini noma ewindini elincane kuhlala kungu-Isimanje.",
            "Ku-Ikilasikhi, imenyu « Izilungiselelo » yetafula ishintsha isitayela setafula, iphakethe lamakhadi nomhlane wamakhadi, konke kunokubuka kuqala. Okhiye etafuleni:"],
          keys: [["Ctrl+F", "Isikrini esigcwele"], ["Ctrl+H", "Izandla"], ["Ctrl+L", "Ilogi"], ["Ctrl+A", "Akekho"], ["Ctrl+C", "Amathuba"], ["Alt+C", "Ingxoxo"], ["Ctrl+X", "Phuma"], ["Shift", "Misa / Qala"]] },
        { id: "music",
          t: "Isidlali somculo",
          b: ["Ngaphandle komdlalo, inkinobho yenothi yomculo esihlokweni ivula isidlali; lapho kudlala umculo, iba yimigoqo yegolide ye-equalizer. Phakathi nomdlalo, inkinobho yesipikha inesidlali esincane ngaphansi kwevolumu yemisindo yomdlalo: ingoma edlalayo, edlule / misa okwesikhashana / elandelayo, ivolumu yomculo nesixhumanisi esiya esidlalini esigcwele.",
              
            "Into yomculo kumamenyu esihloko ivula isidlali esincane somculo we-lounge: khetha ithrekhi ohlwini lokudlalwayo, dlala/misa kancane, okwangaphambili/okulandelayo, xuba, futhi uphinde ithrekhi eyodwa, uhlu lonke noma lutho. Ivolumu, ithrekhi ekhethiwe nemodi yokuphinda kuyakhunjulwa. Ukudlala akuqali ngokwakho neze — iziphequluli zidinga ukuthepha — futhi isidlali sizimele ngokuphelele emisindweni yomdlalo.",
            "Izithupha ezimbili ngaphansi kwesihloko sethrekhi zisho ukuthi uyakuthanda yini okudlalayo. Ivoti elilodwa elingaziwa ngedivayisi ngayinye, kuhlanganise nemisakazo, futhi ungalishintsha noma ulihoxise noma nini; ngaphandle kokuthi umqhubi aveze izamba, ubona isithupha sakho kuphela.",
            "Inkanyezi eseduze kwezithupha yengeza ingoma kuZintandokazi, uhlu oluzikhethela kuthebhu ethi Uhlu lokudlalwayo eduze kokuthi Zonke izingoma; yithephe futhi ukuze uyikhiphe. Irediyo enenkanyezi inyukela phezulu kuthebhu ethi Amarediyo. Izintandokazi zihlala kule divayisi futhi, nge-akhawunti ebhalisiwe, zikulandela kwamanye amadivayisi akho.", "Ku-iPhone naku-iPad isidlali sisebenzisa ukudlala okulula ngokuzenzakalelayo, ukuze umculo uqhubeke ne-CarPlay, i-Bluetooth noma isikrini esikhiyiwe; ivolumu isethwa ngezinkinobho zedivayisi noma zemoto. Inketho ethi “Ivolumu ngaphakathi kohlelo” ibuyisela isilayida sevolumu, ibhalansi nemitha ye-VU, kodwa umsindo ungase unqamuke emotweni."] },
        { id: "sounds",
          t: "Imiphumela yomsindo",
          b: [
            "Imisindo yomdlalo ihlelwe ngezigaba ezine ezingavulwa noma zivalwe ngokwehlukana, ngendlela efanayo neklayenti ledeskithophu: izenzo zomdlalo (amakhadi abiwe, Check, Call, Raise, ithuba lakho…), isaziso sengxoxo yelobhi, izaziso zomdlalo wenethiwekhi (umdlali ujoyine, umdlalo ulungile) nesaziso sokukhushulwa kwama-blinds. Isilayida sevolumu esisodwa siyazilawula zonke, ku-Izinketho ezithuthukisiwe → Umsindo."],
          note: "Zonke iziphequluli — ikakhulukazi i-iOS — ziyenqaba ukudlala umsindo ngaphambi kokuthi uthinte ikhasi kanye. Uma umdlalo uqala uthule, ukuthepha okukodwa noma kuphi kuletha umsindo; iklayenti liphinde lilungise injini yomsindo ngokuzenzakalelayo lapho i-iOS iyimisa (ikholi engenayo, ukusebenza ngemuva…)." },
        { id: "voice",
          t: "Izwi nokudlidliza",
          b: [
            "Iziteshi ezimbili ezengeziwe zingakwazisa ngaphandle kokubheka isikrini. Izimemezelo zomdlalo zifunda izehlakalo zomdlalo ngokuzwakalayo — izenzo, ithuba lakho, owinile — futhi iwindi elithi Ukufinyeleleka linquma ukuthi kanjani: Kuvaliwe, Izwi elakhelwe ngaphakathi (ukuhlanganiswa kwenkulumo kwedivayisi yakho) noma Isifundi sesikrini (i-NVDA, i-JAWS, i-VoiceOver noma i-TalkBack ziwafunda ngezwi lazo, ngaphandle kokukhuluma kabili). Kumafoni ukudlidliza okufushane kungamaka ithuba lakho; kutholakala ku-Izinketho ezithuthukisiwe → Ukubheja nethuba."],
          note: "Ukudlidliza kusebenza ku-Android (iziphequluli ze-Chromium); i-Apple ayiyinikezi i-API yokudlidliza kumawebhusayithi, ngakho ama-iPhone awakwazi ukudlidliza. Izimemezelo zezwi zisebenza yonke indawo, kodwa amazwi nezilimi ezitholakalayo kuncike ohlelweni lwakho — iklayenti lisebenzisa elifanele kakhulu elilitholayo." }
      ]
    },
    {
      id: "options", icon: "⚙️", title: "Izinketho nezinqamuleli",
      sections: [
        { id: "where",
          t: "Lapho izinketho zikhona khona",
          b: [
            "Izinketho ezithuthukisiwe zivuleka entweni yegiya kunoma iyiphi imenyu yesihloko. Zihlelwe njengeklayenti ledeskithophu: Isixhumi esibonakalayo, Isitayela, Umsindo, Umdlalo wendawo, Umdlalo wenethiwekhi, Umdlalo we-inthanethi, Iziteketiso / Ama-avatar, Imilayezo yelogi, nesipele nokusetha kabusha. Isici ngasinye sewebhu sinokushintsha kwaso lapho, ngakho ungavala noma yini ongayisebenzisi."] },
        { id: "cfgxml",
          t: "Ukushintshanisa izilungiselelo neklayenti ledeskithophu",
          b: [
            "Izilungiselelo zakho zingahamba phakathi kwamaklayenti: isigaba sesipele nokusetha kabusha sinikeza ukuthumela/ukungenisa ifayela elisemthethweni le-config.xml (i-~/.pokerth/config.xml esetshenziswa amaklayenti edeskithophu ne-QML). Ukuthumela kubhala izilungiselelo ezabiwe — igama, izinketho zokubonisa, imisindo, okuthandwayo kwetafula, ama-blinds, izitayela — futhi ukungenisa kusebenzisa ifayela ledeskithophu lapha. Izilungiselelo leli klayenti elingazazi zigcinwa efayeleni zingathintiwe.",
            "Amanothi akho ngabadlali nawo ahamba nefayela — umbhalo nesilinganiso sezinkanyezi, kubhalwe ngendlela amaklayenti edeskithophu akufunda ngayo. Amalebula emibala ahlala kuleli klayenti: ifomethi esemthethweni ayinayo inkambu yawo, ngakho ukungenisa akulokothi kuthinte awakho."] },
        { id: "sync",
          t: "Izilungiselelo ezikulandelayo",
          b: [
            "Lapho udlala nge-akhawunti, izinketho zakho, itimu, izinqamuleli zekhibhodi, ulimi nezindondo zokuziqeqesha kuyavumelaniswa: shintsha okuthile kudivayisi eyodwa futhi idivayisi elandelayo ongena ngayo iyakuthatha. Inqubekelaphambili yezindondo iyahlanganiswa, ayibhalwa phezu kwayo neze, ngakho ukudlala kumadivayisi amabili kuhlala kugcina okungcono kakhulu kokubili."] },
        { id: "backup",
          t: "Isipele sezilungiselelo zakho kule divayisi",
          b: [
            "Isitoreji sesiphequluli singasulwa phakathi kokuvakasha (ukuhlanza, ukuphequlula ngasese, isikhala esincane kudiski). Ku-Chrome, Edge kanye ne-Opera kukhompyutha, iklayenti lingagcina libuyekeziwe ifayela lesipele, pokerth-web-backup.json, kufolda oyikhethayo: izinketho zewebhu, amatimu, amakhadi, isithombe se-avatar, izindondo nezibalo. Iphasiwedi yakho neseshini yakho akufakwa neze.",
            "Lapho lesi siphequluli siqala nezilungiselelo ezingenalutho, i-Ace ikunikeza lokhu ebhamuzini layo, ngisho noma izeluleko zayo zivaliwe: “Dala isipele” ikhetha ifolda futhi ibhale ifayela lokuqala, “Buyisela isipele” ibuyisa konke kusukela efayeleni elikhona, kanti “Kamuva” ikuvumela uqale kabusha. Ku-Izinketho ezithuthukisiwe → Isipele nokusetha kabusha ungakhetha enye ifolda, uvale ukubhala okuzenzakalelayo, noma uthumele ngaphandle futhi ungenise isipele ngesandla kunoma isiphi isiphequluli.",
            "I-Firefox ayikwazi ukubhala kufolda, ngakho i-Ace esikhundleni salokho ikunikeza ukuvikela izilungiselelo zakho: uma usuyamukele isicelo se-Firefox, ayisoze yayisusa ngokwayo idatha yale sayithi (wena usengayisusa ngokwakho). Inkinobho efanayo, “Vikela izilungiselelo zami”, itholakala ku-Izinketho ezithuthukisiwe → Isipele nokusetha kabusha."] },
        { id: "updates",
          t: "Ukuhlala ubuyekeziwe",
          b: [
            "Iklayenti liyazibuyekeza: lapho inguqulo entsha ikhishwa, isibhengezo sikumema ukuthi uvuselele (noma bhala /update engxoxweni ukuze uhlole mathupha). Ngezikhathi ezithile kungavela inhlolovo encane yomkhiqizo ibuza umbono wakho ngesici — ukuhlanganyela kungokuzikhethela futhi izinhlolovo zingavalwa ngokuphelele ku-Izinketho ezithuthukisiwe → Umphakathi."] },
        { id: "fkeys",
          t: "Izinqamuleli zekhibhodi ezisemthethweni",
          b: [
            "Okhiye bemisebenzi abasemthethweni be-PokerTH bayasebenza phakathi nomdlalo — i-Alt+S isebenza noma kuphi:"],
          keys: [
            ["F1 / F2 / F3 / F4", "Fold · Check/Call · Bet/Raise · All-In (uhlelo lungahlehliswa ezinketho)"],
            ["F5", "Bonisa amakhadi akho (lapho kungenzeka)"],
            ["F6 / F7 / F8", "Mathupha · I-Check/Fold ezenzakalelayo · I-Check/Call ezenzakalelayo"],
            ["Alt+M / Alt+K / Alt+F", "Mathupha · I-Check/Call ezenzakalelayo · I-Check/Fold ezenzakalelayo"],
            ["Alt+C / Alt+L / Alt+I", "Ingxoxo · Ilogi yomdlalo · Iphaneli yamathuba"],
            ["Alt+S", "Izilungiselelo — noma kuphi ohlelweni, hhayi phakathi nomdlalo kuphela"],
            ["F11", "Isikrini esigcwele"]],
          note: "Izinqamuleli zidinga ikhibhodi ephathekayo. Ku-Mac, okhiye be-F balawula imidiya ngokuzenzakalelayo: bamba i-Fn (noma uvule ethi “Use F1, F2, etc. as standard function keys” kuzilungiselelo ze-macOS). Ku-iPhone, isikrini esigcwele sinqunyelwe yi-iOS — ukufaka uhlelo njenge-PWA kunikeza ulwazi olufanayo lwesikrini esigcwele." },
        { id: "webkeys",
          t: "Okhiye bezinhlamvu bewebhu",
          b: [
            "Njengengezo lewebhu, okhiye bohlamvu olulodwa ne-Alt+T nabo benza izenzo, futhi ngamunye wabo angabelwa kabusha ku-Izinketho ezithuthukisiwe → Izinqamuleli zekhibhodi:"],
          keys: [
            ["F", "Fold"],
            ["C", "Check / Call"],
            ["R", "Raise"],
            ["A", "All-In"],
            ["1 / 2 / 3", "Bheja 1/3 · 1/2 · Pot"],
            ["Alt+T", "Iphaneli yezibalo"],
            ["Esc", "Vala iwindi eliphezulu (nenkinobho ethi Emuva ye-Android)"],
            ["↑ ↓ · ↵", "Uhlu lwamatafula elobhi (lifinyelele nge-Tab): khetha itafula · joyina"],
            ["A–Z · 0–9", "Ilobhi: ukuthayipha ngaphandle kwenkundla yombhalo kubhala ngqo engxoxweni"]],
          note: "Ku-Android, inkinobho/ukunyakaza kohlelo okuthi Emuva kuvala amawindi njenge-Escape esikhundleni sokushiya umdlalo (kuyahleleka ezinketho). I-iOS ayinayo inkinobho yohlelo efanayo — sebenzisa u-✕ wewindi ngalinye." },
        { id: 'gamepad', t: "Isilawuli somdlalo",
          b: ["Isilawuli somdlalo sisebenza kuziphequluli ezisekela ama-gamepad (Xbox, PlayStation, Switch Pro neziningi izilawuli ze-Bluetooth) — cindezela kanye noma iyiphi inkinobho yaso ukuze isiphequluli sisibone. I-Select ishintsha phakathi kwamamodi amabili, aboniswa ngebheji ezansi ngakwesobunxele: Umdlalo, ukuze udlale etafuleni ngisho noma ingxoxo noma ilogi ivuliwe, noKuzulazula, ukuze uhambe esikrinini nasemawindini aso. Uma sekuyithuba lakho, isilawuli siyadlidliza bese sibuyela ngokwaso kumodi yoMdlalo."],
          keys: [
            ["Select", "Shintsha phakathi koMdlalo noKuzulazula"],
            ["Start", "Imenyu yesilawuli: ingxoxo, ilogi, amathuba, izibalo, ukusabela, Usizo luka-Ace, izilungiselelo, isikrini esigcwele, izinkinobho, phuma"],
            ["A / X / Y", "Umdlalo: Check/Call · Fold · Bet/Raise (bamba u-Y ukuze wenze All-In)"],
            ["LT / RT", "Umdlalo: nciphisa / khulisa inani lokubheja"],
            ["LB / RB", "Umdlalo: Bheja 1/3 · 1/2 · Pot"],
            ["← / →", "Umdlalo: imodi yokudlala (Mathupha · I-Check/Call ezenzakalelayo · I-Check/Fold ezenzakalelayo)"],
            ["D-pad / LS", "Ukuzulazula: hamba ukusuka entweni eyodwa uye kwenye"],
            ["A / B", "Ukuzulazula: khetha · emuva (njenge-Esc); B ayilokothi yenze Fold"],
            ["X / Y", "Ukuzulazula: ingxoxo (ngekhibhodi yesikrini) · Usizo luka-Ace"],
            ["LB / RB", "Ukuzulazula: iwindi elidlule / elilandelayo (itafula, amaphaneli avuliwe, u-Ace)"],
            ["LT / RT", "Ukuzulazula: ithebhu edlule / elandelayo"],
            ["RS", "Skrola"]],
          note: "Izinhlamvu zilandela ukuhlelwa kwe-Xbox: esilawulini se-PlayStation ✕ = A, ○ = B, □ = X, △ = Y, futhi izinkinobho zesenzo zibonisa izimpawu zesilawuli sakho. Iwindi langempela (izilungiselelo, isiqinisekiso, imenyu yesilawuli) lihlala lishintshela kuKuzulazula uma nje livuliwe. Ukuze ubhale, u-A enkundleni yombhalo uvula ikhibhodi yesilawuli: imisho esheshayo yengxoxo, izinhlamvu nge-D-pad no-A, u-X uyasula, u-Y wengeza isikhala, i-LB ishintsha osonhlamvu abakhulu, i-RB izinombolo nezimpawu, i-Start iyathumela, u-B uyavala. Izilungiselelo: Izinketho ezithuthukisiwe → Isixhumi esibonakalayo → Isilawuli somdlalo." },
        { id: 'remote', t: "Irimothi ye-TV (Android TV)",
          b: ["Ku-Android TV naku-Google TV, irimothi ilawula iklayenti njengesilawuli somdlalo, ngamamodi amabili afanayo. Kumodi yoMdlalo indingilizi ihlala phezu kwezinkinobho zesenzo: yihambise ngemicibisholo bese ucindezela i-OK. Kumodi yoKuzulazula iya yonke indawo. Izivulela yona ku-TV futhi ingaphoqelelwa ku-Izinketho ezithuthukisiwe → Isixhumi esibonakalayo → Isilawuli somdlalo."],
          keys: [
            ["↑ ↓ ← →", "Umdlalo: hamba phezu kwezinkinobho zesenzo (← → kusilayida kushintsha inani) · Ukuzulazula: hamba"],
            ["OK", "Cindezela inkinobho enendingilizi / khetha"],
            ["OK ⏱", "Imenyu: Umdlalo / Ukuzulazula, ingxoxo, ilogi, Usizo luka-Ace, izilungiselelo…"],
            ["↩", "Emuva (njenge-Esc); ayilokothi yenze Fold"],
            ["⏯", "Shintsha phakathi koMdlalo noKuzulazula"],
            ["🔴 🟢 🟡 🔵", "Fold · Check/Call · Bet/Raise · All-In (kumarimothi anazo)"]],
          note: "Uma sekuyithuba lakho, iklayenti libuyela kumodi yoMdlalo indingilizi iphezu kwe-Check/Call. Ukuze ubhale, i-OK enkundleni yombhalo ivula ikhibhodi yesikrini: hamba ngemicibisholo, i-OK ibhala uhlamvu, inkinobho ↵ iyathumela." }
      ]
    }
  ]
};
