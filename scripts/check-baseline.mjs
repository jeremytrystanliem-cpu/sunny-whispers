import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function rows(file) {
  return readFileSync(new URL("../docs/" + file, import.meta.url), "utf8")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("|"))
    .map((line) =>
      line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim()),
    );
}

const content = rows("03_ASSETS_CONTENT.md");
const design = rows("04_UI_UX_DESIGN.md");
const services = content.filter(([id]) => /^S\d+$/.test(id));
const prices = design.filter((row) => row.at(-1)?.startsWith("Rp"));
assert.equal(services.length, 10);
const expected = services.map(([id, name, variant, short, amount], index) => {
  assert.equal(id, "S" + String(index + 1).padStart(2, "0"));
  assert.match(short, /^[1-9]\d*k$/);
  assert.equal(amount, String(parseInt(short, 10) * 1000), id);
  return [name, variant, "Rp" + Number(amount).toLocaleString("id-ID")];
});
assert.deepEqual(prices, expected);
console.log("Room 03 and 04 agree on all 10 service variants and amounts.");

// A change in consent status requires human review before changing this check.
const { testimonials } = await import("../src/content/testimonials.ts");
const ids = new Set(testimonials.map((t) => t.id));
assert.equal(ids.size, testimonials.length);
assert.equal(
  new Set(testimonials.map((t) => t.quote.trim().toLowerCase())).size,
  ids.size,
);
for (const t of testimonials) {
  assert.match(t.id, /^T(0[1-9]|[12]\d|3\d|40)$/);
  assert.equal(t.attribution, "Pelanggan anonim");
  assert.ok(t.quote.trim());
  assert.doesNotMatch(t.quote, /@|https?:|\d{5}/i);
}
const register = content.filter(([id]) => /^T-\d+$/.test(id));
assert.equal(register.length, 40);
for (const [index, row] of register.entries()) {
  assert.equal(row[0], "T-" + String(index + 1).padStart(2, "0"));
  assert.equal(row[4], "Ya");
  assert.equal(
    row.at(-1),
    ids.has(row[0].replace("-", "")) ? "LIVE" : "HOLD",
    row[0],
  );
}
console.log("40 permissions recorded. Anonymous excerpts matched to register.");

const data = JSON.parse(
  readFileSync(
    new URL("../src/content/services.json", import.meta.url),
    "utf8",
  ),
);
assert.deepEqual(
  data,
  services.map(([id, group, variant, , price]) => ({
    id,
    group,
    variant,
    priceIDR: Number(price),
  })),
  "Site data must match the ten documented services",
);
