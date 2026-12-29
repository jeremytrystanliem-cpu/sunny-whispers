import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";

// Mirror the single /* rule in static preview while allowing Vite HMR in dev.
const headers = Object.fromEntries(
  readFileSync(new URL("./public/_headers", import.meta.url), "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.trim().split(": ")),
);
export default defineConfig({
  output: "static",
  server: process.argv.includes("preview") ? { headers } : {},
  // Keep the menu in an external module compatible with script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
  build: { inlineStylesheets: "never" },
});
