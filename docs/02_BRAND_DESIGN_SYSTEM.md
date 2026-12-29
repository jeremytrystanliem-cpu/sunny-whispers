# Sunny Whispers — Brand Guidelines & Design System

**Versi:** 0.1 | **Tanggal:** 29 Desember 2026 | **Status:** PROPOSED — baseline desain untuk review internal, belum disetujui client.

**Sumber:** [00_PROJECT_CONTEXT.md](00_PROJECT_CONTEXT.md) §Brand dan desain; [01_PRD.md](01_PRD.md) §4–6, 10–14, 16–17. Poster asli merupakan sumber visual utama tetapi belum tersedia untuk inspeksi langsung. Palet di bawah berasal dari context, bukan hasil sampling poster. Tidak ada perubahan PRD.

Konvensi: CONFIRMED = baseline disepakati; DERIVED = turunan requirement; PROPOSED = rekomendasi desain; TBD = belum tersedia; OUT OF SCOPE = di luar MVP. Seluruh pilihan visual/teknis baru dalam dokumen ini berstatus PROPOSED kecuali dinyatakan lain.

## 1. Brand identity & personality

**CONFIRMED:** Sunny Whispers adalah identitas publik bisnis tarot reading; reader anonim; deck Wyspell Cat Deck. Website memperkenalkan brand, layanan, social proof, dan mengarahkan ke WhatsApp. Tidak ada reading atau pembayaran internal.

**Positioning (PROPOSED, internal):** pengalaman mengenal layanan tarot bernuansa hangat, imajinatif dan mudah didekati. Bukan janji hasil reading.

| Personality | Ekspresi | Hindari |
|---|---|---|
| Warm | Bahasa ramah dan sederhana | Nada dingin atau formal berlebihan |
| Whimsical | Detail bintang dan kucing yang playful | Tampilan kekanak-kanakan |
| Cozy | Ruang lega, tekstur lembut | Visual sesak |
| Mystical | Bulan, bintang, simbol celestial | Ancaman, klaim supranatural pasti |
| Trustworthy | Harga resmi, testimoni autentik | Klaim dan rating rekaan |
| Gentle | Ajakan tanpa tekanan | Urgensi palsu, manipulasi emosional |

Voice: natural, lembut, ringkas; gunakan nama brand, bukan identitas pribadi reader. Contoh CTA usulan: “Pesan via WhatsApp”; informasi proses: “Reading dilakukan melalui WhatsApp.” Bahasa publik dan copy final TBD. Jangan menjanjikan hasil, refund, durasi atau respons yang belum disetujui (BR-08).

Logo/wordmark resmi, lockup, clear space dan ukuran minimum TBD setelah inspeksi aset. Sementara gunakan nama brand dalam teks pada preview internal; jangan menganggapnya logo final. Jangan membuat avatar manusia yang menyiratkan identitas reader.

## 2. Visual direction

**Baseline terdokumentasi:** Whimsical Celestial × Cozy Cat Tarot. Poster sebagai rujukan utama; watercolor, kucing, celestial, suasana hangat. **PROPOSED:** latar cream, tipografi editorial lembut, aksen pink dan biru, ilustrasi organik dengan ruang negatif. Utamakan hierarki informasi dibanding dekorasi. Satu fokus visual per area utama; motif bintang/bulan sebagai aksen, bukan pengisi semua ruang. Gunakan surface datar, garis halus dan komposisi editorial; hindari gradient berlebihan, glassmorphism, glow neon, serta grid kartu seragam tanpa alasan. Light theme sebagai baseline usulan; dark mode tidak menjadi requirement.

## 3. Color system

Palet awal dari context (belum final):

| Primitive | Hex | Peran usulan |
|---|---|---|
| Sunny Pink | #E278B1 | Aksen brand, dekorasi |
| Cosmic Blue | #444FA4 | CTA utama, heading, link |
| Sunshine Cream | #FFF1BE | Surface alternatif |
| Soft Peach | #F4B3A0 | Surface aksen, ilustrasi |
| Kitten White | #FFF5E8 | Canvas utama |
| Warm Cocoa | #783F38 | Teks utama |

Semantic tokens dan nilai tambahan (PROPOSED):

| Token | Nilai | Penggunaan |
|---|---|---|
| bg | #FFF5E8 | Canvas |
| surface | #FFFFFF | Panel bila diperlukan |
| surface-alt | #FFF1BE | Section alternatif |
| surface-accent | #F4B3A0 | Highlight dengan teks cocoa |
| text | #783F38 | Body |
| heading / link / action | #444FA4 | Heading, link, CTA |
| on-action | #FFFFFF | Teks CTA |
| action-hover / action-active | #343A80 | Interaksi CTA |
| accent | #E278B1 | Dekorasi non-esensial |
| border | #A47B76 | Outline kontrol pada canvas/cream/white |
| focus | #444FA4 | Ring pada surface terang |
| focus-offset | #FFFFFF | Pemisah ring dari kontrol |
| success | #285C40 | Status bila diperlukan |
| warning | #79521C | Status bila diperlukan |
| danger | #963C42 | Status bila diperlukan |

Status tokens bukan requirement sistem transaksi; gunakan hanya jika ada kebutuhan UI nyata. Status text pada canvas/white/cream, disertai label atau ikon. Jangan gunakan border di atas peach/pink tanpa uji ulang. Link bergaris bawah pada body; jangan hanya dibedakan warna. Tidak perlu memaksakan warna hijau WhatsApp sebagai warna CTA; ikon resmi bila berizin.

### 3.1 Contrast audit awal

Rasio dihitung dari luminansi relatif sRGB untuk warna solid, dibulatkan dua desimal. Target WCAG 2.2 AA (PROPOSED pada NFR-07): teks normal ≥4.5:1, teks besar ≥3:1, batas kontrol/indikator bermakna ≥3:1 terhadap warna bersebelahan.

| Foreground / background | Rasio | Hasil teks normal |
|---|---:|---|
| Cocoa / Kitten White | 7.59 | Lulus |
| Cocoa / Cream | 7.24 | Lulus |
| Cocoa / Peach | 4.60 | Lulus |
| Blue / Kitten White | 6.72 | Lulus |
| Blue / Cream | 6.41 | Lulus |
| White / Blue | 7.24 | Lulus |
| White / hover blue | 10.18 | Lulus |
| Blue / Peach | 4.07 | Gagal |
| Cocoa / Pink | 2.94 | Gagal |
| White / Pink | 2.78 | Gagal |
| Blue / Pink | 2.61 | Gagal |

Border #A47B76 terhadap canvas 3.43, cream 3.27, white 3.70 (lulus non-text). Pink bukan background untuk teks atau kontrol bermakna tanpa pasangan baru yang diuji. Audit ini bukan sertifikasi website; uji kembali opacity, gambar, hover, focus, dan semua kombinasi aktual.

## 4. Typography

PROPOSED: Fraunces (heading, 600–700) + Nunito Sans (body/UI, 400–700). Fallback Georgia/serif dan system-ui/sans-serif. Font final, lisensi, kecocokan poster dan ketersediaan file TBD. Prioritaskan WOFF2 self-hosted berizin, subset Latin yang mencakup bahasa final, font-display: swap, muat hanya weight yang dipakai. Jangan gunakan script font untuk informasi penting.

| Style | Mobile | Desktop ≥1024 | Line-height | Weight |
|---|---:|---:|---:|---:|
| Display/H1 | 36px | 56px | 1.12 | 700 |
| H2 | 28px | 40px | 1.2 | 600 |
| H3 | 22px | 28px | 1.3 | 600 |
| Body | 16px | 16px | 1.6 | 400 |
| Lead | 18px | 20px | 1.55 | 400 |
| Label/CTA | 16px | 16px | 1.4 | 700 |
| Caption | 14px | 14px | 1.5 | 400 |

Gunakan rem, heading semantik sesuai struktur (bukan ukuran), panjang paragraf sekitar 45–70 karakter pada desktop, harga mudah dipindai, tanpa all-caps panjang. Jangan potong teks penting atau mengunci tinggi container teks.

## 5. Spacing & layout

PROPOSED: base 4px; scale 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px. Gap ikon/label 8; internal komponen 12–24; antar elemen 16–32; section 48 mobile, 64 tablet, 80 desktop. Container max 1200px termasuk padding, lebar teks max 65ch. Grid konseptual 4/8/12 kolom, gutter 16/24/24px. Gunakan flex/grid sederhana, bukan dependency grid. Alignment konsisten; jangan membuat card untuk setiap paragraf. Struktur halaman dan urutan section tetap TBD room 04/05.

## 6. Radius, shadow, iconography & motion

Radius 8px kontrol, 16px panel, 24px frame ilustrasi, 999px pill hanya untuk elemen yang sesuai. Shadow sm 0 2px 8px rgba(120,63,56,.08); md 0 8px 24px rgba(120,63,56,.12), gunakan hemat; default tanpa shadow. Ikon outline konsisten 24px, stroke sekitar 1.75–2px; ikon dekoratif aria-hidden, ikon bermakna disertai nama aksesibel. Ikon sosial gunakan aset resmi berizin; jangan membuat Instagram placeholder. Pilihan library TBD, utamakan SVG sederhana. Motion opsional 150–200ms untuk perubahan state; tidak ada parallax/autoplay wajib; hormati prefers-reduced-motion.

## 7. Illustration & asset guidelines

- Kucing sebagai motif utama, bukan representasi reader; karakter konsisten dalam proporsi, garis, tekstur dan ekspresi. Celestial sebagai motif pendukung (bulan, bintang, orbit lembut).
- Watercolor lembut dengan tepi organik, palet brand, komposisi lega. Hindari clipart campur gaya, efek 3D glossy dan visual horor.
- Gunakan poster/aset asli yang berizin; jangan menyebut ilustrasi generik sebagai Wyspell Cat Deck. Visual deck harus akurat dan hak penggunaan diperiksa (FR-09/AC-09).
- Logo, karakter kucing final, ilustrasi hero, motif, favicon dan aturan crop TBD. Tidak perlu membuat aset yang tidak digunakan.
- Ekspor raster WebP/AVIF bila sesuai, PNG bila transparansi diperlukan, SVG untuk ikon/vektor terpercaya. Gunakan srcset/sizes dan dimensi intrinsik; lazy-load nonkritis. Jangan lazy-load gambar LCP. Hindari teks penting tertanam dalam gambar; pricelist perlu teks HTML yang cocok dengan poster.
- Alt text menjelaskan fungsi/informasi, alt kosong untuk dekorasi. Sanitasi EXIF, nama file, metadata, dan data pribadi; jangan publikasikan sumber mentah. Register aset: ID, sumber, lisensi, izin, versi, sanitasi, status approval.

## 8. UI component guidelines

Seluruh spesifikasi berikut PROPOSED; komponen hanya digunakan bila diperlukan oleh IA/PRD, bukan penambahan fitur.

| Komponen | Anatomi dan perilaku | Traceability |
|---|---|---|
| Brand header | Wordmark, navigasi bila diperlukan, CTA; mobile menu hanya bila dibutuhkan; jika disclosure, aria-expanded dan kontrol keyboard | FR-01,03,08 |
| Primary CTA | Anchor ke WhatsApp, label jelas, ikon opsional; blue/white, padding 12px 20px, min-height 44px, radius 8px | FR-03, AC-03 |
| Secondary action/link | Outline blue pada surface terang atau link bergaris bawah; tidak bersaing dengan CTA utama | FR-07,08 |
| Brand introduction | Heading, copy singkat, ilustrasi opsional; tidak memuat profil reader | FR-01,09 |
| Service/pricelist | Nama, harga, satuan dan ketentuan persis sumber resmi; gunakan list atau panel bila membantu; harga bukan gambar saja | FR-02, AC-02 |
| Testimonial | Kutipan asli, atribusi hanya jika diizinkan; layout fleksibel, tanpa rating rekaan; sembunyikan jika belum berizin | FR-06, SEC-02 |
| Process/payment info | Teks yang menjelaskan WhatsApp dan QRIS; tidak ada checkout, QR pembayaran publik tanpa konfirmasi, atau status transaksi | FR-04,05 |
| Footer/contact | Nama brand, nomor WA dan tautan X resmi; tanpa Instagram atau data pribadi | FR-01,03,07 |
| Section heading | Heading semantik, deskripsi opsional, dekorasi non-esensial | NFR-07 |

CTA state: default blue; hover/active dark blue; focus-visible ring 2px dengan offset 3px; tetap dapat diaktifkan keyboard. Anchor navigasi tidak memakai disabled palsu; jika kanal tidak tersedia, nomor resmi tetap terlihat dan masalah dicatat. Disabled hanya untuk kontrol nyata bila dibutuhkan; jangan menyamarkan sebagai CTA aktif. Tidak perlu loading/success booking karena website hanya mengalihkan ke WhatsApp. Gunakan anchor untuk navigasi, button untuk tindakan lokal. Jika tab baru digunakan, beri indikasi dan noopener. Tidak ada form, modal, carousel, FAQ, sticky CTA atau filter yang diwajibkan; keputusan mekanisme opsional mengikuti PRD dan room 04. Jika testimonial berupa screenshot, redaksi permanen sebelum publikasi dan sediakan ekuivalen teks yang disetujui.

Kontak resmi (CONFIRMED): https://wa.me/6287717326491 dan https://x.com/sunnywhispers8. Jangan mengklaim klik CTA berarti booking berhasil.

## 9. Responsive design

| Viewport usulan | Grid | Padding horizontal | Perilaku |
|---|---:|---:|---|
| 320–767px | 4 | 16px | Single-column sebagai default; CTA mudah dijangkau; gambar tidak menghalangi informasi |
| 768–1023px | 8 | 24px | Dua kolom jika konten cukup; urutan baca tetap logis |
| ≥1024px | 12 | 32px | Layout lebih lapang, container max 1200px; CTA tidak tersembunyi |

Breakpoint mengikuti kebutuhan konten, bukan jenis perangkat. Uji 320, 375, 768, 1024, 1440px (NFR-01); juga orientasi landscape, zoom 200%, reflow 320 CSS px. Hindari horizontal overflow, hover-only, teks di atas ilustrasi ramai, fixed-height dan perubahan urutan visual yang mengacaukan keyboard. CTA boleh full-width di mobile jika sesuai komposisi. Sticky CTA bukan keputusan final; bila dipilih tidak boleh menutup konten/fokus dan perlu memperhitungkan safe area.

## 10. Accessibility & QA

Target PROPOSED WCAG 2.2 AA sesuai PRD §14. Teks normal ≥4.5:1; teks besar ≥3:1 (≥24 CSS px normal atau ≥18.67px bold); komponen bermakna ≥3:1. Gunakan target interaksi minimal 24×24 CSS px sesuai pengecualian standar; rekomendasi 44×44. Fokus terlihat, tidak tertutup, urutan tab logis, skip link jika diperlukan, landmark dan heading semantik. Jangan mengandalkan warna saja. Pastikan zoom 200%, reflow, dan perubahan text spacing tidak menghilangkan informasi. Gunakan label aksesibel, alt sesuai fungsi, reduced motion, dan bahasa dokumen sesuai copy final. Uji keyboard, screen reader dasar, contrast checker dan automated audit; skor otomatis bukan bukti kepatuhan penuh. QA juga memeriksa tautan, privacy, lisensi, performa (target PRD), dan tidak ada placeholder produksi. Belum ada implementasi atau uji UI.

## 11. Design do’s & don’ts

| Do | Don't |
|---|---|
| Gunakan cream, blue dan cocoa untuk keterbacaan | Teks putih di atas pink awal |
| Gunakan watercolor dan motif kucing konsisten | Ilustrasi AI generik atau campuran gaya |
| Prioritaskan harga, informasi dan CTA | Dekorasi mendominasi konten |
| Gunakan ruang negatif dan panel seperlunya | Card berulang, gradient/glow berlebihan |
| Gunakan testimoni asli berizin | Rating, kutipan, avatar atau identitas rekaan |
| Jelaskan proses WhatsApp secara transparan | Checkout, reading internal, janji hasil |
| Jaga anonimitas termasuk metadata | Nama/wajah reader atau profil pribadi |
| Gunakan aset dan kontak resmi | Instagram fiktif, aset deck tak berizin |

## 12. Development tokens (PROPOSED)

CSS custom properties berikut stack-agnostic; salin setelah review. Nama primitive dipisahkan dari semantic alias; komponen memakai semantic token. Tidak memerlukan Tailwind atau library tertentu. Breakpoint menggunakan media query literal karena CSS custom properties tidak dapat digunakan langsung pada kondisi media query.

```css
:root {
  --sw-pink: #E278B1;
  --sw-blue: #444FA4;
  --sw-cream: #FFF1BE;
  --sw-peach: #F4B3A0;
  --sw-kitten: #FFF5E8;
  --sw-cocoa: #783F38;
  --sw-white: #FFFFFF;
  --sw-blue-deep: #343A80;
  --sw-border-strong: #A47B76;
  --sw-bg: var(--sw-kitten);
  --sw-surface: var(--sw-white);
  --sw-surface-alt: var(--sw-cream);
  --sw-surface-accent: var(--sw-peach);
  --sw-text: var(--sw-cocoa);
  --sw-heading: var(--sw-blue);
  --sw-link: var(--sw-blue);
  --sw-action: var(--sw-blue);
  --sw-on-action: var(--sw-white);
  --sw-action-hover: var(--sw-blue-deep);
  --sw-action-active: var(--sw-blue-deep);
  --sw-accent: var(--sw-pink);
  --sw-border: var(--sw-border-strong);
  --sw-focus: var(--sw-blue);
  --sw-focus-offset: var(--sw-white);
  --sw-success: #285C40;
  --sw-warning: #79521C;
  --sw-danger: #963C42;
  --sw-font-heading: 'Fraunces', Georgia, serif;
  --sw-font-body: 'Nunito Sans', system-ui, sans-serif;
  --sw-weight-normal: 400;
  --sw-weight-semibold: 600;
  --sw-weight-bold: 700;
  --sw-type-h1: 2.25rem;
  --sw-type-h2: 1.75rem;
  --sw-type-h3: 1.375rem;
  --sw-type-body: 1rem;
  --sw-type-lead: 1.125rem;
  --sw-type-label: 1rem;
  --sw-type-caption: .875rem;
  --sw-leading-h1: 1.12;
  --sw-leading-h2: 1.2;
  --sw-leading-h3: 1.3;
  --sw-leading-body: 1.6;
  --sw-leading-lead: 1.55;
  --sw-leading-label: 1.4;
  --sw-leading-caption: 1.5;
  --sw-space-1: .25rem;
  --sw-space-2: .5rem;
  --sw-space-3: .75rem;
  --sw-space-4: 1rem;
  --sw-space-5: 1.25rem;
  --sw-space-6: 1.5rem;
  --sw-space-8: 2rem;
  --sw-space-10: 2.5rem;
  --sw-space-12: 3rem;
  --sw-space-16: 4rem;
  --sw-space-20: 5rem;
  --sw-space-24: 6rem;
  --sw-container: 75rem;
  --sw-measure: 65ch;
  --sw-page-padding: var(--sw-space-4);
  --sw-section-gap: var(--sw-space-12);
  --sw-grid-columns: 4;
  --sw-grid-gap: var(--sw-space-4);
  --sw-radius-sm: .5rem;
  --sw-radius-md: 1rem;
  --sw-radius-lg: 1.5rem;
  --sw-radius-pill: 999px;
  --sw-shadow-sm: 0 2px 8px rgba(120,63,56,.08);
  --sw-shadow-md: 0 8px 24px rgba(120,63,56,.12);
  --sw-target: 44px;
  --sw-icon-size: 24px;
  --sw-focus-width: 2px;
  --sw-focus-gap: 3px;
  --sw-duration-fast: 150ms;
  --sw-duration-normal: 200ms;
  --sw-ease: ease-out;
}
@media (min-width: 768px) {
  :root {
    --sw-page-padding: var(--sw-space-6);
    --sw-section-gap: var(--sw-space-16);
    --sw-grid-columns: 8;
    --sw-grid-gap: var(--sw-space-6);
  }
}
@media (min-width: 1024px) {
  :root {
    --sw-type-h1: 3.5rem;
    --sw-type-h2: 2.5rem;
    --sw-type-h3: 1.75rem;
    --sw-type-lead: 1.25rem;
    --sw-page-padding: var(--sw-space-8);
    --sw-section-gap: var(--sw-space-20);
    --sw-grid-columns: 12;
  }
}
@media (prefers-reduced-motion: reduce) {
  :root { --sw-duration-fast: 0ms; --sw-duration-normal: 0ms; }
}
```

Contoh implementasi CTA (bukan build website):

```css
.sw-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sw-space-2);
  min-height: var(--sw-target);
  padding: var(--sw-space-3) var(--sw-space-5);
  box-sizing: border-box;
  border-radius: var(--sw-radius-sm);
  background: var(--sw-action);
  color: var(--sw-on-action);
  font: var(--sw-weight-bold) var(--sw-type-label)/var(--sw-leading-label) var(--sw-font-body);
  text-decoration: none;
  transition: background-color var(--sw-duration-fast) var(--sw-ease);
}
.sw-cta:hover { background: var(--sw-action-hover); }
.sw-cta:active { background: var(--sw-action-active); }
.sw-cta:focus-visible {
  outline: var(--sw-focus-width) solid var(--sw-focus);
  outline-offset: var(--sw-focus-gap);
  box-shadow: 0 0 0 var(--sw-focus-gap) var(--sw-focus-offset);
}
```

Contoh focus berlaku pada surface terang yang diuji; jika digunakan pada surface gelap atau gambar, sesuaikan dan uji. Jangan menghapus outline global. Reduced motion harus diterapkan juga pada animasi lain jika ada. CSS belum diuji dalam browser. Sinkronkan nama token antara desain dan kode; jangan hardcode warna di komponen kecuali pengecualian terdokumentasi.

## 13. Decision register & handoff

| ID | Keputusan / gap | Status | Tindak lanjut |
|---|---|---|---|
| DS-01 | Arah visual dan palet awal | Baseline context | Cocokkan poster |
| DS-02 | Poster asli belum diperiksa | TBD | Room 03/09 menyediakan sumber; room 02 validasi |
| DS-03 | Blue CTA, semantic colors, font pairing | PROPOSED | Review poster, contrast dan lisensi |
| DS-04 | Spacing, radius, shadow, grid, breakpoint | PROPOSED | Validasi wireframe room 04 |
| DS-05 | Logo, karakter, aset deck, favicon dan hak | TBD | Room 02/03/09 |
| DS-06 | Copy, harga resmi, izin testimoni | TBD | Room 03/09; wajib sebelum publikasi |
| DS-07 | IA, layout, navigasi, sticky CTA, pesan prefilled | TBD | Room 04 sesuai PRD; bukan scope baru |
| DS-08 | Stack dan implementasi token | TBD | Room 05/06 |
| DS-09 | Audit UI dan approval desain | TBD | Room 04/07/09 |

Tidak ada blocker memulai wireframe konseptual. Poster dan hak aset adalah blocker finalisasi identitas visual/publikasi terkait, bukan alasan mengarang aset. Room 03 dapat berjalan paralel; room 04 menggunakan token usulan; room 05/06 memilih implementasi sederhana; room 07 memetakan pengujian ke PRD; room 09 mengoordinasikan review client. Jika poster bertentangan dengan token usulan, revisi dokumen ini dengan tetap menjaga aksesibilitas. Perubahan bisnis harus mengikuti change control PRD.

### Design definition of done (belum selesai)

- [ ] Poster, logo, palet dan tipografi diverifikasi; lisensi/izin tercatat.
- [ ] Token dan komponen yang benar-benar diperlukan disepakati; state dan responsive layout terdokumentasi.
- [ ] Desain mengikuti FR-01–09 dan AC-01–09 tanpa penambahan fitur.
- [ ] Konten resmi, privasi, aksesibilitas, keyboard dan contrast diperiksa pada desain/build yang relevan.
- [ ] Handoff ke room 04/05/06 tersedia; perubahan dan pengecualian dicatat.
- [ ] Review desain dilakukan oleh pihak berwenang; QA build tetap mengikuti PRD §17.

**Riwayat:** v0.1 — baseline usulan dari context dan PRD, audit matematis pasangan warna solid; poster belum diinspeksi, belum ada desain Figma, implementasi atau pengujian browser.