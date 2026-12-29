import { defineConfig } from "astro/config";
export default defineConfig({
  output: "static",
  // Keep the menu in an external module compatible with script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
  build: { inlineStylesheets: "never" },
});
