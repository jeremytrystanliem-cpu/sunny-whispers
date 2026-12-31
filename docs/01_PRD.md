# Sunny Whispers — Product Requirements Document

## Kandidat tinjauan klien · 30 Desember 2026

Pelanggan dapat memilih satu dari tujuh varian utama dari daftar harga atau kalkulator, dengan nol atau satu dari tiga tambahan kartu. Tampilkan biaya per bagian dan total IDR, sediakan reset dan pratinjau pesan. Buka WhatsApp dengan rincian pilihan hanya setelah ada layanan utama. Pengunjung yang mengirim pesan. Pembayaran QRIS, konfirmasi dan sesi melalui WhatsApp. Tanpa akun, formulir data pribadi atau transaksi di situs.

Pemilik mengizinkan publikasi 40 referensi testimoni dan penggunaan karya Wyspell asli. Pisahkan izin dari ketersediaan berkas. Tampilkan hanya kutipan anonim dan gambar terverifikasi. Galeri berfungsi sebagai referensi visual. Pages tetap demonstrasi nontransaksional.

Catatan berikut merupakan riwayat dan berlaku sejauh konsisten dengan pembaruan ini.

| Metadata | Nilai |
|---|---|
| Versi | 1.0 |
| Tanggal | 29 Desember 2026 |
| Status | Baseline requirement terdokumentasi; review dokumen belum dilakukan |
| Scope bisnis | Flow dan fitur disetujui client |
| Referensi | [00_PROJECT_CONTEXT.md](00_PROJECT_CONTEXT.md) |
| Audiens | Product, UI/UX, engineering, QA, client liaison |

**Konvensi:** CONFIRMED = keputusan client/project; DERIVED = turunan implementasi, bukan persetujuan fitur baru; TBD = belum tersedia; PROPOSED = usulan; OUT OF SCOPE = di luar MVP. Kata “harus” pada DERIVED berarti kriteria implementasi yang direkomendasikan untuk memenuhi baseline, bukan bukti persetujuan client. Sumber: instruksi project, ringkasan room 00, dan konfirmasi pengguna di room 01. Poster dan rincian flow sebelumnya belum tersedia untuk inspeksi pada room ini.

## 1. Project overview
Sunny Whispers adalah bisnis jasa tarot reading dengan reader anonim dan Wyspell Cat Deck. Website berfungsi sebagai kanal informasi, pengenalan brand, social proof dan penghubung ke WhatsApp. Pemilik menangani reading, booking dan konfirmasi pembayaran secara langsung. Website tidak melakukan reading atau memproses pembayaran sendiri.

## 2. Business objectives
- Memperkenalkan Sunny Whispers dengan identitas visual yang konsisten.
- Membantu calon pelanggan memahami layanan dan harga resmi.
- Membangun kepercayaan melalui testimoni autentik yang aman dipublikasikan.
- Mengurangi friksi menuju percakapan pemesanan di WhatsApp.
- Menjaga anonimitas pemilik.

Indikator evaluasi (PROPOSED, tanpa kewajiban memasang analytics): keberhasilan tautan WhatsApp, kemudahan menemukan layanan/harga pada uji pengguna, dan kelengkapan konten terverifikasi. Target angka konversi, traffic dan periode evaluasi: TBD. Klik WhatsApp tidak sama dengan booking berhasil.

## 3. Target users
Segmentasi berikut merupakan hipotesis berbasis tujuan produk, bukan hasil riset demografi:

| Segmen | Kebutuhan | Status |
|---|---|---|
| Calon pelanggan baru | Memahami brand, layanan, harga, cara memesan | DERIVED |
| Calon pelanggan yang masih mempertimbangkan | Menilai kredibilitas dan menemukan testimoni | DERIVED |
| Pelanggan kembali | Mengakses kontak dan informasi layanan dengan cepat | DERIVED |
| Pemilik bisnis | Menerima percakapan dan menangani reading di WhatsApp | CONFIRMED |

Demografi, lokasi pasar, bahasa konten publik final, perangkat dominan dan persona tervalidasi: TBD. Bahasa Indonesia digunakan sebagai default kerja desain, bukan keputusan lokalisasi final.

## 4. Product scope
**In scope (CONFIRMED):** pengenalan brand, informasi layanan/pricelist, testimoni autentik dengan izin, jalur booking WhatsApp, informasi pembayaran QRIS dan konfirmasi melalui WhatsApp, identitas reader anonim, akun X resmi.

**Batas implementasi:** website tidak perlu mengelola jadwal, order, status pembayaran, data reading atau akun pelanggan. Tidak ada kebutuhan backend/database/authentication yang teridentifikasi. Struktur halaman dan teknologi final ditentukan room terkait.

**OUT OF SCOPE:** reading otomatis/internal, checkout/payment gateway, booking engine, dashboard pelanggan/admin, login, Instagram fiktif. Tidak ada komitmen pengembangan fitur ini di masa depan.

## 5. Functional requirements
Seluruh FR berikut memetakan baseline bisnis ke perilaku website. Prioritas M = kebutuhan MVP; detail tampilan bukan persetujuan desain final.

| ID | Requirement | Prioritas | Status | Verifikasi |
|---|---|---|---|---|
| FR-01 | Menampilkan brand Sunny Whispers tanpa identitas pribadi reader | M | CONFIRMED | AC-01 |
| FR-02 | Menampilkan layanan dan harga sesuai poster resmi, tanpa paket/harga rekaan | M | CONFIRMED | AC-02 |
| FR-03 | Menyediakan CTA pemesanan menuju WhatsApp resmi | M | CONFIRMED | AC-03 |
| FR-04 | Menjelaskan bahwa reading ditangani melalui WhatsApp | M | CONFIRMED | AC-04 |
| FR-05 | Menyampaikan metode pembayaran QRIS dan konfirmasi via WhatsApp, tanpa transaksi internal | M | CONFIRMED | AC-05 |
| FR-06 | Menampilkan hanya testimoni asli yang telah disetujui dan disanitasi | M | CONFIRMED | AC-06 |
| FR-07 | Menyediakan akses ke akun X resmi; tidak menampilkan Instagram | M | DERIVED dari kontak resmi | AC-07 |
| FR-08 | Memungkinkan pengguna menemukan informasi layanan dan kontak dengan navigasi yang sesuai struktur final | M | DERIVED | AC-08 |
| FR-09 | Menampilkan informasi deck Wyspell Cat Deck secara akurat bila digunakan dalam copy/visual | M | DERIVED | AC-09 |

Format pesan WhatsApp prefilled, filter testimoni, jumlah testimoni tampil, FAQ, sticky CTA, animasi dan mekanisme navigasi spesifik: TBD/opsional desain; bukan fitur wajib baru.

## 6. Non-functional requirements
Target numerik berikut merupakan target QA usulan, bukan SLA client.

| ID | Kebutuhan | Kriteria verifikasi | Status |
|---|---|---|---|
| NFR-01 | Mobile-first dan responsive | Tidak ada overflow horizontal tak disengaja pada 320, 375, 768, 1024, 1440 px; konten dan CTA dapat diakses | DERIVED; ukuran uji PROPOSED |
| NFR-02 | Performance | Optimasi gambar, ukuran aset proporsional, lazy loading nonkritis; target LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 pada p75 bila data lapangan tersedia | PROPOSED |
| NFR-03 | Maintainability | Konten/harga/kontak mudah diperbarui; hindari duplikasi nilai kontak dan dependency tak perlu | DERIVED |
| NFR-04 | Compatibility | Uji browser modern Chrome, Safari, Firefox, Edge dan perangkat Android/iOS yang tersedia; matriks versi final TBD | PROPOSED |
| NFR-05 | Reliability | Tidak ada tautan internal rusak; kegagalan kanal eksternal tidak menghilangkan informasi kontak | DERIVED |
| NFR-06 | Security & privacy | Memenuhi SEC-01–06 pada bagian 13 | DERIVED |
| NFR-07 | Accessibility | Target WCAG 2.2 AA, verifikasi bagian 14 | PROPOSED |

Uji performa lab menjadi proxy saat belum ada data lapangan; jangan mengklaim p75 lapangan berdasarkan Lighthouse. Anggaran ukuran aset dan perangkat/jaringan uji ditentukan architecture/QA.

## 7. Information architecture
IA konseptual (DERIVED) berikut tidak menetapkan jumlah halaman, route, atau layout final.

```text
Website Sunny Whispers
├── Pengenalan brand
├── Layanan & pricelist resmi
├── Testimoni terverifikasi
├── Informasi pemesanan & pembayaran
└── Kontak resmi
    ├── WhatsApp (kanal utama)
    └── X (kanal sosial)
```

Informasi deck dapat ditempatkan dalam pengenalan brand atau layanan. Pilihan single-page vs multi-page, nama menu, urutan section dan footer ditetapkan room 04/05. FAQ hanya jika ada konten resmi dan kebutuhan yang jelas. Tidak ada route login, checkout atau reading internal.

## 8. User flows
Flow konseptual berikut diturunkan dari keputusan kanal, bukan salinan diagram client yang tidak tersedia.

```mermaid
flowchart TD
 A[Pengunjung membuka website] --> B[Memahami brand dan layanan]
 B --> C[Melihat harga resmi]
 B --> D[Melihat testimoni yang disetujui]
 C --> E[Memilih CTA WhatsApp]
 D --> E
 A --> E
 E --> F[WhatsApp resmi Sunny Whispers]
 F --> G[Komunikasi pemesanan dengan pemilik]
 G --> H[Proses pembayaran QRIS dan konfirmasi via WhatsApp]
 G --> I[Reading melalui WhatsApp]
```

Cabang G–H/I menunjukkan tanggung jawab operasional, bukan urutan wajib pembayaran/reading. Urutan, waktu respons, jadwal, dan kebijakan pembatalan TBD; jangan dipaksakan dalam website.

| Flow | Jalur utama | Alternatif/kondisi |
|---|---|---|
| F-01 Discovery | Masuk → brand → layanan/harga | Dapat langsung menuju CTA |
| F-02 Trust | Masuk → testimoni → layanan atau CTA | Testimoni tanpa izin tidak ditampilkan |
| F-03 Booking | CTA → WhatsApp resmi → komunikasi dengan pemilik | Jika WhatsApp tidak tersedia, nomor resmi tetap dapat ditemukan; tidak membuat booking internal |
| F-04 Payment/reading | Pemilik menangani proses di WhatsApp, pembayaran QRIS | Tidak ada status transaksi di website |
| F-05 Social | Tautan X → akun resmi | Instagram tidak ditampilkan |

## 9. User stories
| ID | Sebagai | Saya ingin | Agar | Traceability |
|---|---|---|---|---|
| US-01 | Pengunjung baru | Memahami Sunny Whispers | Mengetahui bisnis yang saya hubungi | FR-01,09 |
| US-02 | Calon pelanggan | Melihat layanan dan harga resmi | Mempertimbangkan layanan sesuai kebutuhan | FR-02 |
| US-03 | Calon pelanggan | Melihat testimoni asli | Menilai kredibilitas | FR-06 |
| US-04 | Calon pelanggan | Menghubungi WhatsApp dengan mudah | Memulai pemesanan | FR-03,08 |
| US-05 | Calon pelanggan | Mengetahui kanal reading dan pembayaran | Memahami proses yang berlaku | FR-04,05 |
| US-06 | Pelanggan kembali | Menemukan kontak resmi | Menghubungi bisnis kembali | FR-03,07,08 |
| US-07 | Pemilik | Identitas pribadi tetap tidak dipublikasikan | Menjaga anonimitas | FR-01, SEC-01 |
| US-08 | Pengunjung dengan kebutuhan aksesibilitas | Mengakses informasi dan CTA | Menggunakan website secara mandiri | NFR-01,07 |

## 10. Acceptance criteria
Kriteria berikut merupakan turunan yang dapat diuji; hasil pengujian seluruhnya belum dijalankan.

| ID | Given | When | Then |
|---|---|---|---|
| AC-01 | Build publik tersedia | Semua halaman, metadata dan aset diperiksa | Brand Sunny Whispers tampil; tidak ada nama asli, wajah atau data pribadi reader |
| AC-02 | Poster resmi telah diverifikasi | Pengunjung membuka informasi layanan | Nama paket, harga, satuan dan ketentuan yang ditampilkan sesuai poster; tidak ada placeholder produksi |
| AC-03 | CTA tersedia | CTA diaktifkan melalui tap, klik atau keyboard | Mengarah ke `https://wa.me/6287717326491` dengan nomor tepat; tidak mengklaim booking sukses |
| AC-04 | Informasi proses tersedia | Pengunjung membacanya | Reading dinyatakan berlangsung melalui WhatsApp; tidak ada reading internal |
| AC-05 | Informasi pembayaran tersedia | Pengunjung membacanya | QRIS dan konfirmasi WhatsApp dijelaskan; tidak ada checkout atau status transaksi rekaan |
| AC-06 | Daftar testimoni telah ditinjau | Konten publik diperiksa | Setiap testimoni dapat ditelusuri ke sumber asli, memiliki izin publikasi, dan bebas data pribadi yang tidak diizinkan |
| AC-07 | Kontak sosial tersedia | Tautan X diperiksa | Mengarah ke `https://x.com/sunnywhispers8`; tidak ada tautan Instagram |
| AC-08 | Website dibuka pada viewport uji | Pengunjung menavigasi dengan touch/keyboard | Layanan dan kontak dapat ditemukan; tidak ada dead-end atau overflow yang menghambat |
| AC-09 | Copy/visual deck ditampilkan | Konten dibandingkan dengan referensi | Nama deck benar dan aset tidak menyesatkan; hak penggunaan telah diperiksa |
| AC-10 | Build siap release | QA memeriksa bagian 6, 13, 14 | Kriteria wajib lulus; target usulan yang belum terpenuhi dicatat dan diputuskan sebelum release |

Jika testimoni belum mendapat izin, sembunyikan konten tersebut pada preview/produksi; pemenuhan FR-06 untuk release penuh tetap perlu diverifikasi atau pengecualian scope disetujui client.

## 11. Business rules
| ID | Aturan |
|---|---|
| BR-01 | Sunny Whispers adalah identitas publik utama; reader wajib anonim. |
| BR-02 | Deck yang digunakan Wyspell Cat Deck. |
| BR-03 | Booking dan reading ditangani pemilik melalui WhatsApp resmi. |
| BR-04 | Pembayaran menggunakan QRIS; konfirmasi melalui WhatsApp. |
| BR-05 | Harga dan layanan mengikuti poster resmi; perubahan harus dikonfirmasi. |
| BR-06 | Testimoni tidak boleh dibuat-buat; izin dan perlindungan privasi wajib. |
| BR-07 | Instagram belum tersedia dan tidak boleh direkayasa. |
| BR-08 | Website tidak menjanjikan hasil tarot, waktu respons, refund, atau ketersediaan yang belum disetujui. (DERIVED: mencegah klaim rekaan.) |
| BR-09 | Perubahan scope bisnis memerlukan konfirmasi client. |

BR-01–07 dan BR-09 berasal dari baseline. Ketentuan durasi, revisi reading, refund, jadwal dan urutan pembayaran: TBD.

## 12. Content and asset requirements
| ID | Konten/aset | Sumber | Status/tindakan |
|---|---|---|---|
| CT-01 | Nama brand | Instruksi project | Tersedia |
| CT-02 | Poster asli/identitas visual | Client | Referensi utama; file belum diperiksa di room ini |
| CT-03 | Pricelist | Poster resmi | Rincian TBD; verifikasi sebelum publikasi |
| CT-04 | 40 referensi testimoni | Client | Jumlah referensi diketahui; seleksi, isi, izin TBD |
| CT-05 | Kontak WhatsApp dan X | Instruksi project | Tersedia; uji tautan sebelum release |
| CT-06 | Copy brand, layanan, proses | Room 03/client | Final TBD; jangan mengarang klaim |
| CT-07 | Logo, ilustrasi kucing/celestial, visual deck | Poster/aset berizin | File final dan hak penggunaan TBD |
| CT-08 | Favicon, metadata dan alt text | Room 02/03/06 | DERIVED; final mengikuti aset dan copy |

Arah visual: Whimsical Celestial × Cozy Cat Tarot, watercolor, kucing, elemen celestial hangat. Palet awal lihat context. Gunakan gambar teroptimasi, alt text sesuai fungsi, dan jangan mengekspos file mentah yang mengandung data pribadi. Catat sumber, izin, versi, status sanitasi dan persetujuan setiap aset. Dummy hanya untuk preview internal, diberi label jelas.

## 13. Privacy and security requirements
| ID | Requirement | Verifikasi |
|---|---|---|
| SEC-01 | Anonimitas reader pada konten, metadata, nama file, EXIF, source dan build publik | Audit artefak publik; tinjau juga profil WhatsApp/X bersama pemilik karena kanal eksternal dapat membuka identitas |
| SEC-02 | Testimoni disetujui, data pribadi diminimalkan; redaksi nama, avatar, nomor, handle atau isi sensitif bila tidak diizinkan | Audit izin dan hasil redaksi permanen; jangan hanya overlay CSS |
| SEC-03 | Tidak mengumpulkan data booking/reading/pembayaran melalui website tanpa kebutuhan yang disetujui | Audit form, storage, request dan integrasi |
| SEC-04 | HTTPS pada produksi; tidak mengekspos secret atau kredensial | Pemeriksaan deployment dan repository/build |
| SEC-05 | Tautan eksternal aman dan tepat; gunakan noopener bila membuka tab baru | Audit link dan uji navigasi |
| SEC-06 | Dependency minimum dan konfigurasi keamanan sesuai stack; hindari tracker/embed tidak perlu | Review dependency, konfigurasi dan request pihak ketiga |

SEC-01/02 berasal dari aturan bisnis; lainnya DERIVED. Kebijakan privasi final, kebutuhan consent/cookie, yurisdiksi dan retensi data operasional TBD berdasarkan implementasi nyata. Jangan menyatakan website bebas pengumpulan data sebelum memeriksa log hosting dan pihak ketiga. Data percakapan WhatsApp berada di luar sistem website; pemilik perlu meninjau pengelolaannya. Tidak ada klaim kepatuhan hukum otomatis.

## 14. SEO and accessibility requirements
**SEO (DERIVED):** judul halaman dan deskripsi akurat, heading semantik, konten layanan dapat dibaca crawler, metadata sosial tanpa data pribadi, canonical sesuai domain final bila diperlukan, robots/sitemap sesuai arsitektur, staging tidak diindeks, produksi dapat diindeks sesuai keputusan pemilik. Structured data hanya jika faktanya tersedia; jangan membuat rating, alamat atau identitas reader fiktif. Keyword, domain dan strategi SEO final TBD. Tidak menjanjikan ranking.

**Accessibility (target PROPOSED WCAG 2.2 AA):** navigasi keyboard, fokus terlihat dan tidak tertutup, heading/landmark semantik, nama aksesibel untuk CTA, alt text informatif dan alt kosong untuk dekorasi, kontras teks normal minimal 4,5:1 dan teks besar 3:1, reflow 320 CSS px, tidak mengandalkan warna saja, target interaksi minimal 24×24 CSS px dengan pengecualian standar (utamakan 44×44 bila memungkinkan), hormati reduced motion jika animasi digunakan. Uji manual keyboard, zoom/reflow, screen reader dasar dan pemeriksaan otomatis; skor otomatis saja bukan bukti kepatuhan penuh.

## 15. MVP scope and future enhancements
MVP mencakup FR-01–09, business rules, konten resmi, dan kualitas dasar pada bagian 6, 13, 14. Prioritas desain/development: kerangka informasi dan CTA, lalu integrasi konten terverifikasi, lalu QA/release. Tidak ada tambahan fitur yang dianggap disetujui.

Future enhancements (PROPOSED, tidak masuk backlog komitmen): menambahkan tautan Instagram setelah akun resmi tersedia; memperbarui/menambah testimoni setelah izin; evaluasi optimasi konten berdasarkan feedback. Analytics, booking engine, checkout, akun dan reading otomatis bukan roadmap yang disepakati; hanya dipertimbangkan jika ada kebutuhan baru dan persetujuan scope.

## 16. Risks, assumptions, and dependencies
| ID | Risiko/dependensi | Dampak | Mitigasi | Gate |
|---|---|---|---|---|
| R-01 | Poster/harga belum dapat diperiksa | Konten harga salah | Gunakan placeholder internal, verifikasi poster | Publikasi harga |
| R-02 | Izin testimoni belum terverifikasi | Pelanggaran privasi | Register izin dan sanitasi; jangan publikasikan tanpa izin | Publikasi testimoni |
| R-03 | Identitas bocor melalui aset/metadata/profil eksternal | Anonimitas gagal | Audit build dan profil bisnis | Release |
| R-04 | WhatsApp/X tidak dapat diakses | Jalur kontak terganggu | Uji link, tampilkan nomor resmi, laporkan gangguan | QA/release |
| R-05 | Hak penggunaan ilustrasi/deck belum diketahui | Risiko hak cipta | Verifikasi izin atau gunakan aset berizin | Publikasi aset |
| R-06 | Rincian flow/fitur terdahulu tidak tersedia | Potensi ketidaksesuaian detail | Cocokkan PRD dengan artefak asli bila tersedia; jangan menambah scope | Review desain |
| R-07 | Domain/hosting/stack belum ditetapkan | Deployment tertunda | Room 05/08 menentukan pilihan sederhana | Release, bukan desain |
| R-08 | Palet awal tidak memenuhi kontras | Hambatan aksesibilitas | Uji pasangan warna dan sesuaikan token fungsional | QA |

**Asumsi kerja:** situs informasional tanpa penyimpanan data pelanggan internal cukup untuk scope saat ini; struktur konten dapat dirancang sebelum aset final; pemilik mengelola percakapan WhatsApp. Asumsi bukan keputusan teknologi final.

**Register TBD:**

| TBD | Penanggung jawab koordinasi (usulan room) | Dampak saat ini |
|---|---|---|
| T-01 Detail paket/harga/ketentuan dari poster | 03/09 | Tidak menghambat desain kerangka; wajib sebelum publikasi harga |
| T-02 Izin, seleksi, redaksi testimoni | 03/09 | Tidak menghambat development komponen; wajib sebelum publikasi terkait |
| T-03 Copy, logo, ilustrasi dan hak aset final | 02/03 | Dapat memakai placeholder internal; wajib sebelum publikasi terkait |
| T-04 IA/route/layout dan CTA copy final | 04 | Diputuskan saat desain, bukan blocker memulai desain |
| T-05 Stack, hosting, domain | 05/08 | Tidak menghambat desain; stack perlu dipilih sebelum implementasi spesifik, hosting/domain sebelum release |
| T-06 Ketentuan operasional, jadwal, refund, urutan pembayaran | 09 | Tidak menghambat situs; jangan membuat klaim yang belum disetujui |
| T-07 KPI, target audiens tervalidasi, bahasa final | 00/01/09 | Tidak menghambat baseline; validasi bila diperlukan |
| T-08 Artefak flow dan daftar fitur yang telah disetujui | 00/01 | Review kesesuaian sebelum finalisasi desain; tidak mengulang approval scope tanpa alasan |
| T-09 Kebutuhan kebijakan privasi/consent dan log hosting | 05/08/09 | Evaluasi sebelum release berdasarkan implementasi |

## 17. Definition of done
Checklist release (belum dikerjakan/diuji):

- [ ] FR-01–09 terpenuhi atau pengecualian tertulis disetujui client; AC-01–10 tercatat hasilnya.
- [ ] IA, desain responsive dan implementasi konsisten dengan baseline dan desain final.
- [ ] Pricelist cocok dengan poster; tidak ada harga, klaim atau placeholder rekaan di produksi.
- [ ] Testimoni publik autentik, berizin, disanitasi dan dapat ditelusuri secara internal.
- [ ] Tidak ada identitas pribadi reader di artefak publik; profil eksternal telah ditinjau.
- [ ] WhatsApp dan X diuji; tidak ada Instagram fiktif; reading/pembayaran tidak diimplementasikan internal.
- [ ] QA mobile/desktop, keyboard, aksesibilitas, SEO, performa, link dan keamanan selesai; hasil serta keterbatasan dicatat.
- [ ] Tidak ada defect yang menghalangi pemesanan, melanggar privasi atau menampilkan informasi bisnis salah; defect lain ditriase.
- [ ] Domain, HTTPS, konfigurasi produksi dan prosedur rollback/pemeliharaan diverifikasi.
- [ ] Konten dan hasil website ditinjau untuk release oleh pihak yang berwenang; perubahan scope disetujui client.
- [ ] Context, PRD, keputusan desain/teknis, test report dan panduan update konten disinkronkan.

## Appendix — Change control & handoff
Setiap perubahan dicatat: ID, tanggal, pemohon, requirement terdampak, alasan, dampak desain/teknis/QA, status persetujuan. Versi 1.0 mendokumentasikan baseline, bukan bukti persetujuan dokumen baru. Room 02/03 dapat berjalan paralel; room 04 menggunakan IA dan FR/AC; room 05 menentukan arsitektur; room 06 mengimplementasikan; room 07 menurunkan test case dari AC/NFR; room 08 mengelola release; room 09 menangani konfirmasi client. Tidak ada blocker untuk memulai desain konseptual berdasarkan informasi saat ini.