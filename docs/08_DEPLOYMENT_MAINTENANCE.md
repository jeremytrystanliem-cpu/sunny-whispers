# Room 08 — Temporary preview preparation

## Pembaruan arsip dan foto sesi

Uji langsung melalui [GitHub Actions](https://github.com/jeremytrystanliem-cpu/sunny-whispers/actions/runs/52696332086) lulus untuk c93c43d. Bundle dan data gambar cocok dengan build, HTTPS, CSP, kebijakan referrer, noindex, menu mobile, kalkulator, dialog testimoni dan 404 berfungsi. Tidak ada pesan atau pembayaran dikirim. Hasil ini berlaku untuk host tinjauan.

Host tinjauan dari pemilik adalah https://sunny-whispers.jeremytrystanliem.workers.dev/. Workflow PR cabang fitur menjalankan scripts/check-workers.mjs setelah build untuk memeriksa bundle, media, HTTPS, header, noindex, navigasi, kalkulator, dialog dan 404 tanpa mengirim pesanan. Gunakan hasil langkah smoke test pada SHA terbaru. Pages mengecualikan folder feedback.

## Kandidat tinjauan klien · 30 Desember 2026

Target tinjauan fungsional adalah Workers Free dari feature/website-mvp di root, Node 24.22.3, npm run build tanpa PAGES_PREVIEW, npx wrangler deploy melalui integrasi pemilik. wrangler.jsonc menyajikan dist dengan 404-page. GitHub melaporkan Workers Builds sukses untuk b529e2f dengan versi 53c376b6-f37b-4492-9ac0-8f4d6ed67159. Hasil build tidak membuktikan URL aktif. Host workers.dev tidak ditemukan dalam hasil integrasi atau repositori. Cocokkan versi aktif dan uji HTTPS, CSP, noindex, 404, aset, tautan dan pesanan pada host sebenarnya sebelum serah terima. Untuk rollback pilih versi terverifikasi sebelumnya di Workers.

Pages tetap terpisah dengan PAGES_PREVIEW=1. Push validasi tidak memublikasikan Pages. PR #6 tetap draft ke develop. Domain resmi dan peluncuran masih ditunda. Status CI per SHA tersedia di PR.

Catatan berikut merupakan riwayat dan berlaku sejauh konsisten dengan pembaruan ini.

Owner authorized public preview, not production release. Baseline 6817a6c. Repository public, default main, PR #6 remains draft. Pages-specific build: `PAGES_PREVIEW=1 npm run build`; default build unchanged. Base /sunny-whispers and site origin configured only for preview. Root asset URLs and home links adjusted. Both HTML pages retain noindex. Testimonials source is empty.

Workflow pages-preview.yml runs validation on feature branch pushes and defines manual dispatch. It uploads dist only, with seven-day retention. Visual review variant now disables booking CTA, removes contact links and payment instructions, hides testimonials and adds a notice. Prices remain as design references. A manual publish input gates the deploy job after validation. GitHub Pages commercial-use eligibility still requires confirmation; do not publish if the review variant is not eligible. Manual dispatch also requires workflow on default branch; no main changes or merge authorized. GitHub Pages cannot reproduce the custom HTTP headers in public/_headers; noindex meta is not access control. Target URL (not deployed): https://jeremytrystanliem-cpu.github.io/sunny-whispers/.

CI results for new revision pending verification. Connector cannot enable Pages or dispatch workflows. To enable manual dispatch without merging PR #6, an authorized owner must separately approve adding a workflow to main, then configure Settings > Pages > GitHub Actions and environment branch permissions. Do not publish before successful CI and eligibility review. Artifact checks are not live smoke tests. Manual UAT, content approval and production authorization remain open. No paid services, visibility changes or production indexing.

References: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits and https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow.

## Public visual preview preparation (owner authorized, 30 Dec 2026 WIB)

Baseline `8248f085fbcfb2bfa1d3a0ba4b8bfa3cd4ea479e`. The Pages variant is a design-only review: title and notice explicitly identify it as nontransactional, price examples are labeled as design references, booking controls are disabled, social/contact/payment instructions and testimonials are absent. Normal build functionality is preserved. GitHub Pages prohibits operating an online business or facilitating commercial transactions; this variant is solely for visual review. Do not use this URL for customer acquisition or transactions. HTML noindex/nofollow is not access control and host-specific headers are not supported by Pages.

The feature-branch workflow preserves normal regression checks, adds browser tests for the exact Pages variant and artifact validation, and allows an explicitly marked publish push only from `feature/website-mvp` after validation. This avoids putting a dispatch workflow on main. Routine pushes still validate without publishing. Enable Pages with GitHub Actions and restrict the `github-pages` environment to `feature/website-mvp` before the explicit publish push. No merge, default branch change, domain or paid service is needed.

Local content validation, type check, lint, formatting, normal build, Pages build, artifact assertions and npm audit passed. Local Playwright browser installation was blocked by HTTP 403 from its download CDN; full regression checks must pass in hosted GitHub Actions before deploy. Deployment and live smoke tests remain pending.

## Client-ready delivery strategy — 30 Dec 2026 WIB

Supersedes the domain-first release plan. Domain sunnywhispers.com and official launch deferred until explicit client approval. Keep PR #6 draft. Audit baseline e39f2f14: Website checks run 52581996805 passed all listed steps; this is not evidence for subsequent changes or Pages deployment. FAQ added per latest owner request using confirmed deck, reading and payment facts only. Both modes have FAQ regression assertions. Pages remains nontransactional, noindex, design-only; use only if eligible under GitHub terms. No external contact links or payment instructions in Pages. Functional build retains all approved channels and prices. FR-06 remains blocked: testimonials array empty, no publication permission evidence verified. Asset rights and reconstructed logo require owner confirmation; external profile anonymity requires manual UAT.

Cloudflare Workers Free: existing wrangler.jsonc serves dist with 404-page handling. Build without PAGES_PREVIEW, then use authenticated Wrangler (npx wrangler deploy) or Workers dashboard with build command npm run build and deploy command npx wrangler deploy. Confirm free plan, account access, actual workers.dev hostname, headers, HTTPS, noindex, 404, access restrictions and rollback before sharing. No account provisioning or deployment performed. No custom domain required. No automatic production deployment.

Manual UAT: compare desktop/tablet/mobile to approved design; check 320–1920px reflow, portrait/landscape, 200%/400% zoom, keyboard, VoiceOver/NVDA, all ten prices, FAQ, images/fonts/favicon, menu, anchors and 404. On Pages verify disabled CTAs and no external contact or payment links. On functional host verify official WA/X handoff and anonymous profiles without sending unsolicited messages or making payments. Confirm approved testimonials and rights privately. Record URL, SHA, date, device, expected/actual and pass/fail. Verify live headers and noindex; noindex is not privacy. Repeat Lighthouse mobile three times per variant, record medians and compare Room 07. No client-ready signoff until current CI, live smoke, manual UAT and content gates pass or documented scope exception.

## RC1 polish — 30 Dec 2026 WIB

Removed prototype labels from the design-review variant; retained a single explicit review notice, official prices as design references, disabled booking controls, no contact/payment links, and noindex. Added regression assertions against placeholder labels. Functional build continues to offer WhatsApp booking, QRIS confirmation, X and FAQ. No testimonial permission or new asset-rights evidence received. GitHub Pages publish requested via gated workflow; actual job and live URL must be verified. Workers deployment requires an authenticated Cloudflare account; do not invent a hostname or claim deployment. Domain purchase and official launch remain deferred.

## Workers build retry — 30 Dec 2026

Cloudflare log at 04:37 UTC confirms Node 24.22.3 installs but package.json is missing in the checked-out root. Verified package.json and wrangler.jsonc exist at feature branch HEAD d993d912. Trigger a fresh feature-branch push rather than retrying an older build; verify branch and commit in Cloudflare build metadata. No application source change or official launch.
