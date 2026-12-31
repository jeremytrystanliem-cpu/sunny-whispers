import { test, expect } from "@playwright/test";

test("QA01 official channels and rendered variants", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("address a")).toHaveText([
    "WhatsApp: +62 877-1732-6491",
    "X: @sunnywhispers8",
  ]);
  await expect(
    page.locator(".cta:lang(en), #booking-send:lang(en)"),
  ).toHaveText([
    "Book on WhatsApp",
    "Book your session now!",
    "Ask ! ♡",
    "Continue on WhatsApp",
    "Chat with us on WhatsApp",
  ]);
  const links = await page
    .locator("a")
    .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href")));
  expect(links.filter((x) => x?.startsWith("https://wa.me/"))).toHaveLength(5);
  for (const link of links.filter((x) => x?.startsWith("https://wa.me/"))) {
    const url = new URL(link!);
    expect(url.pathname).toBe("/6287717326491");
    expect(url.searchParams.get("text")).toContain("Halo Sunny Whispers");
  }
  expect(links).toContain("https://x.com/sunnywhispers8");
  await expect(page.locator("[data-service] span")).toHaveText([
    "1 pertanyaan",
    "3 kartu / 1 pertanyaan",
    "6 kartu / 1 pertanyaan",
    "6 kartu / 1 pertanyaan",
    "15 menit",
    "30 menit",
    "6 kartu / 1 pertanyaan",
    "1 kartu",
    "3 kartu",
    "6 kartu",
  ]);
  await expect(page.locator(".hero h1")).toHaveText(
    "A little corner for the questions on your mind.",
  );
  await expect(page.locator(".hero .cta")).toHaveText("Book your session now!");
  await expect(page.locator(".price-help p")).toHaveText("Need help choosing?");
  await expect(page.locator(".price-help .cta")).toHaveText("Ask ! ♡");
  await expect(page.locator("#faq")).toContainText(
    "Pemesanan dan sesi reading dilakukan melalui WhatsApp.",
  );
  await expect(page.locator("#cara-pesan")).toContainText(
    "Bayar dengan QRIS dan konfirmasikan pembayaran melalui WhatsApp.",
  );
  await page.locator(".actions a[href='#layanan']").click();
  await expect(page.locator("#layanan h2")).toBeInViewport();
});
test("QA02 preview policy on home and missing pages", async ({ request }) => {
  for (const [path, status] of [
    ["/", 200],
    ["/tidak-ada", 404],
  ] as const) {
    const response = await request.get(path);
    expect(response.status()).toBe(status);
    const h = response.headers();
    expect(h["x-robots-tag"]).toBe("noindex, nofollow");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBe("no-referrer");
    expect(h["permissions-policy"]).toContain("camera=()");
    const policy = h["content-security-policy"].split("; ");
    expect(policy).toEqual(
      expect.arrayContaining([
        "script-src 'self'",
        "default-src 'self'",
        "object-src 'none'",
        "frame-ancestors 'none'",
        "form-action 'none'",
      ]),
    );
  }
});
test("QA03 resize preserves keyboard focus across disclosure breakpoint", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 700 });
  await page.goto("/");
  const first = page.locator("#nav a").first();
  const button = page.locator("#menu");
  await first.focus();
  await page.setViewportSize({ width: 767, height: 700 });
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await page.setViewportSize({ width: 768, height: 700 });
  await expect(first).toBeFocused();
});
test("QA04 preview metadata and reflow under enlarged text", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page).toHaveTitle("Sunny Whispers | Tarot Reading via WhatsApp");
  await expect(page.locator("meta[property='og:title']")).toHaveAttribute(
    "content",
    await page.title(),
  );
  await expect(page.locator("meta[name='description']")).toHaveAttribute(
    "content",
    /Wyspell Cat Deck/,
  );
  await expect(page.locator(".hero .cta")).toBeVisible();
  await page.evaluate(async () => {
    document.documentElement.style.fontSize = "200%";
    await document.fonts.ready;
  });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
