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


## Keputusan konten dan asal aset

Konfirmasi perwakilan proyek, 29 Desember 2026, menggantikan status lama
pada dokumen 03–05 untuk keputusan berikut.

- S01–S10 dari transkripsi poster di Room 03 tetap berlaku. Tidak ada
  perubahan nominal. Catatan konfirmasi harga dihapus. Deskripsi Inggris
  asli Love Package dari Room 03, dipulihkan di `88f879d`, dipertahankan
  dan diuji persis pada HTML. Pemesanan dan reading tetap melalui WhatsApp.
  Pembayaran melalui QRIS dan konfirmasi melalui WhatsApp.
- Adaptasi poster untuk situs dan pratinjau sosial diizinkan. Berkas
  `sunny-whispers-room06-finalization.zip` tidak tersedia saat pemeriksaan.
  ZIP sumber terdahulu tidak memuat gambar. Tidak ada lockup, hero,
  favicon atau OG yang dapat diatribusikan atau diintegrasikan. Perlu
  verifikasi transparansi, crop, resolusi, metadata, alt, srcset dan sizes
  setelah menerima ekspor. Font berasal dari paket Fontsource Fraunces
  6.0.2 dan Nunito Sans 6.0.1 dengan lisensi di public/licenses.
- Perwakilan proyek mengonfirmasi persetujuan publikasi testimoni.
  Pemilik menyimpan catatan asli secara privat. Register 03 berisi
  40 slot administratif tanpa kutipan. Belum ada teks persis dan cakupan
  penggunaan per kutipan untuk diperiksa. Bagian dan navigasi testimoni
  tetap dihilangkan sampai tersedia kutipan anonim yang dapat diverifikasi.
  Tidak ada percakapan atau bukti izin pribadi di repo.

## Review visual terhadap ekspor Figma

Tangkapan penuh Chromium 156 pada build lokal. Judul, warna, panel harga,
urutan baca dan CTA mengikuti acuan. Placeholder pink dihapus. Tanpa
ilustrasi, layout sementara menempatkan judul dan ajakan berdampingan
mulai 768 px. Tidak tampak pemotongan pada ketiga tangkapan.

| Tangkapan | Pengamatan |
| --- | --- |
| [Mobile 375 × 2274](review/mobile.png) | Menu ringkas, CTA selebar kolom, harga satu kolom. |
| [Tablet 768 × 1795](review/tablet.png) | Navigasi inline, hero dan harga dua kolom, deskripsi Love membungkus. |
| [Desktop 1440 × 1993](review/desktop.png) | Lebar isi 1200 px, CTA di header, penutup cream dan kontak bertumpuk. |

## Validasi revisi konten

Debian 13, Node 24.22.3, npm 11.19.1, Chromium 156.0.8078.79.
Perintah ada di [README](../README.md).

- npm ci berhasil. Validasi baseline dan konten, ESLint, Prettier, build
  statis (index dan 404) lulus. Astro check tanpa error, warning atau hint.
  npm audit melaporkan nol kerentanan.
- Playwright lokal 26/26 lulus di Chromium desktop dan mobile. axe pada
  beranda, menu terbuka dan 404 tanpa pelanggaran terdeteksi. Uji mencakup
  Enter, Escape, fokus, anchor, tanpa JS, href WA/X, harga, teks Inggris,
  ketiadaan placeholder dan pemberitahuan harga, CSP, cookie, Web Storage
  dan request pihak ketiga saat pemuatan awal.
- Reflow lulus pada 320, 375, 767, 768, 769, 1023, 1024, 1025 dan 1440 px.
  [CI PR #6](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6/checks)
  menjalankan suite lengkap. Inventaris lokal mencatat 65 tes di Chromium,
  Firefox, WebKit dan dua profil mobile. Lihat status per commit di PR.

### Lighthouse mobile 12.8.2

Tiga pengukuran lokal menghasilkan performa 100/100/100, LCP
1,36/1,51/1,51 detik (median 1,51), CLS 0 dan transfer 79.432 byte.
Aksesibilitas 100, praktik terbaik 96 (favicon.ico 404) dan SEO 63
(noindex pratinjau). Hasil hanya untuk versi teks. Ulangi setelah
integrasi gambar. Belum ada pengukuran lapangan.

## Tindak lanjut

- #1 dan #4 — lihat hasil build dan matriks browser di PR. Lanjutkan uji
  pembaca layar, perangkat fisik dan profil bisnis dengan pemilik.
- #2 dan #3 — terima aset dan instruksi integrasi, verifikasi kutipan
  anonim dan cakupannya, ulangi review visual, aksesibilitas dan performa.
- #5 — domain untuk canonical, sitemap dan URL sosial absolut, pengaturan
  hosting, privasi log, akses pratinjau, HTTPS dan persetujuan rilis
  masih memerlukan keputusan pemilik. Tidak ada deployment.
