# Rotamio.com Master Plan

Last updated: 2026-03-07

## 0. Kısa tez

Rotamio, klasik bir "bilet karşılaştırma" sitesi gibi davranmamalı. Doğru pozisyon:

- canlı arama motoru degil, "fırsat istihbarat sistemi"
- SEO icin cache tabanlı rota kesif sayfaları
- kullanıcı aksiyonu geldiginde canlı arama ve affiliate cıkısı
- markanın tonu: acente degil, avcı

En kritik urun ayrımı:

- `Aviasales Data API` = pSEO, trend, rota katalogları, içerik sayfaları
- `Flight Search API` = sadece kullanıcı baslatmalı canlı arama sonuc ekranı

Bu iki katmanı birbirine karıstırmak, hem teknik hem de affiliate/SEO tarafında en buyuk risktir.

## 1. Arastırma sonucu sert gercekler

1. `Aviasales Data API` Travelpayouts'a kayıt olduktan sonra token ile acılıyor; cache tabanlı fiyat verisi veriyor ve resmi olarak içerik sayfaları uretmek icin oneriliyor.
2. `Flight Search API` erisim bazlı verilmiyor; affiliate-bazlı onay gerekiyor. Sonuclari kullanıcı baslatmalı, tum sonuclar kullanıcıya gosterilmeli, her secenekte `Buy/Book` butonu olmalı, linkler otomatik toplanmamalı, sayfa botlardan gizlenmeli, minimum donusum esikleri korunmalı.
3. Yeni `Flight Search API` dokumantasyonu 1 Kasım 2025 itibarıyla gecerli ve varsayılan limit tek kullanıcı IP'si icin saatte `100` arama.
4. `Hotellook` 20 Ekim 2025'te kapandı. API, widget ve landing page'ler devre dısı. Travelpayouts yardım merkezine gore su an baska bir otel markası partnerlere alternatif hotel API saglamıyor.
5. `DiscoverCars API` istek uzerine veriliyor ve site icin `50.000/ay` ziyaret kosulu istiyor.
6. `Omio` feed'leri var, ama feed icindeki linkler affiliate link degil; bunların ayrıca partner linke cevrilmesi gerekiyor.
7. Travelpayouts `White Label` arama sonucları botlara kapalı. Ayrıca White Label modeli Travelpayouts odulunun `30%` payı ile calısıyor; cekirdek pSEO omurgası olarak kullanılmamalı.
8. Google resmi dokumanına gore SSR/SSG faydalıdır ama "anında index" garanti etmez. Cogu site icin yeni URL'lerin fark edilmesi ve index sinyali alması gunler alır.

Sonuc:

- Rotamio'nun gun 1 mimarisi `Data API first` olmalı.
- Canlı arama deneyimi `approval-gated` ek katman olarak tasarlanmalı.
- Otel ve araba kiralama, ilk urunun cekirdegi degil; trafik ve onay geldikce acılmalı.

## 2. Urun stratejisi

Rotamio'nun cekirdek vaadi su olmali:

- "Nereye gidecegini bilmiyorsan, biz dusen fiyatları buluruz."
- "Tarihlerin esnekse, sana hazır rota paketi cıkarırız."
- "Ucuzlugun sebebini anlatırız: sezon, aktarma, yakın havalimanı, yakın ulke, vizesiz avantaj, hafta sonu kacısı."

Bu nedenle ana urun yuzeyleri klasik OTA menusu degil su 4 sutundan olusmalı:

1. `Fırsat radarları`
2. `Rota koleksiyonları`
3. `Canlı arama`
4. `Aksiyon alarmı` (email, Telegram, WhatsApp, push)

## 3. Teknik mimari ve backend stratejisi

### 3.1 Onerilen stack

- `Frontend/BFF`: Next.js App Router + TypeScript
- `API/BFF`: Next Route Handlers veya ayrı NestJS/Fastify katmanı
- `OLTP DB`: PostgreSQL
- `Snapshot/analytics`: ilk fazda PostgreSQL partition; buyurse ClickHouse
- `Cache + queue`: Redis
- `Job orchestration`: BullMQ
- `Object storage`: S3/R2 benzeri
- `Observability`: OpenTelemetry + Sentry + structured logs

Pragmatik tavsiye:

- Faz 1'de `tek dil, tek repo, TypeScript-first`
- Python'u ancak fiyat anomali skorlama modeli veya ileri seviye batch analitik ihtiyacı cıkarsa ayır

### 3.2 Servis topolojisi

```mermaid
flowchart LR
  A["Next.js Web"] --> B["BFF / API Layer"]
  B --> C["Redis Cache"]
  B --> D["PostgreSQL"]
  B --> E["Affiliate Link Service"]
  F["Ingestion Worker"] --> G["Travelpayouts Data API"]
  F --> C
  F --> D
  H["Deal Scoring Worker"] --> D
  H --> C
  I["Publishing Worker"] --> D
  I --> J["Sitemap / Revalidate"]
  K["Live Search Worker"] --> L["Flight Search API"]
  K --> C
  K --> D
  A --> K
```

### 3.3 Iki raylı veri modeli

#### Ray 1: `Discovery Rail`

Amacı:

- pSEO sayfaları
- rota koleksiyonları
- aylık dusus raporları
- "en ucuz", "vizesiz", "hafta sonu", "tek aktarma", "direkt" segmentleri

Kaynak:

- `Aviasales Data API`
- Travelpayouts istatistikleri
- iceriksel zenginlestirme verileri: ulke, vize, sezon, hava durumu, tatil takvimi

Ozellik:

- cache verisidir
- gercek zamanlı satis motoru gibi kullanılmamalı
- fiyatın en son goruldugu zaman mutlaka UI'da gosterilmeli

#### Ray 2: `Conversion Rail`

Amacı:

- kullanıcı formu doldurduktan sonra canlı sonuc gostermek
- agency/airline cıkısı ve affiliate tıklaması

Kaynak:

- `Flight Search API`

Kurallar:

- sadece kullanıcı baslatmalı
- tum sonuc listesi gosterilmeli
- her kartta `Buy`
- botlardan kapalı
- client-side degil, server-side cagrı

### 3.4 API rate limit ve IP-ban riskini yonetme

Rotamio bir scraper gibi davranmamalı. Proxy rotasyonu veya rate-limit kacma davranısı affiliate hesabı icin gereksiz risk yaratır.

Onerilen politika:

1. Tum Travelpayouts cagrıları sadece server tarafında cıksın.
2. Her endpoint icin Redis tabanlı `distributed token bucket` kullan.
3. Resmi response header'larını (`X-Rate-Limit`, `Remaining`, `Reset`) okuyup dinamik pacing yap.
4. `429` geldiginde exponential backoff + jitter uygula.
5. Hot key'lerde `request coalescing` kullan; aynı anda 50 istek, 1 upstream cagrıya dussun.
6. Endpoint bazlı gunluk kota panosu olustur.
7. Arama formunda debounce + session-level cooldown uygula.
8. Her canlı aramayı fingerprint ile 3-10 dakika cache'le.
9. Buyuk batch'leri dakika icine yay; ilk 5 saniyede kotayı bitirme.
10. Trafik buyuyunce Travelpayouts support ile onceden limit gorusmesi yap.

#### Upstream rate plan

- `Data API` cagrıları dakikalık resmi limitlere gore ayarlanır.
- `Flight Search API` icin varsayılan limit: tek kullanıcı IP'si icin saatte `100`.
- UI tarafında aynı kullanıcının tekrar tekrar form gondermesini engellemek icin:
  - arama butonunda 3-5 saniye lock
  - aynı query icin session cache
  - populer query'ler icin sonuc onbellekleme

### 3.5 Redis cache tasarımı

Uct katmanlı cache oneriyorum:

#### L1: in-memory edge cache

- sure: 15-60 saniye
- kullanım: anasayfa blokları, populer origin listeleri

#### L2: Redis application cache

- sure: 5 dakika ile 24 saat arası
- kullanım: rota sorguları, koleksiyon cevapları, sitemap adayları

#### L3: materialized DB snapshots

- sure: saatlik/gunluk
- kullanım: pSEO sayfa veri setleri, aylık raporlar, editor panelleri

Anahtar ornekleri:

```text
route:price:IST:SKP:2026-04:TRY:tr
route:trend:IST:ALL:visa-free:2026-04
origin:deal-feed:IST:weekend:eu:tr
page:payload:tr:firsat-rotalari:istanbul:vizesiz-balkanlar
search:live:fingerprint:<hash>
lock:upstream:<hash>
```

Cache politikası:

- `stale-while-revalidate`
- `soft TTL` + `hard TTL`
- populer sayfalarda arkadan sessiz yenileme
- her payload'da `fetched_at`, `source`, `freshness_grade`

TTL onerisi:

- anasayfa deal strip: `300s`
- populer rota kutuları: `900s`
- pSEO sayfa payload'ı: `21600s`
- aylık koleksiyonlar: `43200s`
- canlı arama sonuc seti: `180s` ile `600s`

### 3.6 Veritabanı tasarımı

Temel tablolar:

- `airports`
- `cities`
- `countries`
- `route_snapshots`
- `route_baselines`
- `deals`
- `collections`
- `page_candidates`
- `published_pages`
- `search_events`
- `buy_click_events`
- `affiliate_link_events`
- `content_feedback`

`route_snapshots` alanları:

- `origin_iata`
- `destination_iata`
- `depart_month`
- `price`
- `currency`
- `stops_bucket`
- `trip_class`
- `source_market`
- `fetched_at`
- `raw_payload_hash`

`deals` alanları:

- `deal_id`
- `fingerprint`
- `origin_iata`
- `destination_iata`
- `price_now`
- `baseline_7d`
- `baseline_30d`
- `drop_pct`
- `deal_score`
- `theme_tags`
- `status`
- `first_seen_at`
- `last_seen_at`

### 3.7 Fiyat dusus tespit motoru

Bu sistemin kalbi `deal detector` olmalı.

#### Onerilen dongu

1. Saatlik olarak cekirdek origin'ler taranır: `IST`, `SAW`, `ESB`, `ADB`, `AYT`.
2. Gunluk olarak ikinci katman origin'ler taranır.
3. Her rota icin son fiyat, 7 gun, 30 gun ve 90 gun bazlari ile karsılastırılır.
4. Esik asılırsa `deal candidate` olusur.
5. Deduplication fingerprint ile aynı fırsat tekrar acılmaz.
6. Kazanan fırsatlar:
   - anasayfa akısına duser
   - ilgili koleksiyon sayfasını revalidate eder
   - email/push/Telegram kuyruğuna yazılır

#### Deal score ornegi

```text
deal_score =
  drop_pct * 0.35 +
  absolute_saving * 0.20 +
  route_popularity * 0.15 +
  visa_free_bonus * 0.10 +
  direct_flight_bonus * 0.10 +
  weekend_fit_bonus * 0.10
```

Ek zeka:

- `false deal` filtresi: fiyat dususu var ama toplam yolculuk suresi cok kotu mu?
- `ghost fare` filtresi: aynı rota art arda 2 scan'de gorunuyor mu?
- `agency quality` filtresi: dusuk guvenli agency mi?
- `seasonal context`: nisan italya, mayıs balkanlar, yaz sonu adalar gibi anlatısal etiketler

### 3.8 Mikroservis mi, modulit mi?

Sıfırdan baslangıc icin tavsiyem:

- Faz 1: `modular monolith`
- Faz 2: sadece batch ve live-search'i ayır

Faz 1 servisleri tek repoda tutulur:

- `apps/web`
- `apps/worker`
- `packages/domain`
- `packages/ui`
- `packages/shared`

Faz 2 ayrısımı:

- `web-app`
- `ingestion-service`
- `deal-brain-service`
- `live-search-service`

Bu sekilde hem hız korunur hem de ileride buyuk refactor gerekmez.

## 4. Frontend ve programatik SEO altyapısı

### 4.1 Dogru SEO varsayımı

SSR ve SSG gerekir, ama "Google anında indexler" varsayımı yanlıs. Google'ın resmi dokumanına gore cogu sitede yeni URL'lerin fark edilmesi gunler alır.

Bu nedenle hedef:

- indexlenebilir, temiz HTML
- hızlı response
- saglam ic linkleme
- sitemap hiyerarsisi
- duplicate kontrolu
- her sayfada gercek kullanıcı degeri

### 4.2 Render stratejisi

#### SSG

Kullanım:

- kalıcı hub sayfaları
- populer origin sayfaları
- ulke ve tema landing'leri

Ornek:

- `/tr/firsat-rotalari/istanbul`
- `/tr/vizesiz-ucuz-rotalar`
- `/tr/nisan-italya-rotalari`

#### ISR

Kullanım:

- fiyat verisi belirli aralıklarla tazelenen pSEO sayfaları
- orta sıcaklıktaki rota ve tema sayfaları

Oneri:

- 1 saat, 6 saat, 12 saat segmentleri
- on-demand `revalidatePath` ve `revalidateTag`

#### SSR

Kullanım:

- canlı arama sonuc sayfaları
- kullanıcının parametre girdigi oturumluk ekranlar
- admin ve editor panelleri

Kural:

- `/search` botlara kapalı
- pSEO canonical URL'leri ile karıstırılmayacak

### 4.3 URL ve slug taksonomisi

Parametre canavarı istemiyoruz. Query-string degil, `editorial path` mantıgı.

Onerilen ana kalıplar:

```text
/tr/firsat-rotalari/[origin]
/tr/firsat-rotalari/[origin]/[theme]
/tr/fiyat-dusen-rotalar/[month]/[country]
/tr/rota/[origin]-[destination]
/tr/rota/[origin]-[destination]/[month]
/tr/hafta-sonu-kacislari/[origin]
/tr/vizesiz/[origin]/[region]
/tr/direkt-ucuslar/[origin]/[country]
/tr/en-ucuz-ay/[origin]/[destination]
```

Ornek slug'lar:

- `/tr/firsat-rotalari/istanbul/vizesiz-balkanlar`
- `/tr/fiyat-dusen-rotalar/nisan/italya`
- `/tr/rota/istanbul-skopje/nisan-2026`
- `/tr/hafta-sonu-kacislari/sabiha-gokcen`
- `/en/deals-from/istanbul/visa-free-balkans`

### 4.4 Sayfa uretim motoru

Sayfalar "tum kombinasyonları bas" mantıgıyla degil, aday secimi ile uretilmeli.

`page_candidates` pipeline:

1. ham rota ve koleksiyon adaylarını topla
2. aranma niyeti ve veri yeterliligini puanla
3. duplicate/near-duplicate adayları ele
4. publish score ustunden sırala
5. sadece esitgi gecenleri yayınla

Publish score girdileri:

- veri tazeligi
- rota populerligi
- fiyat anomalisi
- içerik benzersizligi
- lokal kullanıcı niyeti
- monetization potansiyeli

Bu sayede milyonlarca ince sayfa yerine daha az ama daha guclu sayfa cıkar.

### 4.5 Sayfa içeriği nasıl benzersizlestirilecek

Google'ın spam/pSEO riskine takılmamak icin her sayfa su bloklardan en az 4-5 tanesini tasımalı:

- canlı fiyat kartları
- son 30 gun trend sparkline
- "neden simdi ucuz?" acıklaması
- direkt/aktarmalı breakdown
- yakın alternatif havalimanları
- vize bilgisi / pasaport kolaylıgı
- hava durumu ve sezon yorumu
- hafta sonuna uyum
- "bu rotaya benzeyen diger fırsatlar"
- editor notu veya otomatik ama veri dayanaklı insight kutusu

Kural:

- aynı metni sehir isimlerini degistirerek cogaltma yok
- her sayfada veri farkı + acıklama farkı + öneri farkı olacak

### 4.6 Google dostu guardrail'ler

- canonical sadece bir ana slug'a gitsin
- filtreli varyasyonlar indexlenmesin
- bos kombinasyonlar `404`
- zayıf kombinasyonlar hic yayınlanmasın
- sitemap sadece yayınlanan kanonik URL'leri icersin
- `lastmod` gercekten veri degisince guncellensin
- search sonucu, faceted varyasyon ve oturum URL'leri `robots.txt` ile kapatılsın

Onerilen `robots.txt` blokları:

```text
User-agent: *
Disallow: /search/
Disallow: /api/
Disallow: /*?sort=
Disallow: /*?filter=
Disallow: /*?currency=
```

### 4.7 Next.js klasor yapısı ve i18n

```text
app/
  [locale]/
    (marketing)/
      page.tsx
      layout.tsx
      firsat-rotalari/
        [origin]/
          page.tsx
          [theme]/
            page.tsx
      fiyat-dusen-rotalar/
        [month]/
          [country]/
            page.tsx
      rota/
        [origin]-[destination]/
          page.tsx
          [month]/
            page.tsx
      hafta-sonu-kacislari/
        [origin]/
          page.tsx
    (search)/
      search/
        page.tsx
    api/
      revalidate/
        route.ts
      search/
        route.ts
lib/
  seo/
  i18n/
  pricing/
  publishing/
content/
  dictionaries/
```

i18n prensipleri:

- locale ilk segmentte olsun: `/tr`, `/en`, `/de`
- locale algısı `Accept-Language` + cookie
- dictionary load'u server-only olsun
- her locale icin ayrı slug map tablosu tut
- `hreflang` alternates `generateMetadata` icinde uret

Slug ceviri stratejisi:

- `page_group_id` ortak kalır
- `localized_slug` locale bazında ayrı tutulur
- `title`, `description`, `hero_copy` locale bazında ayrı uretilebilir

### 4.8 Sitemap mimarisi

- `sitemap-index.xml`
- `sitemap-core.xml`
- `sitemap-origins-tr.xml`
- `sitemap-themes-tr.xml`
- `sitemap-monthly-tr-2026-04.xml`
- `sitemap-origins-en.xml`

Kurallar:

- 50k URL ustune cıkma
- sadece kanonik URL koy
- `lastmod` kullan
- gunde onlarca kez aynı sitemap'i bos yere ping etme

## 5. UI/UX ve yaratıcı tasarım konsepti

### 5.1 Marka hissi

Hedef his:

- acente degil
- terminal ekranı degil
- "gizli rota yakalayan kesif ekibi"

Benim onerim:

## Konsept: `Signal and Escape`

Gorsel karakter:

- seyahat dergisi + operasyon paneli melezi
- sıcak editorial zemin + canlı veri sinyalleri
- kartpostallık ilham + radar tipi hareket

Kullanıcı sayfaya girince hissetmeli:

- bir sey oluyor
- fiyatlar izleniyor
- bu site bilet satmaya degil fırsat bulmaya odaklı

### 5.2 Renk paleti

Klasik havayolu mavisinden kac.

Onerilen palet:

- `Sand`: `#F5EBDC`
- `Ash`: `#D9D0C3`
- `Ink`: `#14202B`
- `Petrol`: `#0E5A61`
- `Signal Orange`: `#FF6B35`
- `Route Green`: `#2FA36B`
- `Alert Red`: `#D64545`

Kullanım:

- arka plan acık ve dokulu
- veri odak noktaları turuncu/yesil
- guven ve yapı icin petrol
- tipografik agirlik ink

### 5.3 Tipografi

Onerilen kombinasyon:

- Baslık: `Fraunces`
- Arayuz: `Space Grotesk`
- Veri/etiket/fiyat mikrocopy: `IBM Plex Mono`

Bu kombinasyon hem editorial hem teknik his verir.

### 5.4 Component hiyerarsisi

1. `HeroSearchRadar`
2. `LiveDealStrip`
3. `OriginSwitcher`
4. `PriceDropCards`
5. `RouteStoryCard`
6. `VisaFreeMap`
7. `MonthMatrix`
8. `QuickEscapeCarousel`
9. `TrustBar`
10. `AlertSignupRail`

Microcopy dili:

- "Su an dusuyor"
- "Bugun radarımıza takıldı"
- "Hafta sonuna uyuyor"
- "Direkt ucus avantajı"
- "Vize derdi yok"
- "Fiyat normalin %28 altında"

### 5.5 Hareket ve etkileşim

- ilk yuklemede yavas sweep animasyonu
- fiyat dusen kartlarda kısa pulse
- harita ustunde origin'den yayılan rota izi
- scroll ile editorial bloklardan veri bloklarına geciste hafif katman hareketi

Abartma:

- her sey zıplamasın
- hareket sadece "sinyal geldi" hissi versin

## 6. Anasayfa ve arama sayfası kurgusu

### 6.1 Anasayfa bilgi mimarisi

```text
01. Hero
02. Bugun dusen rotalar
03. Istanbul / Ankara / Izmir tab switch
04. Vizesiz ve yakın kacıs koleksiyonları
05. Ay bazlı fırsat modulu
06. Canlı arama girisi
07. Neden bu rota ucuz acıklamaları
08. Alarm bırak / Telegram katıl
09. En cok tıklanan fırsatlar
10. Guven ve affiliate seffaflık alanı
```

### 6.2 Hero tasarımı

Hero klasik "nereden nereye" kutusu olmamalı. Arama ile ilham birlesmeli.

Hero blokları:

- sol: iddialı baslık
- orta: explore-first search
- sag: bugun yakalanan 3 fırsat

Ornek baslık:

`Nereye gidecegini bilmiyorsan sorun degil. Dusen biletleri once biz goruyoruz.`

Hero altı anlık sinyal etiketi:

- `IST cikisli 14 rota dususte`
- `3.000 TL altı 7 vizesiz secenek`
- `Nisan Italya fiyatları son 30 gunun altında`

### 6.3 Anasayfa tab stratejisi

Tab mantıgı:

- `Ucak`
- `Otel`
- `Arac`
- `Otobus/Tren`

Ama fazlama sırası boyle olmamalı:

#### Faz 1

- `Ucak`: tam urun
- `Otel`: rota baglamlı partner widget veya derin link
- `Arac`: içerik + partner cıkısı
- `Otobus/Tren`: Omio beslemeli içerik + partner link

#### Faz 2

- trafik esigine gore `DiscoverCars API`
- Travelpayouts dısında dogrudan hotel affiliate opsiyonları degerlendirilir

#### Faz 3

- coklu dikey kesif ekranı

### 6.4 Search page kurgusu

Canlı arama sayfası botlara kapalı ayrı bir urun gibi dusunulmeli.

Layout:

- sol: filtreler
- orta: sonuc listesi
- sag: price context panel

Sag panelde:

- son 30 gun referans bandı
- "bugunku fiyat normalden pahalı/ucuz"
- yakın tarih alternatifleri
- yakın havalimanı veya yakın sehir onerisi

Boylece Rotamio canlı aramada bile duz meta-search gibi gorunmez.

### 6.5 Route detail page kurgusu

Bir `/rota/istanbul-skopje/nisan-2026` sayfası su blokları icerir:

- hero fiyat
- fiyat trendi
- direkt/aktarmalı ozeti
- hafta sonu uyumu
- Schengen gerekmiyor mu?
- benzer rotalar
- ilgili otel/arac alternatifleri
- CTA: canlı aramada tarih sec

## 7. Rakip analizi ve acıklar

### 7.1 Skyscanner / Kayak benzeri buyuk meta-search'ler

Kaynak gozlemi:

- rota sayfaları cok templated
- aynı sayfa yapısı binlerce kez tekrar ediyor
- "neden simdi?" anlatısı zayıf

Cıkarım:

- Rotamio fiyatı sadece gostermeyip sebebini anlatırsa ayrısır.
- "Sehir + ay + gerekce" kurgusu, salt fiyat tablosundan daha guclu.

### 7.2 Going / Jack's Flight Club / Secret Flying

Kaynak gozlemi:

- email/app alert odaklılar
- kamuya acık lokal rota sayfaları sınırlı
- Going'ın kuvveti discovery, zayıflıgı yerel dil ve lokal rota derinligi
- Jack's daha cok kulup ve bulten tonu tasıyor

Cıkarım:

- Türkiye cikisli, Turkce, lokal takvim ve vize baglamlı kamuya acık fırsat katmanı halen bosluk.

### 7.3 Turna / ENUYGUN

Kaynak gozlemi:

- klasik OTA hissi baskın
- blog tarafında bazı içerikler eski ve genel
- rota sayfaları faydalı ama cok "liste + fiyat + ulasım bilgisi" tonunda

Cıkarım:

- Rotamio editorial-analitik karısımı ile buralardan ayrısabilir.
- "ucuz bilet" degil, "hangi rota neden su an oyun dısı ucuz?" cevabı alan acıyor.

### 7.4 Google Flights

Arastırma sonucu:

- `Cheapest` tab global
- `Flight Deals` AI tabı 2025 sonlarında global genisleme aldı

Bu buyuk tehdit.

Ama Google'ın zayıf noktası:

- bir marka kişiligi yok
- yerel hikaye yok
- editorial kurgu yok
- "turk kullanıcısına gore fırsat rotası" anlatısı yok

Rotamio burada konumlanmalı:

- Google sana sonuc verir
- Rotamio sana rota fikri verir

## 8. 0 butce ve reklamsız trafik cekme planı

### 8.1 Kazanılabilir organik alanlar

Ilk 6 ayda dogrudan "ucuz ucak bileti" ile savasma. Kazanılabilir niyetler:

- `istanbul cikisli vizesiz ucuz rotalar`
- `nisan ayında fiyatı dusen italya rotaları`
- `3 gunluk hafta sonu kacısı ucuz ucuslar`
- `schengen istemeyen avrupa benzeri rotalar`
- `direkt ucusla gidilen ucuz sehirler`
- `bagaj dahil en mantıklı ucuslar`

### 8.2 PSEO + editorial hibriti

En akıllı model:

- 1 veri sayfası
- 1 yorum/analiz modulu
- 1 dagıtılabilir sosyal kart

Her fırsat sayfası aynı anda:

- Google icin indexlenebilir sayfa
- Telegram/WhatsApp icin paylasılabilir kart
- email bulteninde satılabilir icerik

### 8.3 Dagıtım kanalları

Sıfır reklamla baslangıc icin:

- email waitlist
- Telegram kanal
- WhatsApp channel
- X / Threads kısa fırsat kartları
- kucuk seyahat creator'ları ile gelir paylasımlı ortaklık
- univerisite Erasmus / digital nomad / backpacker toplulukları

### 8.4 Programatik icerik taktikleri

- `today pages`: bugun dusen rotalar
- `month pages`: bu ayın fırsat ulkeleri
- `origin pages`: her buyuk havalimanı icin hub
- `theme pages`: vizesiz, hafta sonu, direkt, backpacker, aile, yazlık, kis kacısı
- `calendar pages`: resmi tatil ve kopru gunler

Turkiye'ye ozgu avantaj:

- resmi tatil ve kopru gun odaklı rota sayfaları
- Schengen bıkkınlıgı uzerinden vizesiz cluster
- `SAW` ve `IST` ayrımı
- gurbetci trafiği icin Almanya cikisli Turkce landing'ler

### 8.5 Search Console feedback loop

Gun 30'dan sonra:

1. impression alan ama tıklanmayan query'leri cek
2. title ve intro'ları query niyetine gore yeniden yaz
3. yeni cluster'ları Search Console query'lerinden dogur
4. dangling page'leri birlestir veya kapat

### 8.6 Viral olmayan ama akıllı buyume

Buyuk viral beklentisi yerine "screenshot economy" kur:

- harita kartları
- ay bazlı fırsat heatmap'leri
- `bu hafta en sert dusen 10 rota`

Paylasılması kolay gorseller organik dagılımı artırır.

## 9. API erisim, onay ve olası sorunlar

### 9.1 Site kurulmadan API verirler mi?

Kısa cevap:

- `Data API`: evet, genelde kayıt ve token sonrası kullanılabilir.
- `Flight Search API`: garanti degil; proje bazlı onay ve prototip isteyebilirler.
- `DiscoverCars API`: genelde hayır, once trafik ister.
- `Omio feed`: programa baglanınca alınabilir ama affiliate link donusumu ayrıca gerekir.

### 9.2 En kritik operasyon riskleri

1. `Data freshness risk`
   - Data API cache tabanlı.
   - Cozum: `last_checked` goster, canlı aramaya gecis butonu koy.

2. `Approval dependency risk`
   - Search API veya car API gec gelebilir.
   - Cozum: urunu bu API'ler olmadan da calısacak sekilde kur.

3. `Hotel stack risk`
   - Travelpayouts tarafında hotel API boslugu var.
   - Cozum: oteli cekirdek urun yapma; contextual widget/deep link modeliyle tut.

4. `Google thin-content risk`
   - Asırı otomatik, degersiz pSEO cluster'ları dusus yaratır.
   - Cozum: aday secim sistemi, benzersiz bloklar, kalite puanı.

5. `Crawl waste risk`
   - filtre, parametre, bos sayfa, duplicate slug
   - Cozum: canonical, robots, 404, kontrollu sitemap

6. `Affiliate tracking risk`
   - link donusumleri, cloaking, yanlıs yönlendirme
   - Cozum: partner link servisi, click audit log

7. `Legal/trust risk`
   - affiliate disclosure, KVKK/GDPR, cookie consent
   - Cozum: acık etiketleme + consent manager + privacy policy

8. `Inventory mismatch risk`
   - pSEO sayfasında gorulen fiyat kaybolabilir
   - Cozum: "son gorulme zamanı", "canlı aramada dogrula" CTA'sı

### 9.3 White Label kullanılsın mı?

Cekirdek pSEO icin hayır.

Kullanım alanı:

- ayrı subdomain'de conversion sandbox
- hızlı MVP canlı arama
- tasarım testleri

Ama ana marka degeri:

- kendi editorial katmanın
- kendi data products'ın
- kendi SEO URL'lerin

## 10. 90 gunluk uygulama planı

### Gun 1-30

- domain, bilgi mimarisi, tasarım sistemi
- Data API ingestion
- Postgres + Redis temel omurga
- ilk 50 pSEO hub sayfası
- anasayfa + origin pages
- Telegram/email waitlist

### Gun 31-60

- deal detector
- on-demand revalidation
- ilk ay bazlı koleksiyonlar
- Search Console setup
- content QA paneli
- canlı arama prototipi

### Gun 61-90

- Search API onay basvurusu icin prototip paketle
- buy click analytics
- locale altyapısı
- en iyi performans gosteren cluster'ları buyut
- dusuk kalite sayfaları birlestir/kapat

## 11. Net tavsiye

Rotamio pazarda yer edinmek istiyorsa klasik menuyu kopyalamamalı. Yer edindirecek sey:

- arama motoru degil, fırsat istihbaratı
- generic rota sayfası degil, sebebi anlatan rota dosyası
- buyuk kelime degil, lokal niyet cluster'ı
- cok kategori degil, ucus cekirdegi

Ilk gunden yapılmaması gerekenler:

- hotel'i cekirdek urun yapmak
- milyonlarca ince sayfa basmak
- canlı arama API'sine bagımlı product strategy kurmak
- White Label'ı ana SEO aracı gibi kullanmak

Ilk gunden yapılması gerekenler:

- Data API + pSEO makinesi
- guclu anasayfa + origin hub'lar
- deal score motoru
- email/Telegram alarm sistemi
- botlara acık editorial pages, botlara kapalı search pages

## 12. Kaynaklar

- Travelpayouts: [Requirements for Aviasales data API access](https://support.travelpayouts.com/hc/en-us/articles/203956083-Requirements-for-Aviasales-data-API-access)
- Travelpayouts: [Aviasales Data API](https://support.travelpayouts.com/hc/en-us/articles/203956163-Aviasales-Data-API)
- Travelpayouts: [API rate limits](https://support.travelpayouts.com/hc/en-us/articles/4402565416594-API-rate-limits)
- Travelpayouts: [Requirements for Aviasales Flight Search API access](https://support.travelpayouts.com/hc/en-us/articles/210995808-Requirements-for-Aviasales-Flight-Search-API-access)
- Travelpayouts: [Aviasales Flights Search API: real-time and multi-city search](https://support.travelpayouts.com/hc/en-us/articles/30565016140434-Aviasales-Flights-Search-API-real-time-and-multi-city-search)
- Travelpayouts: [FAQ on the closure of Hotellook](https://support.travelpayouts.com/hc/en-us/articles/29534131568530-FAQ-on-the-closure-of-Hotellook)
- Travelpayouts: [What is White Label Web by Travelpayouts?](https://support.travelpayouts.com/hc/en-us/articles/203955753-What-is-White-Label-Web-by-Travelpayouts)
- Travelpayouts: [DiscoverCars affiliate program API](https://support.travelpayouts.com/hc/en-us/articles/360012655219-DiscoverCars-affiliate-program-API)
- Travelpayouts: [Data from Omio](https://support.travelpayouts.com/hc/en-us/articles/360024389872-Data-from-Omio)
- Travelpayouts: [How to join Travelpayouts](https://support.travelpayouts.com/hc/en-us/articles/11395179019538-How-to-join-Travelpayouts)
- Google Search Central: [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Google Search Central: [How Google Search Works](https://developers.google.com/search/docs/fundamentals/how-search-works)
- Google Search Central: [Optimize your crawl budget](https://developers.google.com/crawling/docs/crawl-budget)
- Google Search Central: [Ask Google to recrawl your URLs](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- Google Search Central: [Crawling December: Faceted navigation](https://developers.google.com/search/blog/2024/12/crawling-december-faceted-nav)
- Next.js: [Internationalization](https://nextjs.org/docs/app/guides/internationalization)
- Next.js: [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- Next.js: [ISR guide](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
- Google Blog: [Google Flights Cheapest tab](https://blog.google/products-and-platforms/products/search/google-flights-cheapest-tab/)
- Google Blog: [Google Flights AI Flight Deals](https://blog.google/products-and-platforms/products/search/google-flights-ai-flight-deals/)
- Skyscanner route sayfası gozlemi: [Istanbul to Shanghai](https://www.skyscanner.com/routes/ista/csha/istanbul-to-shanghai.html)
- Going gozlemi: [Cheap flights from](https://www.going.com/flights/from)
- Jack's Flight Club gozlemi: [EU page](https://jacksflightclub.com/eu-instagram)
- Turna gozlemi: [Istanbul Fes route page](https://www.turna.com/ucak-bileti/istanbul-fes)
- Turna gozlemi: [Avrupa'da En Ucuz 5 Vizesiz Ulke](https://www.turna.com/blog/avrupada-en-ucuz-5-vizesiz-ulke)
