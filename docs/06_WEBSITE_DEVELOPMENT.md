# Room 06 — Website Development

## Revisi Tentang tanpa foto kartu

Komponen galeri, data kartu, dan ketiga berkas foto dihapus. Pengantar tetap menautkan pengunjung ke layanan. Pemeriksaan build lokal mengonfirmasi tidak ada folder dist/deck. Tampilan ditinjau pada 375, 768 dan 1440 px di [screenshot terbaru](rc/). Pemeriksaan Workers kini memeriksa isi bagian Tentang dan memastikan foto lama tidak muncul.

Catatan galeri berikut bersifat historis.

## Revisi tampilan kartu dan layanan

Bagian Tentang kini menggabungkan pengantar dan galeri tiga foto sesi. Pilihan layanan dapat diaktifkan dari seluruh baris harga. Nama aksesibel mengikuti teks varian dan harga, dengan nama layanan sebagai deskripsi. Tes baru meliputi pembukaan kartu langsung, reset filter dan klik nominal harga. Instalasi bersih, validasi konten, build, pemeriksaan tipe, ESLint, Prettier dan audit npm lulus. Lihat [hasil tangkapan layar](rc/) dan pemeriksaan per revisi di [PR #6](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6).

## Pembaruan arsip dan foto sesi

Testimoni kini menampilkan 25 potongan screenshot asli yang sudah diperiksa, tanpa blok kutipan ketik ulang. Tautan gambar tetap berfungsi tanpa JavaScript. Dialog memakai Escape dan mengembalikan fokus. Tiga foto muka kartu dari poster sesi tersedia dengan filter, navigasi dan pembesaran. Lihat [asal aset](03_ASSETS_CONTENT.md) dan [hasil visual](rc/).

## Kandidat tinjauan klien · 30 Desember 2026

Implementasi b529e2f melanjutkan 9461fdf. Navbar, bagian tentang, harga, kalkulator, testimoni, panduan empat langkah dan FAQ sudah terintegrasi. Sepuluh harga dan deskripsi Inggris Love Package dipertahankan. Tautan WhatsApp memakai pesan sesuai konteks. Prettier dijalankan pada kode aktual. Uji baru mencakup semua kombinasi, pratinjau, reset, kutipan, FAQ dan mekanisme galeri. Lihat 03 untuk batas verifikasi konten, 07 untuk hasil dan 08 untuk hosting.

[Mobile](rc/mobile.png) · [Tablet](rc/tablet.png) · [Desktop](rc/desktop.png)

Catatan berikut merupakan riwayat dan berlaku sejauh konsisten dengan pembaruan ini.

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

## Handoff Room 07 — aset dan keputusan konten

Revisi dari `8bbd43f`. Sumber enam berkas publik adalah
`sunny-whispers-room06-finalization.zip`, SHA-256
`e45f272031108b3a50a1dd53a5b3adb35fe76ee1f5c2e422715bf13446d6e19d`.
Seluruh ekspor sama persis dengan berkas ZIP. Perwakilan proyek mengizinkan
adaptasi poster untuk website dan pratinjau sosial.

| Aset | Penggunaan dan verifikasi |
| --- | --- |
| sw-brand-lockup.webp | Rekonstruksi berbantuan AI 768×512, bukan master asli. Footer menampilkan lockup transparan di samping nama brand dalam HTML. Header mempertahankan teks sesuai Figma. |
| sw-hero-cat-*.webp | Ilustrasi transparan 480×320, 800×533 dan 1200×800. srcset dan sizes mengikuti grid. Prioritas tinggi, bingkai 4:3 dan object-fit contain menjaga seluruh siluet. Kedua gambar dekoratif memakai alt kosong agar pembaca layar tidak mengulang nama. |
| favicon.ico | Ukuran 16, 32 dan 48 piksel. Tautan ikon tersedia di kedua halaman. |
| sw-social-preview.jpg | Komposisi poster asli 1200×630. Build uji dengan opsi Astro --site pada domain .invalid menghasilkan URL absolut og:image dan twitter:image serta mempertahankan noindex. Build biasa menunggu origin resmi. |

S01–S10 dari poster sudah dikonfirmasi berlaku. Deskripsi Inggris Love
Package dari Room 03 dipertahankan dan diuji. Reading dan pemesanan
melalui WhatsApp, pembayaran QRIS dengan konfirmasi WhatsApp.

Perwakilan mengonfirmasi persetujuan testimoni secara umum. INTEGRATION.md
memuat tiga kandidat (sumber 8, 7 dan 3) tanpa sumber resolusi penuh
atau pemetaan izin per kutipan. Verifikasi ejaan, redaksi anonim dan
cakupan publikasi setiap kutipan dengan pemilik sebelum mengaktifkan
bagian dan navigasi testimoni. Bukti izin tetap privat. Tidak ada
percakapan, kutipan kandidat atau berkas handoff mentah di repo.

## Review visual

Perbandingan manual Chromium 156 dengan tiga ekspor Figma. Panel pink
kini memuat ilustrasi kucing. Tidak terlihat gambar terpotong, distorsi
atau latar buram pada WebP. Halaman berbeda tinggi dari frame karena
deskripsi asli, penghilangan testimoni dan lockup footer.

| Tangkapan penuh | Hasil |
| --- | --- |
| [Mobile 375 × 2723](review/mobile.png) | Menu disclosure, CTA selebar kolom, gambar setelah CTA, harga satu kolom dan footer terpusat. |
| [Tablet 768 × 2047](review/tablet.png) | Navigasi inline, hero dan harga dua kolom. |
| [Desktop 1440 × 2249](review/desktop.png) | Lebar isi 1200 px, CTA header dan hero, gambar 588 px dan kontak di samping lockup. |

## Pengujian setelah integrasi

Debian 13, Node 24.22.3, npm 11.19.1. Perintah di [README](../README.md).

- npm ci, validate:content, Astro check (17 file tanpa diagnostik),
  ESLint, Prettier dan build statis lulus. npm audit melaporkan nol kerentanan.
- Chromium lokal desktop dan mobile 28/28 lulus. axe pada beranda, menu
  terbuka dan 404 tanpa pelanggaran terdeteksi. Navigasi keyboard, tanpa JS,
  privasi, href resmi, harga, teks Inggris, decoding seluruh WebP dan JPEG,
  favicon dan reflow 320–1440 px lulus.
- [CI PR #6](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6/checks)
  menjalankan Chromium, Firefox, WebKit dan dua profil mobile. Inventaris
  lokal berisi 70 tes. Lihat hasil per commit pada PR.

### Lighthouse mobile 12.8.2

Tiga run lokal setelah integrasi menghasilkan performa 99/99/100,
LCP median 1,80 detik, CLS 0, transfer 199.703 byte, aksesibilitas 100,
praktik terbaik 100 dan SEO 66. Hanya crawlability gagal pada kategori
SEO karena noindex yang disengaja. Hasil lab tidak mengukur INP lapangan.

## Tindak lanjut Room 07

- Uji perangkat Android/iOS, zoom, pembaca layar dan handoff WhatsApp/X
  tanpa mengirim pesan. Review visual lockup rekonstruksi dengan pemilik.
- Konfirmasi kutipan per sumber atau pengecualian tertulis FR-06.
- Setelah domain resmi tersedia, tetapkan Astro site, periksa kartu sosial,
  canonical, sitemap, HTTPS, header, privasi log dan pembatasan akses.
  Pertahankan noindex untuk pratinjau. Rilis memerlukan persetujuan terpisah.

### Pages visual review follow-up (30 Dec 2026 WIB)

Fixed the four Prettier failures in the baseline; refined the Pages-only copy and disabled controls and added dedicated prefixed-path regression checks. The normal build retains the original requirements. See Room 08 for deployment gating and verified checks; hosted browser tests and live smoke tests are pending.

### Revisi bahasa dari client

Hero dan About Sunny mengikuti naskah bilingual dari client. Tombol “Book your session now!” dan “Ask ! ♡” di bawah Additional Cards mengarah ke WhatsApp pada versi interaktif. Nama aksesibel menyebut tujuan tautan. FAQ tetap menjelaskan Wyspell Cat Deck dan kanal sesi. Instruksi pemesanan dan pembayaran tetap dalam bahasa Indonesia. Sepuluh harga dan isi testimoni tidak berubah.

Build, validasi konten, Astro check, ESLint dan pemeriksaan format lulus. Audit npm melaporkan 0 kerentanan. Tangkapan layar desktop, tablet dan ponsel diperbarui di `docs/rc/`.

### CTA WhatsApp

- [x] Kelima tombol menggunakan bahasa Inggris. Nomor, pesan otomatis dan alur booking tetap sama.
- [x] Build, validasi konten, pemeriksaan tipe, lint, format dan empat tes Chromium untuk CTA dan booking lulus di desktop dan mobile. Screenshot di `docs/rc/` diperbarui.
