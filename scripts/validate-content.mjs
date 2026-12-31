import "./check-baseline.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const rows = JSON.parse(
  readFileSync(
    new URL("../src/content/services.json", import.meta.url),
    "utf8",
  ),
);
assert.equal(rows.length, 10);
assert.equal(new Set(rows.map((r) => r.id)).size, 10);
assert.deepEqual(
  rows.map((r) => r.priceIDR),
  [5000, 10000, 16000, 25000, 35000, 65000, 28000, 5000, 10000, 15000],
);
for (const r of rows) {
  assert.ok(Number.isInteger(r.priceIDR) && r.priceIDR > 0);
  assert.ok(r.group && r.variant);
}
const site = readFileSync(
  new URL("../src/content/site.ts", import.meta.url),
  "utf8",
);
assert.ok(site.includes("https://wa.me/6287717326491"));
assert.ok(site.includes("https://x.com/sunnywhispers8"));
console.log("PASS: 10 prices, unique IDs, official contact strings");
