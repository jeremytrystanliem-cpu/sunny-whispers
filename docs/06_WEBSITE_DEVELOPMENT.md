# Room 06 — Website Development

**Pratinjau internal, 29 Desember 2026.** [Draft PR #6](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6)
dari `feature/website-mvp` ke `develop`. Belum ada persetujuan client atau deployment.

## Perubahan dan sumber

Audit awal `29c15f4` menemukan dokumen saja. Pada `57972f2` pemeriksaan
baseline tersedia dan CI berhenti karena manifest belum ada. Hasil di bawah
menggantikan status awal tersebut dan catatan v0.1 dari ZIP.

- `6ebdf8d` mengimpor sumber asli dari `sunny-whispers-source.zip` ke root.
  README dan laporan diselaraskan dengan repo. AGENTS.md, dokumen 00–05,
  handoff dan pemeriksaan baseline dipertahankan. CI memakai hak baca,
  npm ci, validasi konten, pemeriksaan statis, build, Playwright dan npm audit.
- Node 24.22.3 menggantikan pin 22.16.0 karena undici 8 membutuhkan
  setidaknya 22.19.0. Astro 7.5.4 dan lockfile menggantikan dependensi
  sementara ZIP. Override css-select dan css-what dibatasi pada SVGO
  untuk mengatasi advisori transitif. Evaluasi ulang saat memperbarui SVGO.
- Halaman statis, TypeScript strict, token CSS, dua font Latin WOFF2 lokal
  beserta lisensi OFL. Modul menu eksternal agar CSP tetap ketat.
  Tidak ada backend, form transaksi, pelacak atau penyimpanan pelanggan.

## Perbandingan visual

Acuan berupa tiga gambar Figma dari pengguna. Perbandingan manual dengan
hasil Chromium 156, tanpa klaim kesamaan piksel atau persetujuan desain.

| Tangkapan layar | Hasil pengamatan |
| --- | --- |
| [Mobile 375 × 2465](review/mobile.png) | Menu disclosure, CTA hero selebar konten, ilustrasi setelah teks, harga satu kolom. |
| [Tablet 768 × 1989](review/tablet.png) | Navigasi inline, tanpa CTA header, hero dan harga dua kolom. |
| [Desktop 1440 × 2249](review/desktop.png) | CTA header, hero dua kolom, panel harga biru, penutup cream dan kontak bertumpuk. |

Pada desktop, lebar isi 1200 px mengikuti gambar yang diberikan, berbeda
dari usulan 1136 px di Room 05 §17. Posisi pemenggalan judul dan tinggi
halaman berbeda. Teks pada bidang pink digelapkan untuk kontras.
Nama brand berupa teks. Bidang ilustrasi berlabel khusus pratinjau.
Tautan Kontak menggantikan Testimoni selama izin belum ada. Deskripsi
Love Package ditahan dan catatan konfirmasi harga ditambahkan.

## Bukti pengujian lokal

Debian 13, Node 24.22.3, npm 11.19.1, Chromium 156.0.8078.79.
Perintah reproduksi ada di [README](../README.md).

| Pemeriksaan | Hasil |
| --- | --- |
| npm ci dan npm audit | Instalasi bersih berhasil, 0 kerentanan yang dilaporkan. |
| validate:content | 10 layanan cocok dengan tabel 03 dan 04, ID unik, harga integer positif, WA/X sesuai, 40 entri HOLD. |
| astro check | 17 file, 0 error, 0 peringatan, 0 hint. |
| ESLint, Prettier, actionlint | Lulus. |
| astro build | Lulus, index.html dan 404.html. |
| Playwright lokal | 26/26 lulus pada Chromium desktop dan emulasi mobile. CDN Playwright mengembalikan 403 sehingga memakai Chromium sistem. |
| axe | Tidak terdeteksi pelanggaran pada beranda, menu terbuka dan 404 di kedua profil Chromium. |
| Layout | Tidak ada overflow halaman pada 320, 375, 767, 768, 769, 1023, 1024, 1025 dan 1440 px. Uji tambahan ukuran font root 200% dan jarak teks diperbesar pada 320, 812 landscape, 768 dan 1440 px juga tidak menunjukkan overflow halaman. |
| Navigasi | Enter, Escape, fokus kembali, skip link, anchor, navigasi tanpa JS, pemulihan 404, sepuluh harga dan href WA/X lulus. Tidak mengirim pesan. |
| Privasi | Tidak ada request pihak ketiga pada pemuatan beranda, cookie atau entri Web Storage. Inspeksi dist tidak menemukan source map atau data testimoni. Header beranda lokal mencakup CSP, no-referrer, nosniff, Permissions-Policy dan noindex. Uji ulang header 404 di hosting. |

### GitHub Actions

[Run 52527921428](https://github.com/jeremytrystanliem-cpu/sunny-whispers/actions/runs/52527921428)
pada `6ebdf8d` lulus, termasuk instalasi tiga engine, test:e2e dan audit.
Playwright --list menemukan 65 tes dalam lima profil (Chromium, Firefox,
WebKit, Chromium mobile 375 dan WebKit mobile 390). Status tiap langkah
diverifikasi melalui API GitHub. Unduhan log mentah ditolak (403), sehingga
jumlah tersebut berasal dari inventaris lokal.

### Performa dan SEO

Lighthouse 12.8.2 mobile pada build statis lokal, tiga pengukuran.
Skor performa 100/100/100, LCP 1,40/1,53/1,36 detik (median 1,40),
CLS 0 pada ketiganya. Transfer 79.820 byte. Ukuran berkas JS 502 byte,
CSS 6.572 byte, font 71.284 byte. Ulangi setelah ilustrasi tersedia.
Belum ada data lapangan p75 atau INP.

Aksesibilitas 100, praktik terbaik 96 (favicon.ico 404), SEO 63
(noindex disengaja). Metadata bahasa, judul, deskripsi dan Open Graph
teks tersedia. Akses pratinjau tetap memerlukan kontrol hosting.

## Backlog dan penerimaan

- #1 — Impor dan lockfile tersedia. Jalankan ulang CI setiap perubahan.
- #2 — AC-01/09. Verifikasi hak logo, ilustrasi, favicon dan OG, tinjau crop,
  font, anonimitas visual, kesesuaian Figma dan approval desain.
- #3 — AC-02/06. Validasi harga berlaku terhadap poster terbaru dan putuskan
  deskripsi Love Package. Hanya publikasikan kutipan anonim berizin.
  FR-06 memerlukan bukti izin atau pengecualian tertulis sebelum rilis penuh.
- #4 — AC-03/04/05/07/08. Reading dan konfirmasi QRIS via WhatsApp,
  nomor cadangan dan tautan X tersedia. Uji profil eksternal, perangkat
  Android/iOS nyata, pembaca layar dan zoom browser manual masih diperlukan.
- #5 — AC-10. Konfirmasi domain sebelum canonical dan sitemap. Verifikasi
  HTTPS, seluruh header, retensi log, akses privat, rollback, persetujuan
  konten dan otorisasi rilis. Jangan rilis placeholder.

## Finalization decisions — 29 December 2026

Jeremy confirmed poster adaptation rights for website/social preview, current validity of all ten poster prices, use of the original English Love Package description, and existing testimonial consent (source and evidence still to be supplied and reviewed). This is not blanket client release approval. The Love Package copy was restored in commit `88f879d`. Existing prices remain unchanged. The prior CI and Lighthouse evidence predates this change; rerun validation. Original poster files and testimonial source/evidence remain required for asset integration and privacy review. Keep testimonials withheld until verified. No production deployment.
