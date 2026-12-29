// Výklad. Kapitola: n nadpis, t odstavce, f fotka (klíč nebo pole klíčů), k kresba, tb tabulka (1. řádek hlavička),
// pr řešený příklad [zadání, [kroky], výsledek], o kontrolní otázka [otázka, odpověď], q čísla otázek, které kapitola vysvětluje
window.VYKLAD = {
11: [
  { n: 'Dva základní druhy buněk', f: 'tvar', q: [3, 4], t: [
    'Prokaryotická buňka (bakterie, sinice, archea) je jedna otevřená místnost. DNA leží volně v cytoplazmě v oblasti zvané nukleoid a žádná organela není obalená membránou. Eukaryotická buňka je spíš dům s pokoji: jádro, mitochondrie i lysozomy mají vlastní membránu, takže v každém pokoji může být jiné pH a jiné enzymy.',
    'Co mají obě společné? To, bez čeho se žít nedá: plazmatickou membránu, cytoplazmu, DNA a <b>ribozomy</b>. Bílkoviny totiž musí vyrábět každá buňka. Bakterie má ribozomy jen menší, 70S místo 80S. Právě díky tomuhle rozdílu mohou některá antibiotika zastavit ribozomy bakterie a naše nechat být.',
    'Buněčná stěna je pevný obal vně membrány. Mají ji bakterie, rostliny i houby, ale každý ji staví z něčeho jiného. My ji nemáme, a proto naše buňky mohou měnit tvar.'],
    tb: [['Organismus', 'Jádro', 'Stěna', 'Ribozomy'], ['Bakterie', 'ne', 'peptidoglykan', '70S'], ['Rostlina', 'ano', 'celulóza', '80S'], ['Houba', 'ano', 'chitin', '80S'], ['Živočich', 'ano', 'žádná', '80S']],
    o: ['Najdeš v bakterii endoplazmatické retikulum?', 'Ne. Je z membrán, a organely s membránou prokaryota nemají. Ribozomy v ní ale najdeš, ty z membrány nejsou.'] },
  { n: 'Membrána: dvě vrstvy, které se složí samy', q: [5], t: [
    'Fosfolipid má hlavu, která má ráda vodu, a dva mastné konce, které se jí vyhýbají. Hoď hromadu fosfolipidů do vody a uspořádají se samy: hlavy ven k vodě, konce dovnitř k sobě. Vznikne <b>dvojvrstva</b>.',
    'V ní plavou bílkoviny. Některé fungují jako kanály a přenašeče, jiné jako receptory, další drží buňky u sebe. Protože se molekuly mohou v rovině membrány posouvat, mluvíme o <b>modelu tekuté mozaiky</b>. U živočichů je mezi fosfolipidy ještě cholesterol, který hlídá, aby membrána nebyla moc tekutá ani moc tuhá.',
    'Tuky v tukové tkáni jsou triacylglyceroly. Ty hydrofilní hlavu nemají, a proto dvojvrstvu nevytvoří, jen kapku.'],
    o: ['Proč nabitý iont sám membránou neprojde?', 'Musel by projít mastným středem dvojvrstvy, kde není voda. Iont potřebuje kanál nebo přenašeč.'] },
  { n: 'Cesta bílkoviny ven z buňky', q: [2], t: [
    'Představ si buňku slinné žlázy, která celý den vyrábí amylázu. Návod leží v jádře. Přepíše se do mRNA a ta vyjde jaderným pórem ven.',
    'Ribozom si sedne na <b>drsné endoplazmatické retikulum</b> a hotové vlákno rovnou protahuje dovnitř. Tam se bílkovina složí do správného tvaru. Váček ji odveze do <b>Golgiho aparátu</b>, který ji upraví (například přidá cukry), roztřídí a zabalí. Poslední váček splyne s plazmatickou membránou a obsah vyleje ven, tomu se říká <b>exocytóza</b>.',
    'Hladké retikulum ribozomy nemá, vyrábí lipidy a steroidy. Lysozomy jsou váčky s trávicími enzymy, které pracují při pH asi 5. Když jeden praskne, enzymy se v cytoplazmě s pH 7 z větší části zastaví, a to buňku chrání.'],
    o: ['Které organely budou nápadné v buňce, která tvoří pohlavní hormony?', 'Hladké endoplazmatické retikulum, protože pohlavní hormony jsou steroidy, tedy lipidy.'] },
  { n: 'Proč mají mitochondrie dvě membrány', f: 'mitochondrie', q: [0, 1], t: [
    'Podle <b>endosymbiotické teorie</b> pohltila před více než miliardou let velká buňka bakterii, která uměla využívat kyslík, a nestrávila ji. Z pohlcené bakterie je dnešní mitochondrie. Chloroplast vznikl stejně ze sinice.',
    'Z toho si odvodíš všechno, na co se test ptá. Dvě membrány: vnitřní patřila bakterii, vnější přibyla při pohlcení. Vlastní DNA: kruhová, jako u bakterie. Vlastní ribozomy: menší, prokaryotického typu. A mitochondrie nevznikají znovu od nuly, jen dělením jiných mitochondrií.',
    'Dvojitý obal má i jádro, jen z jiného důvodu, navazuje totiž na endoplazmatické retikulum. Lysozom, vakuola i Golgiho váčky mají membránu jednu.'],
    o: ['Od koho máš své mitochondrie?', 'Od matky. Spermie sice mitochondrie má, ale po oplození se zničí. Mitochondriální DNA se proto dědí jen po matce.'] },
  { n: 'Kde se získává energie', f: 'chloroplasty', q: [7], t: [
    'Rozklad glukózy má tři části a každá má svoje místo. <b>Glykolýza</b> proběhne v cytoplazmě (cytosolu) a kyslík nepotřebuje. Je to nejstarší část, umí ji i bakterie bez mitochondrií. Pyruvát pak vstoupí do mitochondrie, v <b>matrix</b> běží Krebsův cyklus a na <b>vnitřní membráně</b> dýchací řetězec, který vyrobí nejvíc ATP. Kristy, tedy záhyby té membrány, jen zvětšují plochu.',
    'Chloroplast na fotce dělá opačnou práci, ze světla, vody a CO₂ staví cukr. Rostlinná buňka má <b>obojí</b>: chloroplasty cukr vyrobí, mitochondrie ho spálí, když světlo není nebo když buňka chloroplasty nemá, třeba v kořeni.'],
    o: ['Zralá červená krvinka nemá mitochondrie. Jak získává ATP?', 'Jen glykolýzou v cytoplazmě. Glukózu mění na laktát. Kyslík, který veze, sama nespotřebuje.'] },
  { n: 'Kostra buňky', q: [6], t: [
    'Buňka má uvnitř síť bílkovinných vláken. <b>Mikrotubuly</b> jsou silné duté trubičky z tubulinu. Slouží jako koleje pro váčky, tvoří bičíky, řasinky a také <b>dělicí vřeténko</b>, které rozváží chromozomy. <b>Mikrofilamenta</b> z aktinu jsou tenká a pohyblivá, s myozinem stahují sval a na konci dělení zaškrtí živočišnou buňku vejpůl. <b>Intermediární filamenta</b> drží pevnost, například keratin v kůži.',
    'Mikrotubuly u živočichů vyrůstají z centrozomu s dvojicí centriol. Buňky vyšších rostlin centrioly nemají, a přesto vřeténko vytvoří.'],
    o: ['Lék kolchicin brání skládání tubulinu. Co se stane s dělící se buňkou?', 'Vřeténko se nevytvoří, chromozomy nemá co rozvézt a buňka se zastaví v metafázi. V laboratoři se to hodí, chromozomy se v tu chvíli nejlíp počítají.'] }
],
12: [
  { n: 'Proč se látky samy rozptýlí', f: 'krvinky', q: [7], t: [
    'Kapka inkoustu se ve vodě rozplyne, i když ji nikdo nemíchá. Molekuly se náhodně pohybují a z místa, kde je jich hodně, jich odejde víc, než kolik se jich vrátí. Říká se tomu <b>difuze</b> a jde vždy <b>po spádu</b>, z vyšší koncentrace do nižší. Energii ATP nestojí.',
    'Membránou takhle projdou jen malé nepolární molekuly: O₂, CO₂, N₂ a steroidní hormony. Glukóza a ionty se přes mastný střed nedostanou. Potřebují bílkovinu, kanál nebo přenašeč. Pořád jdou po spádu a zadarmo, jen jim někdo otevřel dveře. To je <b>usnadněná difuze</b>.'],
    o: ['Kyslík přechází ze sklípku do krve. Co ho pohání?', 'Rozdíl parciálních tlaků. Ve sklípku je kyslíku víc než v krvi, která přitekla z těla. Žádná pumpa na kyslík neexistuje.'] },
  { n: 'Osmóza: když nemůže sůl, jde voda', k: 'osmoza', q: [0], t: [
    'Polopropustná membrána pustí vodu, ale ne rozpuštěné látky. Když je na jedné straně víc soli, chtěly by se koncentrace vyrovnat. Sůl projít nemůže, a tak se pohne voda. Jde tam, <b>kde je rozpuštěných látek víc</b>, a zředí je.',
    'Názvy se vždy týkají okolního roztoku ve srovnání s buňkou. <b>Hypotonický</b> má látek méně (hypo znamená pod), <b>hypertonický</b> více (hyper znamená nad), <b>izotonický</b> stejně. Krvinka v hypotonickém roztoku nabírá vodu, a protože nemá pevnou stěnu, praskne. V hypertonickém vodu ztratí a svraští se.',
    'Zkus si to posuvníkem: 0,9 % soli je pro krvinku domov.'],
    o: ['Proč se nesmí do žíly pustit čistá voda?', 'Je krajně hypotonická. Krvinky by nabraly vodu a popraskaly. Proto se podává 0,9% NaCl nebo 5% glukóza.'] },
  { n: 'Rostlinná buňka: tlak a zeď', f: 'plazmolyza', q: [1, 6], t: [
    'Kolem membrány má rostlinná buňka pevnou celulózovou stěnu. V čisté vodě proto nepraskne. Voda vstoupí do vakuoly, obsah buňky zatlačí na stěnu a stěna tlačí zpět. Tento vnitřní tlak je <b>turgor</b> a drží rostlinu vzpřímenou. Zvadlý list je list bez turgoru, po zalití se zase napne.',
    'V koncentrovaném roztoku voda z vakuoly odejde. Stěna zůstane na místě, ale živý obsah se smrští a odtáhne se od ní. To je <b>plazmolýza</b> a vidíš ji na fotce. Živočišná buňka plazmolýzu nemá, protože se nemá od čeho odtáhnout.'],
    o: ['Proč osolený salát po chvíli pustí vodu a zvadne?', 'Sůl na povrchu listu vytvoří hypertonický roztok, voda z buněk odejde osmózou a turgor klesne.'] },
  { n: 'Osmotický tlak počítá částice', q: [4], t: [
    'Osmotický tlak nezajímá, co v roztoku plave, ale <b>kolik částic</b> tam plave. Molekula glukózy je jedna částice. NaCl se ve vodě rozpadne na Na⁺ a Cl⁻, tedy na dvě. CaCl₂ dá tři částice: jeden Ca²⁺ a dva Cl⁻.',
    'V úlohách proto vždy udělej jeden krok navíc: koncentraci vynásob počtem částic, na které se látka rozpadne. Teprve tahle čísla porovnávej.'],
    pr: ['Jaká koncentrace glukózy je izotonická s 0,9% NaCl (asi 9 g v litru, M = 58,5 g/mol)?', ['Látková koncentrace soli: c = 9 / 58,5 ≈ 0,154 mol/l.', 'Každá jednotka NaCl dá dvě částice, takže částic je 2 · 0,154 ≈ 0,31 mol/l.', 'Glukóza se nerozpadá, musí jí tedy být 0,31 mol/l.', 'Hmotnost: 0,31 · 180 ≈ 55 g v litru.'], 'Asi 5,5% roztok glukózy. V nemocnici se používá 5%.'] },
  { n: 'Proti spádu jen za ATP', q: [2, 3], t: [
    'Buňka potřebuje mít uvnitř hodně K⁺ a málo Na⁺, venku je to naopak. Ionty ale pořád trochu prosakují zpátky po spádu, takže je někdo musí nosit do kopce. Dělá to <b>Na⁺/K⁺-ATPáza</b>. Za jednu molekulu ATP vynese <b>3 Na⁺ ven a 2 K⁺ dovnitř</b>.',
    'Ven tedy odejde o jeden kladný náboj víc, než přijde dovnitř. Pumpa tak přispívá k tomu, že je vnitřek buňky záporný. Bez ní by nevznikl vzruch v nervu ani stah svalu. V klidu na ni padne velká část energie těla.',
    'Jak poznat aktivní transport v otázce? Hledej slova „proti koncentračnímu spádu“. Všechno ostatní, difuze, usnadněná difuze i osmóza, je pasivní.'],
    o: ['Jak si zapamatovat směr?', 'Buňka plave ve slané vodě jako v moři. Sodík ze soli patří ven, draslík zůstává doma. Sodíku se vynáší víc, protože ho dovnitř víc prosakuje.'] },
  { n: 'Velké věci jezdí ve váčku', q: [5], t: [
    'Celá bakterie ani velká bílkovina kanálem neprojde. Buňka ji proto obejme membránou a odškrtí váček dovnitř. To je <b>endocytóza</b> a má dva druhy: <b>fagocytóza</b> pohltí pevnou částici (fago znamená jíst), <b>pinocytóza</b> kapku tekutiny (pino znamená pít).',
    'Opačný směr je <b>exocytóza</b>, takhle se uvolňují hormony, sliny i mediátory na synapsi. Pohyb váčků stojí energii.',
    'Váček s bakterií uvnitř bílé krvinky splyne s lysozomem a enzymy ji stráví.'],
    o: ['Je fagocytóza druh usnadněné difuze?', 'Ne. Usnadněná difuze je pohyb jednotlivých molekul přenašečem po spádu a bez energie. Při fagocytóze buňka pracuje celou membránou a spotřebuje ATP.'] }
],
13: [
  { n: 'Dvě vlákna, čtyři písmena', f: 'chromozomy', q: [0], t: [
    'Stavební kámen DNA je <b>nukleotid</b>: cukr deoxyribóza, fosfát a jedna ze čtyř bází. Cukry a fosfáty tvoří kostru žebříku, báze jsou příčky. Velká báze (purin A, G) se vždy páruje s malou (pyrimidin T, C), jinak by se do žebříku nevešla. A s T drží dvě vodíkové vazby, G s C <b>tři</b>. DNA bohatá na G a C se proto hůř roztaví.',
    'Z párování plyne Chargaffovo pravidlo: kolik je A, tolik je T. Kolik je G, tolik je C. Stačí ti proto jediné číslo a zbytek dopočítáš.',
    'Vlákna běží proti sobě, jedno 5′ → 3′, druhé 3′ → 5′. Tomu se říká antiparalelní.'],
    pr: ['DNA má 18 % guaninu. Kolik má thyminu?', ['G = C, takže C je také 18 %. Dohromady 36 %.', 'Na A a T zbývá 100 − 36 = 64 %.', 'A = T, každého je polovina.'], '32 % thyminu'] },
  { n: 'Kopírování DNA', f: 'gel', t: [
    'Před dělením se dvoušroubovice rozplete a ke každému starému vláknu se dostaví nové. V každé kopii je tedy <b>jedno vlákno staré a jedno nové</b>, to je semikonzervativní replikace. Staré vlákno slouží jako předloha, a proto se chyba snadno pozná a opraví.',
    'DNA-polymeráza umí přidávat jen na konec 3′, staví tedy vždy směrem <b>5′ → 3′</b>. Na jednom vlákně jede plynule, na druhém musí skákat zpátky a skládá krátké Okazakiho fragmenty, které pak spojí ligáza.',
    'Na fotce je DNA na gelu. Fosfáty jí dávají záporný náboj, a proto v elektrickém poli putuje ke kladné elektrodě. Kratší kousky se gelem protáhnou rychleji a dojdou dál.'],
    o: ['Kolik původních vláken najdeš mezi osmi molekulami DNA po třech replikacích jedné molekuly?', 'Pořád jen dvě. Původní vlákna se neničí, každé skončí v jiné molekule. Zbylých šest molekul je celých nových.'] },
  { n: 'Přepis do RNA', q: [1, 7], t: [
    'Gen je recept v knize, která nesmí z knihovny. RNA-polymeráza proto udělá opis, <b>mRNA</b>. Čte matricové vlákno od 3′ k 5′ a opis roste od <b>5′ k 3′</b>. Pravidla párování platí dál, jen místo T se píše <b>U</b>.',
    'V jádře eukaryot se opis ještě upraví. Kódující úseky, <b>exony</b>, jsou v něm přerušené úseky, které se nepřekládají, <b>introny</b>. Při sestřihu se introny vystřihnou a exony spojí. Pomůcka: <b>ex</b>ony jdou z jádra <b>ex</b>, tedy ven. Bakterie introny většinou nemají, a tak u nich přepis i překlad běží najednou.'],
    pr: ['Matricové vlákno je 3′-TAC GGA-5′. Napiš mRNA.', ['Ke každému písmenu napiš partnera: T → A, A → U, C → G.', 'TAC dá AUG, GGA dá CCU.', 'Konce se obrátí: proti 3′ stojí 5′.'], '5′-AUG CCU-3′'] },
  { n: 'Překlad po třech písmenech', k: 'kodon', q: [2, 3, 4], t: [
    'Ribozom čte mRNA po trojicích, <b>kodonech</b>. Aminokyseliny přiváží tRNA. Na jedné straně nese <b>antikodon</b>, který do kodonu zapadne jako klíč, na druhé tu správnou aminokyselinu. Ribozom ji připojí k vláknu a posune se o tři písmena dál.',
    'Začíná se u AUG, a proto každá bílkovina začíná methioninem (ten se často později odstřihne). Konec oznámí stop kodon <b>UAA, UAG nebo UGA</b>. K němu žádná tRNA nepatří, takže se vlákno uvolní.',
    'Pozor na podobný UGG, ten kóduje tryptofan.'],
    pr: ['Bílkovina má 150 aminokyselin. Jak dlouhý úsek DNA ji kóduje?', ['Na jednu aminokyselinu jsou 3 nukleotidy mRNA: 150 · 3 = 450.', 'Matricové vlákno DNA má stejně, 450.', 'DNA má ale vlákna dvě: 450 párů, tedy 900 nukleotidů.', 'Se stop kodonem by přibyl ještě jeden kodon, 3 páry.'], '450 nukleotidů v mRNA, 900 v dvouvláknové DNA'] },
  { n: 'Když se písmeno změní', q: [5, 6], t: [
    'Trojic je 4 · 4 · 4 = 64, aminokyselin jen 20. Většina aminokyselin má proto kodonů víc, kód je <b>degenerovaný</b>. Kodony pro stejnou aminokyselinu se liší hlavně třetím písmenem. Záměna třetího písmene tak často nic nezmění, je to <b>tichá mutace</b>.',
    'Záměna jednoho písmene změní nanejvýš jednu aminokyselinu, nebo vytvoří předčasný stop. Horší je, když písmeno <b>vypadne nebo přibude</b>. Od toho místa se všechny trojice posunou a zbytek bílkoviny je úplně jiný. Říká se tomu posun čtecího rámce. Když vypadnou celé tři nukleotidy, rámec zůstane a chybí jen jedna aminokyselina.'],
    o: ['Zkus to na větě PES JEL PRO MED. Co se stane, když vypadne první E?', 'PSJ ELP ROM ED. Od místa chyby je nesmysl všechno. Kdyby se E jen změnilo na A, bude PAS JEL PRO MED a pokazí se jediné slovo.'] }
],
14: [
  { n: 'Život buňky mezi děleními', f: 'nalevnik', q: [0, 5], t: [
    'Většinu času se buňka nedělí. V <b>G₁</b> roste a pracuje, v <b>S</b> zdvojí DNA (S jako syntéza), v <b>G₂</b> zkontroluje kopii a připraví se, v <b>M</b> se rozdělí. Buňky, které se už dělit nebudou, například nervové, odejdou z cyklu do G₀.',
    'Nejčastější zmatek je počítání. Pravidlo zní: <b>počet chromozomů = počet centromer</b>. Po S fázi má chromozom dvě sesterské chromatidy, ale centromeru pořád jednu, takže je to pořád jeden chromozom. DNA je dvakrát tolik, chromozomů stejně.'],
    tb: [['Lidská buňka', 'Chromozomů', 'Molekul DNA'], ['G₁', '46', '46'], ['G₂', '46', '92'], ['anafáze mitózy', '92', '92'], ['dceřiná buňka', '46', '46']],
    o: ['Proč buňka zdvojuje DNA, když má pak chromozomů stejně?', 'Aby měla co rozdělit. Každá dceřiná buňka dostane z každého chromozomu jednu chromatidu, tedy úplnou kopii.'] },
  { n: 'Mitóza: dvě stejné kopie', f: 'vretenko', k: 'mitoza', q: [2], t: [
    '<b>Profáze</b>: dlouhá vlákna se smotají do krátkých chromozomů, aby se dala převážet bez zamotání, a rozpadne se jaderný obal. <b>Metafáze</b>: vřeténko chromozomy srovná do roviny uprostřed. Je to kontrola, teprve když je každý chromozom chycený z obou stran, smí se pokračovat. <b>Anafáze</b>: centromery se rozpojí a <b>sesterské chromatidy</b> jedou k opačným pólům. <b>Telofáze</b>: vzniknou dvě jádra.',
    'V anafázi se z každé chromatidy stal samostatný chromozom, protože má vlastní centromeru. Lidská buňka jich proto má na chvíli 2 · 46 = 92.',
    'Cytoplazma se u živočichů zaškrtí, u rostlin vyroste uprostřed nová přepážka.'],
    o: ['Jak jdou fáze mitózy za sebou? Vymysli si na to pomůcku.', 'Pro, meta, ana, telo. Pro jako příprava, meta jako mezi póly, ana jako „a na póly“, telo jako konec.'] },
  { n: 'Meióza: poloviční sada a promíchané karty', k: 'meioza', q: [1, 4, 7], t: [
    'Kdyby měla spermie i vajíčko 46 chromozomů, dítě by jich mělo 92. Pohlavní buňky proto vznikají meiózou, dvěma děleními po jediném zdvojení DNA.',
    'V <b>profázi I</b> se stane něco, co mitóza neumí: homologní chromozomy (jeden od matky, druhý od otce) se k sobě přiloží a vymění si kousky. To je <b>crossing-over</b>. V <b>anafázi I</b> se od sebe rozjedou <b>celé homologní chromozomy</b>, chromatidy drží pohromadě. Tady se počet snížil na polovinu, a proto je první dělení redukční.',
    'Druhé dělení vypadá jako mitóza: v anafázi II se rozejdou chromatidy. Výsledkem jsou čtyři různé haploidní buňky.'],
    tb: [['', 'Mitóza', 'Meióza'], ['Počet dělení', '1', '2'], ['Vzniknou', '2 buňky 2n', '4 buňky n'], ['Jsou stejné?', 'ano', 'ne'], ['Crossing-over', 'běžně ne', 'v profázi I'], ['K čemu', 'růst, hojení', 'pohlavní buňky']] },
  { n: 'Kolik různých gamet', q: [3], t: [
    'V metafázi I se každá dvojice homologů postaví náhodně: mateřský chromozom vlevo, otcovský vpravo, nebo obráceně. Dvojice o sobě navzájem nevědí. Každá přidá dvě možnosti a možnosti se násobí, takže kombinací je <b>2ⁿ</b>, kde n je počet dvojic.',
    'Crossing-over počet ještě mnohonásobně zvětší. Proto se sourozenci liší, i když mají stejné rodiče.'],
    pr: ['Organismus má 2n = 8. Kolik různých gamet může vytvořit bez crossing-overu?', ['2n = 8 znamená 8 chromozomů, tedy n = 4 dvojice.', 'Každá dvojice má dvě možnosti: 2 · 2 · 2 · 2.'], '2⁴ = 16. Častá chyba je dosadit do mocniny 8.'] },
  { n: 'Když se chromozomy nerozejdou', f: 'karyotyp', q: [6], t: [
    'Občas se dvojice v meióze nerozpojí. Jedna gameta pak má chromozom navíc a druhé chybí. Po oplození vznikne <b>trizomie</b> (tři kusy) nebo <b>monozomie</b> (jeden kus). Riziko roste s věkem matky, protože její vajíčka čekají rozdělaná v profázi I od doby, kdy byla sama v děloze.',
    'Zápis čti takhle: nejdřív celkový počet chromozomů, pak pohlavní. 45,X je tedy žena, které jeden chromozom X chybí. Chybějící nepohlavní chromozom zárodek téměř nikdy nepřežije.'],
    tb: [['Karyotyp', 'Syndrom'], ['47,XX,+21 nebo 47,XY,+21', 'Downův'], ['45,X', 'Turnerův (žena)'], ['47,XXY', 'Klinefelterův (muž)'], ['47,XX,+18 nebo 47,XY,+18', 'Edwardsův'], ['47,XX,+13 nebo 47,XY,+13', 'Patauův']] }
],
15: [
  { n: 'Slova, bez kterých to nejde', f: 'mendel', q: [6], t: [
    'Gen je úsek DNA pro určitou vlastnost, <b>alela</b> je jeho konkrétní verze. Od každého genu máš dvě alely, jednu od matky a jednu od otce. Když jsou stejné (AA, aa), jsi <b>homozygot</b>, když různé (Aa), <b>heterozygot</b>. <b>Genotyp</b> je zápis alel, <b>fenotyp</b> to, co je vidět nebo se dá změřit.',
    'Jak se dvě různé alely domluví? <b>Úplná dominance</b>: projeví se jen A, heterozygot vypadá jako AA. <b>Neúplná</b>: vznikne něco mezi, z červené a bílé je růžová. <b>Kodominance</b>: projeví se obě naplno vedle sebe, například krevní skupina AB má na krvinkách A i B.'],
    o: ['Růžové nocenky zkřížíš mezi sebou. Co vyroste?', 'Rr × Rr dá 1 RR : 2 Rr : 1 rr, tedy červené, růžové a bílé v poměru 1 : 2 : 1. U neúplné dominance se poměr fenotypů rovná poměru genotypů.'] },
  { n: 'Čtverec, který vyřeší skoro všechno', k: 'mendel', q: [0, 3], t: [
    'Nahoru napiš, jaké alely může dát matka, vlevo otec, a políčka vyplň. Každé políčko má pravděpodobnost 1/4. Recesivní nemoc se projeví jen u <b>aa</b>. Zdravý rodič nemocného dítěte tedy musí být Aa, jinak by dítě druhé „a“ nemělo odkud vzít.',
    'Nejčastější past je otázka na <b>zdravého</b> sourozence. Když víš, že je zdravý, políčko aa škrtneš. Zbydou tři políčka, AA, Aa, Aa, a dvě z nich jsou přenašeči. Šance je proto <b>2/3</b>, ne 2/4.',
    'Druhá past: každé dítě se losuje znovu. Když mají rodiče jedno nemocné, u dalšího je riziko pořád 25 %.'],
    pr: ['Žena, jejíž bratr má cystickou fibrózu, čeká dítě se zdravým přenašečem. Sama je zdravá, rodiče také. Jaké je riziko, že dítě onemocní?', ['Rodiče ženy jsou Aa × Aa. Žena je zdravá, přenašečka je s pravděpodobností 2/3.', 'Partner je přenašeč určitě, tedy 1.', 'Dva přenašeči mají nemocné dítě s pravděpodobností 1/4.', 'Vynásob: 2/3 · 1 · 1/4.'], '1/6, asi 17 %'] },
  { n: 'Dva geny najednou', q: [4, 7], t: [
    'Když geny leží na různých chromozomech, dědí se nezávisle a pravděpodobnosti se <b>násobí</b>. Nemusíš kreslit čtverec se 16 políčky. Vyřeš každý gen zvlášť a výsledky vynásob.',
    'Aa × Aa dá 3/4 dominantních a 1/4 recesivních. Pro dva geny je to 3/4 · 3/4 = 9/16 pro oba dominantní, a tak dále. Odtud je poměr 9 : 3 : 3 : 1.',
    'Počet druhů gamet spočítáš ještě rychleji: vezmi jen heterozygotní páry a umocni dvojku. Homozygotní pár CC dá vždy C, volbu nepřidá.'],
    pr: ['AaBb × aabb. Jaké fenotypy vzniknou?', ['Druhý rodič dá vždy ab, takže nic nezakryje. Fenotyp dítěte určí jen první rodič.', 'První rodič dá se stejnou pravděpodobností AB, Ab, aB, ab.', 'Vzniknou AaBb, Aabb, aaBb, aabb.'], '1 : 1 : 1 : 1. Takhle se pozná, jaké alely rodič skrývá, je to testovací křížení.'] },
  { n: 'Krevní skupiny: tři alely', f: 'krev', q: [1], t: [
    'Gen má v populaci tři alely, Iᴬ, Iᴮ a i. Každý člověk má jen dvě. Iᴬ a Iᴮ jsou vůči sobě kodominantní a obě přebijí i. Skupina A je tedy IᴬIᴬ nebo Iᴬi, skupina B obdobně, AB je jen IᴬIᴮ a <b>0 je jen ii</b>.',
    'Úlohy řeš od dítěte se skupinou 0. Má ii, takže od každého rodiče dostalo i. Tím hned víš, že rodič se skupinou A je Iᴬi. Rodič se skupinou AB žádné i nemá, a proto nemůže mít dítě se skupinou 0.'],
    pr: ['Matka má skupinu AB, otec 0. Jaké skupiny mohou mít děti?', ['Matka dá Iᴬ nebo Iᴮ, otec vždy i.', 'Možnosti jsou Iᴬi a Iᴮi.'], 'A nebo B, každá s pravděpodobností 50 %. Nikdy AB ani 0, tedy nikdy skupinu rodiče.'] },
  { n: 'Dědičnost vázaná na X', q: [2], t: [
    'Muž je XY, takže od genů na X má jen jednu kopii. Když je poškozená, nemá ji čím nahradit a onemocní. Žena má kopie dvě, a proto bývá jen <b>přenašečka</b>.',
    'Sleduj, odkud chromozomy putují. <b>Syn dostane X od matky</b> a Y od otce. Dcera dostane jedno X od každého. Z toho plyne všechno: hemofilik nepředá nemoc synovi (dá mu Y), ale každé dceři ano.',
    'Čti přesně, na co se otázka ptá. „Syn bude nemocný“ znamená vybírat jen mezi syny. „Dítě bude nemocný syn“ znamená vybírat mezi všemi.'],
    pr: ['Matka přenašečka XᴴXʰ, otec zdravý XᴴY. Jak dopadnou děti?', ['Dcery: XᴴXᴴ nebo XᴴXʰ, všechny zdravé, polovina přenašeček.', 'Synové: XᴴY nebo XʰY, polovina nemocných.', 'Mezi všemi dětmi je nemocný syn jedno políčko ze čtyř.'], 'Syn onemocní s pravděpodobností 50 %, libovolné dítě 25 %'] },
  { n: 'Celá populace: Hardy a Weinberg', f: 'srpky', q: [5], t: [
    'Představ si, že všechny alely populace nasypeš do jednoho pytle. Podíl alely A je p, podíl alely a je q a dohromady dají 1. Vytáhnout dvakrát A má pravděpodobnost p², dvakrát a <b>q²</b> a dvě různé <b>2pq</b> (dvojka proto, že na pořadí nezáleží).',
    'Jediné, co přímo vidíš, jsou recesivní homozygoti, tedy q². <b>Vždy začni odmocninou.</b> Pak dopočítej p = 1 − q a nakonec 2pq.',
    'Zákon platí ve velké populaci bez mutací, výběru a stěhování. Srpkovitá anémie na fotce ho porušuje: přenašeči jsou odolnější proti malárii, a proto alela v některých oblastech nemizí.'],
    pr: ['Recesivní nemoc má 1 člověk z 10 000. Kolik lidí jsou přenašeči?', ['q² = 0,0001, tedy q = 0,01.', 'p = 0,99.', '2pq = 2 · 0,99 · 0,01 ≈ 0,02.'], 'Asi 2 %, tedy každý padesátý. Přenašečů je mnohem víc než nemocných.'] }
],
16: [
  { n: 'Virus: návod bez továrny', f: 'fag', q: [4], t: [
    'Virus je nukleová kyselina zabalená v bílkovinné schránce (<b>kapsidě</b>). Nemá ribozomy, nevyrábí ATP a sám nedělá nic. Teprve v buňce se jeho návod začne číst a buňka vyrábí viry místo svých věcí. Obsahuje vždy <b>jen jednu</b> nukleovou kyselinu, DNA, nebo RNA.',
    'Lytický cyklus je rychlý: nové viry se složí a buňku roztrhnou. Při lyzogenním se virová DNA vloží do chromozomu bakterie a kopíruje se s ní. Probudit se může za mnoho generací.',
    '<b>Prion</b> je ještě jednodušší, je to jen špatně složená bílkovina bez nukleové kyseliny. Nakazí tím, že svým tvarem přinutí stejné bílkoviny v mozku, aby se složily špatně také. Plazmid je naopak čistá DNA.'],
    o: ['Proč na chřipku nepomůže penicilin?', 'Penicilin ničí stavbu bakteriální stěny. Virus stěnu nemá a nic nestaví, dělá to za něj naše buňka.'] },
  { n: 'Bakterie a Gramovo barvení', f: 'mutans', q: [5], t: [
    'Bakterie má kruhový chromozom, často i malé kroužky navíc, <b>plazmidy</b>, a kolem membrány stěnu z <b>peptidoglykanu</b>. Podle stěny se dělí na dvě skupiny a pozná se to barvením.',
    'Nejdřív se všechno obarví fialově a pak se opláchne alkoholem. <b>Grampozitivní</b> bakterie mají stěnu silnou jako svetr a fialovou udrží. <b>Gramnegativní</b> mají jen tenkou vrstvu a navíc vnější membránu, tu alkohol poruší a barva se vyplaví. Nakonec se dobarví růžově.',
    'Vnější membrána gramnegativních bakterií je pro lékaře důležitá: hůř propouští některá antibiotika a obsahuje endotoxin.'],
    tb: [['', 'Grampozitivní', 'Gramnegativní'], ['Barva', 'fialová', 'růžová'], ['Peptidoglykan', 'silný', 'tenký'], ['Vnější membrána', 'ne', 'ano'], ['Příklad', 'streptokok, stafylokok', 'Escherichia coli']] },
  { n: 'Tři způsoby, jak si předat geny', q: [2], t: [
    'Bakterie se množí dělením, takže by měly být všechny stejné. Přesto se odolnost proti antibiotikům šíří rychle, protože si bakterie umí geny předávat.',
    'Při <b>konjugaci</b> se dvě bakterie spojí můstkem (pilusem) a jedna pošle druhé plazmid. Při <b>transformaci</b> bakterie nasaje volnou DNA, která zbyla po mrtvé buňce. Při <b>transdukci</b> geny omylem přenese bakteriofág.',
    'Slovo translace sem nepatří, to je překlad mRNA do bílkoviny. V testu bývá jako návnada, protože zní podobně.'],
    o: ['Jak si je nesplést?', 'Kon-jugace: kontakt dvou buněk. Trans-dukce: dopravuje virus (dukt, dovést). Trans-formace: buňka sama přijme cizí DNA a změní se.'] },
  { n: 'Jak fungují antibiotika', f: 'disky', q: [1, 7], t: [
    'Dobrý lék zasáhne něco, co má bakterie, a my ne. <b>Penicilin</b> zablokuje enzym, který spojuje vlákna peptidoglykanu. Rostoucí bakterie si pak udělá děravou stěnu, osmózou do ní vnikne voda a praskne. Jiná antibiotika (tetracykliny, makrolidy) blokují ribozomy 70S.',
    'Na misce zjistíš, co na konkrétní bakterii zabírá. Z disku se do okolí šíří antibiotikum. Kde bakterie nevyrostla, zůstane <b>čirá zóna</b>, bakterie je <b>citlivá</b>. Když porost sahá až k disku, je odolná, tedy rezistentní.',
    'Rezistence nevzniká tak, že by si bakterie zvykla. Náhodná mutace už v populaci je a antibiotikum jen vybije ostatní. Je to přírodní výběr v přímém přenosu.'],
    o: ['Proč se antibiotika mají dobrat celá?', 'Lékař dávku volí tak, aby zahynuly i odolnější bakterie. Délku léčby ale vždy určuje lékař, u některých nemocí dnes stačí kratší, než se dávalo dřív.'] },
  { n: 'Houby stojí blíž k nám než k rostlinám', f: 'penicillium', q: [3], t: [
    'Houba nemá chlorofyl, je <b>heterotrofní</b>. Do okolí vypustí enzymy, potravu rozloží venku a živiny nasaje vlákny (hyfami). Zásobní cukr je <b>glykogen</b>, stejně jako u nás, a stěnu má z <b>chitinu</b>, ze kterého mají krunýř i členovci.',
    'Jádro i mitochondrie má jako každé eukaryotum. Kvasinky jsou houby jednobuněčné, množí se pučením a bez kyslíku mění cukr na ethanol a CO₂.',
    'Penicillium na fotce patří mezi vřeckovýtrusné. Na štětičkách vyrůstají výtrusy, kterými se šíří.'],
    o: ['Co tvoří lišejník?', 'Houba a řasa nebo sinice. Fotosyntetizující partner dodá cukr, houba vodu a ochranu.'] },
  { n: 'Kdo způsobuje kterou nemoc', q: [0, 6], t: [
    'U nemocí se ptej na původce, protože podle něj se léčí. Bakterie zabírají na antibiotika, viry ne. Proti virům se dá hlavně očkovat.',
    'Klíště přenáší dvě nemoci, které se rády pletou. <b>Encefalitida</b> je virová a očkovat se proti ní dá. <b>Borelióza</b> je bakteriální a léčí se antibiotiky.',
    '<b>HIV</b> je retrovirus. Má RNA a enzym reverzní transkriptázu, který ji přepíše do DNA a ta se vloží do našeho chromozomu. Napadá pomocné T-lymfocyty (CD4⁺), které celou obranu řídí. Když jich ubude, přestane fungovat buněčná i protilátková imunita a člověk onemocní nákazami, které by zdravý ani nepoznal.'],
    tb: [['Původce', 'Nemoci'], ['Virus', 'chřipka, spalničky, vzteklina, klíšťová encefalitida, opar, žloutenky A, B, C'], ['Bakterie', 'tuberkulóza, tetanus, syfilis, angína, borelióza, kaz'], ['Prvok', 'malárie, toxoplazmóza'], ['Houba', 'kandidóza (moučnivka), plísně kůže'], ['Prion', 'Creutzfeldtova–Jakobova nemoc']] }
],
17: [
  { n: 'Dvě potrubí v jednom stonku', f: 'svazek', q: [1, 4], t: [
    'List potřebuje vodu z kořene a kořen potřebuje cukr z listu. Rostlina má proto dvě oddělená potrubí. <b>Xylém</b> (dřevo) vede vodu s minerály jen nahoru. Tvoří ho mrtvé duté buňky, vlastně trubky. <b>Floém</b> (lýko) vede sacharózu tam, kde je potřeba, nahoru do květu i dolů do kořene. Jeho sítkovice jsou živé.',
    'Podle svazků poznáš i skupinu rostlin. <b>Jednoděložné</b> (trávy, lilie, orchideje) je mají roztroušené, listy mají souběžnou žilnatinu a květ je po třech. <b>Dvouděložné</b> mají svazky v kruhu, žilnatinu síťnatou a květ po čtyřech nebo pěti. Mezi jejich xylémem a floémem je kambium, a proto mohou tloustnout.'],
    o: ['Když strom oloupeš dokola o kůru, uschne. Proč, když voda teče dřevem?', 'S kůrou odejde lýko. Voda do listů teče dál, ale cukr už nedojde do kořenů. Kořeny po čase zahynou a s nimi celý strom.'] },
  { n: 'Co táhne vodu do koruny', f: 'pruduch', q: [5], t: [
    'Strom nemá srdce. Voda se vypařuje z listů, tomu se říká <b>transpirace</b>, a molekuly vody drží za ruce vodíkovými vazbami (koheze). Každá, která odejde, za sebou táhne další, celý sloupec až od kořene. Zespodu trochu pomáhá kořenový vztlak.',
    'Vypařování řídí <b>průduch</b>, štěrbina mezi dvěma svěracími buňkami. Když do nich vstoupí K⁺, přijde za ním osmózou voda, stoupne turgor, buňky se napnou, prohnou a štěrbina se otevře. Za sucha pošle rostlina hormon <b>kyselinu abscisovou</b>, draslík odejde, buňky splasknou a průduch se zavře.',
    'Rostlina si tak pořád vybírá: otevřít a nabrat CO₂, nebo zavřít a ušetřit vodu.'],
    o: ['Proč se svěrací buňka prohne, a ne jen nafoukne?', 'Stěnu u štěrbiny má tlustší. Slabší vnější stěna se natáhne víc, buňka se proto ohne jako banán a štěrbina se rozevře.'] },
  { n: 'Fotosyntéza ve dvou krocích', k: 'fotosynteza', q: [0, 3], t: [
    'Celá rovnice je 6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O. Uvnitř jsou ale dva různé děje.',
    '<b>Světelná fáze</b> běží na membráně thylakoidů, kde je chlorofyl. Světlo vyrazí z chlorofylu elektrony a ty musí něco nahradit, proto se štěpí <b>voda</b>. Odpadem je <b>kyslík</b>, ziskem ATP a NADPH. Kyslík, který dýcháš, je tedy z vody, ne z CO₂.',
    '<b>Calvinův cyklus</b> běží ve stromatu, v tekutině kolem. Enzym RuBisCO naváže CO₂ a pomocí ATP a NADPH z něj vznikne cukr. Říká se mu temnostní, ale neznamená to v noci. Jen světlo nepotřebuje přímo. Po setmění mu brzy dojde ATP a zastaví se.'],
    o: ['Rostlině dáš vodu s těžkým kyslíkem ¹⁸O. Kde ho najdeš?', 'V uvolněném O₂. Tímhle pokusem se původ kyslíku opravdu prokázal.'] },
  { n: 'Rostlina také dýchá', q: [7], t: [
    'Dýchání (rozklad cukru v mitochondriích) běží v každé živé buňce rostliny <b>pořád</b>, ve dne i v noci. Fotosyntéza jen na světle a jen v zelených buňkách.',
    'Za jasného dne vyrobí rostlina kyslíku víc, než spotřebuje, a proto ho navenek vydává. Ve tmě zůstane jen dýchání, takže přijímá O₂ a vydává CO₂. Někde mezi tím je tolik světla, že se oba děje právě vyrovnají, a rostlina plyny s okolím nevyměňuje. Tomu se říká kompenzační bod.'],
    o: ['Dýchá kořen?', 'Ano, a kyslík potřebuje z půdy. Přemokřená rostlina proto uschne, i když stojí ve vodě: kořeny se udusí a přestanou vodu nabírat.'] },
  { n: 'Květ a dvojí oplození', f: 'lilie', q: [2], t: [
    'Pylové zrno se zachytí na blizně a proroste láčkou až k vajíčku. Láčka přinese <b>dvě</b> spermatické buňky, obě haploidní (n). První oplodí vaječnou buňku a vznikne <b>zygota, 2n</b>, budoucí zárodek. Druhá splyne s centrálním jádrem zárodečného vaku, které je 2n, a vznikne <b>endosperm, 3n</b>, tedy zásoba živin.',
    'Bílá mouka je právě endosperm. Z vajíčka je potom semeno, ze semeníku plod.',
    'Pojem rodozměna: u rostlin se střídá haploidní generace (gametofyt) a diploidní (sporofyt). Zelená rostlinka mechu je n, kapradina a strom jsou 2n. U květu se gametofyt zmenšil na pylové zrno a zárodečný vak.'],
    o: ['Tělní buňky rostliny mají 24 chromozomů. Kolik jich má endosperm?', '2n = 24, tedy n = 12 a endosperm 3n = 36.'] },
  { n: 'Rostlinné hormony', q: [6], t: [
    'Rostlina nemá nervy, domlouvá se hormony. Test se ptá hlavně na to, který co dělá, a stačí si ke každému pamatovat jeden obraz.',
    'Za obrácení stonku ke světlu může <b>auxin</b>. Hromadí se na stinné straně, buňky se tam víc prodlouží a stonek se ohne ke světlu. Auxin z vrcholu také brzdí postranní pupeny, a proto se keř po sestřižení rozvětví.'],
    tb: [['Hormon', 'Co dělá'], ['Auxin', 'prodlužování buněk, zakořenění, ohyb ke světlu'], ['Giberelin', 'růst stonku, klíčení semen'], ['Cytokinin', 'dělení buněk, oddaluje stárnutí listů'], ['Ethylen', 'plyn, zrání plodů, opad listů'], ['Kyselina abscisová', 'zavírá průduchy, brzdí růst, spánek semen']] }
],
18: [
  { n: 'Tři vrstvy, ze kterých vzniklo celé tělo', q: [0], t: [
    'Krátce po oplození má zárodek obratlovce tři vrstvy buněk, <b>zárodečné listy</b>. Vnější <b>ektoderm</b> dá povrch a to, čím vnímáme okolí. Vnitřní <b>entoderm</b> vystele trubici, kterou prochází potrava a vzduch. Prostřední <b>mezoderm</b> je všechno mezi tím.',
    'Překvapivé je, že nervová soustava je z ektodermu. Část povrchu na zádech zárodku se totiž prohne do žlábku, žlábek se uzavře do trubice a z té je mozek a mícha. Z povrchu je i zubní sklovina. Zubovina a dřeň vznikají z buněk neurální lišty, a tedy vlastně také z ektodermu.'],
    tb: [['List', 'Co z něj je'], ['Ektoderm', 'pokožka, vlasy, nehty, nervy, mozek, sklovina'], ['Mezoderm', 'svaly, kosti, krev, srdce, ledviny, škára'], ['Entoderm', 'výstelka střeva a plic, játra, slinivka']] },
  { n: 'Obratlovci krok za krokem', q: [2, 3], t: [
    'Na souš se obratlovci dostávali postupně a každá skupina přidala něco nového. Ryba žene krev jedním okruhem, srdce má <b>1 síň a 1 komoru</b>. S plícemi přibyl druhý okruh. Obojživelník má <b>2 síně a 1 komoru</b>, takže se krev trochu mísí. Plaz už má komoru zčásti přepaženou (krokodýl úplně). Ptáci a savci mají <b>4 oddíly</b> a krev nemísí, proto si mohou dovolit stálou tělesnou teplotu.',
    'Druhý skok je vajíčko. Obojživelník ho klade do vody, na suchu by vyschlo. Plazi, ptáci a savci mají zárodek v plodových obalech s vlastní „louží“, v amniové tekutině. Proto se jim říká <b>Amniota</b>. Ptakopysk vejce klade, ale je to savec, a tedy také amniot.'],
    tb: [['Skupina', 'Srdce', 'Amniota'], ['Ryby', '1 síň, 1 komora', 'ne'], ['Obojživelníci', '2 síně, 1 komora', 'ne'], ['Plazi', '2 síně, komora zčásti dělená', 'ano'], ['Ptáci, savci', '2 síně, 2 komory', 'ano']] },
  { n: 'Podobný neznamená příbuzný', f: 'archaeopteryx', q: [1], t: [
    '<b>Homologické</b> orgány mají stejný původ, i když slouží různě. Lidská ruka, ploutev velryby a křídlo netopýra mají stejné kosti ve stejném pořadí, protože je mají po společném předkovi. <b>Analogické</b> orgány dělají totéž, ale vznikly nezávisle. Křídlo mouchy je záhyb pokožky, křídlo ptáka přestavěná přední končetina.',
    'Ptej se tedy: vzniklo to ze stejné části těla společného předka? Křídlo ptáka a netopýra je zajímavý případ. Jako přední končetiny jsou homologické, jako křídla vznikla dvakrát nezávisle.',
    '<b>Rudiment</b> je zakrnělý zbytek, který mají všichni (kostrč, slepé střevo). <b>Atavismus</b> je starý znak, který se objeví jen u některého jedince, například ocásek. Archaeopteryx na úvodní fotce má peří jako pták a zuby a ocas jako plaz.'],
    o: ['Tělo delfína a žraloka: homologie, nebo analogie?', 'Podobný tvar těla je analogie, vynutila si ho voda. Delfín je savec a jeho předci žili na souši.'] },
  { n: 'Výběr a náhoda', f: 'drsnokridlec', q: [4], t: [
    'Evoluce je změna četnosti alel v populaci. <b>Mutace</b> vytvoří novou alelu náhodně, bez ohledu na to, co se hodí. <b>Přírodní výběr</b> pak náhodný není: kdo se na začouzené kůře lépe schová, spíš přežije a má víc potomků.',
    '<b>Genetický drift</b> je čistá náhoda. Když hodíš mincí tisíckrát, bude panna asi v polovině. Když jen čtyřikrát, může padnout čtyřikrát. V malé populaci proto může alela vymizet, i když nikomu nevadila. Extrém je hrdlo lahve, kdy přežije jen pár jedinců, nebo efekt zakladatele, kdy pár jedinců osídlí ostrov.',
    'Genový tok je přesun alel, když se jedinci mezi populacemi stěhují.'],
    o: ['Žirafa má dlouhý krk, protože se natahovala. Co je na větě špatně?', 'Natahování se nezapíše do pohlavních buněk, takže se nedědí. Delší krk vznikl tak, že náhodně delší žirafy měly víc potomků.'] },
  { n: 'Kam se ztratí devadesát procent energie', q: [5], t: [
    'Rostliny (<b>producenti</b>) zachytí energii světla. Býložravec je konzument 1. řádu, jeho lovec 2. řádu. <b>Dekompozitoři</b> (houby, bakterie) rozloží zbytky a vrátí minerály do půdy. Látky tak kolují dokola, energie ne, ta jen protéká a odchází jako teplo.',
    'Do dalšího patra přejde jen asi <b>10 %</b>. Zbytek zvíře prodýchá, zahřeje se jím, pohybuje se nebo potravu vůbec nestráví. Proto je lvů málo a potravní řetězec mívá nejvýš čtyři až pět článků.'],
    pr: ['Producenti zachytí 10 000 kJ. Kolik zbude na masožravce, který loví býložravce?', ['Býložravec: 10 % z 10 000 = 1 000 kJ.', 'Masožravec: 10 % z 1 000 = 100 kJ.'], '100 kJ. Počítej šipky mezi patry, ne patra: od rostliny k masožravci jsou dvě.'] },
  { n: 'Kdo s kým žije', q: [6, 7], t: [
    'Vztah dvou druhů popiš znaménky. <b>Mutualismus</b> je + a +, například houba a kořen stromu (<b>mykorhiza</b>): houba přinese vodu a minerály, strom zaplatí cukrem. <b>Komenzalismus</b> je + a 0, <b>parazitismus</b> + a −.',
    'Paraziti často střídají hostitele. V <b>definitivním</b> hostiteli se rozmnožují pohlavně, v <b>mezihostiteli</b> žijí larvy. U tasemnice jsme definitivní hostitel my a nakazíme se nedovařeným masem, ve kterém je boubel. U malárie je to obráceně: definitivním hostitelem je komár, my jsme jen mezihostitel.'],
    tb: [['Parazit', 'Mezihostitel'], ['Tasemnice bezbranná', 'skot'], ['Tasemnice dlouhočlenná', 'prase'], ['Motolice jaterní', 'vodní plž (bahnatka, plovatka)'], ['Zimnička malarická', 'člověk']],
    o: ['Jak si zapamatovat tasemnice?', 'Bezbranná nemá háčky a je v hovězím. Dlouhočlenná háčky má a je ve vepřovém. Prase má kly, tak má háčky i jeho tasemnice.'] }
]
};
