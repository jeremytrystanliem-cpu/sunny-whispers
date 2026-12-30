import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = "/sunny-whispers/";
test("Pages design preview is nontransactional and loads assets", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  const response = await page.goto(base);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Sunny Whispers | Preview Desain");
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  await expect(page.locator("main")).toContainText("bukan penawaran layanan");
  await expect(page.locator("body")).not.toContainText(
    /Contoh CTA|Contoh alur|Contoh penutup|Contoh pembayaran/,
  );
  await expect(page.locator("#faq")).toContainText("Wyspell Cat Deck");
  await expect(page.locator("#faq")).toContainText("tidak menerima pembayaran");
  await expect(page.locator("#layanan")).toContainText("referensi desain");
  await expect(page.locator("[data-service]")).toHaveCount(10);
  await expect(page.locator(".cta[aria-disabled=true]")).toHaveCount(4);
  await expect(
    page.locator(
      "a.cta, #testimoni, form, iframe, a[href^='http'], a[href^='tel:'], a[href^='mailto:']",
    ),
  ).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(
    /6287717326491|877-1732-6491|@sunnywhispers8|Pembayaran QRIS/,
  );
  await page.locator("#faces").scrollIntoViewIfNeeded();
  await page.locator(".lockup").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page.evaluate(() =>
        Array.from(document.images).every(
          (img) => img.complete && img.naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);
  await page.evaluate(() =>
    Promise.all(Array.from(document.images, (img) => img.decode())),
  );
  await page.evaluate(() => document.fonts.ready);
  expect(errors).toEqual([]);
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
});

test("Pages preview navigation and reflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(base);
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await page.locator('#nav a[href="#layanan"]').click();
  await expect(page.locator("#layanan")).toBeInViewport();
  await expect(page.locator("#nav")).toBeHidden();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
  const missing = await page.goto(`${base}does-not-exist`);
  expect(missing?.status()).toBe(404);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  await page.getByRole("link", { name: "Kembali ke beranda" }).click();
  await expect(page).toHaveURL(new RegExp(`${base}$`));
});
