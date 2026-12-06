// Last Fantasy — resimsi anime boyama teknikleri kütüphanesi (SVG)
// Her teknik bir "adım"a bağlı: 0 düz renk + siyah çizgi ... 6 genel ışık + doku.
// Parça (part) biçimi:
//   { d, c: taban rengi, mat: 'skin'|'hair'|'metal'|'cloth'|'leather',
//     sh: sert gölge yolu, ao: yumuşak gölge yolu (varsayılan sh), rim: true/false,
//     lw: çizgi kalınlığı, det: [{d, w, step, col, op}], spec: [[x,y,boyut]] }
(function (g) {
  // ---------- 1. Renk teorisi: gölgede ton kaydırma ----------
  const hex2hsl = hex => {
    let r = parseInt(hex.slice(1, 3), 16) / 255, gg = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
    const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (mx !== mn) {
      const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (gg - b) / d + (gg < b ? 6 : 0) : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4; h *= 60;
    }
    return [h, s * 100, l * 100];
  };
  const hsl2hex = (h, s, l) => {
    h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
    const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, '0');
    return '#' + f(0) + f(8) + f(4);
  };
  const toward = (h, t, amt) => { let d = ((t - h + 540) % 360) - 180; return h + d * amt; };
  // Gölge: koyulaşır + tonu mavi-mora kayar (soğuk gölge). Siyah eklemek yerine renk değişir.
  const shade = (hex, k = 1) => { const [h, s, l] = hex2hsl(hex); return hsl2hex(toward(h, 255, .12 * k), s + 6 * k, l - 13 * k); };
  // Işık: açılır + tonu sarıya kayar (sıcak ışık).
  const light = (hex, k = 1) => { const [h, s, l] = hex2hsl(hex); return hsl2hex(toward(h, 50, .1 * k), s - 4 * k, l + 12 * k); };
  // 2. Renkli çizgi: kontur siyah değil, dolgu renginin koyu ve doygun hâli.
  const lineOf = hex => { const [h, s, l] = hex2hsl(shade(hex, 2.4)); return hsl2hex(h, s + 12, Math.min(l, 32)); };

  // ---------- Ortak SVG tanımları ----------
  const defs = (rim = '#d4ecff') => `
  <filter id="tk-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="tk-soft2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="tk-paper"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/></filter>
  <filter id="tk-brush"><feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/></filter>
  <linearGradient id="tk-metal" x1="0" y1="0" x2=".35" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".3" stop-color="#fff" stop-opacity=".25"/>
    <stop offset=".42" stop-color="#fff" stop-opacity=".85"/><stop offset=".47" stop-color="#000" stop-opacity=".18"/>
    <stop offset=".75" stop-color="#000" stop-opacity=".22"/><stop offset=".93" stop-color="${rim}" stop-opacity=".55"/>
    <stop offset="1" stop-color="${rim}" stop-opacity=".2"/></linearGradient>
  <radialGradient id="tk-warm" cx=".15" cy=".05" r=".9"><stop offset="0" stop-color="#ffe7b0" stop-opacity=".55"/><stop offset=".6" stop-color="#ffe7b0" stop-opacity="0"/></radialGradient>
  <linearGradient id="tk-cool" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#3a3a8a" stop-opacity="0"/><stop offset="1" stop-color="#3a3a8a" stop-opacity=".35"/></linearGradient>`;

  let uid = 0, W = 400, H = 500;
  const setSize = (w, h) => { W = w; H = h; };
  // ---------- Bir parçayı tüm katmanlarıyla çiz ----------
  // Sıra: düz renk → metal yansıma → sert gölge → yumuşak gölge → kenar ışığı → parlama → çizgi
  function part(p, rim = '#d4ecff') {
    const id = 'tkp' + (uid++), c = p.c, lw = p.lw ?? 2.4;
    let o = `<g><clipPath id="${id}c"><path d="${p.d}"/></clipPath>`;
    o += `<path d="${p.d}" fill="${c}"/>`;
    if (p.mat === 'metal') o += `<path class="s5" d="${p.d}" fill="url(#tk-metal)"/>`;
    // 3. Sert (cel) gölge: ton kaydırılmış tek koyu katman, parça şekline kırpılır
    if (p.sh) o += `<path class="s2" d="${p.sh}" fill="${shade(c, p.mat === 'skin' ? .8 : 1)}" clip-path="url(#${id}c)"/>`;
    // 4. Yumuşak gölge / ortam kapanması: bulanıklaştırılmış daha koyu katman → resimsi geçiş
    const ao = p.ao || p.sh;
    // Otomatik gölge: şekilden, sol üste kaydırılmış kopyası çıkarılır → sağ alt kenarda gölge hilali
    if (p.au) {
      o += `<mask id="${id}a"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(${-p.au} ${-p.au})"/></mask>`;
      o += `<rect class="s2" width="${W}" height="${H}" fill="${shade(c, p.mat === 'skin' ? .8 : 1)}" mask="url(#${id}a)"/>`;
      o += `<mask id="${id}b"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(${-p.au * 2.2} ${-p.au * 2.2})" filter="url(#tk-soft)"/></mask>`;
      o += `<rect class="s3" width="${W}" height="${H}" fill="${shade(c, p.mat === 'skin' ? 1.2 : 1.9)}" opacity="${p.mat === 'skin' ? .3 : .5}" mask="url(#${id}b)"/>`;
    }
    if (ao) o += `<g class="s3" clip-path="url(#${id}c)"><path d="${ao}" fill="${shade(c, p.mat === 'skin' ? 1.1 : 1.9)}" opacity="${p.mat === 'skin' ? .28 : .55}" filter="url(#tk-soft)"/></g>`;
    // Kumaş/saç içinde fırça dokusu
    if (p.mat === 'cloth' || p.mat === 'hair') o += `<rect class="s6" x="0" y="0" width="${W}" height="${H}" filter="url(#tk-brush)" opacity=".12" style="mix-blend-mode:multiply" clip-path="url(#${id}c)"/>`;
    // 5. Kenar ışığı: şeklin kendisinden sola kaydırılmış kopyası çıkarılır → sağ kenarda ince ışık şeridi
    if (p.rim !== false) {
      o += `<mask id="${id}m"><path d="${p.d}" fill="#fff"/><path d="${p.d}" fill="#000" transform="translate(-6 1)" filter="url(#tk-soft2)"/></mask>`;
      o += `<rect class="s4" width="${W}" height="${H}" fill="${rim}" opacity="${p.mat === 'metal' ? .6 : .5}" mask="url(#${id}m)"/>`;
    }
    // Ayrıntı çizgileri (saç telleri, zırh yivleri, kumaş kıvrımları)
    (p.det || []).forEach(x => {
      o += `<path class="s${x.step ?? 1}" d="${x.d}" stroke="${x.col || lineOf(c)}" stroke-width="${x.w ?? 1.6}" fill="none" stroke-linecap="round" opacity="${x.op ?? 1}" clip-path="url(#${id}c)"/>`;
    });
    // 6. Parlama: metalde keskin yıldız parıltısı
    (p.spec || []).forEach(([x, y, r]) => { o += `<path class="s5" d="${star(x, y, r)}" fill="#fff"/>`; });
    // 2. Çizgi: adım 0'da siyah, sonra renkli
    o += `<path class="sb" d="${p.d}" fill="none" stroke="#1a1a1a" stroke-width="${lw}" stroke-linejoin="round"/>`;
    o += `<path class="s1" d="${p.d}" fill="none" stroke="${lineOf(c)}" stroke-width="${lw}" stroke-linejoin="round"/>`;
    return o + '</g>';
  }
  const star = (x, y, r) => `M${x} ${y - r}L${x + r * .22} ${y - r * .22}L${x + r} ${y}L${x + r * .22} ${y + r * .22}L${x} ${y + r}L${x - r * .22} ${y + r * .22}L${x - r} ${y}L${x - r * .22} ${y - r * .22}Z`;
  // 7. Genel ışık ve kağıt dokusu: sıcak ana ışık (sol üst), soğuk yansıyan ışık (alt), kağıt tanesi
  const finish = (m = '') => `<g class="s6" ${m}><rect width="${W}" height="${H}" fill="url(#tk-warm)" style="mix-blend-mode:soft-light"/>
    <rect width="${W}" height="${H}" fill="url(#tk-cool)" style="mix-blend-mode:multiply"/>
    <rect width="${W}" height="${H}" filter="url(#tk-paper)" opacity=".1" style="mix-blend-mode:multiply"/></g>`;
  // Adım görünürlüğü: s1..s6 sınıfları, sb yalnızca adım 0'da
  const css = (sel) => [0, 1, 2, 3, 4, 5, 6].map(k => [1, 2, 3, 4, 5, 6].filter(n => n > k).map(n => `${sel}[data-step="${k}"] .s${n}`).join(',') + (k < 6 ? '{display:none}' : '')).filter(x => x !== '').join('\n') + `\n${sel}:not([data-step="0"]) .sb{display:none}`;

  g.Teknik = { setSize, hex2hsl, hsl2hex, shade, light, lineOf, defs, part, star, finish, css };
})(window);
