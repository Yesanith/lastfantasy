# Granblue Fantasy — Mekanik Araştırması

Granblue Fantasy (Cygames, 2014), mobil/tarayıcı tabanlı bir **gacha RPG**'dir. Gökyüzündeki
yüzen adalar arasında bir hava gemisiyle dolaşan bir ekibi konu alır. Aşağıda, kendi oyunumuzda
ilham alabileceğimiz **tür mekanikleri** özetlenmiştir (isim, karakter, sanat ve müzik değil;
sadece oynanış fikirleri).

## 1. Sıra tabanlı "kuyruk" savaşı
- Takım 4 aktif karakter + yedekler. Her turda oyuncu **istediği kadar yetenek** kullanır
  (yetenekler bedava ama bekleme süresi — cooldown — vardır), sonra **Saldır** tuşuna basar.
- Saldırıya basınca tüm takım sırayla vurur, ardından düşman cevap verir.
- Normal saldırıda **çift / üçlü vuruş (DA/TA)** şansı vardır; çoklu vuruş daha fazla hasar
  ve daha fazla şarj demektir.

## 2. Şarj barı ve Şarj Saldırısı (Charge Attack)
- Her karakterin 0–100% arası bir şarj barı var. Normal saldırılar barı doldurur.
- %100'de karakter normal saldırı yerine güçlü bir **özel saldırı** yapar; bu, diğer takım
  üyelerine de biraz şarj verir.
- Aynı turda birden fazla özel saldırı yapılırsa **zincir patlaması (Chain Burst)** ile
  ekstra hasar çıkar → takımın şarjlarını senkronize etmek önemli bir strateji.

## 3. Element çarkı
- Ateş > Rüzgar > Toprak > Su > Ateş, Işık ↔ Karanlık birbirine üstün.
- Avantajlı elementle vurmak ~1.5x hasar, dezavantajlı ~0.75x. Oyuncular **her element için
  ayrı takım** kurar → koleksiyonun derinliği buradan gelir.

## 4. Çağrılar (Summons)
- Takıma eklenen yaratıklar; savaşta bekleme süreli güçlü bir etki (hasar + buff) verir.
- Ayrıca pasif "aura" bonusları (ör. ateş karakterlerine +%X saldırı) takım kurulumunun
  temelidir.

## 5. Boss tasarımı
- Boss'ların kendi şarj göstergesi (elmaslar) vardır; dolunca büyük bir özel saldırı yapar.
- Can eşiklerinde (%75, %50, %25) senaryolu özel hareketler ve "öfke" modları.
- Oyuncu bunu buff/debuff, kalkan ve iyileştirme zamanlamasıyla yönetir.

## 6. Gacha + gelişim döngüsü
- Oyun içi kristallerle tekli/10'lu çekiliş; R / SR / SSR nadirlik.
- Kopyalar karakteri "uncap" ederek güçlendirir.
- Döngü: **çek → elemente göre takım kur → boss kes → kaynak kazan → tekrar**.

## 7. Diğer önemli sistemler (prototipte henüz yok)
- Çok oyunculu "raid"ler (birçok oyuncu aynı boss'a vurur).
- Silah ızgarası (weapon grid) ile pasif bonus yığma.
- Sınıf (job) sistemi olan ana karakter.
- Hikâye bölümleri ve etkinlikler.

## Bizim prototipte uygulananlar (`index.html`)
| Mekanik | Durum |
|---|---|
| Yetenek kuyruğu + Saldır tuşu | ✔ |
| Çift/üçlü vuruş | ✔ |
| Şarj barı, özel saldırı, zincir patlaması | ✔ |
| 6 elementli çark | ✔ |
| Bekleme süreli çağrılar | ✔ |
| Boss şarj elmasları + can eşiği öfke modu | ✔ |
| Kristalle çekiliş (R/SR/SSR), kopya = güç artışı | ✔ |
| 4 kişilik takım düzenleme, 3 farklı elementte boss | ✔ |
| Raid, silah ızgarası, sınıflar, hikâye | ✗ (sonraki adımlar) |

Tüm karakterler, isimler ve çizimler bu proje için özgündür.
