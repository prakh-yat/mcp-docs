#!/usr/bin/env node
/**
 * Check every nav icon name in research/ against the installed lucide-react.
 * An unknown name renders nothing, which reads as a missing icon rather than an
 * error, so this has to be checked rather than assumed.
 *
 *   node validate-icons.mjs
 */
import { readdirSync, readFileSync } from "node:fs";
import * as lucide from "lucide-react";

const DIR = "/Users/prakhyatshrestha/Desktop/awwtomation-docs/research";
const used = new Map();

for (const f of readdirSync(DIR).filter((x) => x.endsWith(".json"))) {
  const j = JSON.parse(readFileSync(`${DIR}/${f}`, "utf8"));
  for (const n of j.console?.nav ?? []) {
    if (n && typeof n === "object" && n.icon) {
      if (!used.has(n.icon)) used.set(n.icon, []);
      used.get(n.icon).push(j.slug);
    }
  }
}

const missing = [...used.keys()].filter(
  (name) => typeof lucide[name] !== "function" && typeof lucide[name] !== "object"
);

console.log(`icon names used: ${used.size}`);
if (missing.length === 0) {
  console.log("all resolve against lucide-react");
} else {
  console.log(`UNRESOLVED (${missing.length}):`);
  for (const m of missing) {
    console.log(`  ${m}  -> used by ${[...new Set(used.get(m))].slice(0, 6).join(", ")}`);
  }
  process.exitCode = 1;
}
