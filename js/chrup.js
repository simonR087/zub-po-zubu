// Kresba otevřených úst. Zuby leží na elipse a jejich šířky odpovídají skutečným poměrům.
const Chrup = (() => {
  const A = 252, B = 272, CX = 340, CY = 362;            // střed úst v plátně 680 × 726
  const HORNI = [45, 38, 42, 40, 40, 55, 53, 49], DOLNI = [35, 39, 42, 42, 44, 58, 54, 50];
  const body = [];
  for (let i = 0, d = 0, px, py; i <= 3000; i++) {
    const t = Math.PI / 2 * i / 3000, x = A * Math.sin(t), y = B * Math.cos(t);
    if (i) d += Math.hypot(x - px, y - py);
    body.push([d, x, y]); px = x; py = y;
  }
  const DELKA = body.at(-1)[0], z = n => Math.round(n * 10) / 10;
  const misto = {};
  for (const q of [1, 2, 3, 4]) {
    const W = q < 3 ? HORNI : DOLNI, mezera = (DELKA - 14 - W.reduce((a, b) => a + b)) / 8;
    let pos = mezera / 2;
    W.forEach((w, i) => {
      const m = pos + w / 2; pos += w + mezera;
      const [, x, y] = body.reduce((a, b) => Math.abs(b[0] - m) < Math.abs(a[0] - m) ? b : a);
      let nx = x / A ** 2, ny = y / B ** 2; const n = Math.hypot(nx, ny); nx /= n; ny /= n;
      const sx = q === 1 || q === 4 ? -1 : 1, sy = q < 3 ? -1 : 1;
      misto[q * 10 + i + 1] = { w, i, x: CX + sx * x, y: CY + sy * y, nx: sx * nx, ny: sy * ny, r: Math.atan2(sx * nx, -sy * ny) * 180 / Math.PI };
    });
  }
  const BARVY = { lesk: ['#fff', '#d8cdc8'], cisty: ['#fff', '#d8cdc8'], kaz: ['#fbf0dc', '#5b2408'], kus: ['#f7ebc9', '#c3a266'], ceka: ['#efd9a4', '#b98f52'] };
  const HVEZDA = 'M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12Z';
  // tvar zubu shora: řezák, špičák, třenový zub, stolička
  function tvar(w, i) {
    const a = w / 2;
    if (i < 2) return [`M${-a}-3C${-a}-19 ${z(-w * .28)}-20.500 0-20.500S${a}-19 ${a}-3 ${z(w * .26)} 17.500 0 17.500 ${-a} 10.500 ${-a}-3Z`, `M${z(-w * .32)}-7Q0-13 ${z(w * .32)}-7`];
    if (i === 2) return [`M${-a} 0C${-a}-15 ${z(-w * .2)}-25 0-25S${a}-15 ${a} 0 ${z(w * .2)} 22 0 22 ${-a} 14 ${-a} 0Z`, `M${z(-w * .3)}-2L0-10 ${z(w * .3)}-2M0-10V11`];
    const k = z(w * .28);
    if (i < 5) return [`M${-a} 0C${-a}-20 ${z(-w * .3)}-25 0-25S${a}-20 ${a} 0 ${z(w * .3)} 25 0 25 ${-a} 19 ${-a} 0Z`, `M${-k} 0Q0 5 ${k} 0M${-k} 0l-3-6M${-k} 0l-3 6M${k} 0l3-6M${k} 0l3 6`];
    const p = n => z(a * n);
    return [`M${-a}-9.500C${-a}-24 ${p(-.8)}-27 ${p(-.4)}-27 ${p(-.15)}-27 ${p(-.12)}-24 0-24S${p(.15)}-27 ${p(.4)}-27C${p(.8)}-27 ${a}-24 ${a}-9.500 ${a} 0 ${p(.93)} 0 ${a} 9.500 ${a} 24 ${p(.8)} 27 ${p(.4)} 27 ${p(.15)} 27 ${p(.12)} 24 0 24S${p(-.15)} 27 ${p(-.4)} 27C${p(-.8)} 27 ${-a} 24 ${-a} 9.500 ${-a} 0 ${p(-.93)} 0 ${-a}-9.500Z`,
      `M${-k} 0Q0 4 ${k} 0M0 2V-16M0 2V16M${-k} 0l-4-6M${-k} 0l-4 6M${k} 0l4-6M${k} 0l4 6`];
  }
  const KAZ = '<path d="M-9-4C-10-13 2-14 7-9 14-4 10 8 3 9-6 11-10 5-9-4Z" fill="#5b2408"/><path d="M-4-3C-3-8 4-7 5-3 5 2-4 3-4-3Z" fill="#2a0d02"/>';
  function zub(k, stav, naRade, popis) {
    const m = misto[k], [d, ryhy] = tvar(m.w, m.i), [zaklad, ryha] = BARVY[stav];
    const tr = `translate(${z(m.x)} ${z(m.y)}) rotate(${z(m.r)})`;
    const hx = m.x + m.nx * 30 - m.ny * 13, hy = m.y + m.ny * 30 + m.nx * 13;
    return `<g class="zub" data-zub="${k}" role="link" tabindex="-1" aria-label="${popis}">
      <path class="obrys" transform="${tr}" d="${d}" fill="#7c1c38" stroke="${naRade ? '#2b50ff' : '#7c1c38'}" stroke-width="${naRade ? 13 : 3}" stroke-linejoin="round"/>
      <g transform="${tr}"><path d="${d}" fill="${zaklad}"/><path d="${ryhy}" fill="none" stroke="${ryha}" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>${stav === 'kaz' ? KAZ : ''}</g>
      <text x="${z(m.x - m.nx * 45)}" y="${z(m.y - m.ny * 45 + 7)}" text-anchor="middle"${naRade ? ' style="fill:#fff;font-weight:800"' : ''}>${k}</text>
      ${stav === 'lesk' ? `<path transform="translate(${z(hx)} ${z(hy)})" d="${HVEZDA}" fill="#fff"/>` : ''}</g>`;
  }
  const usta = (stavy, dalsi, popis) => `<svg viewBox="0 0 680 726" role="group" aria-label="Otevřená ústa se 32 zuby, každý zub je jedno téma">
    <path d="M340 34C312 10 260 0 212 10 78 38 6 202 2 362c4 190 112 356 338 356s334-166 338-356C674 202 602 38 468 10 420 0 368 10 340 34Z" fill="#e4576a"/>
    <path d="M28 472c32 140 132 230 312 230s280-90 312-230c-12 156-142 246-312 246S40 628 28 472Z" fill="#c93d56"/>
    <ellipse cx="340" cy="362" rx="300" ry="319" fill="#4a0d24"/>
    <ellipse cx="340" cy="362" rx="256" ry="275" fill="none" stroke="#e4707f" stroke-width="74"/>
    <ellipse cx="340" cy="362" rx="260" ry="279" fill="none" stroke="#f58a93" stroke-width="64"/>
    <path d="M42 344q48 18 0 36ZM638 344q-48 18 0 36Z" fill="#4a0d24"/>
    <path d="M190 472c0-90 60-112 150-100 90-12 150 10 150 100 0 65-60 102-150 102S190 537 190 472Z" fill="#c93d56"/>
    ${Object.keys(misto).map(k => zub(+k, stavy[k], +k === dalsi, popis(+k))).join('')}</svg>`;
  // jeden zub zepředu pro výsledek kola
  const jeden = stav => `<svg class="${stav === 'kaz' ? '' : 'cistim'}" viewBox="0 0 110 124" aria-hidden="true">
    <path d="M55 20C40 6 10 6 10 38c0 24 12 28 16 50 3 18 3 30 12 30 11 0 7-34 17-34s6 34 17 34c9 0 9-12 12-30 4-22 16-26 16-50C100 6 70 6 55 20Z" fill="${BARVY[stav][0]}" stroke="#4a0d24" stroke-width="5" stroke-linejoin="round"/>
    <path d="M24 34c1-10 7-14 14-14" fill="none" stroke="${stav === 'cisty' || stav === 'lesk' ? '#cfd8ff' : '#fff'}" stroke-width="6" stroke-linecap="round"/>
    ${stav === 'kaz' ? '<path d="M48 40c-2-13 14-17 23-9 9 9 4 24-7 25-10 1-15-6-16-16Z" fill="#5b2408"/><path d="M55 41c0-7 10-8 12-2 1 7-11 9-12 2Z" fill="#2a0d02"/>' : ''}
    ${stav === 'lesk' ? `<path transform="translate(92 18) scale(1.300)" d="${HVEZDA}" fill="#fff" stroke="#4a0d24" stroke-width="2"/><path transform="translate(16 92)" d="${HVEZDA}" fill="#fff" stroke="#4a0d24" stroke-width="2.500"/>` : ''}</svg>`;
  return { usta, jeden };
})();
