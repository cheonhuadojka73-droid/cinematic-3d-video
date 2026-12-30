# Galeri

Repodaki bütün örnekler. [English](gallery.md) · [README'ye dön](../README.tr.md)

Her örnek için iki yol var:

- **Claude'dan iste:** isteği kopyala, kendine göre değiştir. Claude sana yeni bir video yapar, buradakinin aynısını değil: bu örnekler adım
  adım elden geçirildi.
- **Örnekten başla:** komut, sahneyi `my-video` adlı yeni bir klasöre kopyalar ve önizleme ile render komutlarını yazar. Skill gerekmez,
  [Hızlı başlangıç](../README.tr.md#hızlı-başlangıç) bölümündeki araçlar yeter. Metni ve renkleri `index.html` dosyasında değiştir.

## Lansman filmi

<a href="../examples/pulse"><img src="../examples/pulse/preview.webp" width="640" alt="Lansman filmi"></a>

[`pulse`](../examples/pulse), 12 sn. Kesmeli beş çekim: canlı paneller, bir uyarı ve yanan bir logo. Yapan: [@250541024](https://github.com/250541024).

> API izleme aracım PULSE için 12 saniyelik lansman filmi: canlı paneller, aniden yükselen bir gecikme, sonra logo.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example pulse
```

## Denizde gün batımı

<a href="../examples/golden-hour"><img src="../examples/golden-hour/preview.webp" width="480" alt="Denizde gün batımı"></a>

[`golden-hour`](../examples/golden-hour), 8 sn. Gün batımında bir yelkenli. Gökyüzü ve su shader ile çizilir, köşe karartması ve film greni var.

> Gün batımında küçük bir yelkenlinin 8 saniyelik sıcak ve sakin görüntüsü, başlık: "Eve giden uzun yol".

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example golden-hour
```

## Ürün tanıtımı

<a href="../examples/product-turntable"><img src="../examples/product-turntable/preview.webp" width="480" alt="Ürün tanıtımı"></a>

[`product-turntable`](../examples/product-turntable), 5 sn. Cam bir parfüm şişesi, adı kameraya bakana kadar döner.

> NOCTIS adlı amber renkli bir parfüm şişesinin, parlak koyu zeminde 6 saniyelik dönen ürün tanıtımı.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example product-turntable
```

## Dikey reklam

<a href="../examples/vertical-social"><img src="../examples/vertical-social/preview.webp" width="280" alt="Dikey reklam"></a>

[`vertical-social`](../examples/vertical-social), 7 sn, 9:16. Sert kesmeli üç çekim: ürün düşer, indirim, satın alma çağrısı.

> Aurora adlı çelik mataram için 7 saniyelik dikey reklam: matara düşsün, üç renk ve %30 indirim görünsün, "Hemen al" ile bitsin.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example vertical-social
```

## Uygulama tanıtımı

<a href="../examples/app-promo"><img src="../examples/app-promo/preview.webp" width="480" alt="Uygulama tanıtımı"></a>

[`app-promo`](../examples/app-promo), 11 sn. Uygulamanın ekran görüntüleri 3D bir telefonda, her ekrana bir cümle.

> Bu üç ekran görüntüsünden uygulamam için 11 saniyelik bir tanıtım, her birine kısa bir cümle.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example app-promo
```

## Podcast klibi

<a href="../examples/podcast-clip"><img src="../examples/podcast-clip/preview.webp" width="280" alt="Podcast klibi"></a>

[`podcast-clip`](../examples/podcast-clip), 9:16. Bir mikrofon, sesi izleyen bir dalga ve SRT dosyasından altyazılar. Kaydını `--audio` ile ver.

> `bolum.mp3` kaydından, altyazıları `bolum.srt` dosyasından gelen ve dalgası sesi izleyen dikey bir klip.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example podcast-clip
```

## Başlık açılışı

<a href="../examples/title-reveal"><img src="../examples/title-reveal/preview.webp" width="480" alt="Başlık açılışı"></a>

[`title-reveal`](../examples/title-reveal), 5 sn. Altın bir amblem dönerek gelir, altında isim belirir.

> AURORA için 5 saniyelik logo açılışı: altın bir amblem dönerek gelsin, kıvılcımlar uçsun, isim belirsin.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example title-reveal
```

## 3D başlık

<a href="../examples/3d-title"><img src="../examples/3d-title/preview.webp" width="480" alt="3D başlık"></a>

[`3d-title`](../examples/3d-title), 6 sn. Küçük küpler uçarak gelir ve kelimeleri oluşturur.

> Uçarak gelen küçük küplerden oluşan, "İKİNCİ SEZON" yazan 3D bir başlık.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example 3d-title
```

## Kinetik tipografi

<a href="../examples/kinetic-type"><img src="../examples/kinetic-type/preview.webp" width="480" alt="Kinetik tipografi"></a>

[`kinetic-type`](../examples/kinetic-type), 9 sn. Harf harf kurulan kelimeler, her kare oranında.

> "Fikirler harekete geçiyor" cümlesi için siyah üstüne beyaz ve sarı kinetik tipografi.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example kinetic-type
```

## Veri animasyonu

<a href="../examples/data-bars"><img src="../examples/data-bars/preview.webp" width="480" alt="Veri animasyonu"></a>

[`data-bars`](../examples/data-bars), 7 sn. 3D çubuklar büyür, sayılar onlarla birlikte artar.

> Yıllık gelirimizi büyüyen 3D çubuklarla göster: 2022-2026 arası 12, 19, 31, 48 ve 74 milyon.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example data-bars
```

## Kamera turu

<a href="../examples/fly-through"><img src="../examples/fly-through/preview.webp" width="480" alt="Kamera turu"></a>

[`fly-through`](../examples/fly-through), 5 sn. Kamera neon kapıların içinden geçer.

> Karanlık bir neon tünelde, hareket bulanıklığı olan 10 saniyelik kamera turu.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example fly-through
```

## Müzik görseli

<a href="../examples/audio-reactive"><img src="../examples/audio-reactive/preview.webp" width="480" alt="Müzikle hareket eden parlak halkalar ve çubuklar"></a>

[`audio-reactive`](../examples/audio-reactive), 5 sn. Müzikle birlikte atan bir sahne. Kendi parçanı `--audio muzik.mp3` ile ver. Sesli hâli:

https://github.com/user-attachments/assets/5769cc4d-3739-4275-9a2f-41fe842dbbde

> `muzik.mp3` ile birlikte atan soyut bir döngü, Instagram için kare format.

```bash
npx --allow-git=root github:cumalibilgic/cinematic-3d-video --init my-video --example audio-reactive
```

## Seninki

Bu skill ile bir video yaptıysan [bir issue aç](https://github.com/cumalibilgic/cinematic-3d-video/issues/new?template=video.yml), README'ye eklenebilir.
