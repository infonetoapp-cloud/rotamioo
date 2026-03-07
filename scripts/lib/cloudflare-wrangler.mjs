import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const projectRoot = path.resolve(__dirname, "..", "..");

function readGitEmail() {
  try {
    return execFileSync("git", ["config", "user.email"], {
      cwd: projectRoot,
      encoding: "utf8",
    }).trim();
  } catch {
    return "";
  }
}

export function getCloudflareAuthEnv() {
  const env = { ...process.env };
  const email = process.env.CLOUDFLARE_EMAIL?.trim() || readGitEmail();
  const globalApiKey = process.env.CLOUDFLARE_GLOBAL_API_KEY?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (globalApiKey) {
    env.CLOUDFLARE_EMAIL = email;
    env.CLOUDFLARE_API_KEY = globalApiKey;
    delete env.CLOUDFLARE_API_TOKEN;
  }

  return {
    authMode: globalApiKey ? "global-key" : apiToken ? "api-token" : "none",
    email,
    env,
  };
}

export function runWrangler(args, { cwd = projectRoot, allowFailure = false } = {}) {
  const { authMode, email, env } = getCloudflareAuthEnv();

  if (authMode === "none") {
    throw new Error(
      "Cloudflare kimliği bulunamadı. CLOUDFLARE_API_TOKEN veya CLOUDFLARE_GLOBAL_API_KEY tanımlı olmalı.",
    );
  }

  if (authMode === "global-key" && !email) {
    throw new Error(
      "Global API key ile ilerlemek için CLOUDFLARE_EMAIL veya git config user.email gerekli.",
    );
  }

  const isWindows = process.platform === "win32";
  const executable = "npx";
  const result = spawnSync(executable, ["wrangler", ...args], {
    cwd,
    env,
    encoding: "utf8",
    shell: isWindows,
  });

  if (!allowFailure && result.status !== 0) {
    const message = [result.stdout, result.stderr].filter(Boolean).join("\n").trim();
    throw new Error(message || `wrangler ${args.join(" ")} başarısız oldu.`);
  }

  return result;
}

export function ensureCloudflareVars(keys) {
  const missing = keys.filter((key) => !process.env[key]?.trim());

  if (missing.length) {
    throw new Error(`Eksik ortam değişkenleri: ${missing.join(", ")}`);
  }
}

export async function upsertEnvFileValue(envFilePath, key, value) {
  const fs = await import("node:fs/promises");
  let content = "";

  try {
    content = await fs.readFile(envFilePath, "utf8");
  } catch {
    content = "";
  }

  const line = `${key}=${value}`;
  const matcher = new RegExp(`^${key}=.*$`, "m");

  if (matcher.test(content)) {
    content = content.replace(matcher, line);
  } else {
    content = `${content.replace(/\s*$/, "")}\n${line}\n`;
  }

  await fs.writeFile(envFilePath, content);
}
