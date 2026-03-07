# Rotamio Operasyon Notları

## Yerelde çalışan komutlar

```bash
npm run dev
npm run lint
npm run build
npm run db:migrate
npm run worker:ingest
npm run worker:ingest -- --origins=IST,SAW
npm run db:summary
```

## Şu an çalışan operasyon akışı

1. Travelpayouts Data API veriyi döner.
2. Ingestion worker snapshotları Neon içine yazar.
3. Baseline ve deal hesapları güncellenir.
4. Next.js sayfaları önce kendi store katmanını okur.
5. Redis kısa vadeli cache katmanı olarak yükü düşürür.

## Vercel tarafında girilecek env değişkenleri

```env
NEXT_PUBLIC_SITE_URL=

TRAVELPAYOUTS_TOKEN=
TRAVELPAYOUTS_MARKER=

DATABASE_URL=
NEON_API_KEY=

UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

CRON_SECRET=
INGESTION_ORIGINS=IST,SAW,ESB,ADB,AYT
```

## Cron akışı

- Endpoint: `/api/cron/ingest`
- Zamanlama: `vercel.json` içinde günlük
- Güvenlik: production ortamında `CRON_SECRET` olmadan çağrı kabul edilmez
- Yerelde test:

```bash
curl http://127.0.0.1:3000/api/cron/ingest?origins=IST
```

## 0 bütçe notu

- Vercel Hobby planı günde birden fazla cron çalıştırmıyor.
- Daha sık ingestion istenirse ücretsiz dış scheduler gerekir:
  - GitHub Actions schedule
  - cron-job.org
  - benzer ücretsiz ping servisleri

## Domain bağlama sırası

1. Önce Vercel preview açılır.
2. Sonra domain bağlanır.
3. `NEXT_PUBLIC_SITE_URL` gerçek domain ile güncellenir.
4. Daha sonra Search Console ve sitemap yayına alınır.

## Production öncesi kısa kontrol

1. `npm run lint`
2. `npm run build`
3. `/robots.txt` açılıyor mu
4. `/sitemap.xml` açılıyor mu
5. Uydurma rota `404` dönüyor mu
6. Gerçek rota sayfası `200` dönüyor mu
