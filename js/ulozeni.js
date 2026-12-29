// Pokrok: P.q["11-3"] = [naposledy správně 1/0, počet pokusů, čas], P.testy = [{t, typ, b, c, f}]
// Hned se ukládá do prohlížeče. Když je uživatel přihlášený, sloučí se i s jeho soukromým záznamem v databázi.
const Pokrok = (() => {
  const KLIC = 'zub-po-zubu';
  const cislo = x => Number.isFinite(+x) ? +x : 0;
  const cisty = d => {                       // cizí nebo stará data pustíme dál jen v očekávaném tvaru
    const v = { q: {}, testy: [] };
    for (const [k, z] of Object.entries(d?.q || {}))
      if (/^[1-4][1-8]-\d{1,3}$/.test(k) && Array.isArray(z)) v.q[k] = [z[0] ? 1 : 0, cislo(z[1]), cislo(z[2])];
    for (const x of Array.isArray(d?.testy) ? d.testy : [])
      if (x?.t) v.testy.push({ t: cislo(x.t), typ: x.typ === 'cely' ? 'cely' : 'kratky', b: cislo(x.b), c: cislo(x.c), f: cislo(x.f) });
    return v;
  };
  const sluc = (a, b) => {
    const v = { q: { ...a.q }, testy: [...a.testy] };
    for (const k in b.q) if (!v.q[k] || b.q[k][2] > v.q[k][2]) v.q[k] = b.q[k];
    for (const x of b.testy) if (!v.testy.some(y => y.t === x.t)) v.testy.push(x);
    v.testy.sort((x, y) => x.t - y.t);
    v.testy = v.testy.slice(-40);
    return v;
  };
  const cti = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const pis = (k, d) => { try { d === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(d)); } catch { /* soukromé okno */ } };

  const ja = { data: cisty(cti(KLIC)), ucet: false, zmena: () => {} };
  let doc = null, casovac = 0, bezi = false, znovu = false;

  async function synchronizuj() {
    if (!doc) return;
    if (bezi) { znovu = true; return; }
    bezi = true;
    try {
      const s = await doc.get();
      if (!(s.metadata && s.metadata.fromCache)) {
        const tam = cisty(s.exists ? s.data() : null), spolu = sluc(tam, ja.data);
        const nove = JSON.stringify(spolu) !== JSON.stringify(ja.data);
        ja.data = spolu;
        pis(KLIC, spolu);
        if (JSON.stringify(spolu) !== JSON.stringify(tam)) await doc.set(JSON.parse(JSON.stringify(spolu)));
        const bylo = ja.ucet;
        ja.ucet = true;
        if (nove || !bylo) ja.zmena();
      }
    } catch { /* bez spojení zůstává kopie v prohlížeči, zkusí se to při další odpovědi */ }
    bezi = false;
    if (znovu) { znovu = false; synchronizuj(); }
  }
  ja.uloz = () => { pis(KLIC, ja.data); clearTimeout(casovac); casovac = setTimeout(synchronizuj, 1200); };
  ja.odpoved = (id, dobre) => { ja.data.q[id] = [dobre ? 1 : 0, (ja.data.q[id]?.[1] || 0) + 1, Date.now()]; ja.uloz(); };
  ja.test = x => { ja.data.testy.push(x); ja.uloz(); };
  ja.zaloha = () => JSON.stringify({ app: KLIC, ...ja.data });
  // záloha se jen přidá k tomu, co už v prohlížeči je, novější odpověď vyhrává
  ja.obnov = text => {
    try {
      const d = JSON.parse(text);
      if (d?.app !== KLIC) return false;
      ja.data = sluc(ja.data, cisty(d));
      ja.uloz();
      return true;
    } catch { return false; }
  };
  let vpameti = null;                        // kdyby prohlížeč ukládání nepovolil, rozdělaný test přežije aspoň přepnutí obrazovky
  ja.rozdelany = { cti: () => cti(KLIC + '-test') ?? vpameti, pis: d => { vpameti = d; pis(KLIC + '-test', d); } };

  (async () => {
    try {
      const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]);
      const id = db && user && await user.id();
      if (id) { doc = db.doc(`data/users/${id}/pokrok`); synchronizuj(); }
    } catch { /* aplikace funguje i bez účtu */ }
  })();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) synchronizuj(); });
  return ja;
})();
