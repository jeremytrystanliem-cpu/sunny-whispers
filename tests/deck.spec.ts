import { test, expect } from "@playwright/test";

// Exercise the bundled controls without shipping stand-in art or claiming deck provenance.
test("gallery mechanics in an isolated DOM fixture", async ({ page }) => {
  await page.route("**/", async (route) => {
    const response = await route.fetch();
    const anchors = ["A", "A", "B"]
      .map(
        (s, i) =>
          `<a href="#faces" data-suit="${s}"><img alt="" src="/favicon.ico">${i}</a>`,
      )
      .join("");
    const fixture = `<section id="deck"><select><option value="">All</option><option>A</option></select>
 <div class="testimonial-controls"><button data-expand></button></div><div class="rail" id="faces">${anchors}</div>
 <dialog><button>Close</button><h3></h3><div id="art"></div><button data-back></button><button data-forward></button></dialog></section>`;
    await route.fulfill({
      response,
      body: (await response.text()).replace("</main>", fixture + "</main>"),
    });
  });
  await page.goto("/");
  await page.locator("[data-expand]").click();
  await expect(page.locator("#faces")).toHaveClass(/expanded/);
  await page.locator("#deck select").selectOption("A");
  await expect(page.locator("#faces a:visible")).toHaveCount(2);
  const first = page.locator("#faces a").first();
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("dialog h3")).toHaveText("1");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog h3")).toHaveText("0");
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
  await expect(page.locator("#quote-next")).toBeVisible();
});
