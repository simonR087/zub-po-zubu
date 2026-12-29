// Člověk: zuby 21–28. V testu 1. LF patří tyto otázky do biologie.
// První odpověď je vždy správná, aplikace je při zobrazení zamíchá.
Object.assign(LEKCE, {
21: {
  n: 'Stavba zubu',
  kresba: 'zub',
  uvod: 'Tvoje budoucí práce v jednom řezu. Klepni na části zubu a pak si prohlédni, jak vypadají doopravdy.',
  umet: [
    'Stálý chrup má <b>32 zubů</b>, vzorec poloviny čelisti 2·1·2·3. Mléčný má <b>20 zubů</b> (2·1·0·2), <b>chybí třenové zuby</b>.',
    'První stálý zub se prořezává kolem 6 let, je to první stolička (šestka).',
    'Sklovina je z ektodermu (ameloblasty). Zubovina, cement a dřeň jsou z ektomezenchymu (neurální lišta).',
    'Hlavní minerál zubu je <b>hydroxyapatit Ca₁₀(PO₄)₆(OH)₂</b>. Fluoridy z něj tvoří odolnější fluorapatit.',
    'Horní zuby inervuje n. maxillaris (V₂), dolní n. mandibularis (V₃). Obě větve patří trojklannému nervu.',
    'Číslování FDI: první číslice kvadrant (1 vpravo nahoře, 2 vlevo nahoře, 3 vlevo dole, 4 vpravo dole), druhá pořadí zubu od středu.'
  ],
  chytak: [
    'Sklovinu tvoří <b>ameloblasty</b>, zubovinu <b>odontoblasty</b>. Ameloblasty po prořezání zanikají, a proto sklovina nedorůstá.',
    'Zuby moudrosti jsou třetí stoličky (osmičky). Vpravo a vlevo se určuje z pohledu <b>pacienta</b>.'
  ],
  ord: 'Sklovina se začíná rozpouštět, když pH v ústech klesne asi pod 5,5. Po jídle ji sliny pomalu opravují, a proto škodí hlavně časté uždibování a popíjení sladkého.',
  q: [
    ['Kolik třenových zubů má úplný <b>mléčný</b> chrup?', ['0', '4', '8', '2'], 'Mléčný chrup má 8 řezáků, 4 špičáky a 8 stoliček. Třenové zuby jsou až ve stálém chrupu, vystřídají mléčné stoličky.'],
    ['Buňky, které tvoří zubovinu, se nazývají:', ['odontoblasty', 'ameloblasty', 'cementoblasty', 'osteoklasty'], 'Odontoblasty leží na okraji dřeně a zubovinu tvoří celý život. Ameloblasty tvořily sklovinu a zanikly.'],
    ['Která část zubu je nejvíc mineralizovaná?', ['Sklovina', 'Zubovina', 'Cement', 'Dřeň'], 'Sklovina má asi 96 % minerálů, zubovina kolem 70 % a cement je složením blízký kosti.'],
    ['Zub 36 je v systému FDI:', ['levá dolní první stolička', 'pravá dolní první stolička', 'levá horní první stolička', 'levý dolní druhý třenový zub'], '3 je levý dolní kvadrant, 6 je šestý zub od středu, tedy první stolička.'],
    ['Zuby dolní čelisti inervuje:', ['třetí větev trojklanného nervu', 'druhá větev trojklanného nervu', 'lícní nerv', 'bloudivý nerv'], 'Je to n. mandibularis. Lícní nerv (VII.) ovládá mimické svaly, nikoli zuby.'],
    ['Zub drží v zubním lůžku pomocí:', ['vláken ozubice (periodoncia)', 'pevného srůstu cementu s kostí', 'zubní dřeně', 'chrupavčitého spojení'], 'Vlákna jdou od cementu do kosti a zub na nich nepatrně pruží. Pevný srůst (ankylóza) je chorobný stav.'],
    ['Hlavní minerální složka zubů a kostí je:', ['hydroxyapatit', 'uhličitan vápenatý', 'fluorid vápenatý', 'síran vápenatý'], 'Hydroxyapatit je zásaditý fosforečnan vápenatý. Uhličitan vápenatý tvoří například schránky měkkýšů.'],
    ['Zubní vzorec poloviny stálého chrupu (na jednu čelist, od středu) je:', ['2 · 1 · 2 · 3', '2 · 1 · 3 · 2', '1 · 2 · 2 · 3', '2 · 2 · 1 · 3'], 'Dva řezáky, jeden špičák, dva třenové zuby a tři stoličky. Dohromady 8 zubů krát 4 kvadranty.']
  ]
},
22: {
  n: 'Kosti a svaly',
  uvod: 'Kostra dospělého má asi 206 kostí. Pro zubaře jsou nejdůležitější ty na lebce, ale test se ptá i na stavbu svalu a mechanismus stahu.',
  umet: [
    'Osteoblasty kost staví, osteoklasty odbourávají, osteocyty ji udržují. Stavební jednotkou hutné kosti je <b>osteon</b>.',
    'Do délky kost roste <b>růstovou (epifyzární) chrupavkou</b>, do šířky okosticí.',
    'Páteř: 7 krčních, 12 hrudních, 5 bederních, 5 křížových (srostlé) a 4–5 kostrčních obratlů.',
    'Žebra: 7 párů pravých, 3 nepravé, 2 volné.',
    'Jediné pohyblivé spojení na lebce je <b>čelistní (temporomandibulární) kloub</b> mezi dolní čelistí a spánkovou kostí.',
    'Sarkomera je úsek mezi dvěma Z-liniemi. Při stahu se aktin zasouvá mezi myozin, délka vláken se nemění.',
    'Stah spustí <b>Ca²⁺</b> ze sarkoplazmatického retikula (váže se na troponin), uvolnění myozinu potřebuje ATP.'
  ],
  chytak: [
    'Při stahu se zkracuje <b>I-proužek</b> a H-zóna. <b>A-proužek zůstává stejný</b>.',
    'Hladký sval nemá příčné pruhování a neovládáme ho vůlí. Srdeční sval je příčně pruhovaný, ale také neovladatelný vůlí.',
    'Všichni savci mají 7 krčních obratlů až na pár výjimek, i žirafa.'
  ],
  ord: 'Hlavní žvýkací svaly jsou čtyři: zevní (masseter), spánkový, vnitřní a zevní křídlový. Ústa otevírá hlavně zevní křídlový sval.',
  q: [
    ['Při stahu sarkomery se <b>nemění</b> délka:', ['A-proužku', 'I-proužku', 'H-zóny', 'celé sarkomery'], 'A-proužek odpovídá délce myozinových vláken, a ta se nezkracují. Vlákna se po sobě jen posouvají.'],
    ['Kolik krčních obratlů má zdravá sedmiletá dívka?', ['7', '5', '8', '12'], 'Počet krčních obratlů se s věkem ani s kostním zráním nemění.'],
    ['Kostní tkáň odbourávají:', ['osteoklasty', 'osteoblasty', 'osteocyty', 'chondrocyty'], 'Osteoklasty jsou velké mnohojaderné buňky. Aktivuje je (nepřímo) parathormon a uvolňují tak vápník do krve.'],
    ['Kterým iontem začíná posun troponinu a tropomyozinu na aktinu?', ['Ca²⁺', 'Na⁺', 'K⁺', 'Mg²⁺'], 'Ca²⁺ se uvolní ze sarkoplazmatického retikula, naváže se na troponin a odkryjí se vazebná místa pro myozin.'],
    ['Dolní čelist je kloubně spojená s kostí:', ['spánkovou', 'lícní', 'klínovou', 'temenní'], 'Čelistní kloub leží těsně před zevním zvukovodem. Pohyb v něm ucítíš, když si tam při otevírání úst přiložíš prst.'],
    ['Která kost patří k obličejové části lebky?', ['Lícní', 'Týlní', 'Temenní', 'Čelní'], 'Týlní, temenní a čelní kost patří k mozkovně.'],
    ['Mrtvolná ztuhlost vzniká, protože chybí:', ['ATP pro oddělení myozinu od aktinu', 'Ca²⁺ pro vazbu na troponin', 'acetylcholin na ploténce', 'kyselina mléčná'], 'Bez ATP zůstane hlavice myozinu navázaná na aktin a sval ztuhne ve stahu.'],
    ['Růst dlouhých kostí do délky zajišťuje:', ['epifyzární chrupavka', 'okostice', 'kostní dřeň', 'kloubní chrupavka'], 'Na konci puberty růstová chrupavka osifikuje a růst skončí. Okostice zajišťuje růst do šířky.']
  ]
},
23: {
  n: 'Krev a imunita',
  uvod: 'Pod elektronovým mikroskopem poznáš krvinky podle tvaru. V testu je poznáš podle čísel a funkcí.',
  umet: [
    'Objem krve dospělého je asi 4,5–6 l, <b>pH 7,36–7,44</b>. Plazma tvoří zhruba 55 %.',
    'Erytrocyty: muži asi 5 · 10¹² /l, ženy 4,5 · 10¹² /l, žijí 120 dní, zanikají ve slezině a játrech. Vznik řídí <b>erytropoetin z ledvin</b>.',
    'Leukocyty: 4–10 · 10⁹ /l, nejvíc je <b>neutrofilů</b>. Trombocyty: 150–400 · 10⁹ /l, jsou to úlomky megakaryocytů.',
    'Srážení: protrombin → trombin, fibrinogen → <b>fibrin</b>. Je potřeba Ca²⁺ a vitamin K.',
    'Skupina 0 nemá aglutinogeny A a B, v plazmě má anti-A i anti-B. AB nemá žádné tyto protilátky.',
    'B-lymfocyty → plazmatické buňky → protilátky (humorální imunita). T-lymfocyty: buněčná imunita.',
    'IgG prochází placentou, IgM vzniká jako první, <b>IgA je ve slinách</b>, IgE u alergií.'
  ],
  chytak: [
    'Hemoglobin váže <b>CO asi 200krát pevněji než O₂</b>. CO₂ se váže na jiné místo (na bílkovinu, ne na železo).',
    'Aktivní imunizace: očkování, tělo si vytvoří protilátky samo. Pasivní: dostane hotové (sérum, mateřské mléko).',
    'Hemolytická nemoc novorozenců hrozí, když je <b>matka Rh⁻ a dítě Rh⁺</b>.'
  ],
  ord: 'Po vytržení zubu se rána zaplní krevní sraženinou. Nesmí se vyplachovat, protože bez sraženiny se obnaží kost a vznikne bolestivé „suché lůžko“.',
  q: [
    ['Hemoglobin váže nejpevněji:', ['oxid uhelnatý', 'kyslík', 'oxid uhličitý', 'dusík'], 'CO obsadí místo pro kyslík na železe a drží asi 200krát pevněji. Proto je otrava CO nebezpečná i při nízké koncentraci.'],
    ['Nejpočetnější bílé krvinky v krvi zdravého dospělého jsou:', ['neutrofilní granulocyty', 'lymfocyty', 'monocyty', 'eozinofilní granulocyty'], 'Neutrofily tvoří asi 50–70 % leukocytů. Lymfocytů je 20–40 %.'],
    ['Která imunoglobulinová třída převažuje ve slinách?', ['IgA', 'IgG', 'IgE', 'IgM'], 'Sekreční IgA chrání sliznice a je také v mateřském mléce, slzách a střevní šťávě.'],
    ['Fibrinogen mění na fibrin:', ['trombin', 'plazmin', 'protrombin', 'heparin'], 'Plazmin naopak sraženinu rozpouští a heparin srážení brzdí.'],
    ['Pacient má v plazmě protilátky anti-B a na krvinkách aglutinogen A. Jeho krevní skupina je:', ['A', 'B', 'AB', '0'], 'Protilátky míří vždy proti tomu antigenu, který na vlastních krvinkách chybí.'],
    ['Podání séra s hotovými protilátkami je imunizace:', ['umělá pasivní', 'umělá aktivní', 'přirozená aktivní', 'přirozená pasivní'], 'Tělo protilátky netvoří, dostane je. Ochrana je okamžitá, ale krátká. Přirozená pasivní je přenos placentou.'],
    ['Tvorbu červených krvinek podněcuje hormon erytropoetin, který vzniká hlavně v:', ['ledvinách', 'kostní dřeni', 'slezině', 'nadledvinách'], 'Ledviny měří dostatek kyslíku. Erytropoetin pak působí na kostní dřeň, kde krvinky vznikají.'],
    ['Očkovací látka proti tetanu obsahuje:', ['zneškodněný toxin (toxoid)', 'živé oslabené bakterie', 'usmrcené viry', 'hotové protilátky'], 'Tetanu škodí jed bakterie Clostridium tetani, a proto se tělo učí zneškodnit právě ten. Hotové protilátky obsahuje sérum.']
  ]
},
24: {
  n: 'Srdce a oběh',
  kresba: 'srdce',
  uvod: 'Projdi si cestu krve srdcem na obrázku. Když ji umíš vyjmenovat i pozpátku, vyřešíš polovinu otázek na oběh.',
  umet: [
    'Cesta krve: duté žíly → pravá síň → <b>trojcípá</b> chlopeň → pravá komora → plicnice → plíce → plicní žíly → levá síň → <b>dvojcípá</b> → levá komora → aorta.',
    'Převodní systém: <b>SA uzel</b> (pravá síň) → AV uzel → Hisův svazek → Tawarova raménka → Purkyňova vlákna.',
    'EKG: vlna P = depolarizace síní, <b>QRS = depolarizace komor</b>, vlna T = repolarizace komor.',
    'Minutový objem = tepový objem × frekvence, v klidu asi 70 ml × 70 = <b>5 l/min</b>.',
    'První ozva je uzávěr cípatých chlopní (začátek systoly), druhá uzávěr poloměsíčitých.',
    'Optimální tlak je kolem 120/80 mm Hg. Srdce brzdí bloudivý nerv (acetylcholin), zrychluje sympatikus.'
  ],
  chytak: [
    '<b>Plicnice</b> je tepna, ale vede odkysličenou krev. <b>Plicní žíly</b> vedou okysličenou.',
    'Nejrychleji teče krev v aortě, nejpomaleji ve <b>vlásečnicích</b>, protože mají dohromady největší průřez.',
    'Věnčité tepny plní srdeční sval hlavně v <b>diastole</b>.'
  ],
  ord: 'U lidí s umělou chlopní může bakterie z úst po zákroku usednout na chlopni a vyvolat endokarditidu. Proto před některými zákroky dostanou preventivně antibiotika.',
  q: [
    ['Která céva vede okysličenou krev?', ['Plicní žíla', 'Plicnice', 'Horní dutá žíla', 'Věnčitý splav'], 'Plicní žíly vedou krev z plic do levé síně. Název tepna a žíla říká směr od srdce nebo k srdci, ne obsah kyslíku.'],
    ['V období systoly komor:', ['je krev vypuzována do velkých tepen', 'se komory plní krví', 'jsou otevřené cípaté chlopně', 'jsou zavřené poloměsíčité chlopně po celou dobu'], 'Tlak v komorách stoupne, cípaté chlopně se zavřou a poloměsíčité otevřou.'],
    ['Udavačem srdečního rytmu zdravého člověka je:', ['sinoatriální uzel', 'atrioventrikulární uzel', 'Hisův svazek', 'bloudivý nerv'], 'SA uzel leží v pravé síni a má nejrychlejší vlastní rytmus. Bloudivý nerv rytmus jen zpomaluje.'],
    ['Komplex QRS na EKG odpovídá:', ['depolarizaci komor', 'depolarizaci síní', 'repolarizaci komor', 'repolarizaci síní'], 'Repolarizace síní probíhá zároveň s QRS, a proto na křivce není vidět.'],
    ['Srdeční frekvence je 80 tepů za minutu a tepový objem 75 ml. Minutový objem je:', ['6 l', '5 l', '4,8 l', '9,4 l'], '80 × 75 ml = 6 000 ml = 6 l.'],
    ['Mezi levou síní a levou komorou je chlopeň:', ['dvojcípá', 'trojcípá', 'aortální', 'pulmonální'], 'Dvojcípá se jmenuje také mitrální. Trojcípá je vpravo, zbylé dvě jsou poloměsíčité na výstupu z komor.'],
    ['Rychlost proudění krve je nejmenší ve:', ['vlásečnicích', 'tepénkách', 'velkých žilách', 'aortě'], 'Celkový průřez vlásečnic je největší. Pomalý tok dává čas na výměnu látek.'],
    ['Mízní soustava se vyprazdňuje do:', ['žil u srdce', 'aorty', 'plicnice', 'jaterní tepny'], 'Hrudní mízovod ústí do soutoku levé podklíčkové a vnitřní hrdelní žíly.']
  ]
},
25: {
  n: 'Dýchání',
  uvod: 'Na rentgenu hrudníku najdeš bránici, srdce i plíce. K tomu si doplň objemy a to, co přesně řídí dech.',
  umet: [
    'Cesta: dutina nosní → nosohltan → hrtan → průdušnice → průdušky → průdušinky → <b>plicní sklípky</b>.',
    'Pravá plíce má <b>3 laloky</b>, levá <b>2</b>.',
    'Nádech je aktivní (bránice a zevní mezižeberní svaly), klidový výdech pasivní.',
    'Klidový dechový objem 0,5 l. Vitální kapacita = dechový objem + inspirační + exspirační rezervní objem, asi 4–5 l. <b>Reziduální objem</b> (asi 1,2 l) do ní nepatří.',
    'Vdechovaný vzduch: 21 % O₂, 0,04 % CO₂. Vydechovaný: asi 16 % O₂ a 4 % CO₂.',
    'CO₂ se v krvi přenáší hlavně jako <b>HCO₃⁻</b> (asi 70 %). Dech řídí prodloužená mícha hlavně podle <b>CO₂ a pH</b>.',
    'Surfaktant snižuje povrchové napětí ve sklípcích, aby se neslepily.'
  ],
  chytak: [
    'Při nádechu je tlak v plicích <b>nižší</b> než atmosférický, vzduch se nasává.',
    'Bohrův efekt: víc CO₂ a nižší pH sníží vazbu kyslíku na hemoglobin. Kyslík se proto snáz uvolní v pracujícím svalu.'
  ],
  ord: 'Při práci v ústech zubař používá odsávačku a kofferdam, tenkou blánu kolem zubu. Chrání pacienta před vdechnutím kousku výplně nebo nástroje.',
  q: [
    ['Hlavní podnět, který zdravého člověka nutí dýchat, je v krvi:', ['zvýšení parciálního tlaku CO₂', 'pokles parciálního tlaku O₂', 'zvýšení pH', 'pokles hladiny glukózy'], 'Chemoreceptory citlivě reagují na CO₂ a s ním spojený pokles pH. Nedostatek kyslíku se uplatní až při výrazném poklesu.'],
    ['Největší část CO₂ se krví přenáší jako:', ['hydrogenuhličitanový aniont', 'fyzikálně rozpuštěný plyn', 'karbaminohemoglobin', 'karbonylhemoglobin'], 'Asi 70 % jako HCO₃⁻, který vzniká v krvince pomocí karboanhydrázy. Karbonylhemoglobin je vazba CO, ne CO₂.'],
    ['Do vitální kapacity plic <b>nepatří</b>:', ['reziduální objem', 'dechový objem', 'inspirační rezervní objem', 'exspirační rezervní objem'], 'Reziduální objem v plicích zůstává i po nejhlubším výdechu, takže ho spirometr nezměří.'],
    ['Při klidném nádechu se bránice:', ['stáhne a sníží', 'stáhne a zvedne', 'uvolní a sníží', 'uvolní a zvedne'], 'Stažením se kopule bránice oploští, hrudní dutina se zvětší a tlak v plicích klesne.'],
    ['Pokles pH v pracujícím svalu způsobí, že hemoglobin:', ['kyslík snáz uvolňuje', 'kyslík váže pevněji', 'se rozpadne', 'přestane vázat CO₂'], 'To je Bohrův efekt. Disociační křivka se posune doprava.'],
    ['Pravá plíce člověka má laloky:', ['tři', 'dva', 'čtyři', 'pět'], 'Levá má jen dva, protože jí místo zabírá srdce.'],
    ['Dechové centrum leží v:', ['prodloužené míše', 'mozečku', 'mezimozku', 'krční míše'], 'V prodloužené míše je i kardiovaskulární centrum. Proto je její poranění smrtelné.'],
    ['Vydechovaný vzduch obsahuje přibližně:', ['16 % O₂ a 4 % CO₂', '4 % O₂ a 16 % CO₂', '21 % O₂ a 0,04 % CO₂', '10 % O₂ a 10 % CO₂'], 'Spotřebujeme jen část kyslíku, proto má dýchání z úst do úst smysl.']
  ]
},
26: {
  n: 'Trávení',
  uvod: 'Trávení začíná v ústech. Ke každému úseku si pamatuj tři věci: šťávu, enzym a pH.',
  umet: [
    'Slinné žlázy: příušní, podčelistní, podjazyková. Denně asi 1–1,5 l slin s <b>ptyalinem (α-amylázou)</b>, který štěpí škrob.',
    'Žaludek (pH 1–2): <b>pepsin</b> z pepsinogenu štěpí bílkoviny. Krycí buňky tvoří HCl a vnitřní faktor pro vstřebání B₁₂.',
    'Slinivka: trypsin, chymotrypsin, lipáza, amyláza, nukleázy a HCO₃⁻. Trypsinogen aktivuje <b>enterokináza</b> ve dvanáctníku.',
    '<b>Žluč tvoří játra</b>, žlučník ji jen skladuje. Neobsahuje enzymy, žlučové kyseliny tuky <b>emulgují</b>.',
    'Tenké střevo (dvanáctník, lačník, kyčelník) vstřebává pomocí klků a mikroklků. Tuky odcházejí jako chylomikrony <b>do mízy</b>.',
    'Játra: glykogen, močovina, bílkoviny plazmy (albumin, fibrinogen), odbourání jedů, zásoba vitaminů.',
    'Vitaminy rozpustné v tucích: <b>D, E, K, A</b>. Nedostatek C způsobí kurděje, D křivici, B₁ beri-beri.'
  ],
  chytak: [
    'Glukóza a aminokyseliny jdou ze střeva <b>vrátnicovou žílou do jater</b>, tuky mízou.',
    'Tlusté střevo už netráví, vstřebává vodu a jeho bakterie tvoří vitamin K.',
    'Člověk nemá enzym na štěpení celulózy, proto ji nestráví. Je to vláknina.'
  ],
  ord: 'Sliny jsou hlavní ochrana zubů: ředí kyseliny, mají hydrogenuhličitanový pufr, vápník, fosforečnany a lysozym. Lidem s nedostatkem slin se zuby kazí mnohem rychleji.',
  q: [
    ['Která trávicí šťáva neobsahuje enzymy?', ['Žluč', 'Slina', 'Žaludeční šťáva', 'Pankreatická šťáva'], 'Žluč obsahuje žlučové kyseliny, barviva a cholesterol. Tuky jen rozptýlí na kapičky, štěpí je pankreatická lipáza.'],
    ['Trypsinogen se mění na trypsin působením:', ['enterokinázy ve dvanáctníku', 'HCl v žaludku', 'pepsinu', 'žlučových kyselin'], 'Aktivace až ve střevě chrání slinivku, aby netrávila sama sebe. HCl aktivuje pepsinogen.'],
    ['Vstřebané tuky s dlouhým řetězcem odcházejí ze střeva:', ['mízou jako chylomikrony', 'vrátnicovou žílou jako glycerol', 'střevní tepnou jako lipidy', 'žlučí zpět do jater'], 'Ve střevní buňce se znovu složí triacylglyceroly, zabalí se do chylomikronů a odejdou do mízních cév.'],
    ['Trávení škrobu začíná v:', ['ústech', 'žaludku', 'dvanáctníku', 'tlustém střevě'], 'Slinná α-amyláza pracuje při pH blízkém 7. V kyselém žaludku se zastaví a pokračuje až pankreatická amyláza.'],
    ['Který vitamin je rozpustný ve vodě?', ['C', 'K', 'E', 'A'], 'V tucích se rozpouštějí D, E, K a A. Ve vodě vitamin C a skupina B.'],
    ['Močovina se tvoří hlavně v:', ['játrech', 'ledvinách', 'slinivce', 'tenkém střevě'], 'Vzniká z amoniaku v močovinovém (ornitinovém) cyklu. Ledviny ji jen vyloučí, a to je častý chyták.'],
    ['Který orgán má endokrinní i exokrinní funkci?', ['Slinivka břišní', 'Štítná žláza', 'Příušní žláza', 'Nadledvina'], 'Langerhansovy ostrůvky tvoří inzulin a glukagon, zbytek žlázy trávicí šťávu.'],
    ['Pepsin účinkuje nejlépe při pH asi:', ['2', '5', '7', '8'], 'Je přizpůsoben kyselému žaludku. Trypsin pracuje při mírně zásaditém pH kolem 8.']
  ]
},
27: {
  n: 'Nervy a smysly',
  uvod: 'Od jedné nervové buňky až k oku a uchu. Zubaře nejvíc zajímá, jak se šíří bolest a jak ji anestetikum zastaví.',
  umet: [
    'Dendrity vedou vzruch k tělu neuronu, <b>axon</b> od něj. Myelin tvoří Schwannovy buňky (obvod) a oligodendrocyty (CNS).',
    'Klidový potenciál je asi <b>−70 mV</b>. Depolarizaci způsobí vstup <b>Na⁺</b>, repolarizaci výstup <b>K⁺</b>.',
    'Na synapsi přenáší vzruch mediátor. Uvolní ho vstup Ca²⁺, na nervosvalové ploténce je to <b>acetylcholin</b>.',
    'Reflexní oblouk: receptor → dostředivá dráha → ústředí → odstředivá dráha → efektor.',
    'Sympatikus zrychluje srdce a rozšiřuje zornice, parasympatikus podporuje trávení a slinění.',
    'Mozková kůra: čelní lalok pohyb, temenní hmat, týlní <b>zrak</b>, spánkový <b>sluch</b>. Mozeček řídí rovnováhu a souhru.',
    'Oko: tyčinky (černobíle, šero), čípky (barvy, žlutá skvrna). Ucho: kladívko → kovadlinka → třmínek → oválné okénko → Cortiho orgán.'
  ],
  chytak: [
    'Při pohledu <b>do blízka</b> se řasnaté těleso stáhne, závěsný aparát povolí a čočka se <b>vyklene</b>.',
    'Krátkozrakost: obraz <b>před</b> sítnicí, spojí ho rozptylka. Dalekozrakost: za sítnicí, spojka.',
    'Kochlea slouží sluchu, polokruhovité kanálky a váčky rovnováze.'
  ],
  ord: 'Místní anestetikum (například artikain) ucpe sodíkové kanály v nervu. Bez vstupu Na⁺ nevznikne akční potenciál a mozek se o bolesti nedozví.',
  q: [
    ['Depolarizaci nervového vlákna způsobí:', ['rychlý vstup Na⁺ do buňky', 'výstup K⁺ z buňky', 'vstup Cl⁻ do buňky', 'výstup Na⁺ z buňky'], 'Otevřou se napěťové sodíkové kanály. Výstup K⁺ pak membránu vrací zpět (repolarizace).'],
    ['Při pohledu na blízký předmět se řasnatý sval:', ['stáhne a čočka se vyklene', 'stáhne a čočka se oploští', 'uvolní a čočka se vyklene', 'uvolní a čočka se oploští'], 'Stahem povolí vlákna závěsného aparátu a pružná čočka se sama vyklene, tím stoupne její optická mohutnost.'],
    ['Primární zraková kůra leží v laloku:', ['týlním', 'temenním', 'spánkovém', 'čelním'], 'Úder do zátylku proto může způsobit poruchu vidění. Sluch je ve spánkovém laloku.'],
    ['Aktivace parasympatiku způsobí:', ['zvýšené slinění a zpomalení srdce', 'rozšíření zornic', 'zrychlení srdce', 'štěpení glykogenu v játrech'], 'Parasympatikus je nerv klidu a trávení. Zbytek je reakce sympatiku na zátěž.'],
    ['Myelinovou pochvu obvodových nervů tvoří:', ['Schwannovy buňky', 'oligodendrocyty', 'astrocyty', 'mikroglie'], 'V CNS ji tvoří oligodendrocyty. Vzruch po myelinizovaném vlákně skáče mezi Ranvierovými zářezy.'],
    ['Třmínek přenáší kmity na:', ['oválné okénko', 'bubínek', 'kulaté okénko', 'Eustachovu trubici'], 'Bubínek kmitá na začátku řetězce, přes kladívko a kovadlinku. Kulaté okénko tlak vyrovnává.'],
    ['Krátkozraké oko se koriguje:', ['rozptylkou, protože obraz vzniká před sítnicí', 'spojkou, protože obraz vzniká před sítnicí', 'rozptylkou, protože obraz vzniká za sítnicí', 'cylindrickou čočkou, protože rohovka je nerovná'], 'Rozptylka má zápornou mohutnost a posune obraz dozadu. Cylindrická skla opravují astigmatismus.'],
    ['Která část mozku řídí tělesnou teplotu a hypofýzu?', ['Hypotalamus', 'Mozeček', 'Prodloužená mícha', 'Varolův most'], 'Hypotalamus spojuje nervové a hormonální řízení. Je součástí mezimozku.']
  ]
},
28: {
  n: 'Ledviny, hormony, rozmnožování',
  uvod: 'Tři menší témata, která se v testu objevují pravidelně. Drž se dvojic: žláza a hormon, úsek nefronu a děj.',
  umet: [
    'Základní jednotkou ledviny je <b>nefron</b>, v každé ledvině asi milion. Primární moči vznikne <b>170–180 l</b> denně, definitivní asi 1,5 l.',
    'V glomerulu se <b>filtruje</b>, v proximálním tubulu se vrací glukóza, aminokyseliny a většina vody a Na⁺.',
    '<b>ADH</b> (vytvoří hypotalamus, uvolní zadní lalok hypofýzy) zvyšuje zpětné vstřebání vody. <b>Aldosteron</b> (kůra nadledvin) vstřebání Na⁺.',
    'Inzulin (β-buňky) cukr v krvi snižuje, glukagon (α-buňky) zvyšuje. Glykemie nalačno je asi 3,9–5,6 mmol/l.',
    'Parathormon vápník v krvi zvyšuje, <b>kalcitonin</b> snižuje. Štítná žláza potřebuje jod.',
    'Ovulaci (kolem 14. dne 28denního cyklu) spustí vrchol <b>LH</b>. Žluté tělísko tvoří progesteron.',
    'Oplození probíhá ve <b>vejcovodu</b>, pohlaví určí spermie. Těhotenský test zachytí hCG.'
  ],
  chytak: [
    'Glukóza a bílkoviny ve zdravé moči <b>nejsou</b>. Glukóza se objeví nad ledvinným prahem, asi 10 mmol/l.',
    'Oxytocin a ADH se tvoří v <b>hypotalamu</b>, zadní lalok hypofýzy je jen skladuje a uvolňuje.',
    'Příliš málo ADH způsobí žíznivku (diabetes insipidus), s cukrem nemá nic společného.'
  ],
  ord: 'Špatně léčená cukrovka zhoršuje zánět dásní a zánět dásní zase zhoršuje cukrovku. Zubař proto na ni myslí, když se pacientovi dásně hojí pomalu.',
  q: [
    ['Který hormon snižuje hladinu glukózy v krvi?', ['Inzulin', 'Glukagon', 'Adrenalin', 'Kortizol'], 'Zbylé tři cukr v krvi zvyšují. Inzulin je jediný hlavní hormon, který ji snižuje.'],
    ['Antidiuretický hormon se tvoří v:', ['hypotalamu', 'předním laloku hypofýzy', 'kůře nadledvin', 'ledvinách'], 'Z hypotalamu putuje axony do zadního laloku hypofýzy, odkud se uvolní do krve.'],
    ['Která látka je u zdravého člověka v primární moči, ale ne v definitivní?', ['Glukóza', 'Močovina', 'Kreatinin', 'Sodné ionty'], 'Glukóza se profiltruje a v proximálním tubulu se celá vrátí do krve.'],
    ['Ovulaci bezprostředně spustí vrchol hormonu:', ['LH', 'progesteronu', 'hCG', 'prolaktinu'], 'Luteinizační hormon hypofýzy prudce stoupne den až dva před ovulací.'],
    ['K oplození vajíčka dochází nejčastěji ve:', ['vejcovodu', 'děloze', 'vaječníku', 'pochvě'], 'Zárodek pak putuje asi 5–6 dní do dělohy, kde se uhnízdí jako blastocysta.'],
    ['Parathormon:', ['zvyšuje hladinu vápníku v krvi', 'snižuje hladinu vápníku v krvi', 'zvyšuje hladinu glukózy v krvi', 'snižuje krevní tlak'], 'Uvolňuje vápník z kostí a zadržuje ho v ledvinách. Opačně působí kalcitonin ze štítné žlázy.'],
    ['Nedostatek hormonů štítné žlázy v dětství způsobí:', ['kretenismus', 'akromegalii', 'Cushingův syndrom', 'žíznivku'], 'Akromegalie je nadbytek růstového hormonu v dospělosti, Cushingův syndrom nadbytek kortizolu.'],
    ['Primární moč vzniká:', ['filtrací krve v glomerulu', 'sekrecí v distálním tubulu', 'zpětným vstřebáním v Henleově kličce', 'v ledvinné pánvičce'], 'Tlak krve protlačí plazmu bez krvinek a velkých bílkovin do Bowmanova váčku.']
  ]
}
});
