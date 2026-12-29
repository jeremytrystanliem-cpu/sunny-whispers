import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import services from "../src/content/services.json" with { type: "json" };

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => [id, nodes.map((n) => n.target)]),
  ).toEqual([]);
}
test("rendered prices, channels and privacy", async ({ page, baseURL }) => {
  const thirdParty: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).origin !== baseURL)
      thirdParty.push(request.url());
  });
  const response = await page.goto("/");
  expect(response?.headers()["content-security-policy"]).toContain(
    "script-src 'self'",
  );
  expect(response?.headers()["referrer-policy"]).toBe("no-referrer");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("[data-service]")).toHaveCount(10);
  for (const item of services)
    await expect(page.locator(`[data-service="${item.id}"] strong`)).toHaveText(
      "Rp" + item.priceIDR.toLocaleString("id-ID"),
    );
  await expect(
    page
      .locator(".price-group")
      .filter({ has: page.locator('[data-service="S04"]') })
      .locator('p[lang="en"]'),
  ).toHaveText(
    "For every kind of connection — crushes, exes, lovers, situationships, and unfinished stories.",
  );
  await expect(page.locator("body")).not.toContainText(
    /Konfirmasi harga|menunggu izin|Ilustrasi kucing asli/i,
  );
  await expect(page.locator("#tentang")).toContainText("Wyspell Cat Deck");
  await expect(page.locator("#cara-pesan")).toContainText("Pembayaran QRIS");
  await expect(
    page.locator('a[href="https://wa.me/6287717326491"]').last(),
  ).toBeVisible();
  await expect(
    page.locator('a[href="https://x.com/sunnywhispers8"]'),
  ).toBeVisible();
  for (const link of await page.locator(".cta").all())
    await expect(link).toHaveAttribute("href", "https://wa.me/6287717326491");
  await expect(
    page.locator(
      '#testimoni,[href="#testimoni"],form,iframe,[href*="instagram"]',
    ),
  ).toHaveCount(0);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  expect(
    await page.evaluate(() => [
      localStorage.length,
      sessionStorage.length,
      document.cookie,
    ]),
  ).toEqual([0, 0, ""]);
  expect(thirdParty).toEqual([]);
  await audit(page);
});
for (const width of [320, 375, 767, 768, 769, 1023, 1024, 1025, 1440])
  test(`reflow ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    const columns = await page
      .locator(".price-grid")
      .evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      );
    expect(columns).toBe(width < 768 ? 1 : 2);
  });
test("mobile disclosure, keyboard and anchors", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#nav")).toBeVisible();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await audit(page);
  await page.keyboard.press("Escape");
  await expect(page.locator("#nav")).toBeHidden();
  await expect(menu).toBeFocused();
  for (const id of ["tentang", "layanan", "cara-pesan", "kontak"]) {
    await menu.click();
    await page.locator(`#nav a[href="#${id}"]`).click();
    await expect(page.locator("#nav")).toBeHidden();
    await expect(page.locator("#" + id)).toBeInViewport();
  }
});
test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("navigation and WhatsApp remain available", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#nav")).toBeVisible();
    await page.locator('#nav a[href="#layanan"]').click();
    await expect(page.locator("#layanan")).toBeInViewport();
    await expect(page.locator("#layanan .cta")).toBeVisible();
  });
});
test("skip link and missing page recovery", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await audit(page);
  await page.getByRole("link", { name: "Kembali ke beranda" }).click();
  await page.locator(".skip").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});
