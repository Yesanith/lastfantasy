# Dreamina Prompt Kitapçığı — Last Fantasy

Tüm karakterler bu projeye özgündür. Prompt'larda başka oyunların karakter adlarını veya gerçek sanatçı adlarını **kullanma**.
Bu dosya `tools/prompt_build.js` ile üretilir; düzenlemek için oradaki veriyi değiştir.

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
3. Tam boy, portre ve chibi prompt'larının başına şunu ekle: `same character as the reference image, `
4. Taslakları 2K'da üret; beğendiğini 3K/4K'da yeniden üret. Kırpmak yerine doğrudan hedef oranda üret.
5. Beyaz arka plan, oyuna almak için arka plan silmeyi kolaylaştırır (Dreamina'nın arka plan kaldırma aracı veya başka bir araç).

## Ortak stil cümlesi
```
painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus
```

## Lisans hatırlatması
Ücretsiz plan çıktıları filigranlı ve kişisel kullanım içindir: **oyunda kullanma**. Ücretli plana geçmeden önce
Dreamina kullanım koşullarındaki "commercial use" bölümünü oku. Steam gibi mağazalar oyuncuya görünen YZ içeriğinin
beyan edilmesini ister.

## Selin — Şövalye (Toprak)
Renkler: #4e322b saç, #c38e4c bronz, #3f6a46 yeşil, #7a2233 bordo

**1. Karakter sayfası (önce bu)** · oran 3:2
```
character design reference sheet, same character shown three times: front view, side view, back view, full body, neutral standing pose, consistent outfit and colors, orthographic, evenly spaced, a young woman knight, short dark chestnut bob hair with a single braid flowing behind, amber eyes, serious determined expression, bronze plate armor over a dark green padded gambeson, one large layered pauldron on her left shoulder with a small green gem, round bronze shield with a gold mountain emblem, short broad steel sword, burgundy cape with ochre lining, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**2. Tam boy illüstrasyon** · oran 3:4
```
full body illustration of a young woman knight, short dark chestnut bob hair with a single braid flowing behind, amber eyes, serious determined expression, bronze plate armor over a dark green padded gambeson, one large layered pauldron on her left shoulder with a small green gem, round bronze shield with a gold mountain emblem, short broad steel sword, burgundy cape with ochre lining, dynamic lunging pose, shield thrust forward, sword raised behind her ready to strike, cape billowing in the wind, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**3. Portre** · oran 1:1
```
bust portrait, three-quarter view, a young woman knight, short dark chestnut bob hair with a single braid flowing behind, amber eyes, serious determined expression, bronze plate armor over a dark green padded gambeson, one large layered pauldron on her left shoulder with a small green gem, round bronze shield with a gold mountain emblem, short broad steel sword, burgundy cape with ochre lining, looking at the viewer, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**4. Chibi savaş sprite'ı** · oran 1:1
```
chibi SD game battle sprite, 2.5 heads tall, full body, side three-quarter view facing left, idle battle stance, bold clean outline, simple two-tone shading, cute proportions, a young woman knight, short dark chestnut bob hair with a single braid flowing behind, amber eyes, serious determined expression, bronze plate armor over a dark green padded gambeson, one large layered pauldron on her left shoulder with a small green gem, round bronze shield with a gold mountain emblem, short broad steel sword, burgundy cape with ochre lining, plain pure white background, no scenery, no text, no watermark
```

## Kael — Kılıç ustası (Ateş)
Renkler: #c2412a kızıl saç, #8f2219 tunik, #ffc94a eşarp

**1. Karakter sayfası (önce bu)** · oran 3:2
```
character design reference sheet, same character shown three times: front view, side view, back view, full body, neutral standing pose, consistent outfit and colors, orthographic, evenly spaced, a young man swordsman, spiky crimson red hair, orange-amber eyes, small bandage on his cheek, confident grin, dark red tunic, long yellow scarf, single steel pauldron on his right shoulder, leather belts, longsword with a gold crossguard, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**2. Tam boy illüstrasyon** · oran 3:4
```
full body illustration of a young man swordsman, spiky crimson red hair, orange-amber eyes, small bandage on his cheek, confident grin, dark red tunic, long yellow scarf, single steel pauldron on his right shoulder, leather belts, longsword with a gold crossguard, charging forward mid-swing, flames trailing from the blade, scarf whipping in the wind, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**3. Portre** · oran 1:1
```
bust portrait, three-quarter view, a young man swordsman, spiky crimson red hair, orange-amber eyes, small bandage on his cheek, confident grin, dark red tunic, long yellow scarf, single steel pauldron on his right shoulder, leather belts, longsword with a gold crossguard, looking at the viewer, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**4. Chibi savaş sprite'ı** · oran 1:1
```
chibi SD game battle sprite, 2.5 heads tall, full body, side three-quarter view facing left, idle battle stance, bold clean outline, simple two-tone shading, cute proportions, a young man swordsman, spiky crimson red hair, orange-amber eyes, small bandage on his cheek, confident grin, dark red tunic, long yellow scarf, single steel pauldron on his right shoulder, leather belts, longsword with a gold crossguard, plain pure white background, no scenery, no text, no watermark
```

## Mira — Şifacı rahibe (Su)
Renkler: #f4f9ff gümüş saç, #2f8de5 mavi, #f2c14e altın

**1. Karakter sayfası (önce bu)** · oran 3:2
```
character design reference sheet, same character shown three times: front view, side view, back view, full body, neutral standing pose, consistent outfit and colors, orthographic, evenly spaced, a gentle young woman priestess, very long straight silver hair with a pale blue tint, deep blue eyes, soft kind smile, shell-shaped hairpin with a pearl, flowing white robe with blue trim, gold clasp with a blue gem at the collar, wooden staff topped with a floating water orb, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**2. Tam boy illüstrasyon** · oran 3:4
```
full body illustration of a gentle young woman priestess, very long straight silver hair with a pale blue tint, deep blue eyes, soft kind smile, shell-shaped hairpin with a pearl, flowing white robe with blue trim, gold clasp with a blue gem at the collar, wooden staff topped with a floating water orb, casting a healing spell, staff raised, ribbons of water spiraling around her, hair and robe floating gently, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**3. Portre** · oran 1:1
```
bust portrait, three-quarter view, a gentle young woman priestess, very long straight silver hair with a pale blue tint, deep blue eyes, soft kind smile, shell-shaped hairpin with a pearl, flowing white robe with blue trim, gold clasp with a blue gem at the collar, wooden staff topped with a floating water orb, looking at the viewer, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**4. Chibi savaş sprite'ı** · oran 1:1
```
chibi SD game battle sprite, 2.5 heads tall, full body, side three-quarter view facing left, idle battle stance, bold clean outline, simple two-tone shading, cute proportions, a gentle young woman priestess, very long straight silver hair with a pale blue tint, deep blue eyes, soft kind smile, shell-shaped hairpin with a pearl, flowing white robe with blue trim, gold clasp with a blue gem at the collar, wooden staff topped with a floating water orb, plain pure white background, no scenery, no text, no watermark
```

## Lyra — Okçu gezgin (Rüzgar)
Renkler: #a6e27a yeşil saç, #2f8a52 tunik, #7a5230 deri

**1. Karakter sayfası (önce bu)** · oran 3:2
```
character design reference sheet, same character shown three times: front view, side view, back view, full body, neutral standing pose, consistent outfit and colors, orthographic, evenly spaced, a cheerful young woman archer, light green hair in a high ponytail, bright green eyes, playful wink, leaf-shaped hair ornament, green hooded tunic, brown leather chest strap, quiver of white-fletched arrows, elegant recurve bow, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**2. Tam boy illüstrasyon** · oran 3:4
```
full body illustration of a cheerful young woman archer, light green hair in a high ponytail, bright green eyes, playful wink, leaf-shaped hair ornament, green hooded tunic, brown leather chest strap, quiver of white-fletched arrows, elegant recurve bow, leaping in mid-air while drawing her bow, wind swirling with leaves around her, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**3. Portre** · oran 1:1
```
bust portrait, three-quarter view, a cheerful young woman archer, light green hair in a high ponytail, bright green eyes, playful wink, leaf-shaped hair ornament, green hooded tunic, brown leather chest strap, quiver of white-fletched arrows, elegant recurve bow, looking at the viewer, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**4. Chibi savaş sprite'ı** · oran 1:1
```
chibi SD game battle sprite, 2.5 heads tall, full body, side three-quarter view facing left, idle battle stance, bold clean outline, simple two-tone shading, cute proportions, a cheerful young woman archer, light green hair in a high ponytail, bright green eyes, playful wink, leaf-shaped hair ornament, green hooded tunic, brown leather chest strap, quiver of white-fletched arrows, elegant recurve bow, plain pure white background, no scenery, no text, no watermark
```

## Vex — Tırpanlı paralı asker (Karanlık)
Renkler: #5b4280 mor-siyah saç, #1c1626 palto, #ff3d52 kırmızı göz

**1. Karakter sayfası (önce bu)** · oran 3:2
```
character design reference sheet, same character shown three times: front view, side view, back view, full body, neutral standing pose, consistent outfit and colors, orthographic, evenly spaced, a sly young man mercenary, messy dark purple-black hair with long bangs covering his right eye, crimson red eyes, small purple diamond mark under his left eye, smirk, high-collared long black coat with purple lining, silver chain across the chest, huge curved scythe, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**2. Tam boy illüstrasyon** · oran 3:4
```
full body illustration of a sly young man mercenary, messy dark purple-black hair with long bangs covering his right eye, crimson red eyes, small purple diamond mark under his left eye, smirk, high-collared long black coat with purple lining, silver chain across the chest, huge curved scythe, standing with the scythe resting on his shoulder, coat flaring, faint dark mist at his feet, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**3. Portre** · oran 1:1
```
bust portrait, three-quarter view, a sly young man mercenary, messy dark purple-black hair with long bangs covering his right eye, crimson red eyes, small purple diamond mark under his left eye, smirk, high-collared long black coat with purple lining, silver chain across the chest, huge curved scythe, looking at the viewer, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**4. Chibi savaş sprite'ı** · oran 1:1
```
chibi SD game battle sprite, 2.5 heads tall, full body, side three-quarter view facing left, idle battle stance, bold clean outline, simple two-tone shading, cute proportions, a sly young man mercenary, messy dark purple-black hair with long bangs covering his right eye, crimson red eyes, small purple diamond mark under his left eye, smirk, high-collared long black coat with purple lining, silver chain across the chest, huge curved scythe, plain pure white background, no scenery, no text, no watermark
```

## Diğer karakterler (tam boy)
**Bora** (Ateş) · oran 3:4
```
full body illustration of a burly cheerful young man, short dark brown hair, warm brown eyes, sleeveless red tunic, heavy two-handed axe with glowing ember edge, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Deniz** (Su) · oran 3:4
```
full body illustration of a calm young man spearman, navy blue wavy hair, teal eyes, light blue-and-white scale armor, long spear with a wave-shaped blade, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Dorn** (Toprak) · oran 3:4
```
full body illustration of a tall stoic man guardian, short brown hair and stubble, heavy earth-brown plate armor, huge tower shield carved with mountain patterns, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Kaya** (Toprak) · oran 3:4
```
full body illustration of a sturdy young woman, dark grey short hair tied back, rugged brown leather armor, stone-headed war axe, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Esin** (Rüzgar) · oran 3:4
```
full body illustration of a quick young woman rogue, dark green bob hair, light green scarf, short leaf-green tunic, twin curved daggers, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Seren** (Işık) · oran 3:4
```
full body illustration of a noble young woman lancer, long pale golden hair, gold eyes, white and gold armor with wing motifs, radiant long lance, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Nur** (Işık) · oran 3:4
```
full body illustration of a shy young girl mage, soft blonde hair with a small halo-shaped circlet, cream-colored robe, short staff with a glowing star, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

**Gece** (Karanlık) · oran 3:4
```
full body illustration of a quiet young woman assassin, black hair in a low ponytail, violet eyes, dark navy bodysuit with a short cloak, shadowy dagger, confident heroic pose, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus, plain pure white background, no scenery, no text, no watermark
```

## Boss'lar · oran 4:3
**Kül Ejderi**
```
a colossal ash dragon with cracked obsidian scales and glowing magma veins, smoke pouring from its jaws, perched on a burning floating island, epic boss monster design, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus
```

**Fırtına Leviathan**
```
an enormous sky serpent of storm clouds and emerald scales, lightning crackling along its fins, coiling through a thunderstorm above floating islands, epic boss monster design, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus
```

**Gölge Kolossu**
```
a towering colossus made of dark stone and living shadow, one huge glowing red eye, ancient runes on its armor, standing in a ruined temple in the clouds, epic boss monster design, painterly anime fantasy RPG illustration, soft cel shading blended with painted gradients, clean confident lineart, warm key light from upper left, cool sky-blue rim light, rich but limited color palette, highly detailed ornate costume, sharp focus
```

## Arka planlar · oran 16:9
**Gökyüzü adaları**
```
wide panoramic view of floating sky islands with waterfalls pouring into clouds, a wooden airship sailing between them, bright morning sunlight, painterly fantasy landscape, no characters
```

**Savaş arka planı**
```
side-view battle background, grassy cliff edge of a floating island, deep blue sky with soft clouds, distant islands, flat empty ground area in the lower third for characters, painterly, no characters
```

**Çekiliş ekranı**
```
magical summoning circle glowing gold on a stone floor, beams of light rising into a night sky full of stars, empty center, painterly fantasy, no characters
```

## Kaynaklar
- Seedream 5.0 kullanım rehberi (Dreamina): https://dreamina.capcut.com/resource/how-to-use-seedream-5-0
- Seedream 5.0 Pro vs Lite (Dreamina): https://dreamina.capcut.com/seedream/seedream-5-0-pro-vs-seedream-5-0-lite
- Tutarlı karakter (Dreamina): https://dreamina.capcut.com/ai-video/consistent-character-ai
- Dreamina anime üretici: https://dreamina.capcut.com/create/ai-anime-generator
- Seedream 5 vs 4.5 karşılaştırması: https://www.imagine.art/blogs/Seedream-5-vs-4-5
- Seedream 5 Lite vs 4.5: https://blog.picassoia.com/seedream-5-lite-vs-seedream-45-what-changed
- Seedream 5.0 (Artlist): https://artlist.io/ai/models/seedream-5-0
