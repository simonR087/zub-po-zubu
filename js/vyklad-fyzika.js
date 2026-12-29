// Výklad, Fyzika. Popis tvaru kapitoly je ve vyklad-biologie.js.
Object.assign(window.VYKLAD, {
41: [
  { n: 'Sedm jednotek, ze kterých se složí všechny', q: [1, 2], t: [
    'Základních jednotek je jen sedm: <b>metr, kilogram, sekunda, ampér, kelvin, mol, kandela</b>. Všechny ostatní jsou jejich násobky a podíly. Newton, joule ani volt mezi ně nepatří, i když zní důležitě.',
    'Odvozenou jednotku nemusíš umět nazpaměť. Vezmi vzorec a dosaď jednotky místo písmen. F = m · a dá N = kg · m · s⁻². Práce je síla krát dráha, takže J = N · m = kg · m² · s⁻². Tlak je síla na plochu, Pa = N / m² = kg · m⁻¹ · s⁻².',
    'Stejně si zkontroluješ i vzorec, u kterého si nejsi jistý. Když jednotky nesedí, vzorec je špatně. Říká se tomu <b>rozměrová zkouška</b> a v testu bez kalkulačky zachrání hodně bodů.'],
    pr: ['Nevíš, jestli je v = √(2gh), nebo v = 2gh. Rozhodni podle jednotek.', ['g · h má jednotku m/s² · m = m²/s².', 'Rychlost má m/s, tedy odmocninu z toho.', 'Číslo 2 žádnou jednotku nemá.'], 'v = √(2gh)'] },
  { n: 'Předpony', f: 'posuvka', q: [7], t: [
    'Předpona je jen zkratka za mocninu deseti. Seřaď si je na schody po třech: nano, mikro, mili, <b>nic</b>, kilo, mega, giga. Každý schod je tisíc. Centi a deci jsou mimo schody.',
    'Když převádíš na <b>menší</b> jednotku, číslo se <b>zvětší</b> (je jich potřeba víc), a naopak. Nejjistější je napsat předponu jako mocninu a exponenty sečíst.',
    'Pro zubaře jsou důležité mikrolitry a mikrometry: 1 µl = 1 mm³ a 1 ml = 1 cm³.'],
    tb: [['Předpona', 'Značka', 'Násobek'], ['giga', 'G', '10⁹'], ['mega', 'M', '10⁶'], ['kilo', 'k', '10³'], ['mili', 'm', '10⁻³'], ['mikro', 'µ', '10⁻⁶'], ['nano', 'n', '10⁻⁹'], ['piko', 'p', '10⁻¹²']] },
  { n: 'Plochy a objemy', q: [0], t: [
    'Tady vzniká nejvíc chyb. 1 m = 100 cm, ale 1 m² <b>není</b> 100 cm². Čtverec metr krát metr se dá vyskládat 100 řadami po 100 centimetrových čtverečcích, to je 10 000. Krychle má navíc 100 pater, tedy milion krychliček.',
    'Pravidlo: u plochy exponent <b>zdvojnásob</b>, u objemu <b>ztrojnásob</b>. m → mm je 10³, proto m² → mm² je 10⁶ a m³ → mm³ je 10⁹.'],
    pr: ['Kolik mm² je 10 km²?', ['km → mm je 10⁶ (kilo na metr 10³, metr na mili 10³).', 'Plocha: (10⁶)² = 10¹².', '10 · 10¹².'], '10¹³ mm²'] },
  { n: 'Složené jednotky', q: [3, 5, 6], t: [
    'Jednotku se zlomkem převáděj po částech, zvlášť nahoře a zvlášť dole. 72 km/h = 72 000 m / 3 600 s = 20 m/s. Odtud zkratka: <b>km/h děl 3,6 a máš m/s</b>, opačně násob.',
    'Hustota: 1 g/cm³ = 10⁻³ kg / 10⁻⁶ m³ = 1 000 kg/m³. Voda má 1 g/cm³, a tedy 1 000 kg/m³. To si pamatuj jako opěrný bod a hned poznáš, jestli výsledek dává smysl.',
    'Kilowatthodina je energie, ne výkon: 1 000 W po dobu 3 600 s je 3 600 000 J = 3,6 MJ.'],
    pr: ['Krev teče rychlostí 30 cm/s. Kolik je to km/h?', ['30 cm/s = 0,3 m/s.', '0,3 · 3,6.'], '1,08 km/h'] },
  { n: 'Skaláry a vektory', k: 'vektory', q: [4], t: [
    '<b>Skalár</b> stačí popsat číslem: hmotnost, čas, teplota, práce, energie, tlak, náboj. <b>Vektor</b> potřebuje i směr: síla, rychlost, zrychlení, hybnost, intenzita. Zeptej se: dává smysl otázka „kterým směrem“? U teploty ne.',
    'Tlak zní jako vektor, protože tlačí. Působí ale všemi směry stejně, takže směr nemá.',
    'Vektory se neskládají jako čísla. Dvě síly 3 N a 4 N mohou dát 7 N (stejný směr), 1 N (proti sobě) nebo cokoli mezi tím. Kolmé složíš Pythagorovou větou na 5 N. Zkus si to v kresbě.'],
    o: ['Dvě síly po 10 N svírají úhel 120°. Jaká je výslednice?', '10 N. Rovnoběžník ze dvou stejných sil pod 120° se skládá ze dvou rovnostranných trojúhelníků.'] },
  { n: 'Jak přesné je měření', t: [
    'Každé měření má chybu. <b>Absolutní chyba</b> říká, o kolik jednotek se můžeš mýlit (5,0 mm ± 0,1 mm). <b>Relativní</b> říká, jaká je to část měřené hodnoty: 0,1 / 5 = 0,02 = 2 %. Teprve relativní ukáže, jestli je měření dobré. Decimetr vedle je u výšky dveří hodně a u vzdálenosti Praha–Brno nic.',
    'Když veličiny násobíš nebo dělíš, relativní chyby se <b>sčítají</b>. Když je sčítáš, sčítají se absolutní. U druhé mocniny se relativní chyba zdvojnásobí.'],
    pr: ['Hranu krychle změříš s chybou 2 %. S jakou chybou znáš její objem?', ['V = a · a · a, násobíš třikrát.', '2 % + 2 % + 2 %.'], '6 %'] }
],
42: [
  { n: 'Rychlost a past s průměrem', q: [2], t: [
    'Rychlost je dráha ujetá za jednotku času, v = s / t. Průměrná rychlost se počítá stejně, <b>celková dráha děleno celkový čas</b>. Není to průměr rychlostí, protože pomalejším úsekem jedeš déle, a ten má proto větší váhu.',
    'Když v zadání není dráha, zvol si ji sám. Vyber takovou, která se dobře dělí oběma rychlostmi. Na výsledku se to nepozná, protože se zkrátí.',
    'Průměr obou čísel vyjde správně jen tehdy, když jedeš oběma rychlostmi <b>stejně dlouho</b>.'],
    pr: ['Auto jede tam 60 km/h a stejnou cestou zpět 30 km/h. Jaká je průměrná rychlost?', ['Zvol dráhu 60 km.', 'Tam 1 h, zpět 2 h, celkem 3 h.', 'Celkem 120 km za 3 h.'], '40 km/h. Výsledek musí být blíž té pomalejší rychlosti, to je dobrá kontrola.'] },
  { n: 'Zrychlení a co všechno je v grafu', k: 'pohyb', q: [1, 7], t: [
    'Zrychlení říká, o kolik se rychlost změní za každou sekundu. 2 m/s² znamená, že je každou sekundu o 2 m/s rychlejší. Z klidu tedy <b>v = a · t</b>.',
    'Dráhu najdeš v grafu rychlosti jako <b>plochu pod čarou</b>. U stálé rychlosti je to obdélník v · t. U rozjezdu trojúhelník se stranami t a v, tedy polovina: ½ · t · (a · t) = <b>½ · a · t²</b>. Vzorec si díky tomu odvodíš, i když ho zapomeneš. <b>Sklon</b> čáry je zrychlení.',
    'Když neznáš čas, vyřaď ho a zbude <b>v² = 2 · a · s</b>. Hodí se na brzdění, protože brzdění je rozjezd pozpátku.'],
    pr: ['Auto brzdí z 10 m/s na dráze 10 m. Jakou dráhu potřebuje z 30 m/s, když brzdí stejně?', ['Dráha s = v² / (2a) roste s druhou mocninou rychlosti.', 'Rychlost je třikrát větší, dráha 3² = 9krát.'], '90 m. Proto je v obcích padesátka.'] },
  { n: 'Volný pád', f: 'mic', q: [0, 3], t: [
    'Bez vzduchu padá všechno stejně, <b>hmotnost nehraje roli</b>. Těžší těleso je sice víc přitahováno, ale také se hůř rozbíhá, a přesně se to vyrovná. Zrychlení je g, asi 10 m/s², takže v = g · t a h = ½ · g · t².',
    'Na úvodní fotce uplyne mezi polohami míče vždy stejný čas, a přesto jsou mezery různé. Při pohybu z klidu jsou dráhy v po sobě jdoucích stejných časech v poměru <b>1 : 3 : 5 : 7</b>. Proč? Celkové dráhy rostou jako čtverce 1, 4, 9, 16 a rozdíly mezi nimi jsou lichá čísla.',
    'Dávej pozor na slova „za třetí sekundu“ (jen ta jedna) a „za tři sekundy“ (všechny dohromady).'],
    pr: ['Kámen spadne z výšky 80 m (g = 10 m/s²). Jak dlouho padá, jak rychle dopadne a jakou dráhu urazí za poslední sekundu?', ['80 = 5 · t², tedy t² = 16 a t = 4 s.', 'v = 10 · 4 = 40 m/s.', 'Za první 3 s urazí 5 · 9 = 45 m. Na poslední sekundu zbývá 80 − 45.'], '4 s, 40 m/s, 35 m'] },
  { n: 'Dva pohyby najednou', q: [6], t: [
    'Když hodíš míč vodorovně, dělá dvě věci nezávisle na sobě. <b>Vodorovně</b> letí stále stejně rychle, nic ho tím směrem netáhne. <b>Svisle</b> padá jako každé jiné těleso. Proto dopadne ve stejný okamžik jako míč, který jen pustíš.',
    'Úlohu si rozděl na dva řádky. Ze svislého spočítej čas, z vodorovného pak dálku. Čas je jediné, co mají společné.',
    'U hodu šikmo je to totéž, jen má na začátku i rychlost vzhůru. Nejdál bez odporu doletí pod úhlem 45°. V nejvyšším bodě je svislá rychlost nula, zrychlení ale ne, to je pořád g.'],
    pr: ['Z výšky 20 m hodíš kámen vodorovně rychlostí 15 m/s. Kam dopadne?', ['Svisle: 20 = 5 · t², t = 2 s.', 'Vodorovně: 15 · 2.'], '30 m daleko'] },
  { n: 'Pohyb po kružnici', q: [4, 5], t: [
    '<b>Frekvence</b> f je počet otáček za sekundu, perioda T je čas jedné otáčky, f = 1 / T. Otáčky za minutu dělíš šedesáti. Úhlová rychlost ω = 2πf, a rychlost bodu na obvodu <b>v = ω · r</b>.',
    'I když jedeš po kružnici stále stejně rychle, zrychluješ. Mění se totiž směr rychlosti. Toto <b>dostředivé zrychlení</b> míří do středu a je <b>a = v² / r</b>. Rychlost je na druhou, proto dvakrát rychlejší zatáčka potřebuje čtyřikrát větší sílu. Sílu musí něco dodat: tření pneumatik, provázek nebo gravitace.',
    'Vzorce a = v² / r a a = ω² · r si neodporují. První použij, když je stejná rychlost, druhý, když jsou stejné otáčky.'],
    pr: ['Vrtáček má průměr 2 mm a dělá 5 000 otáček za sekundu. Jakou rychlostí se pohybuje jeho okraj? (π ≈ 3,14)', ['Za jednu otáčku urazí obvod: π · 2 mm = 6,28 mm.', 'Za sekundu 5 000 · 6,28 mm = 31 400 mm.'], '31,4 m/s, víc než 110 km/h'] }
],
43: [
  { n: 'Tři Newtonovy zákony', t: [
    '<b>1. Setrvačnost.</b> Když jsou síly v rovnováze, těleso stojí, nebo jede stále stejně. K pohybu síla potřeba není, jen k jeho <b>změně</b>. Auto na dálnici stálou rychlostí má výslednici sil nulovou.',
    '<b>2. F = m · a.</b> Do vzorce patří <b>výslednice</b> všech sil. Dvojnásobná síla dá dvojnásobné zrychlení, dvojnásobná hmotnost poloviční.',
    '<b>3. Akce a reakce.</b> Síly jsou vždy dvě, stejně velké a opačné, ale působí <b>na dvě různá tělesa</b>. Proto se nevyruší. Ty tlačíš do zdi, zeď do tebe. Kůň táhne vůz stejně jako vůz koně, ale rozhoduje, čím se kdo zapře o zem.',
    'Tření F<sub>t</sub> = f · F<sub>n</sub> závisí na povrchu a na tom, jak silně jsou plochy přitlačené, ne na velikosti plochy.'],
    pr: ['Výtah o hmotnosti 500 kg zrychluje vzhůru 2 m/s². Jak velkou silou ho táhne lano? (g = 10 m/s²)', ['Výslednice: F = m · a = 500 · 2 = 1 000 N vzhůru.', 'Lano musí navíc udržet tíhu 500 · 10 = 5 000 N.'], '6 000 N'] },
  { n: 'Páka', f: 'kleste', k: 'paka', q: [0], t: [
    'Otáčivý účinek síly je <b>moment M = F · r</b>, kde r je kolmá vzdálenost od osy. Rovnováha znamená, že se momenty na obou stranách rovnají: <b>F₁ · r₁ = F₂ · r₂</b>. Kolikrát delší rameno, tolikrát menší síla.',
    'Extrakční kleště jsou dvě páky na společném čepu. Dlouhé rukojeti a krátké čelisti znamenají, že na zub působí mnohem větší síla než tvoje ruka.',
    'Zadarmo to není: konec dlouhého ramene musí urazit delší dráhu. <b>Práci páka neušetří</b>, jen ji rozloží.'],
    pr: ['Na kleště tlačíš silou 80 N ve vzdálenosti 12 cm od čepu. Čelisti jsou 2 cm od čepu. Jak silně svírají zub?', ['80 · 12 = F · 2.', 'F = 960 / 2.'], '480 N, šestkrát víc'] },
  { n: 'Práce a výkon', q: [2, 6], t: [
    'Práci koná jen ta část síly, která míří <b>ve směru pohybu</b>: W = F · s · cos α. Když je síla kolmá, cos 90° = 0 a práce je nulová, i když se nadřeš. Tíhová síla kufru míří dolů, ty jdeš vodorovně, takže práce tíhové síly je 0 J. Ze stejného důvodu nekoná práci dostředivá síla ani magnetická síla na náboj.',
    '<b>Výkon</b> je práce za čas, P = W / t. Když vyneseš nákup dvakrát rychleji, práce je stejná a výkon dvojnásobný. U jízdy stálou rychlostí se hodí tvar P = F · v.',
    '<b>Účinnost</b> je podíl toho, co jsi chtěl, a toho, co jsi zaplatil. Nikdy není nad 100 %.'],
    pr: ['Motor s příkonem 1 kW a účinností 60 % zvedá břemeno 100 kg. Jak rychle? (g = 10 m/s²)', ['Užitečný výkon: 0,6 · 1 000 = 600 W.', 'Síla: 100 · 10 = 1 000 N.', 'v = P / F = 600 / 1 000.'], '0,6 m/s'] },
  { n: 'Energie se nikam neztratí', q: [1], t: [
    'Energie je uložená práce. <b>Polohovou</b> E<sub>p</sub> = m · g · h získáš zvednutím, <b>pohybovou</b> E<sub>k</sub> = ½ · m · v² rozjezdem. Bez tření se jedna přelévá v druhou a součet se nemění.',
    'To je často nejrychlejší cesta k výsledku. Místo počítání času a zrychlení napiš, kolik energie bylo na začátku a na konci. Nahoře m · g · h, dole ½ · m · v², hmotnost se zkrátí a zbude v = √(2 · g · h).',
    'Se třením část energie skončí jako teplo. Neztratila se, jen už ji nejde využít.'],
    pr: ['Kyvadlo pustíš z výšky 0,8 m nad nejnižším bodem. Jak rychle bude dole? (g = 10 m/s²)', ['v² = 2 · 10 · 0,8 = 16.', 'Hmotnost nepotřebuješ.'], '4 m/s'] },
  { n: 'Hybnost a srážky', q: [5], t: [
    'Hybnost <b>p = m · v</b> říká, jak těžké je těleso zastavit. Při srážce působí tělesa na sebe stejnou silou stejně dlouho, takže co jedno ztratí, druhé získá. <b>Celková hybnost se zachová vždy</b>, i když se vozíky zmačkají.',
    'Pohybová energie se zachová jen při <b>pružné</b> srážce (kulečník). Při nepružné, kdy se tělesa spojí, se část změní v teplo. Proto u spojení nikdy nepočítej přes energii.',
    'Změna hybnosti je síla krát čas: F · t = Δp. Airbag a měkké boty prodlouží čas, a síla je proto menší.'],
    pr: ['Vozík 2 kg jede 3 m/s proti vozíku 1 kg, který jede 3 m/s opačně. Po srážce se spojí. Jakou rychlostí pojedou?', ['Směr doprava ber kladně, doleva záporně.', '2 · 3 + 1 · (−3) = 3.', '3 = (2 + 1) · v.'], '1 m/s ve směru těžšího vozíku'] },
  { n: 'Gravitace, pružina a napětí', q: [3, 4, 7], t: [
    'Gravitační síla <b>klesá s druhou mocninou vzdálenosti</b>. Třikrát dál znamená 9krát slabší. Vzdálenost se měří od středů, takže ve výšce rovné poloměru Země jsi od středu dvakrát dál a tíha je čtvrtinová.',
    'Pružina odporuje úměrně prodloužení: <b>F = k · y</b>. Tuhost k říká, kolik newtonů je potřeba na metr. Prodloužení proto převeď na metry.',
    '<b>Normálové napětí</b> σ = F / S je síla na plochu průřezu, jednotka je pascal. Šikovná zkratka: <b>1 N/mm² = 1 MPa</b>. Do meze pružnosti platí Hookův zákon σ = E · ε, kde ε je poměrné prodloužení.'],
    pr: ['Tyč o průřezu 2 cm² napíná síla 4 kN. Jaké je napětí?', ['2 cm² = 200 mm².', '4 000 N / 200 mm² = 20 N/mm².'], '20 MPa, bez jediné mocniny deseti'] }
],
44: [
  { n: 'Teplo není teplota', f: 'termo', q: [0], t: [
    '<b>Teplota</b> říká, jak rychle se částice v průměru pohybují. <b>Teplo</b> je energie, která přechází z teplejšího na chladnější. Jiskra má tisíc stupňů a nespálí tě, protože má nepatrnou hmotnost. Vana vlažné vody má tepla mnohem víc.',
    'Kolik energie je potřeba k ohřátí? <b>Q = m · c · Δt</b>: víc látky, větší ohřátí a látka, která se hůř ohřívá. Voda má c velmi vysoké, 4 200 J na kilogram a stupeň. Proto chladí motory a drží stálou teplotu těla.',
    'Rozdíl teplot je v kelvinech i ve stupních stejný, tady převádět nemusíš. U plynů naopak vždy.'],
    pr: ['Konvice 2 100 W ohřívá 1 l vody z 20 °C na 100 °C. Jak dlouho to trvá bez ztrát?', ['Q = 1 · 4 200 · 80 = 336 000 J.', 't = Q / P = 336 000 / 2 100.'], '160 s, asi 2,7 minuty'] },
  { n: 'Míchání teplé a studené', q: [3], t: [
    'Teplejší látka teplo odevzdá, chladnější ho přijme, a když nic neuteče, obě tepla se rovnají: m₁c₁(t₁ − t) = m₂c₂(t − t₂). To je <b>kalorimetrická rovnice</b>.',
    'Když mícháš stejnou látku, c se zkrátí a výsledek je <b>vážený průměr</b> teplot podle hmotnosti. Odhadni ho nejdřív od oka: musí ležet mezi oběma teplotami a blíž k té, které je víc.'],
    pr: ['Ocelový nástroj 0,2 kg o teplotě 130 °C ponoříš do 0,5 kg vody 20 °C. Na kolika stupních se to ustálí? (c oceli 460, vody 4 200)', ['Nástroj: 0,2 · 460 = 92 J na stupeň. Voda: 0,5 · 4 200 = 2 100 J na stupeň.', '92 · (130 − t) = 2 100 · (t − 20).', '11 960 + 42 000 = 2 192 · t.'], 'Asi 24,6 °C. Voda se skoro neohřeje, má velkou tepelnou kapacitu.'] },
  { n: 'Tání a var: energie bez ohřátí', k: 'ohrev', q: [4], t: [
    'Zahřívej led a sleduj teploměr. Teplota roste, ale na 0 °C se <b>zastaví</b>, dokud neroztaje poslední kousek. Teplo totiž v tu chvíli nezrychluje částice, ale trhá je z krystalové mřížky. Totéž při varu na 100 °C. Potřebné teplo je <b>L = m · l</b>.',
    'Var stojí mnohem víc než tání (2 260 oproti 334 kJ/kg), protože se částice musí odtrhnout úplně. Odpařování potu proto dobře chladí. A pára spálí hůř než stejně horká voda: než zkapalní, odevzdá všechno skupenské teplo.',
    'Voda vře, když se tlak její páry vyrovná okolnímu tlaku. Na horách je tlak menší, vře tedy <b>pod 100 °C</b>. V autoklávu, kde zubař sterilizuje nástroje, je tlak vyšší a voda vře až při 121 až 134 °C.'],
    pr: ['Kolik tepla změní 1 kg ledu o teplotě 0 °C na vodu 20 °C?', ['Tání: 1 · 334 = 334 kJ.', 'Ohřátí: 1 · 4,2 · 20 = 84 kJ.', 'Součet obou kroků.'], '418 kJ. Tání spotřebovalo čtyřikrát víc než ohřátí.'] },
  { n: 'Jedna rovnice na všechny plyny', q: [1, 7], t: [
    'Tlak plynu jsou nárazy molekul do stěn. Zmenši nádobu a narážejí častěji. Zahřej ho a narážejí silněji a častěji. Přidej molekuly a narážejí ve větším počtu. Všechno je v rovnici <b>p · V = n · R · T</b>.',
    'V úlohách se obvykle jedna veličina nemění, a tak ji škrtni. Zbytek dej do poměru: p₁V₁ / T₁ = p₂V₂ / T₂. <b>Teplota musí být v kelvinech</b>, protože jen tam nula opravdu znamená nulový pohyb. Z 27 °C na 327 °C to není dvanáctkrát, ale z 300 K na 600 K, tedy dvakrát.'],
    tb: [['Děj', 'Stálé', 'Platí'], ['izotermický', 'teplota', 'p · V = konst.'], ['izobarický', 'tlak', 'V / T = konst.'], ['izochorický', 'objem', 'p / T = konst.'], ['adiabatický', 'nic, ale Q = 0', 'rychlý děj, izolace']],
    pr: ['Pneumatika má při 7 °C tlak 280 kPa. Jízdou se zahřeje na 27 °C. Jaký má tlak? (objem se nemění)', ['7 °C = 280 K, 27 °C = 300 K.', 'p₂ = 280 · 300 / 280.'], '300 kPa'] },
  { n: 'Vnitřní energie, teplo a práce', q: [2, 6], t: [
    'Vnitřní energie je součet pohybu všech částic. U <b>ideálního plynu závisí jen na teplotě</b>. Změnit ji umíš dvěma způsoby: dodat teplo, nebo plyn stlačit, tedy vykonat práci. <b>ΔU = W + Q</b>.',
    '<b>Izotermicky</b> (pomalu, ve styku s okolím): teplota stálá, ΔU = 0. Všechno, co stlačením vložíš, odejde jako teplo. <b>Adiabaticky</b> (rychle nebo v izolaci): Q = 0. Práce zůstane uvnitř a plyn se <b>zahřeje</b>. Znáš to z pumpičky na kolo, dieselový motor tím zapaluje naftu. Při prudkém rozpínání se plyn naopak ochladí.',
    '<b>Izochoricky</b> se objem nemění, práce je nula a všechno teplo jde do vnitřní energie.'],
    o: ['Plyn přijal 500 J tepla a rozpínáním vykonal práci 200 J. Jak se změnila jeho vnitřní energie?', 'Vzrostla o 300 J. Práci plyn vykonal, takže o ni přišel: 500 − 200.'] },
  { n: 'Proč nejde vyrobit stoprocentní motor', q: [5], t: [
    'Teplo samo přechází jen z teplého na studené. Motor se do toho proudu postaví a část energie odebere jako práci, zbytek ale musí pustit do chladiče. Když by chladič nebyl, neměl by kam proudit.',
    'Nejlepší možný stroj (Carnotův) má účinnost <b>η = (T₁ − T₂) / T₁</b>, teploty v kelvinech. 100 % by vyšlo, jen kdyby chladič měl 0 K, a toho dosáhnout nejde.',
    'Roztažnost: látky se ohřátím zvětšují, <b>Δl = l₀ · α · Δt</b>. Voda je výjimka a nejhustší je při 4 °C. Proto rybník zamrzá shora a na dně zůstává voda, ve které ryby přežijí.'],
    pr: ['Parní turbína pracuje s párou 527 °C a chladičem 27 °C. Jaká je nejvyšší možná účinnost?', ['T₁ = 800 K, T₂ = 300 K.', '(800 − 300) / 800.'], '62,5 %. Kdo dosadí stupně Celsia, dostane nesmyslných 95 %.'] }
],
45: [
  { n: 'Tlak: síla na kousek plochy', f: 'tonometr', q: [1, 6], t: [
    'Stejná síla udělá na malé ploše velký tlak: <b>p = F / S</b>. Proto je jehla ostrá a lyže široké.',
    'V kapalině tlačí všechno, co je nad tebou. Sloupec o výšce h má tlak <b>p = h · ρ · g</b>. Tvar nádoby ani množství vody nerozhoduje, jen <b>hloubka</b>. V úzké trubici i v jezeře je v 5 m stejně.',
    'Otázka na „hydrostatický tlak“ myslí jen vodu. „Celkový tlak“ má navíc atmosférický, asi 100 kPa. Deset metrů vody přidá další jednu atmosféru.',
    'Krevní tlak se měří výškou rtuti, protože rtuť je těžká a trubice může být krátká. 760 mm Hg odpovídá 101 kPa, takže <b>1 mm Hg ≈ 133 Pa</b>.'],
    pr: ['O kolik je v noze vyšší tlak krve než v srdci, když je noha o 1,2 m níž? (ρ ≈ 1 000 kg/m³, g = 10 m/s²)', ['p = 1,2 · 1 000 · 10 = 12 000 Pa.', '12 000 / 133.'], '12 kPa, asi 90 mm Hg. Proto se tlak měří na paži ve výšce srdce.'] },
  { n: 'Pascal: křeslo a brzdy', f: 'kreslo', k: 'hydraulika', q: [0], t: [
    'Kapalina se nedá stlačit. Když na ni někde zatlačíš, tlak se přenese <b>všude stejně</b>. Na malém pístu proto uděláš malou silou určitý tlak a stejný tlak na velkém pístu dá velkou sílu: <b>F₁ / S₁ = F₂ / S₂</b>.',
    'Zase platí, že práce se neušetří. Velký píst se posune o tolikrát méně, o kolik je větší. Při poměru ploch 1 : 40 musíš malým pístem zatlačit o 40 cm, aby se křeslo zvedlo o 1 cm. Proto se pumpuje opakovaně.'],
    pr: ['Průměr velkého pístu je pětkrát větší než malého. Kolikrát větší silou zvedá?', ['Plocha roste s druhou mocninou průměru: 5² = 25.'], '25krát. Zadání s průměrem místo plochy je oblíbená past.'] },
  { n: 'Archimédes: proč něco plave', q: [2, 5], t: [
    'Dole je v kapalině větší tlak než nahoře, a proto těleso tlačí nahoru. Vztlak je přesně tak velký, jako kolik váží <b>kapalina, kterou těleso vytlačilo</b>: F = V · ρ<sub>kapaliny</sub> · g. V je jen ponořená část.',
    'Těleso s menší hustotou než kapalina vyplave a ponoří se jen tak hluboko, aby se vztlak a tíha vyrovnaly. Ponořená část objemu je potom <b>ρ<sub>tělesa</sub> / ρ<sub>kapaliny</sub></b>. Led má hustotu asi 0,9 vody, proto je z kry pod hladinou devět desetin.',
    'Čti, na co se ptají: jaká část je ponořená, nebo jaká vyčnívá.'],
    pr: ['Kovový předmět váží na vzduchu 5 N, ve vodě 4 N. Jakou má hustotu?', ['Vztlak je 5 − 4 = 1 N.', 'Stejný objem vody tedy váží 1 N, předmět 5 N.', 'Je pětkrát hustší než voda.'], '5 000 kg/m³. Tak se dá poznat pravost zlata.'] },
  { n: 'Proudění: v užším rychleji', q: [3, 4], t: [
    'Kolik kapaliny do trubky vteče, tolik musí vytéct. V užším místě proto musí téct rychleji: <b>S₁ · v₁ = S₂ · v₂</b>. Pozor na průměr. Průřez závisí na jeho druhé mocnině, takže poloviční průměr znamená čtvrtinový průřez a <b>čtyřikrát</b> vyšší rychlost.',
    'Kde kapalina zrychlila, tam ji něco muselo urychlit, vyšší tlak za ní. V rychlejším místě je tedy <b>tlak nižší</b> (Bernoulli). Je to proti očekávání, a proto se na to testy ptají. Takhle nasává odsávačka slin připojená k proudu vody.',
    'Skutečná kapalina je lepkavá. Průtok úzkou trubicí závisí na <b>čtvrté mocnině</b> poloměru (Poiseuille). Když se tepna zúží na polovinu, proteče při stejném tlaku jen šestnáctina.'],
    pr: ['Aortou o průřezu 4 cm² teče krev 30 cm/s. Všechny vlásečnice mají dohromady 4 000 cm². Jak rychle teče v nich?', ['4 · 30 = 4 000 · v.', 'v = 120 / 4 000.'], '0,03 cm/s, tedy 0,3 mm/s'] },
  { n: 'Povrch jako blanka', q: [7], t: [
    'Molekulu uvnitř kapaliny táhnou sousedky na všechny strany. Molekulu na povrchu táhnou jen dolů a do stran. Povrch se proto snaží být co nejmenší a chová se jako napnutá blanka. Kapka je kulatá, protože koule má nejmenší povrch. Jehla na hladině blanku prohne, ale neprotrhne.',
    '<b>Povrchové napětí</b> σ = F / l. Tlak uvnitř kapky je větší o 2σ / r, v bublině o 4σ / r, protože má povrchy dva. <b>Menší bublina má větší tlak.</b> Malé plicní sklípky by se proto vyfoukly do velkých, kdyby napětí nesnižoval surfaktant.',
    'V tenké trubičce voda sama vystoupí (kapilarita). Tak nasaje krev papírový čep i zkumavka na kapku z prstu.'],
    o: ['Proč se mýdlem lépe myje?', 'Saponát sníží povrchové napětí vody, ta se dostane do záhybů a obalí mastnotu.'] }
],
46: [
  { n: 'Co má každá vlna', q: [2, 5], t: [
    '<b>Frekvence</b> f je počet kmitů za sekundu, <b>vlnová délka</b> λ vzdálenost dvou hřebenů. Za jednu sekundu vznikne f vln a každá je dlouhá λ, takže vlnění urazí <b>v = λ · f</b>.',
    'Kdo co určuje? Frekvenci dává <b>zdroj</b> a nikdo po cestě ji nezmění. Rychlost určuje <b>prostředí</b>. Vlnová délka se přizpůsobí. Když světlo vstoupí do skla, zpomalí se a zkrátí, ale barvu, tedy frekvenci, si nechá.',
    '<b>Zvuk</b> je podélné vlnění částic, a proto ve vakuu není. V pevných látkách je nejrychlejší, ve vzduchu asi 340 m/s. <b>Světlo</b> je příčné elektromagnetické vlnění a látku nepotřebuje.'],
    pr: ['Blesk vidíš hned, hrom slyšíš za 6 s. Jak daleko udeřilo?', ['Světlo dorazí prakticky okamžitě.', 's = 340 · 6 = 2 040 m.'], 'Asi 2 km. Zkratka: sekundy děl třemi a máš kilometry.'] },
  { n: 'Lom a úplný odraz', k: 'lom', q: [3, 4], t: [
    '<b>Index lomu n = c / v</b> říká, kolikrát je světlo v látce pomalejší než ve vakuu. Voda má 1,33, sklo asi 1,5, sklovina 1,6.',
    'Představ si auto, které najíždí šikmo ze silnice do písku. Kolo, které vjede první, se zpomalí a auto se stočí. Světlo se stejně láme <b>ke kolmici</b>, když vstupuje do hustšího prostředí, a <b>od kolmice</b>, když z něj vystupuje. Přesně: n₁ · sin α = n₂ · sin β.',
    'Při cestě z hustšího do řidšího se paprsek od kolmice odklání víc a víc, až by měl jet podél hladiny. Za tímto <b>mezním úhlem</b> už nevyjde a všechno se odrazí. Odrážet se takhle může <b>jen z hustšího do řidšího</b>. Tak vede světlo optické vlákno i nástavec polymerační lampy.'],
    pr: ['Jaký je mezní úhel pro sklo s n = 2 na rozhraní se vzduchem?', ['Na mezi je lomený paprsek podél rozhraní: sin β = 1.', '2 · sin α = 1, tedy sin α = 0,5.'], '30°'] },
  { n: 'Čočky', k: 'cocka', q: [0, 1], t: [
    '<b>Spojka</b> soustředí rovnoběžné paprsky do ohniska ve vzdálenosti f. <b>Mohutnost φ = 1 / f</b> v dioptriích, f v <b>metrech</b>. Plus je spojka, minus rozptylka. Silná čočka má krátké f.',
    'Obraz nakreslíš dvěma paprsky: jeden rovnoběžně s osou se láme do ohniska, druhý jde středem rovně. Kde se protnou, je obraz. Počítá se <b>1/a + 1/a′ = 1/f</b>. Když a′ vyjde kladné, obraz je skutečný (dá se zachytit na papír) a převrácený. Záporné znamená zdánlivý a přímý, vidíš ho jen skrz čočku.',
    'Pohybuj předmětem v kresbě a všímej si dvou hranic: 2f (stejně velký) a f (přepne se v lupu).'],
    pr: ['Předmět je 10 cm před spojkou s f = 15 cm. Jaký vznikne obraz?', ['1/a′ = 1/15 − 1/10 = 2/30 − 3/30 = −1/30.', 'a′ = −30 cm, obraz je zdánlivý.', 'Zvětšení Z = −a′/a = 30 / 10.'], 'Přímý, zdánlivý, třikrát zvětšený'] },
  { n: 'Zrcadla', f: 'zrcatko', q: [6], t: [
    '<b>Rovinné</b> zrcadlo ukáže obraz stejně velký, stejně daleko za zrcadlem. <b>Vypuklé</b> vždy zmenší, ale zabere víc prostoru, proto je v autě a v zatáčkách.',
    '<b>Duté</b> umí obojí a záleží na vzdálenosti. Dál než ohnisko dá obraz převrácený. <b>Blíž než ohnisko</b> dá zdánlivý, přímý a <b>zvětšený</b>. Takhle se používá zrcátko u zubaře i kosmetické zrcadlo. Je to jako spojka v roli lupy. Ohnisko je v polovině poloměru křivosti, f = r / 2.',
    'Ordinace používá i rovinné zrcátko s odrazivou vrstvou na povrchu, aby obraz nebyl dvojitý.'],
    o: ['Podívej se do čisté lžíce z obou stran. Co uvidíš?', 'Vydutá strana tě ukáže vzhůru nohama, protože jsi dál než ohnisko. Vypuklá přímo a zmenšeně.'] },
  { n: 'Barvy a energie světla', f: 'hranol', q: [7], t: [
    'Viditelné světlo je jen úzký proužek mezi 390 a 760 nm. <b>Fialová má nejkratší vlnu, červená nejdelší.</b> Sklo láme fialovou nejvíc, protože v něm jde nejpomaleji, a hranol proto barvy rozloží.',
    'Světlo se předává po balíčcích, fotonech, a každý má energii <b>E = h · f = h · c / λ</b>. Kratší vlna znamená víc energie. Proto se od UV spálíš a od rádia ne. Polymerační lampa svítí modře (kolem 470 nm), aby měl foton dost energie na spuštění reakce ve výplni. Červené světlo by ji nespustilo, i kdyby bylo silnější.'],
    tb: [['Záření, energie roste dolů', 'Vlnová délka'], ['rádiové', 'nad 1 m'], ['mikrovlny', '1 mm až 1 m'], ['infračervené', '760 nm až 1 mm'], ['viditelné', '390 až 760 nm'], ['ultrafialové', '10 až 390 nm'], ['rentgenové', '10 pm až 10 nm'], ['gama', 'pod 10 pm']] },
  { n: 'Hlasitost v decibelech', t: [
    'Ucho zvládne zvuky, které se intenzitou liší bilionkrát. Proto se používá stupnice, která počítá nuly, podobně jako pH. <b>Každých 10 dB navíc je desetkrát větší intenzita.</b> 20 dB je stokrát, 30 dB tisíckrát. Dvojnásobná intenzita přidá jen 3 dB.',
    'Slyšíme od 16 Hz do 20 kHz. Nad tím je <b>ultrazvuk</b>. Zubař jím odstraňuje zubní kámen, porodník vidí dítě. Pod tím je infrazvuk.',
    'Když se zdroj blíží, vlny se před ním mačkají a slyšíš vyšší tón. To je <b>Dopplerův jev</b>, měří se jím i rychlost krve v cévě.'],
    pr: ['Jedna vrtačka má hladinu 70 dB. Kolik decibelů mají dvě stejné?', ['Intenzita se zdvojnásobí, to je +3 dB.', 'Hladiny se nesčítají, 140 dB má tryskové letadlo při startu.'], '73 dB'] }
],
47: [
  { n: 'Náboj a jeho pole', f: 'blesk', q: [7], t: [
    'Stejné náboje se odpuzují, opačné přitahují. Síla je <b>F = k · Q₁ · Q₂ / r²</b>, má tedy stejný tvar jako gravitace. Dvakrát dál, čtyřikrát slabší. <b>Intenzita</b> E je síla na jednotkový náboj, je to vektor. <b>Potenciál</b> φ je energie na jednotkový náboj, je to skalár, něco jako nadmořská výška. <b>Napětí</b> je rozdíl potenciálů.',
    'V kovu se elektrony volně pohybují. Když kouli nabiješ, odpudí se co nejdál od sebe, tedy na <b>povrch</b>. Uvnitř nezůstane pole, intenzita je nula. Kdyby nebyla, elektrony by se ještě hýbaly. Nulová intenzita znamená, že potenciál se nemění. Je tedy uvnitř <b>stálý</b>, ale ne nulový. Je to rovina na kopci: nikam se nekutálíš, a přesto jsi vysoko.',
    'Proto jsi za bouřky v autě v bezpečí.'],
    o: ['Dva náboje přiblížíš na třetinu vzdálenosti. Co se stane se silou?', 'Vzroste devětkrát.'] },
  { n: 'Proud, napětí, odpor', k: 'ohm', q: [1, 5], t: [
    'Představ si vodu v trubce. <b>Napětí</b> je rozdíl výšek, který vodu žene. <b>Proud</b> je, kolik jí proteče za sekundu (I = Q / t). <b>Odpor</b> je, jak úzká a drsná trubka je. Víc napětí víc proudu, víc odporu míň proudu: <b>I = U / R</b>.',
    'Odpor drátu je <b>R = ρ · l / S</b>. Dlouhý drát klade větší odpor, tlustý menší. Když drát protáhneš na dvojnásobek, objem se nezmění, takže zároveň <b>zeslábne</b> na polovinu průřezu. Obojí odpor zdvojnásobí, dohromady 4krát.',
    'Kovu odpor s teplotou roste, protože kmitající ionty elektronům víc překážejí. V polovodiči teplo elektrony uvolní, a odpor proto klesá.'],
    pr: ['Baterie 12 V s vnitřním odporem 0,5 Ω napájí spotřebič 5,5 Ω. Jaký teče proud a jaké napětí je na spotřebiči?', ['Odpory jsou za sebou: 5,5 + 0,5 = 6 Ω.', 'I = 12 / 6 = 2 A.', 'U = 2 · 5,5.'], '2 A a 11 V. Jeden volt se ztratil v baterii.'] },
  { n: 'Za sebou, nebo vedle sebe', q: [0], t: [
    '<b>Sériově</b> má proud jedinou cestu, a proto je všude <b>stejný</b>. Napětí se rozdělí podle odporů a odpory se sčítají. <b>Paralelně</b> má proud víc cest, na všech je <b>stejné napětí</b> a proudy se sečtou. Víc cest znamená, že se teče snáz, takže celkový odpor je <b>menší než nejmenší z nich</b>. To je rychlá kontrola výsledku.',
    'Pro dva paralelní rezistory stačí <b>R = R₁ · R₂ / (R₁ + R₂)</b>, součin děleno součet. Pro n stejných je to R / n.',
    'Ampérmetr měří proud, který jím projde, musí být tedy v cestě (sériově) a mít malý odpor. Voltmetr porovnává dvě místa, připojuje se vedle a má velký odpor, aby nic neodváděl.'],
    pr: ['K rezistoru 4 Ω jsou do série připojené dva paralelní, 6 Ω a 3 Ω. Celek je na 12 V. Jaký teče proud?', ['Paralelní dvojice: 6 · 3 / 9 = 2 Ω.', 'Celkem 4 + 2 = 6 Ω.', 'I = 12 / 6.'], '2 A'] },
  { n: 'Výkon a energie', q: [2], t: [
    'Výkon je <b>P = U · I</b>. Dosazením Ohmova zákona dostaneš dva další tvary: <b>P = U² / R</b> a <b>P = I² · R</b>. Vyber ten, ve kterém je veličina, která se <b>nemění</b>. V zásuvce je stálé napětí, použij U² / R: menší odpor znamená větší výkon. V sérii je stálý proud, použij I² · R: víc topí ten větší odpor.',
    'Když zdvojnásobíš napětí na stejném rezistoru, zdvojnásobí se i proud, a výkon je proto čtyřnásobný.',
    'Energie W = P · t. Za kilowatthodinu platíš, je to 1 kW po dobu jedné hodiny.'],
    pr: ['Žárovka 60 W na 230 V je omylem zapojená na 115 V. Jaký bude mít výkon, když se odpor nezmění?', ['Napětí je poloviční.', 'P = U² / R, výkon klesne na (1/2)² = 1/4.'], '15 W'] },
  { n: 'Kondenzátor', q: [4], t: [
    'Kondenzátor jsou dvě desky proti sobě, které si drží opačné náboje. <b>Kapacita C = Q / U</b> říká, kolik náboje se vejde na jeden volt. Větší desky blíž u sebe ho pojmou víc: C = ε · S / d.',
    'Paralelně zapojené desky jsou jako jedna větší, kapacity se <b>sčítají</b>. Sériově je to, jako by se zvětšila mezera, a kapacita <b>klesne</b>. Je to přesně obráceně než u rezistorů, stačí si tedy pamatovat jedno.',
    'Uložená energie je ½ · C · U². Defibrilátor ji nashromáždí za několik sekund a vybije za pár milisekund.'],
    pr: ['Kondenzátory 3 µF a 6 µF jsou v sérii. Jaká je celková kapacita?', ['Součin děleno součet, jako u paralelních rezistorů.', '3 · 6 / 9.'], '2 µF'] },
  { n: 'Magnetické pole a síla', f: 'magnet', q: [3], t: [
    'Magnetické pole vytváří pohybující se náboj, tedy proud. V trvalém magnetu jsou to elektrony v atomech. Čáry vystupují ze severního pólu a vstupují do jižního, na fotce je kreslí piliny. Jsou vždy uzavřené, pól nelze oddělit, z rozříznutého magnetu jsou dva celé.',
    'Na vodič s proudem v poli působí <b>F = B · I · l · sin α</b>, nejvíc, když je kolmo. Rovnoběžně s čarami je síla nula. Směr ukáže <b>levá ruka</b>: čáry vstupují do dlaně, prsty ukazují směr proudu, palec sílu.',
    'Na jednotlivý náboj působí F = B · Q · v. Síla je vždy kolmá k rychlosti, a proto náboj jen <b>zatáčí</b>, po kružnici, ale nezrychlí ho. Na nehybný náboj magnetické pole nepůsobí vůbec.'],
    pr: ['Vodič dlouhý 50 cm je kolmo v poli 0,2 T a teče jím 4 A. Jaká síla na něj působí?', ['l = 0,5 m.', 'F = 0,2 · 4 · 0,5.'], '0,4 N'] },
  { n: 'Indukce a transformátor', q: [6], t: [
    'Když se magnetický tok cívkou <b>mění</b>, vznikne v ní napětí. Stačí magnetem hýbat, stojící magnet nedělá nic. <b>U = −ΔΦ / Δt</b>, tedy čím rychlejší změna, tím větší napětí. Minus je Lenzovo pravidlo: vzniklý proud se změně brání.',
    'Transformátor má dvě cívky na společném jádru. Střídavý proud v první mění pole a to v druhé vyrobí napětí. Napětí se dělí podle závitů: <b>U₂ / U₁ = N₂ / N₁</b>. Výkon se zachová, takže kolikrát se napětí zmenší, tolikrát proud vzroste. Se stejnosměrným proudem nefunguje, pole se nemění.',
    'V zásuvce je efektivní napětí 230 V, tedy takové, které topí stejně jako stejnosměrné. Na vrcholu je to 230 · √2 ≈ 325 V.'],
    pr: ['Elektřina se vede na dálku při vysokém napětí. Kolikrát klesnou ztráty v drátech, když napětí zvýšíš desetkrát?', ['Stejný výkon P = U · I, takže proud klesne desetkrát.', 'Ztráty jsou I² · R, klesnou 10².'], 'Stokrát'] }
],
48: [
  { n: 'Co na snímku vidíš a proč', f: 'panorama', q: [5], t: [
    'Rentgenový snímek je <b>stín</b>. Kde záření projde, je snímek tmavý, kde ho něco pohltí, zůstane světlý. Pohlcování roste s tloušťkou, hustotou a hlavně s <b>protonovým číslem</b>, přibližně s jeho třetí mocninou.',
    'Měkké tkáně jsou z vodíku, uhlíku a kyslíku (Z do 8) a skoro je nevidíš. Zub a kost obsahují vápník (Z = 20) a fosfor (15), jsou světlé. Amalgám má rtuť (80) a stříbro (47) a je úplně bílý, stejně jako zlato.',
    'Kaz je naopak <b>tmavý</b>, protože tam minerály chybí. Tmavá je i dřeň uvnitř zubu. Proto zubař na snímku pozná kaz, který okem mezi zuby nevidí.'],
    o: ['Pacientovi před vyšetřením střeva podají baryum. Proč?', 'Střevo je měkké a splývá s okolím. Baryum má Z = 56, záření pohltí a střevo se vykreslí bíle.'] },
  { n: 'Jak pracuje rentgenka', f: 'opg', q: [3, 4], t: [
    'Rozžhavená katoda uvolní elektrony a vysoké napětí je prudce urychlí. Narazí do <b>anody</b> z wolframu a u jejích jader se zabrzdí. Ztracená energie se vyzáří jako <b>brzdné záření</b> se spojitým spektrem. Někdy elektron vyrazí jiný elektron z vnitřní vrstvy wolframu, na jeho místo spadne vyšší a vznikne <b>charakteristické záření</b> s přesnými energiemi. Asi 99 % energie je jen teplo, proto se anoda otáčí a chladí.',
    'Foton nemůže mít víc energie, než měl elektron: h · f ≤ e · U. Odtud nejkratší vlnová délka <b>λ = h · c / (e · U)</b>. Vyšší napětí dá kratší vlnu a <b>pronikavější</b> záření. Vyšší proud dá jen víc fotonů stejného druhu.',
    'S radioaktivitou to nemá nic společného. Vypneš proud a záření zmizí, pacient ani přístroj nezáří dál.'],
    pr: ['Jaká je nejkratší vlnová délka při napětí 62 kV? (h · c ≈ 1 240 eV · nm)', ['Elektron získá energii 62 000 eV.', 'λ = 1 240 / 62 000 = 0,02 nm.'], '0,02 nm, tedy 20 pm'] },
  { n: 'Tři druhy přeměn', q: [1, 2], t: [
    'Velké jádro drží pohromadě s obtížemi, protože se protony odpuzují. Když je nestálé, přemění se. U rovnice hlídej jediné: <b>součet nahoře (A) i dole (Z) musí být na obou stranách stejný</b>.',
    'Při <b>β⁻</b> se neutron změní na proton a vyletí elektron. Protonů je o jeden víc, takže Z vzroste, nukleonů je stejně. Elektron tedy nepřišel z obalu, vznikl v jádře. Při <b>β⁺</b> je to obráceně, vyletí pozitron. Toho využívá vyšetření PET.'],
    tb: [['Záření', 'Co to je', 'A', 'Z', 'Zastaví'], ['α', 'jádro ⁴₂He', '−4', '−2', 'papír'], ['β⁻', 'elektron', '0', '+1', 'hliníkový plech'], ['γ', 'foton', '0', '0', 'jen zeslabí olovo']],
    pr: ['²³⁸₉₂U se přemění jednou α a dvakrát β⁻. Co vznikne?', ['α: A = 234, Z = 90.', 'Dvakrát β⁻: A zůstane 234, Z = 92.'], '²³⁴₉₂U, jiný izotop stejného prvku'] },
  { n: 'Poločas', k: 'polocas', q: [0], t: [
    'Kdy se přemění jedno konkrétní jádro, předpovědět nelze. Z obrovského počtu jich ale za <b>poločas</b> zmizí vždycky polovina. Za další poločas polovina zbytku, ne zbytek celý. Zbývá tedy 1/2, 1/4, 1/8, 1/16…',
    'Postup v testu: převeď procenta na zlomek a zjisti, kolikrát se půlilo. 12,5 % je 1/8, to jsou tři půlení. Pozor, jestli se píše, kolik <b>zbývá</b>, nebo kolik se <b>přeměnilo</b>.',
    'Poločas nezmění teplota, tlak ani chemická vazba, protože ty se týkají obalu, ne jádra.'],
    pr: ['Radionuklid má poločas 6 h. Kolik procent se přemění za den?', ['24 / 6 = 4 poločasy.', 'Zbývá 1/16 = 6,25 %.', 'Přeměnilo se 100 − 6,25.'], '93,75 %. Takový poločas má technecium 99m, nejpoužívanější v nemocnicích.'] },
  { n: 'Fotoelektrický jev', q: [6], t: [
    'Světlo dopadá na kov a vyráží z něj elektrony. Zvláštní je, že slabé fialové je vyrazí a silné červené ne. Vysvětlil to Einstein: jeden elektron vždy pohltí <b>jeden foton</b>. Buď má foton energie dost, nebo ne.',
    'Část energie padne na vytržení, to je <b>výstupní práce</b> W<sub>v</sub>, zbytek je pohybová energie: <b>h · f = W<sub>v</sub> + E<sub>k</sub></b>. Představ si automat na jízdenky: jízdenka stojí 2,3, vhodíš 3,1, vrátí ti 0,8. Drobné od jiných lidí se nesčítají.',
    '<b>Frekvence</b> tedy určuje energii elektronů, <b>intenzita</b> jejich počet.'],
    pr: ['Kov má výstupní práci 3,1 eV. Vyrazí z něj elektrony světlo o vlnové délce 500 nm? (h · c ≈ 1 240 eV · nm)', ['Foton má 1 240 / 500 = 2,48 eV.', '2,48 je méně než 3,1.'], 'Ne, ani když světlo zesílíš. Potřebuješ nejvýš 400 nm.'] },
  { n: 'Které záření škodí', f: 'ruka', q: [7], t: [
    '<b>Ionizující</b> záření má tolik energie, že vyráží elektrony z atomů, a může tak poškodit DNA. Patří sem rentgen, CT, γ, α a β. <b>Neionizující</b> je viditelné světlo, infračervené, mikrovlny a rádiové vlny. Magnetická rezonance používá pole a rádiové vlny, ultrazvuk je mechanické vlnění.',
    'Poškozují se hlavně buňky, které se rychle dělí: dřeň, střevo, zárodek. Na stejném principu se nádory ozařují.',
    'Efektivní dávka se udává v sievertech. Snímek jednoho zubu je asi 0,005 mSv, celý chrup kolem 0,02 mSv, z přírody dostaneš přibližně 3 mSv za rok. Chráníš se třemi věcmi: <b>časem, vzdáleností a stíněním</b>. Vzdálenost je nejsilnější, protože intenzita klesá s její druhou mocninou.',
    'Jádro drží pohromadě <b>vazebná energie</b> E = Δm · c². Uvolní se při štěpení těžkých jader i při slučování lehkých, nejpevnější jádra má okolí železa.'],
    o: ['Proč zubař při snímkování odchází za dveře, když ty zůstáváš?', 'Tobě snímek pomůže a máš ho jednou za čas. On by tam stál mnohokrát denně a dávky by se sčítaly.'] }
]
});
