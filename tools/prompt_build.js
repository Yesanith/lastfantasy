// Prompt kitapçığı üretici: tek veri kaynağından docs/PROMPT_KITAPCIGI.md ve art/promptlar.html
// Çalıştır: node tools/prompt_build.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');

const STYLE = 'painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus';
const BG = 'plain pure white background, no scenery, no text, no watermark';
const CHIBI = 'chibi SD game battle sprite, 2.5 heads tall, full body, side three-quarter view facing left, idle battle stance, bold clean outline, simple two-tone shading, cute proportions';
const SHEET = 'character design reference sheet, same character shown three times: front view, side view, back view, full body, neutral standing pose, consistent outfit and colors, orthographic, evenly spaced';

const CHARS = [
  { id: 'selin', n: 'Selin', el: 'Toprak', role: 'Şövalye', colors: ['#4e322b saç', '#c38e4c bronz', '#3f6a46 yeşil', '#7a2233 bordo'],
    d: 'a young woman knight, short dark chestnut bob hair with a single braid flowing behind, amber eyes, serious determined expression, bronze plate armor over a dark green padded gambeson, one large layered pauldron on her left shoulder with a small green gem, round bronze shield with a gold mountain emblem, short broad steel sword, burgundy cape with ochre lining',
    pose: 'dynamic lunging pose, shield thrust forward, sword raised behind her ready to strike, cape billowing in the wind' },
  { id: 'kael', n: 'Kael', el: 'Ateş', role: 'Kılıç ustası', colors: ['#c2412a kızıl saç', '#8f2219 tunik', '#ffc94a eşarp'],
    d: 'a young man swordsman, spiky crimson red hair, orange-amber eyes, small bandage on his cheek, confident grin, dark red tunic, long yellow scarf, single steel pauldron on his right shoulder, leather belts, longsword with a gold crossguard',
    pose: 'charging forward mid-swing, flames trailing from the blade, scarf whipping in the wind' },
  { id: 'mira', n: 'Mira', el: 'Su', role: 'Şifacı rahibe', colors: ['#f4f9ff gümüş saç', '#2f8de5 mavi', '#f2c14e altın'],
    d: 'a gentle young woman priestess, very long straight silver hair with a pale blue tint, deep blue eyes, soft kind smile, shell-shaped hairpin with a pearl, flowing white robe with blue trim, gold clasp with a blue gem at the collar, wooden staff topped with a floating water orb',
    pose: 'casting a healing spell, staff raised, ribbons of water spiraling around her, hair and robe floating gently' },
  { id: 'lyra', n: 'Lyra', el: 'Rüzgar', role: 'Okçu gezgin', colors: ['#a6e27a yeşil saç', '#2f8a52 tunik', '#7a5230 deri'],
    d: 'a cheerful young woman archer, light green hair in a high ponytail, bright green eyes, playful wink, leaf-shaped hair ornament, green hooded tunic, brown leather chest strap, quiver of white-fletched arrows, elegant recurve bow',
    pose: 'leaping in mid-air while drawing her bow, wind swirling with leaves around her' },
  { id: 'vex', n: 'Vex', el: 'Karanlık', role: 'Tırpanlı paralı asker', colors: ['#5b4280 mor-siyah saç', '#1c1626 palto', '#ff3d52 kırmızı göz'],
    d: 'a sly young man mercenary, messy dark purple-black hair with long bangs covering his right eye, crimson red eyes, small purple diamond mark under his left eye, smirk, high-collared long black coat with purple lining, silver chain across the chest, huge curved scythe',
    pose: 'standing with the scythe resting on his shoulder, coat flaring, faint dark mist at his feet' },
];
const OTHERS = [
  ['Bora', 'Ateş', 'a burly cheerful young man, short dark brown hair, warm brown eyes, sleeveless red tunic, heavy two-handed axe with glowing ember edge'],
  ['Deniz', 'Su', 'a calm young man spearman, navy blue wavy hair, teal eyes, light blue-and-white scale armor, long spear with a wave-shaped blade'],
  ['Dorn', 'Toprak', 'a tall stoic man guardian, short brown hair and stubble, heavy earth-brown plate armor, huge tower shield carved with mountain patterns'],
  ['Kaya', 'Toprak', 'a sturdy young woman, dark grey short hair tied back, rugged brown leather armor, stone-headed war axe'],
  ['Esin', 'Rüzgar', 'a quick young woman rogue, dark green bob hair, light green scarf, short leaf-green tunic, twin curved daggers'],
  ['Seren', 'Işık', 'a noble young woman lancer, long pale golden hair, gold eyes, white and gold armor with wing motifs, radiant long lance'],
  ['Nur', 'Işık', 'a shy young girl mage, soft blonde hair with a small halo-shaped circlet, cream-colored robe, short staff with a glowing star'],
  ['Gece', 'Karanlık', 'a quiet young woman assassin, black hair in a low ponytail, violet eyes, dark navy bodysuit with a short cloak, shadowy dagger'],
];
const BOSSES = [
  ['Kül Ejderi', 'a colossal ash dragon with cracked obsidian scales and glowing magma veins, smoke pouring from its jaws, perched on a burning floating island'],
  ['Fırtına Leviathan', 'an enormous sky serpent of storm clouds and emerald scales, lightning crackling along its fins, coiling through a thunderstorm above floating islands'],
  ['Gölge Kolossu', 'a towering colossus made of dark stone and living shadow, one huge glowing red eye, ancient runes on its armor, standing in a ruined temple in the clouds'],
];
const SCENES = [
  ['Gökyüzü adaları', 'wide panoramic view of floating sky islands with waterfalls pouring into clouds, a wooden airship sailing between them, bright morning sunlight, painterly fantasy landscape, no characters'],
  ['Savaş arka planı', 'side-view battle background, grassy cliff edge of a floating island, deep blue sky with soft clouds, distant islands, flat empty ground area in the lower third for characters, painterly, no characters'],
  ['Çekiliş ekranı', 'magical summoning circle glowing gold on a stone floor, beams of light rising into a night sky full of stars, empty center, painterly fantasy, no characters'],
];

const sets = c => [
  ['1. Karakter sayfası (önce bu)', `${SHEET}, ${c.d}, ${STYLE}, ${BG}`, '3:2'],
  ['2. Tam boy illüstrasyon', `full body illustration of ${c.d}, ${c.pose}, ${STYLE}, ${BG}`, '3:4'],
  ['3. Portre', `bust portrait, three-quarter view, ${c.d}, looking at the viewer, ${STYLE}, ${BG}`, '1:1'],
  ['4. Chibi savaş sprite\'ı', `${CHIBI}, ${c.d}, ${BG}`, '1:1'],
];

// ---------- Markdown ----------
let md = `# Dreamina Prompt Kitapçığı — Last Fantasy

Tüm karakterler bu projeye özgündür. Prompt'larda başka oyunların karakter adlarını veya gerçek sanatçı adlarını **kullanma**.
Bu dosya \`tools/prompt_build.js\` ile üretilir; düzenlemek için oradaki veriyi değiştir.

## Hangi model?
| Model | Ne zaman |
|---|---|
| **Image 5.0 Lite (Seedream 5.0 Lite)** | Varsayılan. Uzun, betimleyici prompt'ları iyi anlıyor; Dreamina anime için bunu öneriyor. Ücretsiz kredilerle denemek için ideal |
| **Seedream 5.0 Pro** (varsa) | Karakter tutarlılığı en önemli olduğunda: referansa daha sıkı bağlı kalıyor |
| **Seedream 4.5** | 4K çıktı gerektiğinde (ör. çekiliş ekranı splash) |

Kaynaklar ve modeller değişkendir; Dreamina arayüzündeki güncel model listesini esas al.

## Tutarlılık iş akışı
1. **Karakter sayfası** prompt'unu çalıştır (3:2). 4 sonuçtan en iyisini seç; yüz, saç ve kıyafet net olmalı.
2. Seçtiğin sayfayı **referans görsel** olarak yükle (Dreamina 5.0'da 6'ya kadar referans destekleniyor).
3. Tam boy, portre ve chibi prompt'larının başına şunu ekle: \`same character as the reference image, \`
4. Taslakları 2K'da üret; beğendiğini 3K/4K'da yeniden üret. Kırpmak yerine doğrudan hedef oranda üret.
5. Beyaz arka plan, oyuna almak için arka plan silmeyi kolaylaştırır (Dreamina'nın arka plan kaldırma aracı veya başka bir araç).

## Ortak stil cümlesi
\`\`\`
${STYLE}
\`\`\`

## Lisans hatırlatması
Ücretsiz plan çıktıları filigranlı ve kişisel kullanım içindir: **oyunda kullanma**. Ücretli plana geçmeden önce
Dreamina kullanım koşullarındaki "commercial use" bölümünü oku. Steam gibi mağazalar oyuncuya görünen YZ içeriğinin
beyan edilmesini ister.

`;
CHARS.forEach(c => {
  md += `## ${c.n} — ${c.role} (${c.el})\nRenkler: ${c.colors.join(', ')}\n\n`;
  sets(c).forEach(([t, p, r]) => { md += `**${t}** · oran ${r}\n\`\`\`\n${p}\n\`\`\`\n\n`; });
});
md += `## Diğer karakterler (tam boy)\n`;
OTHERS.forEach(([n, e, d]) => { md += `**${n}** (${e}) · oran 3:4\n\`\`\`\nfull body illustration of ${d}, confident heroic pose, ${STYLE}, ${BG}\n\`\`\`\n\n`; });
md += `## Boss'lar · oran 4:3\n`;
BOSSES.forEach(([n, d]) => { md += `**${n}**\n\`\`\`\n${d}, epic boss monster design, ${STYLE}\n\`\`\`\n\n`; });
md += `## Arka planlar · oran 16:9\n`;
SCENES.forEach(([n, d]) => { md += `**${n}**\n\`\`\`\n${d}\n\`\`\`\n\n`; });
md += `## Kaynaklar
- Seedream 5.0 kullanım rehberi (Dreamina): https://dreamina.capcut.com/resource/how-to-use-seedream-5-0
- Seedream 5.0 Pro vs Lite (Dreamina): https://dreamina.capcut.com/seedream/seedream-5-0-pro-vs-seedream-5-0-lite
- Tutarlı karakter (Dreamina): https://dreamina.capcut.com/ai-video/consistent-character-ai
- Dreamina anime üretici: https://dreamina.capcut.com/create/ai-anime-generator
- Seedream 5 vs 4.5 karşılaştırması: https://www.imagine.art/blogs/Seedream-5-vs-4-5
- Seedream 5 Lite vs 4.5: https://blog.picassoia.com/seedream-5-lite-vs-seedream-45-what-changed
- Seedream 5.0 (Artlist): https://artlist.io/ai/models/seedream-5-0
`;
fs.writeFileSync(path.join(root, 'docs/PROMPT_KITAPCIGI.md'), md);

// ---------- Telefon dostu sayfa ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let blocks = [];
const card = (t, p, r) => { const i = blocks.push(p) - 1; return `<div class="pr"><div class="ph"><b>${esc(t)}</b><span>oran ${r}</span><button data-i="${i}">Kopyala</button></div><p>${esc(p)}</p></div>`; };
let body = '';
CHARS.forEach(c => {
  body += `<section id="${c.id}"><h2>${c.n} <small>${c.role} · ${c.el}</small></h2><div class="sw">${c.colors.map(x => `<span><i style="background:${x.split(' ')[0]}"></i>${esc(x.split(' ').slice(1).join(' '))}</span>`).join('')}</div>`;
  sets(c).forEach(([t, p, r]) => body += card(t, p, r));
  body += `</section>`;
});
body += `<section id="diger"><h2>Diğer karakterler</h2>${OTHERS.map(([n, e, d]) => card(`${n} · ${e}`, `full body illustration of ${d}, confident heroic pose, ${STYLE}, ${BG}`, '3:4')).join('')}</section>`;
body += `<section id="boss"><h2>Boss'lar</h2>${BOSSES.map(([n, d]) => card(n, `${d}, epic boss monster design, ${STYLE}`, '4:3')).join('')}</section>`;
body += `<section id="sahne"><h2>Arka planlar</h2>${SCENES.map(([n, d]) => card(n, d, '16:9')).join('')}</section>`;

const html = `<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dreamina Promptları</title>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
<style>
/* VOICE: a practical field notebook for generating art on a phone
   IDEA: a summoner's spell book: each prompt is an incantation to copy
   PICTURE: the prompt cards themselves, with copy buttons, colour swatches per character
   COLOUR and TYPE: deep indigo night ground, gold accent, parchment cards; Cinzel + Nunito
   LAYOUT: title, workflow steps, sticky character nav, one column of cards */
:root{color-scheme:light dark;--bg:light-dark(#eef0fb,#12142a);--ink:light-dark(#1b1d3a,#eceefe);--mute:light-dark(#5a5d82,#a5a8cf);--card:light-dark(#fff,#1c1f3b);--line:light-dark(#d4d7f0,#30345e);--acc:#d9a521}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Nunito,system-ui,sans-serif;overflow-x:clip}
.band{padding:20px max(4vw,14px) 40px;max-width:860px;margin:0 auto}
h1{font:900 clamp(28px,6vw,42px)/1.05 Cinzel,serif;margin:0 0 6px}
h2{font:700 24px/1.1 Cinzel,serif;margin:26px 0 8px}h2 small{font:700 14px Nunito,sans-serif;color:var(--mute)}
.lead{color:var(--mute);margin:0 0 12px}
ol.flow{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:12px 16px 12px 34px;margin:0}
ol.flow li{margin:4px 0}
nav{display:flex;gap:6px;overflow-x:auto;padding:10px 0;position:sticky;top:0;background:var(--bg);z-index:2}
nav a{flex:none;color:var(--ink);text-decoration:none;border:2px solid var(--line);border-radius:999px;padding:8px 14px;font-weight:800;font-size:14px;min-height:40px}
.pr{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:10px 14px;margin:8px 0}
.ph{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ph span{color:var(--mute);font-size:13px;margin-right:auto}
.pr p{margin:6px 0 0;font-size:14px;color:var(--mute);overflow-wrap:anywhere}
button{font:800 14px Nunito,sans-serif;min-height:40px;padding:0 16px;border-radius:10px;border:0;background:var(--acc);color:#2a1d00;cursor:pointer}
button:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
button.ok{background:#3fae6a;color:#fff}
.sw{display:flex;flex-wrap:wrap;gap:10px;font-size:13px;color:var(--mute)}.sw span{display:flex;gap:5px;align-items:center}.sw i{width:16px;height:16px;border-radius:50%;border:1px solid var(--line)}
.note{background:var(--card);border:2px solid var(--line);border-left:6px solid var(--acc);border-radius:12px;padding:10px 14px;font-size:14px;margin-top:12px}
</style></head><body><div class="band">
<h1>Dreamina prompt kitapçığı</h1>
<p class="lead">Last Fantasy'nin özgün karakterleri için hazır prompt'lar. Model: <b>Image 5.0 Lite</b> (varsayılan), tutarlılık için varsa <b>5.0 Pro</b>, 4K için <b>4.5</b>.</p>
<ol class="flow">
<li>Önce <b>karakter sayfası</b> prompt'unu çalıştır, en iyi sonucu seç.</li>
<li>Onu <b>referans görsel</b> olarak yükle.</li>
<li>Diğer prompt'ların başına <code>same character as the reference image,</code> ekle.</li>
<li>Taslak 2K, final 3K/4K. Doğrudan yazan oranda üret.</li>
</ol>
<div class="note">Ücretsiz plan çıktıları filigranlı ve kişisel kullanım içindir; oyunda kullanma. Ücretli plana geçmeden önce Dreamina kullanım koşullarında "commercial use" bölümünü oku.</div>
<nav>${CHARS.map(c => `<a href="#${c.id}">${c.n}</a>`).join('')}<a href="#diger">Diğer</a><a href="#boss">Boss</a><a href="#sahne">Arka plan</a></nav>
${body}
</div>
<script>
{const P=${JSON.stringify(blocks)};
document.addEventListener('click',async e=>{const b=e.target.closest('button[data-i]');if(!b)return;
 try{await navigator.clipboard.writeText(P[+b.dataset.i]);b.textContent='Kopyalandı';b.classList.add('ok')}
 catch(err){const p=b.closest('.pr').querySelector('p');const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Seçildi, kopyala'}
 setTimeout(()=>{b.textContent='Kopyala';b.classList.remove('ok')},1800)});}
</script></body></html>`;
fs.writeFileSync(path.join(root, 'art/promptlar.html'), html);
console.log('md + html yazıldı,', blocks.length, 'prompt');
