# Sunny Whispers

Internal static tarot reading website. See the [project context](docs/00_PROJECT_CONTEXT.md), [AGENTS.md](AGENTS.md), [original handoff](docs/CODEX_HANDOFF.md) and [Room 06 report](docs/06_WEBSITE_DEVELOPMENT.md). The source archive has been imported. This preview is not approved for production.

## Development

Use Node 24.22.3 from `.nvmrc` and npm. The source archive's Node 22.16.0 predates the minimum supported by the current dependency tree.

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run validate:content
npm run check
npm run lint
npm run format:check
npm run build
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
npm audit --audit-level=high
```

Content validation includes the Rooms 03–04 baseline check. Confirm price validity, consent and licenses separately. Keep original artwork, customer records and permissions outside the public build.

Playwright starts a local static preview on port 4321. Stop any existing server on that port before testing. If the browser CDN is unavailable, use a compatible installed browser for a partial Linux run with `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e -- --project=chromium --project=mobile-chromium`.

Use `feature/*` or `fix/*` branches from `develop` and target PRs to `develop`. Track blockers in GitHub Issues. Keep `main` stable. No production deployment.
