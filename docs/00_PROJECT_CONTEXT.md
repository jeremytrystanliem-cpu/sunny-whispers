# Sunny Whispers — Project Context

**Versi:** 1.0 | **Tanggal:** 29 Desember 2026 | **Status:** baseline terdokumentasi; dokumen belum direview client secara terpisah.

## Tujuan dan sumber kebenaran
Website resmi bisnis jasa tarot reading untuk memperkenalkan brand, menampilkan layanan, membangun kepercayaan dan mengarahkan pemesanan ke WhatsApp. Sumber baseline: instruksi project Sunny Whispers, keputusan room 00 — Project Management, dan konfirmasi pengguna pada room 01. Flow dan fitur telah disetujui client; rincian artefak flow yang tidak tersedia tidak direkonstruksi sebagai keputusan client. Detail requirement ada di [01_PRD.md](01_PRD.md).

## Keputusan bisnis (CONFIRMED)
- Identitas publik: Sunny Whispers; reader anonim, tanpa nama asli, wajah atau informasi pribadi pemilik.
- Deck: Wyspell Cat Deck.
- WhatsApp: +6287717326491; tautan `https://wa.me/6287717326491`.
- X: @sunnywhispers8; tautan `https://x.com/sunnywhispers8`.
- Instagram belum tersedia; jangan tampilkan tautan atau username fiktif.
- Booking, pelaksanaan reading dan konfirmasi pembayaran ditangani pemilik melalui WhatsApp. Pembayaran QRIS. Tidak ada reading internal.
- Pricelist mengikuti poster resmi; rincian paket/harga TBD sampai poster dapat diverifikasi.
- Terdapat 40 referensi testimoni; bukan berarti seluruhnya telah mendapat izin publikasi. Tidak boleh membuat testimoni fiktif.

## Brand dan desain
Poster asli adalah sumber utama identitas visual. Arah: Whimsical Celestial × Cozy Cat Tarot. Kucing, watercolor, celestial, hangat. Hindari template generik, gradient dan dekorasi berlebihan. Palet awal (bukan token final):

| Warna | Hex |
|---|---|
| Sunny Pink | #E278B1 |
| Cosmic Blue | #444FA4 |
| Sunshine Cream | #FFF1BE |
| Soft Peach | #F4B3A0 |
| Kitten White | #FFF5E8 |
| Warm Cocoa | #783F38 |

## Prinsip pengembangan
Mobile-first, sederhana, maintainable, cepat, aman dan accessible. Tidak menambah database, autentikasi, backend atau dependency tanpa kebutuhan yang jelas. Jangan mengubah scope bisnis tanpa konfirmasi. Stack, domain, hosting dan struktur halaman final TBD.

## Workflow room
| Room | Tanggung jawab |
|---|---|
| 00 — Project Management | Scope, keputusan, milestone, blocker |
| 01 — Product Requirements | PRD, acceptance criteria, perubahan requirement |
| 02 — Brand & Design System | Identitas visual, token, komponen |
| 03 — Assets & Content | Poster, copy, pricelist, izin testimoni |
| 04 — UI/UX Design | IA, wireframe, prototype, responsive |
| 05 — Software Architecture | Stack, struktur, keputusan teknis |
| 06 — Website Development | Implementasi |
| 07 — Testing & Quality Assurance | Test case, defect, validasi PRD |
| 08 — Deployment & Maintenance | Hosting, domain, release, pemeliharaan |
| 09 — Client Communication | Konfirmasi dan persetujuan client |

## Tata kelola
CONFIRMED = keputusan disepakati; DERIVED = turunan implementasi; TBD = belum tersedia; PROPOSED = usulan; OUT OF SCOPE = di luar MVP. Setiap perubahan scope dicatat dengan tanggal, alasan, dampak, dan persetujuan client; sinkronkan context dan PRD. Dokumen internal tidak dipublikasikan sebagai konten website.

## Status dan tindak lanjut
Desain dan development dapat dimulai berdasarkan baseline. Poster, detail harga, izin testimoni, copy final dan hak aset perlu diverifikasi sebelum konten terkait dipublikasikan. Domain/hosting diperlukan sebelum release, bukan sebelum desain. Jangan menggunakan data dummy sebagai konten produksi. Belum ada klaim bahwa website telah dibuat atau diuji.