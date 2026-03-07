import crypto from "node:crypto";
import { readFile } from "node:fs/promises";
import { Pool } from "@neondatabase/serverless";

const DEFAULT_ORIGINS = ["IST", "SAW", "ESB", "ADB", "AYT"];
const INGESTION_SOURCE = "travelpayouts_latest_prices";
const INGESTION_LOCK_ID = 904_202_603;
const DEFAULT_THROTTLE_MS = 900;

const airportCatalog = JSON.parse(
  await readFile(new URL("../../data/airport-catalog.json", import.meta.url), "utf8"),
);

function requireEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} tanımlı değil.`);
  }

  return value;
}

function getCurrentPeriod() {
  return new Date().toISOString().slice(0, 7);
}

export function parseOriginsInput(input) {
  if (Array.isArray(input)) {
    return input.map((item) => item.trim().toUpperCase()).filter(Boolean);
  }

  if (typeof input === "string" && input.trim()) {
    return input
      .split(",")
      .map((item) => item.trim().toUpperCase())
      .filter(Boolean);
  }

  if (process.env.INGESTION_ORIGINS?.trim()) {
    return process.env.INGESTION_ORIGINS.split(",")
      .map((item) => item.trim().toUpperCase())
      .filter(Boolean);
  }

  return DEFAULT_ORIGINS;
}

async function request(endpoint, params) {
  const url = new URL(`https://api.travelpayouts.com/aviasales/v3/${endpoint}`);

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) {
      continue;
    }

    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: {
      "X-Access-Token": requireEnv("TRAVELPAYOUTS_TOKEN"),
    },
  });

  if (!response.ok) {
    throw new Error(`Travelpayouts ${endpoint} çağrısı ${response.status} döndü.`);
  }

  const payload = await response.json();

  if (!payload.success) {
    throw new Error(`Travelpayouts ${endpoint} başarısız payload döndürdü.`);
  }

  return payload.data;
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function acquireLock(client) {
  const result = await client.query(
    "SELECT pg_try_advisory_lock($1) AS acquired",
    [INGESTION_LOCK_ID],
  );

  return result.rows[0]?.acquired === true;
}

async function releaseLock(client) {
  await client.query("SELECT pg_advisory_unlock($1)", [INGESTION_LOCK_ID]);
}

async function createRun(client, originCodes, period) {
  const result = await client.query(
    `
      INSERT INTO ingestion_runs (source, status, origin_codes, meta)
      VALUES ($1, 'running', $2::text[], $3::jsonb)
      RETURNING id
    `,
    [
      INGESTION_SOURCE,
      originCodes,
      JSON.stringify({
        period,
        strategy: "serial-origin-ingestion",
      }),
    ],
  );

  return result.rows[0].id;
}

function buildOfferMap(offers) {
  return new Map(offers.map((offer) => [offer.destination, offer]));
}

function getCatalogEntry(code) {
  return airportCatalog[code] ?? null;
}

function toSnapshot(origin, offerMap, latestPrice, runId) {
  const destinationOffer = offerMap.get(latestPrice.destination);
  const originCatalog = getCatalogEntry(latestPrice.origin);
  const destinationCatalog = getCatalogEntry(latestPrice.destination);
  const snapshotHash = crypto
    .createHash("sha256")
    .update(
      [
        latestPrice.origin,
        latestPrice.destination,
        latestPrice.depart_date,
        latestPrice.found_at,
        latestPrice.value,
        latestPrice.gate,
      ].join("|"),
    )
    .digest("hex");

  return {
    snapshot_hash: snapshotHash,
    route_key: `${latestPrice.origin}:${latestPrice.destination}`,
    source: INGESTION_SOURCE,
    origin_code: latestPrice.origin,
    origin_name: destinationOffer?.origin_name ?? originCatalog?.city ?? origin,
    origin_airport:
      destinationOffer?.origin_airport ??
      originCatalog?.airport ??
      latestPrice.origin,
    destination_code: latestPrice.destination,
    destination_name:
      destinationOffer?.destination_name ??
      destinationCatalog?.city ??
      latestPrice.destination,
    destination_airport:
      destinationOffer?.destination_airport ??
      destinationCatalog?.airport ??
      latestPrice.destination,
    depart_date: latestPrice.depart_date.slice(0, 10),
    return_date: latestPrice.return_date
      ? latestPrice.return_date.slice(0, 10)
      : null,
    found_at: latestPrice.found_at,
    price: latestPrice.value,
    currency: "TRY",
    trip_class: latestPrice.trip_class,
    stops_count: latestPrice.number_of_changes,
    duration_minutes: latestPrice.duration,
    distance_km: latestPrice.distance,
    gate: latestPrice.gate,
    carrier_code: destinationOffer?.airline ?? null,
    carrier_name: destinationOffer?.airline_title ?? null,
    is_actual: latestPrice.actual,
    is_affiliate_enabled: latestPrice.show_to_affiliates,
    run_id: runId,
    raw_payload: latestPrice,
  };
}

async function insertSnapshots(client, snapshots) {
  if (!snapshots.length) {
    return 0;
  }

  const result = await client.query(
    `
      INSERT INTO route_snapshots (
        snapshot_hash,
        route_key,
        source,
        origin_code,
        origin_name,
        origin_airport,
        destination_code,
        destination_name,
        destination_airport,
        depart_date,
        return_date,
        found_at,
        price,
        currency,
        trip_class,
        stops_count,
        duration_minutes,
        distance_km,
        gate,
        carrier_code,
        carrier_name,
        is_actual,
        is_affiliate_enabled,
        run_id,
        raw_payload
      )
      SELECT
        item.snapshot_hash,
        item.route_key,
        item.source,
        item.origin_code,
        item.origin_name,
        item.origin_airport,
        item.destination_code,
        item.destination_name,
        item.destination_airport,
        item.depart_date::date,
        item.return_date::date,
        item.found_at::timestamptz,
        item.price,
        item.currency,
        item.trip_class,
        item.stops_count,
        item.duration_minutes,
        item.distance_km,
        item.gate,
        item.carrier_code,
        item.carrier_name,
        item.is_actual,
        item.is_affiliate_enabled,
        item.run_id,
        item.raw_payload::jsonb
      FROM jsonb_to_recordset($1::jsonb) AS item(
        snapshot_hash text,
        route_key text,
        source text,
        origin_code text,
        origin_name text,
        origin_airport text,
        destination_code text,
        destination_name text,
        destination_airport text,
        depart_date text,
        return_date text,
        found_at text,
        price integer,
        currency text,
        trip_class smallint,
        stops_count smallint,
        duration_minutes integer,
        distance_km integer,
        gate text,
        carrier_code text,
        carrier_name text,
        is_actual boolean,
        is_affiliate_enabled boolean,
        run_id bigint,
        raw_payload jsonb
      )
      ON CONFLICT (snapshot_hash) DO UPDATE SET
        origin_name = EXCLUDED.origin_name,
        origin_airport = EXCLUDED.origin_airport,
        destination_name = EXCLUDED.destination_name,
        destination_airport = EXCLUDED.destination_airport,
        price = EXCLUDED.price,
        found_at = EXCLUDED.found_at,
        observed_at = NOW(),
        gate = EXCLUDED.gate,
        carrier_code = COALESCE(EXCLUDED.carrier_code, route_snapshots.carrier_code),
        carrier_name = COALESCE(EXCLUDED.carrier_name, route_snapshots.carrier_name),
        is_actual = EXCLUDED.is_actual,
        is_affiliate_enabled = EXCLUDED.is_affiliate_enabled,
        raw_payload = EXCLUDED.raw_payload
    `,
    [JSON.stringify(snapshots)],
  );

  return result.rowCount ?? 0;
}

async function refreshBaselines(client, routeKeys) {
  if (!routeKeys.length) {
    return;
  }

  await client.query(
    `
      WITH targets AS (
        SELECT unnest($1::text[]) AS route_key
      ),
      aggregated AS (
        SELECT
          snapshot.route_key,
          (array_agg(snapshot.origin_code ORDER BY snapshot.found_at DESC))[1] AS origin_code,
          (array_agg(snapshot.origin_name ORDER BY snapshot.found_at DESC))[1] AS origin_name,
          (array_agg(snapshot.destination_code ORDER BY snapshot.found_at DESC))[1] AS destination_code,
          (array_agg(snapshot.destination_name ORDER BY snapshot.found_at DESC))[1] AS destination_name,
          COUNT(*) FILTER (
            WHERE snapshot.found_at >= NOW() - INTERVAL '30 days'
          )::integer AS sample_size,
          ROUND(AVG(snapshot.price) FILTER (
            WHERE snapshot.found_at >= NOW() - INTERVAL '7 days'
          ), 2) AS avg_price_7d,
          MIN(snapshot.price) FILTER (
            WHERE snapshot.found_at >= NOW() - INTERVAL '7 days'
          ) AS min_price_7d,
          ROUND(AVG(snapshot.price) FILTER (
            WHERE snapshot.found_at >= NOW() - INTERVAL '30 days'
          ), 2) AS avg_price_30d,
          MIN(snapshot.price) FILTER (
            WHERE snapshot.found_at >= NOW() - INTERVAL '30 days'
          ) AS min_price_30d,
          (array_agg(snapshot.price ORDER BY snapshot.found_at DESC))[1] AS last_price,
          MAX(snapshot.found_at) AS last_seen_at,
          (array_agg(snapshot.depart_date ORDER BY snapshot.found_at DESC))[1] AS last_depart_date
        FROM route_snapshots snapshot
        INNER JOIN targets target ON target.route_key = snapshot.route_key
        WHERE snapshot.found_at >= NOW() - INTERVAL '30 days'
        GROUP BY snapshot.route_key
      )
      INSERT INTO route_baselines (
        route_key,
        origin_code,
        origin_name,
        destination_code,
        destination_name,
        sample_size,
        avg_price_7d,
        min_price_7d,
        avg_price_30d,
        min_price_30d,
        last_price,
        last_seen_at,
        last_depart_date,
        refreshed_at
      )
      SELECT
        route_key,
        origin_code,
        origin_name,
        destination_code,
        destination_name,
        sample_size,
        avg_price_7d,
        min_price_7d,
        avg_price_30d,
        min_price_30d,
        last_price,
        last_seen_at,
        last_depart_date,
        NOW()
      FROM aggregated
      ON CONFLICT (route_key) DO UPDATE SET
        origin_code = EXCLUDED.origin_code,
        origin_name = EXCLUDED.origin_name,
        destination_code = EXCLUDED.destination_code,
        destination_name = EXCLUDED.destination_name,
        sample_size = EXCLUDED.sample_size,
        avg_price_7d = EXCLUDED.avg_price_7d,
        min_price_7d = EXCLUDED.min_price_7d,
        avg_price_30d = EXCLUDED.avg_price_30d,
        min_price_30d = EXCLUDED.min_price_30d,
        last_price = EXCLUDED.last_price,
        last_seen_at = EXCLUDED.last_seen_at,
        last_depart_date = EXCLUDED.last_depart_date,
        refreshed_at = NOW()
    `,
    [routeKeys],
  );
}

async function upsertDeals(client, runId, routeKeys) {
  if (!routeKeys.length) {
    return 0;
  }

  const result = await client.query(
    `
      WITH targets AS (
        SELECT unnest($2::text[]) AS route_key
      ),
      latest_candidates AS (
        SELECT DISTINCT ON (snapshot.route_key)
          snapshot.snapshot_hash,
          snapshot.route_key,
          snapshot.origin_code,
          snapshot.origin_name,
          snapshot.destination_code,
          snapshot.destination_name,
          snapshot.depart_date,
          snapshot.price,
          snapshot.currency,
          snapshot.found_at,
          snapshot.duration_minutes,
          snapshot.stops_count
        FROM route_snapshots snapshot
        INNER JOIN targets target ON target.route_key = snapshot.route_key
        WHERE snapshot.run_id = $1
        ORDER BY snapshot.route_key, snapshot.price ASC, snapshot.found_at DESC
      ),
      eligible AS (
        SELECT
          md5(candidate.route_key || '|' || candidate.depart_date::text) AS deal_key,
          candidate.route_key,
          candidate.snapshot_hash,
          candidate.origin_code,
          candidate.origin_name,
          candidate.destination_code,
          candidate.destination_name,
          candidate.depart_date,
          candidate.price,
          candidate.currency,
          baseline.avg_price_30d,
          baseline.min_price_30d,
          ROUND((baseline.avg_price_30d - candidate.price)::numeric, 0)::integer AS saving_amount,
          ROUND(
            ((baseline.avg_price_30d - candidate.price) / NULLIF(baseline.avg_price_30d, 0)),
            4
          ) AS saving_ratio,
          ROUND(
            GREATEST(
              ((baseline.avg_price_30d - candidate.price) / NULLIF(baseline.avg_price_30d, 0)) * 70,
              0
            )
            + CASE WHEN candidate.stops_count = 0 THEN 15 ELSE 0 END
            + CASE WHEN candidate.duration_minutes <= 180 THEN 10
                   WHEN candidate.duration_minutes <= 300 THEN 5
                   ELSE 0 END
            + CASE WHEN candidate.price <= COALESCE(baseline.min_price_30d, candidate.price) THEN 5 ELSE 0 END,
            2
          ) AS score,
          ARRAY_REMOVE(ARRAY[
            CASE WHEN candidate.stops_count = 0 THEN 'direct' END,
            CASE WHEN candidate.duration_minutes <= 180 THEN 'short-haul' END,
            CASE WHEN candidate.price <= COALESCE(baseline.min_price_30d, candidate.price) THEN 'month-low' END
          ], NULL)::text[] AS theme_tags,
          jsonb_build_object(
            'found_at', candidate.found_at,
            'duration_minutes', candidate.duration_minutes,
            'stops_count', candidate.stops_count
          ) AS meta
        FROM latest_candidates candidate
        INNER JOIN route_baselines baseline ON baseline.route_key = candidate.route_key
        WHERE baseline.sample_size >= 3
          AND baseline.avg_price_30d IS NOT NULL
          AND candidate.price <= baseline.avg_price_30d * 0.85
          AND (baseline.avg_price_30d - candidate.price) >= 300
      )
      INSERT INTO deals (
        deal_key,
        route_key,
        snapshot_hash,
        origin_code,
        origin_name,
        destination_code,
        destination_name,
        depart_date,
        price,
        currency,
        baseline_avg_30d,
        baseline_min_30d,
        saving_amount,
        saving_ratio,
        score,
        theme_tags,
        meta
      )
      SELECT
        deal_key,
        route_key,
        snapshot_hash,
        origin_code,
        origin_name,
        destination_code,
        destination_name,
        depart_date,
        price,
        currency,
        avg_price_30d,
        min_price_30d,
        saving_amount,
        saving_ratio,
        score,
        theme_tags,
        meta
      FROM eligible
      ON CONFLICT (deal_key) DO UPDATE SET
        snapshot_hash = EXCLUDED.snapshot_hash,
        price = EXCLUDED.price,
        baseline_avg_30d = EXCLUDED.baseline_avg_30d,
        baseline_min_30d = EXCLUDED.baseline_min_30d,
        saving_amount = EXCLUDED.saving_amount,
        saving_ratio = EXCLUDED.saving_ratio,
        score = EXCLUDED.score,
        theme_tags = EXCLUDED.theme_tags,
        meta = EXCLUDED.meta,
        last_seen_at = NOW()
      RETURNING id
    `,
    [runId, routeKeys],
  );

  return result.rowCount ?? 0;
}

async function markRun(client, runId, payload) {
  await client.query(
    `
      UPDATE ingestion_runs
      SET
        status = $2,
        pages_scanned = $3,
        snapshots_written = $4,
        deals_created = $5,
        error_message = $6,
        finished_at = NOW()
      WHERE id = $1
    `,
    [
      runId,
      payload.status,
      payload.pagesScanned,
      payload.snapshotsWritten,
      payload.dealsCreated,
      payload.errorMessage ?? null,
    ],
  );
}

export async function runTravelpayoutsIngestion(options = {}) {
  requireEnv("DATABASE_URL");
  requireEnv("TRAVELPAYOUTS_TOKEN");

  const period = getCurrentPeriod();
  const origins = parseOriginsInput(options.origins);
  const throttleMs = options.throttleMs ?? DEFAULT_THROTTLE_MS;
  const logger = options.logger ?? console;
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const client = await pool.connect();
  let lockAcquired = false;

  try {
    lockAcquired = await acquireLock(client);

    if (!lockAcquired) {
      logger.warn?.("İngestion atlandı: aktif çalışma kilidi alınamadı.");

      return {
        dealsCreated: 0,
        origins,
        pagesScanned: 0,
        reason: "lock-not-acquired",
        runId: null,
        skipped: true,
        snapshotsWritten: 0,
      };
    }

    const runId = await createRun(client, origins, period);
    let pagesScanned = 0;
    let snapshotsWritten = 0;
    let dealsCreated = 0;
    const routeKeys = new Set();

    try {
      for (const origin of origins) {
        logger.log?.(`> ${origin} için veri çekiliyor...`);

        const [latestPrices, specialOffers] = await Promise.all([
          request("get_latest_prices", {
            origin,
            currency: "try",
            period_type: "month",
            beginning_of_period: period,
            page: 1,
            limit: 60,
            one_way: true,
            sorting: "price",
          }),
          request("get_special_offers", {
            origin,
            locale: "tr",
            currency: "try",
            market: "tr",
          }),
        ]);

        pagesScanned += 2;

        const offerMap = buildOfferMap(specialOffers);
        const snapshots = latestPrices
          .filter((entry) => entry.show_to_affiliates)
          .map((entry) => toSnapshot(origin, offerMap, entry, runId));

        await client.query("BEGIN");
        const written = await insertSnapshots(client, snapshots);
        snapshotsWritten += written;

        for (const snapshot of snapshots) {
          routeKeys.add(snapshot.route_key);
        }

        await refreshBaselines(
          client,
          [...new Set(snapshots.map((item) => item.route_key))],
        );
        await client.query("COMMIT");

        logger.log?.(`  - ${origin}: ${snapshots.length} snapshot işlendi.`);
        await sleep(throttleMs);
      }

      dealsCreated = await upsertDeals(client, runId, [...routeKeys]);
      await markRun(client, runId, {
        status: "succeeded",
        pagesScanned,
        snapshotsWritten,
        dealsCreated,
      });

      return {
        dealsCreated,
        origins,
        pagesScanned,
        runId,
        skipped: false,
        snapshotsWritten,
      };
    } catch (error) {
      await client.query("ROLLBACK").catch(() => undefined);
      await markRun(client, runId, {
        status: "failed",
        pagesScanned,
        snapshotsWritten,
        dealsCreated,
        errorMessage: error instanceof Error ? error.message : "Bilinmeyen hata",
      });
      throw error;
    }
  } finally {
    if (lockAcquired) {
      await releaseLock(client).catch(() => undefined);
    }

    client.release();
    await pool.end();
  }
}
