---
name: ux-transfer-recovery
description: Panduan UX lengkap untuk fitur Informasi Kendala dan Pemulihan Transfer pada prototipe dompet digital (konsep DANA). Gunakan saat merancang, mengimplementasikan, mengulas, atau menguji halaman hasil transaksi, informasi kendala, riwayat, detail transaksi, bantuan, dan aturan coba-kembali.
---

# UX Skill – Informasi Kendala & Pemulihan Transfer

Skill ini adalah sumber kebenaran UX untuk repositori ini. Ia menerjemahkan PRD (`/README.md`) menjadi
spesifikasi UX, design system, spesifikasi interaksi, panduan teks, dan kriteria penerimaan yang dapat diuji.

> Prototipe ini adalah simulasi konsep UX. Bukan produk resmi DANA. Jangan menyiratkan sebaliknya di UI, kode, maupun dokumen.

## Kapan memakai skill ini

- Menambah atau mengubah halaman/komponen di `apps/web`.
- Menulis atau meninjau teks pesan kendala, panduan, dan label tombol.
- Memutuskan apakah suatu tombol boleh tampil pada suatu status transaksi.
- Menulis atau menjalankan pengujian terhadap kriteria penerimaan.

## Urutan membaca

1. `README.md` (PRD) – kebutuhan, aturan bisnis, ruang lingkup. **Sumber utama.**
2. `references/UX-SPEC.md` – pengguna, alur, struktur informasi, spesifikasi per halaman.
3. `references/INTERACTION-SPEC.md` – mesin status, gating tombol, validasi, umpan balik, fokus.
4. `references/DESIGN-SYSTEM.md` – token, tipografi, komponen, status, responsif, aksesibilitas.
5. `references/CONTENT-GUIDELINES.md` – nada bahasa dan templat pesan per status.
6. `references/ACCEPTANCE-CRITERIA.md` – kriteria Pass/Fail, status pengujian, bukti.
7. `references/UX-REVIEW-CHECKLIST.md` – daftar periksa sebelum menyatakan pekerjaan selesai.

## Aturan tak boleh dilanggar (ringkasan PRD §7)

| # | Aturan | Konsekuensi di UI |
|---|---|---|
| R1 | Hanya tiga status: **Berhasil, Gagal, Sedang Diproses** | Tidak ada status keempat (mis. "Tertunda", "Error") |
| R2 | Timeout/respons belum diterima **bukan** Gagal | Tampilkan Sedang Diproses + penjelasan netral |
| R3 | Sedang Diproses **tidak** boleh menawarkan transfer ulang | Hanya "Periksa Status"; tidak ada "Coba Kembali" |
| R4 | Status tidak pasti → arahkan periksa status dulu | Panduan langkah 1 = periksa status |
| R5 | "Coba Kembali" hanya bila Gagal **pasti** dan **aman diulang** (dan belum diulang) | Gating oleh `canRetry()` di `domain/rules.ts` |
| R6 | Penyebab hanya tampil bila ada bukti data | Tampilkan sumber data; selain itu "Penyebab belum dapat dipastikan." |
| R7 | Status konsisten di hasil, detail, riwayat | Satu sumber data (store); tidak ada salinan status lokal |
| R8 | Bantuan selalu terjangkau dari kendala | Tombol "Pusat Bantuan" pada hasil, kendala, detail |

## Alur kerja saat mengubah UI

1. Temukan kebutuhan di PRD (FR/NFR/BR). Tidak ada di PRD → catat sebagai usulan di `docs/DECISIONS.md`, jangan langsung dibangun.
2. Cek spesifikasi halaman di `UX-SPEC.md` dan matriks gating di `INTERACTION-SPEC.md`.
3. Pakai komponen/token yang ada (`DESIGN-SYSTEM.md`). Jangan membuat nilai visual acak.
4. Tulis teks sesuai `CONTENT-GUIDELINES.md`.
5. Tulis/ubah logika di `apps/web/src/domain` (bukan di komponen) dan tambahkan tes.
6. Jalankan `npm run check` lalu `UX-REVIEW-CHECKLIST.md`.
7. Perbarui status di `ACCEPTANCE-CRITERIA.md` **hanya** dengan bukti, dan catat di `CHANGELOG.md`.

## Larangan

- Mengarang penyebab teknis (jaringan pengguna, server, bank) tanpa bukti data sistem.
- Menampilkan tombol dekoratif tanpa fungsi.
- Mengandalkan warna saja untuk membedakan status (wajib ikon + teks).
- Menyimpan PIN, kredensial, atau data sensitif; menampilkan nomor rekening penuh.
- Menyatakan Pass tanpa bukti pengujian.
