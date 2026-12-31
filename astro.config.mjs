import { defineConfig } from "astro/config";
export default defineConfig({
  output: "static",
  ...(process.env.PAGES_PREVIEW === "1"
    ? {
        site: "https://jeremytrystanliem-cpu.github.io",
        base: "/sunny-whispers",
      }
    : {}),
  // Keep the menu in an external module compatible with script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
  build: { inlineStylesheets: "never" },
});
