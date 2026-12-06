# Granblue Fantasy Asset Yapısı — İnceleme ve Bizim İçin Dersler

> Amaç: GBF'nin görsel varlıklarını **nasıl organize ettiğini** öğrenip kendi üretim hattımızı
> planlamak. GBF'nin çizimlerini, sprite'larını veya dosyalarını projeye **koymuyoruz**;
> hepsi Cygames'in telifli malıdır. Bu belge yalnızca yapı ve yöntem analizidir.
>
> Kaynak notu: Cygames bunları resmî olarak belgelemiyor. Bilgiler topluluk kaynaklarından
> (gbf.wiki, açık kaynak animasyon oynatıcı GBFAP vb.) ve genel bilgiden derlendi.
> Ayrıntılar oyun güncellemeleriyle değişmiş olabilir. ⚠ işaretli maddeler doğrulanmadı.

## 1. Bir karakterin görsel paketi

GBF'de her karakter, tek bir **büyük illüstrasyondan** türetilen birçok kırpılmış görsel ve
ayrı bir **savaş (chibi) animasyonu** paketinden oluşur.

| Tür | GBF'de kullanıldığı yer | Not |
|---|---|---|
| **Zoom (tam illüstrasyon)** | Karakter detayı, çekiliş sonucu | Asıl sanat eseri; diğer birçok görsel bundan kırpılır |
| **Dikey portre** | Savaşta alt kısımdaki takım kartları | Uzun/dar kırpım; can ve şarj barının arkasında durur |
| **Geniş küçük resim** | Takım ve liste ekranları | Yatay kırpım |
| **Kare ikon** | Envanter, küçük listeler | Sadece yüz |
| **Görev / raid / ana sayfa görselleri** | Menü ve görev ekranları | Farklı oranlarda kırpımlar ⚠ |
| **Chibi (SD) sprite** | Savaş sahnesi | Animasyonlu, ~2–3 kafa boyu |

Topluluğun yazdığı bir indirme aracı karakter görsellerini şu kategorilere ayırıyor:
*zoom, chibi, party, raid, mini, detail, quest, spritesheet*. Bu da yaklaşık **8 görsel türü** demek.

**Varyantlar:** Her karakterin yükseltme seviyesine göre farklı çizimleri var. Örnek ID
biçimi `3040158000_01`: ilk rakam (3) türü, yani karakteri belirtiyor, sondaki `_01`/`_02`/`_03`
ise varyantı. Bunlara ek olarak kıyafetler (skin) var. Kıyafet hem portreyi hem savaş
sprite'ını hem de özel saldırı animasyonunu değiştiriyor.

## 2. Savaş animasyonları

- Her animasyon üç dosyadan oluşuyor: **manifest** (sprite sheet içindeki parçaların
  koordinatları), **sprite sheet görselleri** ve **CreateJS dosyası** (animasyon mantığı).
  Bu yapı Flash döneminden kalma bir iskelet/parça animasyonu.
- Bir sprite sheet yüklenemezse animasyon yine oynuyor, sadece o parça görünmüyor.
  Demek ki karakter tek bir resim değil, **ayrı parçalardan kurulu**.
- Karakter başına tipik durumlar ⚠: bekleme, normal saldırı (tekli, çift ve üçlü vuruş
  ayrı), yetenek kullanma, hasar alma, düşme, zafer pozu, ayrıca **özel saldırı (ougi)**
  için ayrı ve sinematik bir animasyon.
- Efektler ayrı paketlerde tutuluyor: vuruş efekti, yetenek efektleri, çağrı animasyonları.
- **Paylaşım:** Bazı kıyafetler ve karakterler başka bir versiyonun özel saldırı ya da
  saldırı efektini ödünç alıyor. Bu, maliyeti düşürmenin önemli bir yolu.
- Bütün arşiv çok büyük: açık kaynak oynatıcı tüm animasyonlar için 30–40 GB yer istiyor.

## 3. Stil gözlemleri

- **Ana sanat:** Hideo Minaba'nın tasarımları. Sert cel-shading yerine yumuşak, **resimsi**
  (painterly) bir boyama var. Ayrıntılı ve katmanlı fantastik kıyafetler, aksesuarlar ve
  silahlar öne çıkıyor. Minaba sabit bir stili olmadığını, her projeye sıfırdan başladığını
  söylüyor.
- **Relink** yönetmeni stili "ne fotogerçekçi ne de cel-shading" diye tanımlıyor.
- **Chibi sprite'lar** ana sanattan çok farklı: sade, okunaklı, büyük kafalı. Küçük ekranda
  bile siluetten hangi karakter olduğu anlaşılıyor.
- **Arayüz:** süslü altın çerçeveler, nadirliğe göre renkli kenarlar, element ikonları.

## 4. Bizim için dersler → Last Fantasy asset planı

| GBF yöntemi | Bizim karşılığımız |
|---|---|
| Tek illüstrasyondan çok sayıda kırpım | Her karakter için **1 tam illüstrasyon** + JSON'da odak noktası koordinatları. Kırpımları kod üretir (portre, kart, ikon) → 5–6 görsel yerine 1 çizim |
| CreateJS parça animasyonu | **Spine** veya **DragonBones** iskelet animasyonu (PixiJS'te doğrudan çalışır). Karakterler baştan parçalara ayrılarak çizilir |
| Durum seti | `bekle`, `saldır_1/2/3`, `yetenek`, `hasar`, `düş`, `zafer`, `ozel_saldiri` → 9 animasyon |
| Efekt paylaşımı | Element başına ortak vuruş ve yetenek efektleri; karakterlerin çoğu bunları kullanır, yalnızca SSR'lere özel efekt |
| Yükseltme varyantları | İlk sürümde yok. Daha sonra sadece SSR'lere ikinci illüstrasyon |
| Ayrı chibi stili | SVG portrelerimiz zaten sade; savaş sprite'ları aynı stilde, büyük kafalı |

**Önerilen klasör yapısı:**
```
assets/
  chars/<id>/full.png        # tam illüstrasyon (veya .svg)
  chars/<id>/rig/            # Spine/DragonBones dosyaları
  chars/<id>/meta.json       # odak noktaları, renk paleti, animasyon listesi
  fx/<element>/hit.*  skill.*  # paylaşılan efektler
  bosses/<id>/  summons/<id>/  ui/
```

**Karakter başına asgari liste (ilk sürüm):** 1 tam illüstrasyon, 1 parçalı savaş
rig'i, 9 animasyon ve 2 yetenek ikonu. Kırpımlar otomatik üretilir.

## Kaynaklar
- GBF Animation Player (açık kaynak): https://github.com/MizaGBF/GBFAP
- gbf.wiki Frontend Breakdown: https://gbf.wiki/User:Mizako/Frontend_Breakdown
- gbf.wiki Outfits: https://gbf.wiki/Outfits
- Görsel kategorileri (topluluk indirme aracı): https://github.com/Emad88/gbf-downloader
- Sanat yönetmeni röportajı: https://granbluefantasy.com/en/interview/person_1/
- Relink stil röportajı: https://www.creativebloq.com/features/granblue-fantasy-relink-yasuyuki-kaji-interview
