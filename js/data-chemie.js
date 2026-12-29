// Chemie: zuby 31–38.
// První odpověď je vždy správná, aplikace je při zobrazení zamíchá.
Object.assign(LEKCE, {
31: {
  n: 'Atom',
  kresba: 'atom',
  uvod: 'Barva plamene prozradí prvek, protože elektrony v každém atomu skáčou mezi jinými hladinami. Nejdřív pochop, kde elektrony bydlí, a pak si celý atom složíš.',
  umet: [
    'Protonové číslo Z = počet protonů. Nukleonové číslo A = protony + neutrony. Neutronů je <b>A − Z</b>.',
    'Izotopy: stejné Z, různé A. Mají stejné chemické vlastnosti a jinou hmotnost.',
    'Kvantová čísla: n (vrstva), l (tvar orbitalu, 0 až n − 1), m (orientace, −l až +l), s (spin ±½).',
    'Orbitaly: s 1 (2 e⁻), p 3 (6 e⁻), d 5 (10 e⁻), f 7 (14 e⁻). Vrstva pojme nejvýš <b>2n²</b> elektronů.',
    'Pravidla: <b>výstavbový princip</b> (1s, 2s, 2p, 3s, 3p, <b>4s, 3d</b>, 4p), <b>Pauliho</b> (dva elektrony v orbitalu se liší spinem), <b>Hundovo</b> (nejdřív po jednom).',
    'Přeskok elektronu na nižší hladinu vyzáří foton. Balmerova série vodíku (na n = 2) je ve viditelném světle.'
  ],
  chytak: [
    'Při vzniku kationtů přechodných kovů odcházejí <b>nejdřív elektrony 4s</b>. Fe je [Ar] 3d⁶ 4s², Fe²⁺ je [Ar] 3d⁶, Fe³⁺ je [Ar] 3d⁵.',
    'Výjimky: Cr [Ar] 3d⁵ 4s¹ a Cu [Ar] 3d¹⁰ 4s¹.'
  ],
  ord: 'Fluor je v zubní pastě jako fluorid F⁻. Má 9 protonů a 10 elektronů, tedy stejný obal jako neon, a proto je mnohem méně reaktivní než prvek fluor.',
  q: [
    ['Kolik neutronů má atom ³⁷Cl (Z = 17)?', ['20', '17', '37', '54'], 'A − Z = 37 − 17 = 20.'],
    ['Která konfigurace patří iontu Fe³⁺ (Z = 26)?', ['[Ar] 3d⁵', '[Ar] 3d³ 4s²', '[Ar] 3d⁶ 4s²', '[Ar] 3d⁴ 4s¹'], 'Atom má [Ar] 3d⁶ 4s². Nejdřív odejdou dva elektrony 4s a pak jeden 3d.'],
    ['Která čtveřice kvantových čísel (n, l, m, s) <b>není</b> možná?', ['2, 2, 0, +½', '2, 1, −1, −½', '3, 2, 2, +½', '4, 0, 0, −½'], 'Vedlejší číslo l může být nejvýš n − 1. Pro n = 2 je tedy l jen 0 nebo 1.'],
    ['Kolik elektronů pojme nejvýš vrstva s n = 3?', ['18', '8', '9', '32'], '2n² = 2 · 9 = 18, tedy 3s² 3p⁶ 3d¹⁰.'],
    ['Které částice jsou izoelektronové (mají stejný počet elektronů)?', ['Na⁺, Ne, F⁻', 'Na, Ne, F', 'Na⁺, Ar, Cl⁻', 'Mg²⁺, Ar, O²⁻'], 'Všechny mají 10 elektronů. Cl⁻ a Ar jich mají 18.'],
    ['Podle Hundova pravidla má atom dusíku (Z = 7) nespárovaných elektronů:', ['3', '1', '2', '5'], '2p³: tři elektrony obsadí tři orbitaly p po jednom a se stejným spinem.'],
    ['Izotopy téhož prvku se liší:', ['počtem neutronů', 'počtem protonů', 'počtem elektronů v neutrálním atomu', 'chemickými vlastnostmi'], 'Protium, deuterium a tritium mají 0, 1 a 2 neutrony, ale všechny mají jeden proton.'],
    ['Žlutou barvu plamene způsobuje:', ['sodík', 'draslík', 'lithium', 'měď'], 'Sodík barví plamen žlutě, draslík fialově, lithium karmínově červeně, měď zeleně, vápník cihlově červeně.']
  ]
},
32: {
  n: 'Periodická tabulka',
  uvod: 'U prvku ti stačí znát jeho místo v tabulce. Z něj odvodíš valenční elektrony, oxidační čísla i to, jak silně drží elektrony.',
  umet: [
    'Číslo periody = počet obsazených vrstev. U hlavních skupin je počet valenčních elektronů daný skupinou (1, 2, 13–18).',
    '<b>Elektronegativita</b> a <b>ionizační energie</b> rostou doprava a nahoru, <b>poloměr atomu</b> doleva a dolů. Nejvyšší elektronegativitu má <b>fluor (4,0)</b>, pak kyslík (3,5).',
    'Kation je menší než atom, anion větší.',
    'Alkalické kovy (1. skupina) reagují s vodou: 2 Na + 2 H₂O → 2 NaOH + H₂.',
    'Halogeny: F₂ a Cl₂ jsou plyny, <b>Br₂ kapalina</b>, I₂ pevná látka, která sublimuje.',
    'Za pokojové teploty jsou kapalné dva prvky: <b>brom a rtuť</b>.',
    'Biogenní prvky: C, H, O, N, P, S. Stopové: Fe, Zn, Cu, I, Mn, Co, Se.'
  ],
  chytak: [
    'Kyselina fluorovodíková je <b>slabá</b>, ostatní halogenvodíkové (HCl, HBr, HI) jsou silné a síla roste dolů.',
    'Hliník a zinek jsou <b>amfoterní</b>: jejich oxidy reagují s kyselinami i se zásadami.',
    'Koncovky oxidačních čísel: −ný, −natý, −itý, −ičitý, −ečný/−ičný, −ový, −istý, −ičelý. Železnatý je tedy +II, železitý +III.'
  ],
  ord: 'Amalgám je slitina rtuti se stříbrem, cínem a mědí. Zubní implantáty jsou z titanu, který na povrchu tvoří vrstvičku TiO₂ a kost k němu přiroste.',
  q: [
    ['Který prvek má nejvyšší elektronegativitu?', ['F', 'O', 'Cl', 'Cs'], 'Fluor má 4,0, kyslík 3,5. Cesium leží na opačném konci tabulky a má jednu z nejnižších.'],
    ['Poloměr atomu v periodě zleva doprava:', ['klesá, protože roste náboj jádra', 'roste, protože přibývají elektrony', 'nemění se', 'nejprve klesá a od 14. skupiny roste'], 'Elektrony přibývají do stejné vrstvy, ale jádro je přitahuje stále silněji.'],
    ['Která z uvedených kyselin je ve vodě slabá?', ['HF', 'HCl', 'HBr', 'HI'], 'Vazba H–F je velmi pevná. HF je přesto nebezpečná a leptá sklo.'],
    ['Který z iontů má největší poloměr?', ['S²⁻', 'Cl⁻', 'K⁺', 'Ca²⁺'], 'Všechny mají 18 elektronů. Největší je ten, který má nejméně protonů, tedy síra (Z = 16).'],
    ['Oxid, který reaguje s HCl i s NaOH, je:', ['Al₂O₃', 'Na₂O', 'SO₃', 'CO₂'], 'Oxid hlinitý je amfoterní. Na₂O je zásadotvorný, SO₃ a CO₂ kyselinotvorné.'],
    ['Jaké oxidační číslo má mangan v KMnO₄?', ['+VII', '+IV', '+VI', '+II'], 'K je +I a čtyři kyslíky −VIII: 1 + x − 8 = 0, tedy x = 7. Je to manganistan draselný.'],
    ['Reakcí vápníku s vodou vzniká:', ['hydroxid vápenatý a vodík', 'oxid vápenatý a vodík', 'hydroxid vápenatý a kyslík', 'hydrid vápenatý a kyslík'], 'Ca + 2 H₂O → Ca(OH)₂ + H₂. Kov redukuje vodík z vody.'],
    ['Správný vzorec dihydrogenfosforečnanu vápenatého je:', ['Ca(H₂PO₄)₂', 'CaH₂PO₄', 'Ca₃(PO₄)₂', 'CaHPO₄'], 'Aniont H₂PO₄⁻ má náboj −1, na jeden Ca²⁺ jsou potřeba dva.']
  ]
},
33: {
  n: 'Vazby',
  uvod: 'Diamant a tuha jsou oba čistý uhlík, sůl je krystal z iontů. Rozdíl je jen ve vazbách, a na ty se test ptá velmi často.',
  umet: [
    'Rozdíl elektronegativit: do 0,4 nepolární kovalentní, 0,4–1,7 <b>polární kovalentní</b>, nad 1,7 převážně <b>iontová</b>.',
    'Jednoduchá vazba = 1 σ. Dvojná = <b>1 σ + 1 π</b>. Trojná = <b>1 σ + 2 π</b>. Čím víc vazeb, tím je spojení kratší a pevnější.',
    'Koordinační (donor-akceptorová) vazba: oba elektrony dodá jeden atom, například NH₄⁺, H₃O⁺ a komplexy.',
    'Tvary molekul: CO₂ přímka, BF₃ rovnostranný trojúhelník, CH₄ <b>čtyřstěn (109,5°)</b>, NH₃ trojboká pyramida (107°), H₂O lomená (104,5°).',
    'Hybridizace uhlíku: sp³ (ethan), sp² (ethen, benzen), sp (ethyn).',
    'Vodíková vazba: mezi H navázaným na <b>F, O, N</b> a volným párem jiného F, O, N. Proto má voda vysoký bod varu a led plave.'
  ],
  chytak: [
    'CO₂ má polární vazby, ale molekula je <b>nepolární</b>, protože je lineární a dipóly se vyruší. Totéž platí pro CCl₄.',
    'Tuha vede proud, diamant ne. V tuze má uhlík hybridizaci sp² a volné elektrony mezi vrstvami.'
  ],
  ord: 'Kompozitní výplň drží na sklovině díky leptání kyselinou fosforečnou. Povrch zdrsní a lepidlo zateče do drobných pórů, takže nejde jen o chemickou vazbu.',
  q: [
    ['Která molekula je nepolární, i když obsahuje polární vazby?', ['CO₂', 'H₂O', 'NH₃', 'HCl'], 'Molekula CO₂ je přímá, oba dipóly míří proti sobě a vyruší se. Voda je lomená, proto je polární.'],
    ['Trojná vazba v molekule N₂ se skládá z:', ['jedné vazby σ a dvou vazeb π', 'dvou vazeb σ a jedné vazby π', 'tří vazeb σ', 'tří vazeb π'], 'První vazba mezi dvěma atomy je vždy σ, každá další π.'],
    ['Kolik vazeb σ obsahuje molekula ethenu C₂H₄?', ['5', '6', '4', '1'], 'Čtyři vazby C–H a jedna C–C. Šestá vazba (druhá mezi uhlíky) je π.'],
    ['Vysoký bod varu vody ve srovnání se sulfanem (H₂S) způsobují:', ['vodíkové vazby', 'iontové vazby', 'větší molární hmotnost vody', 'kovalentní vazby mezi molekulami'], 'Voda má molární hmotnost menší (18 oproti 34 g/mol), ale mezi molekulami má vodíkové můstky.'],
    ['V amonném kationtu NH₄⁺ vznikla jedna z vazeb N–H jako:', ['koordinačně kovalentní', 'iontová', 'vodíková', 'kovová'], 'Dusík dal do vazby volný elektronový pár, H⁺ prázdný orbital. Po vzniku jsou všechny čtyři vazby rovnocenné.'],
    ['Uhlíky v molekule benzenu mají hybridizaci:', ['sp²', 'sp³', 'sp', 'dsp²'], 'Každý uhlík má tři vazby σ v rovině pod úhlem 120° a jeden elektron v delokalizovaném systému π.'],
    ['Která látka má v pevném stavu iontovou krystalovou mřížku?', ['CaF₂', 'SiO₂', 'I₂', 'diamant'], 'SiO₂ a diamant mají atomovou (kovalentní) mřížku, jod molekulovou.'],
    ['Tvar molekuly amoniaku je:', ['trojboká pyramida', 'rovnostranný trojúhelník', 'čtyřstěn', 'přímka'], 'Dusík má tři vazby a jeden volný elektronový pár, který vazby stlačí. Rovinný trojúhelník má BF₃.']
  ]
},
34: {
  n: 'Výpočty',
  uvod: 'Na 1. LF se počítá bez kalkulačky, takže čísla bývají hezká. Stačí tři vzorce a pevná ruka při převodu jednotek.',
  umet: [
    '<b>n = m / M</b>, <b>n = V / 22,4</b> (plyn za normálních podmínek, V v litrech), <b>N = n · 6,022 · 10²³</b>.',
    '<b>c = n / V</b> (V v litrech). Hmotnostní zlomek w = m(látky) / m(celého roztoku).',
    'Ředění: <b>c₁V₁ = c₂V₂</b>. Mísení: w₁m₁ + w₂m₂ = w₃(m₁ + m₂).',
    'Z rovnice čti poměr látkových množství, ne hmotností.',
    'Hmotnostní zlomek prvku ve sloučenině = počet atomů · A / M.',
    'Molární hmotnosti, které se vyplatí umět: H₂O 18, CO₂ 44, NaOH 40, HCl 36,5, H₂SO₄ 98, NaCl 58,5, CaCO₃ 100, glukóza 180.'
  ],
  chytak: [
    '„Do 100 g vody přidám 25 g soli“ dá roztok <b>20 %</b>, ne 25 %, protože roztok váží 125 g.',
    '22,4 l platí jen pro <b>plyny</b> za normálních podmínek (0 °C, 101 325 Pa). Pro kapalnou vodu nikdy.',
    'Modrá skalice CuSO₄ · 5 H₂O: krystalová voda se počítá do hmotnosti, M = 250 g/mol.'
  ],
  ord: 'Anestetikum 4% artikain znamená 40 mg látky v 1 ml. Zásobník 1,7 ml tedy obsahuje 68 mg a zubař podle toho hlídá nejvyšší dávku na kilogram váhy.',
  q: [
    ['Kolik gramů NaOH (M = 40 g/mol) je v 250 ml roztoku o koncentraci 0,2 mol/l?', ['2 g', '8 g', '0,5 g', '20 g'], 'n = 0,2 · 0,25 = 0,05 mol, m = 0,05 · 40 = 2 g.'],
    ['Do 180 g vody přidáme 20 g NaCl. Hmotnostní zlomek soli je:', ['10 %', '11,1 %', '20 %', '9 %'], 'Roztok váží 200 g, 20 / 200 = 0,1.'],
    ['Jaký objem zaujímá za normálních podmínek 11 g CO₂ (M = 44 g/mol)?', ['5,6 l', '11,2 l', '22,4 l', '2,8 l'], 'n = 11 / 44 = 0,25 mol, V = 0,25 · 22,4 = 5,6 l.'],
    ['Na 100 ml roztoku o koncentraci 0,5 mol/l potřebuješ z roztoku 2 mol/l odměřit:', ['25 ml', '50 ml', '20 ml', '40 ml'], 'c₁V₁ = c₂V₂: 2 · V = 0,5 · 100, tedy V = 25 ml. Zbytek doplníš vodou.'],
    ['Kolik molekul je v 9 g vody?', ['3,01 · 10²³', '6,02 · 10²³', '1,2 · 10²⁴', '9 · 10²³'], 'n = 9 / 18 = 0,5 mol, tedy polovina Avogadrovy konstanty.'],
    ['Tepelným rozkladem 50 g CaCO₃ (M = 100 g/mol) vznikne CO₂ o hmotnosti:', ['22 g', '44 g', '28 g', '50 g'], 'CaCO₃ → CaO + CO₂. Z 0,5 mol vznikne 0,5 mol CO₂, tedy 0,5 · 44 = 22 g. Zbylých 28 g je CaO.'],
    ['Smícháme 100 g 10% a 300 g 30% roztoku téže látky. Výsledný roztok je:', ['25%', '20%', '22,5%', '40%'], '(10 + 90) g látky ve 400 g roztoku = 100 / 400 = 0,25.'],
    ['Kolik gramů kyslíku (O₂) potřebuje úplné spálení 4 g vodíku?', ['32 g', '16 g', '64 g', '8 g'], '2 H₂ + O₂ → 2 H₂O. 4 g jsou 2 mol H₂, na ně stačí 1 mol O₂, tedy 32 g.']
  ]
},
35: {
  n: 'Kyseliny a pH',
  kresba: 'ph',
  uvod: 'pH vypadá jako samé logaritmy, ale většina úloh vyjde z hlavy. A zjistíš, při jakém pH se začne rozpouštět zubní sklovina.',
  umet: [
    '<b>pH = −log [H₃O⁺]</b>, pH + pOH = 14 (při 25 °C). Změna o 1 pH znamená <b>desetkrát</b> jinou koncentraci H₃O⁺.',
    'Brønsted: kyselina proton <b>odevzdá</b>, zásada ho <b>přijme</b>. Konjugovaný pár se liší právě o jeden H⁺.',
    'Silné kyseliny: HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄. Silné zásady: hydroxidy alkalických kovů, Ca(OH)₂, Ba(OH)₂.',
    'Hydrolýza solí: slabá kyselina + silná zásada → <b>zásaditá</b> (Na₂CO₃), silná kyselina + slabá zásada → <b>kyselá</b> (NH₄Cl), obě silné → neutrální (NaCl).',
    'Pufr je směs slabé kyseliny a její soli. Krev: <b>H₂CO₃ / HCO₃⁻</b>. Platí pH = pKₐ + log([sůl] / [kyselina]).',
    'Indikátory: lakmus červená v kyselém, modrá v zásaditém. Fenolftalein je bezbarvý v kyselém a <b>růžový v zásaditém</b> (od pH asi 8,2).'
  ],
  chytak: [
    'H₂CO₃ a CO₃²⁻ <b>nejsou</b> konjugovaný pár, liší se o dva protony. Pár je HCO₃⁻ / CO₃²⁻.',
    'H₂SO₄ odštěpí dva protony. Roztok 0,005 mol/l má [H₃O⁺] přibližně 0,01 mol/l, tedy pH 2.',
    'Když kyselinu o pH 2 zředíš desetkrát, má pH 3, ne 1.'
  ],
  ord: 'Cola má pH kolem 2,5 a sklovina se rozpouští asi pod 5,5. Po kyselém pití se proto doporučuje s čištěním zubů počkat aspoň půl hodiny, aby se změklý povrch neobrousil.',
  q: [
    ['Jaké pH má roztok HCl o koncentraci 0,001 mol/l?', ['3', '1', '11', '0,001'], '−log 10⁻³ = 3. HCl je silná a disociuje úplně.'],
    ['Jaké pH má roztok NaOH o koncentraci 0,01 mol/l?', ['12', '2', '10', '14'], 'pOH = 2, pH = 14 − 2 = 12.'],
    ['Která dvojice je konjugovaný pár podle Brønsteda?', ['H₂PO₄⁻ / HPO₄²⁻', 'H₃PO₄ / PO₄³⁻', 'H₃O⁺ / OH⁻', 'HCl / NaOH'], 'Konjugovaný pár se liší přesně o jeden proton. H₃O⁺ a OH⁻ se liší o dva.'],
    ['Vodný roztok které soli bude zásaditý?', ['Na₂CO₃', 'NH₄Cl', 'NaCl', 'KNO₃'], 'Uhličitan pochází ze slabé kyseliny uhličité, jeho aniont odebírá vodě proton a vzniká OH⁻.'],
    ['Roztok má pH 5. Kolikrát vyšší koncentraci H₃O⁺ má než roztok s pH 8?', ['1 000krát', '3krát', '30krát', '100krát'], 'Rozdíl 3 jednotky pH znamená 10³.'],
    ['Na neutralizaci 20 ml roztoku H₂SO₄ o koncentraci 0,1 mol/l je potřeba NaOH o koncentraci 0,1 mol/l:', ['40 ml', '20 ml', '10 ml', '80 ml'], 'H₂SO₄ + 2 NaOH. Na 2 mmol kyseliny jsou potřeba 4 mmol hydroxidu, tedy 40 ml.'],
    ['Nejdůležitější pufrový systém krevní plazmy je:', ['H₂CO₃ / HCO₃⁻', 'CH₃COOH / CH₃COO⁻', 'NH₄⁺ / NH₃', 'HCl / Cl⁻'], 'Doplňují ho hemoglobin, plazmatické bílkoviny a fosfáty. HCl je silná kyselina, takže pufr netvoří.'],
    ['Pufr obsahuje stejné koncentrace slabé kyseliny (pKₐ = 4,8) a její sodné soli. Jeho pH je:', ['4,8', '7,0', '2,4', '9,2'], 'Podíl koncentrací je 1, log 1 = 0, a tedy pH = pKₐ.']
  ]
},
36: {
  n: 'Redoxní děje',
  uvod: 'Rez, elektrolýza i baterie mají stejný základ: elektrony jdou od jedné látky ke druhé.',
  umet: [
    '<b>Oxidace</b> = odevzdání elektronů, oxidační číslo roste. <b>Redukce</b> = přijetí elektronů, oxidační číslo klesá.',
    'Oxidační činidlo se samo <b>redukuje</b>, redukční činidlo se samo <b>oxiduje</b>.',
    'Řada kovů: K Ca Na Mg Al Zn Fe Sn Pb <b>H</b> Cu Ag Hg Au. Kov vlevo vytěsní kov vpravo z roztoku jeho soli.',
    'Kovy vlevo od vodíku reagují s kyselinami za vzniku H₂. Měď, stříbro a zlato vodík nevytěsní.',
    '<b>Anoda = oxidace, katoda = redukce.</b> Platí vždy. Při elektrolýze je anoda +, v galvanickém článku −.',
    'Elektrolýza taveniny NaCl: na katodě Na, na anodě Cl₂. Elektrolýza roztoku NaCl: na katodě <b>H₂</b>, v roztoku zůstane NaOH.',
    'Faradayův zákon: m = (M / zF) · I · t, F = 96 500 C/mol.'
  ],
  chytak: [
    'Kyslík v peroxidech má oxidační číslo <b>−I</b> (H₂O₂), vodík v hydridech −I (NaH).',
    'Měď se v koncentrované HNO₃ rozpustí, protože tu oxiduje dusičnan, ne H⁺. Vodík nevzniká, uvolňuje se NO₂.',
    'Neutralizace a srážení <b>nejsou</b> redoxní reakce, oxidační čísla se nemění.'
  ],
  ord: 'Bělicí gely na zuby obsahují peroxid vodíku nebo karbamidperoxid. Je to oxidační činidlo a barevné látky v zubu rozloží oxidací.',
  q: [
    ['V reakci Zn + CuSO₄ → ZnSO₄ + Cu je redukčním činidlem:', ['Zn', 'Cu²⁺', 'SO₄²⁻', 'Cu'], 'Zinek elektrony odevzdá, sám se oxiduje, a tím redukuje měď.'],
    ['Který kov <b>nevytěsní</b> vodík ze zředěné kyseliny chlorovodíkové?', ['Cu', 'Zn', 'Mg', 'Fe'], 'Měď stojí v řadě napětí kovů vpravo od vodíku.'],
    ['Při elektrolýze probíhá na katodě vždy:', ['redukce', 'oxidace', 'neutralizace', 'hydrolýza'], 'Katoda dodává elektrony, kationty je přijímají. Pravidlo platí i pro galvanický článek.'],
    ['Oxidační číslo kyslíku v H₂O₂ je:', ['−I', '−II', '0', '+I'], 'Vodík je +I, dva kyslíky dohromady −II, na každý tedy připadá −I.'],
    ['Která reakce je redoxní?', ['2 Mg + O₂ → 2 MgO', 'HCl + NaOH → NaCl + H₂O', 'AgNO₃ + NaCl → AgCl + NaNO₃', 'CaCO₃ → CaO + CO₂'], 'Mění se jen oxidační čísla hořčíku (0 → +II) a kyslíku (0 → −II).'],
    ['Železný hřebík ponoříme do roztoku CuSO₄. Pozorujeme, že:', ['se pokryje mědí a modrá barva slábne', 'se nic nestane', 'se uvolňuje kyslík', 'se pokryje sírou'], 'Železo je vlevo od mědi: Fe + Cu²⁺ → Fe²⁺ + Cu. Modré ionty Cu²⁺ z roztoku ubývají.'],
    ['Při elektrolýze <b>vodného roztoku</b> NaCl vzniká na katodě:', ['vodík', 'sodík', 'chlor', 'kyslík'], 'Voda se redukuje snáz než Na⁺. Kovový sodík získáš jen z taveniny.'],
    ['Vyčísli: KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O. Koeficient u Cl₂ (při nejmenších celých číslech) je:', ['5', '2', '8', '16'], '2 KMnO₄ + 16 HCl → 2 KCl + 2 MnCl₂ + 5 Cl₂ + 8 H₂O. Mangan přijme 5 e⁻, dvojice chlorů odevzdá 2 e⁻.']
  ]
},
37: {
  n: 'Organická chemie',
  uvod: 'Nauč se funkční skupiny jako tváře. Pak si ke každé přidej dvě reakce: jak vzniká a na co se oxiduje.',
  umet: [
    'Skupiny: −OH alkohol, −CHO aldehyd, >C=O keton, −COOH karboxylová kyselina, −NH₂ amin, −COO− ester, −O− ether, −SH thiol.',
    'Oxidace: <b>primární alkohol → aldehyd → kyselina</b>, <b>sekundární alkohol → keton</b>, terciární se snadno neoxiduje.',
    'Typy reakcí: alkany <b>radikálová substituce</b>, alkeny <b>elektrofilní adice</b>, areny <b>elektrofilní substituce</b>.',
    'Markovnikovovo pravidlo: vodík z HX se váže na uhlík dvojné vazby, který má <b>víc vodíků</b>.',
    'Izomerie: řetězcová, polohová, cis–trans (dvojná vazba), optická (<b>chirální uhlík</b> má 4 různé substituenty).',
    'Esterifikace: kyselina + alkohol ⇌ ester + voda. Opačný děj v zásadě je zmýdelnění.',
    'Triviální názvy: mravenčí (C₁), octová (C₂), propionová (C₃), máselná (C₄), šťavelová (C₂, dvojsytná), jantarová, maleinová (cis), fumarová (trans), pyrohroznová, mléčná.'
  ],
  chytak: [
    'Fenol je slabá kyselina, ethanol prakticky ne. Aminy jsou <b>zásadité</b>, amidy neutrální.',
    'Aldehydy redukují Fehlingův a Tollensův roztok, ketony ne. Fruktóza to dokáže, protože se v zásadě mění na glukózu.',
    'Methanol se v těle oxiduje na jedovatý formaldehyd a kyselinu mravenčí. Protijedem je ethanol.'
  ],
  ord: 'Kompozitní „bílá plomba“ je organický polymer s dvojnými vazbami. Modré světlo spustí radikálovou polymeraci a měkká hmota během několika sekund ztvrdne.',
  q: [
    ['Oxidací propan-2-olu vzniká:', ['aceton', 'propanal', 'kyselina propionová', 'propan'], 'Sekundární alkohol dává keton. Propanal a kyselina propionová vznikají z propan-1-olu.'],
    ['Která látka má chirální uhlík?', ['Kyselina mléčná', 'Kyselina octová', 'Glycerol', 'Aceton'], 'Uhlík č. 2 nese −H, −OH, −CH₃ a −COOH, tedy čtyři různé skupiny.'],
    ['Adicí HBr na propen vznikne převážně:', ['2-brompropan', '1-brompropan', '1,2-dibrompropan', 'cyklopropan'], 'Podle Markovnikova jde vodík na krajní uhlík, který má víc vodíků, a brom na prostřední.'],
    ['Cis–trans izomery jsou:', ['kyselina maleinová a fumarová', 'kyselina jantarová a šťavelová', 'propan-1-ol a propan-2-ol', 'glukóza a fruktóza'], 'Obě mají vzorec HOOC−CH=CH−COOH. Maleinová je cis, fumarová trans.'],
    ['Nitrace benzenu je:', ['elektrofilní substituce', 'nukleofilní adice', 'radikálová substituce', 'elektrofilní adice'], 'Elektrofilem je nitroniový kation NO₂⁺, který nahradí vodík. Aromatický systém se zachová.'],
    ['Reakcí kyseliny octové s ethanolem vznikne:', ['ethyl-acetát (octan ethylnatý) a voda', 'diethylether a voda', 'acetaldehyd a voda', 'octan sodný'], 'Je to esterifikace. Katalyzuje ji silná kyselina a rovnováhu posune odebírání vody.'],
    ['Která látka dá pozitivní Fehlingovu zkoušku?', ['Acetaldehyd', 'Aceton', 'Ethanol', 'Kyselina octová'], 'Aldehyd redukuje Cu²⁺ na červený Cu₂O a sám se oxiduje na kyselinu.'],
    ['Kolik izomerních alkanů má vzorec C₅H₁₂?', ['3', '2', '4', '5'], 'Pentan, 2-methylbutan (isopentan) a 2,2-dimethylpropan (neopentan).']
  ]
},
38: {
  n: 'Cukry, tuky, bílkoviny',
  uvod: 'Biochemie spojuje chemii s biologií a na 1. LF tvoří velkou část testu. Začni strukturami a skonči u energie.',
  umet: [
    'Monosacharidy: glukóza (<b>aldohexóza</b>), fruktóza (<b>ketohexóza</b>), ribóza (aldopentóza). Laktóza = galaktóza + glukóza, sacharóza = glukóza + fruktóza, maltóza = 2 × glukóza.',
    'Škrob a glykogen: vazby α(1→4) a větvení α(1→6). Celulóza: <b>β(1→4)</b>.',
    'Tuky = estery <b>glycerolu</b> a mastných kyselin. Palmitová C16:0, stearová C18:0, olejová C18:1, linolová C18:2, linolenová C18:3.',
    'Aminokyselin v bílkovinách je 20, jsou to L-α-aminokyseliny. Pojí je <b>peptidová vazba −CO−NH−</b>.',
    'Struktura bílkoviny: primární (pořadí), sekundární (α-šroubovice, β-list, vodíkové můstky), terciární (i <b>disulfidové můstky</b> cysteinu), kvartérní (podjednotky).',
    'Enzym snižuje <b>aktivační energii</b>, rovnováhu neposune. Kompetitivní inhibitor zvyšuje Kₘ, V<sub>max</sub> nemění.',
    'Glykolýza: glukóza → 2 pyruvát, čistý zisk <b>2 ATP a 2 NADH</b>. Pak acetyl-CoA, Krebsův cyklus (matrix) a dýchací řetězec (vnitřní membrána).'
  ],
  chytak: [
    'Sacharóza <b>není redukující</b> cukr, protože oba poloacetalové hydroxyly jsou ve vazbě. Maltóza a laktóza redukující jsou.',
    'Bez kyslíku vzniká ve svalu <b>laktát</b>, v kvasinkách <b>ethanol a CO₂</b>.',
    'Jod barví škrob <b>modře</b>, glykogen červenohnědě.'
  ],
  ord: 'Bakterie v plaku rozloží sacharózu na kyselinu mléčnou během několika minut. Xylitol v žvýkačkách zpracovat neumějí, takže kyselina nevznikne.',
  q: [
    ['Který z cukrů <b>není</b> redukující?', ['Sacharóza', 'Laktóza', 'Maltóza', 'Glukóza'], 'V sacharóze jsou spojené oba poloacetalové uhlíky, nemůže se proto otevřít na aldehyd.'],
    ['Čistý zisk ATP z přeměny jedné molekuly glukózy na dvě molekuly pyruvátu je:', ['2', '4', '36', '0'], 'Vzniknou 4 ATP, ale dvě se na začátku spotřebují.'],
    ['Enzym urychluje reakci tím, že:', ['snižuje aktivační energii', 'posouvá rovnováhu k produktům', 'zvyšuje teplotu', 'dodává reakci energii'], 'Enzym zrychlí oba směry stejně, takže se rovnováhy jen dříve dosáhne.'],
    ['Disulfidové můstky v bílkovinách tvoří aminokyselina:', ['cystein', 'methionin', 'serin', 'glycin'], 'Oxidací dvou skupin −SH vznikne −S−S−. Methionin také obsahuje síru, ale ne volnou skupinu −SH.'],
    ['Celulózu člověk nestráví, protože její glukózové jednotky spojuje vazba:', ['β(1→4)', 'α(1→4)', 'α(1→6)', 'peptidová'], 'Naše amylázy štěpí jen vazby α.'],
    ['Která mastná kyselina má dvě dvojné vazby?', ['Linolová', 'Olejová', 'Stearová', 'Palmitová'], 'Olejová má jednu, linolová dvě, linolenová tři. Stearová a palmitová jsou nasycené.'],
    ['Krebsův cyklus probíhá v:', ['matrix mitochondrie', 'cytosolu', 'vnitřní mitochondriální membráně', 'Golgiho aparátu'], 'V cytosolu je glykolýza, na vnitřní membráně dýchací řetězec, kde vzniká nejvíc ATP.'],
    ['Kompetitivní inhibitor lze překonat:', ['zvýšením koncentrace substrátu', 'snížením koncentrace substrátu', 'zředěním enzymu', 'ničím, vazba je vždy trvalá'], 'Soutěží se substrátem o stejné aktivní místo. Když je substrátu hodně, inhibitor vytlačí.']
  ]
}
});
