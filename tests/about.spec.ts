import { test, expect } from "@playwright/test";
test("About shows reflection prompts and leads to service selection without deck photos", async ({
  page,
}) => {
  const assets: string[] = [];
  page.on("request", (req) => {
    if (req.url().includes("/deck/")) assets.push(req.url());
  });
  await page.goto("/");
  await expect(page.locator("#tentang .reflections li")).toHaveCount(2);
  await expect(
    page.locator("#deck, [src*='/deck/'], [href*='/deck/']"),
  ).toHaveCount(0);
  const art = page.locator(".reflections img");
  await art.scrollIntoViewIfNeeded();
  await art.evaluate((image: HTMLImageElement) => image.decode());
  await expect(art).toHaveAttribute("alt", "");
  await page.locator(".about-link").click();
  await expect(page.locator("#layanan h2")).toBeInViewport();
  await page.locator('[data-pick="S04"] strong').click();
  await expect(page.locator("#reading")).toHaveValue("S04");
  expect(assets).toEqual([]);
});
