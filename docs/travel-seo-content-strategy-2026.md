# Rotamio 2026 Travel SEO Content Strategy

## Kullanım Notu
- Bu belge `2026` için `Google Search Essentials`, `helpful content`, `Discover`, `image SEO`, `spam policies` ve güncel travel SERP yapıları dikkate alınarak hazırlandı.
- `Trafik potansiyeli` ve `SEO zorluğu` sütunları kesin hacim değil, `göreli stratejik potansiyel` değerlendirmesidir.
- Bu planın omurgası `blog + tool + rota sayfası + city guide` birleşimidir.
- `Programmatic SEO` yalnızca özgün veri, harita, araç, maliyet tablosu, neighborhood karşılaştırması ve rota mantığı ile yayınlanmalıdır; aksi durumda `scaled content abuse` riskine girer.

## 2026 Travel SEO Standartları

### 1. Google'ın gerçekten ödüllendirdiği şey
- `Özgün veri`: rota fiyat farkı, kalış bölgesi karşılaştırması, yürüyüş süresi, havalimanı ulaşım maliyeti, mevsimsel fiyat eğrisi.
- `İnsan için karar kolaylığı`: “en ucuz zaman”, “nerede kalmalı”, “1 günde ne yapılır”, “yürüyerek nasıl gezilir”.
- `Araç + içerik birleşimi`: sadece blog değil; harita, rota, filtre, maliyet hesaplayıcı, neighborhood selector.
- `Varlık tabanlı mimari`: şehir, ülke, havalimanı, neighborhood, rota, gezi türü gibi entity’leri birbirine bağlamak.
- `Güçlü görsel katman`: Discover için yüksek kaliteli, büyük, alakalı görseller ve güçlü başlıklar.

### 2. Kaçınılması gerekenler
- Aynı şablonla sadece şehir adı değişen zayıf sayfalar.
- Affiliate link dışında özgün faydası olmayan “thin affiliate” içerik.
- Şehirle ilgisiz stok görseller.
- Harita/rota vaadi verip gerçek harita veya yürüyüş verisi sunmayan içerik.
- “2026 best things to do” gibi aşırı genel, rekabeti çok yüksek ama dönüşümü zayıf sayfalar.

### 3. Discover uyumu için şartlar
- Büyük ve güçlü hero görselleri.
- Net, merak uyandıran ama clickbait olmayan başlıklar.
- Güncellenme tarihi ve taze içerik açıları.
- `max-image-preview:large`.
- Zamansal içerikler: “bu ay”, “bu hafta”, “şu an en ucuz”, “baharda gitmek için en ucuz şehirler”.

### 4. Rotamio için 2026 SEO öncelik sırası
1. `Best areas to stay`
2. `Cheapest time to travel`
3. `1 day / 3 day itinerary`
4. `Walking route maps`
5. `Origin-based budget content`
6. `Travel tools`

## 2026 Travel SEO Trendleri

| Trend | Rotamio için anlamı | Aksiyon |
|---|---|---|
| Helpful content + original information | Sadece “gezilecek yerler” listesi yetmez | Her sayfada karar kolaylaştıran veri, harita, fiyat, rota, neighborhood karşılaştırması koy |
| Scaled content abuse baskısı | Kör programmatic içerik riskli | Yayın eşiği uygula, zayıf city/route kombinasyonlarını `noindex` bırak |
| Discover ve görsel odaklı tüketim | Büyük görsel + taze konu açısı fırsat yaratır | Hero görsel, kart görseli, yüksek çözünürlüklü city imagery, güçlü başlık |
| Tool-first SERP kazanımı | Sadece blog ile değil araçla da trafik alınır | cheapest month tool, area-to-stay selector, walking map builder, airport compare |
| Local intent + itinerary intent birleşimi | “where to stay”, “1 day in”, “walking route map” en iyi dönüşen niyetler | Kategori ve cluster’ı bu intent’lere göre kur |
| Internal linking ile entity authority | Şehir, rota, neighborhood, itinerary birbirini besler | Her city hub’dan stay, cheapest time, itinerary, walking route, tools linkleri ver |
| Image SEO + map UX | Travel’da görsel ve rota deneyimi fark yaratır | Gerçek `<img>`, alt metin, harita, tablo, route cards |
| Affiliate güven sinyali | Aşırı agresif CTA sıralamayı ve güveni düşürür | Affiliate bloklarını karar anından sonra, açıklama ile yerleştir |

## Rakip Analizi

| Rakip | Güçlü yönler | Zayıf yönler | Rotamio fırsatı |
|---|---|---|---|
| Tripadvisor | Büyük UGC tabanı, neighborhood/hotel intent’te güçlü, çok sayıda landing page | İçerik çok dağınık, karar kolaylaştırıcı editoryal kurgu zayıf, UX ağır | “best area to stay + budget + walkability + airport access” tek sayfada daha temiz sun |
| Lonely Planet | Güçlü editorial tone, itinerary ve city guide güveni yüksek | Tool zayıf, fiyat/veri entegrasyonu az, conversion path parçalı | Rehber + tool + affiliate’i tek akışta birleştir |
| Kayak | Tool/flight intent’te güçlü, keşif mantığı kuvvetli | Neighborhood, itinerary ve walking route derinliği zayıf | Search intent sonrası gezi karar katmanını sen al |
| Booking.com | Stay intent ve hotel inventory çok güçlü | Editorial content çoğu pazarda yüzeysel | “hangi bölgede kalmalı” cluster’larıyla üst huni trafiği çek |
| Google Travel / Google Maps | En güçlü local data ve map UX | Editoryal özgünlük yok, blog cluster mantığı zayıf | İnsan dilinde karar rehberi + map annotations ile ayrış |

## Site Mimarisi Önerisi

```text
/
├── /guides/
│   └── /guides/[city]/
│       ├── /best-areas-to-stay
│       ├── /cheapest-time-to-visit
│       ├── /best-neighborhoods-for-first-timers
│       ├── /airport-to-city
│       └── /budget-guide
├── /itineraries/
│   └── /itineraries/[city]/
│       ├── /1-day
│       ├── /3-days
│       ├── /weekend
│       └── /rainy-day
├── /walking-routes/
│   └── /walking-routes/[city]/
│       ├── /old-town
│       ├── /food-walk
│       ├── /sunset-route
│       └── /first-time-route
├── /budget-travel/
│   ├── /from-[origin]/
│   ├── /visa-free/
│   ├── /weekend-breaks/
│   └── /cheapest-cities/
├── /tools/
│   ├── /cheapest-time-to-travel/
│   ├── /best-area-to-stay/
│   ├── /walking-route-builder/
│   ├── /airport-compare/
│   └── /trip-budget-planner/
├── /rota/
│   └── /[origin]-[destination]
└── /blog/
    └── cluster destek yazıları
```

## Kategori Yapısı

| Ana kategori | Alt kategori | İşlev |
|---|---|---|
| walking routes | old town, food walk, waterfront, first-time walk | Harita odaklı üst huni + şehir içi affiliate |
| travel guides | where to stay, best neighborhoods, airport transfer, best time | Şehir otel dönüşümü için en güçlü cluster |
| budget travel | cheapest month, budget guide, cheap weekends, visa-free | Uçuş affiliate + orta huni karar içeriği |
| city itineraries | 1 day, 3 day, weekend, family, rainy-day | Discover ve gezi planlama intent’i |
| travel tools | cheapest month tool, stay selector, route map tool | Programmatic scale + tekrar ziyaret |

## İçerik Cluster Stratejisi

| Pillar | Spoke içerikler | Para sayfaları | İç linkleme kuralı |
|---|---|---|---|
| `[city] travel guide` | best areas, cheapest time, airport transfer, budget guide | hotel affiliate, city itinerary | Her guide sayfası diğer 4 core sayfaya link verir |
| `[city] itinerary` | 1 day, 3 days, weekend, rainy-day | neighborhood stay + activities | İtinerary’den stay ve walking route sayfalarına link |
| `[city] walking routes` | old town, food walk, sunset route, museum route | tour/activity affiliate, nearby hotel | Her route sayfası stay + itinerary + map tool’a link verir |
| `cheapest time to travel` | city bazlı, month bazlı, weather trade-off | flight affiliate, hotel deals | cheapest time sayfası route pages ve guides’a link verir |
| `best areas to stay` | family, nightlife, first-time, budget, luxury | hotel affiliate | stay pages city hub’ın en güçlü dönüşüm katmanı olur |

## Ölçekleme Kuralları
- `Walking route` şablonu: şehir, rota süresi, durak sayısı, zorluk, kahve molası, manzara noktası, çocuk arabası uygunluğu.
- `1 day / 3 day itinerary` şablonu: sabah / öğle / akşam planı, süre, ulaşım, yağmurlu hava alternatifi, neighborhood stay önerisi.
- `Cheapest time` şablonu: fiyat grafiği, omuz sezon, hava durumu trade-off, kalabalık seviyesi, flight/hotel price delta.
- `Best areas to stay` şablonu: kim için uygun, ortalama fiyat, toplu taşıma, güvenlik hissi, gece hayatı, yürünebilirlik.
- `Travel tool` şablonu: tool output + editoryal açıklama + affiliate block + FAQ + related guides.

## Tablo Lejandı
- `Trafik`: Çok Yüksek / Yüksek / Orta
- `Zorluk`: Düşük / Orta / Yüksek / Çok Yüksek
- `Schema` için temel kombinasyonlar: `Article`, `FAQPage`, `BreadcrumbList`, `ItemList`, `HowTo`, `SoftwareApplication`.

---

## 1. Walking Routes (20 Fikir)

| # | Başlık | Ana KW | Long-tail | Niyet | Trafik | H1/H2/H3 | Gerekli bölümler | Harita/rota | Affiliate | Kullanıcı değeri | Schema | İç link | Görsel/veri | Kelime | Zorluk |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Rome Walking Route Map: First-Timers için 1 Günde En İyi Rota | rome walking route map | rome self guided walking tour map; rome old town walking route; 1 day walking route rome | Informational | Yüksek | H1 Roma yürüyüş rotası; H2 rota özeti; H2 duraklar; H2 kahve/yemek; H2 map/GPX; H3 stop 1-8 | süre, mesafe, giriş ücretleri, tuvalet, çocuk arabası, offline map | Evet; interaktif map + GPX | stop 3 sonrası tour; finalde nearby hotel; optional eSIM | basılı ve mobil rota, zaman tasarrufu | Article + FAQPage + BreadcrumbList | Rome 1-day itinerary; best areas to stay Rome; cheapest time Rome | harita, durak tablosu, süre çizelgesi | 2200-2800 | Orta |
| 2 | Paris Left Bank Walking Route Map: Kafe ve Manzara Odaklı Günlük Rota | paris walking route map | left bank walking route paris; paris cafe walking tour map; paris walking map pdf | Informational | Yüksek | H1 Paris Left Bank route; H2 overview; H2 stop order; H2 food stops; H2 rain option; H3 stop mini-notes | route timing, toilets, café list, viewpoint list, rainy fallback | Evet | cafe/activity affiliate; hotel CTA near Saint-Germain | neighborhood hissi + pratik rota | Article + FAQPage + BreadcrumbList | Paris 1 day itinerary; where to stay Paris | route map, stop photos, timing table | 2200-2700 | Orta |
| 3 | Istanbul Old City Walking Route Map: Sultanahmet’te 1 Günlük Yürüyüş | istanbul walking route map | sultanahmet walking route; istanbul old city walking map; istanbul self guided walk | Informational | Yüksek | H1 Istanbul old city route; H2 map; H2 stop-by-stop; H2 prayer/crowd timing; H2 food; H3 stop tips | namaz saatleri, bilet kuyruğu, tramvay bağlantısı, ayakkabı/örtü notları | Evet | museum pass; hotel CTA in Sultanahmet; airport transfer | ilk kez gelen için gerçek rota kolaylığı | Article + FAQPage + BreadcrumbList | Istanbul 1 day itinerary; best areas to stay Istanbul | harita, queue tips, mini table | 2300-3000 | Orta |
| 4 | London Walking Route Map: Westminster’dan South Bank’e En Güzel Hat | london walking route map | london self guided walk map; westminster south bank walk; one day london walking route | Informational | Yüksek | H1 London route; H2 key stops; H2 photo points; H2 kids version; H3 stop 1-7 | bridge views, restroom map, weather layer, stroller notes | Evet | London Eye/tour CTA; South Bank hotel block | ücretsiz ve ikonik rota | Article + FAQPage + BreadcrumbList | London 1 day; cheapest time London | route map, skyline shots, distance table | 2200-2800 | Yüksek |
| 5 | Barcelona Gothic Quarter Walking Route Map: İlk Kez Gelenler İçin | barcelona walking route map | gothic quarter walking route; barcelona old town walking map; barcelona self guided walk | Informational | Yüksek | H1 Barcelona Gothic route; H2 route logic; H2 stop list; H2 tapas stops; H3 shortcuts | crowd timing, siesta notes, scam alerts, tapas shortlist | Evet | tapas tour; hotel CTA in El Born/Gothic | semt hissi + güvenlik uyarısı | Article + FAQPage + BreadcrumbList | Barcelona 3 days; where to stay Barcelona | harita, tapas table, scam tips box | 2200-2800 | Orta |
| 6 | Prague Old Town Walking Route Map: Charles Bridge ve Castle Hattı | prague walking route map | prague walking tour map; old town charles bridge walk; prague castle walking route | Informational | Yüksek | H1 Prague walking map; H2 bridge-to-castle route; H2 steps; H2 crowds; H3 photo points | elevation note, sunrise/sunset option, tram fallback | Evet | castle ticket/tour; Mala Strana hotel block | güzergâh + kalabalık yönetimi | Article + FAQPage + BreadcrumbList | Prague 1 day; cheapest time Prague | route map, incline note, viewpoints table | 2200-2700 | Orta |
| 7 | Budapest Danube Walking Route Map: Buda ve Pest Manzaralı Hat | budapest walking route map | budapest danube walking route; budapest self guided walk; budapest riverside route | Informational | Orta-Yüksek | H1 Budapest riverside route; H2 overview; H2 stops; H2 night version; H3 best viewpoints | river crossing options, night safety, coffee stops | Evet | river cruise CTA; hotel CTA by District V | gündüz/gece alternatifleri | Article + FAQPage + BreadcrumbList | Budapest 3 days; best areas Budapest | day/night comparison table | 2200-2600 | Orta |
| 8 | Lisbon Miradouros Walking Route Map: En İyi Seyir Noktaları Yürüyüşü | lisbon walking route map | lisbon miradouros walking route; lisbon viewpoint walking map; lisbon self guided walk | Informational | Orta-Yüksek | H1 Lisbon viewpoints route; H2 map; H2 climbs; H2 tram shortcuts; H3 miradouro notes | yokuş seviyesi, tram fallback, sunset timing | Evet | tuk-tuk/tour CTA; Alfama hotel CTA | yokuş zorluğunu açık anlatır | Article + FAQPage + BreadcrumbList | Lisbon 3 days; where to stay Lisbon | incline table, map, sunset photo set | 2200-2700 | Orta |
| 9 | Amsterdam Canal Walking Route Map: Müzeler ve Kanallar için En Temiz Hat | amsterdam walking route map | amsterdam canal walk map; amsterdam self guided route; museum quarter walking route | Informational | Yüksek | H1 Amsterdam canal route; H2 route zones; H2 stop plan; H2 museum detours; H3 cafe notes | bridge/photo points, rain fallback, stroller-friendliness | Evet | canal cruise; hotel CTA near Jordaan/Museumplein | çok yürünebilir rota kararı | Article + FAQPage + BreadcrumbList | Amsterdam 1 day; best areas Amsterdam | canal map, stop table, rain alt box | 2200-2700 | Yüksek |
| 10 | Vienna Imperial Center Walking Route Map: Saray ve Kafe Odaklı Hat | vienna walking route map | vienna self guided walk; vienna center walking route; vienna coffeehouse walking map | Informational | Orta | H1 Vienna route; H2 route map; H2 imperial stops; H2 cafe stops; H3 ticket notes | queue timing, cafe break plan, winter option | Evet | concert/tour CTA; Innere Stadt hotel CTA | tarihi merkez + mola planı | Article + FAQPage + BreadcrumbList | Vienna 1 day; best areas Vienna | harita, queue tips, cafe table | 2100-2600 | Orta |
| 11 | Tokyo Walking Route Map: Shibuya’dan Harajuku’ya Kolay Günlük Rota | tokyo walking route map | shibuya harajuku walking route; tokyo self guided walk; tokyo day walk map | Informational | Yüksek | H1 Tokyo route; H2 district flow; H2 stops; H2 food breaks; H3 subway exits | station exits, vending/restroom notes, rainy version | Evet | attraction pass; hotel CTA around Shibuya | karmaşık şehri sadeleştirir | Article + FAQPage + BreadcrumbList | Tokyo 3 days; where to stay Tokyo | district map, station tips, route table | 2400-3000 | Yüksek |
| 12 | New York Lower Manhattan Walking Route Map: First-Time NYC Walk | new york walking route map | lower manhattan walking route; nyc self guided walk; new york day walk map | Informational | Yüksek | H1 NYC route; H2 route order; H2 key landmarks; H2 ferry/viewpoints; H3 coffee/rest stops | security/time checks, subway fallback, ferry timing | Evet | observatory/tour CTA; hotel CTA lower Manhattan vs Midtown | ilk kez gelen için net rota | Article + FAQPage + BreadcrumbList | New York 1 day; best areas NYC | route map, cost table, skyline visuals | 2400-3000 | Çok Yüksek |
| 13 | Berlin Street Art Walking Route Map: Kreuzberg ve Mitte | berlin walking route map | berlin street art walk; kreuzberg walking route; berlin self guided map | Informational | Orta | H1 Berlin street art route; H2 neighborhoods; H2 murals; H2 cafes; H3 etiquette/safety | mural updates, coffee stops, U-Bahn fallback | Evet | street art tour CTA; Kreuzberg hotel CTA | farklı angle ile rekabeti düşürür | Article + FAQPage + BreadcrumbList | Berlin 3 days; budget Berlin | mural gallery, stop table | 2100-2600 | Orta |
| 14 | Tbilisi Old Town Walking Route Map: Balkonlu Sokaklar ve Kale Hattı | tbilisi walking route map | tbilisi walking route; old town tbilisi map; self guided walk tbilisi | Informational | Orta | H1 Tbilisi route; H2 map; H2 old town stops; H2 sulfur bath detour; H3 cable car option | cobblestone note, evening safety, bath booking tips | Evet | bath/tour CTA; hotel CTA in Old Tbilisi | düşük rekabet + yüksek fayda | Article + FAQPage + BreadcrumbList | Tbilisi 3 days; budget Tbilisi | map, slope note, old town photo set | 2000-2500 | Düşük-Orta |
| 15 | Sarajevo Walking Route Map: Başçarşı’dan Sarı Tabya’ya | sarajevo walking route map | sarajevo self guided walk; bascarsija walking route; sarajevo old town map | Informational | Orta | H1 Sarajevo walk; H2 route map; H2 stops; H2 coffee/cevapi; H3 history context | hill option, prayer timing, war history context | Evet | walking tour CTA; hotel CTA in Baščaršija | Balkan cluster için çok değerli | Article + FAQPage + BreadcrumbList | Sarajevo guide; visa-free Balkans | map, food stops, history callouts | 2000-2500 | Düşük-Orta |
| 16 | Copenhagen Walking Route Map: Nyhavn ve Center için 1 Günlük Hat | copenhagen walking route map | copenhagen self guided walk; nyhavn walking route; one day walk copenhagen | Informational | Orta | H1 Copenhagen route; H2 route; H2 canals; H2 coffee stops; H3 bike/pedestrian notes | weather layer, wind note, canal stop tips | Evet | canal tour CTA; hotel CTA in Indre By | expensive city için verimli gün planı | Article + FAQPage + BreadcrumbList | Copenhagen 1 day; cheapest time Copenhagen | map, budget notes, canal table | 2100-2600 | Orta |
| 17 | Singapore Walking Route Map: Marina Bay’dan Gardens by the Bay’e | singapore walking route map | marina bay walking route; singapore self guided walk; singapore evening walk map | Informational | Orta | H1 Singapore route; H2 day vs night; H2 key stops; H2 food courts; H3 heat tips | humidity/heat notes, shaded sections, MRT fallback | Evet | ticket CTA; hotel CTA Marina Bay vs Bugis | sıcaklık ve saatleme faydası | Article + FAQPage + BreadcrumbList | Singapore 3 days; where to stay Singapore | map, heat table, night photo set | 2200-2600 | Orta |
| 18 | Dubrovnik Old Town Walking Route Map: Walls + Old Town Combo | dubrovnik walking route map | dubrovnik old town walking route; dubrovnik self guided walk; dubrovnik walls route | Informational | Orta | H1 Dubrovnik route; H2 map; H2 walls timing; H2 crowds; H3 sea-view stops | cruise crowd timing, ticket queue notes, heat warning | Evet | walls ticket/tour CTA; Old Town hotel CTA | kalabalık yönetimi + verimli rota | Article + FAQPage + BreadcrumbList | Dubrovnik 1 day; Croatia budget guide | queue table, heat warning box | 2100-2500 | Orta |
| 19 | Naples Historic Center Walking Route Map: Pizza Stops ile Birlikte | naples walking route map | naples self guided walk; historic center naples route; naples food walking map | Informational | Orta | H1 Naples route; H2 route map; H2 food stops; H2 safety notes; H3 timing | safety-by-block note, pizza stops, metro fallback | Evet | food tour CTA; hotel CTA in Centro Storico | food + route birleşimi | Article + FAQPage + BreadcrumbList | Naples budget guide; where to stay Naples | food table, safety notes | 2200-2700 | Orta |
| 20 | Athens Walking Route Map: Acropolis, Plaka ve Sunset Tepesi | athens walking route map | athens self guided walk; acropolis plaka walking route; athens day walk map | Informational | Yüksek | H1 Athens route; H2 route plan; H2 ticket timing; H2 sunset; H3 food stops | heat warning, ticket booking, hill difficulty | Evet | Acropolis ticket/tour; Plaka hotel CTA | antik merkezde zaman kazandırır | Article + FAQPage + BreadcrumbList | Athens 1 day; best areas Athens | heat chart, ticket table | 2200-2800 | Orta |

## 2. Travel Guides (20 Fikir)

| # | Başlık | Ana KW | Long-tail | Niyet | Trafik | H1/H2/H3 | Gerekli bölümler | Harita/rota | Affiliate | Kullanıcı değeri | Schema | İç link | Görsel/veri | Kelime | Zorluk |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 21 | Best Areas to Stay in Rome: First-Time, Budget, Family, Nightlife | best areas to stay in rome | where to stay in rome first time; best neighborhoods rome; rome hotel area guide | Transactional assist | Çok Yüksek | H1 best areas Rome; H2 quick answer; H2 neighborhood compare; H2 first-time; H2 budget; H3 pros/cons | who it suits, avg nightly rate, transport, walkability, safety feel | Evet; neighborhood map | hotel widgets under each neighborhood; final compare table | stay decision faster, reduces booking anxiety | Article + FAQPage + BreadcrumbList + ItemList | Rome guide; Rome itinerary; airport to city Rome | map, compare table, price bands | 2600-3400 | Yüksek |
| 22 | Best Areas to Stay in Paris: Neighborhood Guide for Every Budget | best areas to stay in paris | where to stay in paris first time; paris arrondissement guide; best neighborhoods paris | Transactional assist | Çok Yüksek | H1 best areas Paris; H2 arrondissement basics; H2 best for first-time; H2 budget; H2 luxury; H3 avoid/consider | arrondissement explanation, metro access, safety, nightlife | Evet | hotel CTA per arrondissement; map near final | major confusion reducer | Article + FAQPage + BreadcrumbList + ItemList | Paris itinerary; cheapest time Paris | arrondissement map, table, price range chart | 2800-3600 | Çok Yüksek |
| 23 | Best Areas to Stay in London: First-Time Visitors için Net Bölge Rehberi | best areas to stay in london | where to stay in london first time; best neighborhood london tourists; london hotel area guide | Transactional assist | Çok Yüksek | H1 best areas London; H2 by travel style; H2 transport; H2 budgets; H3 district pros/cons | airport access, Tube convenience, noise, family fit | Evet | hotel blocks by district | high-conversion stay query | Article + FAQPage + BreadcrumbList + ItemList | London 3 days; Heathrow to city | district map, transit time table | 2800-3600 | Çok Yüksek |
| 24 | Best Areas to Stay in Istanbul: Avrupa Yakası mı Anadolu mu? | best areas to stay in istanbul | where to stay in istanbul first time; best neighborhoods in istanbul; istanbul hotel area guide | Transactional assist | Çok Yüksek | H1 Istanbul stay guide; H2 European vs Asian side; H2 neighborhood compare; H2 family/nightlife; H3 ferry/transit | hilliness, ferry access, nightlife, historical access | Evet | hotel CTAs by Karaköy, Sultanahmet, Kadıköy | high local + international intent | Article + FAQPage + BreadcrumbList + ItemList | Istanbul itinerary; airport transfer | side comparison map, transit matrix | 2600-3400 | Yüksek |
| 25 | Best Areas to Stay in Barcelona: Beach, Gothic, Eixample, Gràcia | best areas to stay in barcelona | where to stay in barcelona first time; best neighborhoods barcelona; barcelona hotel area guide | Transactional assist | Yüksek | H1 best areas Barcelona; H2 neighborhood by vibe; H2 budget; H2 beach; H3 pros/cons | safety, beach access, nightlife, metro | Evet | hotel CTA under each area | travel style matching | Article + FAQPage + BreadcrumbList + ItemList | Barcelona 3 days; Gothic route | neighborhood map, vibe table | 2500-3200 | Yüksek |
| 26 | Best Areas to Stay in Prague: Old Town mı Vinohrady mi? | best areas to stay in prague | where to stay in prague; prague neighborhoods guide; best area prague first time | Transactional assist | Yüksek | H1 Prague stay guide; H2 quick picks; H2 old town; H2 budget/local feel; H3 transport | tram access, crowd/noise, price spread | Evet | hotel widgets by district | city break conversion | Article + FAQPage + BreadcrumbList + ItemList | Prague itinerary; cheapest time Prague | district map, budget table | 2300-3000 | Orta |
| 27 | Best Areas to Stay in Amsterdam: Canals, Museums, Budget Picks | best areas to stay in amsterdam | where to stay in amsterdam; best neighborhoods amsterdam; amsterdam hotel area guide | Transactional assist | Yüksek | H1 Amsterdam stay; H2 canal belt; H2 museum quarter; H2 budget; H3 who should stay where | crowd, tram access, family fit, nightlife | Evet | hotel CTA in Jordaan/Museumplein/De Pijp | high intent + clear monetization | Article + FAQPage + BreadcrumbList + ItemList | Amsterdam itinerary; free things Amsterdam | neighborhood map, price bands | 2500-3200 | Yüksek |
| 28 | Best Areas to Stay in Dubai: Marina, Downtown, Deira, Palm | best areas to stay in dubai | where to stay in dubai first time; best neighborhoods dubai; dubai hotel area guide | Transactional assist | Yüksek | H1 Dubai stay guide; H2 area compare; H2 beach/business/family; H3 transit/cost | family fit, beach access, metro/taxi reliance, cost | Evet | hotel CTA by area | simplifies an overwhelming market | Article + FAQPage + BreadcrumbList + ItemList | Dubai 3 days; cheapest month Dubai | area map, taxi cost table | 2400-3200 | Yüksek |
| 29 | Cheapest Time to Visit Rome: Fiyat, Hava ve Kalabalık Dengesi | cheapest time to visit rome | cheapest month to go to rome; best month rome budget; when is rome cheapest | Informational + transactional | Yüksek | H1 cheapest time Rome; H2 month-by-month; H2 flight vs hotel; H2 weather trade-off; H3 shoulder season | monthly price curve, crowd level, event peaks | Hayır; month matrix | hotel & flight CTA after best months | actionable timing for booking | Article + FAQPage + BreadcrumbList | Rome stay guide; Rome itinerary | month table, price chart, crowd heatmap | 2200-2800 | Orta |
| 30 | Cheapest Time to Visit Paris: En Ucuz Ay mı, En Mantıklı Ay mı? | cheapest time to visit paris | cheapest month to go to paris; when is paris cheapest; paris budget season | Informational + transactional | Çok Yüksek | H1 cheapest time Paris; H2 cheapest months; H2 weather trade-off; H2 hotel vs flight; H3 event impacts | school holidays, rain, crowd, average savings | Hayır | flight CTA after cheapest months; hotel CTA after shoulder season | timing + expectation management | Article + FAQPage + BreadcrumbList | Paris stay guide; Paris itinerary | month matrix, price trend | 2200-2800 | Yüksek |
| 31 | Cheapest Time to Visit London: Flight ve Hotel Fiyatları Ne Zaman Düşer? | cheapest time to visit london | cheapest month to go to london; when is london cheapest; london low season travel | Informational + transactional | Yüksek | H1 cheapest time London; H2 price dips; H2 weather; H2 holiday effects; H3 best value months | rain/cold trade-off, holiday spikes, airport price notes | Hayır | flight CTA after airport section; hotel CTA by month | cost vs weather decision | Article + FAQPage + BreadcrumbList | London stay; Heathrow guide | line chart, month table | 2200-2800 | Yüksek |
| 32 | Cheapest Time to Visit Istanbul: Yerli ve Yabancı Gezgin için En Mantıklı Dönem | cheapest time to visit istanbul | cheapest month istanbul; when is istanbul cheapest; istanbul low season | Informational + transactional | Yüksek | H1 cheapest time Istanbul; H2 domestic/intl season; H2 weather; H2 hotel/flight; H3 crowd patterns | holiday peaks, cruise season, winter upsides | Hayır | hotel CTA after district section | local expertise signal | Article + FAQPage + BreadcrumbList | Istanbul stay guide; airport transfer | month chart, crowd table | 2200-2800 | Orta |
| 33 | Cheapest Time to Visit Tokyo: Sakura Dışı En İyi Değer Dönemleri | cheapest time to visit tokyo | cheapest month tokyo; when is tokyo cheapest; best value month tokyo | Informational + transactional | Yüksek | H1 cheapest time Tokyo; H2 monthly cost curve; H2 weather/events; H2 hotel vs flight; H3 Golden Week impact | event-driven spikes, humidity/cold trade-off | Hayır | flight CTA after off-peak months; hotel CTA by district | cost clarity in a complex market | Article + FAQPage + BreadcrumbList | Tokyo stay guide; Tokyo 3 days | month grid, event overlay | 2300-2900 | Yüksek |
| 34 | Is Tbilisi Worth Visiting in 2026? Kimler için Gerçekten Mantıklı | is tbilisi worth visiting | is tbilisi worth visiting from turkey; tbilisi worth it city break; tbilisi travel guide | Informational | Orta | H1 is Tbilisi worth visiting; H2 who should go; H2 pros/cons; H2 budget; H3 route fit | cost, flight time, old town feel, visa ease | Hayır | hotel CTA after who-should-go | strong intent for Balkans/Caucasus cluster | Article + FAQPage + BreadcrumbList | Tbilisi itinerary; budget Tbilisi | pros-cons table, cost snapshot | 1800-2300 | Düşük-Orta |
| 35 | Best Things to Do in Sarajevo: Kısa Kaçış İçin En Mantıklı Plan | things to do in sarajevo | best things to do sarajevo 3 days; sarajevo city break guide | Informational | Orta | H1 things to do Sarajevo; H2 top sights; H2 1-day plan; H2 food; H3 practical tips | old town, war history, coffee, cable car | Evet; mini city map | tour CTA; hotel CTA after old town | supports Balkans monetization | Article + FAQPage + BreadcrumbList + ItemList | Sarajevo walking route; visa-free Balkans | map, attraction list, cost table | 2200-2800 | Orta |
| 36 | Where to Stay in Cappadocia: Göreme mi Uçhisar mı Ürgüp mü? | where to stay in cappadocia | best areas to stay cappadocia; goreme vs uchisar vs urgup | Transactional assist | Yüksek | H1 where to stay Cappadocia; H2 area compare; H2 sunrise/balloon access; H3 who each area suits | balloon view, car need, quietness, budget | Evet | hotel blocks by town; balloon tour CTA | very commercial stay query | Article + FAQPage + BreadcrumbList + ItemList | Cappadocia itinerary; cheapest time Cappadocia | compare table, map, balloon access notes | 2300-3000 | Orta-Yüksek |
| 37 | Best Areas to Stay in Antalya: Kaleiçi, Lara, Konyaaltı, Belek | best areas to stay in antalya | where to stay in antalya first time; antalya neighborhood guide | Transactional assist | Yüksek | H1 Antalya stay guide; H2 district compare; H2 beaches; H2 families; H3 transport | beach access, resort vs city, airport transfer | Evet | hotel widgets by district | local leisure + affiliate intent | Article + FAQPage + BreadcrumbList + ItemList | Antalya guide; airport to hotel | area map, resort/city table | 2300-3000 | Orta |
| 38 | Best Areas to Stay in Bangkok: Sukhumvit, Silom, Riverside, Old Town | best areas to stay in bangkok | where to stay in bangkok first time; best neighborhoods bangkok | Transactional assist | Yüksek | H1 Bangkok stay guide; H2 district compare; H2 nightlife/family; H3 BTS/MRT access | transport, nightlife noise, budget spread | Evet | hotel CTA under each district | strong hotel monetization | Article + FAQPage + BreadcrumbList + ItemList | Bangkok 3 days; cheapest month Bangkok | district map, transit chart | 2500-3200 | Yüksek |
| 39 | Best Areas to Stay in New York: Midtown mı Lower Manhattan mı Brooklyn mi? | best areas to stay in new york | where to stay in new york first time; best neighborhoods nyc; nyc hotel area guide | Transactional assist | Çok Yüksek | H1 NYC stay guide; H2 district compare; H2 budget reality; H2 family/nightlife; H3 transit | subway convenience, noise, family fit, price reality | Evet | hotel widgets by district | top commercial query | Article + FAQPage + BreadcrumbList + ItemList | NYC itinerary; airport to city NYC | district map, budget bands | 2800-3600 | Çok Yüksek |
| 40 | Best Areas to Stay in Athens: Plaka, Koukaki, Syntagma, Monastiraki | best areas to stay in athens | where to stay in athens first time; athens neighborhood guide | Transactional assist | Yüksek | H1 Athens stay guide; H2 district compare; H2 Acropolis access; H2 nightlife; H3 who should stay where | hilliness, metro, noise, sunset access | Evet | hotel blocks by district | fits itinerary + stay cluster well | Article + FAQPage + BreadcrumbList + ItemList | Athens itinerary; walking route Athens | neighborhood map, pros-cons table | 2300-3000 | Orta |

## 3. Budget Travel (20 Fikir)

| # | Başlık | Ana KW | Long-tail | Niyet | Trafik | H1/H2/H3 | Gerekli bölümler | Harita/rota | Affiliate | Kullanıcı değeri | Schema | İç link | Görsel/veri | Kelime | Zorluk |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | Istanbul’dan Gidilebilecek En Ucuz Avrupa Şehirleri | cheapest cities from istanbul | cheap european cities from istanbul; cheapest flights from istanbul europe | Informational + transactional | Yüksek | H1 cheapest cities from Istanbul; H2 top list; H2 by month; H2 visa-free picks; H3 city cards | flight time, avg budget, visa, airport pair | Evet; route map | flight CTA per city; hotel CTA in city cards | origin-based discovery | Article + FAQPage + BreadcrumbList + ItemList | visa-free from Turkey; cheapest month guides | map, compare table, price bars | 2200-2800 | Orta |
| 42 | Türkiye’den Vizesiz Gidilebilecek En Ucuz Ülkeler | cheapest visa free countries from turkey | visa free cheap countries from turkey; cheapest visa free flights turkey | Informational + transactional | Yüksek | H1 visa-free cheap countries; H2 country list; H2 best months; H2 flight time; H3 city picks | visa note, currency, avg hotel price | Evet | flight CTA after each country; hotel CTA by city | strong top-funnel + affiliate bridge | Article + FAQPage + BreadcrumbList + ItemList | visa-free routes; cheapest weekends | country table, budget chart | 2300-2900 | Orta |
| 43 | Paris on a Budget: 3 Günde Gerçekçi Harcama Rehberi | paris budget travel | paris on a budget; budget paris itinerary; how much does paris cost | Informational + transactional | Yüksek | H1 Paris budget guide; H2 daily cost; H2 cheap stays; H2 free things; H3 sample budget | food, transport, museum, stay costs | Hayır | hotel CTA in budget districts | realistic cost planning | Article + FAQPage + BreadcrumbList | cheapest time Paris; where to stay Paris | cost table, daily sample budget | 2200-2800 | Yüksek |
| 44 | Rome Budget Breakdown: 2-3 Günlük Roma Kaça Mal Olur? | rome budget travel | how much does rome cost; rome budget guide; budget rome itinerary | Informational + transactional | Yüksek | H1 Rome budget; H2 fixed costs; H2 optional costs; H2 cheap hotels; H3 budget levels | transport, attraction pass, food, coffee | Hayır | budget hotel CTA; attraction pass CTA | cost transparency | Article + FAQPage + BreadcrumbList | Rome stay; Rome cheapest time | budget table, sample itinerary | 2200-2700 | Orta |
| 45 | London on a Budget: 3 Günde Nasıl Daha Az Harcarsın? | london budget travel | london budget itinerary; cheap london trip; how much does london cost | Informational + transactional | Yüksek | H1 London budget; H2 cheap areas; H2 transport; H2 free museums; H3 hidden costs | airport transfer cost, contactless caps, free museums | Hayır | budget hotel CTA; airport transfer affiliate | decision support in expensive city | Article + FAQPage + BreadcrumbList | London stay; free things London | cost matrix, free activities table | 2300-2900 | Yüksek |
| 46 | Istanbul’dan En Uygun Hafta Sonu Kaçışları | cheap weekend trips from istanbul | weekend trips from istanbul by plane; cheap weekend getaways turkey | Informational + transactional | Yüksek | H1 cheap weekend trips; H2 by flight time; H2 by budget; H2 visa-free; H3 city mini-guides | max flight duration, best Friday-Sunday routes | Evet | flight CTA per city; weekend hotel CTA | fast decision content | Article + FAQPage + BreadcrumbList + ItemList | weekend tool; 1-day itineraries | map, weekend matrix, price table | 2200-2800 | Orta |
| 47 | Dubai’ye Gitmek İçin En Ucuz Ay Hangisi? | cheapest month to fly to dubai | cheapest time to fly to dubai; dubai cheapest month | Informational + transactional | Orta-Yüksek | H1 cheapest month Dubai; H2 month curve; H2 weather trade-off; H2 hotel prices; H3 Ramadan/events | flight + hotel delta, heat trade-off | Hayır | flight CTA after chart; hotel CTA after month picks | specific monetizable timing query | Article + FAQPage + BreadcrumbList | Dubai stay guide; Dubai itinerary | month chart, heat table | 1800-2300 | Orta |
| 48 | Bangkok’a Gitmek İçin En Ucuz Ay Hangisi? | cheapest month to fly to bangkok | cheapest time to fly bangkok; bangkok cheapest month | Informational + transactional | Orta-Yüksek | H1 cheapest month Bangkok; H2 monthly dip; H2 rain trade-off; H2 hotel deals; H3 festivals | rain vs savings, shoulder seasons, events | Hayır | flight CTA; hotel CTA | specific booking help | Article + FAQPage + BreadcrumbList | Bangkok stay; Bangkok 3 days | price chart, rain calendar | 1800-2300 | Orta |
| 49 | Bali’ye Ucuz Uçak Bileti Nasıl Bulunur? | cheap flights to bali | how to find cheap flights to bali; best month cheap bali flight | Informational + transactional | Yüksek | H1 cheap flights Bali; H2 cheapest months; H2 nearby airports; H2 stopover strategy; H3 mistake fares | flex dates, nearby airport, shoulder season, split-ticket caveats | Evet; route map | flight affiliate throughout | strong affiliate potential | Article + FAQPage + BreadcrumbList | Bali guide; airport compare tool | route map, fare strategy table | 2200-2800 | Yüksek |
| 50 | Barcelona’da Budget Kalınacak En İyi Bölgeler | budget areas to stay in barcelona | cheap areas to stay in barcelona; budget neighborhoods barcelona | Transactional assist | Orta-Yüksek | H1 budget areas Barcelona; H2 cheapest practical areas; H2 avoid; H2 transport; H3 area picks | safety, metro, late-night noise, airport access | Evet | budget hotel widgets | high hotel conversion | Article + FAQPage + BreadcrumbList + ItemList | Barcelona stay guide; budget Barcelona | map, budget bands, pros-cons | 2000-2500 | Orta |
| 51 | Prague Budget Itinerary: 2-3 Günlük Ucuz Prag Planı | prague budget itinerary | budget prague itinerary; prague on a budget 3 days | Informational + transactional | Orta | H1 Prague budget itinerary; H2 day plan; H2 cheap eats; H2 transport; H3 optional upgrades | daily budget, transport pass, beer/food cost | Evet; mini route | hotel CTA + activity CTA | itinerary + budget birleşimi | Article + FAQPage + BreadcrumbList | Prague 3 days; cheapest time Prague | daily budget table, route map | 2100-2500 | Orta |
| 52 | Tiflis’te 3 Gün Kaça Mal Olur? | how much does 3 days in tbilisi cost | tbilisi budget travel; tbilisi trip cost from turkey | Informational + transactional | Orta | H1 Tbilisi trip cost; H2 transport; H2 food; H2 stays; H3 sample budget | local currency, SIM, airport transfer, bath cost | Hayır | hotel CTA; transfer CTA | very practical, low competition | Article + FAQPage + BreadcrumbList | Tbilisi itinerary; visa-free routes | budget table, currency box | 1800-2200 | Düşük-Orta |
| 53 | Amsterdam’da Ücretsiz Yapılacak En İyi Şeyler | free things to do in amsterdam | amsterdam free attractions; free amsterdam itinerary | Informational | Yüksek | H1 free things Amsterdam; H2 top free stops; H2 free museums/days; H2 route combo; H3 tips | weather fallback, museum free days, best park route | Evet; mini map | hotel CTA around free route areas | supports budget cluster | Article + FAQPage + BreadcrumbList + ItemList | Amsterdam itinerary; budget Amsterdam | map, free list table | 2000-2400 | Yüksek |
| 54 | Londra’ya Uçarken En Ucuz Havalimanı Hangisi? | cheapest airport to fly into london | gatwick vs stansted vs heathrow cheapest; cheapest london airport | Informational + transactional | Yüksek | H1 cheapest London airport; H2 airport compare; H2 transfer costs; H2 when each wins; H3 route examples | airport transfer cost, airline mix, city access time | Evet; airport map | flight CTA after compare table | huge practical value | Article + FAQPage + BreadcrumbList | airport compare tool; London stay | compare table, airport map, transfer chart | 2200-2800 | Yüksek |
| 55 | Tokyo’da En Ucuz Ulaşım Nasıl Kullanılır? | tokyo budget transport | cheapest way to get around tokyo; tokyo subway cost guide | Informational | Orta-Yüksek | H1 Tokyo transport budget; H2 IC cards; H2 metro vs JR; H2 airport transfer; H3 pass myths | pass decision rules, airport cost, line confusion | Evet; transit map | airport transfer affiliate; stay CTA by transit-friendly area | high utility | Article + FAQPage + BreadcrumbList | Tokyo stay; Tokyo itinerary | transit table, airport cost chart | 2200-2700 | Orta |
| 56 | Naples Budget Food Guide: Ucuz Ama İyi Ne Yenilir? | naples budget food guide | cheap food in naples; naples budget eats; naples food guide budget | Informational + transactional | Orta | H1 Naples budget food; H2 cheapest classics; H2 where by area; H2 timing; H3 price guide | pizza, pastries, coffee, scam traps | Evet; food walk map | food tour CTA; hotel CTA in food-friendly areas | cheap local food angle | Article + FAQPage + BreadcrumbList | Naples walking route; Naples stay | map, dish price table | 1800-2300 | Düşük-Orta |
| 57 | Istanbul’dan Backpacking Balkans Rotası: En Uygun Sıralama | balkans backpacking route from istanbul | budget balkans route from turkey; backpacking balkans itinerary | Informational + transactional | Orta-Yüksek | H1 Balkans backpacking route; H2 route order; H2 cost by city; H2 visa/free; H3 transport logic | border logic, budget, travel times, 7-10 day options | Evet; route map | hostel/hotel CTA per city; bus/flight CTA | high linkable asset | Article + FAQPage + BreadcrumbList | visa-free Balkans; Sarajevo/Tbilisi guides | route map, budget matrix | 2400-3000 | Orta |
| 58 | Türkiye’den En Ucuza Gidilebilecek Yunan Sahil Şehirleri | cheap greek beach cities from turkey | cheapest greek islands from turkey; budget greece cities from turkey | Informational + transactional | Yüksek | H1 cheap Greek beach cities; H2 top picks; H2 ferry/flight choice; H2 best months; H3 city cards | visa note, beach quality, ferry vs flight | Evet | ferry/flight CTA; hotel CTA per city | seasonal discovery content | Article + FAQPage + BreadcrumbList + ItemList | Greece cheapest month; beach itineraries | map, compare cards, month table | 2200-2800 | Orta |
| 59 | Lisbon’da Budget Kalmak İçin En Mantıklı Bölgeler | budget areas to stay in lisbon | cheap neighborhoods lisbon; where to stay in lisbon budget | Transactional assist | Orta-Yüksek | H1 budget Lisbon stay; H2 cheap but practical areas; H2 transport; H2 hills; H3 picks | slope level, tram access, tourist density | Evet | hotel widgets by area | hotel conversion + real utility | Article + FAQPage + BreadcrumbList + ItemList | Lisbon stay guide; Lisbon budget | map, hill difficulty table | 1900-2400 | Orta |
| 60 | Aileler için Avrupa’da Ucuz City Break Şehirleri | cheap family city breaks europe | budget family city breaks europe; cheap europe trips with kids | Informational + transactional | Orta-Yüksek | H1 cheap family city breaks; H2 city shortlist; H2 why family-friendly; H2 budget bands; H3 stay picks | stroller-friendliness, direct flight time, child costs | Evet | hotel CTA family areas; flight CTA | family travel monetization | Article + FAQPage + BreadcrumbList + ItemList | family itineraries; best areas to stay | compare table, family icons, map | 2200-2700 | Orta |

## 4. City Itineraries (20 Fikir)

| # | Başlık | Ana KW | Long-tail | Niyet | Trafik | H1/H2/H3 | Gerekli bölümler | Harita/rota | Affiliate | Kullanıcı değeri | Schema | İç link | Görsel/veri | Kelime | Zorluk |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 61 | 1 Day in Rome: First-Time Visitors için Saat Saat Plan | 1 day in rome itinerary | rome itinerary 1 day; rome one day guide; rome day plan | Informational + transactional | Çok Yüksek | H1 1 day Rome; H2 morning; H2 lunch; H2 afternoon; H2 evening; H3 optional swaps | route order, ticket timing, coffee/toilet stops, map | Evet | skip-the-line CTA; hotel CTA if arriving night before | highest-intent planning content | Article + FAQPage + BreadcrumbList + ItemList | Rome stay; Rome walking route | itinerary map, time blocks, cost table | 2200-2800 | Yüksek |
| 62 | 3 Days in Rome: Haritalı ve Yorucu Olmayan Plan | 3 days in rome itinerary | rome itinerary 3 days; rome 3 day plan; what to do in rome 3 days | Informational + transactional | Çok Yüksek | H1 3 days Rome; H2 day 1/2/3; H2 where to stay; H3 food stops | pacing, booking order, neighborhood suggestion | Evet | multi-day pass CTA; hotel CTA | longer stay, higher hotel conversion | Article + FAQPage + BreadcrumbList + ItemList | Rome stay; cheapest time Rome | day-by-day tables, maps | 2600-3400 | Yüksek |
| 63 | 1 Day in Paris: İlk Günde Şehri Dağılmadan Görme Planı | 1 day in paris itinerary | paris itinerary 1 day; paris one day guide | Informational + transactional | Çok Yüksek | H1 1 day Paris; H2 morning route; H2 lunch; H2 sunset; H3 quick alternatives | transit, cafe stops, rain backup | Evet | Seine cruise/attraction CTA; hotel CTA | fast Paris planning | Article + FAQPage + BreadcrumbList + ItemList | Paris stay; Paris walking route | route map, timeline, cost notes | 2200-2800 | Yüksek |
| 64 | 3 Days in Paris: Classic + Neighborhood Energy Dengeli Plan | 3 days in paris itinerary | paris itinerary 3 days; paris 3 day plan | Informational + transactional | Çok Yüksek | H1 3 days Paris; H2 day 1 icons; H2 day 2 museums; H2 day 3 neighborhoods; H3 food notes | metro logic, reservation notes, weather alternates | Evet | museum pass CTA; hotel CTA by district | high-hotel conversion | Article + FAQPage + BreadcrumbList + ItemList | Paris stay; cheapest time Paris | maps, reservation table, neighborhood chart | 2600-3400 | Yüksek |
| 65 | 1 Day in Istanbul: Tarihi Merkez Odaklı En Mantıklı Plan | 1 day in istanbul itinerary | istanbul itinerary 1 day; one day in istanbul | Informational + transactional | Yüksek | H1 1 day Istanbul; H2 old city plan; H2 Bosphorus option; H3 prayer/crowd notes | tram use, prayer timing, ferry option, food stops | Evet | museum pass; Sultanahmet hotel CTA | practical first-day plan | Article + FAQPage + BreadcrumbList + ItemList | Istanbul stay; walking route Istanbul | map, transport table, meal notes | 2200-2800 | Orta |
| 66 | 3 Days in Istanbul: Avrupa + Anadolu Dengeli Gezi Planı | 3 days in istanbul itinerary | istanbul itinerary 3 days; what to do in istanbul 3 days | Informational + transactional | Yüksek | H1 3 days Istanbul; H2 day 1/2/3; H2 side selection; H3 food breaks | ferry logic, neighborhood choice, museum timing | Evet | hotel CTA by side; Bosphorus activity CTA | city complexity reduction | Article + FAQPage + BreadcrumbList + ItemList | best areas Istanbul; airport to city | day maps, ferry guide, timing matrix | 2600-3300 | Orta |
| 67 | 1 Day in Barcelona: Gothic, Gaudí ve Tapas için Tek Gün | 1 day in barcelona itinerary | barcelona itinerary 1 day; one day in barcelona | Informational + transactional | Yüksek | H1 1 day Barcelona; H2 route; H2 lunch; H2 evening; H3 shortcut options | siesta note, ticket timing, crowd timing | Evet | Sagrada ticket CTA; hotel CTA | one-day city break intent | Article + FAQPage + BreadcrumbList + ItemList | Barcelona stay; Gothic walk | route map, timing table | 2200-2700 | Yüksek |
| 68 | 3 Days in Barcelona: Deniz, Şehir ve Yemek Dengeli Plan | 3 days in barcelona itinerary | barcelona itinerary 3 days; 3 day plan barcelona | Informational + transactional | Yüksek | H1 3 days Barcelona; H2 day split; H2 beach option; H3 food | reservation notes, heat, area selection | Evet | attraction/tour CTA; hotel CTA | stay + itinerary synergy | Article + FAQPage + BreadcrumbList + ItemList | best areas Barcelona; cheapest month Barcelona | maps, tickets table, heat tips | 2500-3200 | Yüksek |
| 69 | 1 Day in Prague: Köprü, Kale ve Old Town için Kolay Plan | 1 day in prague itinerary | prague itinerary 1 day; one day prague | Informational + transactional | Orta-Yüksek | H1 1 day Prague; H2 route order; H2 viewpoints; H3 lunch | hill warning, tram fallback, photo timing | Evet | castle ticket CTA; hotel CTA | compact city optimization | Article + FAQPage + BreadcrumbList + ItemList | Prague walking route; stay Prague | route map, incline notes | 2000-2500 | Orta |
| 70 | 3 Days in Prague: Yavaş Tempolu ve Fotojenik Plan | 3 days in prague itinerary | prague itinerary 3 days; what to do in prague 3 days | Informational + transactional | Orta-Yüksek | H1 3 days Prague; H2 day 1/2/3; H2 cafes; H3 nightlife optional | pace, tram, weather, district stay | Evet | hotel CTA; river cruise CTA | medium-competition monetizable piece | Article + FAQPage + BreadcrumbList + ItemList | Prague stay; cheapest time Prague | maps, café list, day table | 2300-2900 | Orta |
| 71 | 1 Day in Tbilisi: Old Town ve Kura Nehri Çevresi Planı | 1 day in tbilisi itinerary | tbilisi itinerary 1 day; one day in tbilisi | Informational + transactional | Orta | H1 1 day Tbilisi; H2 route; H2 baths; H2 cable car; H3 food | old town slopes, bath booking, cash tips | Evet | bath/tour CTA; old town stay CTA | low comp, high value | Article + FAQPage + BreadcrumbList + ItemList | Tbilisi walking route; budget Tbilisi | map, slopes, cost box | 1900-2400 | Düşük-Orta |
| 72 | 3 Days in Tbilisi: Kafkas Kaçamağı için Rahat Plan | 3 days in tbilisi itinerary | tbilisi itinerary 3 days; what to do in tbilisi 3 days | Informational + transactional | Orta | H1 3 days Tbilisi; H2 city core; H2 day trip option; H3 food | winery/day trip options, budget, weather | Evet | hotel CTA; day trip CTA | strong cluster support | Article + FAQPage + BreadcrumbList + ItemList | Tbilisi stay; cheapest flights Caucasus | maps, optional day trip box | 2200-2700 | Düşük-Orta |
| 73 | 1 Day in London: İlk Günde Hızlı ve Temiz Merkez Planı | 1 day in london itinerary | london itinerary 1 day; one day in london | Informational + transactional | Çok Yüksek | H1 1 day London; H2 route; H2 museum option; H2 evening; H3 transport | Tube logic, queue avoidance, weather backup | Evet | attraction/tour CTA; hotel CTA | massive search demand | Article + FAQPage + BreadcrumbList + ItemList | London stay; walking route London | route map, transit tips, tickets table | 2200-2800 | Çok Yüksek |
| 74 | 3 Days in London: Müzeler, Marketler ve Mahalle Enerjisi | 3 days in london itinerary | london itinerary 3 days; 3 days in london plan | Informational + transactional | Çok Yüksek | H1 3 days London; H2 day 1/2/3; H2 market picks; H3 weather swaps | attraction balance, zone planning, stay choice | Evet | London Pass CTA; hotel CTA | very monetizable | Article + FAQPage + BreadcrumbList + ItemList | best areas London; Heathrow to city | maps, pass compare, daily tables | 2600-3400 | Çok Yüksek |
| 75 | 1 Day in Budapest: Termal, Tuna ve Akşam Manzarası Planı | 1 day in budapest itinerary | budapest itinerary 1 day; one day in budapest | Informational + transactional | Orta-Yüksek | H1 1 day Budapest; H2 route; H2 bath option; H3 evening view | bath booking, tram/funicular, sunset timing | Evet | bath/river cruise CTA; hotel CTA | scenic + useful | Article + FAQPage + BreadcrumbList + ItemList | Budapest stay; walking route Budapest | map, timing table, sunset box | 2000-2500 | Orta |
| 76 | 3 Days in Budapest: Şehir, Spa ve Yemek Odaklı Plan | 3 days in budapest itinerary | budapest itinerary 3 days; what to do in budapest 3 days | Informational + transactional | Orta-Yüksek | H1 3 days Budapest; H2 day split; H2 baths; H2 ruin bars; H3 budget option | nightlife, recovery pace, stay area | Evet | hotel CTA; bath/tour CTA | high utility | Article + FAQPage + BreadcrumbList + ItemList | Budapest stay; cheapest time Budapest | day maps, bath compare table | 2300-2900 | Orta |
| 77 | 1 Day in Athens: Acropolis Merkezli İlk Gün Planı | 1 day in athens itinerary | athens itinerary 1 day; one day in athens | Informational + transactional | Yüksek | H1 1 day Athens; H2 tickets and route; H2 lunch; H2 sunset; H3 heat notes | heat, ticketing, hilliness, metro | Evet | Acropolis ticket CTA; Plaka hotel CTA | major city-break intent | Article + FAQPage + BreadcrumbList + ItemList | Athens stay; Athens walking route | route map, heat/sun table | 2100-2600 | Orta |
| 78 | 3 Days in Athens: Şehir + Ada Hissi Arasında Dengeli Plan | 3 days in athens itinerary | athens itinerary 3 days; 3 day plan athens | Informational + transactional | Yüksek | H1 3 days Athens; H2 ancient core; H2 neighborhoods; H2 coast option; H3 food | coast day option, transport, stay | Evet | hotel CTA; ferry/day cruise CTA | city + extension planning | Article + FAQPage + BreadcrumbList + ItemList | best areas Athens; cheapest month Athens | maps, coast option table | 2300-3000 | Orta |
| 79 | 1 Day in Dubai: Çok Koşmadan En Mantıklı İlk Gün | 1 day in dubai itinerary | dubai itinerary 1 day; one day in dubai | Informational + transactional | Yüksek | H1 1 day Dubai; H2 route; H2 mall/desert trade-off; H3 heat timing | taxi vs metro, indoor/outdoor balance, dress notes | Evet | Burj/activity CTA; hotel CTA | practical first-day plan | Article + FAQPage + BreadcrumbList + ItemList | Dubai stay; cheapest month Dubai | map, heat schedule, cost table | 2100-2600 | Yüksek |
| 80 | 3 Days in Dubai: Şehir, Çöl ve Sahil İçin Denge Planı | 3 days in dubai itinerary | dubai itinerary 3 days; what to do in dubai 3 days | Informational + transactional | Yüksek | H1 3 days Dubai; H2 day split; H2 desert day; H2 beach/city; H3 family swap | heat, taxi costs, reservation timing | Evet | desert tour CTA; hotel CTA by district | high affiliate fit | Article + FAQPage + BreadcrumbList + ItemList | Dubai stay guide; airport transfer Dubai | maps, activity table, cost box | 2400-3000 | Yüksek |

## 5. Travel Tools (20 Fikir)

| # | Başlık | Ana KW | Long-tail | Niyet | Trafik | H1/H2/H3 | Gerekli bölümler | Harita/rota | Affiliate | Kullanıcı değeri | Schema | İç link | Görsel/veri | Kelime | Zorluk |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 81 | Cheapest Time to Travel Tool: Şehir ve Ay Bazlı Fiyat Penceresi | cheapest time to travel tool | cheapest month to travel tool; best month to fly tool | Transactional assist | Çok Yüksek | H1 tool; H2 how to use; H2 month matrix; H2 interpretation; H3 city examples | month matrix, price bands, crowd/weather toggle, save CTA | Hayır | flight CTA after result; hotel CTA by chosen month | tool + explanation combo | SoftwareApplication + FAQPage + BreadcrumbList | cheapest time guides; route pages | chart, month heatmap, comparison table | 1600-2200 + tool output | Yüksek |
| 82 | Best Area to Stay Tool: Bütçe, Vibe ve Ulaşımına Göre Bölge Seç | best area to stay tool | neighborhood selector travel; where to stay tool city | Transactional assist | Yüksek | H1 tool; H2 inputs; H2 output card; H2 hotel picks; H3 why match | budget, vibe, first-time/family/nightlife, transport weighting | Evet; neighborhood map | hotel widgets in output | one-click neighborhood choice | SoftwareApplication + FAQPage + BreadcrumbList | city stay guides | output cards, maps, compare chips | 1600-2200 + tool output | Yüksek |
| 83 | Walking Route Builder: Saatine ve İlgi Alanına Göre Yürüyüş Rotası | walking route planner tool | self guided walking route planner; city walking map builder | Informational + transactional | Yüksek | H1 tool; H2 select city/hours; H2 route output; H2 stop notes; H3 export | duration, interests, pace, rest stop, rainy fallback | Evet; dynamic map | activity/tour CTA; nearby hotel CTA | high repeat use | SoftwareApplication + FAQPage + BreadcrumbList | walking route pages; itineraries | interactive map, stop cards, export buttons | 1500-2200 + tool output | Yüksek |
| 84 | 1 Day Itinerary Builder: Tek Günde En Mantıklı Planı Oluştur | 1 day itinerary planner | one day itinerary tool; city day planner | Informational + transactional | Yüksek | H1 tool; H2 choose pace/interests; H2 generated plan; H2 swaps; H3 map | pace, arrival time, interests, weather | Evet | attraction/hotel CTA inside plan | compresses planning time | SoftwareApplication + FAQPage + BreadcrumbList | 1-day itinerary pages | timeline, map, swap cards | 1500-2200 + tool output | Yüksek |
| 85 | 3 Day Itinerary Builder: Şehri Koşturmadan Planla | 3 day itinerary planner | 3 day city itinerary tool; trip planner 3 days | Informational + transactional | Yüksek | H1 tool; H2 day-by-day output; H2 stay suggestion; H3 backups | pace, travel style, budget, weather | Evet | hotel CTA after district recommendation | high hotel impact | SoftwareApplication + FAQPage + BreadcrumbList | 3-day itinerary pages; stay guides | day cards, maps, budget meter | 1700-2400 + tool output | Yüksek |
| 86 | Airport to City Cost Calculator: Havalimanından Merkeze Ulaşım Maliyeti | airport to city cost calculator | airport transfer cost tool; city center transfer calculator | Informational + transactional | Orta-Yüksek | H1 tool; H2 city/airport select; H2 mode compare; H3 tips | taxi, train, bus, time, night surcharge | Evet; transfer map | transfer affiliate; hotel CTA near easy-transfer areas | removes hidden cost surprises | SoftwareApplication + FAQPage + BreadcrumbList | airport transfer guides; stay guides | compare table, map, cost chips | 1600-2200 + tool output | Orta |
| 87 | Hotel District vs Attractions Distance Tool | hotel area distance tool | best hotel area near attractions tool; district distance checker | Transactional assist | Orta-Yüksek | H1 tool; H2 choose city/attractions; H2 district compare; H3 outputs | average walking/transit time, attraction proximity | Evet | hotel CTA after district score | directly helps stay choice | SoftwareApplication + FAQPage + BreadcrumbList | best areas pages; itineraries | distance matrix, map, scorecards | 1600-2200 + tool output | Orta-Yüksek |
| 88 | Visa-Free Trip Finder from Turkey | visa free trip finder turkey | visa free destination tool turkey; where can i travel without visa from turkey | Transactional assist | Çok Yüksek | H1 tool; H2 filters; H2 results; H2 best months; H3 route notes | visa-free, flight time, budget, month, beach/city | Evet | flight CTA in results; hotel CTA per result | perfect Rotamio fit | SoftwareApplication + FAQPage + BreadcrumbList | visa-free blogs; route pages | filters, result cards, map | 1700-2400 + tool output | Orta |
| 89 | Weekend Escape Finder from [Airport] | weekend escape finder | cheap weekend trips tool; weekend trip finder airport | Transactional assist | Çok Yüksek | H1 tool; H2 departure input; H2 best matches; H2 why fit; H3 caveats | max flight time, Friday departure, Sunday return, visa | Evet | flight CTA + hotel CTA per match | direct conversion engine | SoftwareApplication + FAQPage + BreadcrumbList | weekend budget guides; 1-day itineraries | map, result cards, time filters | 1700-2400 + tool output | Orta-Yüksek |
| 90 | Flight + Hotel Budget Planner | trip budget planner | flight hotel budget planner; city break budget tool | Transactional assist | Yüksek | H1 tool; H2 inputs; H2 estimated budget; H3 savings tips | flight, hotel, food, transport, activities | Hayır | flight + hotel CTA at bottom | very commercial planning aid | SoftwareApplication + FAQPage + BreadcrumbList | budget guides; cheapest time pages | budget calculator, breakdown chart | 1600-2200 + tool output | Orta |
| 91 | Rainy-Day Itinerary Tool | rainy day itinerary tool | rainy day travel itinerary; indoor city itinerary tool | Informational | Orta | H1 tool; H2 choose city; H2 indoor plan; H3 swaps | weather, indoor attractions, cafe breaks | Evet | museum/activity CTA; hotel CTA | delight + retention feature | SoftwareApplication + FAQPage + BreadcrumbList | rainy-day itinerary articles | route output, weather chips | 1400-2000 + tool output | Orta |
| 92 | Layover City Explorer: Uzun Aktarmayı Mini Geziye Çevir | layover city guide tool | long layover city tool; airport layover itinerary tool | Informational + transactional | Orta | H1 tool; H2 airport input; H2 safe radius; H2 mini plan; H3 re-entry warnings | visa, transfer time, safe return buffer, luggage note | Evet | transfer CTA; airport hotel CTA | high practical value | SoftwareApplication + FAQPage + BreadcrumbList | airport transfer guides | airport radius map, time table | 1700-2300 + tool output | Orta |
| 93 | Public Transport Cost Calculator for Tourists | tourist transport cost calculator | city transport pass calculator; public transport cost travel tool | Informational | Orta | H1 tool; H2 city/pass options; H2 break-even; H3 examples | pass vs pay-as-you-go, airport rides, zone logic | Hayır | airport transfer CTA; stay CTA near transit hubs | reduces pass confusion | SoftwareApplication + FAQPage + BreadcrumbList | airport to city cost; stay guides | break-even chart, compare table | 1500-2100 + tool output | Orta |
| 94 | Compare Nearby Airports Tool | nearby airport comparison tool | compare nearby airports for cheap flights; alternate airport tool | Transactional assist | Yüksek | H1 tool; H2 airports compare; H2 transfer time; H3 best use case | base fare, baggage risk, city access, nearby city access | Evet | flight CTA after comparison | strong affiliate bridge | SoftwareApplication + FAQPage + BreadcrumbList | cheapest airport articles; route pages | compare table, airport map | 1600-2200 + tool output | Orta-Yüksek |
| 95 | Hotel Area Safety & Vibe Comparison Tool | hotel area safety tool | compare hotel areas travel; neighborhood vibe selector | Transactional assist | Yüksek | H1 tool; H2 choose city/style; H2 compare output; H3 notes | vibe, safety feel, noise, walkability, family fit | Evet | hotel CTA under top 3 areas | high hotel conversion | SoftwareApplication + FAQPage + BreadcrumbList | best areas pages | scorecards, radar chart, map | 1600-2200 + tool output | Yüksek |
| 96 | Walking Distance Itinerary Map | walking distance itinerary map | itinerary walking distance planner; city walk distance tool | Informational | Orta-Yüksek | H1 tool; H2 city and stops; H2 route distance; H3 pace modes | distance, elevation, breakpoints, metro backup | Evet | nearby hotel CTA | walking-focused user value | SoftwareApplication + FAQPage + BreadcrumbList | walking routes; itineraries | dynamic map, distance table | 1500-2100 + tool output | Orta |
| 97 | Cheapest Airport Month Matrix | cheapest airport by month tool | monthly cheap flights airport tool; airport month fare matrix | Transactional assist | Yüksek | H1 tool; H2 airport/month matrix; H2 route examples; H3 best windows | airport-specific monthly dip visibility | Hayır | flight CTA after matrix | route discovery engine | SoftwareApplication + FAQPage + BreadcrumbList | cheapest time pages; route pages | heatmap, matrix, route examples | 1500-2200 + tool output | Orta-Yüksek |
| 98 | Best Neighborhood for First-Time Visitors Quiz | best neighborhood quiz | where should i stay quiz city; first time visitor area finder | Transactional assist | Yüksek | H1 quiz; H2 answer flow; H2 results; H3 why match | travel style, budget, nightlife, transit | Evet | hotel CTA in result cards | fun + conversion friendly | SoftwareApplication + FAQPage + BreadcrumbList | best areas pages | quiz UI, result cards, maps | 1400-2000 + tool output | Orta |
| 99 | Family vs Couple vs Solo Stay Area Selector | travel style stay selector | best area for solo travel tool; family neighborhood finder | Transactional assist | Orta-Yüksek | H1 selector; H2 travel style compare; H2 output; H3 caveats | family/couple/solo weighting, safety, nightlife, access | Evet | hotel CTA by persona | persona-driven conversion | SoftwareApplication + FAQPage + BreadcrumbList | best areas pages; family city breaks | compare cards, persona tables | 1500-2100 + tool output | Orta |
| 100 | City Break Scorecard: 3 Günlük Kaçamak İçin En Uygun Şehirler | city break score tool | weekend city break tool; best 3 day city break finder | Informational + transactional | Yüksek | H1 tool; H2 score factors; H2 results; H3 route detail | flight time, walkability, budget, weather, visa | Evet | flight + hotel CTA in results | ideal top-of-funnel discovery asset | SoftwareApplication + FAQPage + BreadcrumbList | weekend escape finder; 3 day itineraries | scorecards, map, compare grid | 1700-2400 + tool output | Orta |

## Editoryal ve Affiliate Yerleştirme Kuralları

1. `Above the fold` alanında çıplak affiliate buton yığma.
2. Önce karar, sonra yönlendirme:
   - neighborhood seçimi -> hotel block
   - cheapest month -> flight CTA
   - walking route -> nearby stay + activity CTA
   - itinerary -> hotel district + attraction bundle
3. Her sayfada net disclosure kullan:
   - “Bazı bağlantılar affiliate olabilir; fiyatı değiştirmez.”
4. `rel="sponsored"` ve temiz outbound yapısı kullan.
5. Affiliate bloklarını karşılaştırmalı tablo veya “kimin için mantıklı” bölümünden sonra koy.

## Görsel / Harita / Tablo Standartları
- Walking route sayfaları:
  - interaktif harita
  - printable route summary
  - durak tablosu
  - süre/mesafe göstergesi
- Best areas to stay sayfaları:
  - neighborhood map
  - district comparison table
  - price band chips
- Cheapest time sayfaları:
  - month matrix
  - price trend chart
  - crowd/weather table
- Itinerary sayfaları:
  - day-by-day timeline
  - map
  - “swap if raining” kutusu
- Tool sayfaları:
  - canlı çıktı ekranı
  - örnek kullanım
  - yorumlayıcı açıklama

## Yayın Önceliği

### Faz 1: En hızlı kazanım
- Best areas to stay
- Cheapest time to visit
- 1 day itinerary
- Weekend escape / visa-free discovery

### Faz 2: Marka farkı
- Walking route maps
- 3 day itineraries
- airport-to-city cost
- nearby airport compare

### Faz 3: Programmatic scale
- cheapest month tool by city/route
- best area selector by city/persona
- origin-based weekend finder
- city break scorecard

## Kaynaklar
- Google Search Essentials: [https://developers.google.com/search/docs/essentials](https://developers.google.com/search/docs/essentials)
- Google Helpful Content: [https://developers.google.com/search/docs/fundamentals/creating-helpful-content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Google gen AI content guidance: [https://developers.google.com/search/docs/fundamentals/using-gen-ai-content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- Google Discover best practices: [https://developers.google.com/search/docs/appearance/google-discover](https://developers.google.com/search/docs/appearance/google-discover)
- Google image SEO: [https://developers.google.com/search/docs/appearance/google-images](https://developers.google.com/search/docs/appearance/google-images)
- Google spam policies: [https://developers.google.com/search/docs/essentials/spam-policies](https://developers.google.com/search/docs/essentials/spam-policies)
- Google URL structure for ecommerce: [https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites)
- Tripadvisor current site patterns: [https://www.tripadvisor.com](https://www.tripadvisor.com)
- Lonely Planet current site patterns: [https://www.lonelyplanet.com](https://www.lonelyplanet.com)
- Kayak current site patterns: [https://www.kayak.com](https://www.kayak.com)

## 2026 Güncelleme Notu: TR-First Blok Sistemi

- Rotamio içerik üretimi artık `tekil yazı` mantığı yerine `blok sistemi` ile ilerlemelidir.
- Blok tipleri locale-aware olmalıdır:
  - `tr` başlık ve etiketler bugün aktif
  - `en` başlık ve etiketler altyapıda hazır
- Çok sayıda içerik üretilecekse doğru model:
  - `yüksek draft hacmi`
  - `sıkı review`
  - `sınırlı publish`
- Aynı cluster içinde zayıf varyasyonlar yayınlanmamalı; `draft` veya `noindex` havuzunda kalmalıdır.
- `best areas to stay`, `airport to center`, `1 day itinerary` ve veri yeterliyse `cheapest time` blokları ilk yayın dalgası için önceliklidir.

Detaylı uygulama planı:
- [C:\Users\sinan\Desktop\rotamio\docs\content-production-playbook-tr.md](C:/Users/sinan/Desktop/rotamio/docs/content-production-playbook-tr.md)

Blok registry:
- [C:\Users\sinan\Desktop\rotamio\src\lib\content-blocks.ts](C:/Users/sinan/Desktop/rotamio/src/lib/content-blocks.ts)

Bugünkü TR editoryal kuyruk:
- [C:\Users\sinan\Desktop\rotamio\data\editorial-queue-tr.json](C:/Users/sinan/Desktop/rotamio/data/editorial-queue-tr.json)
