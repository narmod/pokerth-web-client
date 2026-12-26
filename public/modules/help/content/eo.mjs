// ── help/content/eo.mjs — Esperanto (Esperanto) help corpus ────────────────────
//
// Same structure as en.mjs (reference): chapters[] → { id, icon, title,
// sections[] }, section = { id, t, b[], list[], keys[[kbd,label]], note }.
// Poker action terms (Fold, Check, Call, Bet, Raise, All-In) and the hand
// names of the rules chapter stay in English, as in the other help corpora.
export const help = {
  chapters: [
    {
      id: "start", icon: "🚀", title: "Unuaj paŝoj",
      sections: [
        { id: "modes",
          t: "Tri manieroj ludi",
          b: [
            "Sur la ensaluta ekrano, elektu kiel vi volas ludi."],
          list: [
            "Interreto — ludu rete ĉe la oficiala servilo pokerth.net. Ensalutu kiel gasto por tuj ludi Normalajn ludojn, aŭ per senpaga konto ĉe pokerth.net (registriĝu ĉe pokerth.net) por Rangigaj ludoj, la rangigoj kaj la babilo.",
            "Loka / trejnado — ludu senkonekte kontraŭ robotoj. Nenio por agordi, funkcias sen konekto kaj malŝlosas trofeojn dum vi progresas.",
            "LAN / Dediĉita servilo — konektiĝu al PokerTH-servilo en via loka reto, en via propra komputilo aŭ en la interreto. Sen konto: simple elektu kromnomon. La servila listo montras la servilojn listigitajn de ĉi tiu retejo, ekzemple publikan demonstran servilon, kaj “Proponi mian servilon” petas aldoni ankaŭ la vian."] },
        { id: "acehelp", t: "Helpo de la Aso",
          b: ["Helpo de la Aso igas la Ason, la maskoton de la retkliento, gvidanto: post kiam vi akceptas, malgranda Aso sidas malsupre dekstre kaj klarigas kio gravas tie, kie vi estas — en la vera aplikaĵo, ĉe la veraj tabloj. Ĝi estas proponata unufoje ĉe la unua lanĉo. La butono “Helpo de la Aso” sur la ensaluta ekrano kaj en la kapaj menuoj malfermas ĝian menuon iam ajn, eĉ kun malŝaltitaj konsiloj: “Pli da helpo” (la tuta helpo, kun serĉo), “Kio estas tio?”, kaj “Ŝalti la konsilojn” aŭ “Malŝalti” (ankaŭ en Altnivelaj opcioj → Asistanto).",
              "En la vestiblo de pokerth.net li montras la rangigan ludon plej proksiman al la komenco kaj proponas aliĝi al ĝi — aŭ krei unu, kiam neniu estas malfermita (ĉiu ludanto kun konto povas; gastoj ludas Normalajn ludojn). Ĉe rangiga tablo atendanta ludantojn, li klarigas la rangigon dum la tablo pleniĝas, kaj poste li diras al vi vian lokon kaj viajn poentojn. Ĉiu konsilo aperas unufoje: “Poste” faldas ĝin en insignon sur la Aso, kaj tuŝeto al li montras ĝin denove. Li neniam parolas dum mano memstare — sed ĉe la tablo vi ankoraŭ povas demandi lin. Tuŝetu lin por malfermi lian menuon: “Pli da helpo” (la tuta helpo, kun serĉo), “Kio estas tio?” — poste tuŝetu ion ajn sur la ekrano kaj li diras al vi, kion ĝi faras; la flava “?” en la angulo de liaj bobeloj faras la saman —, “Konsilo de la ekrano”, “Malŝalti” aŭ “Montri ĉiujn konsilojn denove”."],
          note: "De tempo al tempo, kiam neniu tuŝas la ekranon sur la ensaluta paĝo aŭ en la vestiblo, la Aso ludas mallongan amuzan scenon. Kun Helpo de la Aso ŝaltita, li foriras de sia loko kaj revenas al ĝi, kaj neniam dum konsilo atendas. Kun reduktitaj efektoj aŭ reduktita movo ne estas scenoj, kaj simpla veziko anstataŭas la Ason. Tio, kion vi jam vidis, sekvas vian konton ĉe pokerth.net. (⚙ Altnivelaj opcioj → Asistanto → La petoloj de la Aso: scenoj, dancoj kaj reagoj)" },
        { id: "lan",
          t: "LAN / dediĉita servilo",
          b: [
            "La tria reĝimo konektiĝas al ajna PokerTH-servilo, kiun vi aŭ amiko funkciigas — en hejma reto, ĉe privata VPS, ie ajn. Entajpu la adreson kaj pordon de la servilo, marku TLS se la servilo uzas ĉifritan pordon, kaj ensalutu per kaŝnomo (gasta aliro funkcias se la servilo permesas ĝin). Poste ĉio ĉe la tablo funkcias ĝuste kiel ĉe la oficiala servilo.", "Kiam ĉi tiu retejo listigas LAN-servilojn, elektu unu en la listo Servilo anstataŭ entajpi adreson: verda punkto montras, ke ĝi estas enreta, kun la nombro de ludantoj sur ĝi. Por ke via propra servilo estu listigita, elektu Proponi mian servilon ĉe la fino de la listo, entajpu ĝian adreson kaj pordon, testu la konekton, poste sendu la peton; kiam la administrantoj aprobos ĝin, ĝi aperos en la listo por ĉiuj. La servilo devas esti atingebla el la Interreto. La lasta parto de la formularo estas nur por la administrantoj — via kromnomo, noto kaj kontakto se vi volas, forigita tuj kiam ili decidos; eventa servilo povas havi lastan tagon, post kiu ĝi forlasas la liston per si mem."] },
        { id: "nearby", t: "Ludi proksime (sen interreto)",
          b: ["En LAN-reĝimo, «👥 Ludi proksime» en la listo Servilo ebligas al homoj en la sama ĉambro ludi kune sen interreto kaj sen servilo: unu telefono gastigas, la aliaj aliĝas per la sama Wi-Fi."],
          list: ["Gastiganto: tuŝu «Gastigi ludon», poste «Aldoni ludanton» por ĉiu gasto (kapo aŭ ludmenuo). La gasto skanas vian QR-kodon, en la aplikaĵo aŭ per la fotilo de la telefono; poste vi skanas la kodon sur lia ekrano. «Kunhavigi…» kaj «Kopii ligilon» ankaŭ funkcias.", "Gasto: tuŝu «Aliĝi al ludo», skanu aŭ algluu la kodon de la gastiganto, poste montru vian propran kodon al la gastiganto. Vi alvenas en la vestiblon de la gastiganto: unu tablo samtempe, robotoj povas plenigi la liberajn seĝojn, kaj 📊 montras la poentotabulon de la vespero."],
          note: "Ambaŭ telefonoj bezonas la saman Wi-Fi kaj la saman version de la aplikaĵo; gastaj retoj ofte blokas tion. Se via konekto rompiĝas dum ludo, via seĝo atendas 2 minutojn: reparigu por rehavi ĝin. Se la gastiganto foriras, la ludo finiĝas." },
        { id: "famboard",
          t: "Familia rangolisto",
          b: [
            "Nur ĉe privataj serviloj kaj en LAN-ludoj, la kliento tenas tutvivajn statistikojn por ĉiu kaŝnomo — luditaj kaj gajnitaj manoj kaj ludoj, plej granda gajno, plej bona serio — kaj kunhavigas ilin tra la servilo, por ke ĉiu aparato ĉirkaŭ la tablo vidu la saman rangoliston. Ludoj ĉe pokerth.net neniam estas spurataj tiel, kaj la statistikoj de la trejna reĝimo estas konservataj tute aparte.",
            "En tiuj ludoj, la trofea butono malfermas la rangigan fenestron ĉe ĝia LAN-langeto: ĉiuj ludantoj, ordigeblaj laŭ pluraj kriterioj.", "Ĉiu servilo en la listo de LAN-serviloj havas sian propran rangoliston, nuligatan laŭ la periodo elektita kiam la servilo estis proponita (nur la administrantoj povas ŝanĝi ĝin). La loka servilo kaj mane tajpitaj adresoj kunhavas la ĉefan rangoliston de la retejo."] },
        { id: "language",
          t: "Lingvo",
          b: [
            "La interfaco disponeblas en 83 lingvoj. Ŝanĝu ĝin iam ajn en Altnivelaj opcioj (dentrada menuo) sub Uzantinterfaco. La terminoj de pokeraj agoj (Fold, Check, Call, Bet, Raise, All-In) tradicie restas en la angla, ĝuste kiel en la labortabla kliento."] },
        { id: "pwa",
          t: "Instali kiel aplikaĵon",
          b: [
            "Ĉi tiu kliento estas Progressive Web App: vi povas instali ĝin el la menuo de via retumilo (aŭ per la instala butono en la kaplinio) por akiri plenekranan aplikaĵon kun propra piktogramo. Post instalo ĝi lanĉiĝas tuj kaj la trejna reĝimo funkcias tute senkonekte."],
          list: ["Android (Chrome, Edge, Samsung Internet, Firefox): tuŝetu la instalan butonon en la kaplinio, aŭ malfermu la menuon de la retumilo (⋮ aŭ ≡) kaj elektu “Instali la aplikaĵon” aŭ “Aldoni al hejmekrano”, poste konfirmu.",
            "iPhone / iPad: tuŝetu la butonon Kunhavigi (kvadrato kun sago supren; ĉe novaj iOS-versioj ĝi povas troviĝi en la menuo ⋯), elektu “Aldoni al hejmekrano”, poste “Aldoni”. Safari kapablas tion; novaj iOS-versioj permesas tion ankaŭ el Chrome kaj Edge.",
            "Komputilo: en Chrome aŭ Edge, alklaku la instalan butonon en la kaplinio aŭ la instalan piktogramon dekstre de la adresbreto (aŭ la menuon ⋮ / ⋯ → “Instali”); en Safari ĉe Mac: Dosiero → “Aldoni al Dock”."],
          note: "La Helpo de la Aso montras la paŝojn por via aparato: tuŝetu la Ason → “Instali la aplikaĵon”. La instala butono kaj tiu menuero malaperas kiam vi uzas la instalitan aplikaĵon; de tiam malfermu ĝin per ĝia piktogramo." },
        { id: "platforms",
          t: "Platformoj kaj retumiloj",
          b: [
            "La kliento funkcias en ajna moderna retumilo en ajna sistemo — Windows, macOS, Linux, Android, iOS. Kelkaj funkcioj dependas de pli novaj retumilaj API-oj; kiam API mankas, la funkcio kaŝas sin aŭ klarigas kial anstataŭ rompiĝi. La ĉefaj diferencoj:"],
          list: [
            "Chrome / Edge (labortablo): ĉio funkcias, inkluzive de skribado de la .pdb-protokolo en dosierujon.",
            "Firefox: ĉio krom skribado de la .pdb-protokolo en dosierujon (la API ankoraŭ ne disponeblas).",
            "Safari / iOS: instalado per Kunhavigi → Aldoni al hejmekrano; neniu vibrado; plenekrano limigita ĉe iPhone; la sono komenciĝas post via unua tuŝo.",
            "Android: plena subteno en Chromium-retumiloj, inkluzive de vibrado kaj la konduto de la butono Reen."] },
        { id: "avatar",
          t: "Kaŝnomo kaj avataro",
          b: [
            "Elektu vian kaŝnomon kaj avataron sur la ensaluta ekrano antaŭ ol konektiĝi. Ĉe pokerth.net, via kaŝnomo estas via kontonomo; avataroj estas kunhavigataj kun aliaj ludantoj tra la avatara servilo.",
            "Via avataro estas sendata ĉe konektiĝo, kaj ĉiuj ludantoj vidas la saman. Se vi ŝanĝas ĝin dum konektita, la nova avataro validos ekde via sekva konekto. La inicialo (Aa) ne estas sendata: aliaj ludantoj vidas la defaŭltan avataron."] }
      ]
    },
    {
      id: "rules", icon: "🃏", title: "Pokeraj reguloj",
      sections: [
        { id: "basics",
          t: "Texas Hold’em mallonge",
          b: [
            "PokerTH ludas No-Limit Texas Hold’em. Ĉiu ludanto ricevas du privatajn kartojn (poŝkartojn). Poste kvin komunaj kartoj estas metataj vizaĝe supren en la mezo de la tablo. La plej bona kvinkarta mano el ajna kombinaĵo de viaj du kartoj kaj la kvin komunaj kartoj gajnas la poton."] },
        { id: "blinds",
          t: "Blindoj kaj la butono de la disdonanto",
          b: [
            "Antaŭ ĉiu mano, du devigaj vetoj komencas la poton: la malgranda blindo kaj la granda blindo, metataj de la du ludantoj maldekstre de la butono de la disdonanto. La butono moviĝas unu sidlokon laŭ la horloĝa direkto post ĉiu mano, do ĉiuj pagas la blindojn laŭvice. La blindoj regule altiĝas dum la ludo progresas.",
            "Sur la tablo, la butono kaj la blindoj estas markitaj per diskoj: D (disdonanto), SB (malgranda blindo), BB (granda blindo)."] },
        { id: "streets",
          t: "La kvar vetrondoj",
          list: [
            "Pre-flop — post la disdono de la poŝkartoj, la unua rondo komenciĝas maldekstre de la granda blindo.",
            "Flop — tri komunaj kartoj estas malkaŝitaj, sekvataj de vetrondo.",
            "Turn — kvara komuna karto, poste plia vetrondo.",
            "River — la kvina kaj lasta komuna karto, poste la fina vetrondo."],
          b: [
            "Vetrondo finiĝas kiam ĉiu ludanto ankoraŭ en la mano metis la saman sumon en la poton (aŭ estas all-in)."] },
        { id: "actions",
          t: "Kion vi povas fari dum via vico",
          list: [
            "Fold — rezigni la manon. Viaj kartoj estas forĵetitaj kaj vi ne plu konkuras por la poto.",
            "Check — pasi sen veti. Eblas nur kiam estas nenio por voki.",
            "Call — egaligi la nunan veton.",
            "Bet — malfermi la vetadon kiam neniu ankoraŭ vetis en ĉi tiu strato.",
            "Raise — pliigi ekzistantan veton. La minimuma raise egalas la antaŭan veton aŭ raise.",
            "All-In — meti vian tutan stakon. Vi restas en la mano ĝis la sumo, kiun vi kovris."] },
        { id: "showdown",
          t: "Showdown kaj dividitaj potoj",
          b: [
            "Se post la vetrondo de la river restas pli ol unu ludanto, la kartoj estas malkaŝitaj kaj la plej bona mano gajnas — la gajnanta kombinaĵo estas montrata sub la komunaj kartoj. Kiam ludanto estas all-in por malpli ol la plenaj vetoj, kreiĝas flankaj potoj: ĉiu ludanto povas gajni nur la parton de la poto al kiu li kontribuis. Egalaj manoj dividas la poton.",
            "Ne ĉiuj devas montri: komencante de la ludanto kiu faris la lastan veton aŭ raise, mano estas malkaŝita nur se ĝi batas tion, kio jam estas montrita. Ĉiu, kiu rajtas forĵeti siajn kartojn, tenas ilin kaŝitaj kaj ricevas butonon Montri por tamen malkaŝi ilin."] },
        { id: "hands",
          t: "Rangordo de manoj",
          b: [
            "De la plej malforta al la plej forta:"],
          list: [
            "1. Alta karto — neniu kombinaĵo; decidas la plej alta karto.",
            "2. Paro — du kartoj de sama valoro.",
            "3. Du paroj — du malsamaj paroj.",
            "4. Triopo — tri kartoj de sama valoro.",
            "5. Vico — kvin sinsekvaj kartoj (la Aso kalkuliĝas alta aŭ malalta).",
            "6. Samkoloro — kvin kartoj de sama koloro.",
            "7. Plena domo — triopo plus paro.",
            "8. Kvaropo — kvar kartoj de sama valoro.",
            "9. Samkolora vico — vico tute de sama koloro.",
            "10. Reĝa samkolora vico — de Dek ĝis Aso, ĉio de sama koloro. La plej bona ebla mano."] }
      ]
    },
    {
      id: "game", icon: "🎮", title: "La ludekrano",
      sections: [
        { id: "actionbar",
          t: "La agobreto",
          b: [
            "Kiam estas via vico, la agobreto malsupre ekbrilas kun ĝis kvar butonoj: Fold (ruĝa), Check / Call (blua), Bet / Raise (verda — la emfazita ĉefa ago) kaj All-In (malhelruĝa). La butono Check / Call montras la ĝustan sumon por voki; Bet / Raise montras la sumon, kiun vi estas metonta. Post la river, All-In povas iĝi butono Montri por malkaŝi viajn kartojn."] },
        { id: "betctl",
          t: "Elekti vian veton",
          b: [
            "Agordu la sumon de la raise per la nombra kampo, la ŝovilo aŭ la rapidaj butonoj 1/3 · 1/2 · Poto (frakcioj de la nuna poto). Sumoj estas aŭtomate rondigitaj kaj tenataj inter la minimuma kaj maksimuma laŭleĝa raise. Se vi preferas pensi en grandaj blindoj, opcio montras ĉiujn sumojn en BB anstataŭ ĵetonoj.",
              'Kiam la sumoj montriĝas en grandaj blindoj, vi ankaŭ entajpas vian veton en BB (decimaloj permesataj, ekz. 2,5). Klako sur iu ajn stako ŝanĝas inter BB kaj ĵetonoj. La musrado movas la ŝovilon: duona BB po klako en BB, unu paŝo de la ŝovilo en ĵetonoj.'] },
        { id: "preselect",
          t: "Antaŭelekti agon",
          b: [
            "Antaŭ via vico vi povas prepari agon anticipe: tuŝu butonon kaj ĝi ricevas oran randon kun eta ora punkto. Kiam venas via vico, la ago plenumiĝas tuj. Antaŭelektita Fold aŭtomate iĝas Check kiam check estas senpaga — vi neniam senbezone faras fold. Antaŭelektoj estas restarigitaj je ĉiu nova mano, stratŝanĝo kaj showdown, kaj nuligitaj se la situacio ŝanĝiĝas (ekzemple la sumo por call ŝanĝiĝas)."] },
        { id: "automodes",
          t: "Aŭtomataj reĝimoj",
          b: [
            "La falmenuo apud la agobutonoj proponas tri ludreĝimojn: Permane, Aŭtomata Check/Call kaj Aŭtomata Check/Fold. Aŭtomataj reĝimoj ludas anstataŭ vi ĝis vi reŝanĝas — ajna permana klako sur ago tuj revenigas al Permane."] },
        { id: "readtable",
          t: "Legi la tablon",
          b: [
            "La skatolo de ĉiu ludanto montras la avataron, nomon, stakon kaj nunan veton. La disdonanto kaj la blindoj estas markitaj per diskoj D / SB / BB. Kolora insigno sur la skatolo montras la lastan agon de la ludanto; maldika blua breto retronombras lian pensotempon. La skatolo de la ludanto, kies vico estas, brilas; via propra skatolo ricevas pulsantan oran kadron dum via vico.",
            "La statobreto super la tablo montras la tutan poton, la vetojn de la nuna strato, la fazon (Pre-flop, Flop, Turn, River) kaj la numerojn de ludo kaj mano. La kartoj de ludantoj, kiuj faris fold, estas duontravideblaj; eliminitaj ludantoj estas malheligitaj. Je la fino de mano, fenestro de la gajninto povas resumi kiu gajnis kion — ĝi estas malŝaltebla en la opcioj."] },
        { id: "seatlayout",
          t: "Aranĝo de sidlokoj",
          b: [
            "Kiel reta etendaĵo, la aranĝo de la ludantaj skatoloj elekteblas en Altnivelaj opcioj → Sidlokoj: Aŭtomata sekvas la oficialan klienton (fiksaj lokoj en vertikala orientiĝo, kalkulita elipso en horizontala), aŭ trudi Vertikalan aŭ Horizontalan aranĝon — kaj Propra lasas vin meti ĉiun sidlokon mem: redakta reĝimo malfermiĝas, kie vi trenas ĉiun skatolon ĝuste tien, kien vi volas, kaj la aranĝo estas konservata."] },
        { id: "zoom",
          t: "Tabla zomo (telefonoj)",
          b: [
            "Sur malgrandaj ekranoj, la lupeaj butonoj pligrandigas la tablon (2×) kaj vi povas ŝovi ĝin per la fingro — nur la agobreto restas fiksa; via propra skatolo ankaŭ estas pligrandigita, kaj la vido revenas al ĝi kiam estas via vico. La vido aŭtomate sekvas la aktivan sidlokon kaj malzomas por superrigardo ĉe la showdown. Tio estas malŝaltebla en Altnivelaj opcioj. Dum via vico, se la komunaj kartoj estas ekster la vido, eta kopio de ili aperas supre de la tablo; tuŝu ĝin por iri al la kartoj kaj reen."],
          note: "Sur telefonoj kaj tabulkomputiloj, la propra pinĉa zomo de la retumilo estas defaŭlte blokita, por ke zoma gesto ne okazu hazarde meze de mano; reŝaltu ĝin en Altnivelaj opcioj → Uzantinterfaco se vi deziras." },
        { id: "protections",
          t: "Anti-peek kaj protekto kontraŭ hazarda call",
          b: [
            "Du nedevigaj protektoj: Anti-peek tenas viajn proprajn kartojn kaŝitaj ĝis vi tuŝas ilin (utila kiam iu povus vidi vian ekranon), kaj la protekto kontraŭ hazarda call blokas la butonon Call momente tuj post granda raise, por ke tuŝo celita al pli malgranda call ne hazarde trafu la plialtigitan sumon. Ambaŭ estas en Altnivelaj opcioj."] }
      ]
    },
    {
      id: "info", icon: "📊", title: "La informa panelo",
      sections: [
        { id: "open",
          t: "Malfermi la panelon",
          b: [
            "Dum ludo, la informa panelo malfermiĝas el la kaplinio (aŭ Alt+L / Alt+I) kaj havas tri langetojn: Protokolo, Ŝancoj kaj Statistikoj. Sur telefonoj ĝi flosas super la tablo; sur pli grandaj ekranoj ĝi estas trenebla kaj grandecŝanĝebla fenestro — prenu la tenilon ⣿ por movi ĝin, la randojn por ŝanĝi la grandon. Ĝia pozicio estas memorata."] },
        { id: "log",
          t: "La ludprotokolo",
          b: [
            "La langeto Protokolo registras la tutan ludon manon post mano: blindojn, ĉiun agon kun ĝia sumo, malkaŝitajn kartojn kaj gajnintojn, kolore kodita por rapida legado. Eksporta butono konservas la protokolon kiel dosieron, se vi volas revizii la seancon poste."] },
        { id: "odds",
          t: "Ŝancoj (probabla monitoro)",
          b: [
            "La langeto Ŝancoj montras, por via nuna mano, la vivan probablon fini kun ĉiu el la 10 kategorioj de manoj — de Alta karto ĝis Reĝa samkolora vico — ĉiu kun sia piktogramo, procento kaj breto. La montrado griziĝas kiam vi faris fold. Ĝi uzas nur viajn proprajn kartojn kaj la komunajn kartojn: ĝi vidas nenion, kion viaj kontraŭuloj ne montris."] },
        { id: "journal",
          t: "Manprotokoloj kaj la fenestro Protokoloj",
          b: [
            "Krom la viva protokolo, ĉiu mano, kiun vi ludas, estas registrata loke en via retumilo, en la sama formato kiel la .pdb-protokolaj dosieroj de la oficiala kliento. La fenestro Protokoloj (Altnivelaj opcioj → Protokolaj mesaĝoj → Administri protokolojn…) listigas viajn seancojn kaj lasas vin labori kun ili: antaŭrigardi seancon kun serĉo kaj emfazo, filtri laŭ ludo, eksporti kiel HTML aŭ plata teksto, konservi la krudan .pdb-dosieron, aŭ importi .pdb registritan de la labortabla kliento. Seancoj forigeblas unuope aŭ ĉiuj samtempe (kun konfirmo), kaj aŭtomata konserva agordo povas teni nur la lastajn 7, 30, 90, 180 aŭ 365 tagojn. Protokoloj, kiujn vi mem importis, neniam estas aŭtomate forigitaj. Dua agordo limigas la nombron de konservataj seancoj, kaj la kolumno de la listo larĝigeblas per trenado.",
            "Por forigi plurajn seancojn samtempe, la butono Elekti… transformas la liston en markobutonojn: marku tiujn, kiujn vi volas forigi, kaj Forigi forprenas la tutan aron post unu konfirmo. Ĉe komputilo vi ankaŭ povas fari Ctrl (⌘) + klakon por aldoni seancojn unuope, aŭ Shift + klakon por preni tutan intervalon.",
            "La butono Analizi faras manan analizon de seanco kaj povas sendi protokolon al la analiza servo de pokerth.net. Ĉio restas en via aparato krom se vi eksplicite eksportas aŭ alŝutas."] },
        { id: "logopts",
          t: "Protokolaj opcioj",
          b: [
            "En Altnivelaj opcioj → Protokolaj mesaĝoj vi povas ŝalti aŭ malŝalti protokoladon kaj elekti la skriban intervalon, kun la samaj tri agordoj kiel la labortabla kliento: post ĉiu ago, post ĉiu mano (defaŭlte) aŭ post ĉiu ludo. Alia opcio skribas la .pdb-dosieron en dosierujon de via elekto kaj ĝisdatigas ĝin je tiu intervalo, kaj ankoraŭfoje kiam vi forlasas la paĝon, por ke alia ilo povu sekvi la ludon vive."],
          note: "Skribado en lokan dosierujon postulas la File System Access API: nur labortablaj Chrome, Edge kaj Opera. Aliloke la opcio klarigas kial, kaj permana eksporto el la fenestro Protokoloj restas disponebla. La retumilo povas nur anstataŭigi la dosieron, neniam aldoni al ĝi, do ilo leganta la .pdb devas remalfermi ĝin post ĉiu ŝanĝo." },
        { id: "assist",
          t: "Asistanto (forto de la mano)",
          b: [
            "Supre de la langeto Ŝancoj, la asistanta rubando legas vian manon por vi. Antaŭ la flop ĝi nomas vian komencan manon kaj taksas ĝin per steloj; ekde la flop ĝi montras vian nunan plej bonan kombinaĵon kaj, post mallonga simulado, vian taksitan ŝancon gajni la manon en procentoj, kun kolora mezurilo de ruĝa (malforta) ĝis verda (forta). Kiel la probabla monitoro, ĝi uzas nur informojn, kiujn vi povas vidi.",
            "Du montrostiloj disponeblas en Altnivelaj opcioj → Sidlokoj: Segmentoj (dek blokoj) aŭ klasika progresbreto. La tuta asistanta funkcio estas malŝaltebla en Altnivelaj opcioj → Asistanto.",
            "Ĉe pokerth.net (kiel gasto aŭ per konto) la asistanto ne disponeblas, por ke ĉiu ludanto havu la samajn informojn, kiel en la labortabla kliento. Ĝi restas disponebla dum trejnado kaj ĉe LAN / dediĉitaj serviloj, krom ĉe rangigaj tabloj. La probabla monitoro sube restas disponebla."] },
        { id: "assistwin",
          t: "La asistanto kiel flosanta fenestraĵo",
          b: [
            "La asistanta bloko povas esti malkroĉita de la panelo en sian propran etan fenestron, ĉiam supre: uzu la malkroĉan butonon sur la bloko, poste movu kaj grandecŝanĝu ĝin ie ajn super la tablo — oportune por sekvi la forton de via mano sen malfermi la tutan panelon. La alkroĉa butono redonas ĝin al la langeto Ŝancoj, kaj ĝia pozicio estas memorata. Ene de la panelo, trena tenilo inter la Asistanto kaj la probabloj lasas vin dividi la spacon inter ambaŭ."] },
        { id: "stats",
          t: "Statistikoj",
          b: [
            "La langeto Statistikoj spuras vian seancon: luditajn manojn, viditajn flopojn, showdown-ojn, venkoprocentojn kaj pli. La spurado de statistikoj estas malŝaltebla en Altnivelaj opcioj."] },
        { id: "hud",
          t: "Statistika HUD ĉe la sidlokoj",
          b: [
            "La HUD alkroĉas etan statistikan skatolon apud la sidloko de ĉiu ludanto, konstruitan el la manoj registritaj en viaj protokoloj: la nombro de observitaj manoj, poste VPIP (kiom ofte li libervole metas monon antaŭ la flop), PFR (raise-oj antaŭ la flop) kaj AF (agresema faktoro), kolore koditaj de pasiva al agresema. Sub ili, insigno resumas la ludanton per simplaj vortoj — Streta-pasiva, Malstreta-agresema ktp. — apud eta ciferplato, kies lumigita kvarono legiĝas de maldekstre dekstren de streta al malstreta, kaj de malsupre supren de pasiva al agresema. La insigno montriĝas ekde la unua mano sed restas malheligita ĝis 25 manoj, poste ĝi iĝas fidinda. Tuŝu la skatolon por detala fenestro kun la plena aro da ciferoj (3-bet, continuation bet, fold al 3-bet, ŝtelprovoj, procentoj de showdown…), kaj trenu la skatolon se ĝi kovras ion.",
            "La HUD scias nur tion, kion vi vidis ĉe viaj propraj tabloj — ĝi legas viajn lokajn manprotokolojn, do protokolado devas esti ŝaltita, kaj la ciferoj iĝas signifaj post sufiĉe da manoj. Malŝaltita defaŭlte: ŝaltu ĝin en Altnivelaj opcioj → Asistanto."] },
        { id: "handsbtn",
          t: "Superrigardo de la manoj",
          b: [
            "La piktogramo de pokeraj manoj sur la tablotuko malfermas rapidan superrigardon de la 10 manoj iam ajn — oportune dum lernado. Ĝi estas kaŝebla en Altnivelaj opcioj."] }
      ]
    },
    {
      id: "chat", icon: "💬", title: "Babilado kaj socio",
      sections: [
        { id: "panels",
          t: "Hala babilejo kaj ludbabilejo",
          b: [
            "Estas babilejo en la halo kaj alia ĉe la tablo. Sur telefonoj la ludbabilejo flosas super la tablo; sur pli grandaj ekranoj ĝi estas trenebla kaj grandecŝanĝebla fenestro. Insigno sur la babila butono nombras nelegitajn mesaĝojn.", "Tuŝu kromnomon en la babilejo por malfermi la ludantan karton; dekstra klako aŭ longa premo malfermas menuon: privata mesaĝo, citi (skribas “Nomo: ” en la kampo), ignori, noto… Malŝaltebla en Altnivelaj agordoj → Babilejo.",
            "En la halo sono aŭdiĝas nur kiam mesaĝo enhavas vian kromnomon, aŭ ĉe privata mesaĝo. La sonorilo 🔔 supre de la babilejo malŝaltas ĝin."] },
        { id: "typing",
          t: "Tajpaj helpiloj",
          list: [
            "Tab kompletigas kaŝnomon — premu Tab denove por trairi la kongruojn.",
            "↑ / ↓ foliumas vian propran mesaĝhistorion.",
            "La emoĝia butono malfermas plenan elektilon; tajpi : ankaŭ proponas emociulojn dum vi tajpas."] },
        { id: "emotes",
          t: "Emociuloj kaj ridetoj",
          b: [
            "La babilejo konvertas mallongajn emociulajn kodojn ĝuste kiel la oficiala labortabla kliento: tajpu nomon inter du dupunktoj kaj ĝi iĝas emoĝio — :sunny: → ☀, :+1: → 👍, :joy: → 😂, :four_leaf_clover: → 🍀… pli ol 1 900 kodoj estas subtenataj (la plena aro de GitHub). Klasikaj tekstaj ridetoj ankaŭ estas konvertataj: :-) ;) :D xD :P <3 kaj ĉirkaŭ okdek aliaj.",
            "Tajpi : malfermas proponan fenestron, kiu kompletigas la kodon dum vi tajpas (↑/↓ por elekti, Tab aŭ Enter por akcepti). La konvertado de emoĝioj estas tute malŝaltebla en Altnivelaj opcioj → Babilado."] },
        { id: "commands",
          t: "Babilaj komandoj",
          b: [
            "La babilejo komprenas oblikvajn komandojn. Du estas videblaj por aliaj:"],
          keys: [
            ["/me <text>", "Aga mesaĝo, montrata kiel “* vianomo teksto”"],
            ["/emoji <emoji>", "Ludas emoĝian reagon (tion, kion sendas la reagelektilo)"]] },
        { id: "diagcmds",
          t: "Diagnozaj komandoj",
          b: [
            "Ĉio alia estas loka: la respondoj estas montrataj nur al vi kaj nenio estas sendata al la tablo. Tajpu /help por listigi ilin ĉiujn. La plej utilaj:"],
          keys: [
            ["/help", "Listigi ĉiujn komandojn"],
            ["/update", "Kontroli ĉu estas nova versio kaj refreŝigi"],
            ["/lang <code>", "Ŝanĝi la lingvon (ekz. /lang fr)"],
            ["/sound on|off", "Ŝalti/malŝalti ludsonojn"],
            ["/zoom", "Ŝalti/malŝalti la tablan lupeon"],
            ["/clear", "Vakigi la babilejon loke"],
            ["/table", "Informoj pri la nuna ludo (blindoj, ludantoj, stakoj)"],
            ["/diag · /netdbg · /fps", "Diagnozo de klienta stato, reto kaj kadrofrekvenco"],
            ["/carddbg · /msglog · /audiodbg · /storage · /logdump · /seatdbg", "Altnivela sencimigo (kartoj, protokolo, sono, memoro, sidlokoj)"],
            ["/copy", "Kopii la respondon de la lasta komando al la tondujo"]] },
        { id: "privatemsg",
          t: "Privataj mesaĝoj",
          b: [
            "Skribu al unu ludanto sen ke la tuta halo legu. La koverto apud nomo en la ludantlisto malfermas konversacion kun tiu persono; la koverto en la kaplinio de la halo remalfermas la lastan. Konversacioj estas konservataj en ĉi tiu aparato kaj ankoraŭ estas tie kiam vi revenas, do konversacio daŭrigita tagojn poste portas sian historion — la ruĝa nombro sur la koverto montras kion vi ankoraŭ ne legis, kaj la rubujo en la titolo de la fenestro definitive forigas konversacion."],
          keys: [
            ["/msg <nickname> <text>", "Sendi privatan mesaĝon el la hala babilejo"],
            ["/msg \"<nickname with spaces>\" <text>", "Same, kiam la kaŝnomo enhavas spacetojn"]],
          note: "Mesaĝoj estas limigitaj al 128 signoj. La servilo ne liveras privatan mesaĝon al ludanto sidanta ĉe tablo kun okazanta ludo, kaj la historio estas konservata nur en ĉi tiu retumilo — ĝi ne sekvas vin al alia aparato." },
        { id: "reactions",
          t: "Emoĝiaj reagoj",
          b: [
            "La reaga butono malfermas elektilon de 30 animaciaj reagoj (🎉, 😂, 😱, 🔥…), kiuj ludiĝas kun efekto super via sidloko, videblaj por ĉiuj ĉe la tablo — inkluzive de ludantoj en la labortabla kliento. Reagoj estas tute malŝalteblaj en Altnivelaj opcioj."] },
        { id: "translate",
          t: "Kompreni ĉiujn",
          b: [
            "Kiam la babila tradukado estas ŝaltita, traduka butono aperas sur la linio sub via montrilo — aŭ, sur tuŝekrano, sur la linio kiun vi tuŝis — kaj montras tiun mesaĝon en via lingvo per la enkonstruita tradukilo de la retumilo. Ĝi povas esti montrata konstante sur ĉiu linio en Altnivelaj opcioj → Babilado, kie ankaŭ troviĝas ŝpruchelpilo klariganta oftajn tablajn mallongigojn (gg, nh, utg…)."],
          note: "La tradukado uzas la servon Google Translate kaj funkcias en ĉiu retumilo — necesas nur interreta konekto. Mesaĝo estas sendata al la traduka servo nur kiam vi tuŝas ĝian tradukan butonon, neniam aŭtomate." },
        { id: "social",
          t: "Ludantoj: profilo, invito, ignoro",
          b: [
            "Tuŝu ajnan ludanton — ĉe la tablo aŭ en la hala listo — por malfermi lian karton: profilo kaj statistikoj, inviti al via ludo, aŭ ignori (liaj babilaj mesaĝoj estas kaŝitaj; ignoro estas malfarebla iam ajn). Konfirmo antaŭ invito/ignoro ŝalteblas en la opcioj."] }
      ]
    },
    {
      id: "lobby", icon: "🏛️", title: "Halo kaj ludoj",
      sections: [
        { id: "list",
          t: "La ludlisto",
          b: [
            "La halo listigas ĉiujn tablojn ĉe la servilo. Ĉiu ero montras la nombron de ludantoj, la ludtipon, seruron kiam pasvorto aŭ invito necesas, kaj statusan insignon: “Atendante” (verda — la ludo ne komenciĝis, vi povas aliĝi se sidloko estas libera), “Okazanta” (varma koloro — spektebla vive kiam spektantoj estas permesitaj) kaj “Fermita” (malheligita). Plena tablo simple montras la plenan nombron, ekz. 10/10; la koloroj de la insignoj sekvas la aktivan etoson.",
            "La filtra falmenuo mallarĝigas la liston ĝuste kiel la labortabla kliento, ĉiu elekto pli strikta ol la antaŭa: nur malfermitaj ludoj → kaŝi ankaŭ plenajn tablojn → poste nur neprivataj, nur privataj aŭ nur rangigaj ludoj. Via elekto estas memorata. La serĉkampo trovas ludon laŭ nomo, kaj la ludanta insigno malfermas serĉeblan kaj ordigeblan liston de ĉiuj enretaj."] },
        { id: "join",
          t: "Aliĝi kaj spekti",
          b: [
            "Elektu malfermitan ludon kaj aliĝu — seruro signifas, ke pasvorto necesas. Okazantaj ludoj, kiuj permesas spektantojn, estas spekteblaj vive: vi vidas la tablon kaj la babilejon, sed la poŝkartoj restas kaŝitaj kaj vi ne povas agi."] },
        { id: "gameinfo",
          t: "Informoj pri la ludo",
          b: [
            "Antaŭ aliĝo, la informkarto de la ludo montras ĉion, kio difinas la tablon: la ludtipon, la blindojn kaj kiel ili altiĝas (duobligo aŭ permana listo), la komencan monon, la tempolimon por ago, la paŭzon inter manoj kaj kiu jam sidas."] },
        { id: "create",
          t: "Krei ludon",
          b: [
            "Kreu vian propran tablon: nomo, nombro de ludantoj, komenca mono, unua malgranda blindo kaj plialtiga plano, tempolimo por ago kaj ĉu spektantoj estas permesitaj. Estas kvar ludtipoj: Normala (iu ajn), nur registritaj ludantoj, nur per invito kaj Ranking (kalkuliĝas en la oficiala rangigo — pasvorto tie ne estas permesita). Viaj preferataj agordoj estas konserveblaj kaj reŝargeblaj."] },
        { id: "invites",
          t: "Invitoj",
          b: [
            "Ludantoj povas inviti vin al sia tablo; vi ricevas sciigon, kiun vi povas akcepti aŭ rifuzi. Esti invitita estas la sola maniero eniri ludon nur per invito."] }
      ]
    },
    {
      id: "pthnet", icon: "🌐", title: "pokerth.net",
      sections: [
        { id: "account",
          t: "Via konto",
          b: [
            "La oficiala interreta servilo estas pokerth.net. Ludi tie postulas senpagan konton ĉe pokerth.net — registriĝu en la retejo, poste ensalutu ĉi tie per la sama kaŝnomo kaj pasvorto. Ĉi tiu retkliento konektiĝas al la sama servilo kiel la labortabla kliento: samaj kontoj, samaj tabloj, sama rangigo, kaj vi povas sidi ĉe la sama tablo kun labortablaj ludantoj."] },
        { id: "ranked",
          t: "Rangigaj ludoj kaj sezonoj",
          b: [
            "Ludoj de la tipo Ranking kalkuliĝas en la oficiala sezona rangigo. Via profilo en la aplikaĵo montras kiam vi aliĝis, vian Lokon, Poentaron, mezumon kaj luditajn ludojn en la nuna sezono, plus viajn lastajn rezultojn. Normalaj (nerangigaj) ludoj estas nur por amuzo kaj ŝanĝas nenion.",
            "Ĉiu ludanto kun konto ĉe pokerth.net povas krei Ranking-tablon; gastoj povas nek aliĝi al rangigaj ludoj nek krei tiajn kaj ludas nur Normalajn ludojn. Ranking-tablo havas 10 lokojn, neniun pasvorton kaj ekas aŭtomate tuj kiam ĝi pleniĝas. Ĝi uzas la ŝablonon Ranking, la formaton “5/5”: 5 sekundoj por agi, 5 sekundoj inter manoj, 10 000 ĵetonoj kaj malgranda blindo de 50, kiu duobliĝas ĉiujn 11 manojn — rapide kaj same por ĉiuj, do la ludoj restas mallongaj kaj kompareblaj dum la tuta sezono."] },
        { id: "rankhow",
          t: "Kiel la rangigo estas kalkulata",
          b: [
            "En ĉiu rangiga ludo, la loko en kiu vi finas donas poentojn: 15 por la unua, poste 9, 6, 4, 3, 2 kaj 1 ĝis la sepa; de la oka ĝis la deka ricevas nenion. Tiel unu tablo disdonas entute 40 poentojn.",
            "Via Poentaro ne estas la sumo de tiuj poentoj, sed via mezumo por ludo, moderigita per faktoro kiu kreskas kun la nombro de luditaj ludoj: kelkaj bonaj rezultoj ne sufiĉas por stariĝi supre, necesas ankaŭ reguleco — ju pli vi ludas, des pli via Poentaro alproksimiĝas al via vera mezumo. Sezonoj daŭras trimonaton: ĉe la ŝanĝo ĉio estas arkivita kaj la nombriloj rekomencas de nulo, dum pasintaj sezonoj restas alireblaj. En la ludo, la podia butono montras la sezonan rangigon de la ludantoj ĉe via tablo."],
          note: "La poentoskalo kaj la preciza formulo estas difinitaj de la rangiga servilo de pokerth.net kaj povas ŝanĝiĝi; la paĝoj de la retejo estas la referenco." },
        { id: "rankings",
          t: "Rangigaj paĝoj",
          b: [
            "La rangiga ero malfermas la oficialan rangigon de PokerTH, serĉeblan laŭ ludanto, kune kun la komunumaj rangigoj (BBC, WEC). Se rangigoj ne interesas vin, la ero estas kaŝebla en Altnivelaj opcioj → Komunumo."] },
        { id: "cups",
          t: "Komunumaj pokaloj: BBC kaj We Cup",
          b: [
            "Du komunumoj organizas siajn proprajn konkursojn ĉe pokerth.net, ĉiu kun sia retejo kaj rangigo. Best Brainies Cup (BBC) estas ŝtupa turniro naskita en 2013: vi progresas de Step 1 ĝis Step 4, kaj nova sezono komenciĝas post ĉiu Step 4-ludo, kiam la pokalo estas transdonita. We Cup (WeC) havas sian propran, multe pli disvastigitan skalon — 75 poentoj por la unua loko, poste 45, 30, 20… — kaj ĝia poentaro normaligas vian mezumon laŭ la nombro de ludoj, kiujn vi ludis kompare kun aliaj membroj.",
            "Ambaŭ rangigoj malfermiĝas el la trofea butono, apud la rangigo de PokerTH. La tablaj agordoj de ĉi tiuj konkursoj venas kiel ŝablonoj dum kreado de ludo (BBC Step 1 ĝis 4, WEC, WEC Monthly Final kaj WEC Grand Final), por ke vi povu trejni en la samaj kondiĉoj. Nur la pokalaj administrantoj kreas la oficialajn ludojn: ludantoj aliĝas en la retejo de la pokalo aŭ en ĝia forumfadeno, kaj la ĉiutaga WEC-ludo je 22:00 (laŭ servila horo) ne bezonas aliĝon. La ŝablonoj estas nur por trejnado kaj ne kreas veran pokalan ludon."],
          note: "Ĉi tiu enhavo estas kaŝebla per unu klako en Altnivelaj opcioj → Komunumo, se la pokaloj ne interesas vin." },
        { id: "bbc", t: "La BBC (Best Brainies Cup)",
          b: ["La BBC estas turniro en kvar ŝtupoj, kondukata de sia propra komunumo ĉe pokerth.net ekde 2013. Vi supreniras per biletoj: en Step 1 la unuaj du ludantoj gajnas bileton por Step 2; en Step 2 kaj Step 3 la unuaj du supreniras unu ŝtupon kaj la tria konservas la bileton. Step 4 estas la finalo: la pokalo estas transdonita, la sezono finiĝas kaj nova komenciĝas — la biletoj tiam estas nuligitaj. La sezonan venkinton kronas la sezona rangigo.",
              "Ludoj okazas ĉiutage je 19:30, 21:30, 23:15 kaj 01:00, laŭ Berlina tempo (CET/CEST). Nur la BBC-administrantoj malfermas la tablojn kaj invitas la ludantojn: se neniu administranto disponeblas, la ludo ne okazas. Ludo bezonas 10 ludantojn (Step 4 validas ankaŭ kun 9, se 10 estis aliĝintaj). Step 4 estas fiksita tuj kiam 10 ludantoj havas bileton por Step 4: la unuan vendredon je 19:30 almenaŭ 10 tagojn poste; se aliĝis malpli ol 10, ĝi translokiĝas 8 tagojn poste al la sekva BBC-horo, ĝis 10 ludantoj aliĝos.",
              "Aliĝu en la BBC-retejo — aŭ per “Aliĝi al la BBC” en la langeto Eventoj de la forumaj novaĵoj — ĝis 20 minutoj antaŭ la komenco. Amiko aŭ administranto povas aliĝigi vin, sed vi restas respondeca pri ludi aŭ malaliĝi. Se vi ne povas ludi ludon de Step 2, 3 aŭ 4, malaliĝu (aŭ demandu en la BBC Shoutbox) almenaŭ 20 minutojn antaŭ la komenco, alie vi normale perdas la bileton. Unu PokerTH-konto por ludanto; oni atendas, ke vi ludis almenaŭ 10 rangigajn ludojn de PokerTH kun deca rezulto — la administrantoj decidas.",
              "La sezona rangigo kalkulas poentojn laŭ loko: en Step 1, 10 poentoj por la unua ĝis 1 por la deka; Step 2 duobligas ilin (20 ĝis 2), Step 3 triobligas ilin (30 ĝis 3) kaj Step 4 kvarobligas ilin (40 ĝis 4). Via Poentaro estas viaj poentoj por ludo multobligitaj per koeficiento, kiu kreskas kun la nombro de luditaj ludoj: 1 post unu ludo, 2 post du, 3 post kvar, 4 post ok, 5 post dek ses. Ofte ludi donas malgrandan bonuson, sed alta Poentaro ankoraŭ postulas bonajn rezultojn.",
              "Rigardu la ludan babilejon dum la unuaj minutoj: se la ludo devas rekomenci, sekvu la instrukciojn de la administranto. Se vi perdas la konekton tuj post la komenco, diru tion en la BBC Shoutbox. La tabla administranto raportas la rezulton; se li foriras antaŭ la fino, ludanto povas afiŝi la rezulton en la Shoutbox kun la ligilo de la protokola analizo (en ĉi tiu kliento: fenestro Protokoloj → “Analizi ĉe pokerth.net”)."],
          note: "Estu afabla kaj respektema. Multoblaj kontoj kaj manipulitaj aliĝoj ne estas toleritaj; se vi kunhavas Interretan konekton kun alia ludanto, diru tion al administranto antaŭ ol ludi. La BBC-retejo kaj ĝia ludanta manlibro estas la referenco: la reguloj povas ŝanĝiĝi." },
        { id: "wec", t: "La We Cup (WeC)",
          b: ["La We Cup (WeC, ankaŭ skribata WEC) estas komunuma pokalo, kiun ĉe pokerth.net kondukas ĝiaj propraj administrantoj, kun propra retejo kaj rangigo. Nur la WeC-administrantoj kreas ĝiajn ludojn: la ĉiutaga ludo je 22:00 (laŭ servila horo) ne bezonas aliĝon. La monata rangigo kondukas al Monthly Final, kaj la jaro finiĝas per Grand Final.",
              "Por partopreni vi bezonas almenaŭ 300 rangigajn ludojn, almenaŭ 60 % da kunigitaj 1-a ĝis 4-a lokoj en la All-Time-rangigo montrata en via profilo, kaj du finitajn sezonojn. Por veteranoj — pli ol 500 ludoj kaj kvar pasintaj sezonoj — la mezuro estas mezumo de 5,75 dum la lastaj 300 ludoj: pezita mezumo de la nuna sezono kaj la tri antaŭaj, en kiu la mezumo de ĉiu sezono kalkuliĝas laŭ la nombro de ludoj luditaj en ĝi.",
              "Monthly Finals: ekde 2019, unu fina tablo kun 10 ludantoj. La unuaj 10 de la monata rangigo kvalifikiĝas, kun tri anstataŭantoj. La tablo malfermiĝas ĝis 22:00 kaj la kvalifikitaj ludantoj ĉeestantaj en la vestiblo estas invitataj; kiam ĉiuj 10 ĉeestas, ĝi tuj komenciĝas, alie la administrantoj atendas ĝis 22:05, poste invitas la 11-an, 12-an kaj 13-an. Agordoj: 10 000 ĵetonoj, malgranda blindo 50, blindoj duobligataj ĉiujn 25 manojn, 15 s por agi, 7 s da prokrasto.",
              "Grand Final: komence de la sekva jaro, inter la venkintoj de la Monthly Finals kaj la unuaj 10 de la jara WeC-rangigo, kiuj ne venkis en Monthly Final; la kvalifikitaj ludantoj estas informataj per privata mesaĝo post la decembra finalo. Duonfinaloj ĉe du tabloj decidas la 10 finalistojn. Agordoj: 10 000 ĵetonoj, malgranda blindo 50, blindoj duobligataj ĉiujn 35 manojn, 25 s por agi, 7 s da prokrasto. La ŝablonoj WEC, WEC Monthly Final kaj WEC Grand Final kopias ĉi tiujn agordojn por trejnado."],
          note: "Unu konto por ludanto: por ŝanĝi konton, petu la WeC-Administracion. Insultoj, ĉikanado kaj trompado ne estas toleritaj, kaj la WeC-Administracio traktas ĉian miskonduton. La WeC-retejo kaj ĝia forumfadeno estas la referenco: la reguloj povas ŝanĝiĝi." },
        { id: "forumcups",
          t: "Forumaj pokaloj kaj eventoj",
          b: [
            "La forumo de pokerth.net ankaŭ gastigas la Monthly Cup — monatan serion, en kiu ludantoj estas disdividitaj inter tabloj Gold, Silver kaj Bronze antaŭ ol la ĉampiono de la monato estas decidita — plus unufojajn specialajn pokalojn dum la jaro.",
            "Aliĝoj, horaroj, tablaj agordoj kaj rezultoj estas publikigataj en la forumo, kaj la ludoj okazas ĉe la oficiala servilo kiel ĉiuj aliaj. Konto ĉe pokerth.net sufiĉas por sekvi la rezultojn; partopreno en pokalo okazas tra la koncerna forumfadeno. Ludantoj povas ankaŭ aliĝi al la Monthly Cup rekte en ĝia retejo, monthlycup.pokerth.net."] },
        { id: "forumnews",
          t: "Forumaj novaĵoj en la halo",
          b: [
            "La gazeta butono en la kaplinio de la halo malfermas la lastajn afiŝojn de la forumo de pokerth.net, unu ero por ĉiu temo, ĉiu forumo en sia propra koloro. Insigno sur la butono nombras nelegitajn afiŝojn; malfermi afiŝon (en nova langeto) markas ĝin legita, kaj “Marki ĉion legita” vakigas ĉion samtempe.",
            "Tio estas reta aldonaĵo: la butono estas kaŝebla en Altnivelaj opcioj (“Forumbutono en la kaplinio de la halo”).",
            "La langeto “Eventoj” montras la venontajn BBC-ludojn, la ĉiutagan WEC-ludon kaj la sekvan Monthly Cup kun la nombro de aliĝintaj ludantoj, kaj la lastajn venkintojn de BBC, WEC kaj Monthly Cup. La horoj estas laŭ via loka horo; nur la piktogramo ↗ malfermas la komunuman retejon. La opcio “Montri komunuman enhavon (BBC / WEC)” kaŝas ĉi tiun langeton.",
            "Venontaj ludoj estas grupigitaj laŭ vesperoj. Tuŝu eventon por elekti ĝin: la butono malsupre sekvas ĝin (aliĝo al la BBC aŭ al la Monthly Cup; la ĉiutaga WEC-ludo je 22:00 laŭ servila horo ne bezonas aliĝon). BBC-ludo kun aliĝoj ankaŭ malfaldiĝas por montri, kiu aliĝis, BBC-administrantoj ore."] },
        { id: "avatars",
          t: "Avataroj kaj flagoj",
          b: [
            "Ĉe pokerth.net via avataro estas disdonata al aliaj ludantoj tra la avatara servilo, kaj eta landa flago povas esti montrata sur la ludantaj skatoloj. Ambaŭ estas nedevigaj kaj agordeblaj en la opcioj.", "Por montri vian propran flagon: www.pokerth.net → User Control Panel → Profile → Edit profile → Country → Submit. Ĝi aperos ĉe via venonta ensaluto. Gastoj ne havas flagon."] }
      ]
    },
    {
      id: "offline", icon: "🏋️", title: "Trejna reĝimo",
      sections: [
        { id: "what",
          t: "Kio ĝi estas",
          b: [
            "La reĝimo Loka / trejnado estas plena ludo kontraŭ komputilaj kontraŭuloj: sen konekto, sen konto, nenio en risko. Post instalo de la aplikaĵo (aŭ eĉ post unu vizito), ĝi funkcias tute senkonekte — perfekta por lerni la ludon, testi la interfacon aŭ pasigi tempon en aviadila reĝimo."] },
        { id: "setup",
          t: "Prepari ludon",
          b: [
            "Elektu la nombron de kontraŭuloj, la komencan monon, la blindojn kaj plialtigan planon, kaj la rapidon de la ludo. La kunmeto kaj malfacileco de la robotoj estas alĝustigeblaj en Altnivelaj opcioj → Loka ludo — de mildaj kontraŭuloj ĝis pli malmola, miksita tablo."] },
        { id: "trophies",
          t: "Trofeoj",
          b: [
            "La trejna reĝimo havas sian propran progreson: 28 trofeoj en ses kategorioj (progreso, lerteco, stilo, formatoj, amuzo kaj unu sekreta) malŝlosiĝas dum vi ludas — luditaj manoj, gajnitaj ludoj, grandaj blufoj, specialaj manoj kaj pli. Via trofea progreso akumuliĝas kaj kunfandiĝas inter aparatoj kiam la sinkronigo de kontaj agordoj estas aktiva.", "Gajnu sufiĉe da ili, kaj kvara reĝimo aperos sur la ensaluta ekrano: la Minilúdoj. Ĝiaj ludoj poste malfermiĝas unu post la alia, dum vi gajnas pliajn trofeojn — kiu venos poste restas mistero ĝis ĝi malfermiĝos.", "Se la servilo ŝaltis la Halo de Famo de la miniludoj (🏆), viaj plej bonaj poentaroj povas aperi tie videblaj por ĉiuj ludantoj — nur se vi konsentas. Elektu Demandi min, Ĉiam aŭ Neniam en Altnivelaj opcioj › Komunumo; « Forigi miajn poentarojn » en la 🏆-tabelo reprenas ĉiujn.", "Ĉiuj tabeloj, ludo post ludo, troviĝas ankaŭ en Rangigo › Minilúdoj."] },
        { id: 'rivals', t: 'Rivaloj',
          b: ['Ĉiu trejna roboto havas sian propran portreton. Tridek portas la rolulojn de la avatara studio; la aliaj 25 estas rivaloj, kies vizaĝon vi povas gajni. Elĵetu rivalon mem por gajni ĝin; ĉiu ludstilo havas ankaŭ estron (👑), gajnatan per venko ĉe tablo, kie ĝi sidas. Gajnitaj vizaĝoj aperas en la avatara studio sub Krei › Roluloj › Rivaloj, pretaj por uzo kaj adapto.', 'Kun konto, gajnitaj vizaĝoj sekvas vin en ĉiu aparato, kiel la trofeoj; ankaŭ la sekurkopia dosiero konservas ilin.'] },
        { id: "learn",
          t: "Bona loko por lerni",
          b: [
            "Ĉio el la aliaj ĉapitroj funkcias ankaŭ ĉi tie: la probabla monitoro, la asistanta montrado, antaŭelekto, fulmoklavoj. La trejna reĝimo estas la plej bona loko por provi ilin sen premo antaŭ ol iri al pokerth.net."] }
      ]
    },
    {
      id: "style", icon: "🎨", title: "Stilo kaj sono",
      sections: [
        { id: "themes",
          t: "Etosoj",
          b: [
            "La kategorio Stilo en la Altnivelaj opcioj ŝanĝas la aspekton de la tuta kliento. Ŝablonoj agordas ĉion per unu tuŝo (klasika verda kazino, oficiala aspekto de PokerTH…); sub ili apartaj aksoj lasas vin fajnagordi la kolorpaletron, la tablotukon kaj la kartvizaĝojn aparte — ŝanĝu ajnan akson kaj via miksaĵo iĝas propra etoso. Malhela, hela aŭ aŭtomata reĝimo estas elektata en Uzantinterfaco, kaj viaj elektoj validas tuj, sur ĉiu ekrano, kaj estas memorataj."] },
        { id: "tablelook",
          t: "Tabloj, kartaroj, sidlokoj",
          b: [
            "Krom la etoso, pluraj elementoj estas ŝanĝeblaj sendepende: la tablofono, la kartaro, la kartdorso (aŭtomate kongrui kun la kartaro aŭ importi vian propran bildon), la diskoj de disdonanto kaj blindoj, la stilo de la agobutonoj kaj plenaj sidlokaj pakoj, kiuj ŝanĝas la aspekton de la ludantaj skatoloj. Elektu ĉion en Altnivelaj opcioj → Stilo; ŝanĝoj estas tuj videblaj ĉe la tablo."] },
        { id: 'layouts', t: "Aranĝo: Moderna / Klasika",
          b: ["Per komputilo, « Altnivelaj opcioj → Uzantinterfaco → Aranĝo » proponas du aranĝojn: Moderna, la kutiman, kaj Klasika, la vestiblon kaj la tablon de la iama labortabla kliento de PokerTH. Vi povas ŝanĝi iam ajn, eĉ dum ludo; per telefono aŭ en malgranda fenestro ĝi ĉiam estas Moderna.",
            "En Klasika, la menuo « Agordoj » de la tablo ŝanĝas la stilon de la tablo, la kartaron kaj la dorson de la kartoj, ĉiun kun antaŭvido. Klavoj ĉe la tablo:"],
          keys: [["Ctrl+F", "Plenekrane"], ["Ctrl+H", "Manoj"], ["Ctrl+L", "Protokolo"], ["Ctrl+A", "For"], ["Ctrl+C", "Ŝancoj"], ["Alt+C", "Babilado"], ["Ctrl+X", "Forlasi"], ["Shift", "Halti / Komenci"]] },
        { id: "music",
          t: "Muzikludilo",
          b: ["Ekster ludo, la muziknota butono en la kaplinio malfermas la ludilon; dum muziko ludas, ĝi iĝas oraj egalizilaj stangoj. Dum ludo, la laŭtparolila butono enhavas miniludilon sub la laŭteco de la ludsonoj: la nuna trako, antaŭa / paŭzo / sekva, la muzika laŭteco kaj ligilo al la plena ludilo.",
              
            "La muzika ero en la kaplinaj menuoj malfermas etan ludilon de salonmuziko: elektu trakon el la ludlisto, ludu/paŭzu, antaŭa/sekva, miksu, kaj ripetu unu trakon, la tutan ludliston aŭ nenion. Laŭteco, elektita trako kaj ripeta reĝimo estas memorataj. La ludado neniam komenciĝas memstare — retumiloj postulas tuŝon — kaj la ludilo estas tute sendependa de la sonefektoj de la ludo.",
            "La du dikfingroj sub la nomo de la trako diras ĉu vi ŝatas tion, kio ludas. Unu anonima voĉdono por aparato, radioj inkluzivitaj, kaj vi povas ŝanĝi aŭ retiri ĝin iam ajn; krom se la operaciisto malkaŝas la sumojn, vi vidas nur vian propran dikfingron.",
            "La stelo apud la dikfingroj aldonas la trakon al Plej ŝatataj, ludlisto, kiun vi elektas en la langeto Ludlistoj apud Ĉiuj trakoj; tuŝu ĝin denove por elpreni ĝin. Stelita radio supreniras en la langeto Radioj. La plej ŝatataj restas en ĉi tiu aparato kaj, kun registrita konto, sekvas vin al viaj aliaj aparatoj.", "Ĉe iPhone kaj iPad la ludilo defaŭlte uzas simplan ludadon, por ke muziko daŭru kun CarPlay, Bluetooth aŭ ŝlosita ekrano; la laŭteco tiam estas alĝustigata per la butonoj de la aparato aŭ de la aŭto. La opcio “Laŭteco en la aplikaĵo” redonas la laŭtecan ŝovilon, la ekvilibron kaj la VU-mezurilon, sed en aŭto la sono povas ŝanceliĝi."] },
        { id: "sounds",
          t: "Sonefektoj",
          b: [
            "Ludsonoj estas grupigitaj en kvar kategorioj, kiuj estas ŝalteblaj/malŝalteblaj aparte, ĝuste kiel en la labortabla kliento: ludagoj (disdonitaj kartoj, Check, Call, Raise, via vico…), sciigo de la hala babilejo, sciigoj de reta ludo (ludanto aliĝis, ludo preta) kaj sciigo pri plialtigo de blindoj. Unu laŭteca ŝovilo regas ĉiujn, en Altnivelaj opcioj → Sono."],
          note: "Ĉiuj retumiloj — precipe iOS — rifuzas ludi sonon ĝis vi unufoje tuŝis la paĝon. Se la ludo komenciĝas silente, unu tuŝo ie ajn vekas la sonon; la kliento ankaŭ aŭtomate restarigas la sonmotoron kiam iOS paŭzigas ĝin (envenanta voko, iro en la fonon…)." },
        { id: "voice",
          t: "Voĉaj anoncoj kaj vibrado",
          b: [
            "Du pliaj kanaloj povas informi vin sen rigardi la ekranon. Ludaj anoncoj laŭtlegas la ludokazaĵojn — agojn, vian vicon, la gajninton — kaj la fenestro Alirebleco difinas kiel: Malŝaltite, Integrita voĉo (la parolsintezo de via aparato) aŭ Ekranlegilo (NVDA, JAWS, VoiceOver aŭ TalkBack legas ilin per sia propra voĉo, sen paroli dufoje). Sur telefonoj mallonga vibrado povas signali vian vicon; ĝi troviĝas en Altnivelaj opcioj → Vetoj kaj vico."],
          note: "Vibrado funkcias ĉe Android (Chromium-retumiloj); Apple ne provizas vibradan API al retejoj, do iPhone-oj ne povas vibri. Voĉaj anoncoj funkcias ĉie, sed la disponeblaj voĉoj kaj lingvoj dependas de via sistemo — la kliento uzas la plej bonan kongruon, kiun ĝi trovas." }
      ]
    },
    {
      id: "options", icon: "⚙️", title: "Opcioj kaj fulmoklavoj",
      sections: [
        { id: "where",
          t: "Kie troviĝas la opcioj",
          b: [
            "La Altnivelaj opcioj malfermiĝas el la dentrada ero en ajna kaplinia menuo. Ili estas grupigitaj kiel en la labortabla kliento: Uzantinterfaco, Stilo, Sono, Loka ludo, Reta ludo, Interreta ludo, Kaŝnomoj / Avataroj, Protokolaj mesaĝoj kaj Savkopio kaj restarigo. Ĉiu reta funkcio havas tie sian propran ŝaltilon, do vi povas malŝalti ĉion, kion vi ne uzas."] },
        { id: "cfgxml",
          t: "Interŝanĝi agordojn kun la labortabla kliento",
          b: [
            "Viaj agordoj povas moviĝi inter klientoj: la kategorio Savkopio kaj restarigo proponas eksporton/importon de la oficiala dosiero config.xml (~/.pokerth/config.xml, uzata de la labortablaj kaj QML-klientoj). Eksporto skribas la komunajn agordojn — nomon, montrajn opciojn, sonojn, tablajn preferojn, blindojn, stilojn — kaj importo aplikas la labortablan dosieron ĉi tie. Agordoj nekonataj de ĉi tiu kliento restas netuŝitaj en la dosiero.",
            "Viaj notoj pri ludantoj ankaŭ vojaĝas kun la dosiero — la teksto kaj la stela taksado, skribitaj tiel, kiel la labortablaj klientoj legas ilin. La koloraj etikedoj restas en ĉi tiu kliento: la oficiala formato ne havas kampon por ili, do importo neniam tuŝas la viajn."] },
        { id: "sync",
          t: "Agordoj, kiuj sekvas vin",
          b: [
            "Kiam vi ludas kun konto, viaj opcioj, etoso, klavasignoj, lingvo kaj trejnaj trofeoj estas sinkronigataj: ŝanĝu ion en unu aparato kaj la sekva aparato, en kiu vi ensalutas, prenos ĝin. Trofea progreso estas kunfandata, neniam anstataŭigata, do ludi en du aparatoj ĉiam konservas la plej bonan el ambaŭ."] },
        { id: "backup",
          t: "Loka savkopio de viaj agordoj",
          b: [
            "La konservejo de la retumilo povas esti viŝita inter du vizitoj (purigado, privata retumado, malmulte da diska spaco). En Chrome, Edge kaj Opera por komputilo, la kliento povas teni ĝisdata savkopian dosieron, pokerth-web-backup.json, en dosierujo de via elekto: retaj opcioj, etosoj, kartaroj, avatara bildo, trofeoj kaj statistikoj. Via pasvorto kaj via seanco neniam estas inkluzivitaj.",
            "Kiam ĉi tiu retumilo startas kun malplenaj agordoj, la Aso proponas ĝin en sia veziko, eĉ se liaj konsiloj estas malŝaltitaj: “Krei savkopion” elektas la dosierujon kaj skribas la unuan dosieron, “Restarigi savkopion” rehavigas ĉion el ekzistanta dosiero, kaj “Poste” lasas vin rekomenci de nulo. En Altnivelaj opcioj → Savkopio kaj restarigo vi povas elekti alian dosierujon, malŝalti la aŭtomatan skribadon, aŭ permane eksporti kaj importi la savkopion en iu ajn retumilo.",
            "Firefox ne povas skribi en dosierujon, do la Aso anstataŭe proponas protekti viajn agordojn: post kiam vi akceptas la peton de Firefox, ĝi neniam plu memvole forviŝas la datumojn de ĉi tiu retejo (vi mem ankoraŭ povas forviŝi ilin). La sama butono, “Protekti miajn agordojn”, troviĝas en Altnivelaj opcioj → Savkopio kaj restarigo."] },
        { id: "updates",
          t: "Resti ĝisdata",
          b: [
            "La kliento ĝisdatigas sin mem: kiam nova versio estas deplojita, rubando invitas vin refreŝigi (aŭ tajpu /update en la babilejo por kontroli permane). Foje eta produkta enketo povas aperi por demandi vian opinion pri funkcio — partopreno estas nedeviga, kaj enketoj estas tute malŝalteblaj en Altnivelaj opcioj → Komunumo."] },
        { id: "fkeys",
          t: "Oficialaj fulmoklavoj",
          b: [
            "La oficialaj funkciklavoj de PokerTH funkcias dum ludo — Alt+S funkcias ĉie:"],
          keys: [
            ["F1 / F2 / F3 / F4", "Fold · Check/Call · Bet/Raise · All-In (la ordo estas inversigebla en la opcioj)"],
            ["F5", "Montri viajn kartojn (kiam eblas)"],
            ["F6 / F7 / F8", "Permane · Aŭtomata Check/Fold · Aŭtomata Check/Call"],
            ["Alt+M / Alt+K / Alt+F", "Permane · Aŭtomata Check/Call · Aŭtomata Check/Fold"],
            ["Alt+C / Alt+L / Alt+I", "Babilado · Ludprotokolo · Probabla panelo"],
            ["Alt+S", "Agordoj — ie ajn en la aplikaĵo, ne nur dum ludo"],
            ["F11", "Plenekrane"]],
          note: "Fulmoklavoj postulas fizikan klavaron. Ĉe Mac la F-klavoj defaŭlte estas aŭdvidaj regiloj: tenu Fn (aŭ ŝaltu “Uzi F1, F2 ktp. kiel normajn funkciklavojn” en la agordoj de macOS). Ĉe iPhone la plenekrano estas limigita de iOS — instali la aplikaĵon kiel PWA donas la saman plenekranan sperton." },
        { id: "webkeys",
          t: "Retaj literklavoj",
          b: [
            "Kiel reta etendaĵo, unuliteraj klavoj kaj Alt+T ankaŭ ekigas agojn, kaj ĉiu el ili estas reasignebla en Altnivelaj opcioj → Fulmoklavoj:"],
          keys: [
            ["F", "Fold"],
            ["C", "Check / Call"],
            ["R", "Raise"],
            ["A", "All-In"],
            ["1 / 2 / 3", "Veto 1/3 · 1/2 · Poto"],
            ["Alt+T", "Statistika panelo"],
            ["Esc", "Fermi la plej supran fenestron (ankaŭ la butono Reen de Android)"],
            ["↑ ↓ · ↵", "Tabla listo de la halo (atingu per Tab): elekti tablon · aliĝi"],
            ["A–Z · 0–9", "Halo: tajpado ekster tekstokampo skribas rekte en la babilejon"]],
          note: "Ĉe Android, la sistema butono/gesto Reen fermas fenestrojn kiel Escape anstataŭ forlasi la ludon (agordebla en la opcioj). iOS ne havas ekvivalentan sisteman butonon — uzu la ✕ de ĉiu fenestro." },
        { id: 'gamepad', t: "Ludregilo",
          b: ["Ludregilo funkcias en retumiloj, kiuj subtenas ludregilojn (Xbox, PlayStation, Switch Pro kaj la plej multaj Bluetooth-regiloj) — premu unufoje iun ajn el ĝiaj butonoj, por ke la retumilo detektu ĝin. Select ŝaltas inter du reĝimoj, montritaj per insigno malsupre maldekstre: Ludo, por ludi ĉe la tablo eĉ kun la babilado aŭ la protokolo malfermitaj, kaj Navigado, por moviĝi tra la ekrano kaj ĝiaj fenestroj. Kiam venas via vico, la ludregilo vibras kaj per si mem revenas al Ludo."],
          keys: [
            ["Select", "Ŝalti inter Ludo kaj Navigado"],
            ["Start", "Menuo de la ludregilo: babilado, protokolo, ŝancoj, statistikoj, reagoj, Helpo de la Aso, agordoj, plenekrane, butonoj, forlasi"],
            ["A / X / Y", "Ludo: Check/Call · Fold · Bet/Raise (tenu Y por All-In)"],
            ["LT / RT", "Ludo: malpliigi / pliigi la vetsumon"],
            ["LB / RB", "Ludo: Veto 1/3 · 1/2 · Poto"],
            ["← / →", "Ludo: ludreĝimo (Permane · Aŭtomata Check/Call · Aŭtomata Check/Fold)"],
            ["D-pad / LS", "Navigado: iri de ero al ero"],
            ["A / B", "Navigado: elekti · reen (kiel Esc); B neniam faras Fold"],
            ["X / Y", "Navigado: babilado (kun la surekrana klavaro) · Helpo de la Aso"],
            ["LB / RB", "Navigado: antaŭa / sekva fenestro (tablo, malfermitaj paneloj, la Aso)"],
            ["LT / RT", "Navigado: antaŭa / sekva langeto"],
            ["RS", "Rulumi"]],
          note: "La literoj sekvas la Xbox-aranĝon: sur PlayStation-regilo ✕ = A, ○ = B, □ = X, △ = Y, kaj la agbutonoj montras la simbolojn de via propra regilo. Vera fenestro (agordoj, konfirmo, menuo de la ludregilo) ĉiam ŝaltas al Navigado dum ĝi estas malfermita. Por skribi, A sur tekstokampo malfermas la klavaron de la ludregilo: rapidaj frazoj por la babilado, literoj per la direktokruco kaj A, X forviŝas, Y aldonas spaceton, LB ŝaltas majusklojn, RB ciferojn kaj simbolojn, Start sendas, B fermas. Agordoj: Altnivelaj opcioj → Uzantinterfaco → Ludregilo." },
        { id: 'remote', t: "Televida teleregilo (Android TV)",
          b: ["Sur Android TV kaj Google TV, la teleregilo stiras la klienton kiel ludregilo, kun la samaj du reĝimoj. En reĝimo Ludo la ringo restas sur la agbutonoj: movu ĝin per la sagoj kaj premu OK. En reĝimo Navigado ĝi iras ĉien. Ĝi aktiviĝas per si mem sur televidilo kaj povas esti devigita en Altnivelaj opcioj → Uzantinterfaco → Ludregilo."],
          keys: [
            ["↑ ↓ ← →", "Ludo: movi tra la agbutonoj (← → sur la ŝovilo ŝanĝas la sumon) · Navigado: movi"],
            ["OK", "Premi la butonon kun la ringo / elekti"],
            ["OK ⏱", "Menuo: Ludo / Navigado, babilado, protokolo, Helpo de la Aso, agordoj…"],
            ["↩", "Reen (kiel Esc); neniam faras Fold"],
            ["⏯", "Ŝalti inter Ludo kaj Navigado"],
            ["🔴 🟢 🟡 🔵", "Fold · Check/Call · Bet/Raise · All-In (sur teleregiloj, kiuj havas ilin)"]],
          note: "Kiam venas via vico, la kliento revenas al Ludo kun la ringo sur Check/Call. Por skribi, OK sur tekstokampo malfermas la surekranan klavaron: movu per la sagoj, OK tajpas, la klavo ↵ sendas." }
      ]
    }
  ]
};
