# Rotamio R2 Photo System

Amaç:
- görselleri Vercel deploy boyutundan ayırmak
- `img.rotamio.com` üzerinden CDN tabanlı servis etmek
- Pexels'ten indirilen şehir kütüphanesini kalıcı hale getirmek

## Kullanılan değerler

- bucket: `rotamio-images`
- public domain: `https://img.rotamio.com`

## Bir kere yapılacaklar

1. Cloudflare Dashboard'da `R2 Object Storage` bölümünü aç.
2. `Get started` / `Enable R2` adımını tamamla.
3. Sonra proje kökünde şu komutu çalıştır:

```bash
npm run r2:setup
```

Bu komut:
- bucket'ı oluşturur
- `img.rotamio.com` custom domain'ini bucket'a bağlar
- `.env.local` içine gerekli R2 değerlerini yazar

## Görselleri yükleme

Local `public/images` klasörünü R2'ye taşımak için:

```bash
npm run r2:upload:images
```

Bu komut:
- `public/images/**/*` altındaki dosyaları yükler
- key yapısını korur
- örnek: `public/images/cities/paris/paris-card-01.jpeg` ->
  `rotamio-images/images/cities/paris/paris-card-01.jpeg`

## Production'a geçiş

Bucket ve görseller hazır olduktan sonra:

1. `.env.local` içindeki `NEXT_PUBLIC_ASSET_BASE_URL` değeri
   `https://img.rotamio.com` olmalı.
2. Yeni production deploy al:

```bash
npx vercel deploy --prod --yes
```

## Notlar

- Şu an asset tabanı sadece `assetUrl()` kullanan görseller için geçerli.
- Header logosu ve favicon hâlâ doğrudan uygulama içinden servis ediliyor.
- İstenirse ikinci adımda `public/brand` de aynı sisteme taşınabilir.
