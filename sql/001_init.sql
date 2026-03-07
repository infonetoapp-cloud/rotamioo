CREATE TABLE IF NOT EXISTS schema_migrations (
  name TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ingestion_runs (
  id BIGSERIAL PRIMARY KEY,
  source TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('running', 'succeeded', 'failed')),
  origin_codes TEXT[] NOT NULL DEFAULT '{}',
  pages_scanned INTEGER NOT NULL DEFAULT 0,
  snapshots_written INTEGER NOT NULL DEFAULT 0,
  deals_created INTEGER NOT NULL DEFAULT 0,
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_message TEXT,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  finished_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS route_snapshots (
  id BIGSERIAL PRIMARY KEY,
  snapshot_hash TEXT NOT NULL UNIQUE,
  route_key TEXT NOT NULL,
  source TEXT NOT NULL,
  origin_code TEXT NOT NULL CHECK (char_length(origin_code) = 3),
  origin_name TEXT,
  origin_airport TEXT,
  destination_code TEXT NOT NULL CHECK (char_length(destination_code) = 3),
  destination_name TEXT,
  destination_airport TEXT,
  depart_date DATE NOT NULL,
  return_date DATE,
  found_at TIMESTAMPTZ NOT NULL,
  observed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  price INTEGER NOT NULL CHECK (price >= 0),
  currency TEXT NOT NULL DEFAULT 'TRY',
  trip_class SMALLINT NOT NULL DEFAULT 0,
  stops_count SMALLINT NOT NULL DEFAULT 0,
  duration_minutes INTEGER NOT NULL,
  distance_km INTEGER,
  gate TEXT,
  carrier_code TEXT,
  carrier_name TEXT,
  is_actual BOOLEAN NOT NULL DEFAULT TRUE,
  is_affiliate_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  run_id BIGINT REFERENCES ingestion_runs(id) ON DELETE SET NULL,
  raw_payload JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS route_snapshots_route_key_idx
  ON route_snapshots (route_key, found_at DESC);

CREATE INDEX IF NOT EXISTS route_snapshots_origin_found_idx
  ON route_snapshots (origin_code, found_at DESC);

CREATE INDEX IF NOT EXISTS route_snapshots_destination_found_idx
  ON route_snapshots (destination_code, found_at DESC);

CREATE TABLE IF NOT EXISTS route_baselines (
  route_key TEXT PRIMARY KEY,
  origin_code TEXT NOT NULL CHECK (char_length(origin_code) = 3),
  origin_name TEXT,
  destination_code TEXT NOT NULL CHECK (char_length(destination_code) = 3),
  destination_name TEXT,
  sample_size INTEGER NOT NULL DEFAULT 0,
  avg_price_7d NUMERIC(12,2),
  min_price_7d INTEGER,
  avg_price_30d NUMERIC(12,2),
  min_price_30d INTEGER,
  last_price INTEGER,
  last_seen_at TIMESTAMPTZ,
  last_depart_date DATE,
  refreshed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS route_baselines_origin_last_seen_idx
  ON route_baselines (origin_code, last_seen_at DESC);

CREATE TABLE IF NOT EXISTS deals (
  id BIGSERIAL PRIMARY KEY,
  deal_key TEXT NOT NULL UNIQUE,
  route_key TEXT NOT NULL,
  snapshot_hash TEXT NOT NULL REFERENCES route_snapshots(snapshot_hash) ON DELETE CASCADE,
  origin_code TEXT NOT NULL CHECK (char_length(origin_code) = 3),
  origin_name TEXT,
  destination_code TEXT NOT NULL CHECK (char_length(destination_code) = 3),
  destination_name TEXT,
  depart_date DATE NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  currency TEXT NOT NULL DEFAULT 'TRY',
  baseline_avg_30d NUMERIC(12,2),
  baseline_min_30d INTEGER,
  saving_amount INTEGER,
  saving_ratio NUMERIC(8,4),
  score NUMERIC(12,2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed', 'expired')),
  theme_tags TEXT[] NOT NULL DEFAULT '{}',
  meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS deals_origin_status_idx
  ON deals (origin_code, status, last_seen_at DESC);

CREATE INDEX IF NOT EXISTS deals_score_idx
  ON deals (score DESC, last_seen_at DESC);

CREATE TABLE IF NOT EXISTS published_pages (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  page_type TEXT NOT NULL,
  route_key TEXT,
  locale TEXT NOT NULL DEFAULT 'tr',
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS alert_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  locale TEXT NOT NULL DEFAULT 'tr',
  source TEXT NOT NULL DEFAULT 'homepage',
  preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
