# Room 08 — Temporary preview preparation

Owner authorized public preview, not production release. Baseline 6817a6c. Repository public, default main, PR #6 remains draft. Pages-specific build: `PAGES_PREVIEW=1 npm run build`; default build unchanged. Base /sunny-whispers and site origin configured only for preview. Root asset URLs and home links adjusted. Both HTML pages retain noindex. Testimonials source is empty.

Workflow pages-preview.yml runs validation on feature branch pushes and defines manual dispatch. It uploads dist only, with seven-day retention. No deploy job: GitHub Pages terms prohibit hosting sites primarily facilitating commercial transactions; the current site has live WhatsApp booking and QRIS instructions. Use an alternative host for a functional preview or agree on a non-transactional review-only variant before reconsidering Pages. Manual dispatch also requires workflow on default branch; no main changes or merge authorized. GitHub Pages cannot reproduce the custom HTTP headers in public/_headers; noindex meta is not access control. Target URL (not deployed): https://jeremytrystanliem-cpu.github.io/sunny-whispers/.

CI results for new revision pending verification. Artifact checks are not live smoke tests. Manual UAT, content approval and production authorization remain open. No paid services, visibility changes or production indexing.

References: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits and https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow.
