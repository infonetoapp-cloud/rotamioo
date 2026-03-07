# Rotamio Image Pipeline

## Karar

- Görseller database'e yazılmaz.
- Pexels API canlı sayfa render'ında çağrılmaz.
- Görseller bir kez indirilir ve `public/images/cities` altında saklanır.
- Her dosya için kaynak metadata'sı `public/images/cities/manifest.json` içinde tutulur.

## Neden

- Daha hızlı sayfa yüklemesi
- Dış API bağımlılığının azalması
- Kırık uzak URL riskinin ortadan kalkması
- Daha temiz lisans ve kaynak takibi

## Kullanım

`.env.local` içine:

```env
PEXELS_API_KEY=...
NEXT_PUBLIC_ASSET_BASE_URL=
```

Tüm şehirleri çek:

```bash
npm run assets:sync:cities
```

Sadece belirli şehirleri çek:

```bash
npm run assets:sync:cities -- --cities=paris,rome,istanbul
```

Variant sayısını azalt:

```bash
npm run assets:sync:cities -- --cities=paris,rome --wideCount=1 --cardCount=2
```

## Çıktı yapısı

```text
public/images/cities/
  manifest.json
  paris/
    paris-wide-01.jpeg
    paris-wide-02.jpeg
    paris-card-01.jpeg
    paris-card-02.jpeg
    paris-card-03.jpeg
```

## Hero slotları

- Ana hero görseli için: `public/images/hero/rotamio-hero.webp`
- Alt geniş görsel alanı için: `public/images/hero/rotamio-spotlight.webp`

Bu dosyalar yoksa uygulama şehir manifest'inden güvenli fallback görsel kullanır.

## Uzun vadeli yön

- Faz 1: local curated assets
- Faz 2: görsel hacmi büyürse R2 veya benzeri object storage
- Hero görseli özel hazırlanacaksa ayrı tutulmalı
- R2'ye geçildiğinde sadece `NEXT_PUBLIC_ASSET_BASE_URL=https://img.rotamio.com` benzeri bir değer tanımlanır; component kodu değişmez
