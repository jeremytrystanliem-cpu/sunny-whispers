# Sunny Whispers — UI/UX Design

## Revisi Tentang tanpa foto kartu

Bagian Tentang mengganti galeri dengan dua contoh pertanyaan refleksi tentang hubungan dan karier. Gelembung percakapan memakai warna merek dan ilustrasi kucing yang sudah tersedia. Contoh ditulis sebagai inspirasi pengunjung dan tidak berasal dari percakapan pelanggan.

Catatan galeri berikut bersifat historis.

## Revisi tampilan kartu dan layanan

Tiga kartu ditata seperti kipas dengan bingkai terang, orbit dan aksen bintang di samping cerita Sunny Whispers. Pengunjung bisa langsung membuka kartu. Tombol Jelajahi kartu menampilkan nama dan filter. Di layar kecil, kartu berada setelah pengantar.

Layanan dikelompokkan berdasarkan pertanyaan atau durasi. Setiap baris berwarna krem memuat varian, harga dan tanda panah menuju kalkulator. Tambahan kartu ditempatkan pada latar yang lebih gelap dan dilabeli opsional. Deskripsi Love Package dan sepuluh harga dipertahankan.

## Kandidat tinjauan klien · 30 Desember 2026

Referensi visual berupa ekspor Figma yang dilampirkan. File Figma langsung tidak dapat diakses. Hero dua kolom berubah menjadi susunan vertikal di bawah 768 px. Header mempertahankan tombol ikon berlabel Menu, Escape dan perpindahan fokus. Bagian tentang dan testimoni berlatar krem, daftar harga memakai biru, kalkulator memakai peach muda. Langkah pemesanan bernomor, FAQ menggunakan disclosure bawaan browser. Kutipan dapat digeser, dinavigasi dengan tombol atau dibuka sekaligus tanpa autoplay. Tinjauan visual tersedia di docs/rc/.

Catatan berikut merupakan riwayat dan berlaku sejauh konsisten dengan pembaruan ini.

Versi 0.3 | 29 Desember 2026 | Baseline internal disetujui; high-fidelity PROPOSED

## 1. Design Overview
Sumber: 00_PROJECT_CONTEXT.md v1.0, 01_PRD.md v1.0, 02_BRAND_DESIGN_SYSTEM.md v0.1, 03_ASSETS_CONTENT.md v0.2. Keempat dokumen dibaca. Kedua poster diperiksa langsung secara visual di room 04; file master terpisah belum tersedia. CONFIRMED = baseline disepakati; DERIVED = turunan requirement; PROPOSED = usulan; TBD = belum tersedia. Tidak ada perubahan scope. IA, hierarchy, wireframe dan hybrid 70/20/10 CONFIRMED untuk baseline internal saja. High-fidelity masih PROPOSED.

## 2. UX Strategy
DERIVED: website informasional yang mengarahkan pengunjung ke WhatsApp; prioritaskan pengenalan, harga, trust, kontak. CONFIRMED: reader anonim, Wyspell Cat Deck, booking dan reading melalui WA, QRIS dengan konfirmasi WA, X resmi, tanpa Instagram. PROPOSED: evaluasi tugas menemukan harga dan kontak pada uji pengguna; target numerik TBD. Tidak ada riset pengguna tervalidasi.

## 3. Information Architecture
CONFIRMED (internal): single-page editorial; hero, pengenalan brand/deck, layanan, testimoni, cara pesan, closing CTA, footer. Tidak ada route login, checkout atau reading. FR-01–09 tetap berlaku.

## 4. Sitemap
CONFIRMED (internal): `/`, `/#tentang`, `/#layanan`, `/#testimoni`, `/#cara-pesan`, `/#kontak`. Desktop inline nav; mobile disclosure. Sembunyikan anchor testimoni jika konten belum lolos izin pada preview publik; release penuh tetap membutuhkan FR-06 atau pengecualian tertulis.

## 5. User Flows
DERIVED: discovery → brand → harga → WA; trust → testimoni → layanan/WA; returning customer → WA langsung; cara pesan → informasi QRIS → WA; footer → X. Semua section dapat dilewati. Website tidak menyatakan booking berhasil; urutan pembayaran dan reading TBD. Nomor tetap tersedia jika pengalihan gagal.

## 6. Content Hierarchy
CONFIRMED (internal):

| Section | Copy source | Trace |
|---|---|---|
| Header | C03 | FR-01,03,08 |
| Hero | C01–03 | FR-01,03,04 |
| Tentang | C04,06 | FR-01,09 |
| Layanan | C05, S01–10 | FR-02 |
| Testimoni | C09, kutipan berizin | FR-06 |
| Cara pesan | C07–08 | FR-03,04,05 |
| Closing CTA | C10 | FR-03 |
| Footer | C11 | FR-01,03,07 |

Harga dari transkripsi room 03 (CONFIRMED sebagai isi poster; keberlakuan TBD):

| Layanan | Varian | Harga |
|---|---|---:|
| Yes or No (short answer) | 1 Question | Rp5.000 |
| General Reading (clear answer) | 3 cards / 1 Question | Rp10.000 |
| General Reading (clear answer) | 6 cards / 1 Question | Rp16.000 |
| Love Package | 6 cards / 1 Question | Rp25.000 |
| Reading Session | 15 minutes | Rp35.000 |
| Reading Session | 30 minutes | Rp65.000 |
| Career Reading | 6 cards / 1 Question | Rp28.000 |
| Additional Cards | 1 card | Rp5.000 |
| Additional Cards | 3 cards | Rp10.000 |
| Additional Cards | 6 cards | Rp15.000 |

Love Package: poster terbaru mencantumkan “couple love reading”; deskripsi panjang room 03 tidak terlihat pada poster ini, tahan sampai dikonfirmasi. Tidak ada badge bestseller atau klaim fast response/SLA. Copy final TBD.

## 7. Wireframe Specifications
CONFIRMED (internal) — WF-01, mobile 375 px, alur vertikal (tidak berskala):

```text
┌────────────────────────────┐
│ Sunny Whispers       Menu  │
├────────────────────────────┤
│ Headline C01               │
│ Body C02                   │
│ [Pesan via WhatsApp]        │
│ Lihat layanan & harga      │
│ [Ilustrasi kucing asli TBD] │
├────────────────────────────┤
│ Tentang / Wyspell Cat Deck │
├────────────────────────────┤
│ Layanan & harga            │
│ Yes or No           Harga  │
│ General Reading     Harga  │
│ Love Package        Harga  │
│ Reading Session     Harga  │
│ Career Reading      Harga  │
│ Additional Cards    Harga  │
│ Pesan via WhatsApp         │
├────────────────────────────┤
│ Cerita pelanggan           │
│ [Testimoni menunggu izin]  │
├────────────────────────────┤
│ Cara pesan / QRIS          │
├────────────────────────────┤
│ Closing CTA                │
│ [Pesan via WhatsApp]        │
├────────────────────────────┤
│ Footer: WA / X             │
└────────────────────────────┘
```

WF-02 tablet 768 px dan WF-03 desktop 1440 px (CONFIRMED internal):

```text
┌──────────────────────────────────────────────┐
│ Wordmark       Navigation         CTA WA    │
├───────────────────────┬──────────────────────┤
│ H1, body, CTA, link   │ Ilustrasi asli TBD   │
├───────────────────────┴──────────────────────┤
│        Tentang / Wyspell Cat Deck            │
├───────────────────────┬──────────────────────┤
│ Yes or No             │ General Reading      │
│ Love Package          │ Reading Session      │
│ Career Reading        │ Additional Cards     │
├───────────────────────┴──────────────────────┤
│ Testimoni menunggu izin (2–3 kolom maks.)    │
├───────────────────────┬──────────────────────┤
│ Cara pesan            │ Informasi QRIS        │
├───────────────────────┴──────────────────────┤
│ Closing copy                        CTA WA   │
│ Footer: brand, WA, X                         │
└──────────────────────────────────────────────┘
```
Tablet dapat menggunakan disclosure jika nav tidak muat; hero kembali stacked bila copy tidak muat. Daftar harga memakai heading kelompok dan baris varian, bukan kartu produk terpisah. Harga boleh wrap tanpa clipping. Testimoni placeholder hanya internal; tidak ada kutipan rekaan. Urutan DOM mengikuti urutan baca. Wireframe disetujui sebagai baseline internal; belum ada file Figma/prototype.

## 8. Visual Design Direction
CONFIRMED: Whimsical Celestial × Cozy Cat Tarot. DERIVED dari analisis poster room 03: kucing putih krem, mata biru, pipi pink, telinga coral, watercolor, paw prints; celestial adalah arah pengembangan, bukan temuan poster yang pasti. PROPOSED: cream canvas, blue CTA, pink aksen, cocoa body; komposisi editorial asimetris dan ruang negatif. Tidak menyalin layout poster. Inspeksi visual selesai. Hybrid Cozy Editorial 70%, Playful Poster 20%, Celestial Storybook 10% CONFIRMED internal; bobot merupakan panduan estetika, bukan rasio warna.

## 9. High-Fidelity Design Specifications
PROPOSED — spesifikasi high-fidelity: gunakan semantic tokens DS v0.1; bg #FFF5E8, action #444FA4, text #783F38, accent #E278B1, surface-alt #FFF1BE. Fraunces + Nunito Sans masih usulan; script hanya aksen. H1 36/56px, H2 28/40px, body 16px. Hero 4:3 tanpa teks penting di gambar; gunakan wordmark asli jika tersedia. Price list dengan garis pemisah; testimonial editorial tanpa rating. Review dua poster, font, karakter, crop, kontras dan copy sebelum finalisasi. Frame editable, prototype dan approval client: TBD.

## 10. Responsive Layout Specifications
PROPOSED mengikuti DS: mobile 320–767 (4 kolom, padding 16, gap section 48); tablet 768–1023 (8, 24, 64); desktop ≥1024 (12, 32, 80). Container max 1200 termasuk padding. Gutter 16/24/24. Hero stacked mobile, dua kolom jika cukup pada tablet/desktop; harga 1/2/2 kolom; testimoni 1/2/maks 3. CTA mobile full width bila sesuai. Tidak ada fixed height untuk copy. Uji 320,375,768,1024,1440, landscape, zoom dan reflow.

## 11. Component Specifications
Semua PROPOSED kecuali tujuan/kontak yang CONFIRMED.

| ID | Komponen | Anatomi / state | Trace |
|---|---|---|---|
| UI01 | Header | Wordmark, nav, CTA desktop; disclosure mobile | FR-01,03,08 |
| UI02 | CTA | Anchor, label, ikon opsional; min 44px, padding 12/20, radius 8; default/hover/active/focus | FR-03 |
| UI03 | Hero | H1, body, CTA, link section, ilustrasi | FR-01,03,04 |
| UI04 | Brand intro | H2, copy, nama deck; visual opsional | FR-01,09 |
| UI05 | Price group | H3, varian, harga, ketentuan resmi; wrap | FR-02 |
| UI06 | Testimonial | Kutipan dan atribusi berizin; tinggi fleksibel; hidden bila tidak lolos | FR-06 |
| UI07 | Process info | Cara kontak, reading WA, QRIS | FR-04,05 |
| UI08 | Footer | Brand, nomor WA, X | FR-01,03,07 |
| UI09 | Closing CTA | Copy singkat dan UI02 | FR-03 |

Tidak ada komponen checkout, rating, filter, carousel, form atau sticky CTA pada draft ini. Evaluasi kebutuhan sebelum menambah mekanisme opsional.

## 12. Interaction Guidelines
PROPOSED: anchor WA `https://wa.me/6287717326491`; X `https://x.com/sunnywhispers8` (tujuan CONFIRMED). Same-tab default usulan; jika tab baru beri indikasi dan noopener. Prefilled message TBD; default tanpa prefill. CTA hover/active #343A80, focus ring 2px offset 3px sesuai DS; jangan hapus focus. Disclosure button aria-expanded/controls, toggle keyboard, Escape menutup dan mengembalikan fokus jika relevan; nav tetap dapat diakses. Anchor section tidak tertutup header. Tidak ada loading/success booking palsu. Motion 150–200ms opsional, reduced motion dihormati. Nomor WA tetap terlihat; link belum diuji.

## 13. Accessibility Guidelines
PROPOSED target WCAG 2.2 AA. Kontras teks normal 4.5:1, besar 3:1, kontrol bermakna 3:1. DS mencatat white/blue 7.24:1, cocoa/canvas 7.59:1; white/pink 2.78:1 gagal. Audit aktual TBD. Target sentuh 44px (minimum standar 24px dengan pengecualian). Landmark, satu H1, H2 section, H3 layanan, skip link, fokus terlihat, keyboard, alt sesuai fungsi, bahasa dokumen sesuai copy, zoom 200%, reflow 320 CSS px, text spacing, reduced motion. Tidak mengandalkan warna atau gambar harga. Uji screen reader dan automated audit setelah build; belum diuji.

## 14. Visual Asset Requirements
PROPOSED: V01 hero 4:3 master 1600×1200, crop aman, ekspor responsif; V04 wordmark proporsi asli; V05 favicon 1:1; V06 OG 1200×630; V07 ikon 24px; V02 deck dan V03 motif hanya jika diperlukan. Budget hero mobile ≤150 KB, desktop ≤250 KB mengikuti usulan room 03. Hak adaptasi, logo, font, crop, alt dan izin TBD. Jangan membuat maskot pengganti. Sanitasi metadata dan sumber privat. Testimoni HTML berizin diutamakan, screenshot hanya dengan redaksi permanen dan ekuivalen teks.

## 15. Design Decision Register
| ID | Keputusan | Status |
|---|---|---|
| UX01 | Anonimitas, kanal WA, QRIS, X, tanpa IG | CONFIRMED |
| UX02 | Harga dan testimoni mengikuti sumber resmi | CONFIRMED |
| UX03 | CTA dan harga mudah ditemukan | DERIVED |
| UX04 | Single page dan anchor nav | CONFIRMED (internal) |
| UX05 | Urutan section dan hero copy-first mobile | CONFIRMED (internal) |
| UX06 | Grouped pricelist, tanpa carousel/sticky CTA | CONFIRMED (internal baseline) |
| UX07 | Token, font, breakpoint, disclosure | PROPOSED |
| UX08 | Jumlah testimoni, izin dan redaksi | TBD |
| UX09 | Hak adaptasi, logo/font final | TBD |
| UX10 | Harga berlaku, copy, ketentuan operasional | TBD |
| UX11 | Prefill dan detail tab eksternal | TBD |
| UX12 | Review IA/wireframe | CONFIRMED (internal) |
| UX13 | Hybrid A/B/C 70/20/10 | CONFIRMED (internal) |
| UX14 | Detail high-fidelity | PROPOSED |
| UX15 | Approval client | TBD |

## 16. Design Review Checklist
- [x] Empat dokumen dipelajari; IA, flow, hierarchy dan wireframe konseptual disusun.
- [ ] Review IA terhadap artefak flow client bila tersedia; konfirmasi pilihan layout.
- [x] Inspeksi dua poster langsung; sinkronisasi room 02/03 masih TBD.
- [x] Persetujuan baseline internal dan hybrid.
- [ ] Verifikasi harga, copy, hak aset dan izin testimoni.
- [ ] Buat high-fidelity dan responsive variants; review state, contrast, keyboard dan usability.
- [ ] Audit traceability FR-01–09/AC-01–09; catat hasil dan approval.

## 17. Definition of Done
Belum tercapai. IA dan wireframe direview, high-fidelity responsive dan state tersedia, aset/copy terverifikasi, desain memenuhi baseline tanpa scope creep, review aksesibilitas/usability tercatat, keputusan dan pengecualian disetujui pihak berwenang, handoff diterima. QA build tetap room 07; release mengikuti PRD §17.

## 18. Handoff to Software Architecture & Development
Draft handoff: single-page baseline internal, section IDs, UI01–09, token DS, data layanan S01–10, copy C01–11, kontak resmi, aturan publikasi testimoni dan aset. Room 05 menentukan stack sederhana setelah review struktur; room 06 mengimplementasikan setelah design gate, tanpa backend/database/auth baru tanpa kebutuhan. Room 07 menurunkan pengujian dari FR/AC/NFR. Room 09 mengoordinasikan konfirmasi. Tidak ada coding pada tahap ini. Next gate: review high-fidelity, verifikasi aset/copy, aksesibilitas dan approval client. Tidak ada perubahan file baseline.


### Appendix A — High-fidelity frame specifications (PROPOSED)

| Area | Mobile 375 px | Desktop 1440 px |
|---|---|---|
| Header | 64 px min, wordmark teks, menu 44 px | 80 px min, inline nav dan CTA |
| Hero | 343 px content, H1 36 px, CTA full width, artwork 4:3 | container 1200 termasuk padding, dua kolom 556/556 dengan gap 24, H1 56 px, artwork 4:3 |
| Intro | H2 28, body 16, 16 px gap | H2 40, copy max 65ch |
| Pricelist | satu kolom, panel blue, padding 20, teks putih/cream | panel blue, padding 40, dua kolom gap 48 |
| Testimoni | placeholder internal berlabel | dua kolom placeholder internal; jumlah final TBD |
| Cara pesan | stack, QRIS sebagai informasi | dua kolom, bukan urutan transaksi |
| Closing | cream, CTA full width | cream, copy dan CTA inline |
| Footer | kontak WA dan X bertumpuk | kontak inline bila cukup |

Hero: gunakan poster identitas sebagai referensi, bukan aset transparan yang sudah tersedia. Frame ilustrasi berlabel sampai hak dan ekstraksi selesai. Pink pada bidang dekoratif, bukan teks penting. Panel harga putih/cream di atas blue; fokus kontrol pada surface gelap perlu ring terang yang diuji. Additional Cards dipisahkan secara visual tanpa mengarang aturan. Semua tinggi konten fleksibel. CTA tidak sticky. Tablet mengikuti §10.

Review: uji keterbacaan 10 harga, navigasi, fokus, reflow, dan tugas menemukan WhatsApp; belum dilakukan. Desain Figma dan prototype parsial tersedia; belum ada coding atau approval client. Lihat Appendix B untuk status aktual.


### Appendix B — Figma implementation & QA log (v0.3)

- Figma: https://www.figma.com/design/wJoE4YRhNbTBOdt8yjppL0
- PROPOSED: 9 pages, 26 variables, 8 typography styles, CTA 4 variants, testimonial placeholder dan 12 section masters.
- PROPOSED: mobile 375 × 2546 (4:80), tablet 768 × 2090 (4:169), desktop 1440 × 2434 (4:255).
- CONFIRMED internal: clipping fix diverifikasi user; audit terbaru 24 section tanpa overflow geometris. Bukan kelulusan visual atau accessibility QA.
- PROPOSED: hero → pricelist SCROLL_TO pada ketiga frame; hyperlink WA dan X pada component library. Menu mobile dan navigasi lengkap belum terhubung.
- CONFIRMED internal: logo harus berasal dari poster/logo asli; tidak membuat identitas baru. Kandidat regenerasi transparan tersedia tetapi bukan ekstraksi identik dan belum diintegrasikan/disetujui.
- TBD: screenshot visual QA, usability, aksesibilitas, izin adaptasi aset, izin testimoni, verifikasi harga/copy, client approval.
- Gate: final handoff belum tercapai. Tidak ada coding website.