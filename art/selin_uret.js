// Şövalye Selin — tam boy illüstrasyon üretici (özgün karakter, Toprak elementi)
// Çalıştır: node art/selin_uret.js  →  art/selin_tamboy.svg
const fs = require('fs'), path = require('path');
global.window = {};
require('./teknik.js');
const T = window.Teknik;
const W = 600, H = 800;
T.setSize(W, H);

// ---------- Palet ----------
const SKIN = '#f9dcc6', HAIR = '#4a2f2a', BRONZE = '#c8934e', GREEN = '#3d6a43', CAPE = '#7d2232',
  LINING = '#c9a25a', LEATHER = '#6b4426', BOOT = '#4a3020', LEGGING = '#3b2e2a', GOLD = '#e0b54a',
  STEEL = '#c3ced8', GEM = '#5fcf86', RIM = '#d6ecff';
const P = (p) => T.part(p, RIM);
const grp = (id, ...xs) => `<g id="${id}">${xs.join('')}</g>`;
const ell = (cx, cy, rx, ry, a) => {
  const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
  const p = t => [cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c].map(v => v.toFixed(1)).join(' ');
  return `M${p(0)} A${rx} ${ry} ${a} 1 1 ${p(Math.PI)} A${rx} ${ry} ${a} 1 1 ${p(0)}Z`;
};
const onEll = (cx, cy, rx, ry, a, t) => { const r = a * Math.PI / 180; return [cx + rx * Math.cos(t) * Math.cos(r) - ry * Math.sin(t) * Math.sin(r), cy + rx * Math.cos(t) * Math.sin(r) + ry * Math.sin(t) * Math.cos(r)]; };

// ---------- Pelerin (en arkada, sağa savrulan) ----------
const cape = grp('cape',
  P({ d: 'M298 218 Q350 200 384 218 Q446 226 506 258 Q566 282 592 334 Q562 322 540 342 Q584 384 574 446 Q542 414 510 424 Q532 486 500 548 Q470 506 438 504 Q418 462 398 420 Q368 360 358 300 Q340 248 298 218Z',
    c: CAPE, mat: 'cloth', au: 10, sh: 'M398 420 Q440 380 470 332 Q506 402 500 548 Q470 506 438 504Z M540 342 Q560 300 592 334 Q562 322 540 342Z',
    det: [{ d: 'M392 250 Q450 300 470 332', step: 2, w: 2, col: T.shade(CAPE, 1.3) }, { d: 'M420 240 Q500 280 540 342', step: 2, w: 2, col: T.shade(CAPE, 1.3) }, { d: 'M380 300 Q420 380 438 504', step: 2, w: 2, col: T.shade(CAPE, 1.3) }, { d: 'M470 332 Q520 420 510 424', step: 2, w: 1.6, col: T.shade(CAPE, 1.3) }] }),
  P({ d: 'M506 258 Q566 282 592 334 Q562 322 540 342 Q526 296 506 258Z', c: LINING, mat: 'cloth', au: 5 }),
  P({ d: 'M510 424 Q542 414 574 446 Q548 436 528 446 Q520 434 510 424Z', c: LINING, mat: 'cloth', lw: 1.8 })
);

// ---------- Kılıç kolu (uzak kol, gövdenin arkasında, yukarı kaldırılmış) ----------
const sword = grp('sword',
  P({ d: 'M456 134 L550 47 L570 38 L561 58 L468 146Z', c: STEEL, mat: 'metal', au: 3, lw: 1.8,
    det: [{ d: 'M462 140 L556 50', w: 1.4, step: 1 }, { d: 'M466 132 L548 56', w: 1.2, step: 5, col: '#ffffff', op: .9 }], spec: [[520, 80, 10], [552, 52, 6]] }),
  P({ d: 'M442 120 Q448 116 453 127 L477 151 Q486 155 481 162 Q472 163 467 156 L445 133 Q437 126 442 120Z', c: GOLD, mat: 'metal', au: 2, lw: 1.8, spec: [[449, 124, 5]] }),
  P({ d: 'M447 148 L456 157 L438 175 L429 166Z', c: LEATHER, mat: 'leather', lw: 1.6, det: [{ d: 'M444 156 L450 162 M439 161 L445 167', w: 1, step: 2 }] }),
  P({ d: ell(430, 172, 8, 8, 0), c: GOLD, mat: 'metal', lw: 1.6, spec: [[428, 169, 4]] })
);
const armBack = grp('arm-sword',
  P({ d: 'M336 228 Q366 210 396 194 Q418 192 422 212 Q398 234 362 254Z', c: GREEN, mat: 'cloth', au: 5 }),
  P({ d: 'M352 222 Q376 206 398 196 Q414 196 416 210 Q394 226 368 240Z', c: BRONZE, mat: 'metal', au: 4, lw: 2, det: [{ d: 'M362 230 Q386 214 408 204', w: 1.3, step: 1 }] }),
  P({ d: 'M398 200 Q420 186 438 152 Q454 146 462 158 Q446 198 422 222Z', c: BRONZE, mat: 'metal', au: 4, lw: 2, spec: [[430, 176, 6]] }),
  P({ d: 'M432 140 Q454 126 470 140 Q474 160 456 170 Q436 166 432 140Z', c: '#8d6a44', mat: 'leather', au: 3, lw: 1.8, det: [{ d: 'M440 146 Q452 140 464 146 M440 154 Q452 148 464 154', w: 1.2, step: 2 }] })
);

// ---------- Arka bacak (uzak, geriye uzanmış, iten) ----------
const legBack = grp('leg-back',
  P({ d: 'M326 400 Q362 390 380 414 Q406 460 434 512 Q422 534 400 528 Q368 478 334 440Z', c: LEGGING, mat: 'cloth', au: 6 }),
  P({ d: 'M346 412 Q372 420 388 446 Q406 478 422 506 Q410 516 398 508 Q376 472 350 436Z', c: BRONZE, mat: 'metal', au: 4, lw: 2, spec: [[372, 440, 7]] }),
  P({ d: 'M404 520 Q434 510 440 530 Q464 580 494 626 L468 648 Q436 600 404 540Z', c: BOOT, mat: 'leather', au: 6 }),
  P({ d: 'M414 528 Q434 524 440 540 Q460 580 484 618 L470 630 Q444 590 414 540Z', c: BRONZE, mat: 'metal', au: 3, lw: 1.8, det: [{ d: 'M426 540 Q450 580 474 618', w: 1.2, step: 1 }], spec: [[440, 560, 6]] }),
  P({ d: ell(418, 520, 19, 16, 30), c: BRONZE, mat: 'metal', au: 3, lw: 2, spec: [[412, 514, 6]] }),
  P({ d: 'M464 642 L494 622 Q522 650 542 672 Q548 686 534 686 L504 682 Q484 664 464 648Z', c: BOOT, mat: 'leather', au: 4, det: [{ d: 'M504 682 L536 686', w: 2.4, step: 1 }] }),
  P({ d: 'M494 626 Q518 652 536 670 L520 676 Q500 656 484 638Z', c: BRONZE, mat: 'metal', au: 2, lw: 1.6 })
);

// ---------- Ön bacak (yakın, öne hamle, dizi bükülü) ----------
const legFront = grp('leg-front',
  P({ d: 'M282 398 Q314 418 318 446 Q288 482 256 508 Q232 514 218 494 Q236 450 282 398Z', c: LEGGING, mat: 'cloth', au: 6 }),
  P({ d: 'M276 414 Q302 428 302 448 Q278 476 252 494 Q238 490 236 478 Q252 444 276 414Z', c: BRONZE, mat: 'metal', au: 4, lw: 2, det: [{ d: 'M270 428 Q260 452 244 476', w: 1.3, step: 1 }], spec: [[266, 440, 8]] }),
  P({ d: 'M212 500 Q250 498 254 520 Q246 570 238 612 L196 614 Q202 560 212 500Z', c: BOOT, mat: 'leather', au: 6, det: [{ d: 'M206 560 Q224 556 244 562', w: 1.4, step: 2 }] }),
  P({ d: 'M222 508 Q246 510 246 528 Q240 570 232 606 Q214 608 210 602 Q214 556 222 508Z', c: BRONZE, mat: 'metal', au: 3, lw: 1.8, det: [{ d: 'M230 516 Q228 560 222 600', w: 1.2, step: 1 }], spec: [[228, 530, 7]] }),
  P({ d: 'M212 486 Q232 474 250 488 Q256 506 238 514 Q218 516 210 500Z', c: BRONZE, mat: 'metal', au: 3, lw: 2, spec: [[226, 488, 7]] }),
  P({ d: 'M206 486 Q196 498 204 512 Q214 504 214 492Z', c: BRONZE, mat: 'metal', lw: 1.6 }),
  P({ d: 'M196 606 L240 604 Q248 630 242 648 L150 654 Q138 652 144 640 Q168 632 196 620Z', c: BOOT, mat: 'leather', au: 4, det: [{ d: 'M150 654 L242 648', w: 2.6, step: 1 }] }),
  P({ d: 'M168 632 Q200 624 228 628 L232 644 L154 650Z', c: BRONZE, mat: 'metal', au: 2, lw: 1.6, det: [{ d: 'M180 640 L228 636', w: 1, step: 1 }], spec: [[196, 632, 5]] })
);

// ---------- Gövde (kumaş alt katman ve boyun) ----------
const body = grp('body',
  P({ d: 'M292 186 Q300 210 296 224 L328 224 Q320 206 318 186Z', c: SKIN, mat: 'skin', au: 4, lw: 1.8, sh: 'M300 186 L318 186 Q320 206 328 224 L312 224 Q310 206 300 186Z' }),
  P({ d: 'M262 230 Q300 216 354 226 Q374 262 364 302 Q354 342 354 374 L298 382 Q288 340 270 302 Q250 266 262 230Z', c: GREEN, mat: 'cloth', au: 8 })
);

// ---------- Bel: etek, kemer, bel plakaları ----------
const waist = grp('waist',
  P({ d: 'M280 382 Q316 398 352 382 Q374 420 392 454 Q342 472 300 464 Q270 458 248 450 Q262 418 280 382Z', c: GREEN, mat: 'cloth', au: 7,
    det: [{ d: 'M300 400 Q296 430 300 462', step: 2, w: 1.6 }, { d: 'M336 398 Q348 430 360 466', step: 2, w: 1.6 }] }),
  P({ d: 'M284 352 Q314 364 342 352 L346 370 Q314 384 282 370Z', c: BRONZE, mat: 'metal', au: 3, lw: 1.8 }),
  P({ d: 'M280 370 Q316 388 350 372 L352 388 Q316 404 278 388Z', c: LEATHER, mat: 'leather', au: 3, lw: 1.8, det: [{ d: 'M282 376 Q316 392 348 378', w: 1, step: 4, col: '#c99a62', op: .8 }] }),
  P({ d: 'M304 380 L324 382 L322 400 L302 398Z', c: GOLD, mat: 'metal', lw: 1.6, spec: [[310, 386, 4]] }),
  P({ d: 'M280 394 Q300 402 318 400 L310 448 Q288 446 268 438Z', c: BRONZE, mat: 'metal', au: 4, lw: 2, det: [{ d: 'M278 410 Q296 416 314 414', w: 1.2, step: 1 }, { d: 'M274 426 Q292 432 312 430', w: 1.2, step: 1 }], spec: [[290, 404, 6]] }),
  P({ d: 'M322 400 Q340 398 354 390 L374 432 Q354 442 332 446Z', c: BRONZE, mat: 'metal', au: 4, lw: 2, det: [{ d: 'M328 414 Q346 410 360 404', w: 1.2, step: 1 }] }),
  P({ d: 'M350 392 Q356 420 352 448 L344 450 Q346 420 342 394Z', c: LEATHER, mat: 'leather', lw: 1.4 }),
  P({ d: 'M340 448 Q352 462 346 476 L336 474 Q340 462 334 450Z', c: GOLD, mat: 'metal', lw: 1.4 })
);

// ---------- Göğüs zırhı ----------
const chest = grp('chest-armor',
  P({ d: 'M266 240 Q304 226 348 234 Q362 266 352 302 Q340 336 336 356 Q312 366 288 356 Q284 320 272 296 Q258 268 266 240Z', c: BRONZE, mat: 'metal', au: 7,
    sh: 'M320 236 Q352 236 354 300 Q342 340 336 356 Q322 300 320 236Z', det: [{ d: 'M306 232 Q300 290 312 360', w: 2, step: 1 }, { d: 'M274 300 Q306 316 348 300', w: 1.4, step: 1 }, { d: 'M282 252 Q300 244 318 244', w: 2, step: 5, col: '#ffeac0' }], spec: [[288, 262, 12], [334, 252, 6]] }),
  P({ d: ell(304, 284, 9, 11, -10), c: GEM, mat: 'metal', lw: 1.6, spec: [[301, 280, 4]] }),
  P({ d: 'M290 212 Q312 222 332 212 L340 236 Q312 250 282 236Z', c: BRONZE, mat: 'metal', au: 3, lw: 1.8, spec: [[300, 224, 6]] })
);

// ---------- Saç (arka kütle, örgü) ----------
const braid = [0, 1, 2, 3, 4, 5].map(i => P({ d: ell(338 + i * 17, 172 + i * 7, 13 - i * 1.2, 10 - i * .6, 22), c: HAIR, mat: 'hair', au: 3, lw: 1.8 })).join('')
  + P({ d: 'M436 206 Q452 204 462 216 Q448 214 456 226 Q440 220 432 212Z', c: HAIR, mat: 'hair', lw: 1.6 })
  + P({ d: ell(432, 209, 5, 6, 22), c: GOLD, mat: 'metal', lw: 1.4 });
const hairBack = grp('hair-back',
  P({ d: 'M244 160 Q232 112 264 88 Q298 72 330 96 Q352 120 344 166 Q340 196 326 206 Q328 180 320 168 Q300 160 270 162 Q256 170 250 190 Q242 178 244 160Z', c: HAIR, mat: 'hair', au: 6 }),
  braid
);

// ---------- Yüz (3/4 sola dönük) ----------
const FACE = 'M250 132 Q246 168 258 190 Q268 206 278 208 Q294 206 308 192 Q326 174 326 140 Q324 100 288 98 Q252 100 250 132Z';
const eye = (cx, cy, w, h) => {
  const W2 = `M${cx - w} ${cy} Q${cx - w * .2} ${cy - h * 1.1} ${cx + w} ${cy - h * .4} Q${cx + w * .8} ${cy + h * .9} ${cx} ${cy + h} Q${cx - w * .8} ${cy + h * .8} ${cx - w} ${cy}Z`;
  const id = 'e' + cx;
  return `<clipPath id="${id}"><path d="${W2}"/></clipPath><path d="${W2}" fill="#fff"/>
  <g clip-path="url(#${id})"><ellipse cx="${cx - w * .15}" cy="${cy + 1}" rx="${w * .55}" ry="${h * 1.05}" fill="url(#iris)"/>
  <ellipse cx="${cx - w * .15}" cy="${cy - h * .6}" rx="${w * .7}" ry="${h * .5}" fill="#3b1c10" opacity=".7"/>
  <ellipse cx="${cx - w * .15}" cy="${cy + 2}" rx="${w * .22}" ry="${h * .45}" fill="#2a120a"/>
  <path d="M${cx - w * .5} ${cy + h * .7} Q${cx - w * .1} ${cy + h * 1.1} ${cx + w * .3} ${cy + h * .6}" stroke="#ffd28a" stroke-width="2" fill="none"/></g>
  <circle cx="${cx - w * .35}" cy="${cy - h * .3}" r="${w * .16}" fill="#fff"/><circle cx="${cx + w * .15}" cy="${cy + h * .5}" r="${w * .08}" fill="#fff"/>
  <path d="M${cx - w - 3} ${cy + 1} Q${cx - w * .2} ${cy - h * 1.3} ${cx + w + 2} ${cy - h * .5}" stroke="#2b1614" stroke-width="${w * .2}" fill="none" stroke-linecap="round"/>
  <path d="M${cx - w * .6} ${cy + h * 1.05} Q${cx} ${cy + h * 1.2} ${cx + w * .6} ${cy + h * .8}" stroke="#6b3a30" stroke-width="1.2" fill="none" opacity=".6"/>`;
};
const face = grp('face',
  P({ d: ell(322, 152, 7, 12, 10), c: SKIN, mat: 'skin', lw: 1.6, rim: false }),
  P({ d: FACE, c: SKIN, mat: 'skin', lw: 2, au: 5, ao: 'M246 96 L330 96 L330 136 Q290 120 246 140Z' }),
  `<g clip-path="url(#facec)"><path d="M246 140 Q260 126 274 142 L278 124 Q292 120 300 140 L306 120 Q318 124 326 146 L330 160 L246 160Z" fill="${T.shade(SKIN, .8)}" opacity=".8"/></g>`,
  `<ellipse cx="264" cy="178" rx="9" ry="5" fill="#ff7a7a" opacity=".3" filter="url(#tk-soft2)"/><ellipse cx="300" cy="178" rx="12" ry="6" fill="#ff7a7a" opacity=".3" filter="url(#tk-soft2)"/>`,
  eye(262, 152, 9, 7), eye(296, 154, 13, 9),
  `<path d="M252 140 Q260 134 270 138" stroke="${HAIR}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M284 138 Q296 132 310 136" stroke="${HAIR}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  `<path d="M270 160 L263 172 L269 174" stroke="${T.lineOf(SKIN)}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<path d="M264 189 Q274 192 286 186" stroke="#8a3a34" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M268 193 Q276 195 282 192" stroke="#e98a84" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
);

// ---------- Saç (ön: perçem, yan tutam, savrulan tutamlar, toka) ----------
const hairFront = grp('hair',
  P({ d: 'M246 150 Q242 104 282 92 Q322 88 338 124 Q330 120 322 122 L326 146 Q314 126 300 120 L298 142 Q288 124 276 122 L270 144 Q262 128 254 132 L250 162Z', c: HAIR, mat: 'hair', au: 5,
    det: [{ d: 'M268 100 Q258 116 256 132', step: 4, col: '#a07a68', op: .6, w: 1.2 }, { d: 'M292 96 Q286 110 288 124', step: 4, col: '#a07a68', op: .6, w: 1.2 }, { d: 'M316 102 Q318 116 316 130', step: 4, col: '#a07a68', op: .6, w: 1.2 }] }),
  P({ d: 'M248 140 Q238 170 244 198 L252 186 L256 204 Q262 172 258 146Z', c: HAIR, mat: 'hair', au: 3, lw: 1.8 }),
  P({ d: 'M330 108 Q362 100 386 116 Q364 116 352 124 Q376 128 390 146 Q364 142 342 140Z', c: HAIR, mat: 'hair', au: 3, lw: 1.8 }),
  `<path d="M262 104 Q284 92 308 98 Q286 100 268 112Z" fill="#fff" opacity=".3"/>`,
  P({ d: 'M314 106 l14 -6 l7 12 l-14 6Z', c: '#9ab7c4', mat: 'metal', lw: 1.4, spec: [[324, 106, 5]] })
);

// ---------- Omuzluk (yakın omuz, büyük, asimetrik, katmanlı) ----------
const shoulder = grp('shoulder-armor',
  P({ d: 'M298 226 Q264 204 230 220 Q204 238 204 270 Q222 262 242 262 Q232 280 236 298 Q262 276 292 270 Q304 250 298 226Z', c: BRONZE, mat: 'metal', au: 6, lw: 2.4,
    det: [{ d: 'M210 252 Q240 238 272 246', w: 1.6, step: 1 }, { d: 'M222 276 Q252 262 286 262', w: 1.6, step: 1 }, { d: 'M236 228 Q258 218 282 224', w: 2, step: 5, col: '#ffeac0' }], spec: [[248, 232, 12], [226, 258, 6]] }),
  P({ d: 'M204 270 Q222 262 242 262 Q232 280 236 298 L230 300 Q226 282 234 268 Q218 270 204 276Z', c: GOLD, mat: 'metal', lw: 1.4 }),
  P({ d: ell(262, 240, 7, 8, 0), c: GEM, mat: 'metal', lw: 1.4, spec: [[260, 237, 3.5]] })
);

// ---------- Kalkan kolu ve kalkan (yakın kol, öne uzatılmış) ----------
const armFront = grp('arm-shield',
  P({ d: 'M278 236 Q250 250 222 278 Q206 296 214 312 Q232 308 254 284 Q278 264 288 250Z', c: GREEN, mat: 'cloth', au: 5 }),
  P({ d: 'M244 262 Q226 278 216 296 Q222 304 232 298 Q246 282 256 272Z', c: BRONZE, mat: 'metal', au: 3, lw: 1.8 })
);
const SX = 160, SY = 322, SRX = 78, SRY = 98, SA = -12;
const rivets = Array.from({ length: 14 }, (_, i) => { const [x, y] = onEll(SX, SY, SRX - 6, SRY - 6, SA, i / 14 * Math.PI * 2); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${GOLD}" stroke="${T.lineOf(BRONZE)}" stroke-width=".8"/>`; }).join('');
const shield = grp('shield',
  P({ d: ell(SX + 9, SY - 2, SRX, SRY, SA), c: T.shade(BRONZE, 1.4), mat: 'metal', lw: 2.2, rim: false }),
  P({ d: ell(SX, SY, SRX, SRY, SA), c: BRONZE, mat: 'metal', au: 6, lw: 2.4, spec: [[118, 262, 12]] }),
  P({ d: ell(SX, SY, SRX - 12, SRY - 12, SA), c: GREEN, mat: 'cloth', au: 6, lw: 1.8 }),
  P({ d: `M${SX - 46} ${SY + 40} L${SX - 6} ${SY - 34} L${SX + 12} ${SY - 6} L${SX + 24} ${SY - 22} L${SX + 50} ${SY + 26} Q${SX} ${SY + 50} ${SX - 46} ${SY + 40}Z`, c: GOLD, mat: 'metal', au: 3, lw: 1.6 }),
  P({ d: ell(SX + 18, SY - 52, 11, 11, 0), c: GOLD, mat: 'metal', lw: 1.4 }),
  rivets,
  P({ d: ell(SX - 2, SY + 6, 15, 17, SA), c: BRONZE, mat: 'metal', au: 3, lw: 1.8, spec: [[SX - 7, SY - 1, 6]] })
);

// ---------- Birleştir ----------
const figure = [cape, armBack, sword, legBack, body, legFront, waist, chest, hairBack, face, hairFront, shoulder, armFront, shield].join('\n');
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Şövalye Selin — Last Fantasy (özgün karakter)</title>
<defs>${T.defs(RIM)}
<radialGradient id="iris" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#ffc35a"/><stop offset=".55" stop-color="#c07020"/><stop offset="1" stop-color="#5a2a10"/></radialGradient>
<clipPath id="facec"><path d="${FACE}"/></clipPath>
<filter id="white"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
<mask id="figmask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><use href="#figure" filter="url(#white)"/></mask>
</defs>
<g id="figure">
${figure}
</g>
${T.finish('mask="url(#figmask)"')}
</svg>`;
// Bağımsız dosyada adım sistemi yok: siyah başlangıç konturlarını çıkar, sınıfları sadeleştir
const out = svg.replace(/<path class="sb"[^>]*\/>/g, '').replace(/ class="s\d"/g, '');
fs.writeFileSync(path.join(__dirname, 'selin_tamboy.svg'), out);
console.log('yazıldı', (out.length / 1024).toFixed(1) + ' KB');
