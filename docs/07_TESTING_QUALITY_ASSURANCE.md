# Room 07 — Testing & Quality Assurance

## Pembaruan arsip dan foto sesi

Hasil aplikasi c93c43d pada [GitHub Actions](https://github.com/jeremytrystanliem-cpu/sunny-whispers/actions/runs/52696332086) mencatat 135/135 lulus di lima profil termasuk axe. Chromium lokal 54/54 fungsional dan 4/4 Pages. Pohon aksesibilitas mengenali 25 deskripsi, dialog dan tombol Tutup. Zoom browser 100%, 200%, 400% lulus. Audit npm menemukan 0 kerentanan.

Lighthouse mobile lokal menghasilkan performa 88, 99, 99. Median 99 performa, 100 aksesibilitas, 100 praktik terbaik, 66 SEO dengan noindex, LCP 2,012 detik dan CLS 0. Transfer awal 227.344 byte tanpa screenshot testimoni. Run pertama bersamaan dengan pengujian browser lokal.

Pada uji Pages terpisah, WebKit mobile tidak memuat semua gambar di luar layar saat tes langsung menggulir ke footer. Tes kini membuka tiap posisi gambar di carousel lalu memeriksa visibilitas, dimensi alami dan decoding. Hasil terakhir ada pada pemeriksaan Pages PR #6.

Tes galeri kini menggunakan tiga foto asli. Tes mencakup filter, dialog, keyboard, pengembalian fokus, axe dan decoding gambar. Periksa hasil revisi terkini di [PR #6](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6). Pengukuran b529e2f di bawah mendahului integrasi screenshot.

## Kandidat tinjauan klien · 30 Desember 2026

Revisi aplikasi b529e2f. Node 24.22.3. npm ci, validasi konten, Astro check (0 error, warning atau hint), ESLint, Prettier, build statis dan npm audit (0 kerentanan) lulus. [Website checks](https://github.com/jeremytrystanliem-cpu/sunny-whispers/actions/runs/52693234097) melaporkan 130 uji lulus di Chromium, Firefox, WebKit, emulasi Chrome mobile dan Safari mobile.

Cakupan mencakup 13 lebar 320–1920 px, teks 200%, preferensi gerakan terbatas, navigasi keyboard, Escape dan fokus, harga, 28 kombinasi pemesanan beserta pesan, reset, testimoni, FAQ, aset, kebijakan jaringan, noindex, header, 404 dan axe. Data kontrol galeri disisipkan hanya pada DOM pengujian untuk memeriksa filter, tampilan penuh, dialog, tombol panah dan pengembalian fokus. Belum ada validasi kualitas gambar kartu, gestur pada perangkat asli, zoom browser 400% atau pembaca layar manual. Tinjauan screenshot 375, 768 dan 1440 px tersedia di [rc](rc/). Hero dan footer utuh, daftar harga berganti dari satu ke dua kolom.

### Lighthouse 12.8.2 mobile

Build fungsional lokal, Chromium headless, simulasi mobile bawaan. Transfer awal 145.782 byte. Noindex sengaja dipertahankan selama tinjauan.

| Pengukuran | Performa | Aksesibilitas | Praktik terbaik | SEO | LCP detik | CLS |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 99 | 100 | 100 | 66 | 1,704 | 0 |
| 2 | 92 | 100 | 100 | 66 | 1,840 | 0 |
| 3 | 95 | 100 | 100 | 66 | 1,718 | 0 |
| Median | 95 | 100 | 100 | 66 | 1,718 | 0 |

Pengukuran kedua di bawah target performa. Median memenuhi target. Hasil lokal perlu diukur ulang setelah artwork tersedia dan pada host aktual. Persetujuan klien dan peluncuran belum diberikan.

[Validasi Pages](https://github.com/jeremytrystanliem-cpu/sunny-whispers/actions/runs/52693227414) lulus untuk b529e2f, termasuk pengulangan 130 uji fungsional, 10 uji Pages dan pemeriksaan artefak. Langkah deploy dilewati. Peringatan Node 20 pada upload-artifact v4 ditindaklanjuti dengan v7.0.2.

Lokal, CDN Playwright mengembalikan HTTP 403. Chromium sistem digunakan untuk dua profil. Satu timeout pada 1920 px terjadi selama rebuild bersamaan. Eksekusi ulang terpisah lulus 52/52 fungsional dan 4/4 Pages. Angka lokal tumpang tindih dengan CI.

Riwayat pengujian sebelumnya tetap tersedia di bawah.

29 Desember 2026 · [Draft PR #6](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6) · `feature/website-mvp` → `develop`

## 1. Ringkasan

**CONDITIONAL GO untuk persiapan Room 08. NO-GO untuk publikasi.**
Dua defect terkonfirmasi diperbaiki. Pemesanan melalui WhatsApp, akses
tanpa JavaScript, harga dan informasi QRIS berfungsi dalam batas situs.
Belum ada bukti penerimaan pengguna pada perangkat fisik. FR-06 belum
terpenuhi untuk rilis penuh. Tidak ada merge atau deployment.

## 2. Lingkungan dan cara reproduksi

Debian 13, Node 24.22.3 sesuai .nvmrc, npm 11.19.1, Chromium sistem
156.0.8078.79, Playwright 1.66.1 dan Lighthouse 12.8.2. CI memakai
Ubuntu 24.04 dan browser yang dipasang oleh Playwright. ZIP lokal yang
sudah ada dibiarkan di luar commit. Tidak ada perubahan pengguna yang ditimpa.

Jalankan dari root dengan port 4321 kosong. Build statis dari
`npm run build` diuji lewat `npm run preview` yang dimulai Playwright.

```sh
npm ci
npm run validate:content
npm run check
npm run lint
npm run format:check
npm run build
npm audit
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e -- --reporter=github,line
```

## 3. Revisi dan bukti

- Baseline diverifikasi pada `2d1c4428330027824784935b067a2dc397144db6`.
- Commit akhir kode dan suite yang diuji `c3422963a2987133b03bf9a65a618b50178bdb30`.
  [Run implementasi](https://github.com/jeremytrystanliem-cpu/sunny-whispers/actions/runs/52548914868).
- Commit berikutnya memuat laporan dan bukti. SHA tip beserta run terakhir
  dicatat pada [PR](https://github.com/jeremytrystanliem-cpu/sunny-whispers/pull/6/checks).
- Acuan keputusan bisnis 00–01, token 02, transkripsi dan register 03,
  layout 04, arsitektur 05, keputusan terbaru dan asal aset 06.
  S = [site.spec.ts](../tests/site.spec.ts), Q = [qa.spec.ts](../tests/qa.spec.ts),
  V = [geometri](qa/layout.json), K = [keyboard](qa/keyboard.json),
  L = [Lighthouse](qa/lighthouse.json).

## 4. Matriks penelusuran persyaratan

| FR / AC | Kasus dan ekspektasi | Hasil aktual | Status | Bukti |
| --- | --- | --- | --- | --- |
| FR-01 / AC-01 | T01 periksa identitas visual dan dist, hanya brand publik | Nama Sunny Whispers, kucing, tanpa wajah atau nama pribadi reader. Profil eksternal belum diperiksa | Lulus di situs | V, §11, [desktop](qa/1440.png) |
| FR-02 / AC-02 | T02 cocokkan 10 harga, satuan dan deskripsi dengan poster terkonfirmasi | 10/10 nominal dan varian cocok dengan transkripsi 03–04 serta keputusan 06, teks Inggris S04 persis | Lulus | validate:content, S rendered prices, QA01 |
| FR-03 / AC-03 | T03 periksa semua CTA, target WA tepat tanpa klaim sukses | Empat CTA dan satu tautan footer ke nomor benar, tanpa query | Lulus di situs | QA01, S no JS, K |
| FR-04 / AC-04 | T04 periksa kanal booking dan reading | Hero menyatakan keduanya di WhatsApp. Tidak ada sistem reading internal | Lulus | QA01, [halaman](../src/pages/index.astro) |
| FR-05 / AC-05 | T05 pastikan QRIS dan konfirmasi WA, tanpa checkout | Teks QRIS dan konfirmasi WA sesuai, tanpa transaksi internal | Lulus | QA01, S rendered prices |
| FR-06 / AC-06 | T06 hanya kutipan asli berizin dan anonim atau pengecualian tertulis | Daftar dan anchor disembunyikan. Tiga kandidat belum diverifikasi per kutipan | Lulus privasi preview, rilis tertahan | S rendered prices, [register](03_ASSETS_CONTENT.md), §17 |
| FR-07 / AC-07 | T07 X resmi tanpa Instagram | Satu link X dan handle tepat, tidak ada Instagram | Lulus di situs | QA01, S rendered prices |
| FR-08 / AC-08 | T08 temukan harga dan kontak lewat keyboard, sentuh, tanpa JS | Menu, Escape, skip link, fokus lintas breakpoint dan anchor berfungsi tanpa overflow | Lulus emulasi | S reflow/menu/404, QA03–04, K, V |
| FR-09 / AC-09 | T09 cek nama deck dan hak aset | Wyspell Cat Deck tertulis tepat. Tidak ada reproduksi kartu. Adaptasi poster diizinkan, lockup rekonstruksi teridentifikasi | Lulus untuk preview | S rendered prices dan poster artwork, [asal aset](06_WEBSITE_DEVELOPMENT.md) |
| Lintas FR / AC-10 | T10 periksa NFR dan gate rilis | Uji lab selesai, UAT dan konfigurasi produksi terbuka | Tertahan | §9–20 |

## 5. Kasus dan hasil aktual

Instalasi bersih, validasi konten, Astro check (19 file, 0 error,
peringatan dan hint), ESLint, Prettier, actionlint dan build dua halaman
lulus. Tidak ada perintah unit/integrasi mandiri. Integrasi DOM, jaringan
lokal dan berkas diuji melalui E2E. `dev` tidak dipakai untuk pengukuran.

## 6. Fungsional

Seluruh fragment internal punya target. Menu bisa dibuka dengan Enter,
ditutup dengan Escape dan mengembalikan fokus. Nomor cadangan
+62 877-1732-6491, URL https://wa.me/6287717326491 dan akun
https://x.com/sunnywhispers8 sesuai. Pemeriksaan berhenti di href.
Tidak ada pesan, transaksi atau permintaan uji ke layanan pihak ketiga.
FAQ dan pesan prefilled tidak termasuk MVP menurut 05 §17. Custom 404
mengembalikan HTTP 404 dan tautan pulang berfungsi.

## 7. Visual dan responsif

Tangkapan Chromium baru, tinggi viewport 900 CSS px, DPR 1, halaman
penuh setelah font dan gambar selesai dimuat. Dibandingkan dengan
ekspor Figma 375/768/1440 yang diberikan dan dokumen 02/04, tanpa
akses ulang ke kanvas live. Bukan perbandingan piksel otomatis.

- [320](qa/320.png) · [375](qa/375.png) · [390](qa/390.png) · [430](qa/430.png) · [Menu](qa/menu.png).
  Hero bertumpuk, tombol utama selebar kolom. Pada 320 judul menjadi
  empat baris tanpa terpotong. Varian dan harga terbaca.
- [768](qa/768.png) · [1024](qa/1024.png). Navigasi inline, dua kolom
  harga, CTA header mulai 1024. Judul membungkus setelah ukuran font naik.
- [1280](qa/1280.png) · [1440](qa/1440.png) · [1920](qa/1920.png).
  Konten maksimal 1200 px, panel biru, penutup cream, lockup di kanan.
- Sembilan lebar tanpa overflow horizontal, clipping teks yang diperiksa,
  tumpang tindih antarbagian/grid atau error pemuatan. Siluet kucing utuh.
  Token pink/blue/cream, Fraunces dan Nunito Sans konsisten. Perbedaan dari
  frame mengikuti Room 06 (aset aktual, deskripsi Love dan Kontak alih-alih
  testimoni). V mencatat posisi bawah CTA, target terkecil dan nama hero.

## 8. Lintas browser

GitHub Actions mengonfirmasi 110 lulus, 0 gagal, 0 dilewati dan
0 terblokir dalam suite otomatis (22 kasus × 5 profil). Tidak ada retry.
44/44 tes Chromium lokal adalah subset dan tidak dijumlahkan lagi.

| Profil Playwright | Hasil |
| --- | --- |
| Desktop Chromium | 22/22 |
| Desktop Firefox | 22/22 |
| Desktop WebKit | 22/22 |
| Mobile Chrome (emulasi 375) | 22/22 |
| Mobile Safari (emulasi WebKit 390) | 22/22 |

Tidak ada kegagalan spesifik engine pada suite ini. Profil emulasi tidak
membuktikan kompatibilitas perangkat fisik. Tugas UAT dan prasyarat
rilis tidak masuk denominator otomatis.

## 9. Aksesibilitas

Target WCAG 2.2 AA. axe pada beranda, menu terbuka dan 404 tidak menemukan
pelanggaran. Satu H1, urutan H2/H3, banner, navigasi bernama, main dan
footer diperiksa melalui pohon aksesibilitas. Alt kosong sesuai fungsi
dekoratif, nama brand tersedia sebagai teks. Kontras teks diperiksa axe,
tombol biru/putih sekitar 7,24:1. Pada 375 dan 1440, 13 fokus Tab per
alur, skip link pertama, outline solid 2 px, tanpa animasi saat reduced
motion. Target terlihat terkecil 26,39 px melebihi minimum 24 px.
CTA dan tombol menu minimal 44 px.

Font root 200%, line-height 1,5, spasi huruf 0,12 em, kata 0,16 em dan
paragraf 2 em pada 320/375/768/812 landscape/1024/1440 tidak menimbulkan
overflow. Zoom browser asli dan pembaca layar tetap memerlukan UAT.
Hasil otomatis tidak menyatakan sertifikasi AA.

## 10. Performa

Lighthouse 12.8.2 mobile pada preview build statis lokal, tiga run baru,
[hasil ringkas](qa/lighthouse.json). Waktu dalam ms.

| Metrik | 1 | 2 | 3 | Median | Target |
| --- | ---: | ---: | ---: | ---: | --- |
| Performa | 99 | 99 | 99 | 99 | ≥90 |
| Aksesibilitas | 100 | 100 | 100 | 100 | ≥95 |
| Best Practices | 100 | 100 | 100 | 100 | ≥95 |
| SEO | 66 | 66 | 66 | 66 | noindex |
| LCP | 1808 | 1805 | 1805 | 1805 | ≤2500 |
| CLS | 0 | 0 | 0 | 0 | ≤0,1 |
| TBT | 0 | 0 | 0 | 0 | — |
| FCP | 1360 | 1356 | 1356 | 1356 | — |
| Speed Index | 1360 | 1356 | 1356 | 1356 | — |

Transfer 199.843 byte per run. JS 641 byte (gzip lokal 402),
CSS 6.900 byte (gzip 2.252), dua WOFF2 lokal 71.284 byte dengan swap.
Satu CSS utama memblokir render awal, dipertahankan untuk tampilan awal
konsisten dan CSP tanpa inline. Hero WebP 480/800/1200, ukuran eksplisit,
prioritas tinggi. Lockup lazy. Seluruh anggaran utama terpenuhi.
Belum ada data lapangan p75 atau INP.

## 11. Keamanan dan privasi

npm audit melaporkan nol kerentanan dikenal. Inspeksi pola kunci privat,
token umum, referensi env dan daftar berkas Git/dist tidak menunjukkan
kredensial atau source map publik. Variabel CHROMIUM_PATH dan CI dipakai
runner tes. Enam gambar diperiksa dengan Pillow tanpa EXIF atau metadata
identitas yang terlihat. Tidak ditemukan nama pribadi reader di halaman,
pelacak, form, iframe, API bisnis, backend, autentikasi, database, cookies
aplikasi atau Web Storage pada pengujian. Semua request awal berasal dari
origin lokal. Link eksternal HTTPS membuka tab yang sama.

QA02 memeriksa CSP self, larangan object, frame dan form, no-referrer,
nosniff, Permissions-Policy serta X-Robots-Tag di / dan URL hilang.
Periksa ulang header di edge. Audit ini tidak mencakup log hosting,
profil eksternal atau data operasional WhatsApp.

## 12. SEO

Title, deskripsi, lang=id, OG title/type/locale/description, favicon,
JPEG sosial 1200×630 dan halaman 404 diperiksa. Build terisolasi memakai
origin uji https://qa.invalid menghasilkan URL absolut OG dan X sambil
mempertahankan noindex. Preview biasa tanpa origin tidak menerbitkan
URL sosial rekaan. robots.txt mengizinkan crawler membaca noindex.
Hanya pemeriksaan crawlability gagal pada SEO Lighthouse, sesuai gate.
Canonical dan sitemap menunggu domain. Tidak ada structured data atau
rating buatan. Noindex tidak membatasi akses.

## 13. Register defect

| ID / tingkat | Reproduksi di baseline | Ekspektasi | Aktual dan penyebab | Status |
| --- | --- | --- | --- | --- |
| SW07-01 P2 | Preview lokal, GET /missing lalu bandingkan header dengan / | 404 dan kebijakan wildcard tetap berlaku | 404 tanpa CSP, nosniff, referrer, Permissions-Policy dan X-Robots-Tag. Handler 404 Astro langsung mengakhiri respons sebelum header file statis Vite | Diperbaiki, QA02 |
| SW07-02 P2 | Fokus link Tentang di 768 lalu kecilkan ke 767, besarkan kembali | Fokus tetap pada navigasi yang terlihat | Fokus jatuh ke BODY saat elemen aktif disembunyikan oleh perubahan media query | Diperbaiki, QA03 |

## 14. Perbaikan

- `a72d5f6` memakai API preview Astro dan memasang header dari satu aturan
  public/_headers sebelum request ditangani. Hanya preview lokal. Uji
  ulang akses server HTTP saat menaikkan versi Astro.
- `0db7de0` mengalihkan fokus ke Menu atau tautan pertama hanya saat
  navigasi aktif akan tersembunyi.
- `c342296` menambah pengujian harga, kontak, kebijakan preview, fokus,
  metadata, teks 200% dan empat viewport tanpa mengubah aturan bisnis.

## 15. Regresi

Reproduksi ulang di Chromium menunjukkan 404 dengan lima header dan fokus
BUTTON saat navigasi diciutkan. QA02 dan QA03 mengunci kedua perilaku.
Tidak ada defect P0/P1 yang terkonfirmasi dalam cakupan uji. Status §8
mencakup suite setelah perbaikan.

## 16. Dependensi terbuka

Pemilik perlu memverifikasi teks anonim dan cakupan izin setiap kandidat
testimoni (sumber 8, 7, 3) secara privat atau mencatat pengecualian FR-06.
Hak adaptasi poster dan sepuluh harga sudah dikonfirmasi. Lockup merupakan
rekonstruksi berbantuan AI. Domain, akses hosting dan otorisasi produksi
belum diberikan.

## 17. Checklist UAT pemilik

- [ ] Android Chrome dan iPhone Safari fisik, portrait/landscape, cek menu, teks, harga, ilustrasi, lockup dan CTA.
- [ ] VoiceOver atau NVDA, cek landmark, skip, status menu, pembacaan varian dan harga, urutan fokus serta zoom browser 200% dan 400%.
- [ ] Buka WA dan X pada perangkat nyata, pastikan akun benar dan profil anonim. Jangan mengirim pesan atau memesan.
- [ ] Catat perangkat, versi, tanggal, hasil, pengecualian dan bukti tanpa data pribadi. Tinjau izin per kutipan.

## 18. Gate rilis

- [x] Build, pengujian lokal, audit dependensi dan pengukuran lab selesai.
- [ ] UAT manual lengkap, keputusan FR-06 dan penerimaan konten dicatat.
- [ ] Domain, DNS, HTTPS, akses privat, kebijakan log, canonical, sitemap, metadata sosial dan header hosting diverifikasi.
- [ ] Smoke test, rollback aman dan izin rilis tertulis tersedia.

## 19. Putusan QA

| Gate | Status |
| --- | --- |
| Otomatis | Lulus 110/110 pada revisi kode, dua regresi lulus |
| Manual | Review visual dan keyboard selesai, UAT perangkat dan pembaca layar terbuka |
| Konten | Harga dan hak poster terkonfirmasi, FR-06 tertahan |
| Deployment | NO-GO produksi |

## 20. Handoff Room 08

Room 08 dapat menyiapkan hosting, rencana akses preview privat dan
rollback. Gunakan dist dari revisi yang diuji. Jangan sertakan dokumen QA
atau data pribadi. Setelah domain dikonfirmasi, atur site dan verifikasi
canonical, sitemap, OG, redirect, header halaman dan 404 pada host tujuan.
Pertahankan noindex dan draft sampai gate terpenuhi. Ulangi pengujian
setelah perubahan konten, konfigurasi atau aset, termasuk verifikasi
penarikan testimoni pada cache dan versi rollback.

## Room 08 follow-up — client-ready delivery

Audit baseline e39f2f14, Website checks run 52581996805 succeeded. FAQ added to both variants and regression assertions added. Historical Room 07 Lighthouse and test counts are not new results. Current regression, fresh Lighthouse, live smoke, real-device UAT, testimonial permission and asset rights gates remain open. See 08_DEPLOYMENT_MAINTENANCE.md. No official launch or merge.
