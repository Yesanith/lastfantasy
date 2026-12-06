// Şövalye Selin v2 — resimsi yaklaşım (özgün karakter)
// Çalıştır: node art/selin2_uret.js  →  art/selin_v2.svg
// Yenilikler: eklem noktalarından spline uzuvlar, tutam tutam saç, fırça dokusu,
// ışık tarafında kaybolan konturlar, metal plakalarda sıcak kenar ışığı.
const fs = require('fs'), path = require('path');
global.window = {};
require('./teknik.js');
const T = window.Teknik;
const W = 600, H = 800;

// ---------- Palet ----------
const SKIN = '#f6d8c2', HAIR = '#4e322b', BRONZE = '#c38e4c', GREEN = '#3f6a46', CAPE = '#7a2233',
  LINING = '#c9a25a', LEATHER = '#6b4426', BOOT = '#4a3022', LEGGING = '#3a2e2b', GOLD = '#dcb048',
  STEEL = '#c6d0d9', GEM = '#5fcf86', RIM = '#cfe6ff', WARM = '#ffe9b8';

// ---------- Yardımcılar ----------
let seed = 7;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f = v => v.toFixed(1);
// Catmull-Rom → kübik Bézier: noktalardan yumuşak eğri
function cr(pts, closed = true) {
  const n = pts.length, P = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
// Uzuv: [x, y, genişlik] eklem dizisinden organik kontur
function limbPts(j) {
  const L = [], R = [], n = j.length;
  j.forEach((p, i) => {
    const a = j[Math.max(0, i - 1)], b = j[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const nx = -ty, ny = tx, w = p[2] / 2;
    L.push([p[0] + nx * w, p[1] + ny * w]); R.push([p[0] - nx * w, p[1] - ny * w]);
  });
  const t0 = [j[1][0] - j[0][0], j[1][1] - j[0][1]], l0 = Math.hypot(...t0);
  const t1 = [j[n - 1][0] - j[n - 2][0], j[n - 1][1] - j[n - 2][1]], l1 = Math.hypot(...t1);
  const endCap = [j[n - 1][0] + t1[0] / l1 * j[n - 1][2] * .35, j[n - 1][1] + t1[1] / l1 * j[n - 1][2] * .35];
  const startCap = [j[0][0] - t0[0] / l0 * j[0][2] * .3, j[0][1] - t0[1] / l0 * j[0][2] * .3];
  return [...L, endCap, ...R.reverse(), startCap];
}
const limb = j => cr(limbPts(j));
// Saç tutamı: kökten uca kavisli, sivrilen şekil
function lock(x0, y0, x1, y1, bend, w) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy);
  const cx = mx - dy / l * bend, cy = my + dx / l * bend, j = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5, u = 1 - t;
    j.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1, Math.max(1, w * Math.pow(1 - t, .75))]);
  }
  return limb(j);
}
const ell = (cx, cy, rx, ry, a = 0) => cr(Array.from({ length: 12 }, (_, i) => {
  const t = i / 12 * Math.PI * 2, r = a * Math.PI / 180;
  return [cx + rx * Math.cos(t) * Math.cos(r) - ry * Math.sin(t) * Math.sin(r), cy + rx * Math.cos(t) * Math.sin(r) + ry * Math.sin(t) * Math.cos(r)];
}));
const bbox = d => { const n = (d.match(/-?\d+\.?\d*/g) || []).map(Number), xs = [], ys = []; for (let i = 0; i + 1 < n.length; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };

// ---------- Parça çizici (v2) ----------
let uid = 0;
function part(p) {
  const id = 'p' + (uid++), c = p.c, mat = p.mat || 'cloth', k = p.au ?? 6;
  let o = `<g${p.id ? ` id="${p.id}"` : ''}><clipPath id="${id}c"><path d="${p.d}"/></clipPath><path d="${p.d}" fill="${c}"/>`;
  if (mat === 'metal') o += `<path d="${p.d}" fill="url(#metal)"/>`;
  // Gövde gölgesi (ışık sol üstte → gölge sağ altta): sert + yumuşak
  o += `<mask id="${id}a"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(${-k} ${-k})" filter="url(#b2)"/></mask>`;
  o += `<rect width="${W}" height="${H}" fill="${T.shade(c, mat === 'skin' ? .7 : mat === 'metal' ? 1.5 : 1.1)}" opacity="${mat === 'skin' ? .8 : .95}" mask="url(#${id}a)"/>`;
  o += `<mask id="${id}b"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(${-k * 2.4} ${-k * 2.4})" filter="url(#b8)"/></mask>`;
  o += `<rect width="${W}" height="${H}" fill="${T.shade(c, mat === 'skin' ? 1.1 : 2.4)}" opacity="${mat === 'skin' ? .25 : .6}" mask="url(#${id}b)"/>`;
  if (p.sh) o += `<path d="${p.sh}" fill="${T.shade(c, 1.2)}" opacity=".7" clip-path="url(#${id}c)" filter="url(#b2)"/>`;
  // Fırça dokusu: forma yönlü, yarı saydam açık/koyu darbeler
  if (p.brush !== 0 && mat !== 'skin') {
    const [x0, y0, x1, y1] = bbox(p.d), n = p.brush ?? Math.min(40, Math.max(6, Math.round((x1 - x0) * (y1 - y0) / 500)));
    const a = (p.dir ?? 70) * Math.PI / 180;
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), L = 10 + rnd() * 30, aa = a + (rnd() - .5) * .5, b = (rnd() - .5) * 10;
      const ex = x + Math.cos(aa) * L, ey = y + Math.sin(aa) * L, lightSide = rnd() < .45;
      s += `<path d="M${f(x)} ${f(y)}Q${f((x + ex) / 2 - Math.sin(aa) * b)} ${f((y + ey) / 2 + Math.cos(aa) * b)} ${f(ex)} ${f(ey)}" stroke="${lightSide ? T.light(c, .7) : T.shade(c, .9)}" stroke-width="${f(2 + rnd() * 6)}" opacity="${f(.12 + rnd() * .2)}"/>`;
    }
    o += `<g clip-path="url(#${id}c)" fill="none" stroke-linecap="round">${s}</g>`;
  }
  // Metal: ışık alan sol üst kenarda sıcak parlak kenar
  if (mat === 'metal') {
    o += `<mask id="${id}e"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(3 3)" filter="url(#b1)"/></mask>`;
    o += `<rect width="${W}" height="${H}" fill="${WARM}" opacity=".45" mask="url(#${id}e)"/>`;
  }
  // Kenar ışığı: sağ kenarda soğuk gök ışığı
  if (p.rim !== false) {
    o += `<mask id="${id}r"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(-5 1)" filter="url(#b2)"/></mask>`;
    o += `<rect width="${W}" height="${H}" fill="${RIM}" opacity="${mat === 'metal' ? .55 : .35}" mask="url(#${id}r)"/>`;
  }
  (p.det || []).forEach(x => { o += `<path d="${x.d}" stroke="${x.col || T.lineOf(c)}" stroke-width="${x.w ?? 1.4}" fill="none" stroke-linecap="round" opacity="${x.op ?? .8}" clip-path="url(#${id}c)"/>`; });
  (p.spec || []).forEach(([x, y, r]) => { o += `<path d="${T.star(x, y, r)}" fill="#fff" opacity=".95"/>`; });
  // Kaybolan kontur: ışık tarafında (sol üst) soluk, gölge tarafında koyu
  const lc = T.lineOf(c);
  o += `<linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lc}" stop-opacity=".25"/><stop offset=".55" stop-color="${lc}" stop-opacity=".85"/><stop offset="1" stop-color="${lc}"/></linearGradient>`;
  o += `<path d="${p.d}" fill="none" stroke="url(#${id}l)" stroke-width="${p.lw ?? 1.6}" stroke-linejoin="round"/>`;
  return o + '</g>';
}
const P = part;
const G = (id, ...xs) => `<g id="${id}">${xs.join('')}</g>`;

// ================= ÇİZİM =================

// ---------- Pelerin ----------
const capeMain = cr([[300, 216], [352, 202], [390, 214], [450, 226], [512, 252], [566, 284], [594, 334], [566, 326], [544, 344], [578, 392], [574, 446], [546, 420], [512, 428], [530, 488], [500, 550], [470, 510], [438, 506], [414, 458], [394, 414], [372, 356], [360, 300], [336, 248]]);
const cape = G('cape',
  P({ d: capeMain, c: CAPE, au: 12, dir: 60, brush: 40 }),
  P({ d: cr([[392, 246], [452, 282], [486, 340], [500, 420], [500, 540], [478, 500], [470, 420], [450, 340], [414, 280]]), c: T.shade(CAPE, .7), au: 6, dir: 75, brush: 14, lw: 1 }),
  P({ d: cr([[430, 236], [510, 270], [548, 330], [574, 440], [548, 420], [532, 350], [496, 290]]), c: T.shade(CAPE, .5), au: 5, dir: 55, brush: 12, lw: 1 }),
  `<path d="M396 256 Q448 300 470 360 Q484 420 476 500" stroke="${T.light(CAPE, 1.4)}" stroke-width="7" fill="none" opacity=".25" filter="url(#b2)"/>`,
  `<path d="M440 244 Q500 284 524 340" stroke="${T.light(CAPE, 1.4)}" stroke-width="6" fill="none" opacity=".22" filter="url(#b2)"/>`,
  P({ d: cr([[512, 254], [566, 286], [594, 334], [566, 326], [544, 344], [532, 300]]), c: LINING, au: 5, dir: 40, lw: 1.2 }),
  P({ d: cr([[512, 428], [546, 420], [574, 446], [550, 440], [530, 448]]), c: LINING, au: 3, lw: 1.2 })
);

// ---------- Kılıç ve kılıç kolu (uzak kol) ----------
const sword = G('sword',
  P({ d: 'M455 133 L548 48 Q562 38 571 37 Q570 47 560 60 L468 147Z', c: STEEL, mat: 'metal', au: 3, lw: 1.3, brush: 0,
    det: [{ d: 'M461 140 L556 51', w: 1.2, op: .6 }, { d: 'M463 136 L552 52', w: 1.4, col: '#ffffff', op: .9 }], spec: [[528, 74, 9]] }),
  P({ d: cr([[440, 119], [450, 118], [478, 148], [485, 158], [476, 163], [446, 133]]), c: GOLD, mat: 'metal', au: 2, lw: 1.3, brush: 0 }),
  P({ d: 'M446 147 L457 157 L439 176 L428 166Z', c: LEATHER, au: 2, lw: 1.2, brush: 0, det: [{ d: 'M443 156 L449 162 M438 161 L444 167 M433 166 L439 172', w: .9 }] }),
  P({ d: ell(429, 173, 8, 8), c: GOLD, mat: 'metal', au: 2, lw: 1.2, brush: 0 })
);
const armBack = G('arm-sword',
  P({ d: limb([[346, 236, 30], [380, 220, 26], [408, 204, 23], [430, 180, 21], [446, 160, 19]]), c: GREEN, au: 5, dir: 330 }),
  P({ d: limb([[352, 232, 30], [380, 216, 27], [402, 205, 23]]), c: BRONZE, mat: 'metal', au: 4, lw: 1.5, det: [{ d: 'M364 224 Q382 214 398 208', w: 1 }] }),
  P({ d: limb([[410, 200, 26], [428, 182, 25], [444, 162, 22]]), c: BRONZE, mat: 'metal', au: 4, lw: 1.5, det: [{ d: 'M414 190 Q426 180 434 168', w: 1 }] }),
  P({ d: cr([[434, 142], [446, 132], [462, 132], [472, 144], [468, 160], [454, 168], [440, 162]]), c: '#8a6a46', au: 3, lw: 1.4, brush: 0,
    det: [{ d: 'M442 146 Q454 140 466 146 M442 154 Q454 148 466 154', w: 1 }] })
);

// ---------- Arka bacak ----------
const BL = [[350, 402, 46], [386, 460, 38], [418, 520, 28], [446, 574, 27], [478, 626, 19]];
const legBack = G('leg-back',
  P({ d: limb(BL), c: LEGGING, au: 6, dir: 60 }),
  P({ d: limb([[356, 414, 40], [388, 462, 34], [412, 506, 25]]), c: BRONZE, mat: 'metal', au: 4, lw: 1.5, det: [{ d: 'M372 432 Q392 466 406 498', w: 1 }] }),
  P({ d: limb([[426, 534, 28], [450, 578, 27], [476, 620, 19]]), c: BOOT, au: 4, dir: 60 }),
  P({ d: limb([[428, 536, 22], [450, 576, 21], [470, 610, 15]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.4 }),
  P({ d: ell(418, 521, 18, 15, 30), c: BRONZE, mat: 'metal', au: 3, lw: 1.5 }),
  P({ d: cr([[468, 620], [490, 618], [512, 644], [538, 668], [546, 682], [532, 686], [504, 682], [480, 660], [464, 640]]), c: BOOT, au: 4, dir: 40, det: [{ d: 'M504 682 L540 686', w: 2.2 }] }),
  P({ d: cr([[492, 628], [512, 648], [534, 668], [522, 676], [498, 656], [484, 636]]), c: BRONZE, mat: 'metal', au: 2, lw: 1.2, brush: 0 })
);

// ---------- Gövde ----------
const TORSO = cr([[296, 214], [326, 212], [356, 228], [368, 266], [364, 304], [354, 346], [356, 380], [318, 392], [286, 386], [288, 352], [272, 306], [258, 266], [264, 236]]);
const body = G('body',
  P({ d: cr([[292, 182], [320, 182], [322, 204], [330, 224], [312, 230], [294, 226], [298, 204]]), c: SKIN, mat: 'skin', au: 4, lw: 1.3 }),
  P({ d: TORSO, c: GREEN, au: 8, dir: 80 })
);

// ---------- Ön bacak ----------
const FL = [[300, 400, 50], [268, 450, 42], [234, 496, 30], [226, 530, 30], [222, 560, 26], [214, 606, 20]];
const legFront = G('leg-front',
  P({ d: limb(FL), c: LEGGING, au: 6, dir: 110 }),
  P({ d: limb([[292, 412, 44], [264, 456, 38], [242, 486, 28]]), c: BRONZE, mat: 'metal', au: 4, lw: 1.5, det: [{ d: 'M280 424 Q262 452 248 478', w: 1 }], spec: [[268, 440, 7]] }),
  P({ d: limb([[230, 516, 32], [226, 548, 30], [222, 580, 26], [214, 604, 21]]), c: BOOT, au: 5, dir: 95 }),
  P({ d: limb([[232, 514, 24], [228, 548, 23], [222, 584, 19], [216, 600, 15]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.4, det: [{ d: 'M234 520 Q230 560 222 596', w: 1 }] }),
  P({ d: cr([[214, 486], [234, 476], [252, 488], [252, 506], [236, 514], [216, 510], [208, 498]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.5 }),
  P({ d: cr([[208, 488], [198, 500], [204, 514], [214, 502]]), c: BRONZE, mat: 'metal', au: 2, lw: 1.2, brush: 0 }),
  P({ d: cr([[200, 600], [238, 600], [246, 626], [242, 646], [196, 652], [152, 654], [140, 648], [148, 638], [176, 628]]), c: BOOT, au: 4, dir: 175, det: [{ d: 'M150 654 L242 648', w: 2.2 }] }),
  P({ d: cr([[166, 632], [200, 624], [230, 628], [232, 642], [194, 648], [156, 650]]), c: BRONZE, mat: 'metal', au: 2, lw: 1.2, brush: 0, det: [{ d: 'M182 640 L228 636', w: .9 }] })
);

// ---------- Bel ----------
const waist = G('waist',
  P({ d: cr([[282, 380], [318, 394], [352, 380], [374, 418], [394, 452], [360, 466], [320, 466], [284, 460], [250, 450], [264, 416]]), c: GREEN, au: 7, dir: 95,
    det: [{ d: 'M300 400 Q296 430 300 462', w: 1.2 }, { d: 'M338 398 Q350 430 362 464', w: 1.2 }, { d: 'M270 420 Q264 438 258 450', w: 1 }] }),
  P({ d: cr([[284, 352], [314, 362], [342, 352], [346, 368], [314, 380], [282, 368]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.3, brush: 0 }),
  P({ d: cr([[280, 370], [316, 384], [350, 372], [352, 388], [316, 402], [278, 388]]), c: LEATHER, au: 3, lw: 1.3, brush: 6, det: [{ d: 'M282 378 Q316 392 348 380', w: .9, col: '#c99a62', op: .7 }] }),
  P({ d: cr([[304, 380], [324, 382], [322, 400], [302, 398]]), c: GOLD, mat: 'metal', au: 2, lw: 1.2, brush: 0 }),
  P({ d: cr([[280, 394], [300, 402], [318, 400], [312, 428], [308, 448], [288, 446], [268, 438]]), c: BRONZE, mat: 'metal', au: 4, lw: 1.5,
    det: [{ d: 'M278 410 Q296 416 314 414', w: 1 }, { d: 'M274 426 Q292 432 311 430', w: 1 }] }),
  P({ d: cr([[322, 400], [340, 398], [354, 390], [364, 410], [374, 432], [354, 442], [332, 446]]), c: BRONZE, mat: 'metal', au: 4, lw: 1.5, det: [{ d: 'M328 414 Q346 410 360 404', w: 1 }] }),
  P({ d: cr([[344, 394], [352, 394], [356, 422], [352, 450], [344, 450], [346, 420]]), c: LEATHER, au: 2, lw: 1, brush: 0 })
);

// ---------- Göğüs zırhı ----------
const chest = G('chest-armor',
  P({ d: cr([[268, 240], [306, 228], [348, 236], [360, 266], [352, 304], [340, 340], [334, 358], [310, 366], [288, 356], [282, 320], [270, 296], [262, 266]]), c: BRONZE, mat: 'metal', au: 8, dir: 80,
    det: [{ d: 'M306 232 Q300 290 312 362', w: 1.6 }, { d: 'M274 302 Q306 318 350 300', w: 1.1 }, { d: 'M282 254 Q300 244 320 244', w: 2.2, col: WARM, op: .9 }], spec: [[288, 262, 10]] }),
  P({ d: ell(304, 284, 8, 10, -10), c: GEM, mat: 'metal', au: 2, lw: 1.2, brush: 0 }),
  P({ d: cr([[290, 212], [312, 222], [332, 212], [340, 236], [312, 250], [282, 236]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.3, brush: 0 })
);

// ---------- Saç: arka kütle + örgü ----------
const HL = T.light(HAIR, .7), HD = T.shade(HAIR, .6);
const backLocks = [];
for (let i = 0; i < 10; i++) { const a = -2.6 + i * .32; backLocks.push(P({ d: lock(290 + Math.cos(a) * 10, 130 + Math.sin(a) * 10, 290 + Math.cos(a) * 62 + (i > 6 ? 20 : 0), 136 + Math.sin(a) * 58 + 40, (i % 2 ? 6 : -6), 26), c: i % 3 ? HAIR : HD, mat: 'hair', au: 3, brush: 3, dir: 90, lw: 1, rim: i > 5 })); }
const braid = [0, 1, 2, 3, 4, 5, 6].map(i => {
  const x = 336 + i * 15, y = 170 + i * 6.5, s = 1 - i * .08;
  return P({ d: cr([[x - 9 * s, y - 2], [x - 2, y - 10 * s], [x + 9 * s, y - 6 * s], [x + 11 * s, y + 3], [x + 2, y + 9 * s], [x - 8 * s, y + 6 * s]]), c: i % 2 ? HAIR : T.light(HAIR, .3), mat: 'hair', au: 2, brush: 0, lw: 1,
    det: [{ d: `M${x - 6 * s} ${y - 3} Q${x} ${y - 7 * s} ${x + 7 * s} ${y - 4 * s}`, w: 1.4, col: HL, op: .7 }] });
}).join('') + P({ d: cr([[436, 204], [450, 200], [466, 210], [458, 220], [462, 230], [446, 222], [432, 214]]), c: HAIR, mat: 'hair', au: 2, lw: 1, brush: 0 })
  + P({ d: ell(434, 210, 5, 6, 22), c: GOLD, mat: 'metal', lw: 1, brush: 0, au: 1 });
const hairBack = G('hair-back',
  P({ d: cr([[246, 160], [240, 122], [262, 92], [298, 80], [332, 96], [350, 126], [346, 168], [334, 204], [322, 176], [290, 164], [262, 168], [252, 190]]), c: HD, mat: 'hair', au: 5, brush: 10, dir: 90 }),
  ...backLocks, braid
);

// ---------- Yüz ----------
const FACE = cr([[252, 128], [262, 104], [290, 98], [318, 106], [328, 136], [324, 168], [310, 192], [292, 206], [276, 210], [264, 200], [256, 184], [250, 160]]);
const eye = (cx, cy, w, h) => {
  const W2 = `M${cx - w} ${cy} Q${cx - w * .2} ${cy - h * 1.1} ${cx + w} ${cy - h * .4} Q${cx + w * .8} ${cy + h * .9} ${cx} ${cy + h} Q${cx - w * .8} ${cy + h * .8} ${cx - w} ${cy}Z`, id = 'e' + cx;
  return `<clipPath id="${id}"><path d="${W2}"/></clipPath><path d="${W2}" fill="#fff8f2"/>
  <g clip-path="url(#${id})"><path d="M${cx - w - 2} ${cy - h * .2} Q${cx} ${cy - h * 1.4} ${cx + w + 2} ${cy - h * .5} L${cx + w + 2} ${cy - h * .1} Q${cx} ${cy - h * .6} ${cx - w - 2} ${cy + h * .3}Z" fill="#c7c9e8" opacity=".7"/>
  <ellipse cx="${cx - w * .12}" cy="${cy + 1}" rx="${w * .56}" ry="${h * 1.05}" fill="url(#iris)"/>
  <ellipse cx="${cx - w * .12}" cy="${cy - h * .6}" rx="${w * .7}" ry="${h * .5}" fill="#3b1c10" opacity=".65"/>
  <ellipse cx="${cx - w * .12}" cy="${cy + 2}" rx="${w * .2}" ry="${h * .42}" fill="#24100a"/>
  <path d="M${cx - w * .5} ${cy + h * .7} Q${cx - w * .1} ${cy + h * 1.1} ${cx + w * .3} ${cy + h * .6}" stroke="#ffd28a" stroke-width="1.8" fill="none"/>
  <ellipse cx="${cx - w * .12}" cy="${cy + 1}" rx="${w * .56}" ry="${h * 1.05}" fill="none" stroke="#3b1c10" stroke-width="1"/></g>
  <circle cx="${cx - w * .32}" cy="${cy - h * .3}" r="${w * .15}" fill="#fff"/><circle cx="${cx + w * .15}" cy="${cy + h * .5}" r="${w * .07}" fill="#fff"/>
  <path d="M${cx - w - 3} ${cy + 1} Q${cx - w * .2} ${cy - h * 1.3} ${cx + w + 2} ${cy - h * .5}" stroke="#2b1614" stroke-width="${w * .19}" fill="none" stroke-linecap="round"/>
  <path d="M${cx - w * .5} ${cy - h * 1.35} Q${cx + w * .2} ${cy - h * 1.6} ${cx + w * .8} ${cy - h * 1.1}" stroke="#a0604f" stroke-width="1" fill="none" opacity=".5"/>
  <path d="M${cx - w * .6} ${cy + h * 1.05} Q${cx} ${cy + h * 1.2} ${cx + w * .6} ${cy + h * .8}" stroke="#7b4436" stroke-width="1.1" fill="none" opacity=".55"/>`;
};
const face = G('face',
  P({ d: ell(323, 152, 7, 12, 10), c: SKIN, mat: 'skin', lw: 1.2, rim: false, au: 2 }),
  P({ d: FACE, c: SKIN, mat: 'skin', lw: 1.5, au: 5 }),
  `<g clip-path="url(#facec)"><path d="${cr([[244, 140], [262, 128], [276, 146], [288, 126], [302, 142], [316, 124], [330, 150], [330, 166], [244, 166]])}" fill="${T.shade(SKIN, .7)}" opacity=".55" filter="url(#b2)"/></g>`,
  `<ellipse cx="264" cy="178" rx="9" ry="5" fill="#ff7a7a" opacity=".28" filter="url(#b2)"/><ellipse cx="301" cy="178" rx="12" ry="6" fill="#ff7a7a" opacity=".28" filter="url(#b2)"/>`,
  eye(262, 152, 9, 7), eye(296, 154, 13, 9),
  `<path d="M252 139 Q260 133 271 136" stroke="${HAIR}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M284 136 Q297 130 311 134" stroke="${HAIR}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  `<path d="M270 161 L264 172 L269 174" stroke="${T.lineOf(SKIN)}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><path d="M268 162 l-2 5" stroke="#fff" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>`,
  `<path d="M265 189 Q275 192 286 186" stroke="#8a3a34" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M269 193 Q276 195 282 192" stroke="#e98a84" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/>`
);

// ---------- Saç: ön tutamlar ----------
const fr = [];
// perçem: tepe noktasından (290,90) ileri-aşağı yayılan tutamlar
[[250, 160, -5, 18], [258, 150, 4, 20], [266, 146, -4, 20], [274, 150, 5, 22], [284, 142, -3, 20], [292, 148, 4, 20], [302, 140, -4, 20], [312, 146, 4, 18], [322, 138, -3, 16], [332, 128, 3, 14]].forEach(([x, y, b, w], i) => {
  fr.push(P({ d: lock(288 + (i - 4) * 4, 90, x, y, b, w), c: [HAIR, T.light(HAIR, .4), HAIR, HD][i % 4], mat: 'hair', au: 3, brush: 3, dir: 100, lw: 1,
    det: [{ d: `M${288 + (i - 4) * 4} 94 Q${(288 + x) / 2 + b} ${(90 + y) / 2 - 6} ${(288 + x) / 2 + (x - 288) * .15} ${(90 + y) / 2 + 4}`, w: 2.2, col: HL, op: .55 }] }));
});
// yan tutam (yanak önü) ve rüzgarla geriye savrulan tutamlar
fr.push(P({ d: lock(252, 128, 246, 202, -6, 16), c: HAIR, mat: 'hair', au: 3, lw: 1, brush: 3 }));
fr.push(P({ d: lock(258, 132, 256, 196, 5, 10), c: HD, mat: 'hair', au: 2, lw: 1, brush: 0 }));
[[330, 104, 390, 116, -8, 16], [334, 116, 392, 146, -6, 14], [326, 96, 376, 96, 6, 12], [338, 130, 384, 168, -4, 12]].forEach(([a, b, c2, d2, bd, w], i) => fr.push(P({ d: lock(a, b, c2, d2, bd, w), c: i % 2 ? HD : HAIR, mat: 'hair', au: 2, lw: 1, brush: 2 })));
const hairFront = G('hair', ...fr,
  `<path d="M262 104 Q284 92 310 98 Q288 101 270 112Z" fill="#fff" opacity=".28" filter="url(#b1)"/>`,
  P({ d: cr([[314, 106], [328, 100], [335, 112], [321, 118]]), c: '#9ab7c4', mat: 'metal', lw: 1, brush: 0, au: 1 })
);

// ---------- Omuzluk (katmanlı lameler) ----------
const shoulder = G('shoulder-armor',
  P({ d: cr([[290, 272], [254, 276], [222, 292], [218, 306], [236, 304], [264, 294], [292, 290]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.4, brush: 4 }),
  P({ d: cr([[294, 250], [252, 250], [214, 264], [204, 282], [220, 286], [254, 274], [294, 272]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.4, brush: 4 }),
  P({ d: cr([[302, 226], [270, 204], [230, 212], [206, 238], [210, 262], [246, 250], [286, 248]]), c: BRONZE, mat: 'metal', au: 5, lw: 1.6, dir: 20, spec: [[244, 224, 10]] }),
  `<path d="M210 262 Q246 250 286 248 M206 284 Q252 272 294 272 M220 306 Q262 294 292 290" stroke="${GOLD}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>`,
  P({ d: ell(262, 232, 7, 8), c: GEM, mat: 'metal', au: 2, lw: 1, brush: 0 })
);

// ---------- Kalkan kolu + kalkan ----------
const armFront = G('arm-shield',
  P({ d: limb([[276, 246, 34], [246, 272, 30], [216, 298, 26]]), c: GREEN, au: 5, dir: 140 }),
  P({ d: limb([[256, 264, 26], [234, 282, 24], [218, 296, 20]]), c: BRONZE, mat: 'metal', au: 3, lw: 1.3, brush: 0 })
);
const SX = 160, SY = 322, SRX = 78, SRY = 98, SA = -12;
const onE = (rx, ry, t) => { const r = SA * Math.PI / 180; return [SX + rx * Math.cos(t) * Math.cos(r) - ry * Math.sin(t) * Math.sin(r), SY + rx * Math.cos(t) * Math.sin(r) + ry * Math.sin(t) * Math.cos(r)]; };
const rivets = Array.from({ length: 16 }, (_, i) => { const [x, y] = onE(SRX - 6, SRY - 6, i / 16 * Math.PI * 2); return `<circle cx="${f(x)}" cy="${f(y)}" r="2.4" fill="${GOLD}"/><circle cx="${f(x - .7)}" cy="${f(y - .7)}" r=".9" fill="#fff" opacity=".8"/>`; }).join('');
const shield = G('shield',
  P({ d: ell(SX + 10, SY - 2, SRX, SRY, SA), c: T.shade(BRONZE, 1.5), mat: 'metal', lw: 1.6, rim: false, brush: 0, au: 4 }),
  P({ d: ell(SX, SY, SRX, SRY, SA), c: BRONZE, mat: 'metal', au: 6, lw: 1.8, brush: 14, spec: [[116, 258, 11]] }),
  P({ d: ell(SX, SY, SRX - 12, SRY - 12, SA), c: GREEN, au: 7, lw: 1.3, brush: 26, dir: 100 }),
  P({ d: cr([[SX - 48, SY + 40], [SX - 6, SY - 36], [SX + 12, SY - 8], [SX + 24, SY - 24], [SX + 52, SY + 26], [SX + 4, SY + 48]]), c: GOLD, mat: 'metal', au: 3, lw: 1.2, brush: 0 }),
  P({ d: ell(SX + 20, SY - 54, 10, 10), c: GOLD, mat: 'metal', lw: 1, brush: 0, au: 2 }),
  rivets,
  P({ d: ell(SX - 2, SY + 6, 15, 17, SA), c: BRONZE, mat: 'metal', au: 3, lw: 1.3, brush: 0 })
);

// ---------- Birleştir ----------
const figure = [cape, armBack, sword, legBack, body, legFront, waist, chest, hairBack, face, hairFront, shoulder, armFront, shield].join('\n');
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Şövalye Selin v2 — Last Fantasy (özgün karakter)</title>
<defs>
<filter id="b1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"/></filter>
<filter id="b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"/></filter>
<filter id="b8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/></filter>
<filter id="white"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
<linearGradient id="metal" x1="0" y1="0" x2=".35" y2="1">
 <stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".32" stop-color="#fff" stop-opacity=".35"/>
 <stop offset=".4" stop-color="#fff" stop-opacity=".7"/><stop offset=".46" stop-color="#2a1a10" stop-opacity=".45"/>
 <stop offset=".7" stop-color="#2a1a10" stop-opacity=".38"/><stop offset=".9" stop-color="${RIM}" stop-opacity=".35"/><stop offset="1" stop-color="${RIM}" stop-opacity=".1"/></linearGradient>
<radialGradient id="iris" cx=".5" cy=".72" r=".62"><stop offset="0" stop-color="#ffcb6a"/><stop offset=".5" stop-color="#c47422"/><stop offset="1" stop-color="#5a2a10"/></radialGradient>
<radialGradient id="warm" cx=".3" cy=".1" r=".85"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".5"/><stop offset=".6" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient>
<linearGradient id="cool" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#2f3a80" stop-opacity="0"/><stop offset="1" stop-color="#2f3a80" stop-opacity=".3"/></linearGradient>
<clipPath id="facec"><path d="${FACE}"/></clipPath>
<mask id="figmask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><use href="#figure" filter="url(#white)"/></mask>
</defs>
<g id="figure">
${figure}
</g>
<g id="lighting" mask="url(#figmask)">
 <rect width="${W}" height="${H}" fill="url(#warm)" style="mix-blend-mode:soft-light"/>
 <rect width="${W}" height="${H}" fill="url(#cool)" style="mix-blend-mode:multiply"/>
 <rect width="${W}" height="${H}" filter="url(#paper)" opacity=".09" style="mix-blend-mode:multiply"/>
</g>
</svg>`;
fs.writeFileSync(path.join(__dirname, 'selin_v2.svg'), svg);
console.log('yazıldı', (svg.length / 1024).toFixed(1) + ' KB');
