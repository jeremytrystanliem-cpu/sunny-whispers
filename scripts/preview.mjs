import { preview } from "astro";
import { parseArgs } from "node:util";
import { readFileSync } from "node:fs";

const {
  values: { host, port },
} = parseArgs({
  options: {
    host: { type: "string", default: "127.0.0.1" },
    port: { type: "string", default: "4321" },
  },
});
// The static 404 handler bypasses Vite's file headers. Apply the single
// wildcard rule before either handler writes its response.
const headers = Object.fromEntries(
  readFileSync(new URL("../public/_headers", import.meta.url), "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.trim().split(": ")),
);

const { server } = await preview({ server: { host, port: Number(port) } });
server.prependListener("request", (_req, res) => {
  for (const [name, value] of Object.entries(headers))
    res.setHeader(name, value);
});
