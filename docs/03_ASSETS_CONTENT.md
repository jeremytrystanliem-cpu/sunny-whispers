# Sunny Whispers — Assets & Content

## Revisi Tentang tanpa foto kartu

Pemilik meminta tiga foto sesi dihapus dari situs. Gambar The Tower, Six of Swords dan Nine of Wands tidak lagi dikirim dalam build. Galeri kartu tidak diperlukan untuk tampilan ini. Nama Wyspell Cat Deck tetap disebut dalam pengantar.

Catatan galeri berikut bersifat historis.

## Revisi tampilan kartu dan layanan

Lima lembar referensi yang diberikan pemilik memperlihatkan Major Arcana, Cups, Pentacles, Swords dan Wands. Siluet, ilustrasi dan nama The Tower, Six of Swords dan Nine of Wands pada foto sesi sesuai dengan referensi visual. Situs memakai tiga foto tersebut. Berkas lembar asli tidak tersedia di area kerja. [Kampanye Wyspell](https://www.kickstarter.com/projects/wyspell/catarot-tarot-deck-by-wyspell) tidak dapat diakses dari jaringan ini (403). Sampel dari tiga koleksi publik bernama CATAROT berbeda dari referensi dan tidak dipakai. Sisa 75 muka kartu belum tersedia.

## Kandidat tinjauan klien · 30 Desember 2026

Pemilik mengizinkan publikasi seluruh 40 referensi dan penggunaan artwork Wyspell. Semua poster 1080 × 1350 diperiksa secara visual. 39 berkas unik berdasarkan SHA-256. T06 dan T20 identik, T14 dan T18 mengulang percakapan. Pilihan akhir berisi 25 cuplikan gambar anonim dari 25 poster. Angka ini tidak menyatakan jumlah pelanggan. Sisanya disisihkan karena duplikasi, konteks privat, transaksi, bahasa atau tidak ada pesan yang aman dan bermakna secara mandiri. Hanya piksel pesan terpilih yang disimpan dalam WebP lossless. Timestamp di tepi dibuang secara permanen. Atribut alt memberi akses ke isi pesan. Arsip asli, kontak dan bukti izin tetap di luar Git.

Poster pertama memuat foto sesi. Tiga muka kartu utuh diekstrak dengan koreksi perspektif. The Tower (88 × 146), Six of Swords (104 × 173) dan Nine of Wands (103 × 172) tampil sebagai foto sesi beresolusi kecil. Edisi cetak belum dapat dibandingkan dengan katalog Wyspell. Kartu lain di foto terpotong atau tertutup. Belum tersedia 21 Major Arcana, 14 Cups, 13 Wands, 13 Swords dan 14 Pentacles. Koneksi ke situs Wyspell, Kickstarter, Amazon dan YouTube ditolak proxy. Pencarian kode publik GitHub tidak menemukan set asli. Hero, lockup, favicon dan gambar sosial tetap memakai aset Room 06.

Untuk setiap kartu, cocokkan edisi, nama dan suit dengan sumber asli. Catat sumber publik atau ID arsip privat tanpa kredensial pada field source, ekspor ke public/deck/ sebagai WebP atau AVIF tanpa metadata pribadi dan tanpa perubahan rasio. Isi file, dimensi, alt dan featured di src/content/deck.ts. Periksa crop dan navigasi pada gambar asli sebelum rilis.

Catatan berikut merupakan riwayat dan berlaku sejauh konsisten dengan pembaruan ini.

**Versi:** 0.2 | **Tanggal:** 29 Desember 2026 | **Status:** draft internal, siap untuk wireframe konseptual; belum siap publikasi.

## 1. Assets & Content Overview
Sumber: [00_PROJECT_CONTEXT.md](00_PROJECT_CONTEXT.md) v1.0, [01_PRD.md](01_PRD.md) v1.0 (khususnya FR-01–09, AC-01–09, BR-01–09, CT-01–08, SEC-01–06), [02_BRAND_DESIGN_SYSTEM.md](02_BRAND_DESIGN_SYSTEM.md) v0.1 (§1–7, 10, 13). Tidak mengubah scope atau layout. CONFIRMED = baseline bisnis; DERIVED = turunan requirement; PROPOSED = rekomendasi/draft; TBD = belum diketahui. Status akses, izin, sanitasi dan approval dicatat terpisah.

CONFIRMED: brand Sunny Whispers, reader anonim, Wyspell Cat Deck, booking/reading via WhatsApp, QRIS dengan konfirmasi WhatsApp, X resmi, tanpa Instagram. Harga mengikuti poster; 40 referensi testimoni diketahui jumlahnya, bukan jumlah pelanggan unik atau izin publikasi.

Audit akses: ketiga dokumen tersedia dan dibaca. Inventaris file project hanya memuat tiga dokumen tersebut; pencarian Drive dengan nama Sunny Whispers tidak menghasilkan file. Ini tidak membuktikan aset tidak ada. Dua poster yang diunggah kemudian telah diperiksa secara visual; isi testimoni belum diperiksa. Tidak ada aset visual yang dibuat atau disetujui dalam pekerjaan ini.

Rencana: (1) kumpulkan sumber asli dan versi resmi; (2) ekstrak harga dan audit poster; (3) review 40 referensi dan izin; (4) validasi copy dan brief dengan client; (5) ekspor aset berizin, sanitasi dan QA; (6) serahkan paket konten ke room 04/06. Room 04 dapat memulai wireframe paralel.

## 2. Asset Inventory
| ID | Aset | Status fakta / akses | Izin dan tindakan |
|---|---|---|---|
| A01 | Poster asli brand | CONFIRMED; poster identitas diperiksa | Minta file resolusi asli dan hak adaptasi |
| A02 | Logo/wordmark | TBD | Minta master transparan/vektor; jangan anggap teks sementara logo final |
| A03 | Poster pricelist | CONFIRMED; poster harga diperiksa | Minta versi berlaku; verifikasi apakah sama dengan A01 |
| A04 | Referensi Wyspell Cat Deck | Nama CONFIRMED; visual TBD | Foto asli berizin atau izin pemegang hak; tidak wajib membuat replika |
| A05 | Karakter kucing/watercolor | Referensi karakter terlihat pada kedua poster | Hak adaptasi TBD |
| A06 | Motif celestial | Arah CONFIRMED; file TBD | Gunakan hanya bila diperlukan |
| A07 | 40 referensi testimoni | Jumlah CONFIRMED; isi dan pemetaan TBD | Register §6; izin individual |
| A08 | Ikon WhatsApp/X | Kontak CONFIRMED; file TBD | Sumber resmi dan aturan penggunaan; label teks cukup sementara |
| A09 | Favicon | PROPOSED; belum dibuat | Turunkan dari logo/karakter berizin |
| A10 | Social preview/OG | PROPOSED; belum dibuat | Turunkan dari aset final |
| A11 | Font | Fraunces + Nunito Sans PROPOSED | Verifikasi lisensi, file WOFF2 dan kecocokan poster |
| A12 | QRIS | Metode CONFIRMED; gambar QR tidak diperlukan | Jangan publikasikan QR pembayaran tanpa keputusan client |

Untuk setiap file aktual tambahkan: ID, sumber privat, versi/tanggal, format, dimensi, ukuran byte, pemilik hak, cakupan izin, status inspeksi, sanitasi, approval, lokasi ekspor, alt text. File pricelist WebP 762 × 953 px diperiksa secara programatik; poster identitas terlihat dalam chat, tetapi kedua unggahan memakai path yang sama sehingga file kedua tidak diverifikasi terpisah.

## 3. Brand Asset Analysis
Kedua poster memperlihatkan pink dominan, panel biru, cahaya cream/peach, karakter kucing putih krem bermata biru, pipi merah muda, telinga coral, tekstur watercolor dan motif jejak kaki. Tipografi judul berupa handwritten script, isi pricelist serif. Nama font dan logo master TBD. Motif bulan/bintang tidak terlihat jelas pada poster; celestial tetap arah pengembangan PROPOSED, bukan temuan poster.

Sampling frekuensi piksel file pricelist WebP 762 × 953: biru #455AB5 (warna paling sering), pink #E679B0 (warna kedua paling sering). Nilai ini bukan master brand; kompresi dan gradient dapat memengaruhi hasil. Palet DS #444FA4 dan #E278B1 masih searah secara visual. Rekomendasi: pertahankan token fungsional sementara, review perbedaan biru di room 02 dan uji ulang kontras sebelum revisi. Fraunces/Nunito Sans tetap usulan; script hanya aksen non-esensial. Prioritaskan karakter asli dan paw prints; jangan membuat maskot baru tanpa kebutuhan. Tidak mengubah DS langsung.

## 4. Service & Pricelist Content
Transkripsi poster resmi (CONFIRMED sebagai isi poster; keberlakuan dan ketentuan tambahan menunggu review client). Normalisasi k menjadi rupiah (DERIVED).

| ID | Layanan | Varian/satuan | Teks harga | IDR |
|---|---|---|---|---:|
| S01 | Yes or No (short answer) | 1 Question | 5k | 5000 |
| S02 | General Reading (clear answer) | 3 cards / 1 Question | 10k | 10000 |
| S03 | General Reading (clear answer) | 6 cards / 1 Question | 16k | 16000 |
| S04 | Love Package | 6 cards / 1 Question | 25k | 25000 |
| S05 | Reading Session | 15 minutes | 35k | 35000 |
| S06 | Reading Session | 30 minutes | 65k | 65000 |
| S07 | Career Reading | 6 cards / 1 Question | 28k | 28000 |
| S08 | Additional Cards | 1 card | 5k | 5000 |
| S09 | Additional Cards | 3 cards | 10k | 10000 |
| S10 | Additional Cards | 6 cards | 15k | 15000 |

Love Package — teks poster: “For every kind of connection — crushes, exes, lovers, situationships, and unfinished stories.” Kontak poster WA 0877-1732-6491 dan X sunnywhispers8 cocok baseline. Poster mencantumkan fast response; jangan menjanjikan SLA. TBD: aturan tambahan kartu, batas pertanyaan sesi, format reading, jadwal, refund, revisi, urutan pembayaran, keberlakuan harga. Tidak ada paket baru. Harga harus tersedia sebagai teks HTML.

## 5. Website Copywriting
Semua teks berikut PROPOSED, bahasa Indonesia sebagai default kerja; fakta kontak/proses CONFIRMED. ID konten bukan urutan section atau keputusan layout. Hindari janji hasil, urgensi palsu, klaim akurasi, respons cepat atau jaminan.

| ID / trace | Elemen | Draft copy |
|---|---|---|
| C01 / FR-01,03 | Hero headline | Sebuah ruang kecil untuk merenung lewat tarot. |
| C02 / FR-01,04 | Hero body | Kenali layanan tarot reading Sunny Whispers, dengan nuansa hangat dan sentuhan kucing yang manis. Reading dilakukan melalui WhatsApp. |
| C03 / FR-03 | CTA utama | Pesan via WhatsApp |
| C04 / FR-01 | Brand introduction | Selamat datang di Sunny Whispers. Di sini, kartu tarot menemani kamu melihat pertanyaan dan cerita dari sudut pandang lain. |
| C05 / FR-02 | Layanan | Layanan & harga — Lihat pilihan reading dan harga resmi Sunny Whispers sebelum menghubungi kami. |
| C06 / FR-09 | Deck | Sunny Whispers menggunakan Wyspell Cat Deck, dek tarot bertema kucing yang menemani sesi reading. |
| C07 / FR-03,04 | Pemesanan | Lihat pilihan layanan, lalu hubungi Sunny Whispers melalui WhatsApp untuk membicarakan pemesananmu. Reading juga dilakukan melalui WhatsApp. |
| C08 / FR-05 | Pembayaran | Pembayaran menggunakan QRIS. Konfirmasi pembayaran dilakukan melalui WhatsApp Sunny Whispers. |
| C09 / FR-06 | Testimoni | Cerita dari pelanggan Sunny Whispers — Pengalaman mereka yang telah berbagi cerita tentang sesi reading. |
| C10 / FR-03 | CTA penutup | Ada yang ingin kamu tanyakan? Hubungi Sunny Whispers melalui WhatsApp. |
| C11 / FR-01,03,07 | Footer | Sunny Whispers · Tarot reading melalui WhatsApp. WhatsApp: +62 877-1732-6491 · X: @sunnywhispers8 |

C05 dapat menggunakan transkripsi §4; C09 hanya digunakan jika ada testimoni lolos izin. C04 merupakan positioning usulan, bukan klaim hasil. C06 tidak menyatakan afiliasi dengan pembuat deck. Tidak menampilkan nama/wajah reader. CTA: https://wa.me/6287717326491 ; X: https://x.com/sunnywhispers8 . Link belum diuji. Pesan prefilled tidak ditetapkan. FAQ tidak direkomendasikan saat ini karena informasi inti sudah tercakup; bila dibutuhkan, gunakan hanya fakta resmi (kanal reading, pembayaran, cara menghubungi). Tidak membuat FAQ kebijakan yang belum diketahui.

## 6. Testimonial Register
Izin publikasi telah dikonfirmasi pemilik untuk semua sumber. LIVE berarti kutipan anonim masuk build fungsional. HOLD menunggu peninjauan sumber. Inspeksi Visual mencakup seluruh poster PNG. LIVE menandai potongan screenshot yang sudah disanitasi. HOLD berarti tidak ditampilkan.

| ID | Sumber terpetakan | Inspeksi | Kategori | Izin | Sanitasi | Publikasi |
|---|---|---|---|---|---|---|
| T-01 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-02 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-03 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-04 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-05 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-06 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-07 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-08 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-09 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-10 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-11 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-12 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-13 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-14 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-15 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-16 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-17 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-18 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-19 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-20 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-21 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-22 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-23 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-24 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-25 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-26 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-27 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-28 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-29 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-30 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-31 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-32 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-33 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-34 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-35 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-36 | PNG | Visual | Tidak dipilih | Ya | — | HOLD |
| T-37 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-38 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-39 | PNG | Visual | Anonim | Ya | Ya | LIVE |
| T-40 | PNG | Visual | Anonim | Ya | Ya | LIVE |

Prosedur: petakan ID ke sumber privat dan cek duplikasi; baca konteks lengkap; kategorikan hanya berdasarkan isi aktual (usulan kategori: komunikasi, pengalaman reading, kejelasan penyampaian, pengalaman pemesanan, lainnya); jangan menyimpulkan akurasi tarot dari testimoni. Pilih kutipan relevan, beragam, dapat dipahami tanpa konteks sensitif dan tidak menyesatkan. Simpan teks asli di ruang privat, usulkan redaksi minimal, minta izin atas versi final, kanal website, atribusi dan cakupan penggunaan. Jangan mengubah makna, membuat komposit atau mengarang nama/avatar/rating. Catat bukti izin, tanggal, versi kutipan, status penarikan, reviewer dan ID ekspor di register privat. Jika izin ditarik, hapus versi publik dan perbarui cache/build. Utamakan teks HTML; screenshot hanya jika perlu, redaksi permanen nama, avatar, handle, nomor, waktu/isi sensitif dan metadata; sediakan ekuivalen teks yang disetujui. Jangan memasukkan tautan sumber privat ke build publik. Jumlah tampil diputuskan room 04 setelah seleksi; tidak ada kuota fiktif.

## 7. Illustration & Visual Asset Brief
Semua ukuran/komposisi PROPOSED; bukan layout final. Gunakan aset asli dahulu, buat baru hanya jika ada kebutuhan desain dan izin.

| ID | Fungsi dan komposisi | Rasio / master usulan | Ekspor / alt text | Hak |
|---|---|---|---|---|
| V01 | Ilustrasi utama: satu kucing, motif bulan/bintang ringan, ruang negatif, watercolor lembut | 4:3, 1600×1200; crop mobile ditinjau | WebP/AVIF; alt kosong bila dekoratif | Izin adaptasi poster atau karya baru berizin |
| V02 | Visual deck opsional: foto deck nyata, latar cream, tanpa data pribadi | 4:3, 1200×900 | WebP; alt “Wyspell Cat Deck” bila benar terlihat | Hak foto dan artwork deck diperiksa |
| V03 | Motif bintang/bulan opsional, sederhana dan tidak mengganggu teks | 1:1, 512×512 | SVG terpercaya atau WebP transparan; alt kosong | Karya berizin |
| V04 | Wordmark resmi, proporsi asli | Rasio asli; master vektor bila ada | SVG/PNG; alt “Sunny Whispers” bila tidak ada label teks | Izin logo |
| V05 | Favicon dari simbol brand yang terbaca kecil | 1:1, master 512×512 | SVG/PNG 32×32, ICO bila perlu | Izin logo/karakter |
| V06 | Social preview, brand dan visual final, tanpa testimoni privat | 1200×630 | JPEG/WebP sesuai dukungan platform; og:image:alt deskriptif | Izin penggunaan sosial |
| V07 | Ikon kontak, outline konsisten atau simbol resmi | 24×24 CSS px | SVG; aria-hidden jika label teks tersedia | Pedoman merek/lisensi |

Character sheet setelah poster: referensi pose, siluet, proporsi, palet bulu, mata, tekstur, ekspresi dan contoh crop. Jangan membuat karakter berbeda-beda atau avatar reader. Hindari glossy 3D, neon, clipart campuran, replika kartu deck dan dekorasi berlebihan. Jangan menaruh teks penting pada ilustrasi. Room 04 menentukan kebutuhan final dan safe area; room 03 memeriksa hak sebelum produksi.

## 8. Asset Folder Structure
PROPOSED, stack-agnostic; sumber privat di luar repository publik dan direktori deploy.

```text
private-asset-vault/  # akses terbatas, tidak ikut build/repo publik
  originals/{brand,pricelist,deck,testimonials}/
  permissions/
  working/
  register/
website/
  assets/{brand,illustrations,deck,icons,fonts,social,testimonials}/
  content/  # hanya data/copy yang disetujui
```

Folder dibuat hanya bila dipakai. Room 05 menentukan lokasi teknis final. Jangan memasukkan file asli privat ke git, bahkan jika kemudian dihapus.

## 9. File Naming Convention
PROPOSED: `sw-<category>-<subject>-vNN[-<width>w].ext`, lowercase kebab-case, tanpa nama pribadi, nomor pelanggan atau tanggal percakapan. Contoh nama rencana (bukan file tersedia): `sw-brand-wordmark-v01.svg`, `sw-illustration-cat-v01-800w.webp`, `sw-testimonial-t-01-v01.webp`. ID tetap, versi naik ketika konten berubah; mapping sumber disimpan privat. Build dapat menambahkan content hash sesuai stack.

## 10. Asset Optimization Guidelines
PROPOSED budget awal, bukan SLA: hero mobile ≤150 KB, desktop ≤250 KB; deck ≤150 KB; motif ≤30 KB; logo SVG ≤30 KB; social preview ≤300 KB; screenshot testimoni ≤100 KB bila digunakan. Sesuaikan dengan kualitas dan hasil QA; tidak mengorbankan keterbacaan. Ekspor hero 480/800/1200/1600w bila diperlukan; gunakan srcset/sizes, dimensi intrinsik, crop sesuai viewport. WebP/AVIF dengan fallback sesuai dukungan; PNG bila perlu lossless/transparansi; SVG terpercaya tanpa script, external reference atau metadata privat. Gunakan sRGB, strip EXIF/GPS/XMP/IPTC dan metadata identitas, periksa nama file serta piksel. Lazy-load gambar nonkritis, jangan lazy-load LCP. Font WOFF2 berizin, hanya weight/subset yang dipakai, font-display swap. Uji kualitas di 320–1440px, jaringan lambat dan browser target; ukur LCP/CLS/INP sesuai PRD. Budget final room 05/07.

Alt text mengikuti fungsi: logo tanpa teks pendamping = Sunny Whispers; dekorasi = alt kosong; foto deck = deskripsi yang sesuai foto; pricelist bila poster ditampilkan = ringkasan dan teks HTML lengkap; testimoni screenshot = ekuivalen teks yang telah disetujui tanpa pengulangan screen reader. Ikon kontak dengan label teks tidak perlu nama ganda. Alt final diperiksa setelah gambar tersedia.

## 11. SEO Content
PROPOSED title: `Sunny Whispers | Tarot Reading via WhatsApp`

PROPOSED meta description: `Kenali Sunny Whispers, layanan tarot reading dengan Wyspell Cat Deck. Lihat informasi layanan dan harga resmi, lalu hubungi kami melalui WhatsApp.`

Gunakan setelah keberlakuan harga dikonfirmasi. OG title/description dapat memakai versi yang sama; OG image V06 setelah izin. Bahasa halaman id bila copy Indonesia disetujui. Heading semantik, harga dalam HTML, tautan deskriptif. Domain/canonical, robots/sitemap dan indeksasi mengikuti room 05/08; staging tidak diindeks. Jangan membuat rating schema, alamat, nama reader atau klaim ranking. Keyword research belum dilakukan; tidak ada janji hasil SEO.

## 12. Privacy & Asset Licensing
Gate publikasi: hak penggunaan dan adaptasi aset, kanal website/sosial, atribusi, batas waktu, bukti izin, dan versi final dicatat. Akses Drive atau kepemilikan deck bukan bukti lisensi artwork. Font dan ikon juga diperiksa. Jangan mengambil gambar acak dari internet. Audit nama/wajah reader, data pelanggan, metadata, source map, SVG, screenshot, profil WhatsApp/X dan build publik. Redaksi permanen, bukan overlay CSS. Simpan sumber dan bukti izin privat dengan akses minimum. Jangan mengklaim kepatuhan hukum atau bebas pengumpulan data; kebijakan privasi/retensi dan log hosting TBD bersama room 05/08/09. Tidak ada perubahan sharing file dilakukan.

## 13. Missing Assets & Content
| Prioritas | Gap | Dampak / owner koordinasi usulan |
|---|---|---|
| P0 | Konfirmasi keberlakuan harga dan hak adaptasi dua poster | Finalisasi identitas dan harga / 03,09,02 |
| P0 | 40 sumber testimoni dan bukti izin | FR-06 dan publikasi / 03,09 |
| P0 | Hak logo, ilustrasi, deck yang dipakai | Publikasi aset / 03,09 |
| P1 | Copy final dan bahasa publik | Finalisasi desain / 03,04,09 |
| P1 | Ketentuan layanan resmi yang relevan | Kelengkapan harga/proses / 09 |
| P1 | Logo master, karakter, font final | High-fidelity / 02,03 |
| P2 | Favicon, OG, motif opsional | Polish/release / 03,04,06 |

## 14. Client Confirmation Checklist
- [ ] Konfirmasi dua poster yang diterima merupakan versi berlaku; file master terpisah tidak tersedia menurut pengguna.
- [ ] Konfirmasi seluruh nama layanan, harga, satuan, promo dan catatan resmi hasil transkripsi.
- [ ] Kirim folder/daftar lengkap 40 referensi; apakah ada duplikat dan izin publikasi website per kutipan?
- [ ] Setujui versi redaksi dan atribusi anonim setiap testimoni yang dipilih.
- [ ] Siapa pemegang hak logo, poster, ilustrasi dan foto deck? Apakah boleh digunakan/adaptasi di website dan social preview?
- [ ] Apakah ada logo master dan font asli? Apakah bahasa Indonesia dan sapaan “kamu” sesuai?
- [ ] Konfirmasi ketentuan operasional yang memang perlu dipublikasikan: cakupan, jadwal, durasi, pembayaran, pembatalan/refund jika berlaku.
- [ ] Review copy, profil eksternal untuk anonimitas, dan kontak resmi; tidak perlu membuka ulang scope yang telah disetujui.

## 15. Content Readiness Checklist
- [x] Tiga dokumen baseline dipelajari.
- [x] Inventaris awal, draft copy, brief, register 40 slot dan handoff disusun.
- [x] Dua poster diperiksa secara visual.
- [ ] Review perubahan design system oleh room 02.
- [x] Harga poster ditranskripsi.
- [ ] Keberlakuan harga dan ketentuan dikonfirmasi.
- [ ] 40 referensi dipetakan, diperiksa, dikategorikan dan diseleksi.
- [ ] Izin publikasi, sanitasi dan hak aset diverifikasi.
- [ ] Copy/SEO final disetujui; tautan diuji.
- [ ] Ekspor aset, alt text, metadata dan QA selesai.

## 16. Definition of Done
Room 03 selesai ketika konten wajib FR-01–09 dapat ditelusuri ke sumber, harga cocok poster, testimoni autentik berizin dan disanitasi, aset final berizin serta teroptimasi, copy/SEO disetujui, register lengkap, kontak diuji, tidak ada identitas privat atau placeholder produksi, dan handoff final diterima room 04/06. Jika FR-06 belum terpenuhi, sembunyikan testimoni tanpa izin dan minta pengecualian scope tertulis sebelum release penuh sesuai PRD. Status saat ini: belum memenuhi DoD; tidak ada klaim website telah dibuat atau diuji.

## 17. Handoff to UI/UX Design
Room 04 dapat memakai C01–C11 sebagai draft, DS v0.1 sebagai token usulan, IA konseptual PRD §7, serta FR/AC sebagai kriteria desain. Gunakan harga transkripsi §4 untuk desain internal dan placeholder “Testimoni menunggu izin” tanpa kutipan rekaan. Gunakan frame ilustrasi netral, bukan logo final palsu. Tentukan layout, urutan section, navigasi, jumlah testimoni dan kebutuhan visual di room 04; jangan menambah fitur. Pastikan CTA WhatsApp jelas, harga mudah dipindai, teks tidak bergantung pada gambar, dan mobile-first/aksesibilitas sesuai DS.

Gate: wireframe konseptual dapat dimulai; high-fidelity dapat dikembangkan dari dua poster dan transkripsi; finalisasi menunggu hak aset, konfirmasi harga dan copy; development komponen dapat berjalan setelah desain/arsitektur siap, integrasi konten menunggu verifikasi; release tertahan oleh harga, izin testimoni, hak aset dan approval. Room 02 meninjau temuan poster; room 09 mengumpulkan konfirmasi; room 06 hanya mengintegrasikan aset publik yang lolos; room 07 menguji AC-01–09 dan privasi.

### Decision log
| ID | Keputusan / asumsi | Status |
|---|---|---|
| ACNT-01 | Satu dokumen utama; tidak memecah register kosong menjadi dokumen terpisah | PROPOSED |
| ACNT-02 | Bahasa Indonesia, sapaan kamu, copy reflektif | PROPOSED |
| ACNT-03 | Ukuran aset, budget, naming dan folder | PROPOSED |
| ACNT-04 | 40 slot internal tanpa pemetaan sumber | DERIVED dari jumlah referensi; pemetaan TBD |
| ACNT-05 | Tidak membuat FAQ, QR publik, atau aset tambahan tanpa kebutuhan | DERIVED/PROPOSED sesuai PRD |
| ACNT-06 | Historis v0.1: poster belum tersedia; v0.2 dua poster diperiksa, testimoni belum diperiksa | TBD sumber; blocker verifikasi |

Riwayat v0.1: baseline konten dan rencana aset, belum ada perubahan PRD/DS, belum ada approval client atau pengujian build.

Riwayat v0.2: dua poster diterima; transkripsi 10 harga, audit visual dan sampling pricelist, handoff diperbarui. Tidak ada perubahan PRD/DS atau aset baru. Hak adaptasi, izin testimoni, harga berlaku dan approval tetap TBD.