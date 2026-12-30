import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("reading photos filter and open with keyboard navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.locator("[data-expand]").click();
  await expect(page.locator("#faces")).toHaveClass(/expanded/);
  const filter = page.locator("#deck select");
  for (const suit of ["Wands", "Swords", "Major Arcana"]) {
    await filter.selectOption(suit);
    await expect(page.locator("#faces a:visible")).toHaveCount(1);
    await expect(page.locator("#faces a:visible")).toHaveAttribute(
      "data-suit",
      suit,
    );
  }
  await filter.selectOption("");
  const first = page.locator("#faces a").first();
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#deck dialog")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#face-name")).toHaveText("Nine of Wands");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#face-name")).toHaveText("The Tower");
  expect(
    (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
  await expect(page.locator("#quote-next")).toBeVisible();
});
test("card fan opens directly and resets its filter on collapse", async ({
  page,
}) => {
  await page.goto("/");
  const filter = page.locator("#suit");
  await expect(filter).toBeHidden();
  await page.locator("#faces img").nth(1).click();
  await expect(page.locator("#face-name")).toHaveText("Six of Swords");
  await page.locator("#close").click();
  const toggle = page.locator("[data-expand]");
  await toggle.click();
  await filter.selectOption("Wands");
  await toggle.click();
  await expect(page.locator("#faces a:visible")).toHaveCount(3);
  await expect(filter).toBeHidden();
  await page.locator(".about-link").click();
  await expect(page.locator("#layanan h2")).toBeInViewport();
  await page.locator('[data-pick="S04"] strong').click();
  await expect(page.locator("#reading")).toHaveValue("S04");
});
