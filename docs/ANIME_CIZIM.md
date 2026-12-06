# Anime Tarzı Çizimleri Nasıl Üretiriz?

Bir gacha RPG için her karakterin şu varlıklara ihtiyacı var:

| Varlık | Kullanım | Not |
|---|---|---|
| Portre (göğüs üstü) | Diyalog, kartlar | 512–1024 px |
| Tam boy splash | Çekiliş ekranı, karakter sayfası | 2048 px+, en pahalı parça |
| Savaş sprite'ı (chibi) | Savaş sahnesi | Animasyonlu, şeffaf arka plan |
| Yetenek ikonları | Arayüz | 128 px, 2–4 adet |
| Karakter sayfası (ön/yan/arka) | Tutarlılık referansı | Tüm diğer çizimlerin kaynağı |

Üç ana yol var:

## Yol A — Sanatçıya ısmarlamak (commission)
- **Nereden:** VGen, Skeb, ArtStation, Twitter/X ve Bluesky'daki "commissions open"
  ilanları, Türk sanatçılar için Instagram/Behance.
- **Örnek fiyatlar** (sanatçıya göre çok değişir, güncel piyasa ortalaması değil):
  - Büst/eskiz: ~15–50 $
  - Yarım boy: ~25–90 $
  - Tam boy: ~50–100 $, splash çizimler ~180–200 $
  - Ticari/oyun kullanımı çoğu zaman **ekstra ücretli** (bazen fiyatın 2 katı).
- **Dikkat:**
  - Lisansı **yazılı** al: "oyunda ticari kullanım, tanıtım, ürün (merch)" ayrı ayrı belirtilsin.
  - Skeb tarzı işler çoğunlukla kişisel kullanım içindir ve revizyon hakkı yoktur → oyun için uygun değil.
  - Oyun varlıkları (sprite, CG) yaptığını açıkça belirten sanatçıları seç.
- **Artı:** En yüksek kalite, telif durumu net, hiçbir platformda sorun çıkmaz.
- **Eksi:** 30 karakter × (splash + portre + sprite) kolayca binlerce dolar tutar.

## Yol B — Yapay zekâ ile üretmek
### Araçlar (yerel, açık modeller)
- **Arayüz:** ComfyUI (düğümlü, tekrarlanabilir iş akışları) veya Forge/A1111.
- **Anime modelleri (SDXL tabanlı):**
  - *Illustrious XL* — karakter LoRA'sı eğitmek için en yaygın temel model.
  - *NoobAI-XL* — Illustrious üzerine kurulu, Danbooru etiketleriyle çok hassas kontrol.
  - *Animagine XL 4.0* — sade, iyi bilinen alternatif.
- **Donanım:** En az ~8 GB VRAM, rahat çalışma için 12 GB+. Yoksa saatlik bulut GPU kiralanabilir.

### Tutarlılık hattı (aynı karakteri her seferinde aynı çizmek)
1. **Tasarım:** Karakterin yazılı tarifini çıkar (saç, göz, kıyafet, silah, renk kodları).
2. **Referans sayfası:** Ön/yan/arka görünümü üret, en iyisini seç, elle düzelt.
3. **LoRA eğit:** 20–40 temiz görselle karakter LoRA'sı (kohya_ss veya OneTrainer).
   Bundan sonra karakter her pozda tanınır kalır.
4. **ControlNet / poz:** OpenPose veya çizgi taslağıyla pozu kontrol et; splash'lerde kompozisyon senin elinde olsun.
5. **Inpainting:** Eller, silah, aksesuar gibi hatalı bölgeleri tek tek düzelt.
6. **Son işlem:** Arka planı kaldır (ör. rembg), büyüt (upscale), renkleri stil paletine çek.
7. **Elle rötuş:** Krita (ücretsiz) veya Clip Studio Paint ile çizgileri ve detayları düzelt.

### Hukuki ve etik riskler — önemli
- **Model lisansı:** Bazı açık anime modelleri araştırma odaklı veya ticari kullanımı
  kısıtlayan lisanslarla yayımlanıyor. Kullanmadan önce **modelin kendi lisans sayfasını**
  oku; blog yazılarına güvenme.
- **Telif:** ABD'de saf YZ çıktısı telif korumasına giremiyor; yalnızca insan eliyle yapılan
  kısımlar korunuyor. Yani rakip biri YZ görsellerini kopyalarsa elin zayıf olabilir.
- **Mağaza kuralları:** Steam, oyuncuların gördüğü YZ içeriğinin beyan edilmesini istiyor ve
  telif sorumluluğunu geliştiriciye yüklüyor. Mobil mağazaların kurallarını da kontrol et.
- **Yapma:** Prompt'a gerçek sanatçı isimleri ya da başka oyunların karakter/stil adlarını
  yazma. Hem etik değil hem de hukuki risk yaratır.
- **Topluluk algısı:** Gacha oyuncuları YZ sanatına karşı oldukça hassas; bu bir pazarlama riskidir.

## Yol C — Karma (önerilen)
1. **Şimdi (prototip):** Mevcut SVG çizimler veya YZ ile hızlı **yer tutucu** görseller.
   Amaç oynanışı test etmek, sanata para harcamamak.
2. **Stil belirleme:** Bir sanatçıdan 2–3 karakterlik **stil rehberi + karakter sayfası** ısmarla.
   Oyunun görsel kimliği tamamen sana ait ve net bir şekilde lisanslı olur.
3. **Ölçekleme:** Splash ve portreleri sanatçılardan al. Chibi sprite, ikon, arka plan gibi
   tekrar eden işleri ya sanatçıyla anlaşarak paketle ya da (lisansı uygun modelle) YZ +
   elle rötuşla üret ve beyan et.

## Animasyon
- **Spine** (ücretli, sektör standardı) veya **DragonBones** (ücretsiz): iskelet animasyonu,
  PixiJS ile doğrudan çalışır. Çizimin parçalara (kol, gövde, saç) ayrılmış olması gerekir;
  sanatçıya bunu baştan söyle.
- **Live2D:** Hareketli portreler (göz kırpma, nefes alma) için; çekiliş ve diyalog
  ekranlarında çok etkili ama karakter başına maliyeti yüksek.
- **Kare kare sprite sayfası:** Piksel sanat tercih edilirse en basit yöntem.

## Önerilen ilk deney
Tek bir karakter (ör. Kael) için uçtan uca dene: tasarım tarifi → referans sayfası →
portre + chibi sprite → DragonBones ile 4 animasyon → oyuna yerleştir. Böylece hattın
gerçek maliyetini ve süresini ölçersin.

## Kaynaklar
- Illustrious makalesi: https://arxiv.org/html/2409.19946v1
- NoobAI-XL model kartı: https://huggingface.co/Laxhar/noobai-XL-1.0
- Anime checkpoint karşılaştırması (2026): https://insiderllm.com/guides/best-anime-stylized-checkpoints-local-image-generation/
- Illustrious fine-tune karşılaştırması: https://techtactician.com/best-illustrious-xl-sdxl-anime-model-fine-tunes-comparison/
- Steam YZ bildirimi (Ocak 2026): https://www.techpowerup.com/345302/steam-ai-disclosure-gets-clarification-for-ai-in-dev-tools
- Steam YZ formu güncellemesi: https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/
- YZ oyun içeriği ve telif riski (2026): https://gamegrowthadvisor.com/blog/2026-10-06-ai-generated-game-content-copyright-disclosure-risk-2026/
- Örnek commission şartları: https://vgen.co/RainedInk/service/full-body-live2d-art/88cc6d48-f41d-4e2e-ac56-682cd0f87ee5
