// Fyzika: zuby 41–48. Počítá se s g = 10 m/s², pokud není řečeno jinak.
// První odpověď je vždy správná, aplikace je při zobrazení zamíchá.
Object.assign(LEKCE, {
41: {
  n: 'Jednotky a měření',
  uvod: 'Převody jsou nejlevnější body v celém testu. Vždy převeď na základní jednotky dřív, než dosadíš.',
  umet: [
    'Základní jednotky SI: <b>m, kg, s, A, K, mol, cd</b>. Vše ostatní je odvozené.',
    'Předpony: n 10⁻⁹, µ 10⁻⁶, m 10⁻³, c 10⁻², k 10³, M 10⁶, G 10⁹.',
    'Plochy a objemy: 1 m² = 10⁴ cm² = 10⁶ mm², 1 m³ = 10³ l = 10⁶ cm³.',
    'Rozměry: N = kg·m·s⁻², J = kg·m²·s⁻², W = kg·m²·s⁻³, <b>Pa = kg·m⁻¹·s⁻²</b>, V = J/C.',
    '1 m/s = <b>3,6 km/h</b>, 1 kWh = 3,6 MJ, 1 eV = 1,6 · 10⁻¹⁹ J, T [K] = t [°C] + 273,15.',
    'Vektory: síla, rychlost, zrychlení, hybnost, intenzita. Skaláry: práce, energie, tlak, teplota, potenciál, náboj.'
  ],
  chytak: [
    'Kilogram je jediná základní jednotka s předponou.',
    'Litr, minuta, tuna ani elektronvolt nejsou jednotky SI, jen se s nimi smějí používat.',
    'Relativní chyba je podíl absolutní chyby a hodnoty. 0,1 mm z 5 mm jsou 2 %.'
  ],
  ord: 'Hloubka dásňového žlábku se měří sondou s milimetrovou stupnicí. Zdravý má asi 1–3 mm, hlubší kapsy ukazují na parodontitidu.',
  q: [
    ['10 km² se rovná:', ['10¹³ mm²', '10¹⁰ mm²', '10⁷ cm²', '10⁴ m²'], '1 km² = 10⁶ m² a 1 m² = 10⁶ mm², tedy 10 · 10⁶ · 10⁶ = 10¹³ mm².'],
    ['Která z jednotek je základní jednotkou SI?', ['Ampér', 'Volt', 'Coulomb', 'Newton'], 'Coulomb je A·s, volt J/C a newton kg·m·s⁻².'],
    ['Pascal vyjádřený v základních jednotkách je:', ['kg·m⁻¹·s⁻²', 'kg·m·s⁻²', 'kg·m²·s⁻²', 'kg·m⁻²·s⁻¹'], 'Pa = N/m² = kg·m·s⁻² / m² = kg·m⁻¹·s⁻².'],
    ['Rychlost 72 km/h je:', ['20 m/s', '7,2 m/s', '25,9 m/s', '259 m/s'], '72 / 3,6 = 20 m/s.'],
    ['Které veličiny jsou všechny skalární?', ['Práce, tlak, teplota', 'Síla, práce, energie', 'Rychlost, čas, dráha', 'Hybnost, hmotnost, objem'], 'Síla, rychlost a hybnost mají směr, jsou to vektory.'],
    ['Hustota 1,2 g/cm³ odpovídá:', ['1 200 kg/m³', '12 kg/m³', '120 kg/m³', '0,0012 kg/m³'], '1 g/cm³ = 1 000 kg/m³.'],
    ['Energie 2 kWh je:', ['7,2 MJ', '7,2 kJ', '2 MJ', '0,72 MJ'], '2 000 W · 3 600 s = 7 200 000 J.'],
    ['Objem 250 µl je:', ['0,25 cm³', '2,5 cm³', '25 mm³', '0,025 l'], '250 · 10⁻⁶ l = 0,25 ml = 0,25 cm³ = 250 mm³.']
  ]
},
42: {
  n: 'Pohyb',
  kresba: 'pohyb',
  uvod: 'Na snímku se zábleskem je vidět, jak míček nahoře zpomaluje a dole zrychluje. Stejné poměry najdeš i v grafu.',
  umet: [
    'Rovnoměrný: s = v·t. Rovnoměrně zrychlený z klidu: <b>v = a·t, s = ½·a·t²</b>, také v² = 2·a·s.',
    'V grafu <b>v(t)</b> je dráha plocha pod křivkou a zrychlení je sklon.',
    'Volný pád: v = g·t, h = ½·g·t². Doba pádu <b>nezávisí na hmotnosti</b>.',
    'Průměrná rychlost je <b>celková dráha / celkový čas</b>, ne průměr rychlostí.',
    'Kružnice: v = ω·r, ω = 2π/T, dostředivé zrychlení <b>a = v²/r = ω²·r</b>.',
    'Vodorovný vrh: vodorovně rovnoměrný pohyb, svisle volný pád. Největší dolet šikmého vrhu bez odporu je pod 45°.'
  ],
  chytak: [
    'Když auto jede tam 60 km/h a stejnou cestou zpět 30 km/h, průměr je <b>40 km/h</b>, ne 45.',
    'Dráhy v po sobě jdoucích stejných časech jsou při pohybu z klidu v poměru <b>1 : 3 : 5 : 7</b>.',
    'Brzdná dráha roste s <b>druhou mocninou</b> rychlosti.'
  ],
  ord: 'Turbínová vrtačka se točí až kolem 400 000 otáček za minutu. Při průměru vrtáčku 1 mm má jeho okraj rychlost asi 20 m/s, tedy přes 70 km/h.',
  q: [
    ['Těleso padá volným pádem 3 s (g = 10 m/s²). Jakou dráhu urazí?', ['45 m', '30 m', '90 m', '15 m'], 'h = ½ · 10 · 9 = 45 m.'],
    ['Auto zastaví z rychlosti 20 m/s rovnoměrně na dráze 40 m. Jeho zpomalení je:', ['5 m/s²', '2 m/s²', '10 m/s²', '0,5 m/s²'], 'a = v² / (2s) = 400 / 80 = 5 m/s².'],
    ['Turista jde do kopce 2 km/h a stejnou cestou zpět 6 km/h. Průměrná rychlost je:', ['3 km/h', '4 km/h', '3,5 km/h', '5 km/h'], 'Na 6 km tam potřebuje 3 h, zpět 1 h: 12 km / 4 h = 3 km/h.'],
    ['Těleso se z klidu rozjíždí se stálým zrychlením. Za první sekundu urazí 2 m. Za <b>třetí</b> sekundu urazí:', ['10 m', '6 m', '18 m', '8 m'], 'Dráhy v jednotlivých sekundách jsou 1 : 3 : 5, tedy 2, 6 a 10 m. Za celé 3 s urazí 18 m.'],
    ['Jak se změní dostředivé zrychlení, když se rychlost po téže kružnici zdvojnásobí?', ['Zvětší se čtyřikrát', 'Zvětší se dvakrát', 'Nezmění se', 'Zmenší se na polovinu'], 'a = v²/r, rychlost je ve druhé mocnině.'],
    ['Vrták se otáčí s frekvencí 300 000 otáček za minutu. To je:', ['5 kHz', '300 kHz', '50 Hz', '18 MHz'], '300 000 / 60 = 5 000 otáček za sekundu, tedy 5 000 Hz.'],
    ['Dvě kuličky vypustíme ze stejné výšky, jednu volně a druhou vrhneme vodorovně. Bez odporu vzduchu:', ['dopadnou současně', 'dopadne dříve ta vržená', 'dopadne dříve ta volně puštěná', 'dopadne dříve ta těžší'], 'Svislý pohyb je u obou stejný volný pád, vodorovná rychlost ho neovlivní.'],
    ['Plocha pod grafem závislosti rychlosti na čase udává:', ['dráhu', 'zrychlení', 'sílu', 'hybnost'], 'Zrychlení je sklon tohoto grafu.']
  ]
},
43: {
  n: 'Síly, páka a práce',
  kresba: 'paka',
  uvod: 'Extrakční kleště jsou dvojzvratná páka. U páky si zkusíš, jak malou silou zvládneš velký odpor.',
  umet: [
    'Newton: 1. setrvačnost, 2. <b>F = m·a</b>, 3. akce a reakce (stejně velké, opačné, <b>působí na různá tělesa</b>).',
    'Moment síly <b>M = F·r</b> (r je kolmá vzdálenost od osy). Rovnováha na páce: F₁·r₁ = F₂·r₂.',
    'Práce <b>W = F·s·cos α</b>, výkon P = W/t = F·v, účinnost η = P / P₀.',
    'Energie: E<sub>k</sub> = ½·m·v², E<sub>p</sub> = m·g·h. Bez tření se jejich součet zachovává.',
    'Hybnost <b>p = m·v</b>, impuls síly F·t = Δp. V izolované soustavě se hybnost zachovává.',
    'Gravitace: F = G·m₁m₂/r². Tření F<sub>t</sub> = f·F<sub>n</sub> <b>nezávisí na ploše</b>.',
    'Pružina: F = k·y. Normálové napětí σ = F/S, Hookův zákon σ = E·ε.'
  ],
  chytak: [
    'Síla kolmá k pohybu <b>nekoná práci</b>. Když neseš tašku po rovině, tíhová síla práci nekoná.',
    'Akce a reakce se nevyruší, protože každá působí na jiné těleso.',
    'Ve výšce rovné poloměru Země je tíhové zrychlení čtvrtinové, protože vzdálenost od středu je dvojnásobná.'
  ],
  ord: 'Kleště s dlouhou rukojetí a krátkými čelistmi zesílí stisk několikrát. Zkušený zubař ale zub hlavně rozviklá a neškube, aby nezlomil kořen.',
  q: [
    ['Na páce visí 2 cm od osy břemeno, které působí silou 60 N. Jakou silou musíš působit 12 cm od osy?', ['10 N', '360 N', '5 N', '30 N'], '60 · 2 = F · 12, tedy F = 10 N.'],
    ['Těleso o hmotnosti 2 kg má kinetickou energii 100 J. Jeho rychlost je:', ['10 m/s', '50 m/s', '5 m/s', '7,1 m/s'], '½ · 2 · v² = 100, tedy v² = 100 a v = 10 m/s.'],
    ['Čerpadlo zvedne za 1 minutu 300 kg vody do výšky 10 m (g = 10 m/s²). Jeho užitečný výkon je:', ['500 W', '30 kW', '5 kW', '300 W'], 'W = 300 · 10 · 10 = 30 000 J, za 60 s to je 500 W.'],
    ['Normálové napětí v tyči o průřezu 2 cm² napínané silou 4 kN je:', ['20 MPa', '2 MPa', '8 MPa', '200 MPa'], '4 000 N / (2 · 10⁻⁴ m²) = 2 · 10⁷ Pa = 20 MPa.'],
    ['Zvětšíme-li vzdálenost dvou hmotných bodů třikrát, gravitační síla mezi nimi:', ['klesne devětkrát', 'klesne třikrát', 'vzroste třikrát', 'nezmění se'], 'Síla je nepřímo úměrná druhé mocnině vzdálenosti.'],
    ['Vozík 2 kg jedoucí 3 m/s narazí do stojícího vozíku 4 kg a spojí se s ním. Společná rychlost je:', ['1 m/s', '1,5 m/s', '2 m/s', '0,5 m/s'], 'Zachová se hybnost: 2 · 3 = (2 + 4) · v, tedy v = 1 m/s. Část kinetické energie se přemění v teplo.'],
    ['Muž nese kufr o tíze 200 N po vodorovné chodbě 10 m stálou rychlostí. Práce tíhové síly je:', ['0 J', '2 000 J', '−2 000 J', '20 J'], 'Tíhová síla je kolmá na posunutí, cos 90° = 0.'],
    ['Pružina se silou 6 N prodlouží o 3 cm. Její tuhost je:', ['200 N/m', '2 N/m', '18 N/m', '0,5 N/m'], 'k = F / y = 6 / 0,03 = 200 N/m.']
  ]
},
44: {
  n: 'Teplo a plyny',
  uvod: 'Termosnímek ukazuje povrchovou teplotu těla. V testu tě čekají hlavně stavová rovnice, kalorimetr a skupenské změny.',
  umet: [
    'Teplo <b>Q = m·c·Δt</b>. Voda má c ≈ <b>4 200 J/(kg·K)</b>, led asi polovinu.',
    'Skupenské teplo <b>L = m·l</b>. Při tání a varu se teplota <b>nemění</b>. Voda: l<sub>t</sub> = 334 kJ/kg, var asi 2 260 kJ/kg.',
    'Stavová rovnice: <b>pV = nRT</b>, p₁V₁/T₁ = p₂V₂/T₂. Teplota vždy v <b>kelvinech</b>.',
    'Děje: izotermický (pV = konst.), izobarický (V/T), izochorický (p/T), adiabatický (Q = 0).',
    '1. termodynamický zákon: ΔU = W + Q. U ideálního plynu závisí U jen na teplotě.',
    'Účinnost Carnotova stroje η = (T₁ − T₂) / T₁. 100% tepelný stroj neexistuje.',
    'Délková roztažnost: Δl = l₀·α·Δt. Voda má největší hustotu při <b>4 °C</b>.'
  ],
  chytak: [
    'Při <b>izotermickém</b> stlačení se vnitřní energie ideálního plynu nezmění, přijatá práce odejde jako teplo.',
    'Ohřátí z 20 °C na 40 °C <b>není</b> zdvojnásobení teploty. V kelvinech je to z 293 na 313 K.',
    'Zvýšením tlaku teplota varu vody stoupne. Na horách voda vře pod 100 °C.'
  ],
  ord: 'Autokláv sterilizuje nástroje párou při 134 °C a přetlaku asi 2 atmosféry. Pod tlakem voda vře až při vyšší teplotě, a tak zahynou i bakteriální spory.',
  q: [
    ['Kolik tepla ohřeje 0,5 kg vody o 10 °C (c = 4 200 J/(kg·K))?', ['21 kJ', '42 kJ', '2,1 kJ', '84 kJ'], 'Q = 0,5 · 4 200 · 10 = 21 000 J.'],
    ['Plyn v uzavřené nádobě ohřejeme z 27 °C na 327 °C. Jeho tlak se:', ['zdvojnásobí', 'zvýší dvanáctkrát', 'nezmění', 'ztrojnásobí'], '300 K → 600 K. Při stálém objemu je tlak přímo úměrný termodynamické teplotě.'],
    ['Při izotermickém stlačení ideálního plynu se jeho vnitřní energie:', ['nemění', 'zvyšuje', 'snižuje', 'mění podle druhu plynu'], 'Vnitřní energie ideálního plynu závisí jen na teplotě, a ta je stálá.'],
    ['Smícháme 1 kg vody o teplotě 20 °C a 3 kg vody o teplotě 60 °C. Výsledná teplota (bez ztrát) je:', ['50 °C', '40 °C', '45 °C', '55 °C'], '(1 · 20 + 3 · 60) / 4 = 200 / 4 = 50 °C.'],
    ['Teplota ledu při tání za stálého tlaku:', ['se nemění', 'roste', 'klesá', 'nejprve roste a pak klesá'], 'Dodané teplo se spotřebuje na rozrušení krystalové mřížky, ne na zvýšení teploty.'],
    ['Tepelný stroj pracuje mezi teplotami 600 K a 300 K. Jeho nejvyšší možná účinnost je:', ['50 %', '100 %', '30 %', '200 %'], 'η = (600 − 300) / 600 = 0,5.'],
    ['Při adiabatickém ději platí, že plyn:', ['nevyměňuje teplo s okolím', 'nekoná práci', 'má stálou teplotu', 'má stálý tlak'], 'Q = 0. Prudce stlačený plyn se proto zahřeje, například v dieselovém motoru.'],
    ['Objem plynu při stálém tlaku je 6 l při 300 K. Při 400 K bude:', ['8 l', '4,5 l', '7 l', '12 l'], 'V/T = konst., tedy 6 · 400 / 300 = 8 l.']
  ]
},
45: {
  n: 'Tlak a kapaliny',
  kresba: 'hydraulika',
  uvod: 'Zubařské křeslo tě zvedne díky Pascalovu zákonu. V kresbě si změníš plochu pístu a uvidíš, jak roste síla.',
  umet: [
    'Tlak <b>p = F/S</b>. Hydrostatický tlak <b>p = h·ρ·g</b> závisí jen na hloubce a hustotě, ne na tvaru nádoby.',
    'Pascalův zákon: tlak v kapalině je všude stejný, proto <b>F₁/S₁ = F₂/S₂</b>.',
    'Archimédův zákon: <b>F<sub>vz</sub> = V·ρ<sub>kapaliny</sub>·g</b>. Ponořená část plovoucího tělesa V′/V = ρ<sub>tělesa</sub>/ρ<sub>kapaliny</sub>.',
    'Rovnice kontinuity: <b>S·v = konst.</b> V užším místě teče kapalina rychleji.',
    'Bernoulliho rovnice: ½ρv² + p = konst. (vodorovně). Kde teče rychleji, tam je <b>nižší tlak</b>.',
    'Výtok otvorem: v = √(2gh). Povrchové napětí σ = F/l, kapilární tlak v bublině je 4σ/r (kapka 2σ/r).',
    'Atmosférický tlak je asi 10⁵ Pa = 760 mm Hg = 10 m vodního sloupce.'
  ],
  chytak: [
    'Zmenší-li se průměr trubice na polovinu, průřez klesne na <b>čtvrtinu</b> a rychlost vzroste <b>4krát</b>.',
    'Podle Poiseuilleova zákona závisí průtok na <b>čtvrté mocnině</b> poloměru. Malé zúžení cévy proto průtok silně sníží.',
    'Vztlak se počítá z hustoty <b>kapaliny</b>, ne tělesa.'
  ],
  ord: 'Některé slinové odsávačky nemají žádné čerpadlo. Rychlý proud vody v zúženém místě sníží tlak a sliny samy nasaje, to je Bernoulliho rovnice v praxi.',
  q: [
    ['Hydraulický zvedák má písty o obsahu 5 cm² a 200 cm². Na malý působíme silou 50 N. Velký píst zvedá silou:', ['2 000 N', '1,25 N', '250 N', '10 000 N'], 'F₂ = 50 · 200 / 5 = 2 000 N.'],
    ['Hydrostatický tlak v hloubce 5 m pod hladinou vody (ρ = 1 000 kg/m³, g = 10 m/s²) je:', ['50 kPa', '5 kPa', '500 kPa', '150 kPa'], 'p = 5 · 1 000 · 10 = 50 000 Pa. S atmosférickým tlakem dohromady asi 150 kPa.'],
    ['Těleso o hustotě 800 kg/m³ plave na vodě. Nad hladinou je:', ['20 % objemu', '80 % objemu', '25 % objemu', '8 % objemu'], 'Ponořeno je 800 / 1 000 = 80 %, vyčnívá tedy 20 %.'],
    ['Trubice se zúží na třetinu průměru. Rychlost proudění kapaliny:', ['vzroste devětkrát', 'vzroste třikrát', 'klesne třikrát', 'klesne devětkrát'], 'Průřez závisí na druhé mocnině průměru, klesne na 1/9, a proto rychlost vzroste 9krát.'],
    ['V zúženém místě vodorovné trubice je ve srovnání s širokým místem:', ['vyšší rychlost a nižší tlak', 'vyšší rychlost a vyšší tlak', 'nižší rychlost a vyšší tlak', 'stejný tlak'], 'Vyplývá to z rovnice kontinuity a Bernoulliho rovnice.'],
    ['Kvádr o objemu 2 dm³ je celý ponořený ve vodě (g = 10 m/s²). Vztlaková síla je:', ['20 N', '2 N', '200 N', '0,2 N'], 'V = 0,002 m³, F = 0,002 · 1 000 · 10 = 20 N.'],
    ['Krevní tlak 120 mm Hg je přibližně:', ['16 kPa', '1,6 kPa', '120 kPa', '160 kPa'], '760 mm Hg odpovídá asi 101 kPa, tedy 120 / 760 · 101 ≈ 16 kPa.'],
    ['Jehla drží na hladině vody díky:', ['povrchovému napětí', 'vztlakové síle', 'nízké hustotě oceli', 'atmosférickému tlaku'], 'Ocel je téměř 8krát hustší než voda. Drží ji pružná blanka, kterou tvoří povrchová vrstva.']
  ]
},
46: {
  n: 'Vlny a světlo',
  kresba: 'cocka',
  uvod: 'Zrcátko, lupa i polymerační lampa jsou optika. U čoček si posuneš předmět a uvidíš, kdy se obraz převrátí.',
  umet: [
    '<b>v = λ·f</b>, T = 1/f. Zvuk ve vzduchu asi <b>340 m/s</b>, světlo ve vakuu <b>3 · 10⁸ m/s</b>.',
    'Zvuk je podélné vlnění a ve vakuu se nešíří. Slyšíme 16 Hz až 20 kHz, výš je ultrazvuk.',
    'Index lomu <b>n = c/v</b>. Snellův zákon n₁·sin α = n₂·sin β.',
    'Úplný odraz: jen z prostředí <b>opticky hustšího do řidšího</b> a nad mezním úhlem.',
    'Čočka: <b>1/a + 1/a′ = 1/f</b>, mohutnost <b>φ = 1/f</b> v dioptriích (f v metrech), zvětšení Z = −a′/a.',
    'Spojka: předmět dál než f dá obraz <b>skutečný a převrácený</b>, blíž než f <b>zdánlivý, přímý a zvětšený</b> (lupa).',
    'Viditelné světlo asi 390–760 nm. Energie fotonu <b>E = h·f = h·c/λ</b>, fialové má víc energie než červené.'
  ],
  chytak: [
    'Při přechodu do jiného prostředí se mění rychlost a vlnová délka, <b>frekvence zůstává</b>.',
    'Duté zrcadlo zblízka zvětšuje (zvětšovací zubařské zrcátko), vypuklé zmenšuje (zpětné zrcátko, zatáčka).',
    'Hladina intenzity: zvýšení o <b>10 dB</b> je desetinásobná intenzita, o 20 dB stonásobná.'
  ],
  ord: 'Polymerační lampa svítí modře asi 450–490 nm. Tomuto světlu odpovídá pohlcování kafrchinonu, který spustí tuhnutí bílé výplně. Oranžový štít chrání zubaři oči.',
  q: [
    ['Čočka má optickou mohutnost +5 D. Její ohnisková vzdálenost je:', ['20 cm', '5 cm', '50 cm', '2 cm'], 'f = 1/φ = 1/5 m = 0,2 m. Kladné znaménko značí spojku.'],
    ['Předmět je 30 cm před spojkou s ohniskovou vzdáleností 20 cm. Obraz vznikne ve vzdálenosti:', ['60 cm', '12 cm', '50 cm', '30 cm'], '1/a′ = 1/20 − 1/30 = 1/60, tedy a′ = 60 cm. Obraz je skutečný a dvakrát zvětšený.'],
    ['Při přechodu světla ze vzduchu do skla se <b>nemění</b>:', ['frekvence', 'vlnová délka', 'rychlost', 'směr při šikmém dopadu'], 'Frekvenci určuje zdroj. Rychlost i vlnová délka klesnou n-krát.'],
    ['K úplnému odrazu může dojít při dopadu světla z:', ['vody do vzduchu', 'vzduchu do vody', 'vzduchu do skla', 'vakua do vzduchu'], 'Paprsek musí jít z opticky hustšího do řidšího prostředí. Na tom je založeno i optické vlákno.'],
    ['Rychlost světla v prostředí s indexem lomu 1,5 je:', ['2 · 10⁸ m/s', '4,5 · 10⁸ m/s', '3 · 10⁸ m/s', '1,5 · 10⁸ m/s'], 'v = c/n = 3 · 10⁸ / 1,5.'],
    ['Zvuk o frekvenci 680 Hz má ve vzduchu (340 m/s) vlnovou délku:', ['0,5 m', '2 m', '5 m', '0,2 m'], 'λ = v/f = 340 / 680 = 0,5 m.'],
    ['Zubař chce v zrcátku vidět zub zvětšený a přímý. Použije zrcadlo:', ['duté, zub blíž než ohnisko', 'vypuklé, zub kdekoli', 'rovinné', 'duté, zub dál než dvojnásobek ohniskové vzdálenosti'], 'Mezi ohniskem a vrcholem dutého zrcadla vzniká zdánlivý, přímý a zvětšený obraz.'],
    ['Které záření má největší energii fotonu?', ['Ultrafialové', 'Červené světlo', 'Infračervené', 'Mikrovlny'], 'E = hc/λ, nejkratší vlnovou délku z uvedených má ultrafialové.']
  ]
},
47: {
  n: 'Elektřina a magnetismus',
  kresba: 'ohm',
  uvod: 'Napětí tlačí, odpor brzdí a proud z toho vyjde. Dej si záležet na zapojení rezistorů, tam se dělají chyby nejčastěji.',
  umet: [
    '<b>I = U/R</b>, R = ρ·l/S, I = Q/t. Odpor kovů s teplotou <b>roste</b>, u polovodičů klesá.',
    'Sériově: R = R₁ + R₂, stejný <b>proud</b>. Paralelně: 1/R = 1/R₁ + 1/R₂, stejné <b>napětí</b>.',
    'Výkon <b>P = U·I = I²·R = U²/R</b>, energie W = P·t.',
    'Coulombův zákon F = k·Q₁Q₂/r². Kondenzátor C = Q/U, paralelně se kapacity <b>sčítají</b> (opačně než odpory), energie ½·C·U².',
    'Zdroj: U<sub>e</sub> = I·(R + R<sub>i</sub>), zkratový proud U<sub>e</sub>/R<sub>i</sub>.',
    'Síla na vodič <b>F = B·I·l·sin α</b>, na náboj F = B·Q·v. Faradayův zákon U<sub>i</sub> = −ΔΦ/Δt.',
    'Střídavé napětí: efektivní hodnota = maximum / √2, tedy 230 V odpovídá maximu 325 V. Transformátor U₂/U₁ = N₂/N₁.'
  ],
  chytak: [
    'Dva stejné rezistory R paralelně mají odpor <b>R/2</b>. Paralelní odpor je vždy menší než nejmenší z nich.',
    'Ampérmetr se zapojuje <b>sériově</b> (malý odpor), voltmetr <b>paralelně</b> (velký odpor).',
    'Síla magnetického pole na nehybný náboj je nulová. Pohybující se náboj odchyluje, ale jeho rychlost nezvětší.'
  ],
  ord: 'Apexlokátor měří elektrický odpor mezi nástrojem v kořenovém kanálku a sliznicí. Když nástroj dojde k hrotu kořene, odpor se typicky změní a přístroj pípne.',
  q: [
    ['Rezistory 6 Ω a 3 Ω jsou zapojené paralelně. Celkový odpor je:', ['2 Ω', '9 Ω', '4,5 Ω', '0,5 Ω'], '6 · 3 / (6 + 3) = 2 Ω.'],
    ['Spotřebičem o odporu 46 Ω při napětí 230 V prochází proud:', ['5 A', '0,2 A', '10 580 A', '2,5 A'], 'I = 230 / 46 = 5 A.'],
    ['Napětí na rezistoru zdvojnásobíme. Jeho výkon:', ['vzroste čtyřikrát', 'vzroste dvakrát', 'nezmění se', 'klesne na polovinu'], 'P = U²/R, napětí je ve druhé mocnině.'],
    ['Na vodič délky 50 cm kolmý k indukčním čarám pole 0,2 T působí síla 0,3 N. Proud je:', ['3 A', '0,03 A', '30 A', '1,5 A'], 'I = F / (B·l) = 0,3 / (0,2 · 0,5) = 3 A.'],
    ['Dva kondenzátory 4 µF zapojené <b>sériově</b> mají kapacitu:', ['2 µF', '8 µF', '4 µF', '16 µF'], 'U kondenzátorů je to opačně než u rezistorů: v sérii 1/C = 1/4 + 1/4.'],
    ['Drát protáhneme na dvojnásobnou délku při stejném objemu. Jeho odpor:', ['vzroste čtyřikrát', 'vzroste dvakrát', 'nezmění se', 'klesne na polovinu'], 'Délka se zdvojnásobí a průřez klesne na polovinu, R = ρl/S tedy vzroste 2 · 2krát.'],
    ['Transformátor má na primáru 1 000 a na sekundáru 50 závitů. Při vstupu 230 V je na výstupu:', ['11,5 V', '4 600 V', '23 V', '46 V'], '230 · 50 / 1 000 = 11,5 V.'],
    ['Uvnitř nabité kovové koule je:', ['nulová intenzita a stálý potenciál', 'nulová intenzita i potenciál', 'stálá nenulová intenzita', 'potenciál rostoucí ke středu'], 'Náboj je jen na povrchu. Potenciál je všude stejný jako na povrchu, a proto je jeho změna i intenzita nulová.']
  ]
},
48: {
  n: 'Rentgen a jádro',
  kresba: 'polocas',
  uvod: 'Rentgenový snímek celého chrupu uvidíš v ordinaci každý den. Nejdřív ale zjisti, jak záření vzniká a jak ubývá aktivita.',
  umet: [
    'Rentgenka: elektrony z katody dopadají na kovovou <b>anodu</b> (wolfram). Vzniká brzdné a charakteristické záření, asi 99 % energie je teplo.',
    'Nejkratší vlnová délka brzdného záření: <b>λ = h·c / (e·U)</b>. Vyšší napětí dá pronikavější záření.',
    'Pohlcování roste s hustotou a silně s <b>protonovým číslem</b>. Proto jsou kovové výplně, sklovina a kost na snímku světlé.',
    'Záření α: jádro ⁴₂He, zastaví ho papír. β⁻: elektron, zastaví ho plech. γ: elektromagnetické vlnění, tlumí ho olovo.',
    'Přeměna α: <b>A − 4, Z − 2</b>. β⁻: A beze změny, <b>Z + 1</b>. γ: nemění se nic.',
    'Zákon přeměny: <b>N = N₀ · (½)^(t/T)</b>. Po 3 poločasech zbývá 1/8.',
    'Fotoelektrický jev: h·f = W<sub>v</sub> + E<sub>k</sub>. Energie elektronu závisí na <b>frekvenci</b>, počet elektronů na intenzitě.'
  ],
  chytak: [
    '„Rozpadne se 75 %“ znamená, že zbývá 25 %, tedy <b>2 poločasy</b>.',
    'Hmotnost jádra je menší než součet hmotností nukleonů. Rozdíl (hmotnostní schodek) odpovídá vazebné energii E = Δm·c².',
    'Magnetická rezonance a ultrazvuk <b>nepoužívají</b> ionizující záření, rentgen a CT ano.'
  ],
  ord: 'Panoramatický snímek chrupu má dávku asi 10–20 µSv, což odpovídá jen několika dnům přirozeného záření z okolí. Přesto se dělá jen tehdy, když je k tomu důvod.',
  q: [
    ['Poločas přeměny je 8 dní. Za jak dlouho zůstane z původního množství 12,5 %?', ['24 dní', '16 dní', '32 dní', '64 dní'], '12,5 % = 1/8 = (½)³, tedy 3 · 8 = 24 dní.'],
    ['Při přeměně β⁻ se protonové číslo jádra:', ['zvýší o 1', 'sníží o 1', 'sníží o 2', 'nezmění'], 'Neutron se mění na proton a z jádra vyletí elektron a antineutrino. Nukleonové číslo se nemění.'],
    ['²²⁶₈₈Ra se přeměnou α změní na:', ['²²²₈₆Rn', '²²⁴₈₆Rn', '²²²₈₄Po', '²²⁶₈₉Ac'], 'Nukleonové číslo klesne o 4, protonové o 2.'],
    ['Rentgenové záření vzniká v rentgence, když:', ['urychlené elektrony dopadnou na anodu', 'urychlené protony dopadnou na katodu', 'se rozpadají jádra wolframu', 'katoda pohltí záření γ'], 'Elektrony se v poli jader anody prudce zabrzdí. S radioaktivitou to nesouvisí, po vypnutí záření hned zmizí.'],
    ['Zvýšíme napětí na rentgence. Nejkratší vlnová délka vzniklého záření se:', ['zkrátí', 'prodlouží', 'nezmění', 'změní na viditelné světlo'], 'Elektrony mají větší energii eU, fotony proto mohou mít větší energii a kratší vlnovou délku.'],
    ['Amalgámová výplň je na rentgenovém snímku světlá, protože:', ['obsahuje prvky s vysokým protonovým číslem, které záření silně pohlcují', 'záření sama vydává', 'záření propouští lépe než zub', 'odráží viditelné světlo'], 'Rtuť a stříbro záření pohltí a na snímač ho dopadne málo. Dřeň je naopak tmavá.'],
    ['Na sodík s výstupní prací 2,3 eV dopadají fotony s energií 3,1 eV. Největší kinetická energie elektronů je:', ['0,8 eV', '5,4 eV', '2,3 eV', '0 eV'], 'E<sub>k</sub> = hf − W<sub>v</sub> = 3,1 − 2,3 = 0,8 eV.'],
    ['Které vyšetření nepoužívá ionizující záření?', ['Magnetická rezonance', 'CT', 'Panoramatický snímek zubů', 'Skiaskopie'], 'Magnetická rezonance pracuje se silným magnetickým polem a rádiovými vlnami.']
  ]
}
});
