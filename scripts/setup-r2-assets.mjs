import path from "node:path";
import {
  ensureCloudflareVars,
  getCloudflareAuthEnv,
  projectRoot,
  runWrangler,
  upsertEnvFileValue,
} from "./lib/cloudflare-wrangler.mjs";

const bucketName = process.env.R2_BUCKET_NAME?.trim() || "rotamio-images";
const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL?.trim() || "https://img.rotamio.com";
const zoneId = process.env.CLOUDFLARE_ZONE_ID?.trim();
const envFilePath = path.join(projectRoot, ".env.local");
const { email } = getCloudflareAuthEnv();

ensureCloudflareVars(["CLOUDFLARE_ZONE_ID"]);

const domain = new URL(
  publicBaseUrl.startsWith("http") ? publicBaseUrl : `https://${publicBaseUrl}`,
).hostname;

function outputText(result) {
  return [result.stdout, result.stderr].filter(Boolean).join("\n");
}

function reportIfAlreadyExists(message) {
  return /already exists|already connected|already associated|already configured/i.test(
    message,
  );
}

try {
  const probe = runWrangler(["r2", "bucket", "list"], { allowFailure: true });
  const probeOutput = outputText(probe);

  if (/Please enable R2 through the Cloudflare Dashboard|code:\s*10042/i.test(probeOutput)) {
    throw new Error(
      "Cloudflare hesabında R2 henüz etkin değil. Dashboard > R2 Object Storage > Get started ile bir kez açman gerekiyor.",
    );
  }

  if (probe.status !== 0) {
    throw new Error(probeOutput || "R2 bucket listesi alınamadı.");
  }

  const createResult = runWrangler(
    ["r2", "bucket", "create", bucketName, "--location", "weur"],
    { allowFailure: true },
  );
  const createOutput = outputText(createResult);

  if (createResult.status !== 0 && !reportIfAlreadyExists(createOutput)) {
    throw new Error(createOutput || "R2 bucket oluşturulamadı.");
  }

  const domainResult = runWrangler(
    [
      "r2",
      "bucket",
      "domain",
      "add",
      bucketName,
      "--domain",
      domain,
      "--zone-id",
      zoneId,
      "--min-tls",
      "1.2",
      "--force",
    ],
    { allowFailure: true },
  );
  const domainOutput = outputText(domainResult);

  if (domainResult.status !== 0 && !reportIfAlreadyExists(domainOutput)) {
    throw new Error(domainOutput || "R2 custom domain bağlanamadı.");
  }

  if (email) {
    await upsertEnvFileValue(envFilePath, "CLOUDFLARE_EMAIL", email);
  }
  await upsertEnvFileValue(envFilePath, "R2_BUCKET_NAME", bucketName);
  await upsertEnvFileValue(envFilePath, "R2_PUBLIC_BASE_URL", `https://${domain}`);
  await upsertEnvFileValue(envFilePath, "NEXT_PUBLIC_ASSET_BASE_URL", `https://${domain}`);

  console.log(`bucket: ${bucketName}`);
  console.log(`domain: https://${domain}`);
  console.log(".env.local güncellendi.");
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
