// Kresby, se kterými se dá hýbat. KRESBY.nazev(prvek) nakreslí ovládání i obrázek do prvku.
const KRESBY = (() => {
  const cz = (n, m = 1) => n.toLocaleString('cs-CZ', { maximumFractionDigits: m });
  const INK = 'var(--ink)', BILA = '#fffdf8', CERV = '#d3263f', MODRA = 'var(--cara)', VODA = '#cfe2fb';
  let poradi = 0;
  // číslo a jednotka se nesmí rozdělit na konci řádku, záporná čísla mají pravé minus
  const pevne = t => t.replace(/\bpH (?=\d)/g, 'pH\u00a0').replace(/(^|[\s(„>])([kvszaiouKVSZAIOU]) (?=\S)/g, '$1$2\u00a0').replace(/(\d) (?=[a-zA-ZµΩ%·])/g, '$1\u00a0').replace(/· (?=\d)/g, '·\u00a0').replace(/(^|\s)-(?=\d)/g, '$1−');
  // posuvníky: [klíč, popisek, od, do, krok, začátek, zápis hodnoty]
  function posuvniky(el, nadpis, vb, sl, kresli) {
    const id = 'k' + (++poradi);
    el.innerHTML = `<h3>${nadpis}</h3><svg viewBox="0 0 ${vb}" role="img" aria-label="${nadpis}"></svg><div aria-live="polite"><p class="vysl"></p><p></p></div>` +
      sl.map(s => `<label for="${id + s[0]}"><span>${s[1]}: <output></output></span><input type="range" id="${id + s[0]}" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${s[5]}"></label>`).join('');
    const svg = el.querySelector('svg'), p = el.querySelectorAll('div p'), vst = [...el.querySelectorAll('input')], out = el.querySelectorAll('output');
    const obnov = () => {
      const h = {};
      vst.forEach((v, i) => { h[sl[i][0]] = +v.value; out[i].textContent = pevne(String(sl[i][6](+v.value))); });
      const [s, a, b] = kresli(h);
      svg.innerHTML = s; p[0].innerHTML = pevne(a); p[1].innerHTML = pevne(b);
    };
    vst.forEach(v => v.addEventListener('input', obnov));
    obnov();
  }
  const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
  const sipka = (x1, y1, x2, y2, b, w = 5) => {
    const u = Math.atan2(y2 - y1, x2 - x1), h = 7 + w, k = a => `${(x2 - h * Math.cos(u + a)).toFixed(1)} ${(y2 - h * Math.sin(u + a)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${(x2 - h * .7 * Math.cos(u)).toFixed(1)} ${(y2 - h * .7 * Math.sin(u)).toFixed(1)}" stroke="${b}" stroke-width="${w}" fill="none"/><path d="M${x2} ${y2}L${k(.5)} ${k(-.5)}Z" fill="${b}"/>`;
  };
  const K = {};

  K.osmoza = el => posuvniky(el, 'Krvinky v roztoku soli', '360 230',
    [['c', 'Koncentrace NaCl', 0, 3, .1, .9, v => cz(v) + ' %']], ({ c }) => {
      const mista = [[95, 118], [180, 150], [262, 112], [120, 180], [240, 184]], r = Math.min(34, 24 * Math.cbrt(.9 / Math.max(c, .2)));
      const bunky = mista.map(([x, y], i) => {
        if (c < .5 && i !== 1) return `<g transform="translate(${x} ${y})"><path d="M-27-6C-28-23-10-30 4-27l-6 14 13 4 14-8C31-2 26 18 9 25L4 12l-13 5-2 9C-21 21-27 8-27-6Z" fill="#ea5468"/><circle cx="27" cy="-27" r="4" fill="#ea5468"/><circle cx="35" cy="-8" r="3" fill="#ea5468"/></g>`;
        if (c > 1.2) {
          const n = 10, s = Math.max(.72, 1.1 - (c - 1.2) * .22), b = [...Array(n * 2)].map((_, j) => { const q = (j % 2 ? 13 : 23) * s, a = Math.PI * j / n; return (q * Math.cos(a)).toFixed(1) + ' ' + (q * .85 * Math.sin(a)).toFixed(1); });
          return `<path transform="translate(${x} ${y})" d="M${b.join('L')}Z" fill="#a81c33" stroke="#a81c33" stroke-width="5" stroke-linejoin="round"/>`;
        }
        return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * (c < .8 ? .96 : .8)}" fill="${c < .8 ? '#ea5468' : CERV}"/>` + (c >= .8 ? `<ellipse cx="${x}" cy="${y}" rx="${r * .46}" ry="${r * .34}" fill="#ea6a78"/>` : '');
      }).join('');
      const sip = c < .8 ? sipka(180, 88, 180, 116, MODRA) : c > 1 ? sipka(180, 126, 180, 94, MODRA) : '';
      const s = `<path d="M46 74H314V196c0 16-10 24-26 24H72c-16 0-26-8-26-24Z" fill="${VODA}"/>${bunky}${sip}<path d="M36 22c8 0 10 6 10 14V196c0 16 10 24 26 24H288c16 0 26-8 26-24V36c0-8 2-14 10-14" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
      if (c < .5) return [s, 'Hypotonický roztok, krvinky praskly', 'Uvnitř krvinky je víc rozpuštěných látek. Voda se hrne dovnitř a membrána bez buněčné stěny to nevydrží.'];
      if (c < .8) return [s, 'Hypotonický roztok, krvinky bobtnají', 'Voda vstupuje dovnitř, krvinka se zakulacuje.'];
      if (c <= 1) return [s, 'Izotonický roztok, nic se neděje', 'Dovnitř i ven jde stejně vody. Tohle je fyziologický roztok, 0,9% NaCl.'];
      if (c <= 1.2) return [s, 'Mírně hypertonický roztok', 'Voda začíná z krvinky vystupovat.'];
      return [s, 'Hypertonický roztok, krvinky se svraštily', 'Venku je víc rozpuštěných látek. Voda jde ven. U rostlinné buňky by nastala plazmolýza.'];
    });

  const AK = 'Phe Phe Leu Leu Ser Ser Ser Ser Tyr Tyr stop stop Cys Cys stop Trp Leu Leu Leu Leu Pro Pro Pro Pro His His Gln Gln Arg Arg Arg Arg Ile Ile Ile Met Thr Thr Thr Thr Asn Asn Lys Lys Ser Ser Arg Arg Val Val Val Val Ala Ala Ala Ala Asp Asp Glu Glu Gly Gly Gly Gly'.split(' ');
  const NAZEV = { Phe: 'fenylalanin', Leu: 'leucin', Ser: 'serin', Tyr: 'tyrosin', Cys: 'cystein', Trp: 'tryptofan', Pro: 'prolin', His: 'histidin', Gln: 'glutamin', Arg: 'arginin', Ile: 'isoleucin', Met: 'methionin', Thr: 'threonin', Asn: 'asparagin', Lys: 'lysin', Val: 'valin', Ala: 'alanin', Asp: 'kyselina asparagová', Glu: 'kyselina glutamová', Gly: 'glycin' };
  K.kodon = el => {
    const B = 'UCAG', DNA = { U: 'A', C: 'G', A: 'T', G: 'C' }, TR = { U: 'A', C: 'G', A: 'U', G: 'C' }, BAR = { A: '#ffd23f', T: '#ea5468', U: '#ea5468', G: '#9bb0ff', C: '#8fd0b4' };
    const k = ['A', 'U', 'G'];
    const nakresli = () => {
      const a = AK[B.indexOf(k[0]) * 16 + B.indexOf(k[1]) * 4 + B.indexOf(k[2])];
      el.innerHTML = `<h3>Přelož si kodon</h3><svg viewBox="0 0 360 216" role="img" aria-label="Kodon mRNA ${k.join('')} a k němu DNA a antikodon"></svg><div aria-live="polite"><p class="vysl">${a === 'stop' ? 'Stop, překlad končí' : NAZEV[a][0].toUpperCase() + NAZEV[a].slice(1) + ' (' + a + ')'}</p><p>${a === 'stop' ? 'Stop kodon neurčuje žádnou aminokyselinu a nemá svou tRNA.' : a === 'Met' ? 'AUG je zároveň start: jím překlad začíná.' : 'Tuto aminokyselinu určuje ' + AK.filter(x => x === a).length + ' z 64 kodonů.'}</p></div>` +
        k.map((b, i) => `<div class="volby" role="group" aria-label="${i + 1}. báze kodonu"><span>${i + 1}. báze mRNA</span>${[...B].map(x => `<button type="button" data-i="${i}" data-b="${x}" aria-pressed="${x === b}">${x}</button>`).join('')}</div>`).join('');
      // tři vlákna pod sebou: matricová DNA, mRNA, antikodon tRNA
      const blok = (y, nazev, p, konce, nahoru) => T(0, y + 22, nazev) + `<rect x="112" y="${nahoru ? y : y + 32}" width="216" height="7" rx="3" fill="${INK}"/>` + T(92, y + 22, konce[0]) + T(334, y + 22, konce[1]) + p.map((b, i) => `<rect x="${118 + i * 70}" y="${nahoru ? y + 7 : y}" width="64" height="32" fill="${BAR[b]}"/><text x="${150 + i * 70}" y="${(nahoru ? y + 7 : y) + 23}" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#4a0d24">${b}</text>`).join('');
      el.querySelector('svg').innerHTML = blok(6, 'DNA', k.map(b => DNA[b]), ['3′', '5′'], true) + blok(48, 'mRNA', k, ['5′', '3′'], false) + sipka(218, 94, 218, 122, INK, 4) +
        blok(128, 'mRNA', k, ['5′', '3′'], true) + blok(170, 'tRNA', k.map(b => TR[b]), ['3′', '5′'], false);
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      k[b.dataset.i] = b.dataset.b; nakresli();
      el.querySelector(`[data-i="${b.dataset.i}"][data-b="${b.dataset.b}"]`).focus({ preventScroll: true });
    });
    nakresli();
  };

  K.mendel = el => {
    const g = { m: 'Aa', o: 'Aa' }, V = ['AA', 'Aa', 'aa'], F = { AA: ['#fffdf8', 'zdravý'], Aa: ['#ffd9b8', 'přenašeč'], aa: ['#c93d56', 'nemocný'] };
    const nakresli = () => {
      const p = [], b = [];
      [0, 1].forEach(r => [0, 1].forEach(s => {
        const d = [g.m[s], g.o[r]].sort().join('');
        p.push(d);
        b.push(`<rect x="${106 + s * 120}" y="${44 + r * 84}" width="114" height="78" rx="14" fill="${F[d][0]}"/><text x="${163 + s * 120}" y="${80 + r * 84}" text-anchor="middle" style="font-size:26px;font-weight:700;fill:${d === 'aa' ? '#fff' : '#4a0d24'}">${d}</text><text x="${163 + s * 120}" y="${104 + r * 84}" text-anchor="middle" style="fill:${d === 'aa' ? '#fff' : '#4a0d24'}">${F[d][1]}</text>`);
      }));
      const n = x => p.filter(y => y === x).length, velke = 'text-anchor="middle" style="font-size:24px;font-weight:700"';
      const osoba = (k, t) => `<div class="volby" role="group" aria-label="${t}"><span>${t}</span>${V.map(x => `<button type="button" data-k="${k}" data-v="${x}" aria-pressed="${g[k] === x}">${x}</button>`).join('')}</div>`;
      el.innerHTML = `<h3>Kdo onemocní? Autozomálně recesivní nemoc</h3><svg viewBox="0 0 360 212" role="img" aria-label="Kombinační čtverec rodičů ${g.m} a ${g.o}">${T(163, 32, g.m[0], velke) + T(283, 32, g.m[1], velke) + T(84, 92, g.o[0], velke) + T(84, 176, g.o[1], velke) + T(4, 134, 'otec') + T(4, 30, 'matka')}${b.join('')}</svg>
        <div aria-live="polite"><p class="vysl">Nemocné dítě: ${n('aa') * 25} %</p><p>Genotypy AA : Aa : aa = ${n('AA')} : ${n('Aa')} : ${n('aa')}.${n('aa') < 4 && n('Aa') ? ` Mezi zdravými dětmi je přenašečů ${n('Aa')} z ${4 - n('aa')}.` : ''}</p></div>${osoba('m', 'Matka')}${osoba('o', 'Otec')}`;
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      g[b.dataset.k] = b.dataset.v; nakresli();
      el.querySelector(`[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`).focus({ preventScroll: true });
    });
    nakresli();
  };

  // zub je obrázek s body, stejně jako fotky, viz data-foto.js
  K.srdce = el => {
    const KROKY = [
      ['Horní a dolní dutá žíla', 'Přivádějí odkysličenou krev z celého těla.', 104, 66], ['Pravá síň', 'Sbírá krev a stahuje se jako první. V její stěně leží SA uzel.', 128, 132], ['Trojcípá chlopeň', 'Pustí krev jen směrem do komory. Při systole ji drží šlašinky.', 142, 178], ['Pravá komora', 'Má slabší stěnu, protože krev tlačí jen do plic.', 160, 232],
      ['Plicnice', 'Tepna, která jako jediná vede odkysličenou krev.', 196, 74], ['Plíce', 'Ve vlásečnicích kolem sklípků krev odevzdá CO₂ a nabere O₂.', 330, 60], ['Plicní žíly', 'Čtyři žíly s okysličenou krví.', 290, 118], ['Levá síň', 'Přijme krev z plic.', 244, 134],
      ['Dvojcípá (mitrální) chlopeň', 'Odděluje levou síň od levé komory.', 232, 178], ['Levá komora', 'Má nejsilnější stěnu. Vytvoří tlak asi 120 mm Hg.', 214, 240], ['Aorta', 'Rozvede okysličenou krev do celého těla. Hned nad chlopní z ní odstupují věnčité tepny.', 168, 34]];
    let i = 0;
    const M = '#5b73d8', C = '#d3263f';
    const nakresli = () => {
      const [n, t, x, y] = KROKY[i];
      el.innerHTML = `<h3>Cesta krve srdcem</h3><svg viewBox="0 0 380 330" role="img" aria-label="Schéma srdce, zvýrazněno: ${n}">
        <path d="M330 24c-26 0-38 26-38 58 0 34 4 58 24 56 14-2 18-14 30-14s16 6 22 2V40c-8-10-20-16-34-16Z" fill="#ffd2cb" stroke="${INK}" stroke-width="3"/>
        <path d="M104 10V140M104 316V150" stroke="${M}" stroke-width="30" fill="none"/>
        <path d="M100 120c-30 40-8 130 90 186 90-36 118-110 96-170-20-34-60-40-92-28-34-16-74-14-94 12Z" fill="#a32c47"/>
        <path d="M176 210C180 120 196 100 196 70c0-16 20-20 40-20h70" stroke="${M}" stroke-width="26" fill="none"/>
        <path d="M206 200C196 150 150 110 150 62c0-40 60-46 66-8 2 20-4 20-4 34" stroke="${C}" stroke-width="26" fill="none"/>
        <path d="M250 124h66" stroke="${C}" stroke-width="20"/>
        <path d="M102 124c20-14 62-10 66 14 4 22-10 32-26 34-24 4-44-4-46-20-1-12 0-22 6-28Z" fill="${M}"/>
        <path d="M218 128c16-14 56-10 58 14 2 22-16 32-32 32-22 0-34-8-34-22 0-10 2-18 8-24Z" fill="${C}"/>
        <path d="M112 186c24 6 44 4 58 0 8 34 14 66 12 92-40-22-66-56-70-92Z" fill="${M}"/>
        <path d="M202 188c22 4 44 2 62-4 4 44-22 82-68 100 4-30 8-62 6-96Z" fill="${C}"/>
        <path d="M118 180l22 14 24-14M210 184l22 14 24-16" fill="none" stroke="${BILA}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${x}" cy="${y}" r="17" fill="var(--blue)" stroke="${BILA}" stroke-width="4"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:16px">${i + 1}</text>
        ${T(6, 28, 'pravá', 'style="font-size:14px"') + T(6, 45, 'strana', 'style="font-size:14px"') + T(326, 250, 'levá', 'style="font-size:14px"') + T(326, 267, 'strana', 'style="font-size:14px"')}</svg>
        <div aria-live="polite"><p class="vysl">${n}</p><p>${t}</p></div><div class="rada"><button type="button" class="tl tiche" data-d="-1">Zpět</button><button type="button" class="tl modre" data-d="1">Kam teče dál</button></div>`;
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      i = (i + +b.dataset.d + KROKY.length) % KROKY.length; nakresli();
      el.querySelector(`[data-d="${b.dataset.d}"]`).focus({ preventScroll: true });
    });
    nakresli();
  };

  const PRVKY = 'H vodík,He helium,Li lithium,Be beryllium,B bor,C uhlík,N dusík,O kyslík,F fluor,Ne neon,Na sodík,Mg hořčík,Al hliník,Si křemík,P fosfor,S síra,Cl chlor,Ar argon,K draslík,Ca vápník'.split(',').map(x => x.split(' '));
  const ex = n => `<sup>${n}</sup>`;
  K.atom = el => posuvniky(el, 'Slož si atom', '360 250', [['z', 'Protonové číslo', 1, 20, 1, 9, v => v]], ({ z }) => {
    const vr = [2, 8, 8, 2]; let zb = z; const e = vr.map(m => { const n = Math.min(m, zb); zb -= n; return n; }).filter(Boolean);
    let s = ''; e.forEach((n, i) => {
      const r = 46 + i * 24;
      s += `<circle cx="180" cy="125" r="${r}" fill="none" stroke="${INK}" stroke-width="2" opacity=".55"/>`;
      for (let j = 0; j < n; j++) { const a = -Math.PI / 2 + 2 * Math.PI * j / n + i * .3; s += `<circle cx="${(180 + r * Math.cos(a)).toFixed(1)}" cy="${(125 + r * Math.sin(a)).toFixed(1)}" r="7" fill="${i === e.length - 1 ? MODRA : INK}" stroke="${BILA}" stroke-width="2"/>`; }
    });
    const orb = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2]]; let k = z;
    const konf = orb.map(([o, m]) => { const n = Math.min(m, k); k -= n; return n ? o + ex(n) : ''; }).join(' ').trim(), val = e.at(-1), [zn, naz] = PRVKY[z - 1];
    s += `<circle cx="180" cy="125" r="27" fill="#c93d56"/><text x="180" y="133" text-anchor="middle" style="fill:#fff;font-size:24px;font-weight:700">${zn}</text>`;
    const plna = z === 2 || val === 8;
    return [s, `${naz[0].toUpperCase() + naz.slice(1)}: ${konf}`, plna ? 'Poslední vrstva je plná, je to vzácný plyn. Skoro nereaguje.' : z === 1 ? 'Jediný elektron. Vodík ho odevzdá (H⁺) nebo sdílí.' : `Valenčních elektronů má ${val}. ${val <= 3 ? `Snadno je odevzdá a vznikne ion ${zn}${val > 1 ? ex(val) : ''}⁺.` : val >= 5 ? `Do osmi mu chybí ${8 - val}.` : 'Nejraději tvoří čtyři kovalentní vazby.'}`.replace('Snadno je odevzdá a vznikne ion B³⁺.', 'Bor je ale nekov a tvoří kovalentní vazby.')];
  });

  K.ph = el => {
    const VZ = [[1.5, 'žaludeční šťáva'], [2.5, 'cola'], [3.5, 'pomerančový džus'], [5, 'černá káva'], [5.6, 'čistý déšť'], [6.8, 'sliny'], [7.4, 'krev'], [8.3, 'roztok jedlé sody'], [10.5, 'mýdlo'], [12.5, 'vápenná voda'], [14, 'hydroxid sodný 1 mol/l']];
    posuvniky(el, 'Kdy se rozpouští sklovina', '360 210', [['p', 'pH', 0, 14, .1, 6.8, v => cz(v)]], ({ p }) => {
      const b = ['#d3263f', '#e4573a', '#ef8335', '#f5a83a', '#f8c943', '#f3dc62', '#dbe07a', '#a9d18a', '#7cc3a3', '#5aabc0', '#4b8cc8', '#4a6fc4', '#4a54b5', '#4b3f9d', '#472f84'], u = p < 5.5 ? Math.min(1, (5.5 - p) / 4) : 0;
      const s = b.map((c, i) => `<rect x="${12 + i * 22.4}" y="160" width="23" height="24" fill="${c}"/><text x="${23 + i * 22.4}" y="202" text-anchor="middle" style="font-size:13px">${i}</text>`).join('') +
        `<path d="M${23.2 + p * 22.4} 158l-9-14h18Z" fill="${INK}"/>` +
        `<path d="M180 34C158 14 116 16 116 58c0 22 10 34 14 58 2 12 4 20 10 20 8 0 8-28 40-28s32 28 40 28c6 0 8-8 10-20 4-24 14-36 14-58 0-42-42-44-64-24Z" fill="#fbe3a6"/>` +
        `<path d="M180 34C158 14 116 16 116 58c0 13 4 24 7 34 40-14 74-14 114 0 3-10 7-21 7-34 0-42-42-44-64-24Z" fill="#fff" stroke="#fff" stroke-width="${9 - u * 9}" opacity="${1 - u * .75}"/>` +
        (u > 0 ? [[128, 40], [150, 30], [206, 28], [232, 44], [122, 66], [238, 72], [180, 42]].slice(0, 2 + Math.round(u * 5)).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${4 + u * 5}" fill="#8a5a2a" opacity=".8"/>`).join('') : '');
      const [ph, n] = VZ.reduce((a, c) => Math.abs(c[0] - p) < Math.abs(a[0] - p) ? c : a), e = Math.floor(-p), m = 10 ** (-p - e);
      return [s, p < 5.5 ? 'Sklovina se rozpouští' : p < 6.9 ? 'Sklovina je v bezpečí, prostředí je slabě kyselé' : p < 7.1 ? 'Neutrální prostředí' : 'Zásadité prostředí', `[H₃O⁺] = ${m.toFixed(1).replace('.', ',')} · 10<sup>${String(e).replace('-', '−')}</sup> mol/l. Podobné pH má ${n} (asi ${cz(ph)}).`];
    });
  };

  K.pohyb = el => posuvniky(el, 'Graf rychlosti', '360 240', [['a', 'Zrychlení', 0, 5, .5, 2, v => cz(v) + ' m/s²'], ['t', 'Čas', 0, 6, .5, 4, v => cz(v) + ' s']], ({ a, t }) => {
    const X = q => 46 + q * 48, Y = v => 200 - v * 5.6, v = a * t;
    const s = `<path d="M${X(0)} ${Y(0)}L${X(t)} ${Y(v)}V${Y(0)}Z" fill="#c93d56" opacity=".85"/><path d="M46 20V200H346" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${X(0)} ${Y(0)}L${X(6)} ${Y(a * 6)}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 6"/><path d="M${X(0)} ${Y(0)}L${X(t)} ${Y(v)}" stroke="${MODRA}" stroke-width="6" stroke-linecap="round"/><circle cx="${X(t)}" cy="${Y(v)}" r="8" fill="${MODRA}" stroke="${BILA}" stroke-width="3"/>` +
      [0, 2, 4, 6].map(q => T(X(q), 220, q, 'text-anchor="middle"')).join('') + [10, 20, 30].map(q => T(38, Y(q) + 5, q, 'text-anchor="end"')).join('') + T(346, 236, 'čas (s)', 'text-anchor="end"') + T(54, 18, 'rychlost (m/s)');
    return [s, `Rychlost ${cz(v)} m/s, dráha ${cz(a * t * t / 2, 2)} m`, `Rychlost v = a·t = ${cz(a)} · ${cz(t)}. Dráha je plocha pod čarou, tedy ½·a·t².`];
  });

  K.paka = el => posuvniky(el, 'Páka: břemeno 60 N ve vzdálenosti 2 cm', '360 190', [['r', 'Tvoje síla působí ve vzdálenosti', 2, 15, .5, 10, v => cz(v) + ' cm']], ({ r }) => {
    const F = 120 / r, m = 18, o = 74, x = o + r * m, h = 14 + F * 1.1;
    const s = `<rect x="22" y="96" width="330" height="13" rx="6" fill="${INK}"/><path d="M${o} 109l-24 46h48Z" fill="#c93d56"/><path d="M14 155H346" stroke="${INK}" stroke-width="4"/>
      <rect x="${o - 2 * m - 17}" y="62" width="34" height="34" rx="6" fill="#efd9a4"/>${T(o - 2 * m, 84, '60 N', 'text-anchor="middle" style="font-size:13px;fill:#4a0d24"')}${sipka(x, 94 - h, x, 95, MODRA, 7)}${T(Math.min(x, 318), 84 - h, cz(F) + ' N', 'text-anchor="middle" style="font-size:18px;font-weight:700"')}
      <path d="M${o} 170H${x}M${o} 164v12M${x} 164v12" stroke="${INK}" stroke-width="2.500"/>${T((o + x) / 2, 187, cz(r) + ' cm', 'text-anchor="middle"')}`;
    return [s, `Stačí ${cz(F)} N`, `Momenty se rovnají: 60 N · 2 cm = ${cz(F)} N · ${cz(r)} cm. ${r > 2 ? `Působíš ${cz(60 / F)}krát menší silou, ale po delší dráze, takže práci neušetříš.` : 'Stejná ramena, stejná síla.'}`];
  });

  K.hydraulika = el => posuvniky(el, 'Zubařské křeslo na dvou pístech', '360 230', [['s', 'Obsah velkého pístu (malý má 5 cm²)', 5, 100, 5, 60, v => v + ' cm²'], ['f', 'Síla na malý píst', 10, 100, 10, 50, v => v + ' N']], ({ s, f }) => {
    const F = f * s / 5, w = 34 + s * 1.06, x = 330 - w, y = 128;
    const o = `<path d="M40 ${y}V206c0 6 4 10 10 10H320c6 0 10-4 10-10V${y}H${x}V184H74V${y}Z" fill="#9bb8ee"/><path d="M40 92V206c0 6 4 10 10 10H320c6 0 10-4 10-10V92M74 92V184H${x}V92" fill="none" stroke="${INK}" stroke-width="4"/>
      <rect x="42" y="${y - 12}" width="30" height="14" fill="${INK}"/><rect x="${x + 2}" y="${y - 12}" width="${w - 4}" height="14" fill="${INK}"/>${sipka(57, 58, 57, 114, MODRA, 7)}${T(57, 48, f + ' N', 'text-anchor="middle" style="font-size:17px;font-weight:700"')}
      <g transform="translate(${x + w / 2} 114)"><path d="M0 0V-14" stroke="${INK}" stroke-width="9"/><path d="M-34-16H16c12 0 16-6 20-14l12-22" fill="none" stroke="#c93d56" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>${T(Math.min(x + w / 2, 270), 34, cz(F) + ' N', 'text-anchor="middle" style="font-size:20px;font-weight:700"')}`;
    return [o, `Křeslo zvedá síla ${cz(F)} N`, `Tlak je všude stejný: ${f} N / 5 cm² = ${cz(f / 5)} N/cm² = ${cz(f / 5 * 10)} kPa. Uzvedneš asi ${cz(F / 10, 0)} kg.`];
  });

  K.cocka = el => posuvniky(el, 'Spojka s ohniskem 20 cm (+5 D)', '360 200', [['a', 'Vzdálenost předmětu od čočky', 8, 60, 1, 45, v => v + ' cm']], ({ a }) => {
    const f = 20, m = 2.7, o = 176, y = 100, h = 26, px = o - a * m, fp = f * m;
    const zaklad = `<path d="M0 ${y}H360" stroke="${INK}" stroke-width="2"/><path d="M${o} 22c17 48 17 108 0 156-17-48-17-108 0-156Z" fill="#cfe2fb" stroke="${INK}" stroke-width="3"/>` + [-1, 1].map(q => `<circle cx="${o + q * fp}" cy="${y}" r="5" fill="${INK}"/>${T(o + q * fp, y + 22, 'F', 'text-anchor="middle"')}`).join('') + sipka(px, y, px, y - h, '#c93d56', 6);
    if (a === f) return [zaklad + `<path d="M${px} ${y - h}H${o}L${o + 180} ${y - h + h * 180 / fp}M${px} ${y - h}L${o + 180} ${y + h * 180 / (a * m)}" stroke="${MODRA}" stroke-width="2.500" fill="none"/>`, 'Obraz nevznikne', 'Předmět je přesně v ohnisku, paprsky za čočkou jdou rovnoběžně.'];
    const ao = 1 / (1 / f - 1 / a), Z = -ao / a, ox = o + ao * m, oy = y - h * Z, skut = ao > 0;
    const par = `<path d="M${px} ${y - h}H${o}L${o + 184} ${y - h + h * 184 / fp}M${px} ${y - h}L${o + 184} ${y + h * 184 / (a * m)}" stroke="${MODRA}" stroke-width="2.500" fill="none"/>` + (skut ? '' : `<path d="M${o} ${y - h}L${ox} ${oy}M${px} ${y - h}L${ox} ${oy}" stroke="${MODRA}" stroke-width="2" stroke-dasharray="5 5" fill="none"/>`);
    return [zaklad + par + sipka(ox, y, ox, oy, skut ? MODRA : '#7a8fe8', 6), skut ? `Skutečný převrácený obraz ${cz(ao, 0)} cm za čočkou` : `Zdánlivý přímý obraz, ${cz(Math.abs(Z))}krát zvětšený`, skut ? `Zvětšení Z = ${cz(Z)}. ${a > 40 ? 'Obraz je zmenšený, protože předmět je dál než 2f.' : a === 40 ? 'V bodě 2f je obraz stejně velký.' : 'Mezi f a 2f je obraz zvětšený.' + (ox > 350 ? ' Tady už vznikne až za okrajem kresby.' : '')}` : 'Předmět je blíž než ohnisko, čočka funguje jako lupa.'];
  });

  K.ohm = el => posuvniky(el, 'Ohmův zákon v obvodu', '360 200', [['u', 'Napětí', 0, 24, 1, 12, v => v + ' V'], ['r', 'Odpor žárovky', 2, 40, 1, 8, v => v + ' Ω']], ({ u, r }) => {
    const I = u / r, P = u * I, j = Math.min(1, P / 60), n = 8;
    const s = `<path d="M60 108V40H300V108M300 140V172H60V126" fill="none" stroke="${INK}" stroke-width="5"/><path d="M34 108H86M46 126H74" stroke="${INK}" stroke-width="7"/>${T(98, 122, u + ' V', 'style="font-size:18px;font-weight:700"')}
      <circle cx="300" cy="118" r="${30 + j * 26}" fill="#ffd23f" opacity="${j * .55}"/><circle cx="300" cy="118" r="26" fill="${j ? '#ffd23f' : BILA}" fill-opacity="${.25 + j * .75}" stroke="${INK}" stroke-width="5"/><path d="M282 100l36 36M318 100l-36 36" stroke="${INK}" stroke-width="4"/>${T(262, 122, r + ' Ω', 'text-anchor="end" style="font-size:18px;font-weight:700"')}` +
      (I > 0 ? [...Array(n)].map((_, i) => i < Math.max(1, Math.min(n, Math.round(I * 1.4))) ? sipka(84 + i * 26, 40, 104 + i * 26, 40, MODRA, 5) : '').join('') : '') + T(180, 26, `I = ${cz(I, 2)} A`, 'text-anchor="middle" style="font-size:18px;font-weight:700"');
    return [s, `Proud ${cz(I, 2)} A, výkon ${cz(P)} W`, `I = U/R = ${u}/${r}. P = U·I. Zkus zdvojnásobit napětí: výkon vzroste čtyřikrát.`];
  });

  K.polocas = el => {
    const poradi = [...Array(64).keys()].sort((a, b) => (a * 37 + 11) % 64 - (b * 37 + 11) % 64);
    posuvniky(el, 'Přeměna jader jodu 131 (poločas 8 dní)', '360 218', [['t', 'Uplynulo', 0, 40, 1, 8, v => v + (v === 1 ? ' den' : v > 1 && v < 5 ? ' dny' : ' dní')]], ({ t }) => {
      const p = .5 ** (t / 8), n = Math.round(64 * p), X = d => 196 + d * 3.8, Y = q => 176 - q * 150;
      const jadra = poradi.map((k, i) => `<circle cx="${20 + k % 8 * 20}" cy="${34 + (k >> 3) * 20}" r="8" fill="${i < n ? MODRA : 'none'}" stroke="${INK}" stroke-width="2"/>`).join('');
      const kriv = [...Array(41).keys()].map(d => `${X(d).toFixed(1)} ${Y(.5 ** (d / 8)).toFixed(1)}`).join('L');
      return [jadra + `<path d="M196 20V176H354" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${kriv}" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="${X(t)}" cy="${Y(p)}" r="8" fill="${MODRA}" stroke="${BILA}" stroke-width="3"/>` + [8, 16, 24, 32].map(d => T(X(d), 194, d, 'text-anchor="middle" style="font-size:13px"')).join('') + T(354, 212, 'dny', 'text-anchor="end" style="font-size:13px"'),
        `Zbývá ${cz(p * 100)} % jader`, `Uplynulo ${cz(t / 8, 2)} poločasu, N = N₀ · (½)<sup>${cz(t / 8, 2)}</sup>. Přeměnilo se ${cz(100 - p * 100)} %.`];
    });
  };
  K.pomucky = { cz, T, sipka, posuvniky, pevne, INK, BILA, CERV, MODRA, VODA };   // pro kresby2.js
  return K;
})();
