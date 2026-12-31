/* 카드 그림 테마: 같은 짝의 두 장은 "같은 종류, 다른 모습"으로 그려진다.
 *  window.ART.animal(n, v) / window.ART.plant(n, v) → SVG 문자열 (n: 1~24, v: 0 또는 1)
 *  동물: v=0 엎드린(누운) 모습, v=1 앉은 모습
 *  식물: v=0/1 이 서로 다른 상태(봉오리-활짝, 여름-가을 등)
 */
(() => {
  const ST = 'stroke="rgba(40,25,45,.3)" stroke-width="1.3"';
  const DK = '#2b2230';
  let uid = 0;
  const st = x => (x.includes('stroke') ? '' : ST);
  const ell = (cx, cy, rx, ry, f, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${st(x)} ${x}/>`;
  const circ = (cx, cy, r, f, x = '') => ell(cx, cy, r, r, f, x);
  const pth = (d, f, x = '') => `<path d="${d}" fill="${f}" ${st(x)} ${x}/>`;
  const ln = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const rot = (a, cx, cy) => `transform="rotate(${a} ${cx} ${cy})"`;
  const G = (tf, inner) => `<g transform="${tf}">${inner}</g>`;
  const svg = s => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  const f1 = v => +v.toFixed(1);
  const NS = 'stroke="none"';

  /* ============================== 동물 ============================== */
  const ANIMALS = [
    { n: '사자', b: '#e8b04a', l: '#f6dca0', d: '#a8631d', ear: 'round', mane: '#b4691f', tail: 'tuft', whisk: 1 },
    { n: '호랑이', b: '#f08a24', l: '#fff1d6', d: '#2b2230', ear: 'round', earin: '#fff1d6', stripes: '#2b2230', tail: 'long', whisk: 1 },
    { n: '고양이', b: '#9aa3b5', l: '#f0f2f7', d: '#f4a6b8', ear: 'point', tail: 'long', whisk: 1, stripes: '#6c7487', nosec: '#f08aa0' },
    { n: '강아지', b: '#c98a4b', l: '#f6e2c4', d: '#7a4a22', ear: 'floppy', tail: 'short', tongue: 1 },
    { n: '토끼', b: '#f4f1ee', l: '#ffffff', d: '#f7a8b8', ear: 'long', tail: 'pom', whisk: 1, nosec: '#f08aa0' },
    { n: '곰', b: '#8a5a3a', l: '#d9b48c', d: '#5b3822', ear: 'round', tail: 'short' },
    { n: '판다', b: '#ffffff', l: '#ffffff', d: '#25222b', ear: 'round', earc: '#25222b', patches: 1, tail: 'pom', limbs: '#25222b' },
    { n: '여우', b: '#ee7b2d', l: '#fff4e6', d: '#3a2a2a', ear: 'point', earc: '#ee7b2d', earin: '#3a2a2a', tail: 'bushy', tailtip: '#ffffff', snout: 'long', limbs: '#4a3030' },
    { n: '늑대', b: '#7f8a9c', l: '#d8dde6', d: '#4a5262', ear: 'point', tail: 'bushy', snout: 'long' },
    { n: '돼지', b: '#f7a3b7', l: '#f58aa5', d: '#e86f8f', ear: 'tri', tail: 'curl', snout: 'pig', blush: 1 },
    { n: '소', b: '#ffffff', l: '#f7c6c6', d: '#25222b', ear: 'side', earin: '#f7c6c6', horns: 1, spots: 1, tail: 'tuft', snout: 'cow' },
    { n: '양', b: '#f3efe6', l: '#4a3f45', d: '#4a3f45', wool: 1, face: '#4a3f45', ear: 'side', earc: '#4a3f45', earin: '#6a5a60', tail: 'pom', limbs: '#4a3f45' },
    { n: '원숭이', b: '#8d5a36', l: '#f3d3a8', d: '#5b3822', ear: 'big', earin: '#f3d3a8', tail: 'long', face2: 1 },
    { n: '코끼리', b: '#9fb1c4', l: '#c8d4e0', d: '#7b8da1', ear: 'huge', earin: '#e9b8c0', tail: 'short', snout: 'trunk' },
    { n: '쥐', b: '#b9bcc4', l: '#eceef2', d: '#f5a7b6', ear: 'big', tail: 'thin', whisk: 1, nosec: '#f08aa0' },
    { n: '코알라', b: '#9aa0aa', l: '#e5e7ea', d: '#f2f2f2', ear: 'fluff', tail: 'none', nose: 'big' },
    { n: '사슴', b: '#c78a53', l: '#f6e3c8', d: '#8a5a30', ear: 'side', antlers: 1, dots: 1, tail: 'short' },
    { n: '하마', b: '#a08fb6', l: '#c4b7d6', d: '#7a6a92', ear: 'tiny', tail: 'short', snout: 'wide' },
    { n: '말', b: '#a9683a', l: '#e8c9a0', d: '#4a2c18', ear: 'point', mane2: '#4a2c18', tail: 'bushy', snout: 'horse', limbs: '#6b4020' },
    { n: '다람쥐', b: '#c4783a', l: '#f6e0c0', d: '#8a4a1c', ear: 'point', tail: 'big' },
    { n: '고슴도치', b: '#8a7561', l: '#f0d9bf', d: '#4a3c30', spikes: 1, ear: 'tiny', tail: 'none', snout: 'long' },
    { n: '라쿤', b: '#8f959f', l: '#e4e6ea', d: '#2f2a33', ear: 'round', mask: 1, tail: 'ring' },
    { n: '얼룩말', b: '#ffffff', l: '#e8e8e8', d: '#25222b', ear: 'point', earin: '#25222b', stripes: '#25222b', mane2: '#25222b', tail: 'tuft', snout: 'horse' },
    { n: '햄스터', b: '#f1c98e', l: '#fff4e0', d: '#d99a5b', ear: 'round', cheeks: 1, tail: 'none', nosec: '#f08aa0', blush: 1 },
  ];

  function face(sp, cx, cy, r) {
    const { b, l, d } = sp;
    const X = k => f1(cx + k * r), Y = k => f1(cy + k * r), R = k => f1(r * k);
    const both = f => f(-1) + f(1);
    let o = '';
    if (sp.mane) {
      o += circ(cx, cy, R(1.4), sp.mane);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; o += circ(f1(cx + Math.cos(a) * R(1.32)), f1(cy + Math.sin(a) * R(1.32)), R(.3), sp.mane, NS); }
    }
    if (sp.antlers) o += both(s => ln(`M${X(s * .4)} ${Y(-.8)} L${X(s * .62)} ${Y(-1.45)} M${X(s * .5)} ${Y(-1.15)} L${X(s * .95)} ${Y(-1.35)} M${X(s * .62)} ${Y(-1.45)} L${X(s * .5)} ${Y(-1.72)}`, '#8a5a30', 2.6));
    if (sp.horns) o += both(s => ln(`M${X(s * .5)} ${Y(-.78)} Q${X(s * 1.05)} ${Y(-.95)} ${X(s * .95)} ${Y(-1.4)}`, '#f1e3bd', 3.6));
    if (sp.mane2) o += pth(`M${X(-.3)} ${Y(-1.1)} Q${X(0)} ${Y(-1.45)} ${X(.3)} ${Y(-1.1)}Z`, sp.mane2);
    const earc = sp.earc || b, earin = sp.earin || d;
    switch (sp.ear) {
      case 'round': o += both(s => circ(X(s * .7), Y(-.72), R(.34), earc) + circ(X(s * .7), Y(-.72), R(.2), earin, NS)); break;
      case 'point': o += both(s => pth(`M${X(s * .9)} ${Y(-.05)} L${X(s * .62)} ${Y(-1.2)} L${X(s * .1)} ${Y(-.8)}Z`, earc) + pth(`M${X(s * .72)} ${Y(-.3)} L${X(s * .6)} ${Y(-.9)} L${X(s * .3)} ${Y(-.7)}Z`, earin, NS)); break;
      case 'tri': o += both(s => pth(`M${X(s * .85)} ${Y(-.4)} L${X(s * 1.05)} ${Y(-1.0)} L${X(s * .3)} ${Y(-.85)}Z`, b)); break;
      case 'long': o += both(s => `<g ${rot(s * 8, X(s * .42), Y(-.4))}>${ell(X(s * .42), Y(-1.15), R(.22), R(.78), b)}${ell(X(s * .42), Y(-1.15), R(.11), R(.6), d, NS)}</g>`); break;
      case 'floppy': o += both(s => `<g ${rot(-s * 12, X(s), Y(.1))}>${ell(X(s * 1.0), Y(.1), R(.3), R(.62), d)}</g>`); break;
      case 'big': o += both(s => circ(X(s * .9), Y(-.45), R(.48), earc) + circ(X(s * .9), Y(-.45), R(.3), earin, NS)); break;
      case 'huge': o += both(s => ell(X(s * 1.05), Y(0), R(.6), R(.75), b) + ell(X(s * 1.05), Y(.02), R(.4), R(.55), earin, NS)); break;
      case 'side': o += both(s => `<g ${rot(-s * 22, X(s), Y(-.4))}>${ell(X(s * 1.0), Y(-.4), R(.42), R(.2), earc)}${ell(X(s * 1.0), Y(-.4), R(.28), R(.11), earin, NS)}</g>`); break;
      case 'fluff': o += both(s => circ(X(s * .95), Y(-.5), R(.5), b) + circ(X(s * .95), Y(-.5), R(.33), '#f4f4f4', NS)); break;
      case 'tiny': o += both(s => circ(X(s * .72), Y(-.8), R(.17), b)); break;
    }
    // 머리
    if (sp.mane2 || sp.snout === 'horse') o += ell(cx, f1(cy + R(.12)), R(.8), R(1.06), b);
    else o += circ(cx, cy, r, sp.face || b);
    if (sp.wool) for (let i = 0; i < 7; i++) { const a = Math.PI * (1.1 + i * 0.133); o += circ(f1(cx + Math.cos(a) * R(.85)), f1(cy + Math.sin(a) * R(.85)), R(.34), b); }
    if (sp.cheeks) o += both(s => circ(X(s * .66), Y(.32), R(.32), l));
    if (sp.face2) o += ell(X(-.3), Y(.05), R(.42), R(.44), l, NS) + ell(X(.3), Y(.05), R(.42), R(.44), l, NS) + ell(cx, Y(.42), R(.45), R(.32), l, NS);
    if (sp.patches) o += both(s => `<g ${rot(s * 25, X(s * .38), Y(-.1))}>${ell(X(s * .38), Y(-.1), R(.22), R(.3), '#25222b', NS)}</g>`);
    if (sp.mask) o += pth(`M${X(-.95)} ${Y(-.15)} Q${cx} ${Y(-.55)} ${X(.95)} ${Y(-.15)} Q${cx} ${Y(.25)} ${X(-.95)} ${Y(-.15)}Z`, d, NS);
    // 주둥이
    const sn = sp.snout;
    if (!sn) o += ell(cx, Y(.34), R(.44), R(.3), l, NS);
    else if (sn === 'long') o += pth(`M${X(-.42)} ${Y(.1)} Q${cx} ${Y(0)} ${X(.42)} ${Y(.1)} Q${X(.3)} ${Y(.75)} ${cx} ${Y(.82)} Q${X(-.3)} ${Y(.75)} ${X(-.42)} ${Y(.1)}Z`, l, NS);
    else if (sn === 'pig') o += ell(cx, Y(.32), R(.42), R(.3), d) + both(s => ell(X(s * .15), Y(.32), R(.06), R(.1), '#a94a63', NS));
    else if (sn === 'cow') o += ell(cx, Y(.42), R(.55), R(.36), l, NS) + both(s => ell(X(s * .2), Y(.42), R(.06), R(.09), '#b86a70', NS));
    else if (sn === 'trunk') {
      o += both(s => pth(`M${X(s * .4)} ${Y(.4)} L${X(s * .78)} ${Y(1.05)} L${X(s * .55)} ${Y(.35)}Z`, '#f7efd8'));
      o += pth(`M${X(-.2)} ${Y(.15)} L${X(.2)} ${Y(.15)} L${X(.2)} ${Y(.85)} Q${X(.2)} ${Y(1.18)} ${X(-.05)} ${Y(1.12)} Q${X(-.3)} ${Y(1.05)} ${X(-.2)} ${Y(.8)}Z`, b);
      o += ln(`M${X(-.12)} ${Y(.5)} L${X(.12)} ${Y(.5)} M${X(-.12)} ${Y(.7)} L${X(.12)} ${Y(.7)}`, d, 1.2);
    } else if (sn === 'wide') o += ell(cx, Y(.45), R(.72), R(.45), l, NS) + both(s => ell(X(s * .3), Y(.4), R(.07), R(.05), d, NS));
    else if (sn === 'horse') o += ell(cx, Y(.62), R(.52), R(.4), l, NS) + both(s => ell(X(s * .22), Y(.68), R(.06), R(.09), d, NS));
    // 눈
    if (sp.mask) o += both(s => circ(X(s * .38), Y(-.12), R(.12), '#fff', NS));
    o += both(s => ell(X(s * .38), Y(-.1), R(.1), R(.13), DK, NS) + circ(X(s * .38 + .03), Y(-.14), R(.04), '#fff', NS));
    if (sp.blush) o += both(s => circ(X(s * .62), Y(.28), R(.12), 'rgba(255,110,140,.4)', NS));
    // 코·입
    if (sp.nose === 'big') o += ell(cx, Y(.22), R(.2), R(.26), DK, NS);
    else if (!sn) o += ell(cx, Y(.22), R(.11), R(.075), sp.nosec || DK, NS);
    else if (sn === 'long') o += circ(cx, Y(.78), R(.1), DK, NS);
    if (!sn || sn === 'long') {
      if (!sn) o += ln(`M${X(-.16)} ${Y(.42)} Q${cx} ${Y(.52)} ${cx} ${Y(.3)} M${cx} ${Y(.3)} Q${cx} ${Y(.52)} ${X(.16)} ${Y(.42)}`, DK, 1.4);
    }
    if (sp.tongue) o += ell(cx, Y(.56), R(.1), R(.13), '#f06f8a', NS);
    if (sp.whisk) o += both(s => ln(`M${X(s * .42)} ${Y(.3)} L${X(s * 1.05)} ${Y(.2)} M${X(s * .42)} ${Y(.38)} L${X(s * 1.05)} ${Y(.42)}`, 'rgba(40,30,50,.55)', 1));
    if (sp.stripes)
      o += ln(`M${cx} ${Y(-1)} L${cx} ${Y(-.55)} M${X(-.3)} ${Y(-.95)} L${X(-.22)} ${Y(-.6)} M${X(.3)} ${Y(-.95)} L${X(.22)} ${Y(-.6)}`, sp.stripes, 2.4)
        + both(s => ln(`M${X(s * .98)} ${Y(.0)} L${X(s * .68)} ${Y(.1)} M${X(s * .95)} ${Y(.3)} L${X(s * .68)} ${Y(.32)}`, sp.stripes, 2));
    return o;
  }

  function tail(sp, p) { // p: 0 엎드림, 1 앉음, 2 선 모습
    const k = sp.tail; if (k === 'none') return '';
    const b = sp.tailc || sp.b, l = sp.l, T = (a, c, d) => [a, c, d][p];
    if (k === 'long' || k === 'tuft') {
      const d = T('M88 76 Q99 70 94 52', 'M68 86 Q94 88 88 60', 'M88 56 Q100 50 95 34'), e = T([94, 52], [88, 60], [95, 34]);
      return ln(d, b, 5.5) + (k === 'tuft' ? circ(e[0], e[1], 4.5, sp.d) : '');
    }
    if (k === 'thin') return ln(T('M88 78 Q100 80 96 62', 'M68 88 Q96 92 92 66', 'M88 58 Q101 60 97 42'), '#f0a3b3', 2.4);
    if (k === 'short') { const q = T([91, 73], [73, 84], [91, 54]); return circ(q[0], q[1], 5, b); }
    if (k === 'pom') { const q = T([91, 72], [73, 82], [91, 53]); return circ(q[0], q[1], 6, sp.pom || l); }
    if (k === 'curl') return ln(T('M89 72 q8 -4 4 -9 q-4 -3 -6 1', 'M70 84 q9 -2 6 -8 q-3 -4 -6 0', 'M89 54 q8 -4 4 -9 q-4 -3 -6 1'), sp.d, 2.6);
    if (k === 'bushy' || k === 'ring') {
      const [x, y, a] = T([93, 64, -12], [82, 72, 22], [94, 44, -8]);
      let o = ell(0, 0, 7.5, 16, b);
      if (sp.tailtip) o += pth('M-7 -8 Q0 -22 7 -8 Q0 -12 -7 -8Z', sp.tailtip, NS);
      if (k === 'ring') o += [-9, -2, 5, 11].map(yy => ln(`M-7 ${yy} Q0 ${yy + 3} 7 ${yy}`, sp.d, 3)).join('');
      return G(`translate(${x} ${y}) rotate(${a})`, o);
    }
    if (k === 'big') { const [x, y, a] = T([90, 58, 12], [80, 62, 16], [92, 38, 8]); return G(`translate(${x} ${y}) rotate(${a})`, ell(0, 0, 12, 22, b) + ell(2, 2, 6, 14, l, NS)); }
    return '';
  }

  function spikes(cx, cy, rx, ry, col, n = 14) {
    let o = '';
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 + (i + .5) / n), P = (ang, k) => `${f1(cx + Math.cos(ang) * rx * k)} ${f1(cy + Math.sin(ang) * ry * k)}`;
      o += `<path d="M${P(a - .14, .98)} L${P(a, 1.34)} L${P(a + .14, .98)}Z" fill="${col}"/>`;
    }
    return o;
  }
  function woolRing(cx, cy, rx, ry, col, n = 12, r = 9) {
    let o = '';
    for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; o += circ(f1(cx + Math.cos(a) * rx), f1(cy + Math.sin(a) * ry), r, col); }
    return o;
  }

  function animal(num, v) {
    const sp = ANIMALS[(num - 1) % 24], id = 'c' + (++uid), limb = sp.limbs || sp.b;
    let o = ell(50, 94, v ? 28 : 38, 4, 'rgba(0,0,0,.14)', NS);
    const deco = (cx, cy, rx, ry, inner) => `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
    if (v === 0) { // 엎드린 모습
      o += tail(sp, 0);
      if (sp.spikes) o += spikes(60, 72, 32, 16, sp.d, 16);
      if (sp.wool) o += woolRing(60, 72, 28, 12, sp.b);
      o += ell(60, 72, 32, 16, sp.b);
      let pat = '';
      if (sp.stripes) pat += [44, 54, 64, 74, 84].map(x => ln(`M${x} 52 Q${x + 3} 72 ${x - 2} 92`, sp.stripes, 3.5)).join('');
      if (sp.spots) pat += ell(50, 68, 8, 6, sp.d, NS) + ell(70, 76, 9, 7, sp.d, NS) + ell(82, 66, 6, 5, sp.d, NS);
      if (sp.dots) pat += [[45, 68], [55, 74], [65, 66], [72, 77], [82, 70], [52, 62]].map(([x, y]) => circ(x, y, 2.3, '#fff', NS)).join('');
      if (pat) o += deco(60, 72, 32, 16, pat);
      o += ell(76, 77, 12, 10, limb) + ell(68, 88, 9, 4, limb);
      o += face(sp, 30, 60, 16);
      o += ell(20, 88, 9, 4.5, limb) + ell(36, 89, 9, 4.5, limb);
    } else if (v === 2) { // 선 모습
      o += tail(sp, 2);
      o += [33, 45, 71, 83].map(x => `<rect x="${x}" y="58" width="9" height="31" rx="4" fill="${limb}" ${ST}/>`).join('');
      if (sp.spikes) o += spikes(60, 56, 30, 16, sp.d, 16);
      if (sp.wool) o += woolRing(60, 56, 26, 12, sp.b);
      o += ell(60, 56, 30, 16, sp.b);
      let pat = '';
      if (sp.stripes) pat += [40, 50, 60, 70, 80].map(x => ln(`M${x} 38 Q${x + 3} 56 ${x - 2} 74`, sp.stripes, 3.5)).join('');
      if (sp.spots) pat += ell(50, 52, 8, 6, sp.d, NS) + ell(68, 60, 9, 7, sp.d, NS) + ell(80, 50, 6, 5, sp.d, NS);
      if (sp.dots) pat += [[45, 52], [55, 60], [65, 50], [72, 61], [82, 54], [52, 46]].map(([x, y]) => circ(x, y, 2.3, '#fff', NS)).join('');
      if (pat) o += deco(60, 56, 30, 16, pat);
      o += face(sp, 28, 44, 16);
    } else { // 앉은 모습
      const tall = sp.ear === 'long' || sp.antlers, hy = tall ? 46 : 40, hr = tall ? 19 : 22;
      o += tail(sp, 1);
      if (sp.spikes) o += spikes(50, 70, 24, 24, sp.d, 14);
      if (sp.wool) o += woolRing(50, 70, 22, 22, sp.b, 12, 10);
      o += ell(50, 70, 24, 24, sp.b);
      let pat = '';
      if (sp.stripes) pat += [56, 64, 72, 80, 88].map(y => ln(`M24 ${y} Q50 ${y + 6} 76 ${y}`, sp.stripes, 3.5)).join('');
      if (sp.spots) pat += ell(36, 62, 7, 8, sp.d, NS) + ell(62, 76, 8, 7, sp.d, NS) + ell(56, 54, 5, 4, sp.d, NS);
      if (sp.dots) pat += [[36, 62], [62, 64], [46, 76], [58, 86], [38, 84], [66, 76]].map(([x, y]) => circ(x, y, 2.3, '#fff', NS)).join('');
      if (pat) o += deco(50, 70, 24, 24, pat);
      if (!sp.wool && !sp.spots) o += ell(50, 78, 13, 15, sp.l, NS);
      o += ell(38, 93, 9, 5, limb) + ell(62, 93, 9, 5, limb);
      o += ell(36, 80, 6, 11, limb) + ell(64, 80, 6, 11, limb);
      o += face(sp, 50, hy, hr);
    }
    return svg(o);
  }

  /* ============================== 식물 ============================== */
  const ground = () => ell(50, 93, 28, 5, '#8b6a4a', NS) + ell(50, 91, 22, 3, '#a07c58', NS);
  const leaf = (x, y, a, len = 16, w = 7, c = '#4aa04a') => G(`translate(${x} ${y}) rotate(${a})`, pth(`M0 0 Q${w} ${-len / 2} 0 ${-len} Q${-w} ${-len / 2} 0 0Z`, c));
  const stem = (x1, y1, x2, y2) => ln(`M${x1} ${y1} Q${(x1 + x2) / 2 + 3} ${(y1 + y2) / 2} ${x2} ${y2}`, '#3f8f3f', 4);
  const base = hy => ground() + stem(50, 92, 50, hy) + leaf(50, 82, -62, 20, 7) + leaf(50, 72, 62, 18, 6);
  const ring = (n, x, y, d, rx, ry, f, ex = '') => { let o = ''; for (let i = 0; i < n; i++) o += `<g transform="rotate(${f1(i * 360 / n)} ${x} ${y})">${ell(x, y - d, rx, ry, f, ex)}</g>`; return o; };
  const sepal = (x, y) => pth(`M${x - 9} ${y} Q${x} ${y - 7} ${x + 9} ${y} Q${x} ${y + 9} ${x - 9} ${y}Z`, '#4aa04a');
  const drop = (x, y, w, h, c) => pth(`M${x} ${y - h} Q${x - w} ${y - h * .2} ${x - w * .7} ${y + h * .5} Q${x} ${y + h * .9} ${x + w * .7} ${y + h * .5} Q${x + w} ${y - h * .2} ${x} ${y - h}Z`, c);
  const star = (cx, cy, r1, r2, n, f) => { let d = ''; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = Math.PI * i / n - Math.PI / 2; d += (i ? 'L' : 'M') + f1(cx + Math.cos(a) * r) + ' ' + f1(cy + Math.sin(a) * r); } return pth(d + 'Z', f); };

  const FLOWERS = [
    { n: '장미', bloom: (x, y) => circ(x, y, 19, '#cf1f3a') + circ(x, y, 13, '#e63a55') + circ(x, y, 7, '#bf1630') + ln(`M${x - 9} ${y} Q${x} ${y - 9} ${x + 9} ${y}`, '#8f0f24', 1.6) + ln(`M${x - 5} ${y + 6} Q${x} ${y - 2} ${x + 6} ${y + 5}`, '#8f0f24', 1.6),
      bud: (x, y) => drop(x, y - 2, 12, 15, '#cf1f3a') + sepal(x, y + 10) },
    { n: '해바라기', bloom: (x, y) => ring(14, x, y, 17, 5, 11, '#ffc61a') + circ(x, y, 12, '#7a4a1c') + circ(x - 3, y - 2, 1.6, '#4e2c0c', NS) + circ(x + 4, y + 2, 1.6, '#4e2c0c', NS) + circ(x, y + 5, 1.6, '#4e2c0c', NS),
      bud: (x, y) => ring(9, x, y, 10, 3.5, 7, '#ffc61a') + circ(x, y, 10, '#5aa145') },
    { n: '튤립', bloom: (x, y) => `<g ${rot(-28, x, y + 12)}>${ell(x, y, 8, 15, '#ff5c8a')}</g><g ${rot(28, x, y + 12)}>${ell(x, y, 8, 15, '#ff5c8a')}</g>${ell(x, y - 2, 8.5, 16, '#ff7aa2')}`,
      bud: (x, y) => pth(`M${x - 10} ${y - 12} Q${x - 11} ${y + 12} ${x} ${y + 14} Q${x + 11} ${y + 12} ${x + 10} ${y - 12} Q${x + 5} ${y - 4} ${x} ${y - 14} Q${x - 5} ${y - 4} ${x - 10} ${y - 12}Z`, '#ff5c8a') },
    { n: '벚꽃', bloom: (x, y) => ring(5, x, y, 11, 8, 10, '#ffc2d4') + circ(x, y, 4, '#ff7ea3', NS) + ring(8, x, y, 6, 0.9, 2, '#c93a6e', NS),
      bud: (x, y) => circ(x - 8, y + 4, 6, '#ff9fba') + circ(x + 8, y + 5, 6, '#ff9fba') + circ(x, y - 5, 7, '#ffb4cb') },
    { n: '데이지', bloom: (x, y) => ring(14, x, y, 15, 3.3, 9, '#ffffff') + circ(x, y, 8, '#ffc61a'),
      bud: (x, y) => ell(x, y, 8, 12, '#ffffff') + sepal(x, y + 10) },
    { n: '라벤더', bloom: (x, y) => { let o = ''; for (let i = 0; i < 6; i++) { o += ell(x - 5, y - 18 + i * 8, 4.5, 3.4, '#8a63d2') + ell(x + 5, y - 14 + i * 8, 4.5, 3.4, '#9b78e0'); } return o + ell(x, y - 24, 3.4, 4.5, '#8a63d2'); },
      bud: (x, y) => { let o = ''; for (let i = 0; i < 3; i++) o += ell(x - 3, y - 6 + i * 7, 3, 2.4, '#b8a3e6') + ell(x + 3, y - 3 + i * 7, 3, 2.4, '#c7b4ee'); return o + ell(x, y - 12, 2.5, 3.2, '#a5c78a'); } },
    { n: '코스모스', bloom: (x, y) => ring(8, x, y, 11, 6.5, 11, '#ff5fa8') + circ(x, y, 5, '#ffc61a'),
      bud: (x, y) => circ(x, y, 8, '#ff5fa8') + sepal(x, y + 7) },
    { n: '민들레', bloom: (x, y) => ring(18, x, y, 12, 2.2, 8, '#ffd21a') + circ(x, y, 6, '#f2a900'),
      bud: (x, y) => { let o = ''; for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; o += ln(`M${x} ${y} L${f1(x + Math.cos(a) * 17)} ${f1(y + Math.sin(a) * 17)}`, '#cfd3da', 1); o += circ(f1(x + Math.cos(a) * 18), f1(y + Math.sin(a) * 18), 2, '#fff', 'stroke="#cfd3da" stroke-width=".8"'); } return o + circ(x, y, 5, '#e9eaee', NS) + circ(70, 14, 2, '#fff', 'stroke="#cfd3da" stroke-width=".8"') + circ(26, 20, 2, '#fff', 'stroke="#cfd3da" stroke-width=".8"'); } },
    { n: '연꽃', bloom: (x, y) => ring(8, x, y + 6, 13, 5, 12, '#ff9fc0') + ring(5, x, y + 6, 9, 5, 10, '#ff7aa8') + circ(x, y + 4, 4, '#ffd24a', NS),
      bud: (x, y) => pth(`M${x} ${y - 16} Q${x - 12} ${y} ${x - 6} ${y + 12} L${x + 6} ${y + 12} Q${x + 12} ${y} ${x} ${y - 16}Z`, '#ff8fb5') + pth(`M${x} ${y - 16} Q${x - 4} ${y} ${x - 6} ${y + 12} L${x} ${y + 12}Z`, '#ffb3cd', NS) },
    { n: '양귀비', bloom: (x, y) => circ(x - 8, y - 6, 11, '#ff6a1a') + circ(x + 8, y - 6, 11, '#ff7d2e') + circ(x - 8, y + 8, 11, '#ff7d2e') + circ(x + 8, y + 8, 11, '#ff6a1a') + circ(x, y, 5, '#2b2230', NS),
      bud: (x, y) => ell(x, y, 8, 11, '#7ab05a') + ln(`M${x - 3} ${y - 5} Q${x} ${y - 2} ${x + 3} ${y - 6}`, '#ff6a1a', 2.2) },
    { n: '수국', bloom: (x, y) => [[-10, 0], [0, -10], [10, 0], [-6, 8], [6, 8], [0, 0], [-14, 10], [14, 10]].map(([dx, dy], i) => circ(x + dx, y + dy, 8, i % 2 ? '#7da0ff' : '#5f8bff')).join(''),
      bud: (x, y) => [[-8, 2], [0, -6], [8, 2], [0, 6]].map(([dx, dy]) => circ(x + dx, y + dy, 6, '#8fc37a')).join('') },
    { n: '나팔꽃', bloom: (x, y) => circ(x, y, 18, '#6a5bff') + star(x, y, 14, 6, 5, '#ffffff') + circ(x, y, 3, '#ffd24a', NS),
      bud: (x, y) => pth(`M${x} ${y - 16} Q${x - 10} ${y + 4} ${x} ${y + 14} Q${x + 10} ${y + 4} ${x} ${y - 16}Z`, '#8f7bff') + ln(`M${x - 5} ${y - 6} Q${x} ${y} ${x + 5} ${y + 2} M${x - 6} ${y} Q${x} ${y + 6} ${x + 5} ${y + 8}`, '#5b47e0', 1.4) },
    { n: '수선화', bloom: (x, y) => ring(6, x, y, 12, 6.5, 11, '#fff7c9') + circ(x, y, 8, '#ffb31a') + circ(x, y, 4.5, '#f08a00', NS),
      bud: (x, y) => ell(x, y, 7, 14, '#fff3b8') + sepal(x, y + 10) },
    { n: '백합', bloom: (x, y) => ring(6, x, y, 12, 5.5, 14, '#ffffff') + ring(6, x, y, 9, 1.4, 7, '#ff9fb8', NS) + [[0, -3], [5, 2], [-5, 2]].map(([dx, dy]) => ln(`M${x} ${y} L${x + dx * 1.6} ${y + dy * 3 - 6}`, '#e07a20', 1.6) + circ(x + dx * 1.6, y + dy * 3 - 6, 2, '#e07a20', NS)).join(''),
      bud: (x, y) => pth(`M${x} ${y - 20} Q${x - 9} ${y} ${x - 5} ${y + 14} L${x + 5} ${y + 14} Q${x + 9} ${y} ${x} ${y - 20}Z`, '#f3f6e0') + ln(`M${x} ${y - 20} L${x} ${y + 12}`, '#cfd9a8', 1.4) },
    { n: '국화', bloom: (x, y) => ring(24, x, y, 13, 2.2, 11, '#ffb020') + ring(16, x, y, 9, 2.2, 8, '#ff9a1a') + circ(x, y, 5, '#e87a00', NS),
      bud: (x, y) => circ(x, y, 9, '#ffb020') + circ(x, y, 5, '#ff9a1a', NS) + sepal(x, y + 8) },
    { n: '팬지', bloom: (x, y) => circ(x - 8, y - 7, 10, '#7a3fb0') + circ(x + 8, y - 7, 10, '#7a3fb0') + circ(x - 11, y + 4, 9, '#9b5fd0') + circ(x + 11, y + 4, 9, '#9b5fd0') + circ(x, y + 9, 10, '#ffd23d') + circ(x, y + 1, 4, '#ffd23d', NS) + ln(`M${x} ${y + 2} L${x} ${y + 10} M${x - 4} ${y + 3} L${x - 6} ${y + 9} M${x + 4} ${y + 3} L${x + 6} ${y + 9}`, '#5b2a86', 1.4),
      bud: (x, y) => circ(x, y, 8, '#7a3fb0') + circ(x - 2, y - 2, 3, '#9b5fd0', NS) + sepal(x, y + 7) },
  ];

  const trunk = (c = '#8a5a30') => pth('M44 93 L47 54 L53 54 L56 93Z', c);
  const fall = (pts, mk) => pts.map(([x, y, a]) => G(`translate(${x} ${y}) rotate(${a})`, mk)).join('');
  const TREES = [
    { n: '소나무', draw: v => { const tier = (y, w) => pth(`M${50 - w} ${y} L50 ${y - 26} L${50 + w} ${y}Z`, '#2f7d4a'); const snow = (y, w) => pth(`M${50 - w * .5} ${y - 13} L50 ${y - 26} L${50 + w * .5} ${y - 13} Q50 ${y - 8} ${50 - w * .5} ${y - 13}Z`, '#fff'); let o = ground() + trunk() + tier(82, 30) + tier(64, 24) + tier(48, 18); if (v) o += snow(82, 30) + snow(64, 24) + snow(48, 18); return o; } },
    { n: '단풍나무', draw: v => ground() + trunk() + star(50, 40, 32, 24, 10, v ? '#e2501f' : '#4aa04a') + star(50, 40, 22, 14, 10, v ? '#f0822a' : '#62b95a') + (v ? fall([[20, 84, 20], [80, 80, -30], [66, 90, 60]], star(0, 0, 5, 2.5, 5, '#e2501f')) : '') },
    { n: '은행나무', draw: v => ground() + trunk() + ell(50, 42, 22, 33, v ? '#f5c518' : '#6bb34a') + ell(50, 44, 14, 24, v ? '#ffd94a' : '#82c561', NS) + (v ? fall([[26, 88, -20], [74, 86, 25], [60, 92, 0]], pth('M0 0 L-6 -8 Q0 -12 6 -8Z', '#f5c518')) : '') },
    { n: '벚나무', draw: v => { const c1 = v ? '#ffb5cf' : '#5fb85f', c2 = v ? '#ff9ec0' : '#4aa04a'; return ground() + trunk('#6e4a30') + ell(30, 46, 22, 16, c2) + ell(70, 46, 22, 16, c2) + ell(50, 34, 26, 19, c1) + ell(50, 52, 24, 13, c1) + (v ? fall([[18, 78, 20], [82, 74, -20], [70, 90, 40], [30, 88, 0]], ell(0, 0, 3, 2, '#ffb5cf', NS)) : ''); } },
    { n: '야자수', draw: v => { const fr = 'M50 40 Q30 22 10 38 M50 40 Q34 36 20 58 M50 40 Q70 22 90 38 M50 40 Q66 36 80 58 M50 40 Q46 18 62 10'; return ground() + ln('M46 93 Q58 70 50 40', '#9a6a3a', 7) + ln(fr, '#2f9a4a', 6) + (v ? circ(46, 46, 4.5, '#6b4020') + circ(55, 47, 4.5, '#6b4020') + circ(50, 52, 4.5, '#7b4c28') : ''); } },
    { n: '사과나무', draw: v => { let o = ground() + trunk() + ell(50, 42, 30, 26, '#4aa04a') + circ(32, 38, 12, '#58b05a', NS) + circ(66, 34, 12, '#58b05a', NS); if (v) o += [[36, 48], [58, 52], [48, 32], [68, 42], [30, 36]].map(([x, y]) => circ(x, y, 4.6, '#e0302f') + ln(`M${x} ${y - 4.6} L${x + 1} ${y - 7}`, '#5b3822', 1.2)).join(''); return o; } },
    { n: '자작나무', draw: v => ground() + pth('M46 93 L48 30 L52 30 L54 93Z', '#f4f1ea') + [[47, 52, 52], [48, 66, 54], [46, 78, 52], [48, 42, 52]].map(([a, y, b]) => ln(`M${a} ${y} L${b} ${y}`, '#2b2230', 2)).join('') + ell(50, 32, 20, 30, v ? '#f2d13b' : '#8bc34a') + ell(50, 34, 12, 22, v ? '#ffe56a' : '#a5d86a', NS) + (v ? fall([[28, 86, 20], [72, 88, -20], [60, 92, 0]], ell(0, 0, 3.5, 2, '#f2d13b', NS)) : '') },
    { n: '버드나무', draw: v => { const c = v ? '#d9b84a' : '#6fb04a'; let o = ground() + pth('M44 93 Q46 60 50 40 Q54 60 56 93Z', '#7a5230') + ell(50, 34, 32, 14, c); for (let i = 0; i < 11; i++) { const x = 22 + i * 5.6; o += ln(`M${x} 38 Q${x + (i % 2 ? 4 : -4)} 62 ${x + (i % 3 - 1) * 3} ${v ? 66 : 82}`, c, 3); } return o; } },
  ];

  const PLANTS = [
    ...FLOWERS.map(f => ({ n: f.n, draw: v => base(38) + (v ? f.bud(50, 38) : f.bloom(50, 38)) })),
    ...TREES,
  ];
  // 식물은 v=0 이 "활짝/여름", v=1 이 "봉오리/가을" 이 되도록 한다.
  const plant = (num, v) => { const p = PLANTS[(num - 1) % 24]; return svg(p.draw(v ? 1 : 0)); };

  /* ============================== 음식 ============================== */
  const plate = () => ell(50, 82, 44, 12, '#ffffff', 'stroke="#cdd4df" stroke-width="2"') + ell(50, 80, 32, 8, '#eef1f6', NS);
  const dots = (arr, r, f) => arr.map(([x, y]) => circ(x, y, r, f, NS)).join('');
  const FOODS = [
    { n: '사과', d: () => circ(50, 52, 22, '#e0342f') + ell(41, 44, 4, 8, 'rgba(255,255,255,.35)', NS) + ln('M50 32 Q50 24 54 20', '#6b4020', 3) + pth('M54 26 Q64 18 70 26 Q62 32 54 26Z', '#4aa04a') },
    { n: '바나나', d: () => pth('M20 38 Q22 74 62 72 Q76 71 82 60 Q82 56 78 58 Q66 64 50 60 Q34 54 32 34 Q30 30 24 32 Q20 33 20 38Z', '#ffd93a') + ln('M30 34 Q32 56 54 63', '#e0b400', 2) + pth('M20 38 Q20 30 26 28 L28 34Z', '#6b4020') + circ(80, 60, 3, '#6b4020', NS) },
    { n: '딸기', d: () => pth('M50 78 Q24 60 26 40 Q28 28 50 32 Q72 28 74 40 Q76 60 50 78Z', '#e83a4a') + [[40, 44], [52, 42], [61, 50], [44, 56], [54, 60], [36, 54], [50, 68]].map(([x, y]) => ell(x, y, 1.5, 2.2, '#ffe9a8', NS)).join('') + pth('M34 32 L42 26 L50 32 L58 26 L66 32 L58 38 L50 34 L42 38Z', '#4aa04a') },
    { n: '수박', d: () => pth('M14 44 A36 36 0 0 0 86 44Z', '#2f9a4a') + pth('M19 44 A31 31 0 0 0 81 44Z', '#fff3d0', NS) + pth('M22 44 A28 28 0 0 0 78 44Z', '#ff4d5e', NS) + [[36, 52], [50, 60], [64, 52], [44, 48], [58, 48]].map(([x, y]) => ell(x, y, 1.8, 3, '#2b2230', NS)).join('') },
    { n: '포도', d: () => ln('M48 28 Q50 20 56 16', '#6b4020', 3) + pth('M54 20 Q66 12 72 22 Q62 26 54 20Z', '#4aa04a') + [[34, 38], [48, 36], [62, 38], [40, 50], [54, 50], [68, 50], [46, 62], [60, 62], [53, 73]].map(([x, y]) => circ(x, y, 8.5, '#7a3fb0') + circ(x - 2.5, y - 2.5, 2.2, '#b98ae0', NS)).join('') },
    { n: '오렌지', d: () => circ(50, 54, 22, '#ff9a1a') + dots([[40, 56], [52, 64], [60, 48], [46, 46], [58, 60]], 1.2, '#f08000') + ell(41, 46, 4, 7, 'rgba(255,255,255,.35)', NS) + pth('M50 32 Q60 22 68 28 Q60 36 50 32Z', '#4aa04a') + circ(50, 33, 2.5, '#6b4020', NS) },
    { n: '체리', d: () => ln('M40 58 Q42 32 56 20', '#5b8a3a', 2.5) + ln('M62 60 Q60 36 56 20', '#5b8a3a', 2.5) + circ(40, 62, 12, '#c8102e') + circ(62, 64, 12, '#d8203a') + dots([[36, 58], [58, 60]], 3, 'rgba(255,255,255,.4)') + pth('M56 20 Q68 14 72 24 Q62 26 56 20Z', '#4aa04a') },
    { n: '레몬', d: () => G('rotate(-25 50 52)', ell(50, 52, 27, 19, '#ffe03a') + ell(24, 52, 5, 4, '#ffe03a') + ell(76, 52, 5, 4, '#ffe03a') + ell(44, 46, 10, 4, 'rgba(255,255,255,.4)', NS)) },
    { n: '당근', d: () => G('rotate(-28 50 52)', pth('M26 42 Q26 36 34 36 L86 52 L34 68 Q26 68 26 62Z', '#ff8a1f') + ln('M44 44 L50 46 M54 52 L62 54 M46 60 L52 58', '#d86a00', 2) + ell(22, 46, 10, 4, '#4aa04a') + ell(20, 52, 11, 4, '#5fb85f') + ell(22, 58, 10, 4, '#4aa04a')) },
    { n: '토마토', d: () => circ(50, 56, 22, '#e5352b') + ell(42, 48, 4, 7, 'rgba(255,255,255,.35)', NS) + pth('M36 38 L44 32 L50 38 L56 32 L64 38 L56 42 L50 40 L44 42Z', '#3f9a3f') },
    { n: '옥수수', d: () => G('rotate(-30 50 52)', ell(50, 52, 16, 31, '#ffd23d') + [-18, -10, -2, 6, 14, 22].map(y => ln(`M36 ${52 + y} L64 ${52 + y}`, '#e8a800', 1.2)).join('') + [42, 50, 58].map(x => ln(`M${x} 24 L${x} 80`, '#e8a800', 1.2)).join('') + pth('M50 82 Q28 70 32 46 Q40 64 50 66Z', '#4aa04a') + pth('M50 82 Q72 70 68 46 Q60 64 50 66Z', '#5fb85f')) },
    { n: '브로콜리', d: () => pth('M44 80 L46 54 L54 54 L56 80Z', '#8fcf5a') + [[34, 46], [48, 34], [64, 44], [40, 52], [58, 52], [50, 46]].map(([x, y]) => circ(x, y, 13, '#2e9a46')).join('') },
    { n: '식빵', d: () => pth('M24 36 Q24 24 40 24 Q50 28 60 24 Q76 24 76 36 Q82 40 78 48 L78 74 L22 74 L22 48 Q18 40 24 36Z', '#d9a05a') + pth('M29 38 Q29 31 40 31 Q50 35 60 31 Q71 31 71 38 Q74 42 72 48 L72 68 L28 68 L28 48 Q26 42 29 38Z', '#ffe7b3', NS) },
    { n: '도넛', d: () => circ(50, 54, 28, '#e8b26a') + circ(50, 53, 25, '#ff8fb5') + circ(50, 54, 9, '#eef1f6') + [[32, 44, 30], [64, 40, -40], [66, 62, 60], [36, 66, -20], [50, 34, 90], [58, 72, 10]].map(([x, y, a], i) => ln(`M${x} ${y} l5 0`, ['#fff', '#ffd23d', '#5de6a8', '#3d8bff'][i % 4], 2.2, rot(a, x, y))).join('') },
    { n: '케이크', d: () => pth('M22 72 L22 46 L78 46 L78 72Z', '#d9a05a') + pth('M22 58 L78 58 L78 64 L22 64Z', '#fff', NS) + pth('M20 46 Q50 30 80 46 L80 52 L20 52Z', '#ff8fb5') + circ(50, 34, 5, '#d8203a') + ln('M50 29 Q52 24 56 22', '#4aa04a', 1.8) },
    { n: '쿠키', d: () => circ(50, 54, 27, '#c98a4b') + circ(50, 54, 22, '#d9a05a', NS) + dots([[40, 44], [58, 42], [48, 58], [64, 56], [38, 62], [54, 68]], 3.4, '#4a2c18') },
    { n: '아이스크림', d: () => pth('M36 54 L50 82 L64 54Z', '#e3a45a') + ln('M40 60 L58 60 M43 67 L55 67 M38 56 L50 78 M62 56 L50 78', '#b87a30', 1.4) + circ(40, 46, 14, '#ffb3cd') + circ(60, 46, 14, '#9fe0c8') + circ(50, 36, 14, '#fff0c0') + circ(50, 22, 4.5, '#d8203a') },
    { n: '햄버거', d: () => pth('M20 46 Q20 22 50 22 Q80 22 80 46Z', '#e0a050') + dots([[36, 32], [48, 28], [60, 32], [68, 38], [42, 38]], 1.7, '#fff0c8') + ln('M20 50 Q27 56 34 50 T48 50 T62 50 T76 50 L80 50', '#6cc24a', 6) + pth('M22 56 L78 56 L70 66 L50 58 L30 66Z', '#ffc928', NS) + pth('M20 62 L80 62 L80 68 Q50 72 20 68Z', '#6b3a20') + pth('M20 70 L80 70 Q80 80 66 80 L34 80 Q20 80 20 70Z', '#e0a050') },
    { n: '피자', d: () => pth('M50 80 L14 34 Q50 16 86 34Z', '#ffd25a') + ln('M14 34 Q50 16 86 34', '#d9902f', 7) + dots([[40, 38], [60, 38], [50, 52], [50, 66]], 5.5, '#d8402f') + dots([[30, 42], [70, 42], [50, 44], [44, 58], [56, 58]], 1.6, '#4aa04a') },
    { n: '초밥', d: () => ell(50, 62, 30, 14, '#ffffff') + pth('M18 58 Q50 30 82 58 Q50 64 18 58Z', '#ff8a5c') + ln('M32 50 Q36 56 42 58 M46 44 Q50 52 54 58 M62 48 Q64 54 68 58', '#ffd4bf', 2) + pth('M46 38 L54 38 L56 72 L44 72Z', '#1f3a2a', NS) },
    { n: '달걀프라이', d: () => pth('M22 54 Q18 34 40 32 Q56 22 72 34 Q86 42 78 60 Q70 76 50 72 Q28 74 22 54Z', '#ffffff') + circ(50, 52, 12, '#ffb81c') + ell(46, 47, 3.5, 2.5, 'rgba(255,255,255,.55)', NS) },
    { n: '치즈', d: () => pth('M18 52 L70 32 L84 42 L84 68 L18 68Z', '#ffd23d') + pth('M18 52 L70 32 L84 42 L32 60Z', '#ffe680', NS) + ell(30, 64, 4, 3, '#f0b400', NS) + ell(52, 60, 4.5, 3.4, '#f0b400', NS) + ell(72, 62, 3.5, 3, '#f0b400', NS) + ell(60, 44, 3, 2, '#f0b400', NS) },
    { n: '컵케이크', d: () => pth('M28 54 L72 54 L66 80 L34 80Z', '#ff8fb5') + [38, 46, 54, 62].map(x => ln(`M${x} 56 L${x - 1.5} 78`, '#ffd0e0', 1.6)).join('') + ell(50, 52, 24, 9, '#fff0c0') + ell(50, 43, 18, 8, '#ffffff') + ell(50, 35, 11, 7, '#ffd6e4') + circ(50, 27, 4.5, '#d8203a') },
    { n: '삼각김밥', d: () => pth('M50 24 L22 74 L78 74Z', '#ffffff') + pth('M37 52 L63 52 L72 74 L28 74Z', '#1f3a2a', NS) + circ(50, 40, 4, '#d8403f', NS) },
  ];
  function food(num, v) {
    const f = FOODS[(num - 1) % 24], id = 'm' + (++uid);
    const mask = `<mask id="${id}"><rect width="100" height="100" fill="#fff"/><circle cx="76" cy="30" r="10" fill="#000"/><circle cx="85" cy="41" r="7" fill="#000"/><circle cx="67" cy="24" r="6" fill="#000"/></mask>`;
    return svg((v ? mask : '') + plate() + `<g ${v ? `mask="url(#${id})"` : ''}>${f.d()}</g>`);
  }

  /* ============================== 배경 장면 ============================== */
  const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  const sceneSvg = inner => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  function sceneAnimal() {
    const R = rnd(7);
    const pine = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-10" width="12" height="30" fill="#4a3220"/><path d="M-44 -6 L0 -90 L44 -6Z" fill="${c}"/><path d="M-36 -56 L0 -132 L36 -56Z" fill="${c}"/><path d="M-26 -100 L0 -166 L26 -100Z" fill="${c}"/></g>`;
    const oak = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-60" width="16" height="70" fill="#4a3220"/><circle cx="0" cy="-90" r="52" fill="${c}"/><circle cx="-36" cy="-66" r="36" fill="${c}"/><circle cx="36" cy="-66" r="36" fill="${c}"/></g>`;
    const aca = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0 L5 0 L3 -62 L-3 -62Z" fill="#5a3b22"/><path d="M0 -60 Q-8 -84 -30 -100 M0 -60 Q10 -84 32 -104" stroke="#5a3b22" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="-112" rx="84" ry="20" fill="#4d7a2a"/><ellipse cx="22" cy="-126" rx="58" ry="15" fill="#5f9234"/></g>`;
    let o = `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9fe0"/><stop offset=".5" stop-color="#ffd9a0"/><stop offset="1" stop-color="#ffb064"/></linearGradient><radialGradient id="sn"><stop offset="0" stop-color="#fff4b8"/><stop offset="1" stop-color="#fff4b8" stop-opacity="0"/></radialGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcbc5c"/><stop offset="1" stop-color="#b09238"/></linearGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#72a03c"/><stop offset="1" stop-color="#335220"/></linearGradient></defs>`;
    o += `<rect width="1600" height="900" fill="url(#sk)"/><circle cx="1080" cy="480" r="320" fill="url(#sn)"/><circle cx="1080" cy="480" r="64" fill="#fff3a8"/>`;
    o += [[300, 150, 120], [820, 110, 90], [1330, 210, 130]].map(([x, y, w]) => `<g fill="#fff" opacity=".7"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .28}"/><ellipse cx="${x + w * .4}" cy="${y - w * .14}" rx="${w * .55}" ry="${w * .25}"/></g>`).join('');
    o += `<path d="M0 580 L140 450 L260 530 L420 410 L560 530 L700 480 L860 580Z" fill="#8aa0c8" opacity=".75"/>`;
    o += `<path d="M480 610 Q900 540 1300 596 Q1500 566 1600 584 L1600 900 L480 900Z" fill="url(#gr)"/>`;
    o += aca(900, 600, .7) + aca(1180, 618, 1.1) + aca(1440, 606, 1.5);
    o += `<path d="M0 520 Q200 470 420 540 Q560 590 720 650 Q820 700 920 800 L920 900 L0 900Z" fill="#2c6a3a"/>`;
    o += pine(40, 640, 1.2, '#1f5a32') + oak(160, 650, 1.1, '#2f7a40') + pine(280, 636, 1, '#245f36') + oak(400, 640, .9, '#3a8a48') + pine(500, 660, .9, '#1f5a32') + oak(600, 676, .8, '#357f43');
    o += pine(90, 760, 1.6, '#1b4d2b') + oak(270, 770, 1.5, '#2a6e3a') + pine(450, 776, 1.3, '#1f5a32') + oak(620, 800, 1.2, '#357f43');
    o += `<path d="M0 790 Q200 756 400 788 T800 786 T1200 776 T1600 788 L1600 900 L0 900Z" fill="url(#fg)"/>`;
    for (let i = 0; i < 110; i++) { const x = R() * 1600, y = 800 + R() * 100, h = 24 + R() * 40; o += `<path d="M${x} ${y} L${x + 4} ${y - h} L${x + 9} ${y}Z" fill="${['#2f4f1c', '#3f6a26', '#5a8a30'][i % 3]}"/>`; }
    o += `<g stroke="#2b3a4a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M820 250 q12 -12 24 0 q12 -12 24 0"/><path d="M930 300 q9 -9 18 0 q9 -9 18 0"/><path d="M700 210 q8 -8 16 0 q8 -8 16 0"/></g>`;
    o += `<rect width="1600" height="900" fill="rgba(8,20,8,.22)"/>`;
    return sceneSvg(o);
  }

  function scenePlant() {
    const gx = 440, gy = 90, gw = 720, gh = 590;
    const pot = (x, y, s, leaves) => `<g transform="translate(${x} ${y}) scale(${s})">${leaves}<path d="M-34 0 L34 0 L28 56 L-28 56Z" fill="#c8683f"/><rect x="-38" y="-8" width="76" height="14" rx="4" fill="#d9794a"/></g>`;
    const leafset = (c1, c2) => [[-24, -20, -40], [0, -40, 0], [24, -20, 40], [-10, -28, -20], [12, -30, 18]].map(([x, y, a], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="30" fill="${i % 2 ? c1 : c2}" transform="rotate(${a} ${x} ${y + 24})"/>`).join('');
    let o = `<defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf0dc"/><stop offset="1" stop-color="#ead8ba"/></linearGradient><linearGradient id="ws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec8ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient><radialGradient id="wsun"><stop offset="0" stop-color="#fffbd0"/><stop offset="1" stop-color="#fffbd0" stop-opacity="0"/></radialGradient><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0" stop-opacity=".7"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></linearGradient><clipPath id="gl"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}"/></clipPath></defs>`;
    o += `<rect width="1600" height="900" fill="url(#wl)"/>`;
    o += `<g clip-path="url(#gl)"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#ws)"/><circle cx="1020" cy="190" r="190" fill="url(#wsun)"/><circle cx="1020" cy="190" r="52" fill="#fff6b0"/>`;
    o += [[620, 200, 90], [900, 330, 70]].map(([x, y, w]) => `<g fill="#fff" opacity=".9"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .3}"/><ellipse cx="${x + w * .4}" cy="${y - w * .16}" rx="${w * .55}" ry="${w * .26}"/></g>`).join('');
    o += `<ellipse cx="640" cy="640" rx="420" ry="150" fill="#8fcf7a"/><ellipse cx="1000" cy="680" rx="460" ry="150" fill="#6fb85f"/>`;
    o += [[520, 560, 38], [600, 540, 46], [880, 560, 40], [1100, 552, 50]].map(([x, y, r]) => `<rect x="${x - 5}" y="${y}" width="10" height="60" fill="#6b4a2a"/><circle cx="${x}" cy="${y - 6}" r="${r}" fill="#3f9a4a"/>`).join('');
    o += [[500, 640], [560, 650], [700, 640], [800, 655], [960, 645], [1060, 650]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${['#ff6fa5', '#ffd23d', '#fff', '#ff8a3d'][i % 4]}"/>`).join('') + `</g>`;
    const fr = '#ffffff', fs = 'stroke="#ddcfb6" stroke-width="2"';
    o += `<rect x="${gx - 28}" y="${gy - 28}" width="${gw + 56}" height="28" fill="${fr}" ${fs}/><rect x="${gx - 28}" y="${gy + gh}" width="${gw + 56}" height="28" fill="${fr}" ${fs}/><rect x="${gx - 28}" y="${gy}" width="28" height="${gh}" fill="${fr}" ${fs}/><rect x="${gx + gw}" y="${gy}" width="28" height="${gh}" fill="${fr}" ${fs}/>`;
    o += `<rect x="${gx + gw / 2 - 9}" y="${gy}" width="18" height="${gh}" fill="${fr}" ${fs}/><rect x="${gx}" y="${gy + gh / 2 - 9}" width="${gw}" height="18" fill="${fr}" ${fs}/>`;
    o += `<rect x="${gx - 70}" y="${gy + gh + 28}" width="${gw + 140}" height="30" rx="4" fill="#fffaf0" ${fs}/><rect x="${gx - 70}" y="${gy + gh + 58}" width="${gw + 140}" height="14" fill="rgba(120,90,50,.18)"/>`;
    o += pot(560, 642, .9, leafset('#3f9a4a', '#58b05a')) + pot(800, 650, .7, [[-18, -14, -30], [0, -26, 0], [18, -14, 30]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="20" fill="#6cbb4a" transform="rotate(${a} ${x} ${y + 16})"/>`).join('') + `<circle cx="0" cy="-42" r="12" fill="#ff6fa5"/><circle cx="0" cy="-42" r="5" fill="#ffd23d"/>`) + pot(1030, 644, .85, leafset('#4aa04a', '#2f8a3f'));
    o += `<path d="M0 0 H340 Q280 280 320 560 Q300 760 330 900 H0Z" fill="#f3cfa8"/><path d="M70 0 Q50 400 80 900 M150 0 Q130 400 160 900 M230 0 Q210 400 240 900" stroke="rgba(160,100,60,.25)" stroke-width="10" fill="none"/>`;
    o += `<path d="M1600 0 H1260 Q1320 280 1280 560 Q1300 760 1270 900 H1600Z" fill="#f3cfa8"/><path d="M1530 0 Q1550 400 1520 900 M1450 0 Q1470 400 1440 900 M1370 0 Q1390 400 1360 900" stroke="rgba(160,100,60,.25)" stroke-width="10" fill="none"/>`;
    o += `<rect y="800" width="1600" height="100" fill="#c9a06c"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 220 - 40} 800 V900" stroke="rgba(90,60,30,.3)" stroke-width="3"/>`).join('') + `<path d="M0 840 H1600 M0 874 H1600" stroke="rgba(90,60,30,.2)" stroke-width="3"/>`;
    o += `<polygon points="${gx},${gy + gh + 60} ${gx + gw / 2},${gy + gh + 60} 360,900 -120,900" fill="url(#bm)"/><polygon points="${gx + gw / 2},${gy + gh + 60} ${gx + gw},${gy + gh + 60} 1160,900 700,900" fill="url(#bm)" opacity=".8"/><polygon points="${gx + gw},${gy + gh + 60} ${gx + gw + 40},${gy + 80} 1700,900 1260,900" fill="url(#bm)" opacity=".6"/>`;
    o += `<g fill="rgba(255,250,200,.55)"><polygon points="260,830 520,830 470,880 210,880"/><polygon points="760,830 1040,830 1000,884 720,884"/></g>`;
    o += [[300, 300], [380, 520], [1250, 380], [1330, 600], [700, 760], [900, 840]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" opacity=".8"/>`).join('');
    return sceneSvg(o);
  }

  function sceneFood() {
    const cab = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffffff" stroke="#d5dae3" stroke-width="3"/><rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h - 28}" fill="none" stroke="#e3e7ee" stroke-width="3"/>`;
    let o = `<defs><pattern id="tl" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="#fdfdff"/><path d="M0 0H80M0 20H80M0 0V20M40 20V40" stroke="#e2e6ee" stroke-width="2" fill="none"/></pattern><linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eceff4"/><stop offset="1" stop-color="#cfd5de"/></linearGradient></defs>`;
    o += `<rect width="1600" height="900" fill="url(#tl)"/>`;
    o += cab(0, 0, 440, 200) + cab(1160, 0, 440, 200) + `<rect x="190" y="90" width="60" height="10" rx="5" fill="#b8c0cc"/><rect x="1350" y="90" width="60" height="10" rx="5" fill="#b8c0cc"/>`;
    o += `<rect x="520" y="200" width="560" height="8" rx="4" fill="#aab3c0"/>`;
    o += `<g stroke="#8a94a4" stroke-width="5" stroke-linecap="round" fill="none"><path d="M570 208 V250 M650 208 V260 M760 208 V250 M860 208 V250 M960 208 V260"/></g>`;
    o += `<ellipse cx="570" cy="290" rx="26" ry="36" fill="#c9d1db" stroke="#8a94a4" stroke-width="3"/><path d="M650 262 L668 330 L632 330Z" fill="#e8c28a" stroke="#b8925a" stroke-width="3"/><circle cx="760" cy="300" r="26" fill="none" stroke="#8a94a4" stroke-width="4"/><path d="M760 254 V328 M740 270 Q760 340 780 270" stroke="#8a94a4" stroke-width="3" fill="none"/><rect x="848" y="256" width="24" height="70" rx="10" fill="#e0584b"/><ellipse cx="960" cy="290" rx="24" ry="34" fill="#5fb9b0" stroke="#3f8a82" stroke-width="3"/>`;
    o += `<rect y="680" width="1600" height="34" fill="url(#ct)"/><rect y="714" width="1600" height="14" fill="rgba(0,0,0,.08)"/>`;
    o += [0, 400, 800, 1200].map(x => cab(x, 728, 400, 172)).join('') + [180, 580, 980, 1380].map(x => `<rect x="${x}" y="758" width="40" height="8" rx="4" fill="#b8c0cc"/>`).join('');
    o += `<g><rect x="90" y="630" width="170" height="14" rx="6" fill="#d9a86c"/><ellipse cx="150" cy="624" rx="52" ry="14" fill="#f3d2a0"/><rect x="120" y="580" width="96" height="46" rx="12" fill="#f7efe0" stroke="#d8cdb8" stroke-width="3"/></g>`;
    o += `<g><rect x="1280" y="610" width="90" height="70" rx="12" fill="#5fb9b0" stroke="#3f8a82" stroke-width="3"/><path d="M1370 630 q40 0 34 28" stroke="#3f8a82" stroke-width="8" fill="none"/><rect x="1288" y="596" width="74" height="16" rx="6" fill="#7fd0c7"/></g>`;
    o += `<g><rect x="1440" y="616" width="70" height="64" rx="10" fill="#fff" stroke="#cfd5de" stroke-width="3"/><rect x="1440" y="600" width="70" height="18" rx="6" fill="#e0584b"/></g><g><path d="M1520 680 L1540 636 L1580 636 L1590 680Z" fill="#c8683f"/><path d="M1535 636 q-20 -50 -2 -80 M1560 636 q0 -56 14 -86 M1578 636 q22 -40 6 -72" stroke="#4aa04a" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
    return sceneSvg(o);
  }

  const sceneVec = t => ({ animal: sceneAnimal, plant: scenePlant, food: sceneFood }[t] || (() => ''))();
  // 배경은 Blender로 렌더링한 사실적인 이미지(img/bg/<테마>.jpg). 불러오지 못하면 SVG 배경으로 대체.
  const scene = t => {
    if (!['animal', 'plant', 'food'].includes(t)) return '';
    return `<img src="img/bg/${t}.jpg" alt="" draggable="false" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.outerHTML=window.ART._scene('${t}')">`;
  };
  // 카드 그림은 Blender로 렌더링한 3D 이미지(img/<종류>/<종류>_<번호>_<모습>.png). 이미지가 없으면 SVG 그림으로 대체.
  const IMG = (kind, svgFn, poses) => (n, v) => {
    const p = poses ? v % poses : (v ? 1 : 0);
    return `<img src="img/${kind}/${kind}_${((n - 1) % 24) + 1}_${p}.png" alt="" draggable="false" loading="eager" onerror="this.outerHTML=window.ART._svg.${kind}(${n},${v})">`;
  };
  const _svg = { animal, plant, food };
  window.ART = { _svg, _scene: sceneVec, animal: IMG('animal', animal, 3), plant: IMG('plant', plant, 2), food: IMG('food', food, 2), scene, animalNames: ANIMALS.map(a => a.n), plantNames: PLANTS.map(p => p.n), foodNames: FOODS.map(f => f.n) };
})();
