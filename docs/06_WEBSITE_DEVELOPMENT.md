# Room 06 — Website Development

**Status internal — tertahan di impor sumber.** Audit awal pada `29c15f4`
yang sama di `feature/website-mvp` dan `develop`. Belum ada persetujuan
desain atau rilis yang tercatat. Tidak ada deployment.

## Inventaris dan hasil

AGENTS.md, README, dokumen 00–05, CODEX_HANDOFF dan issue #1–#5 sudah
ditinjau. Sepuluh file awal seluruhnya Markdown. Riwayat Git, workspace,
GitHub Releases dan artefak Actions tidak menyediakan ZIP yang diminta
[handoff](CODEX_HANDOFF.md). Tidak ada aplikasi Astro, manifest, lockfile,
workflow lama, aset atau suite tes yang dapat diaudit.

| Pemeriksaan lokal | Hasil | Bukti dan batas |
| --- | --- | --- |
| Node | Lulus | v22.16.0 sesuai README dan .nvmrc |
| `node scripts/check-baseline.mjs` | Lulus | S01–S10 cocok dengan tabel Room 04 untuk nama, varian dan rupiah. T-01–T-40 berstatus HOLD. |
| Uji negatif pada salinan sementara | Lulus | Perubahan harga S04 dan perubahan status T-40 masing-masing memicu kegagalan. |
| `actionlint .github/workflows/ci.yml` | Lulus | actionlint 1.7.7. Hanya validasi workflow. |
| Prasyarat CI | Gagal | Langkah shell keluar dengan kode 1 karena package.json tidak tersedia. |
| Instalasi dan pemeriksaan aplikasi | Belum dijalankan | Pembuatan lockfile, npm ci, validate:content, astro check, lint, format:check, build dan audit dependensi memerlukan sumber asli. |
| QA situs dan AC-01–10 | Belum dijalankan | Belum ada HTML, dist atau server untuk Playwright, axe, keyboard, pembaca layar, Lighthouse, CSP dan audit privasi. |

Workflow baru menjalankan pemeriksaan saat PR ke develop, push ke develop
atau pemicu manual. Cocokkan skrip README dengan manifest setelah impor.
Pastikan test:e2e menjalankan axe pada halaman dan menu terbuka serta
menguji ketiga browser. Pemasangan browser saja tidak membuktikan cakupan.

## Backlog berdasarkan issue

1. **#1 — P0.** Periksa ZIP asli di luar checkout untuk data privat, kredensial,
   artefak dan izin aset. Impor sumber yang aman, rekonsiliasi workflow,
   buat package-lock.json dari manifest asli, jalankan npm ci dan seluruh
   pemeriksaan. Catat hasil per browser dan commit sebelum meminta review.
2. **#2 — Visual.** [Figma](https://www.figma.com/design/wJoE4YRhNbTBOdt8yjppL0)
   mengembalikan HTTP 403. Perlu akses atau ekspor frame 4:80 (375 px),
   4:169 (768 px), 4:255 (1440 px). Menurut [Room 05 §17](05_SOFTWARE_ARCHITECTURE.md),
   bandingkan lebar isi desktop 1136 px dengan section Figma 1200 px
   dan crop 4:3 dengan placeholder. Verifikasi logo asli, hak ilustrasi,
   font, favicon dan OG. Review visual dan keputusan desain masih terbuka.
3. **#3 — Konten.** Kecocokan transkripsi belum memastikan harga berlaku.
   Cocokkan dengan poster terkini. Tahan kedua deskripsi Love Package
   yang berbeda di Room 03 dan 04. Hilangkan bagian dan tautan testimoni
   sampai ada kutipan anonim berizin. FR-06 tetap memerlukan konten
   terverifikasi atau pengecualian tertulis sebelum rilis penuh.
4. **#4 — QA.** Uji Chromium, Firefox, WebKit, mobile 375/390, reflow 320,
   breakpoint 768 dan 1024 ±1, desktop 1440, zoom 200%, fokus/Escape,
   anchor dan navigasi tanpa JS. Periksa href WA/X tanpa mengirim pesan,
   QRIS, nomor cadangan, 404, request, metadata, penyimpanan, header
   dan ukuran transfer. Catat median tiga uji Lighthouse mobile.
5. **#5 — Rilis.** Konfirmasi domain sebelum canonical dan sitemap.
   Pratinjau perlu pembatasan akses dan noindex. Tinjau log hosting,
   HTTPS, rollback, bukti izin dan persetujuan client secara terpisah.
