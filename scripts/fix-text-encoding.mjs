import { readFile, writeFile } from "node:fs/promises";
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const roots = ["src", "scripts", "public/images/cities/manifest.json"];
const extensions = new Set([".ts", ".tsx", ".mjs", ".json"]);
const replacements = new Map([
  ["ı", "ı"],
  ["İ", "İ"],
  ["ç", "ç"],
  ["Ç", "Ç"],
  ["ğ", "ğ"],
  ["Ğ", "Ğ"],
  ["ö", "ö"],
  ["Ö", "Ö"],
  ["ş", "ş"],
  ["Ş", "Ş"],
  ["ü", "ü"],
  ["Ü", "Ü"],
  ["’", "’"],
  ["‘", "‘"],
  ["“", "“"],
  ["”", "”"],
  ["•", "•"],
  ["–", "–"],
  ["—", "—"],
  ["…", "…"],
]);

function collectFiles(inputPath, files) {
  if (!existsSync(inputPath)) return;
  const stats = statSync(inputPath);
  if (stats.isDirectory()) {
    for (const name of readdirSync(inputPath)) {
      collectFiles(path.join(inputPath, name), files);
    }
    return;
  }
  if (extensions.has(path.extname(inputPath))) {
    files.push(inputPath);
  }
}

const files = [];
for (const root of roots) collectFiles(root, files);

let changed = 0;
for (const file of files) {
  let text = await readFile(file, 'utf8');
  const original = text;
  for (const [from, to] of replacements) {
    text = text.split(from).join(to);
  }
  if (text !== original) {
    await writeFile(file, text, 'utf8');
    changed += 1;
    console.log(`fixed: ${file}`);
  }
}

console.log(`changed files: ${changed}`);
