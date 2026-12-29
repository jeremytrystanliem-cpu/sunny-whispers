# Sunny Whispers
Official tarot reading website. Internal development; not production-ready.

Read [project documentation](docs/00_PROJECT_CONTEXT.md), [AGENTS.md](AGENTS.md) and [Codex handoff](docs/CODEX_HANDOFF.md).

Stack: Astro static, TypeScript, CSS, Node 22.16.0. Existing source archive must be imported before running npm install. Generate and commit package-lock.json, then use npm ci. Run npm run validate:content, npm run check, npm run lint, npm run format:check, npm run build, npx playwright install --with-deps, npm run test:e2e.

Branching: main stable; develop integration; feature/* and fix/* PR to develop. No production deployment. Track blockers in GitHub Issues.
