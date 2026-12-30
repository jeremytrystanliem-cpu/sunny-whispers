import { test, expect } from "@playwright/test";

test("booking calculates selected services and prepares WhatsApp message", async ({
  page,
}) => {
  await page.goto("/");
  const reading = page.locator("#reading");
  const extra = page.locator("#extra");
  const send = page.locator("#booking-send");
  await expect(send).toHaveAttribute("aria-disabled", "true");
  await reading.selectOption("S04");
  await expect(page.locator("#booking-total")).toHaveText("Rp25.000");
  await extra.selectOption("S09");
  await expect(page.locator("#booking-total")).toHaveText("Rp35.000");
  const href = await send.getAttribute("href");
  const url = new URL(href!);
  expect(url.origin).toBe("https://wa.me");
  expect(url.pathname).toBe("/6287717326491");
  expect(url.searchParams.get("text")).toContain("Love Package");
  expect(url.searchParams.get("text")).toContain("Rp35.000");
  await reading.selectOption("");
  await expect(extra).toBeDisabled();
  await expect(page.locator("#booking-total")).toHaveText("Rp0");
  await expect(send).not.toHaveAttribute("href", /.+/);
});

import services from "../src/content/services.json" with { type: "json" };
import AxeBuilder from "@axe-core/playwright";

test("pricelist, 28 booking combinations, exact preview and reset", async ({
  page,
}) => {
  await page.goto("/");
  const extra = page.locator("#extra");
  for (const service of services.slice(0, 7)) {
    await page.locator('[data-pick="' + service.id + '"]').click();
    await expect(page.locator("#reading")).toHaveValue(service.id);
    await expect(extra).toHaveValue("");
    for (const add of [undefined, ...services.slice(7)]) {
      await extra.selectOption(add?.id ?? "");
      const amount =
        "Rp" +
        (service.priceIDR + (add?.priceIDR ?? 0)).toLocaleString("id-ID");
      await expect(page.locator("#booking-total")).toHaveText(amount);
      const link = new URL(
        (await page.locator("#booking-send").getAttribute("href"))!,
      );
      const message = link.searchParams.get("text");
      expect(message).toBe(
        [
          "Halo Sunny Whispers! Aku ingin memesan tarot reading.",
          "",
          "Layanan: " + service.group.split(" (")[0],
          "Varian: " + service.variant,
          "Tambahan kartu: " + (add?.variant ?? "Tidak ada"),
          "Estimasi total: " + amount,
          "",
          "Mohon konfirmasi pesanan dan informasi pembayaran QRIS. Terima kasih!",
        ].join("\n"),
      );
      expect(await page.locator("#preview p").textContent()).toBe(message);
    }
  }
  await page.locator("#preview summary").click();
  await expect(page.locator("#preview p")).toBeVisible();
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.locator("#reset").click();
  await expect(page.locator("#reading")).toBeFocused();
  await expect(page.locator("#preview")).toBeHidden();
  await expect(page.locator("#booking-send")).not.toHaveAttribute("href", /.+/);
});

test("browse stories and FAQ without autoplay", async ({ page }) => {
  await page.goto("/");
  await page.locator("#quote-next").click();
  await expect(page.locator("#position")).toHaveText(/^2.*25$/);
  await page.locator("#quote-prev").click();
  await expect(page.locator("#quote-prev")).toBeDisabled();
  await page.locator("#all").click();
  await expect(page.locator("#all")).toHaveAttribute("aria-expanded", "true");
  await expect
    .poll(() =>
      page
        .locator("#quote-track")
        .evaluate((e) => e.scrollWidth - e.clientWidth),
    )
    .toBe(0);
  await page.locator("#all").click();
  const summary = page.locator("#faq summary").first();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#faq details[open]")).toHaveCount(1);
});
test("anonymous screenshots open, close and retain focus", async ({ page }) => {
  await page.goto("/");
  const first = page.locator(".testimonial a").first();
  await first.focus();
  await page.keyboard.press("Enter");
  const dialog = page.locator("#story");
  await expect(dialog).toBeVisible();
  await dialog.locator("img").evaluate((img: HTMLImageElement) => img.decode());
  await expect(dialog.locator("img")).toHaveAttribute(
    "alt",
    /ga sugar coating/,
  );
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
});
