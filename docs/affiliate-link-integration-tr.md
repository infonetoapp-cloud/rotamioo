# Affiliate Link Uretim ve Kullanim Notu

Bu dokuman, Rotamio'da bugun kabul edilmis programlarla affiliate linklerin nasil uretilecegini tanimlar.

## Elimizdeki Programlar

- Welcome Pickups
- Tiqets
- Yesim
- GetTransfer
- Airalo
- GetRentacar

## Temel Hukum

Bugun icin en dogru model:

- icerigi biz yazacagiz
- karari biz verecegiz
- affiliate linkleri Travelpayouts partner links API ile deeplink olarak uretecegiz

Canli inventory veya booking engine entegrasyonu bugunun isi degil.

## Teknik Gereksinim

Travelpayouts partner links API icin gerekli alanlar:

- `TRAVELPAYOUTS_TOKEN`
- `TRAVELPAYOUTS_MARKER`
- `TRAVELPAYOUTS_TRS`

### TRS nedir?

- Travelpayouts `project id`
- linklerin baglanacagi projenin kodu

Bu olmadan otomatik deeplink uretimi yapamayiz.

## Kod Katmani

Server helper:

- [src/lib/travel-affiliates.ts](C:/Users/sinan/Desktop/rotamio/src/lib/travel-affiliates.ts)

Desteklenen hostlar:

- `airalo.com`
- `yesim.app`
- `yesim.tech`
- `tiqets.com`
- `gettransfer.com`
- `getrentacar.com`
- `welcomepickups.com`

## Ornek Kullanim

```ts
import { createTravelpayoutsPartnerLinks } from "@/lib/travel-affiliates";

const links = await createTravelpayoutsPartnerLinks([
  {
    campaign: "tbilisi-airport-center",
    sourceUrl: "https://www.welcomepickups.com/tbilisi/airport-transfer/",
  },
  {
    campaign: "tbilisi-esim-airalo",
    sourceUrl: "https://www.airalo.com/georgia-esim",
  },
]);
```

## Hangi Programi Nerede Kullanacagiz

### Welcome Pickups

- airport-to-center
- night-arrival
- family transfer

### GetTransfer

- transfer comparison
- sabit fiyat yerine alternatif transfer

### Tiqets

- 1 day itinerary
- museum / attraction ticket
- line skipping callout

### Airalo

- esim comparison
- country travel setup
- airport arrival checklist

### Yesim

- esim comparison
- short stay / light usage alternative

### GetRentacar

- `araba gerekli mi?` sayfalari
- sehir ici degil, gunluk kacis / cevresi icin

## Link Uretim Kurali

Asla:

- sayfanin ustune affiliate buton yigmak
- karar vermeden CTA vermek

Her zaman:

1. ihtiyac
2. karsilastirma
3. karar
4. deeplink

## Bugun Kritik Eksik

`TRAVELPAYOUTS_TRS` env'de ayarli degilse helper calismaz.

Bu durumda:

- bugun iskeleti ve CTA slotlarini hazirlariz
- TRS gelir gelmez link uretimini aktif ederiz

## Dogru Uretim Sekli

Sayfa runtime'inda her request'te API vurmak zorunda degiliz.

Dogru model:

- deeplinkleri build oncesi veya editoryal publish sirasinda uretmek
- linkleri kaydetmek
- sayfaya hazir affiliate URL basmak

Bu hem hizli, hem daha stabil, hem de editor kontrolu saglar.
