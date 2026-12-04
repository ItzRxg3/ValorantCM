// Checks every locale against en.json: same keys, same {placeholders}, array lengths,
// and plural forms for every CLDR category the language uses.
// Usage: node scripts/check-locales.mjs [locale...]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "i18n", "locales");
const en = JSON.parse(fs.readFileSync(path.join(dir, "en.json"), "utf8"));
const wanted = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "en.json");
const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

let failed = 0;
for (const file of files) {
  const code = file.replace(/\.json$/, "");
  if (wanted.length && !wanted.includes(code)) continue;
  const errors = [];
  let loc;
  try {
    loc = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8").replace(/^﻿/, ""));
  } catch (e) {
    console.log(`${code}: invalid JSON: ${e.message}`);
    failed++;
    continue;
  }
  const categories = new Intl.PluralRules(code).resolvedOptions().pluralCategories;

  const walk = (src, dst, at) => {
    if (dst === undefined) return errors.push(`missing ${at}`);
    if (at.startsWith("plural.") && at.split(".").length === 2) {
      for (const c of categories) if (typeof dst[c] !== "string") errors.push(`${at}: missing plural form "${c}"`);
      const want = placeholders(src.other);
      for (const [c, v] of Object.entries(dst)) if (placeholders(v) !== want) errors.push(`${at}.${c}: placeholders`);
      return;
    }
    if (Array.isArray(src)) {
      if (!Array.isArray(dst) || dst.length !== src.length) errors.push(`${at}: needs an array of ${src.length}`);
      return;
    }
    if (typeof src === "object") {
      if (typeof dst !== "object" || dst === null) return errors.push(`${at}: should be an object`);
      for (const k of Object.keys(src)) walk(src[k], dst[k], at ? `${at}.${k}` : k);
      for (const k of Object.keys(dst)) if (!(k in src)) errors.push(`extra key ${at ? `${at}.` : ""}${k}`);
      return;
    }
    if (typeof dst !== "string" || !dst.trim()) return errors.push(`${at}: empty`);
    if (placeholders(src) !== placeholders(dst)) errors.push(`${at}: placeholders {${placeholders(src)}} vs {${placeholders(dst)}}`);
  };
  walk(en, loc, "");

  if (errors.length) {
    failed++;
    console.log(`${code}: ${errors.length} problem(s)\n  ${errors.join("\n  ")}`);
  } else {
    console.log(`${code}: ok (plural forms: ${categories.join(", ")})`);
  }
}
process.exit(failed ? 1 : 0);
