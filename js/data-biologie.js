// Biologie: zuby 11–18.
// Otázka = [zadání, [odpovědi], vysvětlení]. PRVNÍ odpověď je vždy správná, aplikace je při zobrazení zamíchá.
// foto = [soubor, popisek, [[x %, y %, název, vysvětlení], …]]
Object.assign(LEKCE, {
11: {
  n: 'Buňka',
  uvod: 'Prokaryotická, rostlinná a živočišná buňka se v testu porovnávají pořád dokola. Rozhoduje, která organela je kde a kolik má membrán.',
  umet: [
    'Dvojitou membránu mají <b>jádro, mitochondrie a chloroplasty</b>. Jednu membránu mají ER, Golgiho aparát, lysozomy a vakuola. Žádnou ribozomy, centrioly a cytoskelet.',
    'Ribozomy: prokaryota <b>70S</b> (50S + 30S), cytoplazma eukaryot <b>80S</b> (60S + 40S). Mitochondrie a chloroplasty mají vlastní ribozomy prokaryotického typu a vlastní kruhovou DNA.',
    'Drsné ER tvoří bílkoviny na vývoz, hladké ER lipidy a steroidy, ve svalu skladuje Ca²⁺ a v játrech odbourává jedy.',
    'Golgiho aparát bílkoviny upravuje, třídí a balí do váčků. Lysozom má uvnitř pH asi 5.',
    'Cytoskelet: mikrotubuly (tubulin), mikrofilamenta (aktin), intermediární filamenta (například keratin).',
    'Buněčná stěna: rostliny celulóza, houby chitin, bakterie peptidoglykan (murein). Živočišná buňka ji nemá.'
  ],
  chytak: [
    'Mitochondrie jsou <b>i v rostlinné buňce</b>. Rostlina také dýchá, a to ve dne i v noci.',
    'Zralá červená krvinka savců nemá jádro ani mitochondrie. Krvinka ptáků jádro má.',
    'Centrioly mají živočišné buňky, u vyšších rostlin chybí.'
  ],
  ord: 'Stěr z vnitřní strany tváře ukáže dlaždicové buňky. Sliznice úst je krytá vrstevnatým dlaždicovým epitelem, který se rychle obnovuje, a proto se drobná poranění v ústech hojí rychle.',
  q: [
    ['Která organela <b>nemá</b> dvojitou membránu?', ['Lysozom', 'Mitochondrie', 'Jádro', 'Chloroplast'], 'Lysozom je váček s jednou membránou. Dvojitou membránu mají jádro a obě semiautonomní organely, tedy mitochondrie a chloroplasty.'],
    ['Ribozomy v matrix mitochondrií se svou stavbou nejvíc podobají ribozomům:', ['bakterií', 'cytoplazmy živočišné buňky', 'drsného endoplazmatického retikula', 'cytoplazmy kvasinek'], 'Podle endosymbiotické teorie vznikly mitochondrie z pohlcené bakterie. Mají proto vlastní DNA i ribozomy prokaryotického typu.'],
    ['Buňka, která vyrábí velké množství bílkovin na vývoz, bude mít nápadně vyvinuté:', ['drsné endoplazmatické retikulum a Golgiho aparát', 'hladké endoplazmatické retikulum a peroxizomy', 'lysozomy a centrioly', 'mikrofilamenta a vakuolu'], 'Bílkovina na vývoz vzniká na ribozomech drsného ER, v Golgiho aparátu se upraví a zabalí a váčkem odejde z buňky (exocytóza).'],
    ['Buněčná stěna hub je tvořena především:', ['chitinem', 'celulózou', 'mureinem', 'ligninem'], 'Chitin mají houby a také kutikula členovců. Celulóza je u rostlin, murein (peptidoglykan) u bakterií, lignin zpevňuje dřevo.'],
    ['Který útvar najdeme v prokaryotické i eukaryotické buňce?', ['Ribozom', 'Endoplazmatické retikulum', 'Mitochondrii', 'Golgiho aparát'], 'Prokaryota nemají organely ohraničené membránou. Ribozomy mají, jen menší (70S).'],
    ['Plazmatickou membránu tvoří hlavně:', ['dvojvrstva fosfolipidů s vloženými bílkovinami', 'jedna vrstva fosfolipidů mezi dvěma vrstvami celulózy', 'dvojvrstva triacylglycerolů', 'vrstva bílkovin krytá z obou stran cholesterolem'], 'Fosfolipidy jsou k vodě otočené hydrofilní hlavou, uvnitř dvojvrstvy jsou hydrofobní konce. Tomu říkáme model tekuté mozaiky.'],
    ['Dělicí vřeténko při mitóze je složené z:', ['mikrotubulů', 'aktinových filament', 'keratinových filament', 'myozinu'], 'Vřeténko tvoří mikrotubuly z tubulinu. Aktin a myozin se uplatní až při zaškrcení živočišné buňky.'],
    ['Kde v buňce probíhá glykolýza?', ['V cytoplazmě (cytosolu)', 'V matrix mitochondrie', 'Na vnitřní mitochondriální membráně', 'Ve stromatu chloroplastu'], 'Glykolýza probíhá v cytosolu a nepotřebuje kyslík. Krebsův cyklus je v matrix a dýchací řetězec na vnitřní membráně mitochondrie.']
  ]
},
12: {
  n: 'Osmóza a přenos látek',
  kresba: 'osmoza',
  uvod: 'Voda jde přes polopropustnou membránu vždy tam, kde je víc rozpuštěných látek. Vyzkoušej si to na krvince a pak si spoj pojmy s tím, co udělá rostlinná buňka.',
  umet: [
    'Hypotonický roztok má <b>méně</b> rozpuštěných látek než buňka: voda jde dovnitř. Hypertonický má víc: voda jde ven.',
    'Živočišná buňka: v hypotonickém prostředí praskne (u krvinky hemolýza), v hypertonickém se svraští.',
    'Rostlinná buňka: v hypotonickém prostředí nepraskne, vznikne turgor. V hypertonickém nastane <b>plazmolýza</b>, protoplast se odtáhne od stěny.',
    'Prostá difuze (O₂, CO₂) i usnadněná difuze (kanály, přenašeče) jdou po spádu <b>bez ATP</b>. Aktivní transport jde proti spádu a spotřebuje ATP.',
    'Na⁺/K⁺-ATPáza vynese <b>3 Na⁺ ven</b> a nabere <b>2 K⁺ dovnitř</b>. Proto je K⁺ hlavní iont uvnitř buňky a Na⁺ venku.',
    'Fyziologický roztok je <b>0,9% NaCl</b> (asi 154 mmol/l) a je s krví izotonický.'
  ],
  chytak: [
    'Osmóza je pohyb <b>vody</b> (rozpouštědla), ne soli. Voda jde z hypotonického roztoku do hypertonického.',
    'NaCl se rozpadne na dvě částice, glukóza ne. Roztok NaCl má proto při stejné látkové koncentraci přibližně dvojnásobný osmotický tlak.'
  ],
  ord: 'Roztok na výplach ran po vytržení zubu bývá fyziologický, tedy 0,9% NaCl. Je izotonický, takže buňky v ráně nepoškodí.',
  q: [
    ['Červená krvinka vložená do destilované vody:', ['zvětší objem a praskne', 'svraští se', 'nezmění se, protože má buněčnou stěnu', 'projde plazmolýzou'], 'Destilovaná voda je krajně hypotonická. Voda proudí do krvinky, a protože ta nemá stěnu, praskne (osmotická hemolýza).'],
    ['Plazmolýzu můžeme pozorovat u:', ['rostlinné buňky v hypertonickém roztoku', 'rostlinné buňky v hypotonickém roztoku', 'živočišné buňky v hypotonickém roztoku', 'živočišné buňky v izotonickém roztoku'], 'Voda vystupuje z vakuoly ven, protoplast se smrští a odtáhne od pevné buněčné stěny.'],
    ['Na⁺/K⁺-ATPáza přenese při štěpení jedné molekuly ATP:', ['3 Na⁺ ven z buňky a 2 K⁺ dovnitř', '2 Na⁺ ven z buňky a 3 K⁺ dovnitř', '3 Na⁺ dovnitř a 2 K⁺ ven', '1 Na⁺ ven a 1 K⁺ dovnitř'], 'Poměr 3 : 2 si pamatuj i se směrem. Pumpa tak pomáhá udržet záporný náboj uvnitř buňky.'],
    ['Který děj spotřebovává ATP?', ['Vychytávání iontů proti koncentračnímu spádu', 'Průchod kyslíku membránou plicního sklípku', 'Osmóza', 'Průchod glukózy přenašečem po koncentračním spádu'], 'Proti spádu jde jen aktivní transport. Difuze, usnadněná difuze i osmóza jsou děje pasivní.'],
    ['Který vodný roztok má za stejné teploty nejvyšší osmotický tlak?', ['0,1 mol/l CaCl₂', '0,1 mol/l NaCl', '0,1 mol/l glukóza', '0,2 mol/l močovina'], 'Rozhoduje počet částic. CaCl₂ dá 3 ionty (0,3 mol/l částic), NaCl 2 ionty (0,2), glukóza 0,1 a močovina 0,2 mol/l.'],
    ['Pohlcení bakterie bílou krvinkou je příklad:', ['fagocytózy', 'pinocytózy', 'exocytózy', 'usnadněné difuze'], 'Fagocytóza je pohlcení pevné částice, pinocytóza kapek tekutiny. Obojí jsou druhy endocytózy a potřebují energii.'],
    ['Zvadlý list po zalití rostliny zpevní, protože v buňkách stoupne:', ['turgor', 'transpirace', 'plazmolýza', 'koncentrace solí ve vakuole'], 'Voda vstoupí do vakuol, protoplast zatlačí na buněčnou stěnu a tento tlak (turgor) pletivo napne.'],
    ['Která částice projde fosfolipidovou dvojvrstvou nejsnáze bez pomoci bílkovin?', ['O₂', 'Na⁺', 'Glukóza', 'H⁺'], 'Malé nepolární molekuly procházejí volně. Ionty a větší polární molekuly potřebují kanál nebo přenašeč.']
  ]
},
13: {
  n: 'DNA a bílkoviny',
  kresba: 'kodon',
  uvod: 'Od DNA přes RNA k bílkovině. V testu často dostaneš kousek vlákna a máš ho přepsat, přeložit nebo spočítat zastoupení bází.',
  umet: [
    'Párování: <b>A–T dvě</b>, <b>G–C tři</b> vodíkové vazby. V RNA je místo thyminu uracil. Puriny jsou A a G, pyrimidiny C, T a U.',
    'Chargaffovo pravidlo: v dvouvláknové DNA platí A = T a G = C, takže A + G = 50 %.',
    'Replikace je <b>semikonzervativní</b> a DNA-polymeráza staví nové vlákno ve směru <b>5′ → 3′</b>.',
    'Startovní kodon AUG (methionin). Stop kodony <b>UAA, UAG, UGA</b> neurčují žádnou aminokyselinu.',
    'Antikodon leží na tRNA a je komplementární ke kodonu mRNA.',
    'Kodonů je 64, z toho 61 kóduje aminokyseliny, kterých je jen 20. Kód je proto degenerovaný. Je také téměř univerzální.',
    'U eukaryot se z prvotního přepisu vystřihnou <b>introny</b> a spojí se <b>exony</b> (sestřih v jádře).'
  ],
  chytak: [
    'Délka: na jednu aminokyselinu připadají <b>3 nukleotidy</b> jednoho vlákna, tedy <b>6 nukleotidů</b> dvouvláknové DNA.',
    'Reverzní transkriptáza přepisuje RNA do DNA. Mají ji retroviry, například HIV.'
  ],
  ord: 'Bakterie z parodontální kapsy se určují metodou PCR. Z malého vzorku se namnoží úsek DNA typický pro daný druh a pozná se, co zánět způsobuje.',
  q: [
    ['Dvouvláknová DNA obsahuje 22 % adeninu. Kolik obsahuje cytosinu?', ['28 %', '22 %', '56 %', '44 %'], 'A = T = 22 %, dohromady 44 %. Na G + C zbývá 56 %, tedy 28 % cytosinu.'],
    ['Úsek matricového (templátového) vlákna DNA je 3′-TAC GGA-5′. Jaká mRNA podle něj vznikne?', ['5′-AUG CCU-3′', '5′-ATG CCT-3′', '3′-AUG CCU-5′', '5′-UAC GGA-3′'], 'mRNA je s matricí komplementární a antiparalelní, místo T má U. Vzniká od konce 5′ ke konci 3′.'],
    ['Který kodon ukončuje translaci?', ['UGA', 'AUG', 'UGG', 'AUA'], 'Stop kodony jsou UAA, UAG a UGA. AUG je start a methionin, UGG kóduje tryptofan.'],
    ['Antikodon najdeme na:', ['tRNA', 'mRNA', 'rRNA', 'vedoucím vlákně DNA'], 'Každá tRNA nese na jednom konci aminokyselinu a na smyčce antikodon, kterým se páruje s kodonem mRNA.'],
    ['Bílkovina má 150 aminokyselin. Kolik nukleotidů mRNA tyto aminokyseliny kóduje (bez stop kodonu)?', ['450', '150', '300', '900'], 'Jeden kodon jsou 3 nukleotidy, tedy 150 × 3 = 450. Dvouvláknová DNA by na to měla 900 nukleotidů.'],
    ['Výměna jednoho nukleotidu, která nezmění zařazenou aminokyselinu, je možná díky tomu, že genetický kód je:', ['degenerovaný', 'univerzální', 'nepřekrývavý', 'trojicový'], 'Většinu aminokyselin určuje víc kodonů, které se nejčastěji liší třetím nukleotidem. Taková záměna je tichá mutace.'],
    ['Která mutace nejspíš způsobí posun čtecího rámce?', ['Vypadnutí jednoho nukleotidu', 'Záměna jednoho nukleotidu', 'Vypadnutí tří sousedních nukleotidů', 'Vložení šesti nukleotidů'], 'Rámec se posune, když počet přidaných nebo ztracených nukleotidů není dělitelný třemi.'],
    ['Sestřih (splicing) znamená:', ['vystřižení intronů a spojení exonů', 'vystřižení exonů a spojení intronů', 'připojení aminokyseliny k tRNA', 'opravu chyb po replikaci'], 'Probíhá v jádře eukaryot. Exony zůstanou ve zralé mRNA a překládají se.']
  ]
},
14: {
  n: 'Dělení buněk',
  uvod: 'Z jedné buňky vzniknou dvě stejné, nebo čtyři různé. Nauč se poznat fáze dělení a počítat chromozomy a chromatidy.',
  umet: [
    'Buněčný cyklus: G₁ (růst), <b>S (zdvojení DNA)</b>, G₂ (příprava), M (dělení). Buňky, které se nedělí, jsou v G₀.',
    'Mitóza: profáze (kondenzace), metafáze (rovníková rovina), anafáze (rozchod <b>chromatid</b>), telofáze (nová jádra).',
    'Meióza I je redukční: rozcházejí se <b>homologní chromozomy</b>. Meióza II je ekvační: rozcházejí se chromatidy.',
    'Crossing-over probíhá v <b>profázi I</b>, mezi nesesterskými chromatidami homologních chromozomů.',
    'Z jedné mateřské buňky vzniknou mitózou 2 stejné diploidní buňky, meiózou 4 různé haploidní.',
    'Člověk: tělní buňka 2n = 46, pohlavní buňka n = 23.'
  ],
  chytak: [
    'V anafázi mitózy je v lidské buňce na chvíli <b>92 chromozomů</b>, protože z každé chromatidy je samostatný chromozom.',
    'Trizomie (Downův syndrom, 21) vzniká nejčastěji nerozestoupením chromozomů v meióze, hlavně u vajíčka.',
    'Kolchicin ruší dělicí vřeténko, buňka se zastaví v metafázi. Proto se používá při přípravě karyotypu.'
  ],
  ord: 'Mitóza vysvětluje i nádory v ústech. Když buňka sliznice ztratí kontrolu nad cyklem, dělí se dál, a proto zubař při každé prohlídce kontroluje i jazyk a sliznici, ne jen zuby.',
  q: [
    ['Ve které fázi buněčného cyklu se zdvojuje DNA?', ['S', 'G₁', 'G₂', 'M'], 'S jako syntéza. Po ní má každý chromozom dvě sesterské chromatidy.'],
    ['Při anafázi I. meiotického dělení se rozcházejí:', ['homologní chromozomy', 'sesterské chromatidy', 'jednotlivá vlákna DNA', 'centromery téhož chromozomu'], 'Chromatidy zůstanou spojené až do anafáze II. Proto je první dělení redukční.'],
    ['Kolik chromozomů má lidská buňka v anafázi mitózy?', ['92', '46', '23', '184'], 'Po rozpojení centromer se každá chromatida počítá jako chromozom, tedy 2 × 46.'],
    ['Organismus má 2n = 8. Kolik různých kombinací chromozomů může vzniknout v gametách bez crossing-overu?', ['16', '8', '4', '64'], 'Počet kombinací je 2ⁿ, tady n = 4, tedy 2⁴ = 16. U člověka je to 2²³, přes 8 milionů.'],
    ['Crossing-over probíhá v:', ['profázi I', 'metafázi II', 'profázi mitózy', 'anafázi I'], 'V profázi I se homologní chromozomy spárují (bivalenty) a vymění si úseky.'],
    ['Buňka v G₂ fázi má oproti buňce v G₁ fázi:', ['dvojnásobné množství DNA a stejný počet chromozomů', 'dvojnásobné množství DNA a dvojnásobný počet chromozomů', 'stejné množství DNA a dvojnásobný počet chromozomů', 'poloviční množství DNA'], 'Zdvojené chromatidy drží v jedné centromeře, proto se počet chromozomů nemění.'],
    ['Karyotyp 45,X odpovídá:', ['Turnerovu syndromu', 'Klinefelterovu syndromu', 'Downovu syndromu', 'zdravé ženě'], 'Turnerův syndrom je monozomie X u žen. Klinefelterův je 47,XXY, Downův trizomie 21.'],
    ['Mitózou <b>nevzniká</b>:', ['spermie', 'buňka pokožky', 'buňka zárodku po prvním rýhování', 'buňka kořene cibule'], 'Spermie a vajíčka vznikají meiózou. Všechny tělní buňky vznikají mitózou.']
  ]
},
15: {
  n: 'Dědičnost',
  kresba: 'mendel',
  uvod: 'Úlohy z genetiky jsou jisté body, když si vždy zapíšeš genotypy rodičů. Zkus si v tabulce měnit rodiče a sleduj poměry.',
  umet: [
    'Monohybridní křížení Aa × Aa: genotypy <b>1 : 2 : 1</b>, při úplné dominanci fenotypy <b>3 : 1</b>, při neúplné 1 : 2 : 1.',
    'Dihybridní křížení AaBb × AaBb: fenotypy <b>9 : 3 : 3 : 1</b>, když geny leží na různých chromozomech.',
    'Zpětné křížení Aa × aa: 1 : 1.',
    'Krevní skupiny: Iᴬ a Iᴮ jsou kodominantní, i je recesivní. Skupina 0 má genotyp ii.',
    'Dědičnost vázaná na X: hemofilie a barvoslepost. Matka přenašečka má se zdravým mužem 50 % nemocných synů, dcery jsou zdravé (polovina přenašečky).',
    'Hardyho–Weinbergův zákon: <b>p² + 2pq + q² = 1</b>, p + q = 1.'
  ],
  chytak: [
    'Syn dostává chromozom X <b>vždy od matky</b>. Hemofilik proto nikdy nepředá nemoc synovi, ale všechny jeho dcery jsou přenašečky.',
    'Zdraví sourozenci nemocného s recesivní chorobou: pravděpodobnost, že zdravý sourozenec je přenašeč, je <b>2/3</b>, ne 1/2.'
  ],
  ord: 'Před vytržením zubu se zubař ptá i na poruchy srážení krve v rodině. U hemofilie A chybí srážecí faktor VIII a i malý zákrok může dlouho krvácet.',
  q: [
    ['Oba rodiče jsou zdraví přenašeči cystické fibrózy (Aa × Aa). Jaká je pravděpodobnost, že jejich dítě bude nemocné?', ['25 %', '50 %', '75 %', '0 %'], 'Cystická fibróza je autozomálně recesivní, nemocný má genotyp aa. Z Aa × Aa vznikne s pravděpodobností 1/4.'],
    ['Matka má krevní skupinu A, otec B, dítě 0. Jaké genotypy mají rodiče?', ['Iᴬi a Iᴮi', 'IᴬIᴬ a IᴮIᴮ', 'Iᴬi a IᴮIᴮ', 'IᴬIᴬ a Iᴮi'], 'Dítě 0 má genotyp ii, dostalo tedy alelu i od obou. Tihle rodiče můžou mít děti všech čtyř skupin.'],
    ['Žena je přenašečka hemofilie, muž je zdravý. Jaká je pravděpodobnost, že jejich <b>syn</b> bude hemofilik?', ['50 %', '25 %', '100 %', '0 %'], 'Syn dostane od matky jeden ze dvou chromozomů X, šance je tedy 1/2. Mezi všemi dětmi (bez určení pohlaví) by to bylo 25 %.'],
    ['Zdravý muž má bratra s autozomálně recesivní chorobou, jejich rodiče jsou zdraví. Jaká je pravděpodobnost, že je muž přenašeč?', ['2/3', '1/2', '1/4', '3/4'], 'Rodiče jsou Aa × Aa. Mezi zdravými potomky je 1 AA a 2 Aa, tedy 2/3 přenašečů.'],
    ['Křížením AaBb × aabb při volné kombinovatelnosti vzniknou fenotypy v poměru:', ['1 : 1 : 1 : 1', '9 : 3 : 3 : 1', '3 : 1', '1 : 2 : 1'], 'Rodič aabb tvoří jen gamety ab. O výsledku rozhodují čtyři stejně časté gamety druhého rodiče.'],
    ['V populaci v Hardyho–Weinbergově rovnováze má recesivní fenotyp 4 % jedinců. Kolik je heterozygotů?', ['32 %', '20 %', '64 %', '16 %'], 'q² = 0,04, tedy q = 0,2 a p = 0,8. Heterozygotů je 2pq = 2 · 0,8 · 0,2 = 0,32.'],
    ['Růžové květy nocenky vzniklé křížením červené a bílé jsou příkladem:', ['neúplné dominance', 'kodominance', 'úplné dominance', 'vazby genů'], 'Heterozygot má vzhled mezi oběma rodiči. Při kodominanci by se projevily obě alely vedle sebe, jako u krevní skupiny AB.'],
    ['Kolik typů gamet vytvoří jedinec s genotypem AaBbCC při volné kombinovatelnosti?', ['4', '8', '2', '6'], 'Počet je 2 na počet heterozygotních párů. Heterozygotní jsou dva (Aa, Bb), tedy 2² = 4.']
  ]
},
16: {
  n: 'Bakterie, viry a houby',
  uvod: 'Tři velmi rozdílné skupiny, které testy rády míchají. Hlavní otázka vždy zní: má to buňku, má to jádro a z čeho je stěna?',
  umet: [
    'Virus není buňka. Má buď DNA, <b>nebo</b> RNA, bílkovinnou kapsidu a někdy i obal. Množí se jen v hostitelské buňce.',
    'Lytický cyklus buňku rozloží, při lyzogenním se virová DNA vloží do chromozomu bakterie jako profág.',
    'Bakterie: kruhový chromozom v nukleoidu, plazmidy, peptidoglykan. <b>Grampozitivní</b> mají silnou vrstvu a barví se fialově, <b>gramnegativní</b> tenkou vrstvu a vnější membránu, barví se růžově.',
    'Výměna genů u bakterií: konjugace (pilusem), transformace (volná DNA), transdukce (bakteriofágem).',
    'Penicilin brání stavbě peptidoglykanu, na viry proto nepůsobí. Objevil ho Alexander Fleming v roce 1928.',
    'Houby jsou heterotrofní eukaryota, mají chitin a zásobní <b>glykogen</b>. Lišejník je soužití houby s řasou nebo sinicí.'
  ],
  chytak: [
    'Sinice jsou <b>prokaryota</b>, i když fotosyntetizují. Nemají chloroplasty, jen thylakoidy.',
    'Bakteriální nemoci: tuberkulóza, tetanus, syfilis, angína, borelióza. Virové: chřipka, spalničky, vzteklina, žloutenka, opar. Prvokem je způsobena malárie.',
    'Klíšťová encefalitida je virová (existuje očkování), borelióza bakteriální (léčí se antibiotiky).'
  ],
  ord: 'Zubní kaz způsobuje hlavně bakterie <i>Streptococcus mutans</i>. Ze sacharózy tvoří lepkavý povlak a kyselinu mléčnou, která rozpouští sklovinu.',
  q: [
    ['Která nemoc je virového původu?', ['Klíšťová encefalitida', 'Lymeská borelióza', 'Tuberkulóza', 'Tetanus'], 'Encefalitida a borelióza se přenášejí stejným klíštětem, ale boreliózu způsobuje bakterie, a proto na ni působí antibiotika.'],
    ['Penicilin zabíjí bakterie, protože:', ['brání tvorbě peptidoglykanu buněčné stěny', 'blokuje ribozomy 80S', 'rozkládá virovou kapsidu', 'ruší jadernou membránu'], 'Živočišné buňky peptidoglykan nemají, proto jim penicilin přímo neškodí. Jadernou membránu bakterie nemá vůbec.'],
    ['Přenos genů mezi bakteriemi pomocí bakteriofága se nazývá:', ['transdukce', 'transformace', 'konjugace', 'translace'], 'Transformace je příjem volné DNA z prostředí, konjugace přímý přenos mezi dvěma spojenými buňkami.'],
    ['Houby se od rostlin liší tím, že:', ['jsou heterotrofní a jejich zásobní látkou je glykogen', 'nemají buněčnou stěnu', 'nemají jádro ohraničené membránou', 'ukládají škrob'], 'Stěnu i jádro mají, stěna je ale chitinová. Glykogenem se podobají živočichům.'],
    ['Která částice <b>neobsahuje</b> nukleovou kyselinu?', ['Prion', 'Virus chřipky', 'Bakteriofág', 'Plazmid'], 'Prion je jen chybně složená bílkovina. Způsobuje například Creutzfeldtovu–Jakobovu nemoc.'],
    ['Gramnegativní bakterie se od grampozitivních liší tím, že mají:', ['tenkou vrstvu peptidoglykanu a vnější membránu', 'silnou vrstvu peptidoglykanu bez vnější membrány', 'stěnu z chitinu', 'jádro s dvojitou membránou'], 'Tenká vrstva barvivo při odbarvení nezadrží, buňka se proto dobarví růžově. Příkladem je Escherichia coli.'],
    ['HIV napadá především:', ['pomocné T-lymfocyty (CD4⁺)', 'B-lymfocyty', 'erytrocyty', 'krevní destičky'], 'Je to retrovirus. Zničením pomocných T-lymfocytů oslabí buněčnou i protilátkovou imunitu.'],
    ['Na misce s antibiotickými disky je kolem jednoho disku široká čirá zóna. Znamená to, že bakterie je na toto antibiotikum:', ['citlivá', 'odolná', 'závislá', 'stejně citlivá jako u disku bez zóny'], 'Čirá zóna je místo, kde bakterie nevyrostly. Bez zóny je bakterie k antibiotiku rezistentní.']
  ]
},
17: {
  n: 'Rostliny a fotosyntéza',
  uvod: 'Vzorový test 1. LF se ptá i na rostliny. Stačí ti pletiva, vedení vody, fotosyntéza a rozmnožování.',
  umet: [
    '<b>Xylém</b> (dřevo) vede vodu a minerální látky vzhůru, jde o transpirační proud. <b>Floém</b> (lýko) vede asimiláty, jde o asimilační proud.',
    'Hlavní motor transpiračního proudu je <b>transpirace</b> průduchy, spolu s kohezí vody a kořenovým vztlakem.',
    'Průduchy otevírá zvýšení turgoru svěracích buněk (příjem K⁺ a vody).',
    'Světelná fáze: na <b>thylakoidech</b>, rozklad vody, vzniká O₂, ATP a NADPH. Temnostní fáze (Calvinův cyklus): ve <b>stromatu</b>, vazba CO₂ enzymem RuBisCO.',
    'Kyslík z fotosyntézy pochází z <b>vody</b>, ne z oxidu uhličitého.',
    'Jednoděložné: souběžná žilnatina, trojčetné květy, roztroušené cévní svazky, svazčité kořeny. Dvouděložné: síťnatá žilnatina, svazky v kruhu, hlavní kořen.',
    'Dvojí oplození krytosemenných: spermatická buňka + vajíčko = <b>zygota (2n)</b>, druhá + centrální jádro = <b>endosperm (3n)</b>.'
  ],
  chytak: [
    'U mechů převažuje <b>gametofyt (n)</b>, u kapradin a semenných rostlin <b>sporofyt (2n)</b>.',
    'Auxin podporuje prodlužování buněk, ethylen dozrávání plodů, kyselina abscisová zavírá průduchy a brzdí růst.'
  ],
  ord: 'I zubař používá rostlinnou látku: eugenol z hřebíčku tlumí bolest a dodnes se míchá s oxidem zinečnatým do dočasných výplní.',
  q: [
    ['Kyslík uvolněný při fotosyntéze pochází z:', ['vody', 'oxidu uhličitého', 'glukózy', 'chlorofylu'], 'Vzniká při fotolýze vody ve světelné fázi. Kyslík z CO₂ se zabuduje do cukru a do nové vody.'],
    ['Asimilační proud vede:', ['floémem z listů do míst spotřeby', 'xylémem z kořenů do listů', 'floémem jen z kořenů do listů', 'xylémem z listů do kořenů'], 'Asimiláty (hlavně sacharóza) putují lýkem. Xylém vede vodu s minerálními látkami.'],
    ['Endosperm krytosemenných rostlin je:', ['triploidní', 'diploidní', 'haploidní', 'tetraploidní'], 'Vzniká splynutím spermatické buňky (n) s diploidním centrálním jádrem zárodečného vaku, tedy 3n.'],
    ['Calvinův cyklus probíhá:', ['ve stromatu chloroplastu', 'na membráně thylakoidu', 'v matrix mitochondrie', 'v cytoplazmě'], 'Využívá ATP a NADPH ze světelné fáze, která běží na thylakoidech.'],
    ['Znakem jednoděložných rostlin je:', ['souběžná žilnatina listů', 'hlavní kořen s postranními', 'cévní svazky uspořádané v kruhu', 'druhotné tloustnutí kambiem u většiny druhů'], 'Patří sem například trávy, lilie a orchideje. Zbylé znaky mají dvouděložné rostliny.'],
    ['Průduch se otevře, když ve svěracích buňkách:', ['stoupne turgor', 'klesne turgor', 'stoupne koncentrace kyseliny abscisové', 'nastane plazmolýza'], 'Svěrací buňky přijmou K⁺ a za ním vodu, napnou se a prohnou. Kyselina abscisová naopak průduch zavírá.'],
    ['Který rostlinný hormon v plynném stavu urychluje zrání plodů?', ['Ethylen', 'Auxin', 'Giberelin', 'Cytokinin'], 'Proto zralé jablko urychlí dozrání banánů ve stejném sáčku.'],
    ['Zelená rostlina ve tmě:', ['přijímá kyslík a vydává oxid uhličitý', 'přijímá oxid uhličitý a vydává kyslík', 'plyny nevyměňuje', 'vydává kyslík i oxid uhličitý'], 'Bez světla se fotosyntéza zastaví, ale dýchání v mitochondriích běží stále.']
  ]
},
18: {
  n: 'Živočichové, evoluce a ekologie',
  uvod: 'Přehledové téma, ve kterém se ztrácejí zbytečné body. Uč se ho na příkladech: jeden živočich, jeden znak.',
  umet: [
    'Zárodečné listy: <b>ektoderm</b> (pokožka, nervová soustava, zubní sklovina), <b>mezoderm</b> (svaly, kosti, krev, ledviny), <b>entoderm</b> (výstelka střeva, plíce, játra).',
    'Prvoústí: blastoporus se stane ústy (kroužkovci, měkkýši, členovci). Druhoústí: otvor se stane řitním (ostnokožci, strunatci).',
    'Amniota (plazi, ptáci, savci) mají zárodečné obaly, obojživelníci a ryby ne.',
    'Srdce: ryby 1 síň a 1 komora, obojživelníci 2 síně a 1 komora, ptáci a savci 2 síně a 2 komory.',
    'Homologické orgány mají stejný původ (ruka a křídlo netopýra), analogické stejnou funkci (křídlo ptáka a motýla).',
    'Darwin (1859): dědičná proměnlivost, nadprodukce, přírodní výběr. Změny frekvence alel působí mutace, výběr, migrace a genetický drift.',
    'Producent → konzument → dekompozitor. Do vyššího patra přejde zhruba <b>10 % energie</b>.'
  ],
  chytak: [
    'Člověk <b>nevznikl z dnešních opic</b>, má s nimi společného předka. Neandertálec je naše sesterská větev.',
    'Mutualismus: oba mají prospěch. Komenzalismus: jeden má prospěch, druhému je to jedno. Parazitismus: jeden škodí.',
    'Dinosauři (kromě ptáků) vymřeli na konci <b>křídy</b>, asi před 66 miliony let.'
  ],
  ord: 'Tvar zubů prozradí potravu. Savci mají jako jediní běžně rozlišené řezáky, špičáky, třenové zuby a stoličky (heterodontní chrup), krokodýl má všechny zuby skoro stejné.',
  q: [
    ['Nervová soustava obratlovců vzniká z:', ['ektodermu', 'mezodermu', 'entodermu', 'mezogley'], 'Z ektodermu je pokožka i nervová trubice. Mezoglea je rosolovitá vrstva žahavců, ne zárodečný list.'],
    ['Křídlo ptáka a křídlo mouchy jsou orgány:', ['analogické', 'homologické', 'rudimentární', 'atavistické'], 'Mají stejnou funkci, ale různý původ. Křídlo ptáka je homologické s lidskou paží.'],
    ['Mezi Amniota <b>nepatří</b>:', ['čolek', 'želva', 'krokodýl', 'ptakopysk'], 'Čolek je obojživelník, jeho vajíčka nemají zárodečné obaly a potřebují vodu.'],
    ['Srdce se dvěma síněmi a jednou komorou má:', ['skokan', 'kapr', 'holub', 'pes'], 'Kapr má jednu síň a jednu komoru, ptáci a savci čtyřdílné srdce s úplně oddělenou krví.'],
    ['Náhodná změna četnosti alel v malé populaci se nazývá:', ['genetický drift', 'přírodní výběr', 'genový tok', 'koevoluce'], 'Drift je náhoda a v malých populacích je silný. Výběr naopak zvýhodňuje určité vlastnosti.'],
    ['Producenti zachytí 10 000 kJ. Kolik energie zhruba dostane masožravec, který jí býložravce?', ['100 kJ', '1 000 kJ', '10 kJ', '5 000 kJ'], 'Do každého dalšího patra přejde asi desetina: býložravec 1 000 kJ, masožravec 100 kJ.'],
    ['Tasemnice bezbranná má jako mezihostitele nejčastěji:', ['skot', 'prase', 'psa', 'plovatku'], 'Tasemnice bezbranná má skot, tasemnice dlouhočlenná prase. Plovatka je mezihostitel motolice jaterní.'],
    ['Mykorhiza je příkladem:', ['mutualismu', 'parazitismu', 'komenzalismu', 'predace'], 'Houba dodává kořenům vodu a minerální látky, rostlina houbě organické látky. Prospěch mají oba.']
  ]
}
});
