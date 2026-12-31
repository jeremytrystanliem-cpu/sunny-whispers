import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
const host = "https://sunny-whispers.jeremytrystanliem.workers.dev";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({
    baseURL: host,
    viewport: { width: 375, height: 812 },
  });
  const checkHeaders = (response, status) => {
    assert.equal(response.status(), status);
    assert.match(
      response.headers()["content-security-policy"] ?? "",
      /script-src 'self'/,
    );
    assert.equal(response.headers()["referrer-policy"], "no-referrer");
    assert.match(response.headers()["x-robots-tag"] ?? "", /noindex/);
  };
  const build = readFileSync("dist/index.html", "utf8");
  const bundle = build.match(/\/_astro\/Testimonials[^"]+\.js/)?.[0];
  assert.ok(bundle);
  for (let i = 0; i < 6; i++) {
    const response = await page.goto("/");
    if (await page.locator('script[src="' + bundle + '"]').count()) {
      checkHeaders(response, 200);
      break;
    }
    assert.ok(i < 5, "Workers has not served the expected review bundle");
    await delay(10000);
  }
  assert.equal(
    (await page.locator(".hero h1").innerText()).trim().replace(/\s+/g, " "),
    "A little corner for the questions on your mind.",
  );
  assert.equal(
    (await page.locator(".price-help .cta").innerText()).trim(),
    "Ask ! ♡",
  );
  assert.deepEqual(
    (await page.locator(".cta, #booking-send").allTextContents()).map((text) =>
      text.trim(),
    ),
    [
      "Book on WhatsApp",
      "Book your session now!",
      "Ask ! ♡",
      "Continue on WhatsApp",
      "Chat with us on WhatsApp",
    ],
  );
  assert.equal(page.url(), host + "/");
  assert.match(
    await page.locator("meta[name=robots]").getAttribute("content"),
    /noindex/,
  );
  assert.equal(await page.locator("#tentang .reflections li").count(), 2);
  assert.equal(await page.locator('[src*="/deck/"], #deck').count(), 0);
  for (const slug of ["tower", "six-swords", "nine-wands"]) {
    const oldPhoto = await page.request.get("/deck/" + slug + ".webp");
    assert.equal(oldPhoto.status(), 404);
  }
  for (const path of await page
    .locator(".testimonial img")
    .evaluateAll((imgs) => imgs.map((img) => img.getAttribute("src")))) {
    assert.match(path, /^\/feedback\/[A-Za-z0-9-]+\.webp$/);
    const asset = await page.request.get(path);
    assert.ok(
      asset.ok() && (await asset.body()).equals(readFileSync("dist" + path)),
      "Unexpected asset " + path,
    );
  }
  await page.locator("#menu").click();
  await page.locator('#nav a[href="#layanan"]').click();
  await page.locator('[data-pick="S04"]').click();
  await page.locator("#extra").selectOption("S09");
  assert.equal(await page.locator("#booking-total").textContent(), "Rp35.000");
  assert.match(
    await page.locator("#booking-send").getAttribute("href"),
    /^https:\/\/wa.me\/6287717326491\?text=/,
  );
  await page.locator(".testimonial a").first().click();
  await page.locator("#story[open]").waitFor();
  await page.keyboard.press("Escape");
  checkHeaders(await page.goto("/sw-check-missing-page"), 404);
  assert.match(
    await page.locator("meta[name=robots]").getAttribute("content"),
    /noindex/,
  );
  console.log(
    "::notice::Workers HTTPS, review bundle, media bytes, menu, calculator, story dialog, headers, noindex and 404 passed.",
  );
} finally {
  await browser.close();
}
