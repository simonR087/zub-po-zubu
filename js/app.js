// vlastní funkce, ne jen blok { }: se samotným blokem appka v Safari 16 spadla
(function () {
const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)];
const obsah = $('#obsah');
const PREDMETY = { 1: 'Biologie', 2: 'Člověk', 3: 'Chemie', 4: 'Fyzika' };
const PORADI = [1, 2, 3, 4].flatMap(q => [1, 2, 3, 4, 5, 6, 7, 8].map(i => q * 10 + i));
const ZKOUSKA = new Date(2027, 5, 17);
const PISMENA = 'abcd';
var docasne = 0;                                   // interval stopek

// ---------- pomůcky ----------
// pevné mezery po jednopísmenných předložkách a mezi číslem a jednotkou
const nb = s => s.replace(/(^|[\s(>,])([A-Za-zλωαβφη]) = (?=\S)/g, '$1$2\u00a0=\u00a0').replace(/\bpH (?=\d)/g, 'pH\u00a0').replace(/mm Hg/g, 'mm\u00a0Hg').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(^|[\s(„>])([kvszaiouKVSZAIOU]) (?=\S)/g, '$1$2\u00a0').replace(/(\d) (?=(%|°C|[kmcµnMG]?(m|g|l|s|J|W|V|A|N|Pa|Hz|K|T|F|D|h|mol|eV)\b|Ω|min|hod|dn[íy]|let\b|·))/g, '$1\u00a0').replace(/· (?=[\d¹])/g, '·\u00a0');
const mezery = o => { const w = document.createTreeWalker(o, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = nb(w.currentNode.data).replace(/1\. LF UK/g, '1.\u00a0LF\u00a0UK'); if (t !== w.currentNode.data) w.currentNode.data = t; } };
const zamichej = p => { const a = [...p]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tvarSlova = (n, a, b, c) => `${n}\u00a0${n === 1 ? a : n > 1 && n < 5 ? b : c}`;
const den = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const dniDo = d => Math.round((d - den(new Date())) / 864e5);
const otazka = id => { const [z, i] = id.split('-'); return LEKCE[z].q[i]; };
const idcka = z => LEKCE[z].q.map((_, i) => `${z}-${i}`);
const VSECHNY = PORADI.flatMap(idcka);
const foto = z => (window.FOTO || {})[z] || [];

// Zub: kaz = aspoň jedna otázka naposledy špatně, čistý = 5 a víc dobře a žádná špatně, lesk = všechny dobře
function stav(z) {
  const v = idcka(z).map(id => Pokrok.data.q[id]).filter(Boolean), zle = v.filter(x => !x[0]).length;
  return zle ? 'kaz' : v.length === LEKCE[z].q.length ? 'lesk' : v.length >= 5 ? 'cisty' : v.length ? 'kus' : 'ceka';
}
const dobrych = z => idcka(z).filter(id => Pokrok.data.q[id]?.[0]).length;
const slovo = z => ({ kaz: 'kaz', lesk: 'vyleštěný', cisty: 'čistý', kus: `${dobrych(z)} z ${LEKCE[z].q.length}`, ceka: 'nečištěný' })[stav(z)];
const kazy = () => VSECHNY.filter(id => Pokrok.data.q[id]?.[0] === 0);
const naRade = () => { const s = PORADI.map(z => [z, stav(z)]); return (s.find(x => x[1] === 'kaz') || s.find(x => x[1] === 'kus') || s.find(x => x[1] === 'ceka') || s.find(x => x[1] === 'cisty') || [0])[0]; };

// ---------- chrup ----------
function chrup() {
  const st = Object.fromEntries(PORADI.map(z => [z, stav(z)])), dal = naRade(), dni = dniDo(ZKOUSKA), k = kazy().length;
  const n = s => PORADI.filter(z => st[z] === s).length, cistych = n('cisty') + n('lesk');
  const odpocet = dni > 1 ? [tvarSlova(dni, 'den', 'dny', 'dní'), 'do zkoušky na 1.\u00a0LF'] : dni === 1 ? ['Zítra', 'je zkouška na 1.\u00a0LF'] : dni === 0 ? ['Dnes', 'je zkouška, hodně štěstí'] : ['Hotovo', 'zkouška byla 17.\u00a06.\u00a02027'];
  const sekce = q => {
    const zuby = PORADI.filter(z => Math.floor(z / 10) === q), c = zuby.filter(z => st[z] === 'cisty' || st[z] === 'lesk').length;
    return `<section class="predmet p${q}"><h2>${PREDMETY[q]}</h2><p>${c} z 8 čistých</p><ol>${zuby.map(z => {
      const f = foto(z)[0];
      return `<li class="${st[z]}"><a href="#zub-${z}">${f ? `<img src="img/${f.nahled || f.f}" alt="" loading="lazy">` : ''}<span>${z} ${nb(LEKCE[z].n)} <small class="${st[z]}">${slovo(z)}</small></span></a></li>`;
    }).join('')}</ol></section>`;
  };
  obsah.innerHTML = `<div class="domu"><div class="usta">${Chrup.usta(st, dal, z => `Zub ${z}, ${LEKCE[z].n}, ${slovo(z)}`)}
    <div class="uvnitr"><div><h1>${odpocet[0]}</h1><p>${odpocet[1]}</p></div><div class="dalsi">${dal ? `<span>Na řadě je zub ${dal}</span><b>${nb(LEKCE[dal].n)}</b><a class="tl modre" href="#zub-${dal}">${st[dal] === 'kaz' ? 'Opravit kaz' : 'Vyčistit zub'}</a>` : '<b>Všechny zuby se lesknou</b><a class="tl modre" href="#test">Zkusit test</a>'}</div></div></div>
    <div class="stav"><p>${tvarSlova(cistych, 'čistý zub', 'čisté zuby', 'čistých zubů')} z 32${n('lesk') ? `, z toho ${n('lesk')} ${n('lesk') === 1 ? 'vyleštěný' : 'vyleštěných'}` : ''}. Zub je čistý po 5 správných odpovědích, vyleštěný po osmi.</p>
    <div class="rada">${k ? `<a class="tl" href="#kazy">Opravit kazy, ${tvarSlova(k, 'otázka', 'otázky', 'otázek')}</a>` : ''}<a class="tl tiche" href="#test">Test nanečisto</a></div></div>
    <div class="predmety">${[1, 2, 3, 4].map(sekce).join('')}</div>${window.claude ? '' : ZALOHA}</div>`;
  if (!window.claude) ozivZalohu();
  $('.usta').addEventListener('click', e => { const z = e.target.closest('[data-zub]'); if (z) location.hash = 'zub-' + z.dataset.zub; });
}

// ---------- záloha pokroku (jen mimo Claude, kde se pokrok drží v prohlížeči) ----------
const ZALOHA = `<section class="zaloha"><h2>Záloha pokroku</h2><p>Pokrok se ukládá jen v tomto prohlížeči. Zálohu si ulož před výměnou telefonu nebo smazáním dat, případně když chceš pokračovat na jiném zařízení.</p>
  <div class="rada"><button type="button" class="tl tiche" data-zalohuj>Zálohovat pokrok</button><button type="button" class="tl tiche" data-obnov>Obnovit ze zálohy</button><input type="file" accept=".json,application/json" hidden></div><p role="status"></p></section>`;
function ozivZalohu() {
  const s = $('.zaloha'), vstup = $('input', s), hlas = t => { const e = $('.zaloha [role=status]'); if (e) e.textContent = t; };
  $('[data-zalohuj]', s).addEventListener('click', async () => {
    const jmeno = `zub-po-zubu-zaloha-${new Date().toLocaleDateString('sv')}.json`, soubor = new File([Pokrok.zaloha()], jmeno, { type: 'application/json' });
    // na telefonu nabídne sdílení (Soubory, zpráva sobě), jinde soubor stáhne
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [soubor] })) {
      try { await navigator.share({ files: [soubor] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(soubor); a.download = jmeno; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    hlas('Záloha je stažená jako ' + jmeno + '.');
  });
  $('[data-obnov]', s).addEventListener('click', () => vstup.click());
  vstup.addEventListener('change', async () => {
    const f = vstup.files[0]; if (!f) return;
    const ok = Pokrok.obnov(await f.text().catch(() => ''));
    if (ok) chrup();
    hlas(ok ? 'Pokrok ze zálohy je obnovený.' : 'Tohle není záloha z aplikace Zub po zubu.');
  });
}

// ---------- obrázek s body ----------
function figura(f, i) {
  const b = f.b || [];
  return `<figure class="foto" data-foto="${i}"><div class="ram${f.h > f.w * 1.15 ? ' vysoky' : ''}"><div class="platno"><img src="img/${f.f}" width="${f.w}" height="${f.h}" alt="${f.n}"${i ? ' loading="lazy"' : ''}>${b.map((x, j) => `<button type="button" class="bod" data-bod="${j}" aria-pressed="${!j}" aria-label="${x[2]}" style="left:${x[0]}%;top:${x[1]}%"></button>`).join('')}</div></div>
    ${b.length ? `<div class="stitky">${b.map((x, j) => `<button type="button" data-bod="${j}" aria-pressed="${!j}">${x[2]}</button>`).join('')}</div><div class="vyklad" aria-live="polite"><h3>${b[0][2]}</h3><p>${nb(b[0][3])}</p></div>` : ''}
    <figcaption><span>${nb(f.t)}</span>${f.a ? `<span class="drobne">Autor: ${f.z ? `<a href="${f.z}">${f.a}</a>` : f.a}, ${f.l}</span>` : ''}</figcaption></figure>`;
}
function ozivFigury(o, fotky) {
  $$('figure.foto', o).forEach(el => el.addEventListener('click', e => {
    const t = e.target.closest('[data-bod]'); if (!t) return;
    const b = fotky[el.dataset.foto].b[t.dataset.bod];
    $$('[data-bod]', el).forEach(x => x.setAttribute('aria-pressed', x.dataset.bod === t.dataset.bod));
    $('.vyklad h3', el).innerHTML = b[2]; $('.vyklad p', el).innerHTML = nb(b[3]);
  }));
}

// ---------- výklad ----------
// Řešený příklad a kontrolní otázka se odkrývají klepnutím, aby si je žák nejdřív zkusil.
const tabulka = r => `<table><thead><tr>${r[0].map(x => `<th scope="col">${nb(x)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(x => `<tr>${x.map((y, i) => i ? `<td>${nb(y)}</td>` : `<th scope="row">${nb(y)}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
const priklad = (p, ven) => `<div class="priklad"><h3>Příklad</h3><p>${nb(p[0])}</p><details${ven ? ' open' : ''}><summary>Postup a výsledek</summary><ol>${p[1].map(x => `<li>${nb(x)}</li>`).join('')}</ol><p class="vysledekp">${nb(p[2])}</p></details></div>`;
const overeni = o => `<div class="priklad"><h3>Zkus odpovědět</h3><p>${nb(o[0])}</p><details><summary>Odpověď</summary><p>${nb(o[1])}</p></details></div>`;
const klic = f => f.f.replace(/^\d+-|\.\w+$/g, ''), odstavce = k => k.t.map(x => `<p>${nb(x)}</p>`).join('');
const kapitolaOtazky = id => { const [z, i] = id.split('-'); return VYKLAD[z].find(k => k.q?.includes(+i)); };
const podrobne = id => id ? `<details class="vic" data-id="${id}"><summary>Vysvětlit podrobněji</summary></details>` : '';
// obsah se do „Vysvětlit podrobněji“ vloží až při otevření (událost toggle nebublá, proto zachytávání)
addEventListener('toggle', e => {
  const d = e.target; if (!d.matches?.('.vic') || !d.open || d.dataset.plne) return;
  d.dataset.plne = 1;
  const k = kapitolaOtazky(d.dataset.id), z = d.dataset.id.split('-')[0], f = foto(z).filter(x => [].concat(k.f || []).includes(klic(x)));
  d.insertAdjacentHTML('beforeend', `<div class="rozbor"><h3>${nb(k.n)}</h3>${odstavce(k)}${k.k ? '<section class="kresba"></section>' : ''}${f.slice(0, k.k ? 0 : 1).map(x => `<img src="img/${x.f}" alt="${x.n}" width="${x.w}" height="${x.h}">`).join('')}${k.tb ? tabulka(k.tb) : ''}${k.pr ? priklad(k.pr, true) : ''}<a href="#zub-${z}">Celá lekce ${nb(LEKCE[z].n)}</a></div>`);
  if (k.k) KRESBY[k.k]($('.kresba', d));
}, true);

// ---------- lekce ----------
function lekce(z, ke) {
  const L = LEKCE[z], F = foto(z), V = VYKLAD[z], body = p => `<ul class="fakta">${p.map(x => `<li>${nb(x)}</li>`).join('')}</ul>`;
  const uziti = V.flatMap(k => [].concat(k.f || [])), fig = x => { const i = F.findIndex(f => klic(f) === x); return figura(F[i], i); };
  // nahoře je fotka první kapitoly, jinak fotka, kterou žádná kapitola nepoužívá, jinak první fotka (v kapitole se pak neopakuje)
  const prvni = [].concat(V[0].f || [])[0] || F.map(klic).find(x => !uziti.includes(x)) || klic(F[0]);
  const kapitola = (k, j) => {
    const fot = [].concat(k.f || []).filter(x => x !== prvni).map(fig).join(''), kr = k.k ? `<section class="kresba" data-kresba="${k.k}"></section>` : '', obr = fot || kr;
    const tb = k.tb ? tabulka(k.tb) : '', pr = k.pr ? priklad(k.pr) : '', o = k.o ? overeni(k.o) : '', n = k.q?.length;
    const vedle = obr || tb + pr || o, pod = obr ? (fot && kr) + tb + pr + o : tb + pr ? o : '';
    return `<section class="kap" id="kap-${j}" tabindex="-1"><div class="txt"><h2>${nb(k.n)}</h2>${odstavce(k)}</div><div class="vedle">${vedle}</div><div class="pod">${pod}${n ? `<div><button type="button" class="tl tiche" data-kap="${j}">Procvičit kapitolu, ${tvarSlova(n, 'otázka', 'otázky', 'otázek')}</button></div>` : ''}</div></section>`;
  };
  const hotovo = dobrych(z), tl = `<div class="rada"><button type="button" class="tl modre" data-kolo>${stav(z) === 'kaz' ? 'Opravit kaz' : hotovo ? 'Další otázky' : 'Vyčistit zub, 5 otázek'}</button></div><p class="drobne">${hotovo ? `Správně máš ${hotovo} z ${L.q.length} otázek.` : `K tématu je ${L.q.length} otázek.`}</p>`;
  obsah.innerHTML = `<article class="lekce"><div class="hlava"><div><p>Zub ${z}, ${PREDMETY[Math.floor(z / 10)]}</p><h1>${nb(L.n)}</h1></div><button type="button" class="tl tiche" data-kolo>Rovnou k otázkám</button></div><div class="telo">
    <div class="uvodem"><div>${fig(prvni)}</div><div><p class="uvod">${nb(L.uvod)}</p><h2>Co se tu naučíš</h2><ol class="kapitoly">${V.map((k, j) => `<li><button type="button" data-jdi="${j}">${nb(k.n)}</button></li>`).join('')}</ol></div></div>
    ${V.map(kapitola).join('')}
    <div class="shrnuti"><section><h2>Shrnutí: tohle musíš umět</h2>${body(L.umet)}</section><div><section class="pozor"><h2>Pozor v testu</h2>${body(L.chytak)}</section><section class="ordinace"><h2>V ordinaci</h2><p>${nb(L.ord)}</p></section><div>${tl}</div></div></div></div></article>`;
  ozivFigury(obsah, F);
  $$('[data-kresba]').forEach(e => KRESBY[e.dataset.kresba](e));
  const jdi = j => { const k = $('#kap-' + j); k?.scrollIntoView(); k?.focus({ preventScroll: true }); };
  $$('[data-jdi]').forEach(b => b.addEventListener('click', () => jdi(b.dataset.jdi)));
  $$('[data-kolo]').forEach(b => b.addEventListener('click', () => kolo(z)));
  $$('[data-kap]').forEach(b => b.addEventListener('click', () => koloKapitoly(z, +b.dataset.kap)));
  if (ke !== undefined) jdi(ke);
}
// jen otázky, které vysvětluje jedna kapitola, a pak zpátky ke čtení
function koloKapitoly(z, j) {
  const V = VYKLAD[z], dal = j + 1 < V.length ? j + 1 : j;
  kviz(zamichej(V[j].q).map(i => zPole(`${z}-${i}`)), { konec: (d, c) => ({ stav: d === c ? 'cisty' : 'kaz', nadpis: `${d} z ${c}`,
    text: d === c ? `Kapitole „${V[j].n}“ rozumíš.` : `Přečti si kapitolu „${V[j].n}“ ještě jednou a zkus to znovu.`,
    akce: [[d < c ? 'Zpět ke kapitole' : dal > j ? 'Číst dál' : 'Zpět k lekci', () => lekce(z, d < c ? j : dal)], ['Zkusit znovu', () => koloKapitoly(z, j)]] }) });
}
// kolo 5 otázek: nejdřív kazy, pak neviděné, pak nejdéle neopakované
function kolo(z) {
  const v = id => Pokrok.data.q[id], vaha = id => !v(id) ? 1 : v(id)[0] ? 2 : 0;
  const ids = zamichej(idcka(z)).sort((a, b) => vaha(a) - vaha(b) || (v(a)?.[2] || 0) - (v(b)?.[2] || 0)).slice(0, 5);
  kviz(ids.map(zPole), {
    konec: (dobre, celkem) => {
      const s = stav(z), dal = PORADI[(PORADI.indexOf(z) + 1) % 32];
      return { stav: s, nadpis: s === 'lesk' ? `Zub ${z} se leskne` : s === 'cisty' ? `Zub ${z} je čistý` : s === 'kaz' ? `Zub ${z} má kaz` : `${dobre} z ${celkem}`,
        text: s === 'lesk' ? 'Všech osm otázek máš správně.' : s === 'cisty' ? `Správně ${dobre} z ${celkem}. Na lesk zbývá ${tvarSlova(8 - dobrych(z), 'otázka', 'otázky', 'otázek')}.` : s === 'kaz' ? `Správně ${dobre} z ${celkem}. Projdi si vysvětlení a kaz oprav, stačí odpovědět znovu.` : 'Ještě chvíli a zub bude čistý.',
        akce: [[s === 'kaz' ? 'Opravit kaz' : s === 'lesk' ? 'Zopakovat' : 'Další kolo', () => kolo(z)], ['Zpět k lekci', () => ukaz()], [`Další zub: ${LEKCE[dal].n}`, () => { location.hash = 'zub-' + dal; }]] };
    }
  });
}
const zPole = id => { const q = otazka(id); return { id, z: q[0], o: zamichej([0, 1, 2, 3]).map(i => [q[1][i], i === 0]), v: q[2] }; };

// ---------- procvičování s okamžitou odpovědí ----------
function kviz(ot, nast) {
  let i = 0, dobre = 0; const spatne = [];
  const krok = () => {
    const q = ot[i];
    obsah.innerHTML = `<section class="kviz"><div><div class="prubeh"><span>${i + 1} z ${ot.length}</span><i><b style="width:${i / ot.length * 100}%"></b></i></div>
      ${q.f ? `<img class="velkefoto" src="img/${q.f}" alt="Fotka k určení">` : ''}<h1 class="zadani">${nb(q.z)}</h1>
      <div class="odpovedi">${q.o.map((o, j) => `<button type="button" data-o="${j}"><b>${PISMENA[j]}</b><span>${nb(o[0])}</span></button>`).join('')}</div><div aria-live="polite" class="misto"></div></div></section>`;
    scrollTo(0, 0); $('.zadani').tabIndex = -1; $('.zadani').focus({ preventScroll: true });
    $('.odpovedi').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      const ok = q.o[b.dataset.o][1], sp = q.o.findIndex(o => o[1]);
      if (ok) dobre++; else spatne.push(q);
      if (q.id) Pokrok.odpoved(q.id, ok);
      $$('.odpovedi button').forEach((x, j) => { x.disabled = true; if (j === sp) { x.classList.add('dobre'); $('span', x).insertAdjacentHTML('beforeend', '<small>Správná odpověď</small>'); } else if (x === b) { x.classList.add('spatne'); $('span', x).insertAdjacentHTML('beforeend', '<small>Tvoje odpověď</small>'); } });
      $('.misto').innerHTML = `<div class="verdikt"><h3>${ok ? 'Správně' : 'Tady je kaz'}</h3><p>${nb(q.v)}</p></div><div class="rada" style="margin-top:14px"><button type="button" class="tl">${i + 1 < ot.length ? 'Další otázka' : 'Výsledek'}</button></div>${podrobne(q.id)}`;
      const d = $('.misto .tl');
      d.addEventListener('click', () => { i++; i < ot.length ? krok() : zaver(); });
      d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest' });
    });
  };
  const zaver = () => {
    const v = nast.konec(dobre, ot.length);
    obsah.innerHTML = `<section class="kviz"><div><div class="vysledek">${Chrup.jeden(v.stav)}<div><h1>${v.nadpis}</h1><p>${nb(v.text)}</p></div></div>
      <div class="rada">${v.akce.map((a, j) => `<button type="button" class="tl ${j ? 'tiche' : 'modre'}" data-a="${j}">${nb(a[0])}</button>`).join('')}</div>${seznamChyb(spatne)}</div></section>`;
    scrollTo(0, 0);
    $$('[data-a]').forEach(b => b.addEventListener('click', v.akce[b.dataset.a][1]));
  };
  krok();
}
const seznamChyb = p => p.length ? `<h2>Co si zopakovat</h2><ul class="chyby">${p.map(q => `<li>${q.f ? `<img class="velkefoto" src="img/${q.f}" alt="" loading="lazy" style="max-height:200px">` : ''}<h3>${nb(q.z)}</h3><p><strong>${nb(q.o.find(o => o[1])[0])}</strong></p><p>${nb(q.v)}</p>${podrobne(q.id)}</li>`).join('')}</ul>` : '';

function opravaKazu() {
  const k = zamichej(kazy()).slice(0, 15);
  if (!k.length) { location.hash = 'chrup'; return; }
  kviz(k.map(zPole), { konec: (d, c) => { const zb = kazy().length; return { stav: zb ? 'kaz' : 'cisty', nadpis: zb ? `Opraveno ${d} z ${c}` : 'Žádné kazy', text: zb ? `Zbývá ${tvarSlova(zb, 'otázka', 'otázky', 'otázek')} s kazem.` : 'Všechny chyby máš opravené.', akce: zb ? [['Pokračovat', opravaKazu], ['Zpět na chrup', () => { location.hash = 'chrup'; }]] : [['Zpět na chrup', () => { location.hash = 'chrup'; }]] }; } });
}
function poznavacka() {
  const vse = PORADI.flatMap(z => foto(z).filter(f => f.n && !f.bezkvizu).map(f => ({ ...f, zub: z })));
  const ot = zamichej(vse).slice(0, 10).map(f => {
    const q = Math.floor(f.zub / 10), jine = zamichej(vse.filter(x => x.n !== f.n)).sort((a, b) => (Math.floor(b.zub / 10) === q) - (Math.floor(a.zub / 10) === q)).filter((x, i, p) => p.findIndex(y => y.n === x.n) === i).slice(0, 3);
    return { f: f.f, z: 'Co je na snímku?', o: zamichej([[f.n, true], ...jine.map(x => [x.n, false])]), v: `${f.t} <a href="#zub-${f.zub}">Zub ${f.zub}, ${LEKCE[f.zub].n}</a>` };
  });
  kviz(ot, { konec: (d, c) => ({ stav: d === c ? 'lesk' : d >= 7 ? 'cisty' : 'kus', nadpis: `${d} z ${c}`, text: d === c ? 'Všechny snímky máš správně.' : 'Do chrupu se poznávačka nepočítá, je jen na trénink oka.', akce: [['Dalších 10 fotek', poznavacka], ['Zpět na testy', () => ukaz()]] }) });
}

// ---------- test nanečisto ----------
let test = null;
function losuj(zuby, n) {                        // rovnoměrně ze všech témat, uvnitř tématu náhodně
  const p = zamichej(zuby).map(z => zamichej(idcka(z))), v = [];
  for (let i = 0; v.length < n; i++) { const r = p[i % p.length]; if (r.length) v.push(r.pop()); }
  return zamichej(v);
}
function novyTest(typ, minut) {
  const zuby = (...q) => PORADI.filter(z => q.includes(Math.floor(z / 10))), cely = typ === 'cely';
  const casti = [['b', losuj(zuby(1, 2), cely ? 34 : 10)], ['c', losuj(zuby(3), cely ? 33 : 10)], ['f', losuj(zuby(4), cely ? 33 : 10)]];
  const ids = casti.flatMap(c => c[1]), bez = cely ? casti.flatMap(c => c[1].slice(30)) : [];
  test = { typ, ids: casti.flatMap(c => zamichej(c[1])), bez, por: ids.map(() => zamichej([0, 1, 2, 3])), odp: ids.map(() => -1), i: 0, zacatek: Date.now(), limit: minut * 6e4 };
  Pokrok.rozdelany.pis(test); beh();
}
const cas = ms => { const s = Math.max(0, Math.floor(ms / 1000)), p = n => String(n).padStart(2, '0'); return `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; };
function beh() {
  const t = test, id = t.ids[t.i], q = otazka(id), p = t.por[t.i], N = t.ids.length;
  obsah.innerHTML = `<section class="kviz"><div><div class="prubeh"><span>${t.i + 1} z ${N}</span><i><b style="width:${t.odp.filter(x => x >= 0).length / N * 100}%"></b></i><span id="cas"></span></div>
    <h1 class="zadani" tabindex="-1">${nb(q[0])}</h1><div class="odpovedi">${p.map((k, j) => `<button type="button" data-o="${j}" aria-pressed="${t.odp[t.i] === j}"><b>${PISMENA[j]}</b><span>${nb(q[1][k])}</span></button>`).join('')}</div>
    <div class="rada konec"><button type="button" class="tl tiche" data-k="-1"${t.i ? '' : ' disabled style="visibility:hidden"'}>Zpět</button><button type="button" class="tl" data-k="1">${t.i + 1 < N ? 'Další' : 'Odevzdat'}</button></div>
    <details><summary style="cursor:pointer;font-weight:600;min-height:44px;display:list-item;padding-top:10px">Přehled otázek a odevzdání</summary><div class="cisla" style="margin:12px 0">${t.ids.map((_, j) => `<button type="button" data-j="${j}" class="${t.odp[j] >= 0 ? 'ma' : ''}"${j === t.i ? ' aria-current="true"' : ''} aria-label="Otázka ${j + 1}${t.odp[j] >= 0 ? ', zodpovězená' : ''}">${j + 1}</button>`).join('')}</div><button type="button" class="tl tiche" data-odevzdat>Odevzdat test</button></details><div class="misto"></div></div></section>`;
  const cti = () => { const uz = Date.now() - t.zacatek; const c = $('#cas'); if (!c || test !== t) return clearInterval(docasne); c.textContent = cas(t.limit ? t.limit - uz : uz); if (t.limit && uz >= t.limit) vyhodnot(true); };
  clearInterval(docasne); docasne = setInterval(cti, 1000); cti();
  if (test !== t) return;
  const jdi = j => { t.i = j; Pokrok.rozdelany.pis(t); beh(); scrollTo(0, 0); $('.zadani')?.focus({ preventScroll: true }); };
  const dotaz = () => {
    const zb = t.odp.filter(x => x < 0).length;
    $('.misto').innerHTML = `<div class="dotaz"><h3>${zb ? `Bez odpovědi ${tvarSlova(zb, 'zůstává otázka', 'zůstávají otázky', 'zůstává otázek')}` : 'Všechny otázky mají odpověď'}</h3><p>${zb ? 'Za chybu se nic neodečítá, takže se vyplatí tipnout si všechny.' : 'Můžeš odevzdat.'}</p><div class="rada"><button type="button" class="tl modre" data-ano>Odevzdat</button><button type="button" class="tl tiche" data-ne>Ještě ne</button></div></div>`;
    $('[data-ano]').addEventListener('click', () => vyhodnot(false)); $('[data-ne]').addEventListener('click', () => { $('.misto').innerHTML = ''; });
    $('.dotaz').scrollIntoView({ block: 'center' }); $('[data-ano]').focus({ preventScroll: true });
  };
  $('.odpovedi').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; t.odp[t.i] = +b.dataset.o; Pokrok.rozdelany.pis(t); $$('.odpovedi button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $$('[data-k]').forEach(b => b.addEventListener('click', () => { const j = t.i + +b.dataset.k; j < N ? jdi(j) : dotaz(); }));
  $$('[data-j]').forEach(b => b.addEventListener('click', () => jdi(+b.dataset.j)));
  $('[data-odevzdat]').addEventListener('click', dotaz);
}
function vyhodnot(dosel) {
  clearInterval(docasne);
  const t = test, r = { b: 0, c: 0, f: 0 }, chyby = []; let nehod = 0;
  t.ids.forEach((id, i) => {
    const o = t.odp[i], ok = o >= 0 && t.por[i][o] === 0, d = +id[0], s = d < 3 ? 'b' : d === 3 ? 'c' : 'f';
    if (t.bez.includes(id)) nehod += ok; else r[s] += ok;
    if (o >= 0) Pokrok.odpoved(id, ok);
    if (!ok) chyby.push({ id, ...{ z: otazka(id)[0], v: otazka(id)[2], o: [[otazka(id)[1][0], true]] } });
  });
  const cely = t.typ === 'cely', max = cely ? 30 : 10, body = r.b + r.c + r.f, pct = body / (3 * max) * 100;
  Pokrok.test({ t: Date.now(), typ: t.typ, ...r }); Pokrok.rozdelany.pis(null); test = null;
  obsah.innerHTML = `<section class="kviz"><div><div class="vysledek">${Chrup.jeden(pct >= 90 ? 'lesk' : pct >= 77.5 ? 'cisty' : pct >= 50 ? 'kus' : 'kaz')}<div><h1>${body} z ${3 * max} bodů</h1><p>${dosel ? 'Čas vypršel. ' : ''}${pct >= 77.5 ? 'Je to nad loňskou hranicí přijetí na zubní lékařství.' : 'Na loňskou hranici přijetí to zatím nestačí.'}</p></div></div>
    ${pruhy([['Biologie', r.b, max], ['Chemie', r.c, max], ['Fyzika', r.f, max]])}<p class="drobne">Čárka ukazuje 77,5 % bodů, což byla loňská hranice (124 ze 160 i s bonusem).${cely ? ` Z 10 nehodnocených otázek máš správně ${nehod}, do bodů se nepočítají.` : ''}</p>
    <div class="rada"><a class="tl modre" href="#chrup">Zpět na chrup</a><button type="button" class="tl tiche" data-zpet>Další test</button></div>${seznamChyb(chyby)}</div></section>`;
  scrollTo(0, 0); $('[data-zpet]').addEventListener('click', () => ukaz());
}
const pruhy = (p, cara = 77.5) => `<div class="pruhy">${p.map(([n, a, m]) => `<div><p><span>${n}</span><span>${a} z ${m}</span></p><i><b style="width:${a / m * 100}%"></b><u style="left:${cara}%"></u></i></div>`).join('')}</div>`;

function testy() {
  const h = [...Pokrok.data.testy].reverse().slice(0, 8), r = Pokrok.rozdelany.cti(), nf = PORADI.flatMap(foto).filter(f => !f.bezkvizu).length;
  const casy = (id, v, d) => `<fieldset class="casy"><legend>Čas</legend>${v.map(m => `<label><input type="radio" name="${id}" id="${id}-${m}" value="${m}"${m === d ? ' checked' : ''}><span>${m ? m + '\u00a0min' : 'bez limitu'}</span></label>`).join('')}</fieldset>`;
  obsah.innerHTML = `<div class="pas"><h1>Test nanečisto</h1><p>Stejný formát jako na 1. LF UK v roce 2027: jedna správná odpověď ze čtyř, za chybu se nic neodečítá, kalkulačka zůstává doma.</p>${r?.ids ? `<div class="rada"><button type="button" class="tl modre" data-pokracuj>Pokračovat v rozdělaném testu, otázka ${+r.i + 1} z ${r.ids.length}</button></div>` : ''}</div>
    <div class="bily"><div><div class="druhy">
      <div><h2>Celý test</h2><p>100 otázek. 30 hodnocených z biologie, 30 z chemie, 30 z fyziky a 10 nehodnocených. Které to jsou, se dozvíš až na konci.</p>${casy('cely', [0, 90, 120, 150], 120)}<button type="button" class="tl modre" data-test="cely">Začít celý test</button></div>
      <div><h2>Krátký test</h2><p>30 otázek, 10 z každého předmětu. Vejde se do cesty tramvají.</p>${casy('kratky', [0, 20, 35], 35)}<button type="button" class="tl" data-test="kratky">Začít krátký test</button></div>
      <div><h2>Poznávačka</h2><p>Deset snímků, mikroskop, rentgen i sklo z laboratoře. Co na nich je?</p><img src="img/${foto(48)[0]?.f || ''}" alt=""><button type="button" class="tl" data-poznej>Začít poznávačku</button></div></div>
      <p class="drobne">Fakulta ve zveřejněných podmínkách neuvádí, jak dlouho bude test v roce 2027 trvat, proto si čas volíš. Otázky jsou cvičné a psané pro tuhle aplikaci, nejsou to otázky fakulty.</p>
      <section><h2>Tvoje výsledky</h2>${h.length ? `<div style="margin-top:14px">${pruhy(h.map(x => { const m = x.typ === 'cely' ? 90 : 30; return [`${new Date(x.t).toLocaleDateString('cs-CZ')}, ${x.typ === 'cely' ? 'celý' : 'krátký'}`, x.b + x.c + x.f, m]; }))}<p class="drobne" style="margin-top:10px">Čárka je loňská hranice přijetí, 77,5 % bodů.</p></div>` : '<p>Po prvním testu tu uvidíš body a srovnání s loňskou hranicí.</p>'}</section></div></div>`;
  mezery(obsah);
  $$('[data-test]').forEach(b => b.addEventListener('click', () => { novyTest(b.dataset.test, +$(`input[name=${b.dataset.test}]:checked`).value); scrollTo(0, 0); }));
  $('[data-poznej]').addEventListener('click', poznavacka);
  $('[data-pokracuj]')?.addEventListener('click', () => { test = r; beh(); scrollTo(0, 0); });
}

// ---------- fakulta ----------
function fakulta() {
  const T = [[2026, 12, 1, 'Otevřela se elektronická přihláška'], [2027, 1, 9, 'Den otevřených dveří 1. LF UK'], [2027, 1, 28, 'Do tohoto dne má fakulta zveřejnit nový modelový test'], [2027, 2, 28, 'Poslední den na podání přihlášky, poplatek 1 000 Kč'], [2027, 5, 24, 'Poslední den na žádost o bonifikaci'], [2027, 6, 17, 'Přijímací zkouška, společná pro Zubní i Všeobecné lékařství'], [2027, 6, 23, 'Náhradní termín (jen se svolením fakulty)']];
  const dal = T.findIndex(x => dniDo(new Date(x[0], x[1] - 1, x[2])) >= 0);
  obsah.innerHTML = `<div class="pas"><h1>Zubní lékařství na 1. LF UK</h1><p>Praha, pětiletý magisterský program, akademický rok 2027/2028. Přijímá se podle jednoho písemného testu, bez pohovoru.</p></div>
    <div class="bily"><div>
    <section><h2>100 otázek, boduje se 90</h2><div class="skladba" style="margin:16px 0 12px"><span>30<small>Biologie</small></span><span>30<small>Chemie</small></span><span>30<small>Fyzika</small></span><span>10<small>+</small></span></div><p>Zbylých 10 otázek je rozházených mezi ostatními a fakulta je nehodnotí. Nepoznáš je. Každá otázka má jednu správnou odpověď za 1 bod a za chybu se nic neodečítá, takže vyplň všechno.</p></section>
    <div class="dvoje"><section><h2>Termíny</h2><ol class="terminy" style="margin-top:14px">${T.map((x, i) => `<li class="${i < dal || dal < 0 ? 'bylo' : i === dal ? 'ted' : ''}"><b>${x[2]}.\u00a0${x[1]}.\u00a0${x[0]}</b><span>${nb(x[3])}${i === dal ? `<br>${(n => n ? `za ${tvarSlova(n, 'den', 'dny', 'dní')}` : 'dnes')(dniDo(new Date(x[0], x[1] - 1, x[2])))}` : ''}</span></li>`).join('')}</ol></section>
    <section style="display:grid;gap:24px;align-content:start"><h2>Loňská čísla</h2><div class="cislice"><div><b>1 145</b>uchazečů</div><div><b>49</b>přijatých</div><div><b>50</b>míst letos</div><div><b>77,5 %</b>bodů stačilo loni</div></div>
    <p>Loni byla hranice 124 bodů ze 160, tehdy ještě se 150 otázkami a bonusem 10 bodů. Letos je maximum 95 bodů, podobný podíl by znamenal asi 74. Je to jen přepočet, skutečná hranice vznikne až podle výsledků.</p></section></div>
    <section class="pozor"><h2>Bonus 5 bodů</h2><p style="margin-top:8px">Na zubní lékařství můžeš získat 5 bodů navíc. Stačí splnit jednu ze čtyř kategorií: prospěch 1,00, matematika, celostátní kolo SOČ, nebo krajské kolo olympiády z biologie, chemie či fyziky. Žádost se podává do 24. 5. 2027. Přesné podmínky si přečti přímo na <a href="https://www.lf1.cuni.cz/bonifikace">webu fakulty</a>.</p></section>
    <section><h2>Kde si to ověřit</h2><p style="margin:8px 0 10px">Údaje jsou z prosince 2026. Před podáním přihlášky je zkontroluj u zdroje.</p><ul class="zdroje"><li><a href="https://www.lf1.cuni.cz/podminky-prijimaciho-rizeni-na-1-lf">Podmínky přijímacího řízení, 1. LF UK</a></li><li><a href="https://www.lf1.cuni.cz/terminy-prijimaciho-rizeni">Termíny, 1. LF UK</a></li><li><a href="https://www.lf1.cuni.cz/modelovy-test">Vzorové testy a doporučená literatura, 1. LF UK</a></li><li><a href="https://bmedic.cz/prijimacky-na-1-lf-uk-2027-co-se-meni-na-vseobecnem-a-zubnim-lekarstvi">Co se v roce 2027 mění, Bmedic</a> (odtud je termín zveřejnění modelového testu)</li></ul></section>
    <p class="drobne">${Pokrok.ucet ? 'Tvůj pokrok se ukládá do tvého účtu a uvidíš ho i na jiném zařízení.' : 'Tvůj pokrok se ukládá v tomto prohlížeči.'} Fotky jsou z Wikimedia Commons, autor a licence jsou u každé z nich.</p></div></div>`;
  mezery(obsah);
}

// ---------- přepínání obrazovek ----------
function ukaz() {
  clearInterval(docasne); test = null;
  const h = location.hash.slice(1), z = +(h.match(/^zub-([1-4][1-8])$/) || [])[1];
  if (z) lekce(z); else if (h === 'test') testy(); else if (h === 'fakulta') fakulta(); else if (h === 'kazy') opravaKazu(); else chrup();
  $$('nav a').forEach(a => { const c = a.hash.slice(1), ja = c === (h === 'test' || h === 'fakulta' ? h : 'chrup'); ja ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
}
addEventListener('hashchange', () => { ukaz(); scrollTo(0, 0); obsah.focus({ preventScroll: true }); });
// odkaz na obrazovku, na které už jsem, adresu nezmění, proto ji překreslím sám (třeba z výsledků zpět na lekci)
addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); ukaz(); scrollTo(0, 0); } });
Pokrok.zmena = () => { if ($('.domu')) chrup(); else if ($('.druhy')) testy(); };   // rozdělanou lekci ani test nepřekreslujeme

ukaz();
})();
