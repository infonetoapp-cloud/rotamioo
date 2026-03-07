import { Pool } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL tanımlı değil.");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function main() {
  const counts = await pool.query(`
    SELECT
      (SELECT COUNT(*) FROM route_snapshots) AS snapshots,
      (SELECT COUNT(*) FROM route_baselines) AS baselines,
      (SELECT COUNT(*) FROM deals WHERE status = 'open') AS open_deals,
      (SELECT COUNT(*) FROM ingestion_runs) AS runs
  `);

  const topRoutes = await pool.query(`
    SELECT
      origin_code,
      destination_code,
      destination_name,
      last_price,
      sample_size,
      last_seen_at
    FROM route_baselines
    ORDER BY last_seen_at DESC NULLS LAST, last_price ASC NULLS LAST
    LIMIT 8
  `);

  console.log("Veritabanı özeti");
  console.log("================");
  console.table(counts.rows);
  console.log("");
  console.log("Son güncellenen rotalar");
  console.table(topRoutes.rows);
}

try {
  await main();
} finally {
  await pool.end();
}
