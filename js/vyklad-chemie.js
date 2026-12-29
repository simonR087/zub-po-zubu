// Výklad, Chemie. Popis tvaru kapitoly je ve vyklad-biologie.js.
Object.assign(window.VYKLAD, {
31: [
  { n: 'Jádro říká, kdo jsi', q: [0, 6], t: [
    'Atom má malé těžké jádro z <b>protonů</b> (+) a <b>neutronů</b> (bez náboje) a kolem něj lehké <b>elektrony</b> (−). O tom, který je to prvek, rozhoduje <b>jen počet protonů</b>, protonové číslo Z. Přidej proton a máš jiný prvek. Přidej neutron a máš pořád stejný prvek, jen těžší: <b>izotop</b>.',
    'Nahoře u značky je nukleonové číslo A, počet protonů a neutronů dohromady. Neutrony tedy dostaneš odečtením A − Z.',
    'Izotopy reagují stejně, protože o chemii rozhodují elektrony, a těch mají stejně. Liší se hmotností a někdy tím, že je jádro nestálé.'],
    pr: ['Chlor je ze 75 % ³⁵Cl a z 25 % ³⁷Cl. Jaká je jeho relativní atomová hmotnost?', ['Je to vážený průměr: 0,75 · 35 + 0,25 · 37.', '26,25 + 9,25.'], '35,5. Proto má chlor v tabulce „nehezké“ číslo, i když žádný jeho atom 35,5 neváží.'] },
  { n: 'Adresa elektronu', q: [2, 3], t: [
    'Elektron neobíhá po dráze jako planeta. Můžeme jen říct, kde je nejspíš, a tomu prostoru se říká <b>orbital</b>. Popisují ho čtyři kvantová čísla, představ si je jako adresu.',
    '<b>n</b> je patro (1, 2, 3…). <b>l</b> je typ bytu na patře a může být jen od 0 do <b>n − 1</b>. Na prvním patře je tedy jen byt s, na druhém s a p. <b>m</b> je číslo dveří, od −l do +l. <b>s</b> je spin, dva spolubydlící v jednom bytě se liší znaménkem.',
    'Z toho dopočítáš všechno. Na patře n je n² orbitalů a každý pojme dva elektrony, celkem <b>2n²</b>.'],
    tb: [['l', 'Orbital', 'Kolik jich je', 'Elektronů'], ['0', 's', '1', '2'], ['1', 'p', '3', '6'], ['2', 'd', '5', '10'], ['3', 'f', '7', '14']],
    o: ['Existuje orbital 3f?', 'Ne. Pro f je l = 3, a to potřebuje aspoň n = 4. První je 4f.'] },
  { n: 'Jak se patra zaplňují', k: 'atom', q: [5], t: [
    'Elektrony jdou nejdřív tam, kde mají nejnižší energii. Pořadí je 1s, 2s, 2p, 3s, 3p, <b>4s, 3d</b>, 4p. Čtyřka před trojkou překvapí, ale 4s je u neutrálního atomu o kousek níž.',
    '<b>Pauliho princip</b>: v jednom orbitalu nejvýš dva elektrony, a to s opačným spinem. <b>Hundovo pravidlo</b>: do stejně výhodných orbitalů si sednou nejdřív po jednom, jako lidé v autobuse na prázdné dvojsedačky. Dusík má 2p³, a proto tři nespárované elektrony. Kyslík má 2p⁴ a jednu dvojici už mít musí, zbudou dva.'],
    pr: ['Kolik nespárovaných elektronů má atom fosforu (Z = 15)?', ['1s² 2s² 2p⁶ 3s² 3p³: součet 2 + 2 + 6 + 2 + 3 = 15.', 'Plné orbitaly jsou spárované, zajímá nás jen 3p³.', 'Tři elektrony, tři orbitaly p, každý po jednom.'], '3'] },
  { n: 'Co se stane u iontů', q: [1, 4], t: [
    'Kation vznikne, když atom elektrony odevzdá, anion, když je přijme. Jádro zůstává stejné. Atomy tak často dosáhnou plné vrstvy jako vzácný plyn. Na⁺ (11 − 1), F⁻ (9 + 1) i Ne mají všechny 10 elektronů, jsou <b>izoelektronové</b>.',
    'U přechodných kovů platí pravidlo, které mate: zaplňuje se nejdřív 4s, ale <b>odchází také nejdřív 4s</b>. Jakmile jsou v 3d elektrony, je 4s venkovní vrstva a drží slaběji.',
    'Železo je [Ar] 3d⁶ 4s². Fe²⁺ přijde o oba 4s, zbude 3d⁶. Fe³⁺ ztratí ještě jeden z 3d a má <b>3d⁵</b>, což je poloviční zaplnění a to je výhodné. Ze stejného důvodu má chrom 3d⁵ 4s¹ a měď 3d¹⁰ 4s¹.'],
    pr: ['Jaká je konfigurace iontu Cu²⁺ (Z = 29)?', ['Atom mědi je výjimka: [Ar] 3d¹⁰ 4s¹.', 'První odejde 4s¹, vznikne Cu⁺ s 3d¹⁰.', 'Druhý odejde z 3d.'], '[Ar] 3d⁹'] },
  { n: 'Proč plamen svítí barevně', f: 'vodik', q: [7], t: [
    'Teplo vyhodí elektron do vyššího patra, tam ale nevydrží. Při návratu odevzdá rozdíl energie jako jeden foton. Patra jsou v každém prvku jinak vysoko, a tak má každý prvek svoje barvy, jako čárový kód. Čím větší skok, tím větší energie a kratší vlnová délka.',
    'U vodíku je ve viditelném světle <b>Balmerova série</b>, skoky na n = 2. Skok ze 3 na 2 je červený (656 nm). Skoky až na n = 1 (Lymanova série) jsou větší, a proto vydávají ultrafialové záření.',
    'Obráceně to platí také, atom umí stejnou barvu i pohltit.'],
    tb: [['Prvek', 'Barva plamene'], ['Li', 'karmínově červená'], ['Na', 'žlutá'], ['K', 'fialová'], ['Ca', 'cihlově červená'], ['Sr', 'červená'], ['Ba', 'žlutozelená'], ['Cu', 'zelená až modrozelená']] }
],
32: [
  { n: 'Tabulka je mapa', f: 'sodik', q: [6], t: [
    '<b>Řádek</b> (perioda) říká, kolik vrstev atom má. <b>Sloupec</b> (skupina) říká, kolik má valenčních elektronů, a ty rozhodují o chování. Proto se prvky v jednom sloupci podobají.',
    'Sodík na fotce je v 1. skupině, má jeden valenční elektron a rád se ho zbaví. S vodou reaguje prudce: 2 Na + 2 H₂O → 2 NaOH + H₂. Kov dá elektron vodíku z vody, vodík unikne a zbude <b>hydroxid</b>. Vápník ve 2. skupině dělá totéž, jen klidněji: Ca + 2 H₂O → Ca(OH)₂ + H₂.',
    'Kovů je v tabulce většina, jsou vlevo a dole. Nekovy jsou vpravo nahoře, hranici tvoří polokovy (B, Si, As, Te).'],
    o: ['Který alkalický kov reaguje s vodou nejprudčeji: Li, Na, nebo K?', 'Draslík. Valenční elektron má nejdál od jádra, a proto se ho zbaví nejsnáz.'] },
  { n: 'Dva směry, kterými se vše mění', k: 'trendy', q: [0, 1], t: [
    'Nemusíš si pamatovat čísla, stačí dvě síly. <b>Jádro přitahuje, vzdálenost a vnitřní elektrony oslabují.</b>',
    'Doprava v periodě přibývají protony, ale vrstva je stejná. Jádro táhne víc, a tak se atom <b>zmenší</b> a elektrony drží pevněji. Dolů ve skupině přibývají vrstvy, atom <b>roste</b> a elektron drží slaběji.',
    'Ostatní z toho plyne: ionizační energie (kolik stojí elektron vytrhnout) i elektronegativita (jak silně atom táhne sdílené elektrony) rostou doprava a nahoru. Vítězí <b>fluor</b> se 4,0. Vzácné plyny vazby obvykle netvoří, a tak se u nich elektronegativita většinou neuvádí.'],
    o: ['Seřaď podle poloměru: Na, Mg, K.', 'Mg < Na < K. Mg je napravo od Na (menší), K je pod Na (větší).'] },
  { n: 'Velikost iontů', q: [3], t: [
    'Kation je menší než jeho atom, protože často přijde o celou vrstvu. Anion je větší, protože elektrony navíc se odpuzují a jádro jich musí držet víc se stejnou silou.',
    'Když mají částice <b>stejný počet elektronů</b>, rozhoduje jen jádro. Víc protonů stáhne stejný mrak víc. Pořadí S²⁻, Cl⁻, K⁺, Ca²⁺ má všude 18 elektronů a protonů 16, 17, 19, 20, proto se poloměr zmenšuje zleva doprava.'],
    pr: ['Seřaď od největšího: Mg²⁺, O²⁻, Na⁺, F⁻.', ['Spočítej elektrony: všechny mají 10.', 'Protony: O 8, F 9, Na 11, Mg 12.', 'Nejméně protonů znamená největší ion.'], 'O²⁻ > F⁻ > Na⁺ > Mg²⁺'] },
  { n: 'Halogeny a jejich kyseliny', f: 'brom', q: [2], t: [
    'Halogenům chybí do osmičky jeden elektron, a proto ho berou. Tvoří dvouatomové molekuly a dolů ve skupině jsou molekuly větší a drží u sebe víc: F₂ a Cl₂ jsou plyny, <b>Br₂ kapalina</b>, I₂ pevná látka. Silnější halogen vytěsní slabší z jeho soli: Cl₂ + 2 KBr → 2 KCl + Br₂.',
    'Kyseliny HX překvapí. Člověk by čekal, že fluor jako nejelektronegativnější dá nejsilnější kyselinu. Ale síla kyseliny znamená, jak snadno se H⁺ <b>odtrhne</b>, a vazba H–F je krátká a velmi pevná. Proto je <b>HF slabá</b>. Dolů je vazba delší a slabší, takže HI je nejsilnější.',
    'Slabá neznamená neškodná: HF proniká kůží, váže vápník a leptá sklo.'],
    o: ['Co se stane, když do roztoku KCl zavedeš brom?', 'Nic. Brom je slabší oxidační činidlo než chlor a vytěsnit ho neumí.'] },
  { n: 'Oxidační čísla a názvy', q: [5, 7], t: [
    'Oxidační číslo je účetní náboj: kolik by atom měl, kdyby všechny sdílené elektrony dostal ten elektronegativnější. Pravidla: volný prvek 0, H obvykle +I, O obvykle −II, alkalické kovy +I, a <b>součet v molekule je 0</b> (v iontu jeho náboj).',
    'Česká koncovka číslo prozradí. Vzorec solí skládej křížem: Ca²⁺ potřebuje dva ionty s nábojem −1, proto Ca(H₂PO₄)₂.',
    'Kyseliny umí při ztrátě vodíků tvořit různé anionty. H₃PO₄ → H₂PO₄⁻ (dihydrogen) → HPO₄²⁻ (hydrogen) → PO₄³⁻ (fosforečnan). Kolik vodíků odešlo, takový je náboj.'],
    tb: [['Číslo', 'Koncovka', 'Příklad'], ['+I', '−ný', 'sodný'], ['+II', '−natý', 'vápenatý'], ['+III', '−itý', 'hlinitý'], ['+IV', '−ičitý', 'uhličitý'], ['+V', '−ečný, −ičný', 'fosforečný, dusičný'], ['+VI', '−ový', 'sírový'], ['+VII', '−istý', 'manganistý'], ['+VIII', '−ičelý', 'osmičelý']],
    pr: ['Jaké oxidační číslo má chrom v K₂Cr₂O₇?', ['K: 2 · (+1) = +2. O: 7 · (−2) = −14.', 'Součet musí být 0: 2 + 2x − 14 = 0.', '2x = 12.'], 'x = 6, tedy +VI. Je to dichroman draselný.'] },
  { n: 'Oxidy: kyselé, zásadité a oboje', f: 'rtut', q: [4], t: [
    'Oxid <b>kovu</b> s nízkým číslem s vodou dá hydroxid, je <b>zásadotvorný</b>: Na₂O + H₂O → 2 NaOH. Oxid <b>nekovu</b> dá kyselinu, je <b>kyselinotvorný</b>: SO₃ + H₂O → H₂SO₄. Na hranici stojí <b>hliník a zinek</b>. Jejich oxidy reagují s kyselinou i s hydroxidem, jsou <b>amfoterní</b>.',
    'Proto se hliníkový hrnec nesmí mýt louhem, rozpouští se: 2 Al + 2 NaOH + 6 H₂O → 2 Na[Al(OH)₄] + 3 H₂.',
    'Rtuť na fotce je jediný kov kapalný za běžné teploty. S jinými kovy tvoří slitiny, <b>amalgámy</b>. Ten zubní je z rtuti, stříbra, cínu a mědi. V EU se od roku 2025 až na výjimky nepoužívá.'],
    o: ['CO je oxid nekovu. Tvoří s vodou kyselinu?', 'Ne, CO je neutrální oxid, stejně jako N₂O a NO. Kyselinotvorný je CO₂.'] }
],
33: [
  { n: 'Od sdílení k předání', f: 'halit', k: 'vazba', q: [6], t: [
    'Atomy se spojují, protože dohromady mají nižší energii. Rozdíl je v tom, jak se podělí o elektrony. Když jsou stejně silné (H₂, Cl₂), sdílejí je napůl: <b>nepolární kovalentní</b> vazba. Když je jeden silnější, elektrony jsou blíž k němu a vznikne částečný náboj δ− a δ+: <b>polární</b> vazba. Když je rozdíl velký (nad 1,7), elektron prakticky přejde a drží pohromadě přitažlivost iontů: <b>iontová</b> vazba.',
    'Iontová látka netvoří molekuly, ale krystal, kde má každý kation kolem sebe anionty. Je tvrdá, křehká, taje vysoko a vede proud, až když se roztaví nebo rozpustí.',
    'Podle toho poznáš CaF₂: vápník je silný kov, fluor silný nekov. SiO₂ a diamant mají síť kovalentních vazeb, jod je z molekul.'],
    o: ['Proč pevná sůl nevede proud, když je celá z iontů?', 'Ionty jsou zaklíněné v mřížce a nemohou se pohnout. V roztoku nebo tavenině už cestují.'] },
  { n: 'Vazby σ a π', q: [1, 2], t: [
    'První vazba mezi dvěma atomy je vždy <b>σ</b>: orbitaly se překryjí čelně, přímo na spojnici, a je to pevné. Druhá a třetí je <b>π</b>: orbitaly p se překryjí bočně, nad a pod spojnicí. Překryv je horší, a proto π vazba praská první. To je důvod, proč alkeny tak ochotně reagují.',
    'Kolem jednoduché vazby se dá otáčet. Kolem dvojné ne, π vazba by se roztrhla. Díky tomu existují izomery cis a trans.',
    'Počítání: každá čárka mezi dvěma atomy, první je σ, další π.'],
    pr: ['Kolik vazeb σ a π má propyn CH₃–C≡CH?', ['C–H: tři v CH₃ a jedna na konci, 4 σ.', 'C–C jednoduchá: 1 σ.', 'C≡C: 1 σ a 2 π.'], '6 σ a 2 π'] },
  { n: 'Když oba elektrony dá jeden', q: [4], t: [
    'V běžné kovalentní vazbě přinese každý atom jeden elektron. V <b>koordinační</b> (donor-akceptorové) dá oba <b>donor</b> z volného páru a <b>akceptor</b> nabídne prázdný orbital.',
    'Amoniak má na dusíku volný pár, H⁺ nemá žádný elektron. Spojí se na NH₄⁺. Jakmile vazba vznikne, nedá se poznat, která to byla. Všechny čtyři N–H jsou stejné.',
    'Stejně vzniká H₃O⁺ a komplexy kovů. Hem v krvi drží železo právě takovými vazbami a kyslík se na něj váže také tak.'],
    o: ['Může methan CH₄ přijmout H⁺ stejně jako amoniak?', 'Ne. Uhlík v methanu žádný volný elektronový pár nemá, všechny čtyři elektrony jsou ve vazbách.'] },
  { n: 'Tvar rozhoduje o polaritě', q: [0, 7], t: [
    'Elektronové páry kolem středu se odpuzují a chtějí být co nejdál od sebe. Čtyři páry dají čtyřstěn. Důležité je, že <b>volné páry</b> také zabírají místo, dokonce větší. Proto má NH₃ tvar pyramidy (3 vazby + 1 volný pár) a voda je lomená (2 vazby + 2 volné páry), i když mají obě čtyři páry jako methan.',
    'Polární molekula potřebuje dvě věci: <b>polární vazby a nesouměrný tvar</b>. V CO₂ táhnou kyslíky elektrony každý na svou stranu stejně silně a molekula je rovná, takže se to vyruší, jako přetahování lanem. Ve vodě táhnou oba šikmo na jednu stranu a nevyruší se.'],
    tb: [['Molekula', 'Vazby + volné páry', 'Tvar', 'Polární'], ['CO₂', '2 + 0', 'přímka 180°', 'ne'], ['BF₃', '3 + 0', 'trojúhelník 120°', 'ne'], ['CH₄', '4 + 0', 'čtyřstěn 109,5°', 'ne'], ['NH₃', '3 + 1', 'pyramida 107°', 'ano'], ['H₂O', '2 + 2', 'lomená 104,5°', 'ano']],
    o: ['Je polární CHCl₃, když CCl₄ není?', 'Ano. Jeden vodík místo chloru souměrnost pokazí a dipóly se už nevyruší.'] },
  { n: 'Hybridizace: diamant, tuha a benzen', f: ['diamant', 'grafit'], q: [5], t: [
    'Uhlík si orbitaly před vazbou promíchá, aby byly rovnocenné. Spočítej, <b>s kolika atomy je spojený</b>: čtyři sousedi sp³, tři sousedi <b>sp²</b>, dva sousedi sp. Dvojná vazba se počítá jako jeden soused.',
    'V <b>diamantu</b> má každý uhlík čtyři sousedy, je to prostorová síť a všechny elektrony jsou zaměstnané. Je tvrdý a nevede proud. V <b>tuze</b> má tři, tvoří ploché vrstvy a čtvrtý elektron se volně toulá, proto tuha vede proud. Vrstvy drží u sebe slabě a otírají se o papír.',
    'V <b>benzenu</b> má každý uhlík dva uhlíky a jeden vodík, tedy sp². Šest zbylých elektronů patří celému kruhu, jsou delokalizované, a všechny vazby jsou stejně dlouhé.'],
    o: ['Jakou hybridizaci mají uhlíky v CH₃–COOH?', 'V CH₃ sp³ (čtyři sousedi), v COOH sp² (C, O a O, tedy tři sousedi).'] },
  { n: 'Síly mezi molekulami', q: [3], t: [
    'Při varu se nerozbíjejí vazby uvnitř molekul, jen se molekuly <b>od sebe</b> odtrhnou. Teplota varu tedy říká, jak silně se drží navzájem.',
    'Nejsilnější z těchto slabých sil je <b>vodíková vazba</b>. Vznikne, když je vodík navázaný na malý a silně elektronegativní atom, <b>F, O nebo N</b>, a poblíž je volný pár dalšího F, O, N. Voda má takové vazby čtyři, a proto vaří při 100 °C. Sulfan H₂S, i když je těžší, vaří při −60 °C, protože síra na to elektronegativní dost není.',
    'Vodíkové vazby drží i led (molekuly jsou v něm dál od sebe, proto plave), dvojšroubovici DNA a α-šroubovici bílkovin.'],
    o: ['Ethanol C₂H₅OH a dimethylether CH₃OCH₃ mají stejnou hmotnost. Který vaří výš?', 'Ethanol (78 °C oproti −24 °C). Má skupinu OH a tvoří vodíkové vazby. V etheru je vodík jen na uhlíku.'] }
],
34: [
  { n: 'Mol je chemikův tucet', q: [2, 4], t: [
    'Atomy jsou moc malé na počítání po kusech. Proto máme balení: tucet je 12 kusů, <b>mol je 6,022 · 10²³ kusů</b>. Molární hmotnost M říká, kolik gramů takové balení váží, a číselně se rovná součtu atomových hmotností. Voda: 2 · 1 + 16 = 18 g/mol.',
    'Mol je křižovatka. Ať dostaneš hmotnost, objem plynu nebo počet částic, <b>nejdřív to převeď na moly</b>. Odtud se dostaneš kamkoli.',
    'Mol jakéhokoli plynu má za normálních podmínek (0 °C, 101 kPa) stejný objem, 22,4 l. U plynu jsou molekuly tak daleko od sebe, že na jejich velikosti nezáleží. U kapalin to neplatí.'],
    tb: [['Mám', 'Na moly'], ['hmotnost m', 'n = m / M'], ['objem plynu V (l)', 'n = V / 22,4'], ['počet částic N', 'n = N / 6,022 · 10²³'], ['roztok c, V (l)', 'n = c · V']],
    pr: ['Kolik atomů vodíku je v 9 g vody?', ['n = 9 / 18 = 0,5 mol molekul vody.', 'V každé molekule jsou 2 atomy H, tedy 1 mol atomů.', 'Čti pozorně, jestli se ptají na molekuly, nebo na atomy.'], '6,02 · 10²³ atomů H (molekul vody je jen 3,01 · 10²³)'] },
  { n: 'Koncentrace: kolik molů v litru', f: 'banky', q: [0], t: [
    'Látková koncentrace <b>c = n / V</b> je počet molů v jednom litru <b>roztoku</b>. Baňka na úvodní fotce má na hrdle rysku. Látku nejdřív rozpustíš v menším množství vody a pak doliješ po rysku, protože litr musí mít celý roztok, ne voda.',
    'Největší zdroj chyb jsou mililitry. Do vzorce patří <b>litry</b>: 250 ml = 0,25 l. Pomáhá i jiná jednotka: mol/l je totéž co mmol/ml, takže 20 ml roztoku 0,1 mol/l obsahuje 2 mmol.'],
    pr: ['Kolik gramů glukózy (M = 180) navážíš na 500 ml roztoku o koncentraci 0,3 mol/l?', ['n = c · V = 0,3 · 0,5 = 0,15 mol.', 'm = n · M = 0,15 · 180.'], '27 g'] },
  { n: 'Hmotnostní zlomek', q: [1], t: [
    'Zlomek <b>w = m(látky) / m(celého roztoku)</b> říká, jaká část roztoku je ta látka. Krát sto jsou procenta. Dole je <b>roztok</b>, tedy látka i voda dohromady. Kdo dělí jen vodou, dostane vždy trochu víc a v nabídce odpovědí tahle chyba obvykle čeká.',
    'Stejně se počítá i zlomek prvku ve sloučenině, jen se počítají atomové hmotnosti.',
    'U krystalických hydrátů patří voda k látce. CuSO₄ · 5 H₂O váží 160 + 5 · 18 = 250 g/mol.'],
    pr: ['Kolik procent dusíku je v močovině CO(NH₂)₂? (C 12, O 16, N 14, H 1)', ['M = 12 + 16 + 2 · 14 + 4 · 1 = 60 g/mol.', 'Dusíku je 2 · 14 = 28.', '28 / 60 = 0,467.'], 'Asi 47 %, proto se močovina používá jako hnojivo'] },
  { n: 'Ředění a míchání', k: 'redeni', q: [3, 6], t: [
    'Když přiliješ vodu, <b>látky v roztoku neubude ani nepřibude</b>, jen se rozprostře. Počet molů před a po je stejný, a proto <b>c₁V₁ = c₂V₂</b>. Tady můžeš klidně nechat mililitry, když je dáš na obě strany.',
    'Při míchání dvou roztoků se látky sečtou: w₁m₁ + w₂m₂ = w₃(m₁ + m₂). Výsledek leží vždy <b>mezi</b> původními a blíž k tomu, kterého je víc. Čistá voda má w = 0, pevná látka w = 1.'],
    pr: ['Kolik vody přidáš ke 200 g 15% roztoku, aby byl 5%?', ['Látky je 0,15 · 200 = 30 g a to se nezmění.', '30 g má být 5 %: celý roztok váží 30 / 0,05 = 600 g.', '600 − 200.'], '400 g vody. Kontrola: třikrát slabší roztok je třikrát těžší.'] },
  { n: 'Počítání z rovnice', q: [5, 7], t: [
    'Rovnice je recept v molech. 2 H₂ + O₂ → 2 H₂O znamená: na dva moly vodíku jeden mol kyslíku. O gramech rovnice nic neříká.',
    'Postup je pořád stejný: <b>1.</b> vyčísli rovnici, <b>2.</b> co znáš, převeď na moly, <b>3.</b> poměrem z rovnice zjisti moly toho, co hledáš, <b>4.</b> převeď na gramy nebo litry. Nakonec zkontroluj, že se hmotnosti vlevo a vpravo rovnají, nic se neztratí.'],
    pr: ['Jaký objem CO₂ (za normálních podmínek) vznikne spálením 8 g methanu (M = 16)?', ['CH₄ + 2 O₂ → CO₂ + 2 H₂O.', 'n(CH₄) = 8 / 16 = 0,5 mol.', 'Poměr CH₄ : CO₂ je 1 : 1, tedy 0,5 mol CO₂.', 'V = 0,5 · 22,4.'], '11,2 l'],
    o: ['Smícháš 1 mol H₂ a 1 mol O₂ a zapálíš. Kolik vznikne vody a co zbude?', 'Vodík dojde dřív, stačí jen na 0,5 mol O₂. Vznikne 1 mol vody a 0,5 mol kyslíku zbude.'] }
],
35: [
  { n: 'Kdo dává a kdo bere proton', q: [2], t: [
    'Podle Brønsteda je <b>kyselina</b> látka, která dá H⁺, a <b>zásada</b> látka, která ho přijme. Vždy tedy hrají dva: HCl + H₂O → H₃O⁺ + Cl⁻. Voda je tady zásada. S amoniakem je naopak kyselina: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Látce, která umí obojí, se říká amfoterní.',
    'Když kyselina proton odevzdá, zbude z ní zásada, která by ho uměla vzít zpět. Tyto dvě částice tvoří <b>konjugovaný pár</b> a liší se <b>přesně o jeden H⁺</b>. Napiš si je pod sebe a spočítej vodíky i náboj: H₂PO₄⁻ a HPO₄²⁻ sedí, H₃PO₄ a PO₄³⁻ se liší o tři.',
    'Čím silnější kyselina, tím slabší její konjugovaná zásada. Cl⁻ proton zpátky nechce vůbec.'],
    o: ['Co je konjugovaná kyselina k NH₃ a co konjugovaná zásada k HCO₃⁻?', 'NH₄⁺ (přidej H⁺) a CO₃²⁻ (odeber H⁺).'] },
  { n: 'pH není strašák', f: 'zeli', k: 'ph', q: [0, 1, 4], t: [
    'Koncentrace H₃O⁺ jsou nepohodlná čísla jako 0,0001. pH je jen <b>počet nul v podobě exponentu</b>: 10⁻⁴ mol/l je pH 4. Proto znamená každý krok pH <b>desetinásobek</b> a tři kroky tisícinásobek. A proto má kyselejší roztok <b>nižší</b> číslo.',
    'Ve vodě platí [H₃O⁺] · [OH⁻] = 10⁻¹⁴, tedy <b>pH + pOH = 14</b>. U hydroxidu si nejdřív spočítej pOH a pak odečti od 14.',
    'Silná kyselina se rozpadne celá, takže koncentrace kyseliny je rovnou koncentrace H₃O⁺ (u dvojsytné krát dva).'],
    pr: ['Jaké pH má Ca(OH)₂ o koncentraci 0,005 mol/l?', ['Každá jednotka dá dva OH⁻: [OH⁻] = 0,01 mol/l.', 'pOH = 2.', 'pH = 14 − 2.'], '12'],
    o: ['A co 0,02 mol/l HCl, když je log 2 ≈ 0,3?', 'pH = −log(2 · 10⁻²) = 2 − 0,3 = 1,7. Je kyselejší než pH 2, takže menší číslo dává smysl.'] },
  { n: 'Silná není totéž co koncentrovaná', t: [
    'Silná kyselina se ve vodě rozpadne <b>celá</b> (HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄). Slabá jen <b>z malé části</b>, zbytek zůstane v molekulách (octová, uhličitá, fosforečná, citronová, HF). Koncentrace je něco jiného, kolik jí tam je.',
    'Míru rozpadu popisuje disociační konstanta Kₐ, nebo pohodlněji pKₐ = −log Kₐ. Platí to jako u pH: <b>menší pKₐ znamená silnější kyselinu</b>.',
    'Důsledek: 0,1 mol/l HCl má pH 1, 0,1 mol/l kyseliny octové jen asi 2,9. Na neutralizaci ale spotřebují stejně hydroxidu, protože slabá kyselina protony postupně uvolní všechny.'],
    o: ['Proč se dá ocet jíst a HCl stejné koncentrace ne?', 'V octě je volných H₃O⁺ víc než stokrát méně, většina molekul se nerozpadla.'] },
  { n: 'Neutralizace', q: [5], t: [
    'Kyselina a hydroxid spolu dají sůl a vodu. Ve skutečnosti reaguje jen <b>H⁺ + OH⁻ → H₂O</b>, ostatní ionty se dívají. Hotovo je, když se počet molů H⁺ rovná počtu molů OH⁻.',
    'Pozor na sytnost. H₂SO₄ dá dva H⁺, H₃PO₄ tři. Praktický vzorec: <b>s₁ · c₁ · V₁ = s₂ · c₂ · V₂</b>, kde s je počet H⁺ nebo OH⁻ na jednu částici.'],
    pr: ['Kolik ml 0,2 mol/l HCl zneutralizuje 30 ml 0,1 mol/l Ca(OH)₂?', ['Hydroxid dá 2 OH⁻: 2 · 0,1 · 30 = 6 mmol OH⁻.', 'HCl dá 1 H⁺: 0,2 · V = 6.', 'V = 6 / 0,2.'], '30 ml'] },
  { n: 'Sůl nemusí být neutrální', q: [3], t: [
    'Zeptej se, z čeho sůl vznikla. <b>Silnější rodič vyhraje.</b> NaCl je ze silné kyseliny a silného hydroxidu, je to remíza a pH je 7. Na₂CO₃ je ze slabé kyseliny uhličité a silného NaOH, a proto je <b>zásaditý</b>. NH₄Cl je ze silné HCl a slabého amoniaku, a proto je <b>kyselý</b>.',
    'Proč? Uhličitan je zbytek slabé kyseliny a proton chce zpátky. Bere ho vodě: CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻. V roztoku přibylo OH⁻. Říká se tomu <b>hydrolýza soli</b>.'],
    o: ['Jaké pH bude mít roztok octanu sodného CH₃COONa?', 'Mírně zásadité. Kyselina octová je slabá, NaOH silný.'] },
  { n: 'Pufr: tlumič pH', q: [6, 7], t: [
    'Pufr je směs <b>slabé kyseliny a její konjugované zásady</b>. Přidáš kyselinu a zásada ji pochytá. Přidáš hydroxid a kyselina ho zneutralizuje. pH se skoro nepohne, dokud se jedna složka nevyčerpá. Silná kyselina pufr neudělá, protože její anion proton zpět nebere.',
    'Platí <b>pH = pKₐ + log([zásada] / [kyselina])</b>. Při stejných koncentracích je podíl 1, logaritmus 0 a pH = pKₐ. Když je zásady desetkrát víc, pH stoupne o 1.',
    'V krvi je hlavní pufr <b>H₂CO₃ / HCO₃⁻</b>. Je šikovný tím, že CO₂ můžeme vydýchat a HCO₃⁻ řídí ledviny. Pomáhá mu hemoglobin, bílkoviny plazmy a fosfáty. Stejný pufr chrání ve slinách i tvoje zuby.'],
    pr: ['Krev: pKₐ = 6,1, [HCO₃⁻] = 24 mmol/l, kyseliny (CO₂) 1,2 mmol/l. Jaké je pH? (log 20 ≈ 1,3)', ['Podíl 24 / 1,2 = 20.', 'log 20 ≈ 1,3.', 'pH = 6,1 + 1,3.'], '7,4'] }
],
36: [
  { n: 'Elektrony mění majitele', q: [0, 4], t: [
    'Každá redoxní reakce jsou dvě poloviny. Jedna látka elektrony <b>odevzdá</b> (oxidace, číslo roste), druhá je <b>přijme</b> (redukce, číslo klesá). Jedno bez druhého nejde.',
    'V reakci Zn + Cu²⁺ → Zn²⁺ + Cu dal zinek dva elektrony mědi. Zinek se oxidoval, a tím měď redukoval, proto je <b>redukční činidlo</b>. Činidlo dělá druhému to, co se s ním samým děje obráceně. Je to jako slovo „pomocník“: redukční činidlo pomáhá někomu jinému se redukovat.',
    'Jak poznat redoxní reakci mezi ostatními? Změní se oxidační číslo. Nejrychlejší znamení: na jedné straně je <b>volný prvek</b> (Mg, O₂) a na druhé je ve sloučenině. Neutralizace, srážení a rozklad vápence nic takového nemají.'],
    o: ['Je reakce 2 H₂O₂ → 2 H₂O + O₂ redoxní?', 'Ano. Kyslík z −I jde zčásti na −II a zčásti na 0. Stejný prvek se oxiduje i redukuje, je to disproporcionace.'] },
  { n: 'Pravidla pro oxidační čísla', q: [3], t: [
    'Jdi po pravidlech <b>shora dolů</b>, platí vždy to první, které se hodí. 1. Volný prvek má 0 (O₂, Fe, S₈). 2. Jednoduchý ion má číslo podle náboje. 3. Alkalické kovy +I, kovy 2. skupiny +II, fluor −I. 4. Vodík +I (s kovem v hydridu −I). 5. Kyslík −II. 6. Zbytek dopočítej, aby součet vyšel.',
    'Díky pořadí nepotřebuješ výjimky. V H₂O₂ má vodík +I dřív, než přijde na řadu kyslík. Dva vodíky dají +II, na dva kyslíky tedy zbývá −II a na jeden <b>−I</b>. V NaH má sodík +I, a tak na vodík zbude −I.'],
    pr: ['Jaké číslo má síra v thiosíranu S₂O₃²⁻?', ['Kyslík: 3 · (−2) = −6.', 'Součet se musí rovnat náboji: 2x − 6 = −2.', '2x = 4.'], '+II (je to průměr, dvě síry nejsou ve skutečnosti stejné)'] },
  { n: 'Kdo je silnější: řada kovů', k: 'clanek', q: [1, 5], t: [
    'Kovy jsou seřazené podle toho, jak ochotně se vzdají elektronů: K, Ca, Na, Mg, Al, Zn, Fe, Sn, Pb, <b>H</b>, Cu, Ag, Hg, Au. Vlevo jsou neušlechtilé, vpravo ušlechtilé.',
    'Kov vlevo dá elektrony iontu kovu vpravo a vytěsní ho z roztoku. Železný hřebík v modré skalici se proto pokryje mědí a roztok bledne. Stříbro v modré skalici neudělá nic.',
    'Vodík je v řadě jako hranice. Kovy vlevo od něj reagují s kyselinou a uvolňují H₂, měď a stříbro ne. Koncentrovaná HNO₃ měď rozpustí, ale jinak: oxiduje ji dusičnan a místo vodíku uniká hnědý NO₂.',
    'Když necháš oba kovy odděleně a spojíš je drátem, elektrony poběží drátem a máš <b>baterii</b>. Zkus si v kresbě vybrat kovy.'],
    o: ['Proč může zabolet zub s kovovou plombou, když se dotkne alobalu?', 'Hliník a amalgám jsou dva různé kovy a sliny elektrolyt. Vznikne malý článek a proud podráždí nerv.'] },
  { n: 'Elektrolýza: baterie obráceně', f: 'elektrolyza', q: [2, 6], t: [
    'V článku běží reakce sama a dává proud. Při <b>elektrolýze</b> naopak proudem vynutíš reakci, která by sama neběžela. Kladné ionty jdou ke katodě, záporné k anodě.',
    'Zapamatuj si jedinou větu: <b>anoda oxiduje, katoda redukuje</b> (samohláska se samohláskou, souhláska se souhláskou). Platí v článku i při elektrolýze. Mění se jen znaménka elektrod.',
    'V <b>roztoku</b> je navíc voda a soutěží s ionty. Sodík se nechá redukovat velmi těžko, voda snáz, proto na katodě vzniká <b>vodík</b> a v roztoku zůstane OH⁻, tedy NaOH. Kovový sodík dostaneš jen z <b>taveniny</b>, kde voda není. Měď nebo stříbro se z roztoku vyloučí bez potíží.'],
    pr: ['Kolik mědi (M = 64) vyloučí proud 2 A za 965 s z roztoku CuSO₄? (F = 96 500 C/mol)', ['Náboj Q = I · t = 2 · 965 = 1 930 C.', 'Moly elektronů: 1 930 / 96 500 = 0,02 mol.', 'Cu²⁺ potřebuje 2 elektrony: 0,01 mol mědi.', 'm = 0,01 · 64.'], '0,64 g'] },
  { n: 'Vyčíslování bez hádání', q: [7], t: [
    'Základ je věta: <b>kolik elektronů jeden odevzdá, tolik druhý přijme</b>. Najdi prvky, kterým se číslo mění, zjisti rozdíl a rozdíly křížem vyměň. Pak dorovnej kovy, nekovy, vodík a jako kontrolu kyslík.',
    'Chyták: když část látky slouží jinak než jako činidlo. V reakci s HCl se jen část chloridů oxiduje na Cl₂, zbytek zůstane v solích. Proto se HCl dopočítává až nakonec.'],
    pr: ['KMnO₄ + HCl → KCl + MnCl₂ + Cl₂ + H₂O', ['Mn: +VII → +II, přijme 5 elektronů.', 'Cl: −I → 0, na jednu molekulu Cl₂ odevzdají dva chlory 2 elektrony.', 'Křížem: 2 KMnO₄ a 5 Cl₂ (10 elektronů na obou stranách).', 'K a Mn: 2 KCl a 2 MnCl₂.', 'Chlor vpravo: 2 + 4 + 10 = 16, tedy 16 HCl. Vodík: 8 H₂O. Kyslík: 8 = 8, sedí.'], '2 KMnO₄ + 16 HCl → 2 KCl + 2 MnCl₂ + 5 Cl₂ + 8 H₂O'] }
],
37: [
  { n: 'Uhlíkové řetězce a izomery', q: [7], t: [
    'Uhlík tvoří vždy <b>čtyři vazby</b> a umí se řetězit. <b>Alkany</b> mají jen jednoduché vazby (CₙH₂ₙ₊₂), <b>alkeny</b> jednu dvojnou (CₙH₂ₙ), <b>alkyny</b> trojnou (CₙH₂ₙ₋₂). Kruh ubere dva vodíky stejně jako dvojná vazba.',
    'Izomery mají stejný vzorec a jinou stavbu. Hledej je se systémem: začni nejdelším řetězcem, pak ho o jeden uhlík zkrať a ten pověs všude, kam se dá. Pozor, <b>ohnutý řetězec není nový izomer</b>. Pomůže pojmenování: když ti vyjde stejný název, je to stejná látka.'],
    pr: ['Najdi izomery C₅H₁₂.', ['Pět v řadě: pentan.', 'Čtyři v řadě a jedna větev: 2-methylbutan. Na 3. uhlíku je to totéž, jen čtené zprava.', 'Tři v řadě a dvě větve: 2,2-dimethylpropan. Víc možností není.'], '3 izomery (C₄H₁₀ má 2, C₆H₁₄ jich má 5)'] },
  { n: 'Funkční skupiny jako tváře', k: 'skupina', t: [
    'Řetězec je tělo, <b>funkční skupina</b> je tvář. Podle ní látka reaguje a podle ní se jmenuje. Vyber si skupinu v kresbě a všimni si, co je na uhlíku s dvojnou vazbou ke kyslíku (karbonyl).',
    'Karbonyl a vodík: aldehyd. Karbonyl mezi dvěma uhlíky: keton. Karbonyl a OH: kyselina. Karbonyl a O–C: ester. Karbonyl a N: amid. Stačí se tedy podívat, kdo je soused.',
    'Kyselost: karboxylová kyselina je kyselejší než fenol a ten mnohem kyselejší než ethanol. <b>Aminy jsou zásadité</b>, dusík má volný pár jako v amoniaku. V amidu je pár zaměstnaný karbonylem, a proto je amid neutrální.'],
    o: ['Fenol má skupinu OH jako ethanol. Proč je tedy kyselý?', 'OH je přímo na benzenovém kruhu. Kruh pomůže rozložit záporný náboj, a proto H⁺ odštěpí snáz než ethanol. Reaguje s NaOH.'] },
  { n: 'Tři typy reakcí', q: [2, 4], t: [
    '<b>Alkany</b> nemají nic, co by lákalo. Pohne s nimi jen radikál, který vznikne světlem: CH₄ + Cl₂ → CH₃Cl + HCl. Atom se vymění za atom, je to <b>radikálová substituce</b>.',
    '<b>Alkeny</b> mají π elektrony, které vyčnívají a lákají částice s kladným nábojem (elektrofily). Dvojná vazba se otevře a přijme dvě skupiny, nic neodchází: <b>elektrofilní adice</b>. Kam půjde vodík? Tam, kde už vodíků víc je. To je <b>Markovnikovovo pravidlo</b>, bohatý bohatne. Vzniká tak stabilnější kation uprostřed.',
    '<b>Benzen</b> má také π elektrony, ale jeho kruh je výhodný a nechce o něj přijít. Proto místo přidání vodík vymění: <b>elektrofilní substituce</b>. Při nitraci je útočníkem NO₂⁺, který vznikne z HNO₃ a H₂SO₄.'],
    pr: ['Co vznikne adicí vody na propen CH₃–CH=CH₂ (v kyselém prostředí)?', ['Voda se přidá jako H a OH.', 'H jde na krajní uhlík, má dva vodíky, prostřední jen jeden.', 'OH zbude na prostřední.'], 'propan-2-ol'] },
  { n: 'Od alkoholu ke kyselině', f: 'fehling', q: [0, 6], t: [
    'Oxidace v organice znamená: <b>uber vodíky, nebo přidej kyslík</b>. Podívej se, kolik vodíků má uhlík se skupinou OH.',
    'Primární alkohol (OH na kraji) je má dva, a proto jde oxidovat dvakrát: <b>alkohol → aldehyd → kyselina</b>. Ethanol → acetaldehyd → kyselina octová, tak zkysne víno. Sekundární má vodík jeden, oxiduje se jen na <b>keton</b> a tam to končí. Terciární nemá žádný a bez rozbití řetězce nejde oxidovat vůbec.',
    'Aldehyd má ještě kam jít, a proto sám redukuje ostatní. Ve <b>Fehlingově zkoušce</b> změní modré Cu²⁺ na červený Cu₂O, v Tollensově vyloučí stříbrné zrcátko. Keton to neumí.'],
    tb: [['Alkohol', 'Oxidací vznikne'], ['ethanol', 'acetaldehyd, pak kyselina octová'], ['propan-1-ol', 'propanal, pak kyselina propionová'], ['propan-2-ol', 'aceton'], ['2-methylpropan-2-ol', 'nic']],
    o: ['Proč je methanol jedovatý?', 'Tělo ho stejným enzymem oxiduje na formaldehyd a kyselinu mravenčí, která ničí zrakový nerv. Ethanol enzym zaměstná, a proto se podává jako protijed.'] },
  { n: 'Stejné vazby, jiný prostor', q: [1, 3], t: [
    '<b>Cis a trans</b>: kolem dvojné vazby se nedá otáčet. Když má každý z obou uhlíků dvě <b>různé</b> skupiny, záleží, jestli jsou stejné skupiny na jedné straně (cis), nebo naproti (trans). Kyselina maleinová je cis, fumarová trans. Pomůcka: <b>ma</b>leinová má karboxyly u sebe jako <b>ma</b>minka dítě.',
    '<b>Optické izomery</b>: jsou jako pravá a levá ruka, zrcadlové obrazy, které na sebe nepoložíš. Vznikají, když má uhlík čtyři <b>různé</b> skupiny. Takový uhlík je <b>chirální</b> a látka stáčí polarizované světlo.',
    'Při hledání vyřaď uhlíky s dvojnou vazbou, CH₂ a CH₃. Mají něco dvakrát nebo jen tři sousedy.'],
    pr: ['Má butan-2-ol CH₃–CH(OH)–CH₂–CH₃ chirální uhlík?', ['CH₃ a CH₂ vyřaď, mají stejné vodíky.', 'Zbývá uhlík č. 2: má H, OH, CH₃ a C₂H₅.', 'Čtyři různé skupiny. Methyl a ethyl nejsou stejné.'], 'Ano, má dva optické izomery'] },
  { n: 'Estery, tuky a mýdlo', q: [5], t: [
    'Kyselina a alkohol se spojí a odejde <b>voda</b>: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O. OH přitom odchází z kyseliny, H z alkoholu. Reakce je vratná a sama se zastaví v rovnováze. Dopředu ji posuneš tím, že odebíráš vodu (H₂SO₄ zároveň katalyzuje) nebo přidáš víc alkoholu.',
    'Název čti od alkoholu: ethyl-acetát je z <b>eth</b>anolu a kyseliny octové (<b>acet</b>um je ocet). Malé estery voní po ovoci.',
    'Tuk je ester glycerolu a tří mastných kyselin. Když ho povaříš s NaOH, rozpadne se na glycerol a soli mastných kyselin, tedy <b>mýdlo</b>. To je zmýdelnění a je nevratné.'],
    o: ['Z čeho vznikne methyl-butanoát?', 'Z methanolu a kyseliny máselné (butanové). Voní po jablkách a ananasu.'] }
],
38: [
  { n: 'Cukry a jejich zapínání', q: [0], t: [
    'Monosacharid má na každém uhlíku kyslík. Jeden z nich je karbonyl. Když je na kraji, jde o <b>aldózu</b> (glukóza, galaktóza, ribóza), když uvnitř, o <b>ketózu</b> (fruktóza). Ve vodě se řetězec stočí do kruhu a z karbonylu vznikne <b>poloacetalový hydroxyl</b>.',
    'Tenhle hydroxyl je klíčový. Dokud je volný, kruh se může otevřít zpět na aldehyd a cukr <b>redukuje</b> Fehlingův roztok. Maltóza a laktóza mají jeden volný, jsou redukující. V <b>sacharóze</b> jsou spojené právě oba poloacetalové hydroxyly, kruh se neotevře a cukr redukující není.'],
    tb: [['Disacharid', 'Složení', 'Redukující'], ['Sacharóza (řepný)', 'glukóza + fruktóza', 'ne'], ['Laktóza (mléčný)', 'galaktóza + glukóza', 'ano'], ['Maltóza (sladový)', 'glukóza + glukóza', 'ano']] },
  { n: 'Jedna glukóza, tři různé světy', f: 'skrob', q: [4], t: [
    'Škrob, glykogen i celulóza jsou jen ze samé glukózy. Rozdíl je ve směru vazby. Vazby <b>α(1→4)</b> stáčí řetězec do šroubovice, a to je dobrá zásobárna: škrob u rostlin, glykogen u nás. Glykogen má navíc hodně větví α(1→6), a proto se dá rychle rozebrat z mnoha konců.',
    'Vazby <b>β(1→4)</b> udělají rovné vlákno. Vlákna se srovnají vedle sebe a drží vodíkovými vazbami. To je <b>celulóza</b>, pevný stavební materiál. Naše amyláza na vazbu β nesedí, jako klíč do cizího zámku. Krávě s ní pomáhají mikroorganismy v bachoru.',
    'Jod se schová do šroubovice škrobu a zbarví ji modře. Na jablku na úvodní fotce to je vidět.'],
    o: ['Proč se bílý chléb v ústech změní v cukr a papír ne, když jsou oba z glukózy?', 'Chléb je škrob s vazbami α, které amyláza rozštípne. Papír je celulóza s vazbami β.'] },
  { n: 'Tuky', q: [5], t: [
    'Tuk je <b>glycerol se třemi mastnými kyselinami</b>. Vlastnosti určují kyseliny. <b>Nasycené</b> mají rovný řetězec, skládají se těsně a tuk je tuhý (máslo). <b>Nenasycené</b> mají dvojnou vazbu cis, ta řetězec zalomí, molekuly se k sobě nevejdou a olej teče.',
    'Zápis C18:2 čti: 18 uhlíků, 2 dvojné vazby. Kyseliny s 18 uhlíky jdou po jedné: stearová 0, olejová 1, linolová 2, linolenová 3 dvojné vazby. Linol<b>en</b>ová má o slabiku víc a také o vazbu víc než linolová. Tyto dvě si tělo vyrobit neumí, jsou esenciální.',
    '<b>Fosfolipid</b> má místo jedné mastné kyseliny fosfát, a proto umí tvořit membránu. <b>Cholesterol</b> je steroid a vznikají z něj pohlavní hormony, kortizol, žlučové kyseliny a vitamin D.'],
    o: ['Ztužování tuků: co se při něm děje chemicky?', 'Na dvojné vazby se aduje vodík. Z nenasycených kyselin jsou nasycené a z oleje tuhý tuk.'] },
  { n: 'Bílkoviny: tvar je všechno', q: [3], t: [
    'Aminokyselina má na jednom uhlíku skupinu NH₂, COOH, vodík a postranní řetězec, který ji odlišuje. Spojí se tak, že COOH jedné a NH₂ druhé vytvoří <b>peptidovou vazbu −CO−NH−</b> a odejde voda.',
    'Vlákno se samo složí podle toho, jaké má postranní řetězce. Mastné se schovají dovnitř, nabité ven k vodě. Dva <b>cysteiny</b> se mohou spojit přes síru, <b>disulfidovým můstkem −S−S−</b>. Je to jediná kovalentní vazba, která skládání běžně zpevňuje. Vlasům dává tvar a trvalá ji rozpojí a spojí jinak.',
    '<b>Denaturace</b> (teplo, kyselina, těžké kovy) rozbije tvar, ale peptidové vazby ne. Bílkovina přestane fungovat, i když má pořád stejné pořadí aminokyselin.'],
    tb: [['Struktura', 'Co ji drží'], ['Primární: pořadí', 'peptidové vazby'], ['Sekundární: α-šroubovice, β-list', 'vodíkové vazby'], ['Terciární: celý tvar', 'vodíkové, iontové, hydrofobní, −S−S−'], ['Kvartérní: více řetězců', 'stejné jako terciární, například hemoglobin']] },
  { n: 'Enzymy', k: 'enzym', q: [2, 7], t: [
    'I výhodná reakce musí překonat kopec, <b>aktivační energii</b>. Enzym kopec sníží tím, že substrát podrží ve správné poloze v <b>aktivním místě</b>. Začátek ani cíl nezmění, a proto <b>neposune rovnováhu</b>, jen se jí dřív dosáhne. Sám se nespotřebuje.',
    'S množstvím substrátu rychlost roste, ale jen dokud jsou volné enzymy. Pak se přiblíží k V<sub>max</sub>. <b>Kₘ</b> je koncentrace, při které je rychlost poloviční. Malé Kₘ znamená, že enzym substrát chytá ochotně.',
    '<b>Kompetitivní</b> inhibitor sedne na stejné místo jako substrát. Když přidáš hodně substrátu, přetlačíš ho: V<sub>max</sub> zůstane, Kₘ vzroste. <b>Nekompetitivní</b> sedne jinam a enzym pokazí, přidání substrátu nepomůže a V<sub>max</sub> klesne.'],
    o: ['Horečka nad 42 °C je životu nebezpečná. Co to má společného s enzymy?', 'Teplo reakce nejdřív zrychluje, ale pak bílkoviny denaturují. Aktivní místo ztratí tvar a enzym přestane pracovat.'] },
  { n: 'Jak se z cukru stane ATP', q: [1, 6], t: [
    '<b>Glykolýza</b> v cytosolu rozřízne glukózu na dva pyruváty. Nejdřív musí investovat 2 ATP, pak získá 4, čistý zisk jsou <b>2 ATP</b> a k tomu 2 NADH. Kyslík nepotřebuje.',
    'Pyruvát vstoupí do mitochondrie, ztratí CO₂ a jako <b>acetyl-CoA</b> vjede do <b>Krebsova cyklu v matrix</b>. Tam se doštípe na CO₂. ATP přímo vznikne málo, hlavní kořist jsou NADH a FADH₂, nosiče elektronů. Ty je předají <b>dýchacímu řetězci na vnitřní membráně</b>. Elektrony skončí na kyslíku a vznikne voda, uvolněná energie pumpuje H⁺ a jejich návrat pohání výrobu ATP. Dohromady asi 30 ATP (starší učebnice uvádějí 36 až 38).',
    'Bez kyslíku se řetězec ucpe. Aby aspoň glykolýza běžela dál, musí se uvolnit NAD⁺, a proto sval z pyruvátu udělá <b>laktát</b> a kvasinka <b>ethanol a CO₂</b>.'],
    tb: [['Děj', 'Kde', 'Hlavní výsledek'], ['Glykolýza', 'cytosol', '2 pyruváty, 2 ATP, 2 NADH'], ['Krebsův cyklus', 'matrix', 'CO₂, NADH, FADH₂'], ['Dýchací řetězec', 'vnitřní membrána', 'nejvíc ATP, voda'], ['β-oxidace tuků', 'matrix', 'acetyl-CoA'], ['Tvorba močoviny', 'játra, matrix a cytosol', 'močovina']] }
]
});
