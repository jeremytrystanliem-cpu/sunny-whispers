# Sunny Whispers — Software Architecture

## Kandidat tinjauan klien · 30 Desember 2026

Harga dari src/content/services.json dirender Astro ke daftar harga dan opsi select. Perhitungan lokal tanpa persistensi. Pesan dibentuk sekali, ditampilkan dengan textContent dan dikodekan untuk wa.me. Kontak footer tetap berfungsi tanpa JavaScript. Base /sunny-whispers/ membatasi Pages ke simulasi lokal tanpa kontak, pembayaran, tombol kirim atau testimoni.

Deck.astro mengurutkan featured lebih dulu, merender gambar lokal lazy dengan dimensi eksplisit, menyaring berdasarkan suit dan memakai dialog modal dengan tombol panah, sentuhan dan Escape. Data kosong menghilangkan seluruh bagian galeri. Tidak ada pengambilan gambar eksternal atau pembacaan otomatis.

Catatan berikut merupakan riwayat dan berlaku sejauh konsisten dengan pembaruan ini.

**Versi:** 1.1 | **Tanggal:** 29 Desember 2026 | **Status:** baseline teknis internal final untuk handoff bersyarat; design gate belum lulus. Tidak ada implementasi website.

## 1. Sumber dan batas scope

- 00_PROJECT_CONTEXT.md v1.0: identitas, kontak, aturan bisnis.
- 01_PRD.md v1.0: FR-01–09, AC-01–10, NFR-01–07, SEC-01–06, DoD.
- 02_BRAND_DESIGN_SYSTEM.md v0.1: semantic tokens, typography, responsive, contrast.
- 03_ASSETS_CONTENT.md v0.2: S01–10, C01–11, A01–12, V01–07, register testimoni dan izin.
- 04_UI_UX_DESIGN.md v0.3: IA, UI01–09, Appendix B dan design gate.
- [Figma baseline internal](https://www.figma.com/design/wJoE4YRhNbTBOdt8yjppL0): metadata langsung mengonfirmasi sembilan halaman: Project Overview, Foundations, Visual Assets, Components, Mobile Design, Tablet Design, Desktop Design, Prototype Notes, Design Handoff. Frame 4:80, 4:169, 4:255 berasal dari dokumen 04; belum diaudit ulang secara visual pada room ini. Audit clipping terdahulu bukan bukti QA final.

CONFIRMED = aturan bisnis; INTERNAL = baseline kerja; DECIDED = keputusan teknis room 05, bukan approval client; PROPOSED = target/usulan; TBD = belum diketahui. Flow dan fitur disetujui; desain tidak diasumsikan disetujui client. Tidak mengubah PRD.

Website informasional satu halaman. Reader anonim, Wyspell Cat Deck, harga resmi, testimoni autentik berizin, QRIS dengan konfirmasi WhatsApp. Booking dan reading sepenuhnya di WhatsApp. Tidak ada backend, database, auth, API bisnis, checkout, QR pembayaran publik, form, tracker, CMS atau Instagram. Tidak ada janji hasil atau SLA.

## 2. Architecture decision records

| ID | Keputusan | Alasan / trade-off |
|---|---|---|
| ADR-01 | Astro SSG, output static | HTML siap crawler, komponen reusable, JS minimal; perlu rebuild saat konten berubah. HTML/CSS murni lebih ringan tooling tetapi kurang nyaman untuk data berulang. |
| ADR-02 | TypeScript strict, Astro components, native CSS | Kontrak data dan token konsisten; React/Next/Tailwind tidak diperlukan. |
| ADR-03 | Typed local data, Git | Konten mudah diaudit; update oleh maintainer, tanpa CMS atau database. |
| ADR-04 | Progressive enhancement | Navigasi dan CTA tetap berfungsi tanpa JS; script hanya disclosure bila diperlukan. |
| ADR-05 | npm, Node LTS kompatibel, lockfile | Reproducible build; pin versi tepat saat bootstrap, jangan gunakan latest di CI. |
| ADR-06 | GitHub private repo, GitHub Actions | Review dan quality gate; akun/repo belum dibuat. |
| ADR-07 | Cloudflare Workers Static Assets, tanpa Worker script | Koreksi pilihan awal Pages: dokumentasi Astro terkini merekomendasikan Workers untuk proyek baru. Deploy dist saja, tanpa adapter SSR, bindings atau compute aplikasi. Portabel ke static hosting lain. |
| ADR-08 | Astro Check, ESLint, Prettier, Playwright, axe-core, Lighthouse | Dev-only tooling; tambah plugin hanya yang diperlukan, tanpa framework unit test sampai ada logika kompleks. |

Referensi teknis eksternal (diperiksa 29 Desember 2026): https://docs.astro.build/en/guides/deploy/cloudflare/ dan https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/ . Hosting/domain/biaya dan akses akun tetap TBD. Tidak ada layanan yang diprovisikan.

## 3. System architecture

```mermaid
flowchart LR
  A[Approved content and assets] --> B[Astro build in CI]
  B --> C[Static dist: HTML CSS JS images]
  C --> D[Static CDN HTTPS]
  D --> E[Browser]
  E -->|Explicit link| F[WhatsApp official]
  E -->|Explicit link| G[X official]
  F --> H[Owner handles booking QRIS confirmation and reading]
```

Build-time only: data validation, rendering, image optimization. Runtime: static file requests dan interaksi lokal; tidak ada state global, session, localStorage atau network fetch bisnis. WhatsApp/X adalah batas eksternal; klik tidak berarti booking sukses. Nomor WA tetap tampil. Tidak mengirim isi pertanyaan pelanggan melalui URL atau telemetry.

## 4. Repository structure (rencana, belum dibuat)

```text
sunny-whispers/
  .github/workflows/ci.yml
  .github/workflows/release.yml
  src/
    pages/index.astro
    pages/404.astro
    layouts/BaseLayout.astro
    components/
      ui/WhatsAppLink.astro
      ui/SectionHeading.astro
      ui/PriceGroup.astro
      ui/Testimonial.astro
      sections/Header.astro
      sections/Hero.astro
      sections/About.astro
      sections/Services.astro
      sections/Testimonials.astro
      sections/BookingInfo.astro
      sections/ClosingCTA.astro
      sections/Footer.astro
    content/site.ts
    content/services.ts
    content/testimonials.ts
    content/copy.ts
    styles/tokens.css
    styles/global.css
    assets/brand/
    assets/illustrations/
    assets/deck/
    assets/fonts/
    assets/testimonials/
  public/favicon.svg
  public/og-image.jpg
  public/_headers
  public/robots.txt
  tests/e2e/
  scripts/validate-content.mjs
  astro.config.mjs
  tsconfig.json
  wrangler.jsonc
  package.json
  package-lock.json
  .nvmrc
  .gitignore
  README.md
```

Buat folder hanya bila digunakan. Sitemap dibuat saat domain tersedia; robots dibedakan berdasarkan environment. Dokumen internal dan vault asli/izin di luar repo deploy; jangan commit data privat bahkan ke repo private. dist, node_modules, env lokal, test output di-ignore. Tidak ada monorepo atau layer service/repository abstrak.

## 5. Component architecture dan routing

BaseLayout: lang, metadata, skip link, global CSS; index menyusun Header, main (Hero, About, Services, Testimonials kondisional, BookingInfo, ClosingCTA), Footer. Route `/` dan 404 teknis; anchor `#tentang`, `#layanan`, `#testimoni`, `#cara-pesan`, `#kontak`. Nav dan section testimoni berasal dari kondisi yang sama agar tidak ada dead anchor. Tidak ada route transaksi.

| UI / komponen | Kontrak / perilaku | Trace |
|---|---|---|
| UI01 Header | brand, nav items, disclosure; link biasa jika JS gagal | FR-01,03,08 |
| UI02 WhatsAppLink | label, variant; URL dari site config; anchor bukan button | FR-03 |
| UI03 Hero | C01–03, link layanan, ilustrasi opsional | FR-01,03,04 |
| UI04 About | C04,06, deck akurat | FR-01,09 |
| UI05 PriceGroup / Services | heading kelompok, daftar varian dan harga HTML; Additional Cards terpisah | FR-02 |
| UI06 Testimonial(s) | kutipan dan atribusi yang diizinkan; tinggi fleksibel; omit bila kosong | FR-06 |
| UI07 BookingInfo | C07–08; WA dan QRIS informasional | FR-04,05 |
| UI09 ClosingCTA | C10 dan UI02 | FR-03 |
| UI08 Footer | C11, nomor WA terlihat, X | FR-01,03,07 |

Props typed dan scoped CSS; shared token global; jangan buat komponen generik untuk setiap div. Satu DOM responsive, bukan tiga halaman duplikat. Menu mobile: progressive enhancement, button aria-expanded/controls, Escape menutup dan fokus kembali, close saat anchor dipilih; tanpa JS tampilkan nav sederhana. Same-tab, tanpa prefill sebagai default internal sesuai UX; perubahan dicatat. Tidak ada sticky CTA/carousel/filter.

## 6. Data dan content lifecycle

site.ts menyimpan brand, deck, WA `https://wa.me/6287717326491`, display `+62 877-1732-6491`, X `https://x.com/sunnywhispers8`, locale kerja id, domain TBD. Tidak ada field Instagram. services.ts: id stabil, group, label, variant, priceIDR integer, catatan resmi opsional. Format Intl.NumberFormat id-ID atau format konsisten Rp5.000. copy.ts: C01–11 dan metadata; hanya copy yang disetujui masuk release. testimonials.ts: id publik, quote, attribution opsional; hanya hasil sanitasi yang berizin, tanpa link sumber atau bukti izin. Register privat memetakan ID dan versi. Tidak ada raw HTML dari konten.

Baseline harga transkripsi (belum konfirmasi keberlakuan): S01 Yes or No 1 question 5000; S02/S03 General Reading 3/6 cards 1 question 10000/16000; S04 Love Package 6 cards 1 question 25000; S05/S06 Reading Session 15/30 minutes 35000/65000; S07 Career Reading 6 cards 1 question 28000; S08–10 Additional Cards 1/3/6 cards 5000/10000/15000. Perbedaan deskripsi Love Package antara 03 dan 04 ditahan sampai konfirmasi. Jangan menambah ketentuan.

Validasi build: ID unik, harga integer positif, sepuluh varian cocok baseline terverifikasi, URL allowlist, anchor konsisten, aset tersedia, tidak ada placeholder produksi. Review manusia wajib untuk harga, izin, makna kutipan, hak dan privasi; flag bukan bukti izin. Preview privat boleh label draft tanpa testimoni rekaan. Jika belum ada izin, hilangkan section dan nav; release penuh tetap tertahan sampai FR-06 terpenuhi atau pengecualian tertulis. Update via branch/PR, review, build, QA, deploy; penarikan izin: hapus konten, redeploy, purge cache dan pastikan rollback tidak menghidupkan kembali konten yang ditarik.

## 7. Responsive dan design tokens

| Range | Grid konseptual | Padding | Section gap | Hero / harga / testimoni |
|---|---|---|---|---|
| 320–767 | 4 | 16px | 48px | stack / 1 / 1 |
| 768–1023 | 8 | 24px | 64px | 2 jika cukup / 2 / 2 |
| >=1024 | 12 | 32px | 80px | 2 / 2 / maks 3 |

Container 1200px termasuk padding; gutter 16/24/24; teks max 65ch. Grid/flex, min-width:0, wrap, ukuran gambar responsif, tanpa fixed height untuk teks. Tablet disclosure jika nav tidak muat. Urutan DOM copy-first. Figma Auto Layout diterjemahkan ke flow CSS, bukan absolute positioning. Uji breakpoint ±1px, 320/375/768/1024/1440, landscape, zoom 200% dan reflow 320 CSS px. Jangan menyembunyikan overflow untuk menutupi bug.

Tokens dari DS §12: primitive pink #E278B1, blue #444FA4, cream #FFF1BE, peach #F4B3A0, kitten #FFF5E8, cocoa #783F38; semantic bg kitten, text cocoa, action/heading blue, on-action white, hover #343A80. Pink dekoratif; panel harga blue dengan teks putih/cream dan focus ring terang diuji. Spacing base 4, radius 8/16/24, CTA min 44, focus 2 offset 3, motion 150–200ms opsional. Fraunces/Nunito Sans usulan, fallback Georgia/system-ui; lisensi dan kecocokan Figma belum final. H1 36/56, H2 28/40, body 16; rem dan line-height DS. Sinkronkan Figma variables dengan CSS manual melalui mapping terdokumentasi; tidak perlu pipeline token otomatis. Perbedaan warna sampling poster tidak otomatis mengubah token.

## 8. Asset management

Vault privat: originals, permissions, working, register. Hanya ekspor lolos review masuk src/assets (Astro Image/Picture untuk raster), public untuk favicon/OG dan file yang butuh URL tetap. Naming `sw-category-subject-vNN-widthw.ext`; tanpa identitas pribadi. Logo harus dari poster/logo asli; kandidat regenerasi bukan ekstraksi identik, jangan gunakan sebelum review. Tidak membuat maskot baru atau replika deck. Cek lisensi font, ikon, artwork dan hak adaptasi; strip EXIF/GPS/XMP/IPTC, sanitasi SVG, audit piksel dan nama file. Screenshot testimoni redaksi permanen, teks ekuivalen disetujui; prefer HTML. Hero 4:3, 480/800/1200/1600w sesuai kebutuhan; WebP/AVIF, PNG transparan bila perlu; SVG terpercaya. OG 1200×630. Alt kosong dekorasi, deskriptif untuk informasi. Jangan menyalin seluruh frame Figma sebagai gambar halaman.

## 9. SEO

HTML statis, satu H1, H2/H3 logis, title usulan Sunny Whispers | Tarot Reading via WhatsApp, description dari 03 §11 setelah harga/copy valid. lang=id jika copy Indonesia final. Canonical absolut domain produksi, OG/Twitter metadata, favicon, sitemap hanya URL canonical (bukan anchor), robots produksi mengizinkan crawler sesuai keputusan pemilik. 404 status benar, redirect HTTP ke HTTPS dan domain alternatif ke canonical. Preview terlindung akses hosting bila tersedia, X-Robots-Tag noindex dan meta noindex; robots bukan keamanan dan jangan memblokir crawl yang perlu membaca noindex. Tidak ada rating schema, alamat atau identitas rekaan; structured data opsional hanya fakta terverifikasi. Search Console setelah domain; tanpa janji ranking. Privacy page hanya jika evaluasi kebutuhan menyatakan perlu.

## 10. Accessibility

Target WCAG 2.2 AA (usulan PRD): teks normal 4.5:1, besar 3:1, kontrol bermakna 3:1. White/blue dan cocoa/canvas lulus audit awal DS; white/pink gagal. Uji pasangan aktual termasuk panel gelap, focus, hover, opacity. Landmark, skip link, heading, link deskriptif, focus terlihat tidak tertutup, urutan tab logis, target 44px disarankan (minimum 24 dengan pengecualian standar), reduced motion, zoom/reflow dan text spacing. Alt sesuai fungsi, tidak mengandalkan warna saja. Uji keyboard, VoiceOver/Safari atau NVDA, axe; automated pass bukan sertifikasi. CTA dan harga tetap tersedia tanpa JS.

## 11. Performance budgets (PROPOSED, bukan SLA)

| Metrik | Target |
|---|---|
| LCP / INP / CLS p75 field | <=2.5s / <=200ms / <=0.1 |
| Lighthouse mobile lab | >=90 performance, 3 run median; catat environment |
| Initial transfer mobile | <=500 KB compressed, cold cache, sebelum lazy assets |
| JS initial / CSS initial | <=20 KB / <=35 KB compressed |
| Font total initial | <=100 KB WOFF2 |
| Hero mobile / desktop | <=150 / <=250 KB |
| Deck / motif / logo / OG | <=150 / 30 / 30 / 300 KB |
| Screenshot testimoni | <=100 KB per gambar bila digunakan |

Gunakan srcset/sizes, dimensi intrinsik, eager LCP dan fetchpriority high bila tepat, lazy nonkritis, font-display swap, preload hanya aset kritis terukur. Tidak ada third-party embed atau runtime image API. Cache hashed assets immutable; HTML revalidate; public unversioned assets TTL pendek. Ukur build dan network, Lighthouse mobile throttled, real device. Lab TBT bukan INP lapangan; field metrics hanya jika tersedia tanpa menambah tracking tak disetujui. Budget exception terdokumentasi dengan alasan dan review.

## 12. Security dan privacy

SEC-01–06: audit dist, metadata, source map (nonaktif publik), nama file, gambar, profil WA/X dan repo. Jangan commit secret atau sumber testimoni. HTTPS, no mixed content; header CSP default-src self, object-src none, base-uri self, frame-ancestors none, form-action none, img/font/script/style self dengan pengecualian minimum berdasarkan output build; uji report-only dahulu, gunakan hash untuk inline yang diperlukan atau externalize, jangan blanket unsafe-inline. Referrer-Policy no-referrer, X-Content-Type-Options nosniff, Permissions-Policy nonaktifkan kamera/mikrofon/geolocation; HSTS setelah HTTPS/domain tervalidasi. Same-tab links; jika tab baru rel=noopener noreferrer. Tidak ada cookies/storage/tracker aplikasi. Hosting dapat mencatat IP/request; evaluasi log, retensi, privacy notice dan kewajiban consent sebelum release. MFA akun maintainer, least privilege token CI, protected main, npm ci, dependency audit dan review vulnerability; jangan auto-fix breaking. Preview noindex bukan akses privat. Jangan publikasikan data mentah pada preview eksternal.

## 13. Testing strategy

| Suite | Cakupan / gate |
|---|---|
| Static | format check, lint, astro check, validate-content, build; gagal menghentikan CI |
| E2E Playwright | Chromium, Firefox, WebKit; mobile viewport; anchor, menu keyboard/Escape, WA/X href, tanpa JS, 404 |
| Content | FR-01–09 / AC-01–09: anonimitas, sepuluh harga, link resmi, QRIS/reading info, izin, tanpa IG, deck |
| Responsive | 320/375/768/1024/1440 dan breakpoint ±1; overflow, wrapping, fokus, screenshot comparison setelah desain final |
| Accessibility | axe pada halaman dan menu terbuka, manual keyboard, screen reader, contrast, zoom/reflow |
| Performance | Lighthouse production build, transfer budgets, LCP/CLS, device manual |
| Security | header production, HTTPS, request audit, dist privacy scan, dependency review |
| Manual external | WA Android/iOS dan desktop, X, nomor fallback; tidak mengirim pesan atau membuat booking saat test |

CI test link memeriksa href tanpa mengirim request WhatsApp; manual memastikan handoff. Screenshot baseline hanya setelah visual sign-off internal. QA room 07 mencatat expected/actual, browser, commit, severity, bukti, retest. P0 privacy/salah harga/CTA gagal memblokir release; P1 aksesibilitas/navigasi utama juga blocker; pengecualian target nonkritis terdokumentasi. AC-10 dan PRD DoD wajib direview. Semua test belum dijalankan.

## 14. Deployment dan maintenance

Local: npm ci, dev, check, build, preview. Rencana scripts: dev/build/preview/check/lint/format:check/test:e2e/validate:content. CI PR: install lockfile -> checks -> build -> E2E -> audit/budget -> preview privat. Main protected; production deployment hanya setelah gate release dan approval berwenang. GitHub Actions environment production dengan manual approval bila tersedia; jika tidak, maintainer memicu workflow manual setelah checklist. Build output dist; Cloudflare Workers Static Assets via Wrangler assets.directory=./dist, tanpa main script atau binding runtime, not_found_handling 404-page; gunakan _headers untuk static assets. Verifikasi konfigurasi terhadap versi CLI terpin saat bootstrap. Tidak perlu Astro Cloudflare SSR adapter. Deploy artefak yang telah diuji, bukan rebuild tak terkontrol; preview/production config SEO berbeda, uji ulang artefak produksi. Token deploy terbatas di CI secrets; tidak ada secret di bundle.

Domain TBD, DNS dan TLS oleh room 08; cek canonical, redirects, 404, headers, cache, WA/X, noindex preview dan index produksi. Rollback ke artefak/commit terakhir yang aman dan berizin; purge cache bila perlu; smoke test ulang. Simpan release tag, commit, QA report, changelog. Jangan rollback testimoni yang izinnya ditarik. Maintenance usulan: cek link dan konten bulanan, dependency/security bulanan atau segera untuk isu kritis, review harga setiap perubahan, backup repo dan vault privat terpisah. Hosting plan, biaya, domain ownership, akses akun, retensi log dan prosedur rollback aktual TBD. Tidak ada deployment dilakukan.

## 15. Design backlog dan release blockers

| ID | Prioritas | Gap / tindakan | Owner room | Gate |
|---|---|---|---|---|
| DB01 | P0 | Audit visual frame mobile/tablet/desktop dan state; clipping fix terdahulu bukan visual QA | 04 | design |
| DB02 | P0 | Logo dari sumber asli, review kandidat transparan; hak adaptasi dan ekspor | 02/03/04 | design/asset |
| DB03 | P0 | Verifikasi harga berlaku, Love Package conflict, copy dan bahasa final | 03/09 | content |
| DB04 | P0 | Pemetaan 40 referensi, izin individual, sanitasi, seleksi dan jumlah tampil | 03/09 | release |
| DB05 | P0 | Review kontras aktual, fokus, keyboard spec, responsive dan usability | 04/07 | design/QA |
| DB06 | P1 | Prototype menu mobile dan anchor nav lengkap; WA/X dan hero scroll | 04 | design |
| DB07 | P1 | Sinkronkan token Figma/DS, font dan lisensi, crop, alt | 02/03/04 | design/asset |
| DB08 | P1 | Favicon, OG, ilustrasi final dan hak deck bila digunakan | 03/04 | release |
| DB09 | P0 | Traceability FR/AC, review flow asli jika tersedia, final handoff internal dan approval desain client belum tercatat | 04/09 | design/release |
| DB10 | P0 | Audit anonimitas profil eksternal dan artefak publik | 03/07/09 | release |
| DB11 | P1 | Domain, akun hosting, privacy/log review, rollback | 08/09 | release |

Figma Appendix B mencatat 26 variables, 8 typography styles, CTA 4 variants, 12 section masters dan audit geometris 24 section; angka tersebut belum diverifikasi ulang pada room 05. Tidak mengubah Figma atau mengklaim approval. Prioritas dan owner merupakan keputusan koordinasi usulan.

## 16. Gates dan handoff

- [x] Dokumen 00–04 dibaca; metadata Figma diperiksa langsung.
- [x] Stack, struktur, data, komponen, responsive, asset, SEO, accessibility, performance, security, testing, deployment dan ADR ditetapkan sebagai baseline teknis internal.
- [x] Backlog dan batas scope dicatat.
- [ ] Review arsitektur oleh project lead; pin versi kompatibel saat bootstrap.
- [ ] Design gate: DB01/02/05/06/07/09 yang relevan ditutup atau pengecualian internal dicatat; approval client tetap pending sampai bukti tersedia. Jangan mulai implementasi sebelum gate design sesuai dokumen 04 dan arsitektur ditetapkan.
- [ ] Room 06: bootstrap repo, token/layout, komponen, data resmi, responsive, test awal. Tidak menambah scope. Konten yang belum berizin tetap tidak dipublikasikan.
- [ ] Room 07: seluruh QA dan traceability PRD, defect triage.
- [ ] Room 08: deployment dan release gate, domain, security/privacy, rollback.
- [ ] Room 09: konfirmasi harga, izin, copy, approval desain/release dan pengecualian scope jika ada.

Status akhir room 05: dokumen arsitektur tersedia; website belum dibuat, diuji atau dideploy. Keputusan stack, tooling, hosting, struktur, budget tambahan dan prioritas backlog berasal dari room 05, bukan keputusan client. Perubahan selanjutnya dicatat sebagai ADR baru atau revisi versi, dengan alasan dan dampak. Dokumen 00–04 tidak diubah.


## 17. Closure review — v1.1

Review internal room 05: arsitektur ditetapkan; tidak ada keputusan teknis fundamental yang masih terbuka. Persetujuan project lead belum tercatat secara eksplisit. Permintaan menyelesaikan progres tidak dianggap sebagai izin publikasi atau approval client.

### Audit metadata Figma terbaru

| Frame | Ukuran | Section langsung | Hasil geometris |
|---|---|---:|---|
| 4:80 | 375 × 2546 | 8 | Dalam batas frame; gap 48 px |
| 4:169 | 768 × 2090 | 8 | Dalam batas frame; gap 64 px |
| 4:255 | 1440 × 2434 | 8 | Dalam batas frame; gap 80 px |

Metadata ketiga halaman diperiksa langsung. 24 section tingkat atas tidak keluar batas frame atau saling bertumpuk secara vertikal. Instance internal tidak diperiksa rekursif; hasil bukan visual QA. Ketiga frame masih berlabel internal draft, artwork placeholder dan testimonial placeholder. Desktop memakai lebar section 1200 px tanpa inset tambahan, berbeda dari DS yang mendefinisikan container 1200 termasuk padding; keputusan engineering: ikuti DS, inner width 1136 px pada desktop, review komposisi dengan room 04. Rasio placeholder artwork aktual berbeda dari 4:3; gunakan 4:3 sebagai default aset final, bukan tinggi placeholder. Tidak mengubah Figma.

### Keputusan operasional final internal

- Node LTS yang kompatibel dengan Astro stable saat bootstrap; pin versi exact pada .nvmrc, CI dan lockfile. Tidak mengarang versi yang belum diuji. npm ci wajib di CI.
- Gunakan satu repo private, satu branch main terlindung, branch pendek untuk perubahan; tidak perlu develop branch permanen.
- Bahasa kerja id, same-tab, tanpa prefill; tidak ada analytics, cookies aplikasi, sticky CTA, carousel, FAQ atau CMS pada MVP. Logo teks netral hanya preview internal, bukan logo final.
- Deploy static assets melalui Wrangler, tanpa SSR adapter atau Worker script. Domain dan biaya tetap menunggu akun nyata. Production workflow manual setelah QA; preview tidak boleh memuat data privat.
- Test matrix minimum: Chromium/Firefox/WebKit desktop; Chromium mobile 375 dan WebKit mobile 390; reflow 320; breakpoint 767/768 dan 1023/1024. Real device Android/iOS sebelum release. Semua hasil masih NOT RUN.
- Release checklist: verifikasi 10 harga terhadap poster berlaku, izin setiap kutipan, hak aset, anonimitas, seluruh AC, security headers, canonical, HTTPS, smoke test dan rollback aman. Tidak ada pengecualian scope otomatis.

### Handoff dan penutupan

Room 05: selesai pada level dokumentasi dan keputusan teknis internal. DB01 mendapat bukti geometris tambahan tetapi visual QA masih OPEN; DB02–DB11 tetap OPEN sesuai gate masing-masing. DB06 memiliki spesifikasi perilaku implementasi tetapi prototype belum selesai. DB07 memiliki aturan prioritas token tetapi sinkronisasi visual belum selesai. DB11 memiliki strategi hosting tetapi provisioning belum dilakukan. Tidak ada coding website. Sebelum room 06 melakukan implementasi, project lead harus meninjau baseline ini dan room 04 menyelesaikan design gate atau mencatat pengecualian internal yang eksplisit; persetujuan client tetap terpisah. Aset/harga/testimoni belum boleh dipublikasikan tanpa verifikasi. Versi 1.1 menggantikan 1.0 sebagai baseline teknis; dokumen 00–04 tidak diubah.