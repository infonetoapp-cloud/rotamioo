import { readdir } from "node:fs/promises";
import path from "node:path";
import {
  ensureCloudflareVars,
  projectRoot,
  runWrangler,
} from "./lib/cloudflare-wrangler.mjs";

const bucketName = process.env.R2_BUCKET_NAME?.trim() || "rotamio-images";
const publicRoot = path.join(projectRoot, "public");
const imagesRoot = path.join(publicRoot, "images");
const args = Object.fromEntries(
  process.argv.slice(2).map((item) => {
    const [key, value = "true"] = item.replace(/^--/, "").split("=");
    return [key, value];
  }),
);
const selectedPaths = new Set(
  (args.paths ?? "")
    .split(",")
    .map((item) => item.trim().replace(/^\/+/, "").replaceAll("\\", "/"))
    .filter(Boolean),
);

ensureCloudflareVars(["R2_BUCKET_NAME"]);

const contentTypes = {
  ".avif": "image/avif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

async function collectFiles(rootDir) {
  const entries = await readdir(rootDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const nextPath = path.join(rootDir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(nextPath)));
      continue;
    }

    files.push(nextPath);
  }

  return files;
}

function toPublicKey(filePath) {
  return path.relative(publicRoot, filePath).replaceAll("\\", "/");
}

function detectContentType(filePath) {
  return (
    contentTypes[path.extname(filePath).toLowerCase()] ||
    "application/octet-stream"
  );
}

function detectCacheControl(filePath) {
  if (filePath.endsWith(".json")) {
    return "public,max-age=900,stale-while-revalidate=86400";
  }

  return "public,max-age=31536000,immutable";
}

try {
  const files = await collectFiles(imagesRoot);
  const filteredFiles = selectedPaths.size
    ? files.filter((filePath) => {
        const key = toPublicKey(filePath);

        return [...selectedPaths].some(
          (target) => key === target || key.startsWith(`${target}/`),
        );
      })
    : files;

  if (!filteredFiles.length) {
    throw new Error("Yüklenecek görsel bulunamadı.");
  }

  let uploaded = 0;

  for (const filePath of filteredFiles) {
    const key = toPublicKey(filePath);

    runWrangler([
      "r2",
      "object",
      "put",
      `${bucketName}/${key}`,
      "--remote",
      "--file",
      filePath,
      "--content-type",
      detectContentType(filePath),
      "--cache-control",
      detectCacheControl(filePath),
    ]);

    uploaded += 1;
    console.log(`yüklendi: ${key}`);
  }

  console.log(`toplam: ${uploaded} dosya`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
