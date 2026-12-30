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
