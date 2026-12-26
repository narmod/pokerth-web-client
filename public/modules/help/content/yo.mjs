// ── help/content/yo.mjs — Yoruba (Yorùbá) help corpus ────────────────────
//
// Same structure as en.mjs (reference): chapters[] → { id, icon, title,
// sections[] }, section = { id, t, b[], list[], keys[[kbd,label]], note }.
// Poker action terms (Fold, Check, Call, Bet, Raise, All-In) and the hand
// names of the rules chapter stay in English, as in the other help corpora.
export const help = {
  chapters: [
    {
      id: "start", icon: "🚀", title: "Bíbẹ̀rẹ̀",
      sections: [
        { id: "modes",
          t: "Ọ̀nà mẹ́ta láti ṣeré",
          b: [
            "Lórí ojú ìwọlé, yan bí o ṣe fẹ́ ṣeré."],
          list: [
            "Ayélujára — ṣeré lórí ayélujára lórí olùpín ìjọba pokerth.net. Wọlé gẹ́gẹ́ bí àlejò láti ṣe eré Déédéé lẹ́sẹ̀kẹsẹ̀, tàbí pẹ̀lú àkáǹtì pokerth.net ọ̀fẹ́ (forúkọ sílẹ̀ lórí pokerth.net) fún eré ipò, àwọn ipò àti chat.",
            "Agbègbè / ìdánrawò — ṣeré láìsí ayélujára pẹ̀lú àwọn bot. Kò sí nǹkan láti ṣètò, ó ń ṣiṣẹ́ láìsí ìsopọ̀, ó sì ń ṣí ife ẹ̀yẹ bí o ṣe ń tẹ̀síwájú.",
            "LAN / Olùpín àdáni — sopọ̀ mọ́ olùpín PokerTH lórí nẹ́tíwọ̀ọ̀kì agbègbè rẹ, lórí kọ̀ǹpútà rẹ tàbí lórí ayélujára. Kò sí àkáǹtì: yan orúkọ ìnagijẹ nìkan. Àkójọ olùpín ń fi àwọn olùpín tí ojúlé yìí kó jọ hàn, fún àpẹẹrẹ olùpín àfihàn gbangba, “Dábàá olùpín mi” sì ń béèrè pé kí a fi tìrẹ kún un."] },
        { id: "acehelp", t: "Ìrànlọ́wọ́ Ace",
          b: ["Ìrànlọ́wọ́ Ace ń sọ Ace, àmì eré oníbàárà wẹ́ẹ̀bù, di amọ̀nà: ní kété tí o bá gbà, Ace kékeré kan yóò jókòó sí ìsàlẹ̀ lápá ọ̀tún, yóò sì ṣàlàyé ohun tó ṣe pàtàkì níbi tí o wà — nínú áàpù gidi, ní àwọn tábìlì gidi. A máa ń fi lọ̀ ọ́ lẹ́ẹ̀kan ní ìgbà àkọ́kọ́ tí o ṣí i. Bọ́tìnì “Ìrànlọ́wọ́ Ace” lójú ìwọlé àti nínú àwọn àkójọ orí ìwé ń ṣí àkójọ rẹ̀ nígbàkígbà, kódà nígbà tí àwọn ìmọ̀ràn bá wà ní pípa: “Ìrànlọ́wọ́ síi” (gbogbo ìrànlọ́wọ́, pẹ̀lú ìwádìí), “Kí ni èyí?” àti “Tàn ìmọ̀ràn” tàbí “Pa á” (tún wà nínú Àṣàyàn ìlọsíwájú → Olùrànlọ́wọ́).",
              "Nínú gbọ̀ngàn pokerth.net, ó ń tọ́ka sí eré ipò tó sún mọ́ bíbẹ̀rẹ̀ jù, ó sì ń fi lọ̀ ọ́ láti darapọ̀ mọ́ ọn — tàbí láti ṣẹ̀dá ọ̀kan nígbà tí kò sí èyí tó ṣí sílẹ̀ (òṣèré èyíkéyìí tí ó ní àkáǹtì lè ṣe é; àwọn àlejò ń ṣe eré Déédéé). Ní tábìlì ipò tó ń dúró de àwọn òṣèré, ó ń ṣàlàyé ipò bí tábìlì ṣe ń kún, lẹ́yìn náà ó ń sọ ipò rẹ àti àmì rẹ fún ọ. A ń fi ìmọ̀ràn kọ̀ọ̀kan hàn lẹ́ẹ̀kan: “Nígbà míì” ń ká a sínú àmì kékeré lára Ace, títẹ̀ ẹ́ sì ń tún un fi hàn. Kò sọ̀rọ̀ rí nígbà ọwọ́ kan. Tẹ̀ ẹ́ láti ṣí àkójọ rẹ̀: “Ìrànlọ́wọ́ síi” (gbogbo ìrànlọ́wọ́, pẹ̀lú ìwádìí), “Kí ni èyí?” (lẹ́yìn náà tẹ nǹkan kan lórí ojú-ìwé, á sì sọ ohun tó ń ṣe; “?” aláwọ̀ ofeefee ní igun àwọn àpótí ọ̀rọ̀ rẹ̀ náà ń ṣe bẹ́ẹ̀), “Ìmọ̀ràn ojú-ìwé”, “Pa á” tàbí “Fi gbogbo ìmọ̀ràn hàn lẹ́ẹ̀kan sí i”."],
          note: "Lẹ́ẹ̀kọ̀ọ̀kan, nígbà tí ẹnikẹ́ni kò bá fọwọ́ kan ojú ìwọlé tàbí gbọ̀ngàn, Ace yóò ṣe ìran kúkúrú alárinrin kan. Nígbà tí Ìrànlọ́wọ́ Ace bá wà ní títàn, ó ń kúrò ní ibi tó wà, ó sì ń padà sí i, kò sì ṣe bẹ́ẹ̀ rí nígbà tí ìmọ̀ràn kan ń dúró. Pẹ̀lú ipa dídínkù tàbí ìṣípòpadà dídínkù, kò sí ìran kankan, àfẹ́fẹ́ ọ̀rọ̀ lásán ni yóò sì rọ́pò Ace. Ohun tí o ti rí tẹ́lẹ̀ ń tẹ̀lé àkáǹtì pokerth.net rẹ. (⚙ Àṣàyàn ìlọsíwájú → Olùrànlọ́wọ́ → Àwọn ẹ̀fẹ̀ Ace: ìran, ijó àti ìdáhùn)" },
        { id: "lan",
          t: "LAN / olùpín àdáni",
          b: [
            "Ọ̀nà kẹta ń sopọ̀ mọ́ olùpín PokerTH èyíkéyìí tí ìwọ tàbí ọ̀rẹ́ kan ń ṣiṣẹ́ — lórí nẹ́tíwọ̀ọ̀kì ilé, lórí VPS àṣírí, níbikíbi. Tẹ àdírẹ́sì àti ibùdó olùpín, sàmì sí TLS bí olùpín bá ń lo ibùdó tí a ti pa àṣírí mọ́, kí o sì wọlé pẹ̀lú orúkọ ìnagijẹ (ìwọlé àlejò ń ṣiṣẹ́ bí olùpín bá gbà á láàyè). Lẹ́yìn náà gbogbo nǹkan ní tábìlì ń ṣiṣẹ́ gẹ́gẹ́ bí ó ti rí lórí olùpín ìjọba.", "Nígbà tí ojú-òpó yìí bá ṣe àkójọ àwọn olùpín LAN, yan ọ̀kan nínú àkójọ Olùpín dípò títẹ àdírẹ́sì: àmì aláwọ̀ ewé fihàn pé ó wà lórí ayélujára, pẹ̀lú iye òṣèré tó wà lórí rẹ̀. Láti jẹ́ kí olùpín tìrẹ wà nínú àkójọ, yan Dábàá olùpín mi ní ìsàlẹ̀ àkójọ, tẹ àdírẹ́sì àti ibùdó rẹ̀, ṣàyẹ̀wò ìsopọ̀, lẹ́yìn náà fi ìbéèrè ránṣẹ́; ní kété tí àwọn alábòójútó bá fọwọ́ sí i, yóò hàn nínú àkójọ fún gbogbo ènìyàn. Olùpín gbọ́dọ̀ ṣeé dé láti Ayélujára. Apá tó kẹ́yìn nínú fọ́ọ̀mù náà wà fún àwọn alábòójútó nìkan — orúkọ ìnagijẹ rẹ, àkọsílẹ̀ kan, àti ìkànsí bí o bá fẹ́, tí a ó pa rẹ́ ní kété tí wọ́n bá pinnu; olùpín ìṣẹ̀lẹ̀ lè ní ọjọ́ tó kẹ́yìn, lẹ́yìn èyí tí yóò kúrò nínú àkójọ fúnra rẹ̀."] },
        { id: "nearby", t: "Ṣeré nítòsí (láìsí Íńtánẹ́ẹ̀tì)",
          b: ["Ní ipò LAN, « 👥 Ṣeré nítòsí » nínú àkójọ Olùpèsè jẹ́ kí àwọn ènìyàn inú yàrá kan náà ṣeré papọ̀ láìsí Íńtánẹ́ẹ̀tì àti láìsí olùpèsè: fóònù kan ń gbàlejò, àwọn yòókù ń darapọ̀ nípasẹ̀ Wi-Fi kan náà."],
          list: ["Agbàlejò: tẹ « Gbàlejò eré », lẹ́yìn náà « Fi òṣèré kún un » fún àlejò kọ̀ọ̀kan (àkọlé tàbí àtòjọ eré). Àlejò náà yóò ṣàyẹ̀wò kóòdù QR rẹ, nínú áàpù tàbí pẹ̀lú kámẹ́rà fóònù; lẹ́yìn náà ìwọ yóò ṣàyẹ̀wò kóòdù orí ìbòjú rẹ̀. « Pín… » àti « Ṣàdàkọ ìjápọ̀ » náà ń ṣiṣẹ́.", "Àlejò: tẹ « Darapọ̀ mọ́ eré », ṣàyẹ̀wò tàbí lẹ̀ kóòdù agbàlejò, lẹ́yìn náà fi kóòdù rẹ han agbàlejò. Wàá dé gbọ̀ngàn agbàlejò: tábìlì kan ní àkókò kan, àwọn bọ́ọ̀tì lè kún àwọn ìjókòó òfo, 📊 sì ń fi pátákó àmì ìrọ̀lẹ́ hàn."],
          note: "Fóònù méjèèjì nílò Wi-Fi kan náà àti ẹ̀yà áàpù kan náà; àwọn nẹ́tíwọ́ọ̀kì àlejò sábà máa ń dí i. Bí ìsopọ̀ rẹ bá jábọ́ láàárín eré, ìjókòó rẹ yóò dúró fún ìṣẹ́jú 2: tún so pọ̀ láti gbà á padà. Bí agbàlejò bá lọ, eré parí." },
        { id: "famboard",
          t: "Àkójọ olùborí ẹbí",
          b: [
            "Lórí olùpín àṣírí àti eré LAN nìkan, oníbàárà ń tọ́jú ìṣirò gbogbo ìgbà fún orúkọ ìnagijẹ kọ̀ọ̀kan — àwọn ọwọ́ àti eré tí a ṣe àti tí a borí, èrè tó pọ̀ jù, ìtẹ̀léra ìborí tó dára jù — ó sì ń pín wọn nípasẹ̀ olùpín kí gbogbo ẹ̀rọ tí ó yí tábìlì ká lè rí àkójọ kan náà. A kì í tọpinpin eré pokerth.net lọ́nà yìí rárá, a sì ń tọ́jú ìṣirò ọ̀nà ìdánrawò lọ́tọ̀ pátápátá.",
            "Nínú àwọn eré wọ̀nyí, bọ́tìnì ife ẹ̀yẹ ń ṣí fèrèsé ipò lórí ojú-ewé LAN rẹ̀: gbogbo àwọn òṣèré, tí a lè tò gẹ́gẹ́ bí ọ̀pọ̀ òṣùwọ̀n.", "Olùpín kọ̀ọ̀kan nínú àkójọ Olùpín LAN ní àkójọ olùborí tirẹ̀, tí a ń tún tò gẹ́gẹ́ bí àkókò tí a yàn nígbà tí a dábàá olùpín náà (àwọn alábòójútó nìkan ló lè yí i padà). Olùpín agbègbè àti àwọn àdírẹ́sì tí a tẹ̀ pẹ̀lú ọwọ́ ń pín àkójọ olùborí pàtàkì ojú-òpó náà."] },
        { id: "language",
          t: "Èdè",
          b: [
            "Ojú olùlò wà ní èdè 83. Yí i padà nígbàkúùgbà nínú Àṣàyàn ìlọsíwájú (àkójọ gíà) lábẹ́ Ojú olùlò. Àwọn ọ̀rọ̀ ìgbésẹ̀ poker (Fold, Check, Call, Bet, Raise, All-In) máa ń wà ní èdè Gẹ̀ẹ́sì gẹ́gẹ́ bí àṣà, bí ó ti rí nínú oníbàárà kọ̀ǹpútà. Orúkọ àwọn ọwọ́ poker náà wà ní èdè Gẹ̀ẹ́sì."] },
        { id: "pwa",
          t: "Fi sórí ẹ̀rọ gẹ́gẹ́ bí ìṣàfilọ́lẹ̀",
          b: [
            "Oníbàárà yìí jẹ́ Progressive Web App: o lè fi sórí ẹ̀rọ láti inú àkójọ aṣàwákiri rẹ (tàbí bọ́tìnì ìfisórí ní orí ojú-ewé) láti ní ìṣàfilọ́lẹ̀ ojú kíkún pẹ̀lú àmì tirẹ̀. Nígbà tí o bá ti fi sórí ẹ̀rọ, ó ń ṣí lójú ẹsẹ̀, ọ̀nà ìdánrawò sì ń ṣiṣẹ́ láìsí ayélujára pátápátá."],
          list: ["Android (Chrome, Edge, Samsung Internet, Firefox): tẹ bọ́tìnì ìfisórí ní orí ojú-ewé, tàbí ṣí àkójọ aṣàwákiri (⋮ tàbí ≡) kí o sì yan “Fi ìṣàfilọ́lẹ̀ sórí ẹ̀rọ” tàbí “Fi kún ojú ilé”, lẹ́yìn náà jẹ́rìísí.",
            "iPhone / iPad: tẹ bọ́tìnì Pín (onígun mẹ́rin pẹ̀lú ọfà tó ń tọ́ka sókè; lórí iOS tuntun ó lè wà nínú àkójọ ⋯), yan “Fi kún Ojú Ilé”, lẹ́yìn náà “Fi kún un”. Safari ló ń ṣe é; àwọn ẹ̀yà iOS tuntun tún gbà á láàyè láti Chrome àti Edge.",
            "Kọ̀ǹpútà: nínú Chrome tàbí Edge, tẹ bọ́tìnì ìfisórí ní orí ojú-ewé tàbí àmì ìfisórí ní ọ̀tún ọ̀pá àdírẹ́sì (tàbí àkójọ ⋮ / ⋯ → “Fi sórí ẹ̀rọ”); nínú Safari lórí Mac: Fáìlì → “Fi kún Dock”."],
          note: "Ìrànlọ́wọ́ Ace ń fi àwọn ìgbésẹ̀ fún ẹ̀rọ rẹ hàn: tẹ Ace → “Fi ìṣàfilọ́lẹ̀ sórí ẹ̀rọ”. Bọ́tìnì ìfisórí àti àṣàyàn àkójọ yẹn ń pòórá nígbà tí o bá ń lo ìṣàfilọ́lẹ̀ tí a ti fi sórí ẹ̀rọ; láti ìgbà náà, ṣí i láti àmì rẹ̀." },
        { id: "platforms",
          t: "Pẹpẹ àti aṣàwákiri",
          b: [
            "Oníbàárà ń ṣiṣẹ́ nínú aṣàwákiri òde-òní èyíkéyìí lórí ètò èyíkéyìí — Windows, macOS, Linux, Android, iOS. Àwọn ẹ̀yà díẹ̀ gbára lé API aṣàwákiri tuntun; nígbà tí API kan kò bá sí, ẹ̀yà náà ń fi ara rẹ̀ pamọ́ tàbí ṣàlàyé ìdí dípò kí ó bàjẹ́. Àwọn ìyàtọ̀ pàtàkì tí ó yẹ kí o mọ̀:"],
          list: [
            "Chrome / Edge (kọ̀ǹpútà): gbogbo nǹkan ń ṣiṣẹ́, títí kan kíkọ ìwé-àkọsílẹ̀ .pdb sínú fódà.",
            "Firefox: gbogbo nǹkan àfi kíkọ ìwé-àkọsílẹ̀ .pdb sínú fódà (API náà kò tíì sí).",
            "Safari / iOS: ìfisórí nípasẹ̀ Pín → Fi kún Ojú Ilé; kò sí ìgbọ̀nrìrì; ojú kíkún ní ìdíwọ́ lórí iPhone; ohùn ń bẹ̀rẹ̀ lẹ́yìn ìfọwọ́kàn rẹ àkọ́kọ́.",
            "Android: àtìlẹ́yìn kíkún nínú aṣàwákiri Chromium, títí kan ìgbọ̀nrìrì àti ìhùwàsí bọ́tìnì Padà."] },
        { id: "avatar",
          t: "Orúkọ ìnagijẹ àti afàtá",
          b: [
            "Yan orúkọ ìnagijẹ rẹ àti afàtá rẹ lórí ojú ìwọlé kí o tó sopọ̀. Lórí pokerth.net, orúkọ ìnagijẹ rẹ ni orúkọ àkáǹtì rẹ; a ń pín afàtá pẹ̀lú àwọn òṣèré mìíràn nípasẹ̀ olùpín afàtá.",
            "A ń fi afàtá rẹ ránṣẹ́ nígbà ìsopọ̀, gbogbo òṣèré sì ń rí èyí kan náà. Bí o bá yí i padà nígbà tí o ti sopọ̀, afàtá tuntun yóò bẹ̀rẹ̀ iṣẹ́ láti ìsopọ̀ rẹ tó kàn. A kì í fi lẹ́tà àkọ́kọ́ (Aa) ránṣẹ́: àwọn òṣèré mìíràn ń rí afàtá àkọ́kọ́."] }
      ]
    },
    {
      id: "rules", icon: "🃏", title: "Òfin poker",
      sections: [
        { id: "basics",
          t: "Texas Hold’em ní ṣókí",
          b: [
            "PokerTH ń ṣe No-Limit Texas Hold’em. Òṣèré kọ̀ọ̀kan ń gba káàdì àṣírí méjì (káàdì àpò). Lẹ́yìn náà a ń gbé káàdì gbangba márùn-ún kalẹ̀ ní ṣíṣí láàárín tábìlì. Ọwọ́ káàdì márùn-ún tó dára jù láti inú àkópọ̀ èyíkéyìí ti káàdì rẹ méjèèjì àti káàdì gbangba márààrún ló ń borí pot."] },
        { id: "blinds",
          t: "Blinds àti bọ́tìnì olùpín káàdì",
          b: [
            "Ṣáájú ọwọ́ kọ̀ọ̀kan, tẹ́tẹ́ dandan méjì ń bẹ̀rẹ̀ pot: blind kékeré àti blind ńlá, tí àwọn òṣèré méjì tí ó wà ní òsì bọ́tìnì olùpín káàdì ń gbé kalẹ̀. Bọ́tìnì náà ń lọ ìjókòó kan ní ìtọ́sọ́nà aago lẹ́yìn ọwọ́ kọ̀ọ̀kan, nítorí náà gbogbo ènìyàn ń san blinds ní àkókò tirẹ̀. Blinds ń ga sí i déédéé bí eré ṣe ń tẹ̀síwájú.",
            "Lórí tábìlì, a fi àwo sàmì sí bọ́tìnì àti blinds: D (olùpín káàdì), SB (blind kékeré), BB (blind ńlá)."] },
        { id: "streets",
          t: "Àwọn yíká tẹ́tẹ́ mẹ́rin",
          list: [
            "Pre-flop — lẹ́yìn pínpín káàdì àpò, yíká àkọ́kọ́ ń bẹ̀rẹ̀ ní òsì blind ńlá.",
            "Flop — a ń ṣí káàdì gbangba mẹ́ta, lẹ́yìn náà yíká tẹ́tẹ́.",
            "Turn — káàdì gbangba kẹrin, lẹ́yìn náà yíká tẹ́tẹ́ mìíràn.",
            "River — káàdì gbangba karùn-ún àti ìkẹyìn, lẹ́yìn náà yíká tẹ́tẹ́ ìkẹyìn."],
          b: [
            "Yíká tẹ́tẹ́ ń parí nígbà tí gbogbo òṣèré tí ó ṣì wà nínú ọwọ́ bá ti fi iye kan náà sínú pot (tàbí tí ó wà ní all-in)."] },
        { id: "actions",
          t: "Ohun tí o lè ṣe ní àkókò rẹ",
          list: [
            "Fold — fi ọwọ́ sílẹ̀. A ju káàdì rẹ sílẹ̀, o kò sì sí nínú ìdíje fún pot mọ́.",
            "Check — kọjá láìta tẹ́tẹ́. Ó ṣeé ṣe nígbà tí kò bá sí nǹkan láti ṣe call sí nìkan.",
            "Call — bá tẹ́tẹ́ lọ́wọ́lọ́wọ́ dọ́gba.",
            "Bet — ṣí tẹ́tẹ́ nígbà tí ẹnikẹ́ni kò tíì ta tẹ́tẹ́ ní yíká yìí.",
            "Raise — fi kún tẹ́tẹ́ tí ó wà. Raise tó kéré jù dọ́gba pẹ̀lú tẹ́tẹ́ tàbí raise tí ó ṣáájú.",
            "All-In — fi gbogbo àkójọ rẹ sí i. O wà nínú ọwọ́ títí dé iye tí o ti bò."] },
        { id: "showdown",
          t: "Showdown àti pot tí a pín",
          b: [
            "Bí ó bá ju òṣèré kan lọ tí ó kù lẹ́yìn yíká tẹ́tẹ́ river, a ń ṣí àwọn káàdì, ọwọ́ tó dára jù sì ń borí — a ń fi ọwọ́ olùborí hàn nísàlẹ̀ àwọn káàdì gbangba. Nígbà tí òṣèré kan bá wà ní all-in pẹ̀lú iye tí ó kéré sí tẹ́tẹ́ kíkún, a ń ṣẹ̀dá pot ẹ̀gbẹ́: òṣèré kọ̀ọ̀kan lè borí apá pot tí ó dá sí nìkan. Ọwọ́ tí ó dọ́gba ń pín pot.",
            "Kì í ṣe gbogbo ènìyàn ni ó gbọ́dọ̀ fi hàn: bẹ̀rẹ̀ láti ọ̀dọ̀ òṣèré tí ó ṣe tẹ́tẹ́ tàbí raise ìkẹyìn, a ń ṣí ọwọ́ kan nìkan bí ó bá borí ohun tí a ti fi hàn tẹ́lẹ̀. Ẹnikẹ́ni tí ó ní ẹ̀tọ́ láti ju káàdì rẹ̀ sílẹ̀ ń fi wọ́n pamọ́, ó sì ń gba bọ́tìnì Fi hàn láti ṣí wọn bí ó bá fẹ́."] },
        { id: "hands",
          t: "Ìtòlẹ́sẹẹsẹ ọwọ́",
          b: [
            "Láti aláìlágbára jù sí alágbára jù:"],
          list: [
            "1. High Card — kò sí àkópọ̀; káàdì tó ga jù ló ń pinnu.",
            "2. One Pair — káàdì méjì tí iye wọn jọra.",
            "3. Two Pair — pair méjì ọ̀tọ̀ọ̀tọ̀.",
            "4. Three of a Kind — káàdì mẹ́ta tí iye wọn jọra.",
            "5. Straight — káàdì márùn-ún tẹ̀léra (Ace lè ga tàbí kéré).",
            "6. Flush — káàdì márùn-ún àwọ̀ kan náà.",
            "7. Full House — Three of a Kind pẹ̀lú pair.",
            "8. Four of a Kind — káàdì mẹ́rin tí iye wọn jọra.",
            "9. Straight Flush — straight tí gbogbo rẹ̀ jẹ́ àwọ̀ kan náà.",
            "10. Royal Flush — láti Mẹ́wàá dé Ace, gbogbo rẹ̀ àwọ̀ kan náà. Ọwọ́ tó dára jù tí ó ṣeé ṣe."] }
      ]
    },
    {
      id: "game", icon: "🎮", title: "Ojú eré",
      sections: [
        { id: "actionbar",
          t: "Ọ̀pá ìgbésẹ̀",
          b: [
            "Nígbà tí ó bá kan ọ́, ọ̀pá ìgbésẹ̀ nísàlẹ̀ ń tàn pẹ̀lú bọ́tìnì tó tó mẹ́rin: Fold (pupa), Check / Call (búlúù), Bet / Raise (ewé — ìgbésẹ̀ àkọ́kọ́ tí a ṣe àfihàn rẹ̀) àti All-In (pupa dúdú). Bọ́tìnì Check / Call ń fi iye gangan láti ṣe call hàn; Bet / Raise ń fi iye tí o fẹ́ fi sí i hàn. Lẹ́yìn river, All-In lè di bọ́tìnì Fi hàn láti ṣí àwọn káàdì rẹ."] },
        { id: "betctl",
          t: "Yíyan tẹ́tẹ́ rẹ",
          b: [
            "Ṣètò iye raise pẹ̀lú àyè nọ́ńbà, ọ̀pá ìfàsẹ́yìn, tàbí bọ́tìnì kíákíá 1/3 · 1/2 · Pot (ìpín pot lọ́wọ́lọ́wọ́). A ń yí iye sí nọ́ńbà yíká fúnra rẹ̀, a sì ń pa á mọ́ láàárín raise tó kéré jù àti tó pọ̀ jù tí òfin gbà. Bí o bá fẹ́ràn láti ronú ní blind ńlá, àṣàyàn kan ń fi gbogbo iye hàn ní BB dípò chips.",
              'Nígbà tí a bá ń fi iye owó hàn ní big blind, ìwọ náà máa ń tẹ ìtẹ́tẹ́ rẹ ní BB (a gba ìdá-mẹ́wàá, fún àpẹẹrẹ 2,5). Títẹ èyíkéyìí stack máa ń yí padà láàárín BB àti àwọn chip. Kẹ̀kẹ́ eku máa ń gbé slider: ààbọ̀ BB fún ìgbésẹ̀ kọ̀ọ̀kan ní BB, ìgbésẹ̀ kan ti slider ní chip.'] },
        { id: "preselect",
          t: "Yíyan ìgbésẹ̀ ṣáájú",
          b: [
            "Ṣáájú àkókò rẹ, o lè pèsè ìgbésẹ̀ kan sílẹ̀: tẹ bọ́tìnì kan, yóò sì ní ààlà wúrà pẹ̀lú àmì wúrà kékeré. Nígbà tí àkókò rẹ bá dé, ìgbésẹ̀ náà ń ṣẹlẹ̀ lójú ẹsẹ̀. Fold tí a pèsè sílẹ̀ ń di Check fúnra rẹ̀ nígbà tí check bá jẹ́ ọ̀fẹ́ — o kì í ṣe fold lásán rárá. Àwọn yíyàn ṣáájú ń tún ara wọn tò ní ọwọ́ tuntun kọ̀ọ̀kan, ní ìyípadà yíká àti ní showdown, a sì ń fagi lé wọn bí ipò bá yí padà (fún àpẹẹrẹ bí iye call bá yí padà)."] },
        { id: "automodes",
          t: "Ọ̀nà aládàáṣiṣẹ́",
          b: [
            "Àkójọ lẹ́gbẹ̀ẹ́ bọ́tìnì ìgbésẹ̀ ní ọ̀nà eré mẹ́ta: Pẹ̀lú ọwọ́, Check/Call aládàáṣiṣẹ́ àti Check/Fold aládàáṣiṣẹ́. Ọ̀nà aládàáṣiṣẹ́ ń ṣeré fún ọ títí o fi padà — títẹ ìgbésẹ̀ èyíkéyìí pẹ̀lú ọwọ́ ń dá ọ padà sí Pẹ̀lú ọwọ́ lójú ẹsẹ̀."] },
        { id: "readtable",
          t: "Kíka tábìlì",
          b: [
            "Àpótí òṣèré kọ̀ọ̀kan ń fi afàtá, orúkọ, àkójọ àti tẹ́tẹ́ lọ́wọ́lọ́wọ́ hàn. A fi àwo D / SB / BB sàmì sí olùpín káàdì àti blinds. Àmì aláwọ̀ lórí àpótí ń fi ìgbésẹ̀ ìkẹyìn òṣèré hàn; ọ̀pá búlúù tín-ín-rín ń ka àkókò ìrònú rẹ̀ sẹ́yìn. Àpótí òṣèré tí ó kàn ń tàn; àpótí tìrẹ ń ní férémù wúrà tí ń lù nígbà tí ó bá kan ọ́.",
            "Ọ̀pá ipò lókè tábìlì ń fi àpapọ̀ pot hàn, àwọn tẹ́tẹ́ yíká lọ́wọ́lọ́wọ́, ìpele (Pre-flop, Flop, Turn, River) àti nọ́ńbà eré àti ọwọ́. Àwọn òṣèré tí ó ti ṣe fold ní káàdì tí ó ṣe kedere díẹ̀; àwọn tí ó ti jáde ti ṣókùnkùn. Ní òpin ọwọ́, fèrèsé olùborí lè ṣàkópọ̀ ẹni tí ó borí nǹkan — a lè pa á nínú àṣàyàn."] },
        { id: "seatlayout",
          t: "Ìtò ìjókòó",
          b: [
            "Gẹ́gẹ́ bí àfikún wẹ́ẹ̀bù, a lè yan ìtò àpótí àwọn òṣèré nínú Àṣàyàn ìlọsíwájú → Àwọn ìjókòó: Aládàáṣiṣẹ́ ń tẹ̀lé oníbàárà ìjọba (àyè tí ó dúró ní ìdúró, ìbùú tí a ṣírò ní ìdùbúlẹ̀), tàbí fipá mú ìtò Ìdúró tàbí Ìdùbúlẹ̀ — Tìrẹ sì ń jẹ́ kí o gbé ìjókòó kọ̀ọ̀kan fúnra rẹ: ọ̀nà àtúnṣe kan ń hàn níbi tí o ti ń fa àpótí kọ̀ọ̀kan sí ibi tí o fẹ́ gangan, a sì ń fi ìtò náà pamọ́."] },
        { id: "zoom",
          t: "Ìsúnmọ́ tábìlì (fóònù)",
          b: [
            "Lórí ojú kékeré, bọ́tìnì awòsánmọ̀ ń sún tábìlì mọ́ (2×), o sì lè gbé e pẹ̀lú ìka — ọ̀pá ìgbésẹ̀ nìkan ló dúró sí ibì kan; àpótí tìrẹ náà ń tóbi sí i, ìwòye sì ń padà sí i nígbà tí ó bá kan ọ́. Ìwòye ń tẹ̀lé ìjókòó tó ń ṣiṣẹ́ fúnra rẹ̀, ó sì ń jìnnà sẹ́yìn ní showdown fún ìwòye gbogbo. A lè pa èyí nínú Àṣàyàn ìlọsíwájú. Ní àkókò rẹ, bí káàdì gbangba kò bá hàn, ẹ̀dà kékeré wọn ń hàn ní òkè tábìlì; tẹ̀ ẹ́ láti fò sí àwọn káàdì kí o sì padà."],
          note: "Lórí fóònù àti tábìlẹ́ẹ̀tì, a dí ìsúnmọ́ fífún ti aṣàwákiri ní àkọ́kọ́ kí ìsúnmọ́ má bàa ṣẹlẹ̀ láìròtẹ́lẹ̀ láàárín ọwọ́; tún tàn án nínú Àṣàyàn ìlọsíwájú → Ojú olùlò bí o bá fẹ́." },
        { id: "protections",
          t: "Ààbò lọ́wọ́ wíwò àti Call àìròtẹ́lẹ̀",
          b: [
            "Ààbò àṣàyàn méjì: Ààbò wíwò ń pa káàdì rẹ mọ́ títí o fi fọwọ́ kàn wọ́n (ó wúlò nígbà tí ẹnìkan lè rí ojú rẹ), ààbò Call àìròtẹ́lẹ̀ sì ń dí bọ́tìnì Call fún ìgbà kúkúrú lẹ́yìn raise ńlá, kí ìfọwọ́kàn tí a pinnu fún call kékeré má bàa kan iye raise láìròtẹ́lẹ̀. Àwọn méjèèjì wà nínú Àṣàyàn ìlọsíwájú."] }
      ]
    },
    {
      id: "info", icon: "📊", title: "Pánẹ́lì ìsọfúnni",
      sections: [
        { id: "open",
          t: "Ṣíṣí pánẹ́lì",
          b: [
            "Nígbà eré, pánẹ́lì ìsọfúnni ń ṣí láti orí ojú-ewé (tàbí Alt+L / Alt+I), ó sì ní ojú-ewé mẹ́ta: Ìwé-àkọsílẹ̀, Àǹfààní àti Ìṣirò. Lórí fóònù ó ń léfòó lórí tábìlì; lórí ojú ńlá ó jẹ́ fèrèsé tí a lè fà àti yí ìwọ̀n rẹ̀ padà — di ìmúmú ⣿ mú láti gbé e, àwọn ẹ̀gbẹ́ láti yí ìwọ̀n padà. A ń rántí ipò rẹ̀."] },
        { id: "log",
          t: "Ìwé-àkọsílẹ̀ eré",
          b: [
            "Ojú-ewé Ìwé-àkọsílẹ̀ ń kọ gbogbo eré sílẹ̀ ní ọwọ́ kọ̀ọ̀kan: blinds, ìgbésẹ̀ kọ̀ọ̀kan pẹ̀lú iye, káàdì tí a ṣí àti àwọn olùborí, pẹ̀lú àwọ̀ fún kíka kíákíá. Bọ́tìnì ìkójáde ń fi ìwé-àkọsílẹ̀ pamọ́ gẹ́gẹ́ bí fáìlì bí o bá fẹ́ tún wo ìgbà eré kan lẹ́yìn náà."] },
        { id: "odds",
          t: "Àǹfààní (olùṣàbójútó àǹfààní)",
          b: [
            "Ojú-ewé Àǹfààní ń fi hàn, fún ọwọ́ rẹ lọ́wọ́lọ́wọ́, àǹfààní lójú ẹsẹ̀ láti parí pẹ̀lú ọ̀kọ̀ọ̀kan nínú ẹ̀ka ọwọ́ 10 — láti High Card dé Royal Flush — ọ̀kọ̀ọ̀kan pẹ̀lú àmì rẹ̀, ìdá-ọgọ́rùn-ún àti ọ̀pá. Ìfihàn ń di eérú nígbà tí o bá ṣe fold. Ó ń lo káàdì tìrẹ àti káàdì gbangba nìkan: kò rí nǹkan tí àwọn alátakò rẹ kò fi hàn."] },
        { id: "journal",
          t: "Ìwé-àkọsílẹ̀ ọwọ́ àti fèrèsé Ìwé-àkọsílẹ̀",
          b: [
            "Yàtọ̀ sí ìwé-àkọsílẹ̀ lójú ẹsẹ̀, a ń kọ ọwọ́ kọ̀ọ̀kan tí o ṣe sílẹ̀ nínú aṣàwákiri rẹ, ní ọ̀nà kan náà pẹ̀lú fáìlì ìwé-àkọsílẹ̀ .pdb ti oníbàárà ìjọba. Fèrèsé Ìwé-àkọsílẹ̀ (Àṣàyàn ìlọsíwájú → Ìfiránṣẹ́ ìwé-àkọsílẹ̀ → Ṣàkóso ìwé-àkọsílẹ̀…) ń ṣe àkójọ àwọn ìgbà eré rẹ, ó sì ń jẹ́ kí o ṣiṣẹ́ lórí wọn: wo ìgbà eré kan pẹ̀lú ìwádìí àti àfihàn, ṣe àlẹ̀mọ́ gẹ́gẹ́ bí eré, kó jáde gẹ́gẹ́ bí HTML tàbí ọ̀rọ̀ lásán, fi fáìlì .pdb àtilẹ̀wá pamọ́, tàbí kó .pdb tí oníbàárà kọ̀ǹpútà kọ sílẹ̀ wọlé. A lè pa ìgbà eré rẹ́ ní ọ̀kọ̀ọ̀kan tàbí gbogbo rẹ̀ lẹ́ẹ̀kan (pẹ̀lú ìmúdájú), ètò ìtọ́jú aládàáṣiṣẹ́ sì lè tọ́jú ọjọ́ 7, 30, 90, 180 tàbí 365 tó kẹ́yìn nìkan. A kì í yọ ìwé-àkọsílẹ̀ tí o kó wọlé fúnra rẹ kúrò láìfọwọ́kàn rárá. Ètò kejì ń ṣètò iye ìgbà eré tí a ń tọ́jú, a sì lè fa ọ̀wọ̀n àkójọ kí ó fẹ̀ sí i.",
            "Láti pa ọ̀pọ̀ ìgbà eré rẹ́ lẹ́ẹ̀kan, bọ́tìnì Yan… ń sọ àkójọ di àpótí àmì: sàmì sí àwọn tí o fẹ́ pa rẹ́, Pa rẹ́ sì ń yọ gbogbo wọn kúrò lẹ́yìn ìmúdájú kan ṣoṣo. Lórí kọ̀ǹpútà o tún lè lo Ctrl (⌘) + tẹ láti fi ìgbà eré kún un ní ọ̀kọ̀ọ̀kan, tàbí Shift + tẹ láti mú ìbú kan.",
            "Bọ́tìnì Ṣàyẹ̀wò ń ṣe àyẹ̀wò ọwọ́ lórí ìgbà eré kan, ó sì lè fi ìwé-àkọsílẹ̀ ránṣẹ́ sí iṣẹ́ àyẹ̀wò pokerth.net. Gbogbo nǹkan wà lórí ẹ̀rọ rẹ àfi bí o bá kó o jáde tàbí gbé e sókè ní gbangba."] },
        { id: "logopts",
          t: "Àṣàyàn ìwé-àkọsílẹ̀",
          b: [
            "Nínú Àṣàyàn ìlọsíwájú → Ìfiránṣẹ́ ìwé-àkọsílẹ̀ o lè tan tàbí pa ìkọsílẹ̀, kí o sì yan àlàfo kíkọ, pẹ̀lú ètò mẹ́ta kan náà bí oníbàárà kọ̀ǹpútà: lẹ́yìn ìgbésẹ̀ kọ̀ọ̀kan, lẹ́yìn ọwọ́ kọ̀ọ̀kan (àkọ́kọ́) tàbí lẹ́yìn eré kọ̀ọ̀kan. Àṣàyàn mìíràn ń kọ fáìlì .pdb sínú fódà tí o yàn, ó ń ṣe àtúnṣe rẹ̀ ní àlàfo yẹn, àti lẹ́ẹ̀kan sí i nígbà tí o bá kúrò ní ojú-ewé, kí irinṣẹ́ mìíràn lè tẹ̀lé eré lójú ẹsẹ̀."],
          note: "Kíkọ sínú fódà agbègbè nílò File System Access API: Chrome, Edge àti Opera kọ̀ǹpútà nìkan. Níbòmíràn, àṣàyàn náà ń ṣàlàyé ara rẹ̀, ìkójáde pẹ̀lú ọwọ́ láti fèrèsé Ìwé-àkọsílẹ̀ sì wà síbẹ̀. Aṣàwákiri lè rọ́pò fáìlì nìkan, kò lè fi kún un, nítorí náà irinṣẹ́ tí ń ka .pdb gbọ́dọ̀ tún un ṣí lẹ́yìn ìyípadà kọ̀ọ̀kan." },
        { id: "assist",
          t: "Olùrànlọ́wọ́ (agbára ọwọ́)",
          b: [
            "Ní òkè ojú-ewé Àǹfààní, àsíá olùrànlọ́wọ́ ń ka ọwọ́ rẹ fún ọ. Ṣáájú flop ó ń dárúkọ ọwọ́ ìbẹ̀rẹ̀ rẹ, ó sì ń fún un ní ìràwọ̀; láti flop lọ ó ń fi àkópọ̀ tó dára jù lọ́wọ́lọ́wọ́ hàn, àti lẹ́yìn ìṣàfarawé kíákíá, àǹfààní rẹ láti borí ọwọ́ ní ìdá-ọgọ́rùn-ún, pẹ̀lú ìwọ̀n àwọ̀ láti pupa (aláìlágbára) dé ewé (alágbára). Bí olùṣàbójútó àǹfààní, ó ń lo ìsọfúnni tí o lè rí nìkan.",
            "Ọ̀nà ìfihàn méjì wà nínú Àṣàyàn ìlọsíwájú → Àwọn ìjókòó: Àwọn apá (búlọ́ọ̀kù mẹ́wàá) tàbí ọ̀pá ìlọsíwájú àtijọ́. A lè pa gbogbo ẹ̀yà olùrànlọ́wọ́ nínú Àṣàyàn ìlọsíwájú → Olùrànlọ́wọ́.",
            "Lórí pokerth.net (gẹ́gẹ́ bí àlejò tàbí pẹ̀lú àkáǹtì) olùrànlọ́wọ́ kò sí, kí gbogbo òṣèré lè ní ìsọfúnni kan náà, bí ó ti rí nínú ètò kọ̀ǹpútà orí tábìlì. Ó ṣì wà nínú ìdánrawò àti lórí àwọn olùpín LAN / àdáni, àyàfi ní àwọn tábìlì ipò. Olùṣàbójútó àǹfààní tó wà nísàlẹ̀ ṣì wà."] },
        { id: "assistwin",
          t: "Olùrànlọ́wọ́ gẹ́gẹ́ bí fèrèsé tí ń léfòó",
          b: [
            "A lè yọ búlọ́ọ̀kù olùrànlọ́wọ́ kúrò nínú pánẹ́lì sínú fèrèsé kékeré tirẹ̀ tí ó máa ń wà lókè nígbà gbogbo: lo bọ́tìnì ìyọkúrò lórí búlọ́ọ̀kù náà, lẹ́yìn náà gbé e kí o sì yí ìwọ̀n rẹ̀ padà níbikíbi lórí tábìlì — ó wúlò láti máa wo agbára ọwọ́ rẹ láìṣí gbogbo pánẹ́lì. Bọ́tìnì ìdápadà ń dá a padà sínú ojú-ewé Àǹfààní, a sì ń rántí ipò rẹ̀. Nínú pánẹ́lì, ìmúmú kan láàárín Olùrànlọ́wọ́ àti àǹfààní ń jẹ́ kí o pín àyè láàárín wọn méjèèjì."] },
        { id: "stats",
          t: "Ìṣirò",
          b: [
            "Ojú-ewé Ìṣirò ń tọpinpin ìgbà eré rẹ: àwọn ọwọ́ tí a ṣe, flop tí a rí, showdown, ìwọ̀n ìborí àti bẹ́ẹ̀ bẹ́ẹ̀ lọ. A lè pa ìtọpinpin ìṣirò nínú Àṣàyàn ìlọsíwájú."] },
        { id: "hud",
          t: "HUD ìṣirò lórí àwọn ìjókòó",
          b: [
            "HUD ń so àpótí ìṣirò kékeré mọ́ ẹ̀gbẹ́ ìjókòó òṣèré kọ̀ọ̀kan, tí a kọ́ láti inú àwọn ọwọ́ tí o ti kọ sílẹ̀ nínú ìwé-àkọsílẹ̀ rẹ: iye ọwọ́ tí a ṣàkíyèsí, lẹ́yìn náà VPIP (bí ó ṣe máa ń fi owó sí i pre-flop fúnra rẹ̀ tó), PFR (raise pre-flop) àti AF (ìwọ̀n ìjàgídíjàgan), pẹ̀lú àwọ̀ láti onísùúrù dé oníjàgídíjàgan. Nísàlẹ̀ wọn, àmì kan ń ṣàkópọ̀ òṣèré náà ní ọ̀rọ̀ tí ó rọrùn — Afọkànbalẹ̀, onísùúrù; Aláìfarabalẹ̀, oníjàgídíjàgan àti bẹ́ẹ̀ bẹ́ẹ̀ lọ — lẹ́gbẹ̀ẹ́ àwo kékeré kan tí apá rẹ̀ tí ó tàn ń kà láti òsì sí ọ̀tún fún afọkànbalẹ̀ sí aláìfarabalẹ̀, àti láti ìsàlẹ̀ sí òkè fún onísùúrù sí oníjàgídíjàgan. Àmì náà ń hàn láti ọwọ́ àkọ́kọ́, ṣùgbọ́n ó ṣì ń ṣókùnkùn títí dé ọwọ́ 25, nígbà tí ó di ohun tí a lè gbẹ́kẹ̀lé. Tẹ àpótí kan fún fèrèsé àlàyé pẹ̀lú gbogbo nọ́ńbà (3-bet, continuation bet, fold sí 3-bet, ìgbìyànjú steal, ìwọ̀n showdown…), kí o sì fa àpótí kan láti gbé e bí ó bá bo nǹkan kan.",
            "HUD mọ ohun tí o ti rí ní tábìlì tìrẹ nìkan — ó ń ka ìwé-àkọsílẹ̀ ọwọ́ agbègbè rẹ, nítorí náà ìkọsílẹ̀ gbọ́dọ̀ wà ní títàn, nọ́ńbà sì ń ní ìtumọ̀ lẹ́yìn ọwọ́ tó pọ̀ tó. Ó wà ní pípa ní àkọ́kọ́: tàn án nínú Àṣàyàn ìlọsíwájú → Olùrànlọ́wọ́."] },
        { id: "handsbtn",
          t: "Ìwòye àkópọ̀ ọwọ́",
          b: [
            "Àmì àwọn ọwọ́ poker lórí aṣọ tábìlì ń ṣí ìwòye kíákíá ti àkópọ̀ 10 nígbàkúùgbà — ó wúlò nígbà tí o ń kẹ́kọ̀ọ́. A lè fi pamọ́ nínú Àṣàyàn ìlọsíwájú."] }
      ]
    },
    {
      id: "chat", icon: "💬", title: "Ìjíròrò àti àwùjọ",
      sections: [
        { id: "panels",
          t: "Ìjíròrò gbọ̀ngàn àti ìjíròrò eré",
          b: [
            "Ìjíròrò kan wà ní gbọ̀ngàn àti ọ̀kan ní tábìlì. Lórí fóònù, ìjíròrò eré ń léfòó lórí tábìlì; lórí ojú ńlá ó jẹ́ fèrèsé tí a lè fà àti yí ìwọ̀n rẹ̀ padà. Àmì kan lórí bọ́tìnì ìjíròrò ń ka àwọn ìfiránṣẹ́ tí a kò tíì kà.", "Fọwọ́ kan orúkọ ìnagijẹ nínú ìjíròrò láti ṣí káàdì olùṣeré; títẹ ọ̀tún tàbí títẹ̀ pẹ́ ń ṣí àkójọ: ìfiránṣẹ́ àdáni, fà yọ (ń kọ “Orúkọ: ” sínú àpótí), fojú fò, àkọsílẹ̀… A lè pa á ní Àwọn àṣàyàn ìlọsíwájú → Ìjíròrò.",
            "Nínú gbọ̀ngàn, ohùn máa ń dún nìkan nígbà tí ìfiránṣẹ́ bá ní orúkọ ìnagijẹ rẹ, tàbí fún ìfiránṣẹ́ àdáni. Agogo 🔔 tó wà lókè ìjíròrò ń pa á."] },
        { id: "typing",
          t: "Olùrànlọ́wọ́ títẹ̀",
          list: [
            "Tab ń parí orúkọ ìnagijẹ — tẹ Tab lẹ́ẹ̀kan sí i láti lọ láàárín àwọn tí ó bá a mu.",
            "↑ / ↓ ń lọ láàárín ìtàn ìfiránṣẹ́ tìrẹ.",
            "Bọ́tìnì emoji ń ṣí aṣàyàn kíkún; títẹ : tún ń dábàá emote bí o ṣe ń tẹ̀."] },
        { id: "emotes",
          t: "Emote àti smiley",
          b: [
            "Ìjíròrò ń yí kóòdù kúkúrú emote padà gẹ́gẹ́ bí oníbàárà kọ̀ǹpútà ìjọba ṣe ń ṣe: tẹ orúkọ kan láàárín àmì kọ́lọ́nì, yóò sì di emoji — :sunny: → ☀, :+1: → 👍, :joy: → 😂, :four_leaf_clover: → 🍀… a ṣe àtìlẹ́yìn fún kóòdù tí ó ju 1,900 lọ (gbogbo àkójọ GitHub). A tún ń yí smiley ọ̀rọ̀ àtijọ́ padà: :-) ;) :D xD :P <3 àti nǹkan bí ọgọ́rin mìíràn.",
            "Títẹ : ń ṣí fèrèsé àbá tí ó ń parí kóòdù bí o ṣe ń tẹ̀ (↑/↓ láti yan, Tab tàbí Enter láti gbà). A lè pa ìyípadà emoji pátápátá nínú Àṣàyàn ìlọsíwájú → Ìjíròrò."] },
        { id: "commands",
          t: "Àṣẹ ìjíròrò",
          b: [
            "Ìjíròrò ń lóye àṣẹ tí ó bẹ̀rẹ̀ pẹ̀lú /. Àwọn ẹlòmíràn ń rí méjì:"],
          keys: [
            ["/me <text>", "Ìfiránṣẹ́ ìgbésẹ̀, tí a fi hàn bí “* orúkọrẹ ọ̀rọ̀”"],
            ["/emoji <emoji>", "Ń ṣe ìhùwàsí emoji (ohun tí aṣàyàn ìhùwàsí ń fi ránṣẹ́)"]] },
        { id: "diagcmds",
          t: "Àṣẹ àyẹ̀wò",
          b: [
            "Gbogbo àwọn yòókù jẹ́ agbègbè: ìwọ nìkan ló ń rí ìdáhùn, a kò sì fi nǹkan kan ránṣẹ́ sí tábìlì. Tẹ /help láti rí gbogbo wọn. Àwọn tí ó wúlò jù:"],
          keys: [
            ["/help", "Fi gbogbo àṣẹ hàn"],
            ["/update", "Ṣàyẹ̀wò ẹ̀yà tuntun kí o sì sọ di tuntun"],
            ["/lang <code>", "Yí èdè padà (fún àpẹẹrẹ /lang fr)"],
            ["/sound on|off", "Tan / pa ohùn eré"],
            ["/zoom", "Tan / pa awòsánmọ̀ tábìlì"],
            ["/clear", "Pa ìjíròrò rẹ́ lórí ẹ̀rọ yìí"],
            ["/table", "Ìsọfúnni eré lọ́wọ́lọ́wọ́ (blinds, òṣèré, àkójọ)"],
            ["/diag · /netdbg · /fps", "Àyẹ̀wò ipò oníbàárà, nẹ́tíwọ̀ọ̀kì àti ìwọ̀n férémù"],
            ["/carddbg · /msglog · /audiodbg · /storage · /logdump · /seatdbg", "Àtúnṣe ìlọsíwájú (káàdì, ìlànà, ohùn, ibi ìpamọ́, ìjókòó)"],
            ["/copy", "Da ìdáhùn àṣẹ ìkẹyìn kọ sí agekuru"]] },
        { id: "privatemsg",
          t: "Ìfiránṣẹ́ àṣírí",
          b: [
            "Kọ̀wé sí òṣèré kan láìjẹ́ pé gbogbo gbọ̀ngàn ń kà á. Àpò lẹ́tà lẹ́gbẹ̀ẹ́ orúkọ kan nínú àkójọ òṣèré ń ṣí ìjíròrò pẹ̀lú rẹ̀; àpò lẹ́tà ní orí gbọ̀ngàn ń tún ìkẹyìn ṣí. A ń tọ́jú ìjíròrò lórí ẹ̀rọ yìí, wọ́n sì ṣì wà nígbà tí o bá padà, nítorí náà ìjíròrò tí o tún bẹ̀rẹ̀ lẹ́yìn ọjọ́ díẹ̀ ní ìtàn tirẹ̀ — nọ́ńbà pupa lórí àpò lẹ́tà ń fi ohun tí o kò tíì kà hàn, apẹ̀rẹ̀ ìdọ̀tí nínú àkọlé fèrèsé sì ń pa ìjíròrò rẹ́ pátápátá."],
          keys: [
            ["/msg <nickname> <text>", "Fi ìfiránṣẹ́ àṣírí ránṣẹ́ láti ìjíròrò gbọ̀ngàn"],
            ["/msg \"<nickname with spaces>\" <text>", "Bákan náà, nígbà tí orúkọ ìnagijẹ bá ní àlàfo"]],
          note: "Ìfiránṣẹ́ kò lè ju lẹ́tà 128 lọ. Olùpín kì í fi ìfiránṣẹ́ àṣírí jíṣẹ́ fún òṣèré tí ó jókòó ní tábìlì tí ó ń ṣeré lọ́wọ́, a sì ń tọ́jú ìtàn nínú aṣàwákiri yìí nìkan — kò tẹ̀lé ọ lọ sí ẹ̀rọ mìíràn." },
        { id: "reactions",
          t: "Ìhùwàsí emoji",
          b: [
            "Bọ́tìnì ìhùwàsí ń ṣí aṣàyàn ìhùwàsí ìṣípòpadà 30 (🎉, 😂, 😱, 🔥…) tí ń ṣiṣẹ́ pẹ̀lú ipa kan lókè ìjókòó rẹ, tí gbogbo ènìyàn ní tábìlì ń rí — títí kan àwọn òṣèré lórí oníbàárà kọ̀ǹpútà. A lè pa ìhùwàsí pátápátá nínú Àṣàyàn ìlọsíwájú."] },
        { id: "translate",
          t: "Láti lóye gbogbo ènìyàn",
          b: [
            "Nígbà tí ìtúmọ̀ ìjíròrò bá wà ní títàn, bọ́tìnì ìtúmọ̀ ń hàn lórí ìlà tí eku rẹ wà — tàbí lórí ìlà tí o fọwọ́ kàn, lórí ojú ìfọwọ́kàn — ó sì ń fi ìfiránṣẹ́ náà hàn ní èdè rẹ. A lè fi í hàn nígbà gbogbo lórí ìlà kọ̀ọ̀kan nínú Àṣàyàn ìlọsíwájú → Ìjíròrò, níbi tí àlàyé àwọn ìkékúrú tábìlì tí ó wọ́pọ̀ (gg, nh, utg…) náà wà."],
          note: "Ìtúmọ̀ ń lo iṣẹ́ Google Translate, ó sì ń ṣiṣẹ́ nínú gbogbo aṣàwákiri — ó nílò ìsopọ̀ ayélujára nìkan. A ń fi ìfiránṣẹ́ ránṣẹ́ sí iṣẹ́ ìtúmọ̀ nígbà tí o bá tẹ bọ́tìnì ìtúmọ̀ rẹ̀ nìkan, kì í ṣe láìfọwọ́kàn rárá." },
        { id: "social",
          t: "Àwọn òṣèré: àkọsílẹ̀, ìpè, ìfojúfò",
          b: [
            "Tẹ òṣèré èyíkéyìí — ní tábìlì tàbí nínú àkójọ gbọ̀ngàn — láti ṣí káàdì rẹ̀: àkọsílẹ̀ àti ìṣirò, pè é sí eré rẹ, tàbí fojú fò ó (a ń fi ìfiránṣẹ́ ìjíròrò rẹ̀ pamọ́; a lè dá ìfojúfò padà nígbàkúùgbà). A lè tan ìmúdájú ṣáájú ìpè/ìfojúfò nínú àṣàyàn."] }
      ]
    },
    {
      id: "lobby", icon: "🏛️", title: "Gbọ̀ngàn àti eré",
      sections: [
        { id: "list",
          t: "Àkójọ eré",
          b: [
            "Gbọ̀ngàn ń ṣe àkójọ gbogbo tábìlì lórí olùpín. Ìwọlé kọ̀ọ̀kan ń fi iye òṣèré hàn, irú eré, àmì àgádágodo nígbà tí a bá nílò ọ̀rọ̀ aṣínà tàbí ìpè, àti àmì ipò: “Ó ń dúró” (ewé — eré kò tíì bẹ̀rẹ̀, o lè darapọ̀ bí ìjókòó bá wà), “Ó ń lọ lọ́wọ́” (àwọ̀ gbígbóná — a lè wò ó lójú ẹsẹ̀ bí a bá gba òǹwòran láàyè) àti “Ó ti tì” (ó ṣókùnkùn). Tábìlì tí ó kún ń fi iye kíkún hàn, bí 10/10; àwọ̀ àmì ń tẹ̀lé àkòrí tí ó ń ṣiṣẹ́.",
            "Àkójọ àlẹ̀mọ́ ń dín àkójọ kù gẹ́gẹ́ bí oníbàárà kọ̀ǹpútà, yíyàn kọ̀ọ̀kan le ju ti ìṣáájú lọ: eré ṣíṣí nìkan → tún fi tábìlì tí ó kún pamọ́ → lẹ́yìn náà èyí tí kì í ṣe àṣírí nìkan, àṣírí nìkan, tàbí eré ipò nìkan. A ń rántí yíyàn rẹ. Àyè ìwádìí ń rí eré nípasẹ̀ orúkọ, àmì àwọn òṣèré sì ń ṣí àkójọ gbogbo ènìyàn lórí ayélujára, tí a lè wá nínú rẹ̀ àti tò."] },
        { id: "join",
          t: "Dídarapọ̀ àti wíwò",
          b: [
            "Yan eré ṣíṣí kan kí o sì darapọ̀ — àgádágodo túmọ̀ sí pé a nílò ọ̀rọ̀ aṣínà. A lè wo eré tí ó ń lọ lọ́wọ́ tí ó gba òǹwòran láàyè lójú ẹsẹ̀: o ń rí tábìlì àti ìjíròrò, ṣùgbọ́n káàdì àpò ṣì farapamọ́, o kò sì lè gbé ìgbésẹ̀."] },
        { id: "gameinfo",
          t: "Ìsọfúnni eré",
          b: [
            "Ṣáájú kí o tó darapọ̀, káàdì ìsọfúnni eré ń fi gbogbo ohun tí ó ṣàpèjúwe tábìlì hàn: irú eré, blinds àti bí wọ́n ṣe ń ga sí i (ìlọ́po méjì tàbí àkójọ pẹ̀lú ọwọ́), owó ìbẹ̀rẹ̀, àkókò ìgbésẹ̀, ìdádúró láàárín ọwọ́, àti àwọn tí ó ti jókòó."] },
        { id: "create",
          t: "Ṣíṣẹ̀dá eré",
          b: [
            "Ṣẹ̀dá tábìlì tìrẹ: orúkọ, iye òṣèré, owó ìbẹ̀rẹ̀, blind kékeré àkọ́kọ́ àti ìtòlẹ́sẹẹsẹ ìgbésókè, àkókò ìgbésẹ̀, àti bóyá a gba òǹwòran láàyè. Irú eré mẹ́rin ló wà: Déédéé (ẹnikẹ́ni), àwọn tí a forúkọ wọn sílẹ̀ nìkan, pẹ̀lú ìpè nìkan, àti Ranking (ó kà fún ipò ìjọba — a kò gba ọ̀rọ̀ aṣínà láàyè níbẹ̀). A lè fi ètò tí o fẹ́ràn pamọ́ kí o sì tún gbé wọn."] },
        { id: "invites",
          t: "Ìpè",
          b: [
            "Àwọn òṣèré lè pè ọ́ sí tábìlì wọn; o ń gba ìkìlọ̀ tí o lè gbà tàbí kọ̀. Ìpè ni ọ̀nà kan ṣoṣo láti wọ eré tí ó jẹ́ pẹ̀lú ìpè nìkan."] }
      ]
    },
    {
      id: "pthnet", icon: "🌐", title: "pokerth.net",
      sections: [
        { id: "account",
          t: "Àkáǹtì rẹ",
          b: [
            "Olùpín ayélujára ìjọba ni pokerth.net. Láti ṣeré níbẹ̀ o nílò àkáǹtì pokerth.net ọ̀fẹ́ — forúkọ sílẹ̀ lórí ojú-òpó náà, lẹ́yìn náà wọlé níbí pẹ̀lú orúkọ ìnagijẹ àti ọ̀rọ̀ aṣínà kan náà. Oníbàárà wẹ́ẹ̀bù yìí ń sopọ̀ mọ́ olùpín kan náà pẹ̀lú oníbàárà kọ̀ǹpútà: àkáǹtì kan náà, tábìlì kan náà, ipò kan náà, o sì lè jókòó ní tábìlì pẹ̀lú àwọn òṣèré kọ̀ǹpútà."] },
        { id: "ranked",
          t: "Eré ipò àti sáà",
          b: [
            "Eré irú Ranking ń kà fún ipò sáà ìjọba. Àkọsílẹ̀ rẹ nínú ìṣàfilọ́lẹ̀ ń fi hàn ìgbà tí o darapọ̀, Ipò rẹ ní sáà lọ́wọ́lọ́wọ́, Àmì, àròpín àti eré tí o ṣe, pẹ̀lú àbájáde rẹ tuntun. Eré déédéé (tí kì í ṣe ti ipò) jẹ́ fún ìgbádùn nìkan, kò sì yí nǹkan kan padà.",
            "Òṣèré èyíkéyìí tí ó ní àkáǹtì pokerth.net lè ṣẹ̀dá tábìlì Ranking; àwọn àlejò kò lè darapọ̀ mọ́ eré ipò tàbí ṣẹ̀dá wọn, eré déédéé nìkan ni wọ́n ń ṣe. Tábìlì Ranking ní àyè fún òṣèré 10, kò ní ọ̀rọ̀ aṣínà, ó sì ń bẹ̀rẹ̀ fúnra rẹ̀ ní kété tí ó bá kún. Ó ń lo àpẹẹrẹ Ranking, ìyẹn ọ̀nà “5/5”: ìṣẹ́jú-àáyá 5 fún ìgbésẹ̀ kọ̀ọ̀kan, ìṣẹ́jú-àáyá 5 láàárín àwọn ọwọ́, chip 10,000 àti blind kékeré 50 tí ó ń di ìlọ́po méjì ní gbogbo ọwọ́ 11 — ó yára, ó sì dọ́gba fún gbogbo ènìyàn, nítorí náà àwọn eré máa ń kúrú, a sì lè fi wọ́n wé ara wọn jálẹ̀ sáà."] },
        { id: "rankhow",
          t: "Bí a ṣe ń ṣírò ipò",
          b: [
            "Nínú eré ipò kọ̀ọ̀kan, ipò tí o parí sí ń mú àmì wá: 15 fún àkọ́kọ́, lẹ́yìn náà 9, 6, 4, 3, 2 àti 1 títí dé keje; ìkẹjọ dé ìkẹwàá kò gba nǹkan kan. Tábìlì kan ń pín àmì 40 lápapọ̀.",
            "Àmì rẹ kì í ṣe àròpọ̀ àwọn àmì wọ̀nyí ṣùgbọ́n àròpín rẹ fún eré kọ̀ọ̀kan, tí a ṣàtúnṣe pẹ̀lú ìwọ̀n kan tí ń pọ̀ sí i pẹ̀lú iye eré tí a ṣe: àbájáde rere díẹ̀ kò tó láti dúró lókè, ó tún nílò ìdúróṣinṣin — bí o ṣe ń ṣeré sí i, bẹ́ẹ̀ ni Àmì rẹ ń súnmọ́ àròpín rẹ gidi. Sáà kọ̀ọ̀kan ń gba oṣù mẹ́ta: ní ìyípadà a ń pamọ́ gbogbo nǹkan, àwọn ìkà sì ń bẹ̀rẹ̀ láti òdo, àwọn sáà àtẹ̀yìnwá sì ṣì wà. Nínú eré, bọ́tìnì pẹpẹ ìṣẹ́gun ń fi ipò sáà àwọn òṣèré tábìlì rẹ hàn."],
          note: "Olùpín ipò pokerth.net ló ń ṣètò ìwọ̀n àmì àti àgbékalẹ̀ gangan, wọ́n sì lè yí padà; àwọn ojú-ewé lórí ojú-òpó ni ìtọ́kasí." },
        { id: "rankings",
          t: "Àwọn ojú-ewé ipò",
          b: [
            "Ohun ipò ń ṣí ipò ìjọba PokerTH, tí a lè wá nípasẹ̀ òṣèré, pẹ̀lú àwọn ipò àwùjọ (BBC, WEC). Bí ipò kò bá ṣe pàtàkì sí ọ, a lè fi ohun náà pamọ́ nínú Àṣàyàn ìlọsíwájú → Àwùjọ."] },
        { id: "cups",
          t: "Àwọn ife àwùjọ: BBC àti We Cup",
          b: [
            "Àwùjọ méjì ń ṣe ìdíje tiwọn lórí pokerth.net, ọ̀kọ̀ọ̀kan pẹ̀lú ojú-òpó àti ipò tirẹ̀. Best Brainies Cup (BBC) jẹ́ ìdíje onípele tí a bí ní 2013: o ń gòkè láti Step 1 dé Step 4, sáà tuntun sì ń bẹ̀rẹ̀ lẹ́yìn eré Step 4 kọ̀ọ̀kan, nígbà tí a bá fún ẹnìkan ní ife. We Cup (WeC) ní ìwọ̀n tirẹ̀, tí ó tàn kálẹ̀ jù — àmì 75 fún ipò àkọ́kọ́, lẹ́yìn náà 45, 30, 20… — àmì rẹ̀ sì ń ṣàtúnṣe àròpín rẹ gẹ́gẹ́ bí iye eré tí o ti ṣe ní ìfiwéra pẹ̀lú àwọn ọmọ ẹgbẹ́ mìíràn.",
            "Àwọn ipò méjèèjì ń ṣí láti bọ́tìnì ife ẹ̀yẹ, lẹ́gbẹ̀ẹ́ ipò PokerTH. Ètò tábìlì àwọn ìdíje wọ̀nyí wà gẹ́gẹ́ bí àpẹẹrẹ nígbà tí o bá ń ṣẹ̀dá eré (BBC Step 1 dé 4, WEC, WEC Monthly Final àti WEC Grand Final), kí o lè ṣe ìdánrawò lábẹ́ ipò kan náà. Àwọn alábòójútó ife nìkan ló ń ṣẹ̀dá àwọn eré ìjọba: àwọn òṣèré ń forúkọ sílẹ̀ lórí ojú-òpó ife náà tàbí nínú àkọlé àpéjọ rẹ̀, eré WEC ojoojúmọ́ ní 22:00 (àkókò olùpín) kò sì nílò ìforúkọsílẹ̀. Àwọn àpẹẹrẹ wà fún ìdánrawò nìkan, wọn kò sì ṣẹ̀dá eré ife gidi."],
          note: "A lè fi àwọn àkóónú wọ̀nyí pamọ́ lẹ́ẹ̀kan nínú Àṣàyàn ìlọsíwájú → Àwùjọ bí àwọn ife kò bá wù ọ́." },
        { id: "bbc", t: "BBC (Best Brainies Cup)",
          b: ["BBC jẹ́ ìdíje onípele mẹ́rin, tí àwùjọ tirẹ̀ ń darí lórí pokerth.net láti ọdún 2013. O ń gòkè pẹ̀lú tíkẹ́ẹ̀tì: ní Step 1, àwọn òṣèré méjì àkọ́kọ́ ń gba tíkẹ́ẹ̀tì Step 2; ní Step 2 àti Step 3, àwọn méjì àkọ́kọ́ ń gòkè ní ìpele kan, ẹni kẹta sì ń pa tíkẹ́ẹ̀tì rẹ̀ mọ́. Step 4 ni ìparí ìdíje: a fún ni ife, sáà parí, tuntun sì bẹ̀rẹ̀ — a tún àwọn tíkẹ́ẹ̀tì ṣe sí òdo nígbà náà. A ń yan olùborí sáà láti inú ipò sáà.",
              "A ń ṣe àwọn eré ní ojoojúmọ́ ní 19:30, 21:30, 23:15 àti 01:00, àkókò Berlin (CET/CEST). Àwọn alábòójútó BBC nìkan ló ń ṣí àwọn tábìlì tí wọ́n sì ń pe àwọn òṣèré: bí kò bá sí alábòójútó kankan, eré kò ní wáyé. Eré kan nílò òṣèré 10 (Step 4 tún wúlò pẹ̀lú 9 bí 10 bá ti forúkọ sílẹ̀). A ń fi Step 4 sí ọjọ́ kan ní kété tí òṣèré 10 bá ní tíkẹ́ẹ̀tì Step 4: Ọjọ́ Ẹtì àkọ́kọ́ ní 19:30, ó kéré tán ní ọjọ́ 10 lẹ́yìn náà; bí òṣèré tí ó forúkọ sílẹ̀ bá kéré ju 10 lọ, a ó sún un síwájú ní ọjọ́ 8 sí àkókò BBC tó kàn, títí òṣèré 10 yóò fi forúkọ sílẹ̀.",
              "Forúkọ sílẹ̀ lórí ojú-òpó BBC — tàbí pẹ̀lú “Forúkọ sílẹ̀ fún BBC” nínú táàbù Àwọn ìṣẹ̀lẹ̀ ti ìròyìn àpéjọ — títí di ìṣẹ́jú 20 ṣáájú ìbẹ̀rẹ̀. Ọ̀rẹ́ tàbí alábòójútó lè forúkọ rẹ sílẹ̀, ṣùgbọ́n ìwọ ni o ṣì ni ojúṣe láti ṣeré tàbí láti fagilé. Bí o kò bá lè ṣe eré Step 2, 3 tàbí 4, fagilé (tàbí béèrè nínú BBC Shoutbox) ó kéré tán ìṣẹ́jú 20 ṣáájú ìbẹ̀rẹ̀, bí bẹ́ẹ̀ kọ́ ìwọ yóò sábà pàdánù tíkẹ́ẹ̀tì náà. Àkáǹtì PokerTH kan fún òṣèré kọ̀ọ̀kan; a retí pé o ti ṣe eré ipò PokerTH 10 ó kéré tán pẹ̀lú àbájáde tó bójú mu — àwọn alábòójútó ló ń pinnu.",
              "Ipò sáà ń ka àmì gẹ́gẹ́ bí ipò tí o parí sí: ní Step 1, àmì 10 fún ipò àkọ́kọ́ títí dé 1 fún ipò kẹwàá; Step 2 ń ṣe wọ́n ní ìlọ́po méjì (20 sí 2), Step 3 ní ìlọ́po mẹ́ta (30 sí 3), Step 4 sì ní ìlọ́po mẹ́rin (40 sí 4). Àmì rẹ (score) ni àmì rẹ fún eré kọ̀ọ̀kan tí a ṣe ní ìlọ́po pẹ̀lú ìwọ̀n kan tí ó ń pọ̀ sí i pẹ̀lú iye eré tí o ṣe: 1 lẹ́yìn eré 1, 2 lẹ́yìn eré 2, 3 lẹ́yìn eré 4, 4 lẹ́yìn eré 8, 5 lẹ́yìn eré 16. Ṣíṣeré nígbà gbogbo ń fún ọ ní ẹ̀bùn kékeré, ṣùgbọ́n àmì gíga ṣì nílò àbájáde rere.",
              "Ṣọ́ ìjíròrò eré ní àwọn ìṣẹ́jú àkọ́kọ́: bí a bá gbọdọ̀ tún eré bẹ̀rẹ̀, tẹ̀lé ìtọ́sọ́nà alábòójútó. Bí ìsopọ̀ rẹ bá já ní kété lẹ́yìn ìbẹ̀rẹ̀, sọ bẹ́ẹ̀ nínú BBC Shoutbox. Alábòójútó tábìlì ń ròyìn àbájáde; bí ó bá kúrò kí eré tó parí, òṣèré kan lè fi àbájáde sí Shoutbox pẹ̀lú ìjápọ̀ ìṣàyẹ̀wò àkọsílẹ̀ (nínú ìṣàfilọ́lẹ̀ yìí: fèrèsé Ìwé-àkọsílẹ̀ → “Ṣàyẹ̀wò lórí pokerth.net”)."],
          note: "Jẹ́ onínúure àti oníwà ọmọlúàbí. A kò fààyè gba àkáǹtì púpọ̀ àti ìforúkọsílẹ̀ tí a yí padà; bí o bá ń pín ìsopọ̀ Íńtánẹ́ẹ̀tì pẹ̀lú òṣèré mìíràn, sọ fún alábòójútó kí o tó ṣeré. Ojú-òpó BBC àti ìwé ìtọ́sọ́nà àwọn òṣèré rẹ̀ ni ìtọ́kasí: àwọn òfin lè yí padà." },
        { id: "wec", t: "We Cup (WeC)",
          b: ["We Cup (WeC, tí a tún ń kọ ní WEC) jẹ́ ife àwùjọ tí àwọn alábòójútó tirẹ̀ ń darí lórí pokerth.net, pẹ̀lú ojú-òpó àti ipò tirẹ̀. Àwọn alábòójútó WeC nìkan ló ń ṣẹ̀dá àwọn eré rẹ̀: eré ojoojúmọ́ ní 22:00 (àkókò olùpín) kò nílò ìforúkọsílẹ̀. Ipò oṣooṣù ń yọrí sí Ìparí Oṣooṣù, ọdún sì ń parí pẹ̀lú Ìparí Ńlá.",
              "Láti kópa, o nílò ó kéré tán eré ipò 300, ó kéré tán 60% àpapọ̀ ipò 1 dé 4 nínú ipò All-Time tí ó hàn lórí pírófáìlì rẹ, àti sáà méjì tí ó ti parí. Fún àwọn ògbóǹtarìgì — eré tí ó ju 500 lọ àti sáà mẹ́rin tí ó ti kọjá — òṣùwọ̀n náà ni àròpín 5.75 lórí eré 300 tó kẹ́yìn: àròpín oníwọ̀n ti sáà lọ́wọ́lọ́wọ́ àti sáà mẹ́ta tí ó ṣáájú rẹ̀, níbi tí àròpín sáà kọ̀ọ̀kan ti ń ka gẹ́gẹ́ bí iye eré tí a ṣe nínú rẹ̀.",
              "Ìparí Oṣooṣù: láti 2019, tábìlì ìparí kan ṣoṣo fún òṣèré 10. Àwọn 10 tó ga jù lọ nínú ipò oṣooṣù ló yege, pẹ̀lú àwọn adípò mẹ́ta. Tábìlì náà ń ṣí ní 22:00 ó pẹ́ jù, a sì ń pe àwọn òṣèré tó yege tí wọ́n wà nínú gbọ̀ngàn; bí gbogbo 10 bá wà níbẹ̀, eré bẹ̀rẹ̀ lẹ́sẹ̀kẹsẹ̀, bí bẹ́ẹ̀ kọ́ àwọn alábòójútó ń dúró títí di 22:05, lẹ́yìn náà wọ́n á pe àwọn òṣèré ipò 11, 12 àti 13. Ètò: chip 10,000, blind kékeré 50, àwọn blind ń di ìlọ́po méjì ní gbogbo ọwọ́ 25, ìṣẹ́jú-àáyá 15 láti ṣe ìgbésẹ̀, ìdádúró ìṣẹ́jú-àáyá 7.",
              "Ìparí Ńlá: ní ìbẹ̀rẹ̀ ọdún tó tẹ̀lé e, láàárín àwọn olùborí Ìparí Oṣooṣù àti àwọn 10 tó ga jù lọ nínú ipò ọdún WeC tí wọn kò borí Ìparí Oṣooṣù kankan; a ń sọ fún àwọn òṣèré tó yege nípasẹ̀ ìfiránṣẹ́ àdáni lẹ́yìn Ìparí Oṣù Kejìlá. Àwọn ìdíje ààbọ̀-ìparí lórí tábìlì méjì ló ń pinnu àwọn 10 tí yóò wọ ìparí. Ètò: chip 10,000, blind kékeré 50, àwọn blind ń di ìlọ́po méjì ní gbogbo ọwọ́ 35, ìṣẹ́jú-àáyá 25 láti ṣe ìgbésẹ̀, ìdádúró ìṣẹ́jú-àáyá 7. Àwọn àpẹẹrẹ WEC, WEC Monthly Final àti WEC Grand Final ń ṣe àdàkọ ètò wọ̀nyí fún ìdánrawò."],
          note: "Àkáǹtì kan fún òṣèré kọ̀ọ̀kan: láti yí àkáǹtì padà, béèrè lọ́wọ́ Ìṣàkóso WeC. A kò fàyè gba èébú, ìfòòró àti ìyànjẹ, Ìṣàkóso WeC ló sì ń bójú tó ìwà àìtọ́ èyíkéyìí. Ojú-òpó WeC àti àkọlé àpéjọ rẹ̀ ni ìtọ́kasí: àwọn òfin lè yípadà." },
        { id: "forumcups",
          t: "Ife àpéjọ àti ìṣẹ̀lẹ̀",
          b: [
            "Àpéjọ pokerth.net tún ń gbàlejò Monthly Cup, ìdíje oṣooṣù níbi tí a ti ń pín àwọn òṣèré sí tábìlì Gold, Silver àti Bronze kí a tó dé akọni oṣù náà ládé, pẹ̀lú ife pàtàkì lẹ́ẹ̀kọ̀ọ̀kan jálẹ̀ ọdún.",
            "A ń tẹ ìforúkọsílẹ̀, àkókò, ètò tábìlì àti àbájáde jáde lórí àpéjọ, a sì ń ṣe àwọn eré lórí olùpín ìjọba bí èyíkéyìí mìíràn. Àkáǹtì pokerth.net tó láti tẹ̀lé àbájáde; láti wọ ife kan, lo àkọlé àpéjọ tí ó bá a mu. Àwọn òṣèré tún lè forúkọ sílẹ̀ fún Monthly Cup tààrà lórí ojú-òpó rẹ̀, monthlycup.pokerth.net."] },
        { id: "forumnews",
          t: "Ìròyìn àpéjọ ní gbọ̀ngàn",
          b: [
            "Bọ́tìnì ìwé ìròyìn ní orí gbọ̀ngàn ń ṣí àwọn àròkọ tuntun láti àpéjọ pokerth.net, ìwọlé kan fún àkọlé kọ̀ọ̀kan, àpéjọ kọ̀ọ̀kan pẹ̀lú àwọ̀ tirẹ̀. Àmì lórí bọ́tìnì ń ka àwọn àròkọ tí a kò tíì kà; ṣíṣí àròkọ kan (ojú-ewé tuntun) ń sàmì sí i bí èyí tí a ti kà, “Sàmì sí gbogbo rẹ̀ bí èyí tí a ti kà” sì ń pa gbogbo rẹ̀ rẹ́ lẹ́ẹ̀kan.",
            "Àfikún wẹ́ẹ̀bù ni èyí: a lè fi bọ́tìnì pamọ́ nínú Àṣàyàn ìlọsíwájú (“Bọ́tìnì àpéjọ ní orí gbọ̀ngàn”).",
            "Ojú-ewé “Àwọn ìṣẹ̀lẹ̀” ń fi àwọn eré BBC tí ń bọ̀ hàn, eré WEC ojoojúmọ́ àti Monthly Cup tó kàn pẹ̀lú iye àwọn òṣèré tí ó forúkọ sílẹ̀, àti àwọn tí ó borí kẹ́yìn nínú BBC, WEC àti Monthly Cup. Àkókò wà ní àkókò agbègbè rẹ; àmì ↗ nìkan ló ń ṣí ojú-ìwé àwùjọ. Àṣàyàn “Fi àkóónú àwùjọ hàn (BBC / WEC)” ń fi ojú-ewé yìí pamọ́.",
            "A ṣe àkójọ àwọn eré tí ń bọ̀ ní ìrọ̀lẹ́ kọ̀ọ̀kan. Tẹ ìṣẹ̀lẹ̀ kan láti yàn án: bọ́tìnnì ìsàlẹ̀ ń tẹ̀lé e (ìforúkọsílẹ̀ fún BBC tàbí Monthly Cup; eré WEC ojoojúmọ́ ní 22:00 àkókò olupin kò nílò ìforúkọsílẹ̀). Eré BBC tí ó ní ìforúkọsílẹ̀ tún ń ṣí sílẹ̀ láti fi àwọn tí ó forúkọ sílẹ̀ hàn, àwọn alábòójútó BBC ní àwọ̀ wúrà."] },
        { id: "avatars",
          t: "Afàtá àti àsíá",
          b: [
            "Lórí pokerth.net, a ń pín afàtá rẹ fún àwọn òṣèré mìíràn nípasẹ̀ olùpín afàtá, a sì lè fi àsíá orílẹ̀-èdè kékeré hàn lórí àpótí òṣèré. Àwọn méjèèjì jẹ́ àṣàyàn, a sì lè ṣètò wọn nínú àṣàyàn.", "Láti fi àsíá rẹ hàn: www.pokerth.net → User Control Panel → Profile → Edit profile → Country → Submit. Yóò farahàn nígbà tí o bá wọlé lẹ́ẹ̀kan sí i. Àwọn àlejò kò ní àsíá."] }
      ]
    },
    {
      id: "offline", icon: "🏋️", title: "Ọ̀nà ìdánrawò",
      sections: [
        { id: "what",
          t: "Kí ni ó jẹ́",
          b: [
            "Ọ̀nà agbègbè / ìdánrawò jẹ́ eré kíkún pẹ̀lú alátakò kọ̀ǹpútà: kò sí ìsopọ̀, kò sí àkáǹtì, kò sí ohun tí o lè pàdánù. Nígbà tí o bá ti fi ìṣàfilọ́lẹ̀ sórí ẹ̀rọ (tàbí tí o ti ṣèbẹ̀wò lẹ́ẹ̀kan), ó ń ṣiṣẹ́ láìsí ayélujára pátápátá — ó dára fún kíkọ́ eré, dídánwò ojú olùlò tàbí lílo àkókò ní ọ̀nà ọkọ̀ òfurufú."] },
        { id: "setup",
          t: "Ṣíṣètò eré",
          b: [
            "Yan iye alátakò, owó ìbẹ̀rẹ̀, blinds àti ìtòlẹ́sẹẹsẹ ìgbésókè, àti ìyára eré. A lè ṣàtúnṣe ìtò àwọn bot àti ìṣòro wọn nínú Àṣàyàn ìlọsíwájú → Eré agbègbè — láti alátakò pẹ̀lẹ́ dé tábìlì àdàpọ̀ tí ó le jù."] },
        { id: "trophies",
          t: "Àwọn ife ẹ̀yẹ",
          b: [
            "Ọ̀nà ìdánrawò ní ìlọsíwájú tirẹ̀: ife ẹ̀yẹ 28 ní ẹ̀ka mẹ́fà (ìlọsíwájú, ọgbọ́n, ọ̀nà eré, àwọn ọ̀nà, ìgbádùn àti àṣírí kan) ń ṣí bí o ṣe ń ṣeré — àwọn ọwọ́ tí a ṣe, eré tí a borí, bluff ńlá, ọwọ́ àrà àti bẹ́ẹ̀ bẹ́ẹ̀ lọ. Ìlọsíwájú ife ẹ̀yẹ rẹ ń kójọ pọ̀, ó sì ń dapọ̀ láàárín ẹ̀rọ nígbà tí ìmúṣọ̀kan ètò àkáǹtì bá ń ṣiṣẹ́.", "Gba ife ẹ̀yẹ tó pọ̀ tó, ipò kẹrin yóò sì fara hàn lórí ojú ìwọlé: Àwọn eré kékeré. Àwọn eré rẹ̀ yóò ṣí lọ́kọ̀ọ̀kan bí o ṣe ń gba ife ẹ̀yẹ sí i — èwo ló kàn yóò jẹ́ àṣírí títí yóò fi ṣí.", "Bí olupin bá ti tan Gbọ̀ngàn Òkìkí àwọn eré kékeré (🏆), àwọn àmì tó dára jù rẹ lè hàn níbẹ̀ fún gbogbo òṣèré — tí o bá gbà nìkan. Yan Bi mí léèrè, Nígbà gbogbo tàbí Láéláé nínú Àṣàyàn ìlọsíwájú › Àwùjọ; « Yọ àwọn àmì mi kúrò » nínú tábìlì 🏆 ń yọ gbogbo wọn kúrò.", "Gbogbo pátákó, eré kọ̀ọ̀kan, tún wà nínú Ipò › Àwọn eré kékeré."] },
        { id: 'rivals', t: 'Àwọn alátakò',
          b: ['Bọ́ọ̀tì ìdánrawò kọ̀ọ̀kan ní àwòrán tirẹ̀. Ọgbọ̀n wọ àwọn ẹ̀dá ìtàn ilé-iṣẹ́ avatar; 25 yòókù jẹ́ alátakò tí o lè gba ojú wọn. Lé alátakò jáde fúnra rẹ láti gbà á; gbogbo ọ̀nà ìṣeré tún ní ọ̀gá (👑), tí a ń gbà nípa bíborí tábìlì tí ó jókòó sí. Àwọn ojú tí o gbà máa hàn ní ilé-iṣẹ́ avatar lábẹ́ Ṣẹ̀dá › Àwọn ẹ̀dá ìtàn › Àwọn alátakò, ó ṣetán láti lò àti láti ṣàtúnṣe.', 'Pẹ̀lú àkọọ́lẹ̀, àwọn ojú tí o gbà máa ń tẹ̀lé ọ lórí gbogbo ẹ̀rọ, bí àwọn ife-ẹ̀yẹ; fáìlì ìpamọ́ náà ń pa wọ́n mọ́.'] },
        { id: "learn",
          t: "Ibi tó dára láti kẹ́kọ̀ọ́",
          b: [
            "Gbogbo ohun tí ó wà nínú àwọn orí yòókù ń ṣiṣẹ́ níbí náà: olùṣàbójútó àǹfààní, ìfihàn olùrànlọ́wọ́, yíyàn ṣáájú, ọ̀nà àbùjá kọ́kọ́rọ́. Ọ̀nà ìdánrawò ni ibi tó dára jù láti gbìyànjú wọn láìsí ìfúnpá kí o tó lọ sí pokerth.net."] }
      ]
    },
    {
      id: "style", icon: "🎨", title: "Ọ̀nà àti ohùn",
      sections: [
        { id: "themes",
          t: "Àwọn àkòrí",
          b: [
            "Ẹ̀ka Ọ̀nà nínú Àṣàyàn ìlọsíwájú ń yí ìrísí gbogbo oníbàárà padà. Àwọn àpẹẹrẹ ń ṣètò gbogbo nǹkan pẹ̀lú ìfọwọ́kàn kan (kasínò ewé àtijọ́, ìrísí ìjọba PokerTH…); nísàlẹ̀ wọn, àwọn apá ọ̀tọ̀ọ̀tọ̀ ń jẹ́ kí o ṣàtúnṣe àwọn àwọ̀, aṣọ tábìlì àti ojú káàdì lọ́tọ̀ọ̀tọ̀ — yí apá èyíkéyìí padà, àdàpọ̀ rẹ yóò sì di àkòrí tìrẹ. A ń yan ọ̀nà dúdú, ìmọ́lẹ̀ tàbí aládàáṣiṣẹ́ nínú Ojú olùlò, yíyàn rẹ sì ń ṣiṣẹ́ lójú ẹsẹ̀, lórí gbogbo ojú, a sì ń rántí wọn."] },
        { id: "tablelook",
          t: "Tábìlì, káàdì, ìjókòó",
          b: [
            "Yàtọ̀ sí àkòrí, a lè pàrọ̀ ọ̀pọ̀ nǹkan lọ́tọ̀ọ̀tọ̀: ìsàlẹ̀ tábìlì, àwọn káàdì, ẹ̀yìn káàdì (bá àwọn káàdì mu fúnra rẹ̀ tàbí kó àwòrán tìrẹ wọlé), àwo olùpín káàdì àti blinds, ọ̀nà bọ́tìnì ìgbésẹ̀, àti àpò ìjókòó pípé tí ń yí ìrísí àpótí òṣèré padà. Yan gbogbo nǹkan nínú Àṣàyàn ìlọsíwájú → Ọ̀nà; àwọn ìyípadà ń hàn lójú ẹsẹ̀ ní tábìlì."] },
        { id: 'layouts', t: "Ìṣètò: Òde òní / Àtijọ́",
          b: ["Lórí kọ̀ǹpútà, « Àṣàyàn ìlọsíwájú → Ojú olùlò → Ìṣètò » ní ètò ìfihàn méjì: Òde òní, èyí tó wọ́pọ̀, àti Àtijọ́, gbàgede àti tábìlì ètò PokerTH àtijọ́ ti kọ̀ǹpútà. O lè yí padà nígbàkúgbà, kódà láàárín eré; lórí fóònù tàbí nínú fèrèsé kékeré, Òde òní ni nígbà gbogbo.",
            "Nínú Àtijọ́, àkójọ « Àwọn ètò » ti tábìlì ń yí àrà tábìlì, àpò káàdì àti ẹ̀yìn káàdì padà, pẹ̀lú àwòrán àkọ́wò. Àwọn bọ́tìnnì ní tábìlì:"],
          keys: [["Ctrl+F", "Ojú kíkún"], ["Ctrl+H", "Àwọn ọwọ́"], ["Ctrl+L", "Ìwé-àkọsílẹ̀"], ["Ctrl+A", "Kò sí níbẹ̀"], ["Ctrl+C", "Àǹfààní"], ["Alt+C", "Ìjíròrò"], ["Ctrl+X", "Kúrò"], ["Shift", "Dúró / Bẹ̀rẹ̀"]] },
        { id: "music",
          t: "Aṣeré orin",
          b: ["Ní ìta ìdíje, bọ́tìnnì àmì orin ní orí ojú-ewé ń ṣí aṣeré orin; nígbà tí orin bá ń dún, ó máa di àwọn ọ̀pá ìdọ́gba ohùn aláwọ̀ wúrà. Nígbà ìdíje, bọ́tìnnì gbohùngbohùn ní aṣeré kékeré lábẹ́ ìwọ̀n ohùn àwọn ìró ìdíje: orin tó ń dún, èyí tó ṣáájú / dá dúró / èyí tó kàn, ìwọ̀n ohùn orin àti ìjápọ̀ sí aṣeré kíkún.",
              
            "Ohun orin nínú àkójọ orí ojú-ewé ń ṣí aṣeré orin lounge kékeré: yan orin láti inú àkójọ orin, ṣe é/dá dúró, èyí tó ṣáájú/èyí tó kàn, dà á pọ̀, àti tún orin kan ṣe, gbogbo àkójọ tàbí kò sí. A ń rántí ìró, orin tí a yàn àti ọ̀nà àtúnṣe. Ìṣeré kì í bẹ̀rẹ̀ fúnra rẹ̀ rárá — aṣàwákiri nílò ìfọwọ́kàn — aṣeré náà sì dá dúró pátápátá yàtọ̀ sí ohùn eré.",
            "Àtàǹpàkò méjì nísàlẹ̀ orúkọ orin ń sọ bóyá o fẹ́ràn ohun tí ó ń dún. Ìbò àìlórúkọ kan fún ẹ̀rọ kọ̀ọ̀kan, títí kan rédíò, o sì lè yí i padà tàbí mú un padà nígbàkúùgbà; àfi bí alábòójútó bá ṣí àpapọ̀ payá, àtàǹpàkò tìrẹ nìkan ni o ń rí.",
            "Ìràwọ̀ tó wà lẹ́gbẹ̀ẹ́ àwọn àtàǹpàkò ń fi orin náà kún Àwọn àyànfẹ́, àkójọ orin tí o ń yàn nínú táàbù Àwọn àkójọ orin lẹ́gbẹ̀ẹ́ Gbogbo orin; tún tẹ̀ ẹ́ láti yọ ọ́ kúrò. Rédíò tó ní ìràwọ̀ máa ń lọ sí òkè táàbù Àwọn rédíò. Àwọn àyànfẹ́ máa ń wà lórí ẹ̀rọ yìí, pẹ̀lú àkọọ́lẹ̀ tí a forúkọ sílẹ̀, wọ́n á tẹ̀lé ọ lọ sí àwọn ẹ̀rọ rẹ mìíràn.", "Lórí iPhone àti iPad, aṣeré ń lo ìṣeré lásán ní àkọ́kọ́, kí orin lè máa bá a lọ pẹ̀lú CarPlay, Bluetooth tàbí ojú tí a tì; a ń ṣètò ìró pẹ̀lú bọ́tìnì ẹ̀rọ tàbí ọkọ̀. Àṣàyàn “Ìró nínú ìṣàfilọ́lẹ̀” ń dá ọ̀pá ìró, ìwọ̀ntúnwọ̀nsì àti mítà VU padà, ṣùgbọ́n ohùn lè máa dá dúró nínú ọkọ̀."] },
        { id: "sounds",
          t: "Ipa ohùn",
          b: [
            "A pín ohùn eré sí ẹ̀ka mẹ́rin tí a lè tan tàbí pa lọ́tọ̀ọ̀tọ̀, gẹ́gẹ́ bí oníbàárà kọ̀ǹpútà: ìgbésẹ̀ eré (pínpín káàdì, Check, Call, Raise, àkókò rẹ…), ìkìlọ̀ ìjíròrò gbọ̀ngàn, ìkìlọ̀ eré nẹ́tíwọ̀ọ̀kì (òṣèré darapọ̀, eré ti ṣetán) àti ìkìlọ̀ ìgbésókè blinds. Ọ̀pá ìró kan ṣoṣo ń darí gbogbo wọn, nínú Àṣàyàn ìlọsíwájú → Ohùn."],
          note: "Gbogbo aṣàwákiri — pàápàá iOS — kọ̀ láti ṣe ohùn kí o tó fọwọ́ kan ojú-ewé lẹ́ẹ̀kan. Bí eré bá bẹ̀rẹ̀ láìsí ohùn, ìfọwọ́kàn kan níbikíbi ń mú ohùn wá; oníbàárà tún ń tún ẹ̀rọ ohùn ṣe fúnra rẹ̀ nígbà tí iOS bá dá a dúró (ìpè tí ń wọlé, ìṣiṣẹ́ lẹ́yìn…)." },
        { id: "voice",
          t: "Ohùn àti ìgbọ̀nrìrì",
          b: [
            "Ọ̀nà àfikún méjì lè máa sọ fún ọ láìwo ojú. Ìkéde eré ń ka àwọn ìṣẹ̀lẹ̀ eré sókè — ìgbésẹ̀, àkókò rẹ, ẹni tó borí — fèrèsé Ìráyèsí sì ni ó ń pinnu bí: Pa, Ohùn inú ẹ̀rọ (ẹ̀rọ ìsọ̀rọ̀ ẹ̀rọ rẹ) tàbí Ẹ̀rọ olùkàwé ojú-ìbòjú (NVDA, JAWS, VoiceOver tàbí TalkBack ń kà wọ́n pẹ̀lú ohùn tiwọn, láìsọ̀rọ̀ lẹ́ẹ̀mejì). Lórí fóònù, ìgbọ̀nrìrì kúkúrú lè sàmì sí àkókò rẹ; ó wà nínú Àṣàyàn ìlọsíwájú → Tẹ́tẹ́ àti àkókò."],
          note: "Ìgbọ̀nrìrì ń ṣiṣẹ́ lórí Android (aṣàwákiri Chromium); Apple kò fún àwọn ojú-òpó ní API ìgbọ̀nrìrì, nítorí náà iPhone kò lè gbọ̀n. Ìkéde ohùn ń ṣiṣẹ́ níbi gbogbo, ṣùgbọ́n àwọn ohùn àti èdè tí ó wà gbára lé ètò rẹ — oníbàárà ń lo èyí tí ó bá a mu jù tí ó rí." }
      ]
    },
    {
      id: "options", icon: "⚙️", title: "Àṣàyàn àti ọ̀nà àbùjá",
      sections: [
        { id: "where",
          t: "Ibi tí àṣàyàn wà",
          b: [
            "Àṣàyàn ìlọsíwájú ń ṣí láti ohun gíà nínú àkójọ orí ojú-ewé èyíkéyìí. A pín wọn gẹ́gẹ́ bí oníbàárà kọ̀ǹpútà: Ojú olùlò, Ọ̀nà, Ohùn, Eré agbègbè, Eré nẹ́tíwọ̀ọ̀kì, Eré orí ayélujára, Orúkọ ìnagijẹ / Afàtá, Ìfiránṣẹ́ ìwé-àkọsílẹ̀, àti Àfipamọ́ àti àtúntò. Ẹ̀yà wẹ́ẹ̀bù kọ̀ọ̀kan ní ìyípadà tirẹ̀ níbẹ̀, nítorí náà o lè pa ohunkóhun tí o kò lò."] },
        { id: "cfgxml",
          t: "Pàṣípààrọ̀ ètò pẹ̀lú oníbàárà kọ̀ǹpútà",
          b: [
            "Ètò rẹ lè rìnrìn àjò láàárín àwọn oníbàárà: ẹ̀ka Àfipamọ́ àti àtúntò ní ìkójáde/ìkówọlé ti fáìlì config.xml ìjọba (~/.pokerth/config.xml tí oníbàárà kọ̀ǹpútà àti QML ń lò). Ìkójáde ń kọ ètò tí a pín — orúkọ, àṣàyàn ìfihàn, ohùn, àṣàyàn tábìlì, blinds, ọ̀nà — ìkówọlé sì ń lo fáìlì kọ̀ǹpútà níbí. Ètò tí oníbàárà yìí kò mọ̀ wà láìfọwọ́kàn nínú fáìlì.",
            "Àkọsílẹ̀ rẹ nípa àwọn òṣèré náà ń bá fáìlì rìn — ọ̀rọ̀ àti ìdíwọ̀n ìràwọ̀, tí a kọ ní ọ̀nà tí oníbàárà kọ̀ǹpútà ń kà wọ́n. Àwọn àmì àwọ̀ wà nínú oníbàárà yìí: ọ̀nà ìjọba kò ní àyè fún wọn, nítorí náà ìkówọlé kì í fọwọ́ kan tìrẹ rárá."] },
        { id: "sync",
          t: "Ètò tí ń tẹ̀lé ọ",
          b: [
            "Nígbà tí o bá ń ṣeré pẹ̀lú àkáǹtì, a ń múṣọ̀kan àṣàyàn rẹ, àkòrí, ọ̀nà àbùjá kọ́kọ́rọ́, èdè àti ife ẹ̀yẹ ìdánrawò: yí nǹkan kan padà lórí ẹ̀rọ kan, ẹ̀rọ tó kàn tí o bá wọlé láti ọ̀dọ̀ rẹ̀ yóò sì gbà á. A ń dapọ̀ ìlọsíwájú ife ẹ̀yẹ, a kì í kọ ọ́ lé e lórí rárá, nítorí náà ṣíṣeré lórí ẹ̀rọ méjì máa ń tọ́jú èyí tó dára jù nínú méjèèjì."] },
        { id: "backup",
          t: "Àfipamọ́ ètò rẹ lórí ẹ̀rọ",
          b: [
            "Ibi ìpamọ́ aṣàwákiri lè di píparẹ́ láàárín ìbẹ̀wò kan sí òmíràn (ìmọ́tótó, ìwákiri àdáni, àyè díẹ̀ lórí díìsìkì). Lórí Chrome, Edge àti Opera fún kọ̀ǹpútà, oníbàárà lè máa ṣe ìmúdójúìwọ̀n fáìlì àfipamọ́ kan, pokerth-web-backup.json, nínú fódà tí o bá yàn: àṣàyàn wẹ́ẹ̀bù, àkòrí, àwọn káàdì, àwòrán afàtá, ife ẹ̀yẹ àti ìṣirò. Ọ̀rọ̀ aṣínà rẹ àti ìgbà ìwọlé rẹ kò ní sí nínú rẹ̀ rárá.",
            "Nígbà tí aṣàwákiri yìí bá bẹ̀rẹ̀ pẹ̀lú ètò òfìfo, Ace yóò fi èyí lọ̀ ọ́ nínú àfọ́fọ́ ọ̀rọ̀ rẹ̀, kódà nígbà tí àwọn ìmọ̀ràn rẹ̀ bá wà ní pípa: “Ṣẹ̀dá àfipamọ́” ń yan fódà, ó sì ń kọ fáìlì àkọ́kọ́, “Dá àfipamọ́ padà” ń mú ohun gbogbo padà láti inú fáìlì tó ti wà, “Nígbà mìíràn” sì ń jẹ́ kí o bẹ̀rẹ̀ láti ìbẹ̀rẹ̀. Nínú Àṣàyàn ìlọsíwájú → Àfipamọ́ àti àtúntò, o lè yan fódà mìíràn, pa kíkọ aládàáṣiṣẹ́, tàbí kó àfipamọ́ jáde kí o sì kó o wọlé fúnra rẹ nínú aṣàwákiri èyíkéyìí.",
            "Firefox kò lè kọ sínú fódà, nítorí náà Ace ń fi ọ̀nà mìíràn lọ̀ ọ́: láti dáàbò bo ètò rẹ. Ní kété tí o bá gba ìbéèrè Firefox, kò ní pa dátà ojú-òpó yìí rẹ́ fúnra rẹ̀ láé (ìwọ fúnra rẹ ṣì lè pa á rẹ́). Bọ́tìnnì kan náà, “Dáàbò bo ètò mi”, wà nínú Àṣàyàn ìlọsíwájú → Àfipamọ́ àti àtúntò."] },
        { id: "updates",
          t: "Wíwà ní ìmúdójúìwọ̀n",
          b: [
            "Oníbàárà ń ṣe àtúnṣe ara rẹ̀: nígbà tí a bá gbé ẹ̀yà tuntun jáde, àsíá kan ń pè ọ́ láti sọ di tuntun (tàbí tẹ /update nínú ìjíròrò láti ṣàyẹ̀wò pẹ̀lú ọwọ́). Nígbà mìíràn ìwádìí èrò kékeré lè hàn láti béèrè èrò rẹ lórí ẹ̀yà kan — kíkópa jẹ́ àṣàyàn, a sì lè pa ìwádìí èrò pátápátá nínú Àṣàyàn ìlọsíwájú → Àwùjọ."] },
        { id: "fkeys",
          t: "Ọ̀nà àbùjá kọ́kọ́rọ́ ìjọba",
          b: [
            "Kọ́kọ́rọ́ iṣẹ́ ìjọba PokerTH ń ṣiṣẹ́ nígbà eré — Alt+S ń ṣiṣẹ́ níbi gbogbo:"],
          keys: [
            ["F1 / F2 / F3 / F4", "Fold · Check/Call · Bet/Raise · All-In (a lè yí ìtòlẹ́sẹẹsẹ padà nínú àṣàyàn)"],
            ["F5", "Fi káàdì rẹ hàn (nígbà tí ó bá ṣeé ṣe)"],
            ["F6 / F7 / F8", "Pẹ̀lú ọwọ́ · Check/Fold aládàáṣiṣẹ́ · Check/Call aládàáṣiṣẹ́"],
            ["Alt+M / Alt+K / Alt+F", "Pẹ̀lú ọwọ́ · Check/Call aládàáṣiṣẹ́ · Check/Fold aládàáṣiṣẹ́"],
            ["Alt+C / Alt+L / Alt+I", "Ìjíròrò · Ìwé-àkọsílẹ̀ eré · Pánẹ́lì àǹfààní"],
            ["Alt+S", "Ètò — níbikíbi nínú ìṣàfilọ́lẹ̀, kì í ṣe nígbà eré nìkan"],
            ["F11", "Ojú kíkún"]],
          note: "Ọ̀nà àbùjá nílò pátákó kọ́kọ́rọ́ gidi. Lórí Mac, kọ́kọ́rọ́ F ń darí ohun àfetígbọ́ ní àkọ́kọ́: di Fn mú (tàbí tan “Use F1, F2, etc. as standard function keys” nínú ètò macOS). Lórí iPhone, iOS dín ojú kíkún kù — fífi ìṣàfilọ́lẹ̀ sórí ẹ̀rọ gẹ́gẹ́ bí PWA ń fún ọ ní ìrírí ojú kíkún kan náà." },
        { id: "webkeys",
          t: "Kọ́kọ́rọ́ lẹ́tà wẹ́ẹ̀bù",
          b: [
            "Gẹ́gẹ́ bí àfikún wẹ́ẹ̀bù, kọ́kọ́rọ́ lẹ́tà kan àti Alt+T náà ń ṣe ìgbésẹ̀, a sì lè tún ọ̀kọ̀ọ̀kan wọn yàn nínú Àṣàyàn ìlọsíwájú → Ọ̀nà àbùjá kọ́kọ́rọ́:"],
          keys: [
            ["F", "Fold"],
            ["C", "Check / Call"],
            ["R", "Raise"],
            ["A", "All-In"],
            ["1 / 2 / 3", "Tẹ́tẹ́ 1/3 · 1/2 · Pot"],
            ["Alt+T", "Pánẹ́lì ìṣirò"],
            ["Esc", "Pa fèrèsé tó wà lókè jù dé (bọ́tìnì Padà Android náà)"],
            ["↑ ↓ · ↵", "Àkójọ tábìlì gbọ̀ngàn (dé ọ̀dọ̀ rẹ̀ pẹ̀lú Tab): yan tábìlì · darapọ̀"],
            ["A–Z · 0–9", "Gbọ̀ngàn: títẹ̀ ní ìta àpótí ọ̀rọ̀ máa ń kọ tààrà sínú ìjíròrò"]],
          note: "Lórí Android, bọ́tìnì/ìfaraṣàpèjúwe Padà ti ètò ń pa fèrèsé dé bí Escape dípò kí ó kúrò nínú eré (a lè ṣètò rẹ̀ nínú àṣàyàn). iOS kò ní bọ́tìnì ètò tí ó jọ ọ́ — lo ✕ fèrèsé kọ̀ọ̀kan." },
        { id: 'gamepad', t: "Ẹ̀rọ ìdarí eré",
          b: ["Ẹ̀rọ ìdarí eré ń ṣiṣẹ́ nínú àwọn aṣàwákiri tó ṣe àtìlẹ́yìn fún gamepad (Xbox, PlayStation, Switch Pro àti ọ̀pọ̀ ẹ̀rọ ìdarí Bluetooth) — tẹ ọ̀kan nínú àwọn bọ́tìnì rẹ̀ lẹ́ẹ̀kan kí aṣàwákiri lè dá a mọ̀. Select ń yí láàárín ipò méjì, tí àmì kan ní ìsàlẹ̀ òsì ń fi hàn: Eré, láti ṣeré ní tábìlì kódà nígbà tí ìjíròrò tàbí ìwé-àkọsílẹ̀ ṣí sílẹ̀, àti Ìrìnkiri, láti rìn kiri lójú ìbòjú àti àwọn fèrèsé rẹ̀. Nígbà tí ó bá kàn ọ́, ẹ̀rọ ìdarí yóò gbọ̀n, yóò sì padà sí ipò Eré fúnra rẹ̀."],
          keys: [
            ["Select", "Yí láàárín Eré àti Ìrìnkiri"],
            ["Start", "Mẹ́nù ẹ̀rọ ìdarí: ìjíròrò, ìwé-àkọsílẹ̀, àǹfààní, ìṣirò, ìhùwàsí, Ìrànlọ́wọ́ Ace, ètò, ojú kíkún, àwọn bọ́tìnì, kúrò"],
            ["A / X / Y", "Eré: Check/Call · Fold · Bet/Raise (di Y mú fún All-In)"],
            ["LT / RT", "Eré: dín / fi kún iye tẹ́tẹ́"],
            ["LB / RB", "Eré: Tẹ́tẹ́ 1/3 · 1/2 · Pot"],
            ["← / →", "Eré: ipò ṣíṣeré (Pẹ̀lú ọwọ́ · Check/Call aládàáṣiṣẹ́ · Check/Fold aládàáṣiṣẹ́)"],
            ["D-pad / LS", "Ìrìnkiri: lọ láti ohun kan sí òmíràn"],
            ["A / B", "Ìrìnkiri: yàn · padà (bí Esc); B kì í ṣe Fold láéláé"],
            ["X / Y", "Ìrìnkiri: ìjíròrò (pẹ̀lú kọ́bọ́ọ̀dù orí-ìbòjú) · Ìrànlọ́wọ́ Ace"],
            ["LB / RB", "Ìrìnkiri: fèrèsé tó ṣáájú / tó kàn (tábìlì, àwọn pánẹ́lì tó ṣí, Ace)"],
            ["LT / RT", "Ìrìnkiri: ojú-ewé tó ṣáájú / tó kàn"],
            ["RS", "Yí lọ"]],
          note: "Àwọn lẹ́tà tẹ̀lé ìfilélẹ̀ Xbox: lórí ẹ̀rọ ìdarí PlayStation ✕ = A, ○ = B, □ = X, △ = Y, àwọn bọ́tìnì ìgbésẹ̀ sì ń fi àmì ẹ̀rọ ìdarí tìrẹ hàn. Fèrèsé gidi (ètò, ìjẹ́rìísí, mẹ́nù ẹ̀rọ ìdarí) máa ń yí sí ipò Ìrìnkiri nígbà gbogbo tí ó bá ṣí sílẹ̀. Láti kọ̀wé, A lórí pápá ọ̀rọ̀ ń ṣí kọ́bọ́ọ̀dù ẹ̀rọ ìdarí: gbólóhùn kíákíá fún ìjíròrò, lẹ́tà pẹ̀lú D-pad àti A, X ń pa rẹ́, Y ń fi àlàfo kún, LB ń yí lẹ́tà ńlá, RB nọ́ńbà àti àmì, Start ń fi ránṣẹ́, B ń pa á dé. Ètò: Àṣàyàn ìlọsíwájú → Ojú olùlò → Ẹ̀rọ ìdarí eré." },
        { id: 'remote', t: "Rìmóòtù TV (Android TV)",
          b: ["Lórí Android TV àti Google TV, rìmóòtù ń darí ètò náà bí ẹ̀rọ ìdarí eré, pẹ̀lú ipò méjì kan náà. Ní ipò Eré, òrùka náà máa ń wà lórí àwọn bọ́tìnì ìgbésẹ̀: gbé e kiri pẹ̀lú àwọn ọfà kí o sì tẹ OK. Ní ipò Ìrìnkiri, ó ń lọ sí ibi gbogbo. Ó máa ń tan fúnra rẹ̀ lórí TV, a sì lè fipá tàn án nínú Àṣàyàn ìlọsíwájú → Ojú olùlò → Ẹ̀rọ ìdarí eré."],
          keys: [
            ["↑ ↓ ← →", "Eré: gbé kiri lórí àwọn bọ́tìnì ìgbésẹ̀ (← → lórí atẹ̀lé ń yí iye padà) · Ìrìnkiri: gbé kiri"],
            ["OK", "Tẹ bọ́tìnì tí òrùka wà lórí rẹ̀ / yàn"],
            ["OK ⏱", "Mẹ́nù: Eré / Ìrìnkiri, ìjíròrò, ìwé-àkọsílẹ̀, Ìrànlọ́wọ́ Ace, ètò…"],
            ["↩", "Padà (bí Esc); kì í ṣe Fold láéláé"],
            ["⏯", "Yí láàárín Eré àti Ìrìnkiri"],
            ["🔴 🟢 🟡 🔵", "Fold · Check/Call · Bet/Raise · All-In (lórí rìmóòtù tó ní wọn)"]],
          note: "Nígbà tí ó bá kàn ọ́, ètò náà yóò padà sí ipò Eré pẹ̀lú òrùka lórí Check/Call. Láti kọ̀wé, OK lórí pápá ọ̀rọ̀ ń ṣí kọ́bọ́ọ̀dù orí-ìbòjú: gbé kiri pẹ̀lú àwọn ọfà, OK ń tẹ lẹ́tà, bọ́tìnì ↵ ń fi ránṣẹ́." }
      ]
    }
  ]
};
