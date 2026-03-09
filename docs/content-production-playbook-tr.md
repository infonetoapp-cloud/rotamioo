# Rotamio TR-First Content Block Playbook

## Amaç
- Türkçe içerikleri şimdi üretmek.
- İngilizceyi sonra aynı blok omurgasıyla açmak.
- Çok sayıda içerik taslağı üretip yalnızca kalite kapısından geçenleri yayınlamak.
- `blog + tool + rota + harita` yapısını spam'a düşmeden ölçeklemek.

## Neden blok sistemi?
- Aynı şehir için her sayfayı sıfırdan yazmak yerine tekrar kullanılabilir karar blokları kurar.
- Her blok ayrı kalite kapısından geçebilir.
- Sonradan `en` açıldığında aynı blok tipi için sadece çeviri değil, locale-specific varyasyon eklenebilir.
- İçerik ekipleri için üretim, gözden geçirme ve yayın akışı netleşir.

## Doğru kurulum
- Blok tipi tek yerde tanımlı olmalı.
- Blok etiketi ve section başlığı locale bazlı olmalı.
- İçerik durumu `draft > review > ready > published / noindex` akışına girmeli.
- Her blok için `entityKey`, `slug`, `mapRequired`, `dataRequired`, `schema`, `affiliatePlacement` alanı olmalı.

Bu temel artık kod tarafında burada duruyor:
- [C:\Users\sinan\Desktop\rotamio\src\lib\content-blocks.ts](C:/Users/sinan/Desktop/rotamio/src/lib/content-blocks.ts)

Bugünkü editoryal kuyruk burada:
- [C:\Users\sinan\Desktop\rotamio\data\editorial-queue-tr.json](C:/Users/sinan/Desktop/rotamio/data/editorial-queue-tr.json)

## Google uyumlu blok kuralları
1. Blok sadece metin üretmek için var olmamalı.
2. Her blok karar kolaylaştırmalı:
   - daha ucuz zaman
   - nerede kalmalı
   - 1 günde nasıl gezilir
   - havalimanından merkeze nasıl gidilir
3. Aynı şehir için 5 zayıf blok yayınlamak yerine 2 güçlü blok yayınlamak daha doğru.
4. Affiliate CTA karar bölümünden sonra gelmeli.
5. Harita vaadi varsa gerçek harita, mesafe veya bölge karşılaştırması gelmeli.
6. Fresh-data bloğu taze veri olmadan publish edilmemeli.
7. Aynı şablonla yüzlerce sayfa publish edilmemeli; önce draft/noindex havuzunda değerlendirilmelidir.

## TR şimdi, EN sonra: doğru yaklaşım
- Bugün tüm blok tiplerinin `tr` başlığı yazılır.
- Aynı blok tipinin `en` etiketi ve section başlığı şimdiden registry'de tutulur.
- Ama İngilizce içerik üretilmez; sadece altyapı hazır olur.
- Böylece sonradan URL yapısı, şema, block key ve iç link mantığı değişmez.

Örnek:
- `best-areas-to-stay`
  - `tr`: `Kalınacak bölgeler`
  - `en`: `Best areas to stay`

Bu sayede:
- editör hangi blok tipini kullandığını bilir
- frontend hangi locale'de hangi başlığı basacağını bilir
- içerik yönetimi parçalanmaz

## Bugün ne üretelim?
Bugün hedef:
- `24` blok taslağı üret
- `10-12` tanesini review seviyesine getir
- `6-8` tanesini publish adayı yap
- `4-6` tanesini gerçekten yayınla

## Bugün yayınlamaya en uygun bloklar
1. `Havalimanından merkeze`
- hızlı fayda
- düşük spam riski
- güçlü affiliate köprüsü

2. `Nerede kalınır`
- otel affiliate için güçlü
- harita ve mahalle karşılaştırmasıyla gerçek değer taşır

3. `1 günde nasıl gezilir`
- Discover ve üst huni için iyi
- harita ve rota ile özgünleşir

4. `En ucuz ne zaman gidilir`
- veri varsa güçlü
- veri zayıfsa draft kalmalı

## Bugün draft üret ama hemen publish etme
- `3 günlük plan`
- `walking route map`
- `budget snapshot`
- `weekend escape`
- `hotel shortlist`

Sebep:
- bunlar iyi olduğunda çok güçlüdür
- ama zayıf yazılırsa en hızlı thin-content riski bunlarda doğar

## İlk şehir seti
- Tiflis
- Belgrad
- Saraybosna
- Üsküp
- Roma
- Dubai

Neden bu set?
- Türk kullanıcı için anlamlı
- affiliate potansiyeli var
- gezi rehberi + otel + rota + transfer tarafı birlikte çalışır
- yalnızca hiper rekabetli şehirlerle başlamamış oluruz

## Bir blok publish olmadan önce zorunlu kontrol listesi
- Şehir ve rota varlığı doğru mu?
- Başlık ile içerik aynı intent'i karşılıyor mu?
- Görsel gerçekten o şehre ait mi?
- Harita gerekiyorsa gerçekten var mı?
- Affiliate butonundan önce karar bilgisi var mı?
- İç linkler doğru cluster'a bağlanıyor mu?
- Slug kısa ve anlaşılır mı?
- Aynı sayfanın daha zayıf bir varyasyonu zaten var mı?
- Bu blok publish değil `noindex` kalmalı mı?

## Publish / noindex / draft kararı
### Publish
- özgün veri veya özgün karşılaştırma var
- görsel ve harita uyumu tamam
- affiliate değeri var ama sayfa affiliate'e indirgenmemiş
- aynı cluster'da cannibalization riski düşük

### Noindex
- içerik iyi ama henüz eksik veri var
- aynı şehir için daha güçlü pillar sayfa zaten canlı
- test etmek istiyoruz ama Google'a açmak istemiyoruz

### Draft
- ana iskelet hazır
- veri veya harita eksik
- editoryal son dokunuş yok

## Her blokta olması gereken minimum SEO parçaları
- güçlü H1
- intent uyumlu intro
- 2-4 karar bölümü
- net iç linkler
- bağlama uygun görsel
- gerekiyorsa tablo / harita / rota çıktısı
- doğru schema
- publish ise canonical ve index
- zayıfsa noindex

## Schema önerileri
- `best-areas-to-stay`: `FAQPage`, `ItemList`
- `one-day-itinerary`: `HowTo`, `FAQPage`
- `airport-to-center`: `HowTo`, `FAQPage`
- `cheapest-time`: `FAQPage`
- `walking-route-map`: `HowTo`, `ItemList`
- `hotel-shortlist`: `ItemList`

## İç linkleme kuralı
- Şehir guide sayfası:
  - `nerede kalınır`
  - `en ucuz zaman`
  - `1 gün`
  - `havalimanından merkeze`
- itinerary sayfası:
  - `nerede kalınır`
  - `walking route`
  - `route / rota fırsatı`
- cheapest-time sayfası:
  - ilgili rota sayfası
  - budget guide
  - best areas

## Bugün için net üretim düzeni
1. Önce `best-areas-to-stay` ve `airport-to-center`
2. Sonra `1 day itinerary`
3. Veri hazırsa `cheapest-time`
4. Geri kalan bloklar draft
5. Akşam sadece en iyi `4-6` sayfa publish

## Not
- Çok üretmek sorun değil.
- Çok publish etmek sorun.
- Rotamio için doğru model `yüksek draft hacmi + sıkı publish filtresi`.

## Resmi referanslar
- Google helpful content: [https://developers.google.com/search/docs/fundamentals/creating-helpful-content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Google AI content guidance: [https://developers.google.com/search/docs/fundamentals/using-gen-ai-content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- Google spam policies: [https://developers.google.com/search/docs/essentials/spam-policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Google localized versions: [https://developers.google.com/search/docs/specialty/international/localized-versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Google Discover: [https://developers.google.com/search/docs/appearance/google-discover](https://developers.google.com/search/docs/appearance/google-discover)
