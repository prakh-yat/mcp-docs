#!/usr/bin/env node
/**
 * Build lib/approvals.json from the per-connector approval research.
 *
 * Kept separate from research/<slug>.json because three different consumers need
 * it: the MDX generator (page banner), the page header (badge), and the
 * client-side directory (badge + filter). A single JSON keyed by slug is the
 * cheapest thing all three can import.
 *
 *   node scripts/sync-approvals.mjs [--src <dir>]
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const SRC = argv.includes("--src")
  ? argv[argv.indexOf("--src") + 1]
  : "/private/tmp/claude-501/-Users-prakhyatshrestha-Desktop-awwtomation-docs/4d8cbae8-3acc-46b5-b7df-89ba5fe3442a/scratchpad/approval";

if (!existsSync(SRC)) {
  console.error(`approval source not found: ${SRC}`);
  process.exit(1);
}

const out = {};
let gated = 0;
const bad = [];

for (const f of readdirSync(SRC).filter((x) => x.endsWith(".json"))) {
  let j;
  try {
    j = JSON.parse(readFileSync(path.join(SRC, f), "utf8"));
  } catch (e) {
    bad.push(`${f}: ${e.message.slice(0, 60)}`);
    continue;
  }
  const slug = j.slug ?? f.replace(/\.json$/, "");
  const a = j.approval;
  if (!a) {
    bad.push(`${f}: no approval block`);
    continue;
  }
  // Only carry gated connectors into the bundle. The component treats a missing
  // entry as "no approval needed", so shipping 90 `required:false` rows would be
  // dead weight in every client bundle that imports this.
  if (!a.required) continue;
  gated++;
  out[slug] = {
    required: true,
    kind: a.kind ?? "app-review",
    summary: a.summary ?? null,
    waitTime: a.waitTime ?? null,
    cost: a.cost ?? null,
    blocks: a.blocks ?? null,
    canStartMeanwhile: a.canStartMeanwhile ?? null,
    howToApply: a.howToApply ?? null,
    gotchas: Array.isArray(a.gotchas) ? a.gotchas : []
  };
}

const sorted = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
writeFileSync(path.join(ROOT, "lib/approvals.json"), JSON.stringify(sorted, null, 2) + "\n");

console.log(`approval files read: ${readdirSync(SRC).filter((x) => x.endsWith(".json")).length}`);
console.log(`gated connectors:    ${gated}`);
if (bad.length) console.log(`problems:            ${bad.join(" | ")}`);
