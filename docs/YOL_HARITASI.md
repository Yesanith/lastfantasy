# Last Fantasy — Yol Haritası

Hedef: Granblue tarzı mekaniklerden ilham alan, özgün dünyası ve karakterleri olan bir
tarayıcı + mobil gacha RPG. Her faz sonunda **oynanabilir** bir sürüm olmalı.

## Faz 0 — Prototip ✔ (bitti)
- Tek dosyalık `index.html`: sıra tabanlı savaş, şarj/zincir, element çarkı, çağrılar,
  3 boss, kristalle çekiliş, takım düzenleme.

## Faz 1 — Sağlam temel (1–2 hafta)
Amaç: prototipi büyütülebilir bir projeye dönüştürmek.
- **Teknoloji:** Web'de kal → TypeScript + Vite + PixiJS (2D sahne, animasyon).
  Mobil için daha sonra Capacitor ile sarmalanır. (Alternatif: Godot — daha güçlü ama
  mevcut kodu baştan yazmak gerekir.)
- Oyun verisini koddan ayır: `data/units.json`, `bosses.json`, `summons.json`.
- Savaş motorunu arayüzden ayır (saf fonksiyonlar) → hasar formülü, şarj, zincir için
  birim testleri (Vitest).
- Kayıt sistemi: sürüm numaralı kayıt + taşıma (migration).
- Denge tablosu: karakter/boss sayıları tek bir tabloda; turda ortalama hasar simülasyonu.

## Faz 2 — Derin savaş sistemleri (3–4 hafta)
- **Durum efektleri:** zehir, yanma, sersemletme, saldırı/savunma ±, çok katmanlı buff kuralları.
- **Boss "Taşma/Kırılma" modu:** şarj göstergesi dolunca boss güçlenir; belirli hasarla kırılır.
- **Ana karakter + sınıf sistemi:** sınıf değiştirerek farklı yetenek seti (Savaşçı, Büyücü, Ozan...).
- **Silah ızgarası:** 10 silah yuvası, pasif yüzde bonuslar ("ateş saldırısı +%12" vb.).
- **Çağrı auraları:** ana çağrı pasif bonusu + arkadaş çağrısı.
- **Otomatik savaş / hızlı tekrar** (farm için).

## Faz 3 — Sanat hattı (Faz 2 ile paralel)
Ayrıntılar: [`ANIME_CIZIM.md`](ANIME_CIZIM.md)
- Stil rehberi: renk paleti, çizgi kalınlığı, oranlar (portre / tam boy / savaş chibi).
- Her karakter için: portre, tam boy splash, savaş sprite'ı, yetenek ikonları.
- Basit iskelet animasyonu (bekleme, saldırı, özel saldırı, hasar alma).
- Arayüz kiti: düğmeler, çerçeveler, nadirlik efektleri, çekiliş animasyonu.
- Ses: 3–4 müzik parçası + vuruş efektleri (telifsiz kütüphane veya ısmarlama).

## Faz 4 — İçerik (4–6 hafta)
- **Hikâye:** 3 ada × 5 bölüm, diyalog sistemi (portreli metin kutuları).
- 30 karakter (her elementten 5), 10 boss, 15 çağrı.
- Görev yapısı: günlük görevler, haftalık boss, ilk geçiş ödülleri.
- Malzeme ekonomisi: seviye atlatma, yıldız yükseltme, silah güçlendirme.

## Faz 5 — Çevrimiçi (4–8 hafta)
- **Sunucu:** hesap sistemi; çekiliş ve ödüller **sunucuda** hesaplanmalı (hile önleme).
  Öneri: Node.js/TypeScript + PostgreSQL, veya Supabase/Firebase ile hızlı başlangıç.
- **Raid:** birden fazla oyuncu aynı boss'un canını paylaşır (WebSocket), katkıya göre ödül.
- Etkinlik altyapısı: zamanlı bosslar, sınırlı çekiliş havuzları (veriyle yönetilen).

## Faz 6 — Yayın
- **Yasal:** çekiliş oranlarını açıkça göster; yaş sınırı; AB/Türkiye'de ganimet kutusu
  düzenlemelerini kontrol et; KVKK/GDPR uyumlu gizlilik politikası.
- Yapay zekâ ile üretilmiş görsel kullanılırsa mağazaların bildirim kurallarına uy
  (ör. Steam, oyuncuların gördüğü YZ içeriğini beyan etmeyi istiyor).
- Kapalı beta → denge düzeltmeleri → açık sürüm (web + Android, sonra iOS).

## Hemen sonraki adımlar (önerilen sıra)
1. Faz 1 proje yapısını kur (TS + Vite + PixiJS), mevcut savaşı taşı.
2. Savaş motoru testleri + denge simülasyonu.
3. Bir karakter için uçtan uca sanat denemesi (portre + sprite + animasyon).
4. Silah ızgarası ve sınıf sistemi.

## Kapsam uyarısı
Gacha RPG'ler en çok **içerik ve sanat** maliyetiyle büyür. Küçük bir ekip için öneri:
önce çevrimdışı, tek oyunculu ve satın alma içermeyen bir sürümü bitir; çevrimiçi ve
monetizasyonu ancak oyun eğlenceli olduğu kanıtlandıktan sonra ekle.
