// Další kresby k výkladu. Tři způsoby ovládání: posuvníky (z kresby.js), kroky (Zpět a Dál) a volby (tlačítka).
// vlastní funkce, ne jen blok { }: se samotným blokem appka v Safari 16 spadla
(function () {
const { cz, T, sipka, posuvniky, pevne, INK, BILA, CERV, MODRA, VODA } = KRESBY.pomucky, K = KRESBY;
const STRED = 'text-anchor="middle"', TMAVA = '#4a0d24', ZLUTA = '#ffd23f', TELO = '#ffd2cb';
const kostra = (nadpis, vb, dole) => `<h3>${nadpis}</h3><svg viewBox="0 0 ${vb}" role="img" aria-label="${nadpis}"></svg><div aria-live="polite"><p class="vysl"></p><p></p></div>${dole}`;
// kroky: [[název, text], …], kresli(i) vrátí obsah SVG
function kroky(el, nadpis, vb, k, kresli, dal = 'Další krok') {
  let i = 0;
  el.innerHTML = kostra(nadpis, vb, `<div class="rada"><button type="button" class="tl tiche" data-d="-1">Zpět</button><button type="button" class="tl modre" data-d="1">${dal}</button></div>`);
  const svg = el.querySelector('svg'), p = el.querySelectorAll('div p');
  const obnov = () => { svg.innerHTML = kresli(i); svg.setAttribute('aria-label', `${nadpis}, ${k[i][0].replace(/<[^>]+>/g, '')}`); p[0].innerHTML = `${i + 1}. ${pevne(k[i][0])}`; p[1].innerHTML = pevne(k[i][1]); };
  el.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { i = (i + +b.dataset.d + k.length) % k.length; obnov(); } });
  obnov();
}
// volby: [[klíč, popisek, [hodnoty], začátek], …], kresli(stav) vrátí [SVG, nadpis, text]
function volby(el, nadpis, vb, sk, kresli) {
  const h = Object.fromEntries(sk.map(s => [s[0], s[3]]));
  el.innerHTML = kostra(nadpis, vb, sk.map(s => `<div class="volby" role="group" aria-label="${s[1]}"><span>${s[1]}</span>${s[2].map(x => `<button type="button" data-k="${s[0]}" data-v="${x}">${x}</button>`).join('')}</div>`).join(''));
  const svg = el.querySelector('svg'), p = el.querySelectorAll('div p');
  const obnov = () => {
    const [s, a, b] = kresli(h);
    svg.innerHTML = s; p[0].innerHTML = pevne(a); p[1].innerHTML = pevne(b);
    el.querySelectorAll('[data-k]').forEach(t => t.setAttribute('aria-pressed', h[t.dataset.k] === t.dataset.v));
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { h[b.dataset.k] = b.dataset.v; obnov(); } });
  obnov();
}
const cislo = (x, y, n) => `<circle cx="${x}" cy="${y}" r="16" fill="var(--blue)" stroke="${BILA}" stroke-width="4"/><text x="${x}" y="${y + 6}" ${STRED} style="fill:#fff;font-weight:700;font-size:16px">${n}</text>`;

// ---------- dělení buněk: 2n = 4, od matky červené, od otce modré ----------
const M = CERV, O = '#3f5fe0';
const tah = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
const iks = (x, y, h, c, c2) => tah(`M${x - 9} ${y - h / 2}Q${x + 6} ${y} ${x - 9} ${y + h / 2}`, c) + tah(`M${x + 9} ${y - h / 2}Q${x - 6} ${y} ${x + 9} ${y + h / 2}`, c) + (c2 ? tah(`M${x + 5} ${y + h * .3}L${x + 9} ${y + h / 2}`, c2) : '') + `<circle cx="${x}" cy="${y}" r="3.500" fill="${BILA}"/>`;
const vecko = (x, y, h, c, s, c2) => tah(`M${x + 9 * s} ${y - h / 2}Q${x - 9 * s} ${y} ${x + 9 * s} ${y + h / 2}`, c) + (c2 ? tah(`M${x + 6 * s} ${y + h * .34}L${x + 9 * s} ${y + h / 2}`, c2) : '');
const bunka = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${TELO}" stroke="${INK}" stroke-width="4"/>`;
const jadro = (x, y, rx, ry, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff3ec" stroke="${TMAVA}" stroke-width="2.500" ${o}/>`;
const vretenko = (p, x1, x2) => p.map(([x, y]) => `<path d="M${x1} 110L${x} ${y}L${x2} 110" fill="none" stroke="#a0607a" stroke-width="1.500"/>`).join('') + [x1, x2].map(x => `<circle cx="${x}" cy="110" r="5" fill="${TMAVA}"/>`).join('');
K.mitoza = el => kroky(el, 'Mitóza v buňce se 4 chromozomy', '360 220', [
  ['Interfáze, konec G₂', 'DNA je zdvojená, ale rozvolněná jako klubko nití. Chromozomů 4, molekul DNA 8.'],
  ['Profáze', 'Nitě se smotají do krátkých chromozomů, každý má dvě chromatidy. Jaderný obal se rozpadá.'],
  ['Metafáze', 'Vřeténko chytilo každý chromozom z obou stran a srovnalo je do roviny.'],
  ['Anafáze', 'Centromery se rozpojily, <b>chromatidy</b> jedou k pólům. Chromozomů je teď 8, molekul DNA pořád 8.'],
  ['Telofáze', 'Kolem obou sad vzniká nové jádro a buňka se uprostřed zaškrcuje.'],
  ['Dvě stejné buňky', 'Každá má 4 chromozomy jako na začátku, dva od matky a dva od otce.']], i => {
  const mista = [[180, 50, 34, M], [180, 95, 34, O], [180, 135, 22, M], [180, 169, 22, O]];
  if (i === 0) return bunka(180, 110, 150, 98) + jadro(180, 110, 84, 62) + [[M, 'M118 90c20-30 30 24 50 4s14 40 40 12 24-20 30 4'], [O, 'M122 124c16 26 34-20 52 6s30-30 44-4 14 20 22-6'], [M, 'M150 78c14 16 26-14 40 2s24-4 30 6'], [O, 'M148 146c18-14 24 16 42 0s26 6 34-4']].map(([c, d]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join('');
  if (i === 1) return bunka(180, 110, 150, 98) + jadro(180, 110, 92, 70, 'stroke-dasharray="14 10"') + iks(134, 96, 40, M) + iks(216, 78, 40, O) + iks(176, 142, 26, M) + iks(230, 132, 26, O);
  if (i === 2) return bunka(180, 110, 150, 98) + vretenko(mista, 56, 304) + mista.map(m => iks(...m)).join('');
  if (i === 3) return bunka(180, 110, 158, 98) + mista.map(([, y, h, c]) => vecko(112, y, h, c, 1) + vecko(248, y, h, c, -1)).join('') + sipka(166, 110, 138, 110, TMAVA, 4) + sipka(194, 110, 222, 110, TMAVA, 4);
  const obsah = x => jadro(x, 110, 46, 58) + vecko(x - 18, 90, 34, M, 1) + vecko(x + 16, 84, 34, O, -1) + vecko(x - 14, 136, 22, M, 1) + vecko(x + 14, 134, 22, O, -1);
  if (i === 4) return `<path d="M180 62C150 20 26 20 26 110s124 90 154 48c30 42 154 42 154-48s-124-90-154-48Z" fill="${TELO}" stroke="${INK}" stroke-width="4"/>` + obsah(98) + obsah(262);
  return bunka(92, 110, 78, 86) + bunka(268, 110, 78, 86) + obsah(92) + obsah(268);
});
K.meioza = el => kroky(el, 'Meióza v buňce se 4 chromozomy', '360 220', [
  ['Profáze I', 'Homologní chromozomy se přiložily k sobě a vyměnily si konce. To je <b>crossing-over</b>.'],
  ['Metafáze I', 'Do roviny se staví celé <b>dvojice</b>. Který chromozom stojí vlevo, je náhoda.'],
  ['Anafáze I', 'Rozcházejí se celé <b>homologní chromozomy</b>. Chromatidy drží spolu.'],
  ['Po prvním dělení', 'Dvě buňky, každá má jen 2 chromozomy. Počet klesl na polovinu. DNA se už znovu nezdvojuje.'],
  ['Anafáze II', 'Teprve teď se rozejdou <b>chromatidy</b>, stejně jako v mitóze.'],
  ['Čtyři různé buňky', 'Každá má 2 chromozomy (n) a díky výměně je každá jiná.']], i => {
  if (i === 0) return bunka(180, 110, 150, 98) + jadro(180, 110, 100, 74, 'stroke-dasharray="14 10"') + iks(136, 104, 52, M, O) + iks(159, 104, 52, O, M) + iks(212, 116, 34, M, O) + iks(235, 116, 34, O, M);
  if (i === 1) return bunka(180, 110, 150, 98) + vretenko([[168, 72], [192, 72], [168, 150], [192, 150]].map(([x, y]) => [x, y]), 56, 304) + iks(167, 72, 52, M, O) + iks(193, 72, 52, O, M) + iks(167, 150, 34, O, M) + iks(193, 150, 34, M, O);
  if (i === 2) return bunka(180, 110, 158, 98) + iks(104, 76, 52, M, O) + iks(256, 76, 52, O, M) + iks(104, 146, 34, O, M) + iks(256, 146, 34, M, O) + sipka(164, 110, 134, 110, TMAVA, 4) + sipka(196, 110, 226, 110, TMAVA, 4);
  if (i === 3) return bunka(92, 110, 78, 86) + bunka(268, 110, 78, 86) + iks(92, 82, 52, M, O) + iks(92, 146, 34, O, M) + iks(268, 82, 52, O, M) + iks(268, 146, 34, M, O);
  if (i === 4) return bunka(92, 110, 82, 92) + bunka(268, 110, 82, 92) + [[92, M, O], [268, O, M]].map(([x, a, b]) => vecko(x - 34, 80, 46, a, 1) + vecko(x + 34, 80, 46, a, -1, b) + vecko(x - 34, 144, 30, b, 1) + vecko(x + 34, 144, 30, b, -1, a) + sipka(x - 4, 112, x - 26, 112, TMAVA, 4) + sipka(x + 4, 112, x + 26, 112, TMAVA, 4)).join('');
  return [[48, M, O, ''], [136, M, O, 1], [224, O, M, ''], [312, O, M, 1]].map(([x, a, b, v]) => bunka(x, 110, 40, 68) + vecko(x, 84, 46, a, 1, v && b) + vecko(x, 142, 30, b, 1, v && a)).join('');
});

K.fotosynteza = el => kroky(el, 'Chloroplast při práci', '360 270', [
  ['Světlo dopadne na chlorofyl', 'V membráně thylakoidu vyrazí z chlorofylu elektrony s velkou energií.'],
  ['Voda se rozštěpí', 'Chlorofyl si chybějící elektrony vezme z vody. Zbude H⁺ a <b>kyslík</b>, který z listu odejde.'],
  ['Vznikne ATP a NADPH', 'Elektrony putují membránou a jejich energie se uloží do dvou nosičů. Tím světelná fáze končí.'],
  ['Calvinův cyklus naváže CO₂', 'Ve stromatu enzym RuBisCO připojí CO₂ na pětiuhlíkatý cukr. Spotřebuje se ATP a NADPH.'],
  ['Vznikne cukr', 'Na jednu glukózu je potřeba 6 molekul CO₂. Prázdné nosiče ADP a NADP⁺ se vrátí k thylakoidům.']], i => {
  const z = (k, s) => `<g opacity="${i === k ? 1 : i > k ? .45 : 0}">${s}</g>`, thyl = (x, y, n) => [...Array(n)].map((_, j) => `<rect x="${x}" y="${y + j * 14}" width="70" height="11" rx="5.500" fill="#2f8a4a" stroke="#174d27" stroke-width="2"/>`).join('');
  return `<ellipse cx="180" cy="148" rx="170" ry="92" fill="#bfe3a8" stroke="#2f8a4a" stroke-width="5"/>` + thyl(48, 112, 5) + `<path d="M118 146H134" stroke="#174d27" stroke-width="5"/>` +
    `<path d="M277 110.700A44 44 0 1 1 233.700 118.300" fill="none" stroke="${TMAVA}" stroke-width="5"/>` + sipka(232, 120, 249, 107, TMAVA, 4) +
    `<text x="262" y="150" ${STRED} style="fill:${TMAVA};font-size:15px">Calvinův</text><text x="262" y="168" ${STRED} style="fill:${TMAVA};font-size:15px">cyklus</text><text x="83" y="202" ${STRED} style="fill:${TMAVA}">thylakoidy</text><text x="262" y="218" ${STRED} style="fill:${TMAVA}">stroma</text>` +
    z(0, `<circle cx="34" cy="30" r="17" fill="${ZLUTA}" stroke="${INK}" stroke-width="3"/>` + sipka(48, 48, 72, 104, '#e8a800', 6)) +
    z(1, T(10, 262, 'H₂O') + sipka(22, 246, 42, 180, MODRA, 5) + sipka(98, 106, 122, 36, MODRA, 5) + T(112, 26, 'O₂')) +
    z(2, sipka(130, 140, 212, 140, '#c93d56', 5) + `<text x="170" y="130" ${STRED} style="fill:${TMAVA};font-size:15px">ATP</text><text x="170" y="166" ${STRED} style="fill:${TMAVA};font-size:15px">NADPH</text>`) +
    z(3, sipka(262, 34, 262, 102, MODRA, 5) + T(262, 24, 'CO₂', STRED)) +
    z(4, sipka(294, 188, 318, 240, '#c93d56', 6) + T(300, 262, 'cukr', STRED));
});

K.sarkomera = el => posuvniky(el, 'Stah jedné sarkomery', '360 214', [['s', 'Stah', 0, 100, 5, 0, v => v + ' %']], ({ s }) => {
  const L = 310 - s * .9, a = 180 - L / 2, b = 180 + L / 2, mA = 95, mB = 265, akt = 104, H = Math.max(0, L - 2 * akt);
  const rady = [52, 78, 104].map(y => `<path d="M${a} ${y}H${a + akt}M${b} ${y}H${b - akt}" stroke="${MODRA}" stroke-width="5" stroke-linecap="round"/>`).join('') +
    [65, 91].map(y => `<path d="M${mA} ${y}H${mB}" stroke="${CERV}" stroke-width="9" stroke-linecap="round"/>` + [...Array(9)].map((_, j) => { const x = mA + 6 + j * 19.6; return x > 164 && x < 196 ? '' : `<path d="M${x} ${y}l${x < 180 ? -5 : 5}-8M${x} ${y}l${x < 180 ? -5 : 5} 8" stroke="${CERV}" stroke-width="3"/>`; }).join('')).join('');
  const kota = (x1, x2, y, t, c = INK) => `<path d="M${x1} ${y}H${x2}M${x1} ${y - 6}v12M${x2} ${y - 6}v12" stroke="${c}" stroke-width="2.500"/>` + T((x1 + x2) / 2, y + 19, t, STRED);
  return [`<path d="M${a} 36V120M${b} 36V120" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>` + rady + T(a, 26, 'Z', STRED) + T(b, 26, 'Z', STRED) + kota(mA, mB, 142, 'A-proužek') + kota(a, mA, 142, 'I') + kota(mB, b, 142, 'I') + (H > 3 ? kota(180 - H / 2, 180 + H / 2, 186, 'H-zóna') : T(180, 200, 'H-zóna zmizela', STRED)),
    s === 0 ? 'Sval je uvolněný' : s < 100 ? 'Aktin se zasouvá mezi myozin' : 'Úplný stah', `Sarkomera má ${cz(L / 310 * 2.6)} µm. A-proužek je pořád stejný, 1,4 µm. I‑proužek a H‑zóna se zkracují. Modrý je aktin, červený myozin.`];
});

K.transfuze = el => volby(el, 'Převod červených krvinek', '360 190', [['d', 'Krvinky dárce', ['A', 'B', 'AB', '0'], 'A'], ['p', 'Příjemce má skupinu', ['A', 'B', 'AB', '0'], 'B']], ({ d, p }) => {
  const anti = ['A', 'B'].filter(x => !p.includes(x)), zle = anti.filter(x => d.includes(x)), BAR = { A: ZLUTA, B: '#8ea2ff' };
  const krv = (x, y, r) => { const n = 10; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${CERV}"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#ea6a78"/>` + (d === '0' ? '' : [...Array(n)].map((_, j) => { const u = 2 * Math.PI * j / n, t = d === 'AB' ? 'AB'[j % 2] : d, X = x + (r + 4) * Math.cos(u), Y = y + (r + 4) * Math.sin(u); return t === 'A' ? `<path d="M${X} ${Y - 7}l7 12h-14Z" fill="${BAR.A}" stroke="${TMAVA}" stroke-width="1.500"/>` : `<circle cx="${X}" cy="${Y}" r="6" fill="${BAR.B}" stroke="${TMAVA}" stroke-width="1.500"/>`; }).join('')); };
  const y = (x, yy, t, u = 0) => `<g transform="translate(${x} ${yy}) rotate(${u})"><path d="M0 14V0L-9-12M0 0L9-12" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 14V0L-9-12M0 0L9-12" fill="none" stroke="${BAR[t]}" stroke-width="4" stroke-linecap="round"/></g>`;
  const pl = anti.length ? [[284, 42], [326, 68], [292, 94], [330, 120], [286, 142]].map(([x, yy], j) => y(x, yy, anti[j % anti.length], j * 50)).join('') : '';
  const bunky = zle.length ? krv(70, 62, 27) + krv(128, 74, 27) + krv(92, 116, 27) + krv(154, 128, 27) + y(99, 62, zle[0], 90) + y(84, 92, zle.at(-1), 10) + y(124, 104, zle[0], 60) : krv(58, 54, 24) + krv(134, 66, 24) + krv(76, 124, 24) + krv(158, 134, 24);
  return [`<rect x="4" y="14" width="352" height="150" rx="26" fill="#fff1d6"/>` + bunky + pl + (anti.length ? '' : `<text x="286" y="92" ${STRED} style="fill:${TMAVA}">bez protilátek</text>`) + T(100, 184, 'krvinky dárce', STRED) + T(296, 184, 'plazma příjemce', STRED),
    zle.length ? 'Krvinky se shluknou, převod je nebezpečný' : 'Převod je možný', `Dárce ${d} má na krvinkách ${d === '0' ? 'nic z A ani B' : d === 'AB' ? 'A i B' : d}. Příjemce ${p} má v plazmě ${anti.length ? anti.map(x => 'anti-' + x).join(' i ') : 'žádnou protilátku'}. ${zle.length ? `Na sebe ${zle.length > 1 ? 'pasují obě' : 'pasuje ' + zle[0] + ' a anti-' + zle[0]}.` : d === p ? 'Stejná skupina je vždy první volba.' : 'Nic na sebe nepasuje.'}`];
});

K.dychani = el => volby(el, 'Co dělá bránice', '360 260', [['f', 'Vyber', ['Nádech', 'Výdech'], 'Nádech']], ({ f }) => {
  const n = f === 'Nádech', w = n ? 1 : .86, y = n ? 208 : 184, d = n ? 14 : 44;
  const plice = s => `<path d="M${180 + s * 14} 74C${180 + s * 40} 62 ${180 + s * 84 * w} 92 ${180 + s * 92 * w} ${y - 34}C${180 + s * 94 * w} ${y - 12} ${180 + s * 60 * w} ${y - d - 2} ${180 + s * 18} ${y - d - 2}Z" fill="#f58c97" stroke="${TMAVA}" stroke-width="3"/>`;
  return [`<path d="M${146} 26C${140} 50 ${64 / w} 52 ${66 - (n ? 16 : 0)} 120V240M${214} 26C${220} 50 ${360 - 64 / w} 52 ${294 + (n ? 16 : 0)} 120V240" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` + plice(-1) + plice(1) + `<path d="M180 20V86M180 80L152 104M180 80L208 104" stroke="${BILA}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M180 20V86M180 80L152 104M180 80L208 104" stroke="${TMAVA}" stroke-width="13" fill="none" stroke-linecap="round" opacity=".25"/>` +
    `<path d="M${n ? 54 : 70} ${y + 14}Q180 ${y - d * 2} ${n ? 306 : 290} ${y + 14}" fill="none" stroke="${CERV}" stroke-width="13" stroke-linecap="round"/>` + (n ? sipka(236, 14, 236, 58, MODRA, 6) + sipka(180, 218, 180, 250, INK, 5) + sipka(44, 150, 14, 150, INK, 5) + sipka(316, 150, 346, 150, INK, 5) : sipka(236, 58, 236, 14, MODRA, 6) + sipka(180, 222, 180, 192, INK, 5)) + T(250, 40, 'vzduch') + T(62, 254, 'bránice', STRED),
    n ? 'Bránice se stáhla a klesla' : 'Bránice povolila a vyklenula se', n ? 'Hrudník se zvětšil, tlak v plicích klesl pod atmosférický a vzduch se nasál. Je to aktivní děj.' : 'Pružné plíce se smrštily, tlak v nich stoupl nad atmosférický a vzduch vyšel ven. V klidu je to pasivní děj.'];
});

K.traveni = el => {
  const M = [[188, 40], [188, 92], [226, 152], [150, 178], [186, 236], [116, 262]];
  kroky(el, 'Cesta sousta', '360 330', [
    ['Ústa', 'Zuby jídlo rozmělní, slinná amyláza začne štěpit <b>škrob</b>. pH asi 7.'], ['Jícen', 'Svaly posouvají sousto vlnou stahů, <b>peristaltikou</b>. Jde to i hlavou dolů. Nic se tu netráví.'],
    ['Žaludek', 'HCl a <b>pepsin</b> začnou s bílkovinami. pH 1 až 2. Jídlo tu zůstane 2 až 4 hodiny.'], ['Dvanáctník', 'Přiteče šťáva slinivky a <b>žluč</b> z jater. Kyselina se zneutralizuje a tráví se všechno najednou.'],
    ['Lačník a kyčelník', 'Klky <b>vstřebají</b> živiny. Cukry a aminokyseliny jdou krví do jater, tuky mízou.'], ['Tlusté střevo', 'Vstřebá vodu a soli. Bakterie tu tvoří <b>vitamin K</b>. Trávení už skončilo.']], i => {
    const b = k => i === k ? CERV : '#e9b48f', r = (k, d, w) => `<path d="${d}" fill="none" stroke="${TMAVA}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${b(k)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<path d="M150 14c46-18 88 6 86 44-1 16-10 26-14 36 40 10 78 20 84 66l8 164H58l8-164c6-46 44-56 82-66-4-8-22-10-24-22l-10-16 12-16c2-12 8-20 24-26Z" fill="${TELO}" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M84 142c22-14 84-14 112 0-6 26-40 34-66 36-26 2-46-10-46-36Z" fill="#a4493d" stroke="${TMAVA}" stroke-width="3"/><path d="M172 186c22-10 54-8 74-16" stroke="#f2cf7e" stroke-width="13" stroke-linecap="round"/>` +
      r(5, 'M112 290V220H250V292H214', 19) + r(4, 'M160 232h56q12 0 12 9t-12 9h-56q-12 0-12 9t12 9h54', 9) + r(3, 'M196 172C160 166 146 176 150 196C152 206 160 212 166 220', 10) + r(1, 'M188 58V130', 8) + r(0, 'M138 44H188V56', 9) +
      `<path d="M188 128c0 10 4 12 4 22 0 12-4 22 6 28 30 8 56-14 52-46-3-20-28-22-34-4-3 9-10 6-12 0Z" fill="${b(2)}" stroke="${TMAVA}" stroke-width="3"/>` + `<text x="116" y="164" ${STRED} style="fill:#fff;font-size:15px">játra</text>` + cislo(...M[i], i + 1);
  }, 'Kam jde dál');
};

K.potencial = el => {
  const B = [[0, -70], [.8, -70], [1.25, -55], [1.7, 30], [1.95, 28], [2.9, -80], [3.5, -78], [4.4, -70], [5, -70]];
  const V = t => { const j = B.findIndex((b, i) => i && t <= b[0]), [a, u] = B[j - 1], [c, w] = B[j], q = (t - a) / (c - a), s = q * q * (3 - 2 * q); return u + (w - u) * s; };
  posuvniky(el, 'Jeden vzruch v axonu', '360 280', [['t', 'Čas', 0, 5, .1, 0, v => cz(v) + ' ms']], ({ t }) => {
    const X = q => 60 + q * 58, Y = u => 118 - u, v = V(t), f = t <= .8 ? 0 : t < 1.25 ? 1 : t < 1.8 ? 2 : t < 3 ? 3 : t < 4.4 ? 4 : 0;
    const F = [['Klidový potenciál', 'Vnitřek je záporný, kanály řízené napětím jsou zavřené.'], ['Podráždění', 'Napětí roste. Když dosáhne prahu kolem −55 mV, spustí se celý vzruch.'], ['Depolarizace: Na⁺ dovnitř', 'Otevřely se sodíkové kanály. Tady působí anestetikum: ucpe je a vzruch nevznikne.'], ['Repolarizace: K⁺ ven', 'Sodíkové kanály se zavřely, otevřely se draslíkové.'], ['Hyperpolarizace', 'Draslíkové kanály se zavírají pomalu, napětí na chvíli klesne pod klid. Nový vzruch se teď spouští hůř.']][f];
    const kan = (x, ot, c, n) => `<path d="M${x - 17} 226h11v30h-11ZM${x + 6} 226h11v30h-11Z" fill="${c}" stroke="${TMAVA}" stroke-width="2"/>` + (ot ? '' : `<path d="M${x - 8} 241H${x + 8}" stroke="${TMAVA}" stroke-width="7"/>`) + T(x + 24, 246, n, `style="fill:${TMAVA}"`);
    return [`<path d="M60 10V206H354" fill="none" stroke="${INK}" stroke-width="3"/>` + [30, 0, -55, -70].map(u => T(46, Y(u) + (u === -70 ? 10 : 4), String(u).replace('-', '−'), 'text-anchor="end"')).join('') + `<path d="M60 ${Y(-55)}H354" stroke="${INK}" stroke-width="1.500" stroke-dasharray="5 6"/>` + T(352, Y(-55) - 7, 'práh', 'text-anchor="end"') + T(68, 22, 'mV') +
      `<path d="M${[...Array(101)].map((_, i) => `${X(i / 20).toFixed(1)} ${Y(V(i / 20 || .001)).toFixed(1)}`).join('L')}" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="${X(t)}" cy="${Y(v)}" r="9" fill="${MODRA}" stroke="${BILA}" stroke-width="3"/>` +
      `<rect x="0" y="230" width="360" height="22" fill="#f4c58a"/>` + kan(96, f === 2, ZLUTA, 'Na⁺') + kan(236, f === 3 || f === 4, '#9bb0ff', 'K⁺') + (f === 2 ? sipka(96, 212, 96, 276, CERV, 6) : '') + (f === 3 || f === 4 ? sipka(236, 276, 236, 212, CERV, 6) : '') + T(4, 225, 'venku') + T(4, 270, 'uvnitř'),
      `${F[0]}, ${cz(v, 0)} mV`, F[1]];
  });
};

K.nefron = el => {
  const P = [[70, 74], [148, 54], [186, 214], [258, 62], [322, 176]];
  kroky(el, 'Projdi se nefronem', '360 290', [
    ['Glomerulus a Bowmanův váček', '<b>Filtrace.</b> Tlak krve protlačí vodu a malé molekuly. Denně 170 až 180 l primární moči.'], ['Proximální tubulus', 'Do krve se vrátí všechna <b>glukóza</b> a aminokyseliny a asi dvě třetiny vody a Na⁺.'],
    ['Henleova klička', 'Sestupné raménko pouští vodu, vzestupné pumpuje sůl. Okolní dřeň je pak velmi slaná.'], ['Distální tubulus', 'Doladění solí. <b>Aldosteron</b> tu zadržuje Na⁺, parathormon Ca²⁺.'], ['Sběrací kanálek', '<b>ADH</b> tu otevře kanály pro vodu, slaná dřeň si ji nasaje. Zbude asi 1,5 l definitivní moči.']], i => {
    const D = ['', 'M100 74C124 74 116 40 138 40s14 36 30 36 6 0 6 34', 'M174 110V226c0 26 34 26 34 0V110', 'M208 110c0-40 6-34 22-34s8-36 28-36 18 34 34 34h16', 'M322 40V276'], w = 15;
    const cast = k => k ? `<path d="${D[k]}" fill="none" stroke="${TMAVA}" stroke-width="${w + 5}" stroke-linecap="round"/>` : '';
    return `<rect x="0" y="128" width="360" height="162" fill="#c93d56" opacity=".22"/>` + T(8, 282, 'dřeň ledviny') + T(8, 20, 'kůra ledviny') + [1, 2, 3, 4].map(cast).join('') + [1, 2, 3, 4].map(k => `<path d="${D[k]}" fill="none" stroke="${k === i ? ZLUTA : '#fbe6b8'}" stroke-width="${w}" stroke-linecap="round"/>`).join('') +
      `<path d="M104 74a34 34 0 1 1-4-16" fill="${i ? '#fbe6b8' : ZLUTA}" stroke="${TMAVA}" stroke-width="4"/><path d="M8 58H44M44 90H8" stroke="${CERV}" stroke-width="9"/><path d="M44 58c30-12 44 0 32 10s-34-8-30 8 40-8 34 10-30 12-36 4" fill="none" stroke="${CERV}" stroke-width="7" stroke-linecap="round"/>` +
      (i === 0 ? sipka(82, 74, 106, 74, MODRA, 5) : i === 1 ? sipka(134, 30, 134, 4, MODRA, 5) + T(144, 18, 'glukóza, voda') : i === 2 ? sipka(164, 190, 130, 190, MODRA, 5) + T(92, 180, 'voda') + sipka(218, 170, 252, 170, CERV, 5) + T(238, 160, 'Na⁺') : i === 3 ? sipka(262, 32, 262, 4, MODRA, 5) + T(272, 18, 'Na⁺') : sipka(312, 220, 276, 220, MODRA, 5) + T(236, 212, 'voda')) + cislo(...P[i], i + 1);
  }, 'Kam teče dál');
};

const TAB = [['H', 'Li', 'Na', 'K', 'Rb'], ['', 'Be', 'Mg', 'Ca', 'Sr'], ['', 'B', 'Al', 'Ga', 'In'], ['', 'C', 'Si', 'Ge', 'Sn'], ['', 'N', 'P', 'As', 'Sb'], ['', 'O', 'S', 'Se', 'Te'], ['', 'F', 'Cl', 'Br', 'I']];
const HOD = { 'Elektronegativita': ['', 1, [[2.2, .98, .93, .82, .82], [0, 1.57, 1.31, 1, .95], [0, 2.04, 1.61, 1.81, 1.78], [0, 2.55, 1.9, 2.01, 1.96], [0, 3.04, 2.19, 2.18, 2.05], [0, 3.44, 2.58, 2.55, 2.1], [0, 3.98, 3.16, 2.96, 2.66]], 'Nejvyšší má fluor, nejnižší prvky vlevo dole. Doprava a nahoru roste.'],
  'Poloměr': [' pm', 0, [[31, 128, 166, 203, 220], [0, 96, 141, 176, 195], [0, 84, 121, 122, 142], [0, 76, 111, 120, 139], [0, 71, 107, 119, 139], [0, 66, 105, 120, 138], [0, 57, 102, 120, 139]], 'Největší atomy jsou vlevo dole. Jde to přesně proti elektronegativitě.'],
  'Ionizační energie': [' kJ/mol', 0, [[1312, 520, 496, 419, 403], [0, 900, 738, 590, 550], [0, 801, 578, 579, 558], [0, 1086, 787, 762, 709], [0, 1402, 1012, 947, 834], [0, 1314, 1000, 941, 869], [0, 1681, 1251, 1140, 1008]], 'Doprava a nahoru roste. Dusík je výš než kyslík, protože má výhodnou napůl zaplněnou vrstvu 2p³.'] };
K.trendy = el => volby(el, 'Hlavní skupiny, tmavší je víc', '360 262', [['v', 'Co chceš vidět', Object.keys(HOD), 'Elektronegativita']], ({ v }) => {
  const [j, m, h, t] = HOD[v], vse = h.flat().filter(Boolean), lo = Math.min(...vse), hi = Math.max(...vse), a = [255, 244, 230], b = [43, 66, 214];
  let s = ''; TAB.forEach((sl, x) => sl.forEach((p, y) => {
    if (!p) return; const q = (h[x][y] - lo) / (hi - lo), c = a.map((k, i) => Math.round(k + (b[i] - k) * q)), X = 24 + x * 47, Y = 34 + y * 45, f = q > .7 ? '#fff' : TMAVA;
    s += `<rect x="${X}" y="${Y}" width="44" height="42" rx="8" fill="rgb(${c})"/><text x="${X + 22}" y="${Y + 19}" ${STRED} style="font-size:17px;font-weight:700;fill:${f}">${p}</text><text x="${X + 22}" y="${Y + 35}" ${STRED} style="font-size:14px;fill:${f}">${cz(h[x][y], m)}</text>`; }));
  const roste = v !== 'Poloměr';
  s += (roste ? sipka(80, 18, 348, 18, INK, 4) + sipka(10, 254, 10, 40, INK, 4) : sipka(348, 18, 80, 18, INK, 4) + sipka(10, 40, 10, 254, INK, 4)) + T(24, 23, 'roste');
  return [s, v + (j ? ', hodnoty v' + (j === ' pm' ? ' pikometrech' : j) : ''), t];
});

K.vazba = el => posuvniky(el, 'Kdo si přitáhne elektrony', '360 190', [['r', 'Rozdíl elektronegativit', 0, 3.2, .1, .9, v => cz(v)]], ({ r }) => {
  const PR = [[0, 'H₂, O₂, Cl₂'], [.4, 'C–H v methanu'], [.9, 'H–Cl'], [1.4, 'H–O ve vodě'], [1.9, 'H–F'], [2.2, 'NaCl'], [3.1, 'NaF']], pr = PR.reduce((a, b) => Math.abs(b[0] - r) < Math.abs(a[0] - r) ? b : a);
  const ion = r > 1.7, g = ion ? 1 : r / 1.7, x1 = ion ? 92 : 122, x2 = ion ? 256 : 238, r1 = ion ? 40 : 74 - g * 18, r2 = ion ? 78 : 74 + g * 8, ex = ion ? 0 : 180 + g * 26;
  const s = `<circle cx="${x1}" cy="95" r="${r1}" fill="#ffd9a8" opacity=".9"/><circle cx="${x2}" cy="95" r="${r2}" fill="#8ea2ff" opacity=".85"/>` + [[x1, r < .5 ? '' : ion ? '+' : 'δ+', '#c93d56'], [x2, r < .5 ? '' : ion ? '−' : 'δ−', '#2b42d6']].map(([x, t, c]) => `<circle cx="${x}" cy="95" r="17" fill="${c}"/>` + (t ? `<text x="${x}" y="102" ${STRED} style="fill:#fff;font-size:${ion ? 24 : 18}px;font-weight:700">${t}</text>` : '')).join('') +
    (ion ? [[256, 32], [240, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${TMAVA}" stroke="${BILA}" stroke-width="2"/>`).join('') : [82, 108].map(y => `<circle cx="${ex}" cy="${y}" r="7" fill="${TMAVA}" stroke="${BILA}" stroke-width="2"/>`).join('')) + T(180, 186, 'tmavé tečky jsou elektrony vazby', STRED);
  return [s, r <= .4 ? 'Nepolární kovalentní vazba' : r <= 1.7 ? 'Polární kovalentní vazba' : 'Převážně iontová vazba', `Příklad: ${pr[1]}. ` + (pr[0] === 1.9 && ion ? 'Hranice 1,7 je jen pomůcka: HF je i s rozdílem 1,9 molekula s velmi polární vazbou.' : ion ? 'Elektron prakticky přešel. Drží je přitažlivost opačných nábojů.' : r <= .4 ? 'Oba táhnou skoro stejně, elektrony jsou uprostřed.' : 'Elektrony jsou blíž silnějšímu atomu a ten je trochu záporný.')];
});

K.redeni = el => posuvniky(el, 'Ředění: 100 ml roztoku 2 mol/l', '360 230', [['v', 'Přilitá voda', 0, 300, 10, 100, v => v + ' ml']], ({ v }) => {
  const V = 100 + v, c = 200 / V, h = V * .44, y = 208 - h;
  const tecky = [...Array(20)].map((_, i) => `<circle cx="${102 + (i * 73 % 156)}" cy="${(204 - 6 - ((i * 37 % 100) / 100) * (h - 14)).toFixed(1)}" r="5" fill="${CERV}"/>`).join('');
  return [`<path d="M86 ${y}H274V196c0 8-6 12-12 12H98c-6 0-12-4-12-12Z" fill="${VODA}"/><path d="M86 ${y}H274V196c0 8-6 12-12 12H98c-6 0-12-4-12-12Z" fill="#ea5468" opacity="${(c / 2 * .55).toFixed(2)}"/>` + tecky + `<path d="M76 16c8 0 10 6 10 12V196c0 8 6 12 12 12H262c6 0 12-4 12-12V28c0-6 2-12 10-12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + [100, 200, 300, 400].map(q => `<path d="M274 ${208 - q * .44}h-14" stroke="${INK}" stroke-width="3"/>` + T(284, 213 - q * .44, q + ' ml')).join(''),
    `Koncentrace ${cz(c, 2)} mol/l`, `Teček je pořád 20, látky je pořád 0,2 mol. Objem je ${V} ml, tedy ${cz(V / 100)}krát větší, a koncentrace ${cz(V / 100)}krát menší: 2 · 100 = ${cz(c, 2)} · ${V}.`];
});

const KOVY = { Mg: [-2.37, 'Mg²⁺', 2, '#d9dde6'], Zn: [-.76, 'Zn²⁺', 2, '#aeb6c6'], Fe: [-.44, 'Fe²⁺', 2, '#8b8f9a'], Cu: [.34, 'Cu²⁺', 2, '#d98246'], Ag: [.8, 'Ag⁺', 1, '#eef0f5'] };
K.clanek = el => volby(el, 'Baterie ze dvou kovů', '360 236', [['a', 'Levá elektroda', Object.keys(KOVY), 'Zn'], ['b', 'Pravá elektroda', Object.keys(KOVY), 'Cu']], ({ a, b }) => {
  const [ea, ia, na, ba] = KOVY[a], [eb, ib, nb, bb] = KOVY[b], U = Math.abs(ea - eb), vl = ea < eb, kad = x => `<path d="M${x} 118H${x + 120}V196c0 10-6 16-16 16H${x + 16}c-10 0-16-6-16-16Z" fill="${VODA}"/><path d="M${x} 100V196c0 10 6 16 16 16H${x + 104}c10 0 16-6 16-16V100" fill="none" stroke="${INK}" stroke-width="5"/>`;
  const el1 = (x, c, t) => `<rect x="${x}" y="66" width="34" height="126" rx="4" fill="${c}" stroke="${TMAVA}" stroke-width="3"/><text x="${x + 17}" y="154" ${STRED} style="fill:${TMAVA};font-size:18px;font-weight:700">${t}</text>`;
  const s = kad(24) + kad(216) + `<path d="M124 170V88c0-14 12-14 12-14H224s12 0 12 14V170" fill="none" stroke="#f1d9a0" stroke-width="15"/>` + `<path d="M57 66V34H303V66" fill="none" stroke="${INK}" stroke-width="5"/>` + el1(40, ba, a) + el1(286, bb, b) + `<circle cx="180" cy="34" r="27" fill="${BILA}" stroke="${INK}" stroke-width="4"/><text x="180" y="40" ${STRED} style="fill:${TMAVA};font-weight:700">${cz(U, 2)} V</text>` +
    (U ? sipka(...(vl ? [78, 20, 134, 20] : [134, 20, 78, 20]), CERV, 5) + sipka(...(vl ? [226, 20, 282, 20] : [282, 20, 226, 20]), CERV, 5) + T(vl ? 14 : 346, 58, '−', `${STRED} style="font-size:26px;font-weight:700"`) + T(vl ? 346 : 14, 58, '+', `${STRED} style="font-size:26px;font-weight:700"`) : '') + T(180, 230, 'solný můstek', STRED);
  if (!U) return [s, 'Napětí není', 'Oba kovy se elektronů vzdávají stejně ochotně, nic je nežene. Vyber dva různé.'];
  const [A, iA, nA] = vl ? [a, ia, na] : [b, ib, nb], [C, iC, nC] = vl ? [b, ib, nb] : [a, ia, na], e = n => (n > 1 ? n + ' ' : '') + 'e⁻';
  return [s, `Napětí ${cz(U, 2)} V, elektrony jdou od ${A} k ${C}`, `Anoda (−) oxiduje: ${A} → ${iA} + ${e(nA)}. Katoda (+) redukuje: ${iC} + ${e(nC)} → ${C}. Platí pro standardní podmínky. Čím dál jsou kovy v řadě od sebe, tím větší napětí.`];
});

const SKUP = {
  alkohol: ['−OH', 'ethanol CH₃CH₂OH', 'Tvoří vodíkové vazby, proto se malé alkoholy mísí s vodou. Přípona ‑ol.', 'oh'], aldehyd: ['−CHO', 'acetaldehyd CH₃CHO', 'Karbonyl na kraji řetězce, soused je vodík. Snadno se oxiduje na kyselinu. Přípona ‑al.', 'cho'],
  keton: ['>C=O', 'aceton CH₃COCH₃', 'Karbonyl uvnitř řetězce, z obou stran uhlík. Dál se snadno neoxiduje. Přípona ‑on.', 'co'], kyselina: ['−COOH', 'kyselina octová CH₃COOH', 'Karbonyl a OH na jednom uhlíku. H⁺ se dá odštěpit, protože se záporný náboj rozloží na oba kyslíky.', 'cooh'],
  ester: ['−COO−', 'ethyl-acetát CH₃COOCH₂CH₃', 'Kyselina, které místo H visí uhlíkatý zbytek. Voní a rozkládá se vodou (hydrolýza).', 'coo'], ether: ['−O−', 'diethylether C₂H₅OC₂H₅', 'Kyslík mezi dvěma uhlíky, karbonyl tu není. Málo reaguje, má nízký bod varu.', 'o'],
  amin: ['−NH₂', 'methylamin CH₃NH₂', 'Dusík má volný elektronový pár, přijme H⁺ a je zásaditý.', 'nh2'], amid: ['−CONH₂', 'acetamid CH₃CONH₂', 'Karbonyl vedle dusíku mu zaměstná volný pár, proto je neutrální. Stejná je peptidová vazba.', 'conh2'] };
K.skupina = el => volby(el, 'Poznej funkční skupinu', '360 190', [['s', 'Skupina', Object.keys(SKUP), 'kyselina']], ({ s }) => {
  const [z, p, t, k] = SKUP[s], at = (x, y, a, c) => `<circle cx="${x}" cy="${y}" r="23" fill="${c || BILA}" stroke="${TMAVA}" stroke-width="3"/><text x="${x}" y="${y + 7}" ${STRED} style="fill:${c === '#c93d56' || c === '#2b42d6' ? '#fff' : TMAVA};font-size:19px;font-weight:700">${a}</text>`;
  const c = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="5"/>`, dv = (x, y1, y2) => `<path d="M${x - 5} ${y1}V${y2}M${x + 5} ${y1}V${y2}" stroke="${INK}" stroke-width="4"/>`, O = '#c93d56', N = '#2b42d6', R = (x, y, a = 'R') => at(x, y, a, '#ffd9a8');
  const kb = 'M', pozadi = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${ZLUTA}" opacity=".55"/>`, karb = c(100, 120, 180, 120) + dv(180, 48, 120);
  const D = {
    oh: pozadi(148, 88, 150, 64) + c(100, 120, 260, 120) + R(100, 120) + at(180, 120, 'O', O) + at(260, 120, 'H'),
    cho: pozadi(148, 16, 144, 136) + karb + c(180, 120, 260, 120) + R(100, 120) + at(180, 46, 'O', O) + at(180, 120, 'C') + at(260, 120, 'H'),
    co: pozadi(148, 16, 64, 136) + karb + c(180, 120, 260, 120) + R(100, 120) + at(180, 46, 'O', O) + at(180, 120, 'C') + R(260, 120, 'R′'),
    cooh: pozadi(108, 16, 224, 136) + c(60, 120, 300, 120) + dv(140, 48, 120) + R(60, 120) + at(140, 46, 'O', O) + at(140, 120, 'C') + at(220, 120, 'O', O) + at(300, 120, 'H'),
    coo: pozadi(108, 16, 144, 136) + c(60, 120, 300, 120) + dv(140, 48, 120) + R(60, 120) + at(140, 46, 'O', O) + at(140, 120, 'C') + at(220, 120, 'O', O) + R(300, 120, 'R′'),
    o: pozadi(148, 88, 64, 64) + c(100, 120, 260, 120) + R(100, 120) + at(180, 120, 'O', O) + R(260, 120, 'R′'),
    nh2: pozadi(148, 16, 144, 136) + c(100, 120, 260, 120) + c(180, 46, 180, 120) + R(100, 120) + at(180, 120, 'N', N) + at(180, 46, 'H') + at(260, 120, 'H'),
    conh2: pozadi(108, 16, 224, 136) + c(60, 120, 300, 120) + dv(140, 48, 120) + c(220, 46, 220, 120) + R(60, 120) + at(140, 46, 'O', O) + at(140, 120, 'C') + at(220, 120, 'N', N) + at(220, 46, 'H') + at(300, 120, 'H') };
  return [D[k] + T(180, 182, 'R je zbytek uhlíkatého řetězce', STRED), `${s[0].toUpperCase() + s.slice(1)} ${z}`, `Příklad: ${p}. ${t}`];
});

K.enzym = el => posuvniky(el, 'Rychlost enzymu', '360 236', [['s', 'Koncentrace substrátu', 0, 20, .5, 4, v => cz(v) + ' mmol/l'], ['i', 'Kompetitivní inhibitor', 0, 4, .5, 0, v => v ? cz(v) + ' mmol/l' : 'žádný']], ({ s, i }) => {
  const X = q => 40 + q * 15.4, Y = q => 196 - q * 1.5, km = 2 * (1 + i), v = (q, k) => 100 * q / (k + q), kr = k => [...Array(41)].map((_, j) => `${X(j / 2).toFixed(1)} ${Y(v(j / 2, k)).toFixed(1)}`).join('L');
  return [`<path d="M40 24V196H352" fill="none" stroke="${INK}" stroke-width="3"/><path d="M40 ${Y(100)}H352" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6"/>` + T(350, Y(100) - 7, 'V<tspan font-size="13" dy="4">max</tspan>', 'text-anchor="end"') + (i ? `<path d="M${kr(2)}" fill="none" stroke="${INK}" stroke-width="2.500" opacity=".5"/>` : '') + `<path d="M${kr(km)}" fill="none" stroke="${CERV}" stroke-width="5"/>` +
    `<path d="M40 ${Y(50)}H${X(km)}V196" fill="none" stroke="${MODRA}" stroke-width="2.500" stroke-dasharray="4 5"/>` + T(X(km), 214, 'K<tspan font-size="13" dy="4">m</tspan>', STRED) + `<circle cx="${X(s)}" cy="${Y(v(s, km))}" r="9" fill="${MODRA}" stroke="${BILA}" stroke-width="3"/>` + T(46, 20, 'rychlost') + T(352, 232, 'substrát', 'text-anchor="end"'),
    `${cz(v(s, km), 0)} % největší rychlosti`, `Kₘ je ${cz(km)} mmol/l. ` + (i ? 'Inhibitor Kₘ zvýšil, V<sub>max</sub> zůstává. Přidej substrát a rozdíl se zmenší.' : s < 3 ? 'Enzym má volná místa, víc substrátu ho hodně zrychlí.' : 'Většina aktivních míst je obsazená, další substrát pomáhá čím dál méně.')];
});

K.vektory = el => posuvniky(el, 'Skládání dvou sil', '360 168', [['a', 'Síla F₁', 0, 6, 1, 4, v => v + ' N'], ['b', 'Síla F₂', 0, 6, 1, 3, v => v + ' N'], ['u', 'Úhel mezi nimi', 0, 180, 5, 90, v => v + '°']], ({ a, b, u }) => {
  const k = 15.5, r = u * Math.PI / 180, o = [150, 124], A = [o[0] + a * k, o[1]], B = [o[0] + b * k * Math.cos(r), o[1] - b * k * Math.sin(r)], C = [A[0] + B[0] - o[0], A[1] + B[1] - o[1]], F = Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * Math.cos(r)));
  const s = (a && b ? `<path d="M${A}L${C}L${B}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6"/>` : '') + (F > .05 ? sipka(...o, ...C, CERV, 9) : '') + (a ? sipka(...o, ...A, MODRA, 5) : '') + (b ? sipka(...o, ...B, MODRA, 5) : '') + `<circle cx="${o[0]}" cy="${o[1]}" r="7" fill="${INK}"/>` + T(180, 160, 'červená je výslednice', STRED);
  return [s, `Výslednice ${cz(F)} N`, u === 90 ? `Kolmé síly, Pythagorova věta: √(${a}² + ${b}²) = ${cz(F)}.` : u === 0 ? 'Stejný směr, síly se prostě sečtou.' : u === 180 ? 'Opačný směr, síly se odečtou.' : 'Doplň rovnoběžník, jeho úhlopříčka je výslednice. Čím větší úhel, tím je menší.'];
});

K.ohrev = el => posuvniky(el, 'Ohříváme 1 kg ledu', '360 244', [['q', 'Dodané teplo', 0, 3080, 10, 200, v => cz(v, 0) + ' kJ']], ({ q }) => {
  const B = [[0, -20], [42, 0], [376, 0], [796, 100], [3056, 100], [3080, 112]], X = v => 48 + v * .096, Y = t => 176 - t * 1.25, j = Math.max(1, B.findIndex(b => q <= b[0])), [a, u] = B[j - 1], [c, w] = B[j], t = u + (w - u) * (q - a) / (c - a);
  const F = ['', ['Led se ohřívá', 'Molekuly v mřížce víc kmitají.'], [`Taje, roztálo ${cz((q - 42) / 3.34, 0)} %`, 'Teplota stojí na 0 °C. Teplo rozbíjí krystalovou mřížku, na to je potřeba 334 kJ.'], ['Voda se ohřívá', 'Každý stupeň stojí 4,2 kJ.'], [`Vře, vypařilo se ${cz((q - 796) / 22.6, 0)} %`, 'Teplota stojí na 100 °C. Oddělit molekuly od sebe stojí 2 260 kJ, skoro sedmkrát víc než tání.'], ['Je z ní jen pára', 'Teplota zase roste.']][j];
  return [`<path d="M48 14V212H354" fill="none" stroke="${INK}" stroke-width="3"/>` + [0, 50, 100].map(v => T(42, Y(v) + 5, v, 'text-anchor="end"')).join('') + T(56, 22, 'teplota (°C)') + T(354, 236, 'teplo (kJ)', 'text-anchor="end"') + [1000, 2000].map(v => T(X(v), 230, cz(v), STRED)).join('') +
    `<path d="M${B.map(b => `${X(b[0])} ${Y(b[1])}`).join('L')}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` + `<path d="M${X(42)} ${Y(0)}H${X(376)}M${X(796)} ${Y(100)}H${X(3056)}" stroke="${CERV}" stroke-width="7"/>` + T(X(209), Y(0) - 11, 'tání', STRED) + T(X(1900), Y(100) + 24, 'var', STRED) + `<circle cx="${X(q)}" cy="${Y(t)}" r="9" fill="${MODRA}" stroke="${BILA}" stroke-width="3"/>`,
    `${F[0]}, ${cz(t, 0)} °C`, F[1]];
});

K.lom = el => posuvniky(el, 'Světlo z vody do vzduchu', '360 240', [['u', 'Úhel dopadu od kolmice', 0, 80, 1, 30, v => v + '°']], ({ u }) => {
  const r = u * Math.PI / 180, s2 = 1.33 * Math.sin(r), uplny = s2 >= 1, b = Math.asin(Math.min(1, s2)), o = [180, 116], d = 104;
  const zdroj = [o[0] - d * Math.sin(r), o[1] + d * Math.cos(r)];
  const s = `<rect x="0" y="116" width="360" height="124" fill="${VODA}"/><path d="M0 116H360" stroke="${INK}" stroke-width="3"/><path d="M180 10V112" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6"/><path d="M180 120V232" stroke="${TMAVA}" stroke-width="2" stroke-dasharray="6 6"/>` + sipka(...zdroj, ...o, CERV, 6) + (uplny ? sipka(...o, o[0] + d * Math.sin(r), o[1] + d * Math.cos(r), CERV, 6) : sipka(...o, o[0] + d * Math.sin(b), o[1] - d * Math.cos(b), CERV, 6) + (u ? `<path d="M180 116L${o[0] + d * Math.sin(r)} ${o[1] + d * Math.cos(r)}" stroke="${CERV}" stroke-width="2.500" opacity=".5"/>` : '')) + T(10, 30, 'vzduch, n = 1') + `<text x="350" y="228" text-anchor="end" style="fill:${TMAVA}">voda, n = 1,33</text>`;
  return [s, uplny ? 'Úplný odraz, ven neprojde nic' : `Vystupuje pod úhlem ${cz(b * 180 / Math.PI, 0)}°`, uplny ? 'Úhel je nad mezí 49°. Podle Snellova zákona by sinus musel být větší než 1, a to nejde.' : u ? `1,33 · sin ${u}° = 1 · sin β. Světlo jde do řidšího prostředí, láme se <b>od kolmice</b>. Malá část se vždy odrazí zpět.` : 'Kolmý paprsek se neláme, jen změní rychlost.'];
});
})();
