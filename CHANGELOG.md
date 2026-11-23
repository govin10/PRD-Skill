# Changelog

Semua perubahan penting pada proyek ini dicatat di sini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan proyek menggunakan [Semantic Versioning](https://semver.org/lang/id/).
Perubahan yang menyentuh kebutuhan produk harus merujuk ID di PRD (FR/NFR/BR) atau `docs/DECISIONS.md`.

## [Unreleased]

### Added
- (kosong)

## [0.1.0] - 2026-11-23

Rilis awal repositori: prototipe web interaktif beserta dokumentasi UX dan deployment.

### Added
- **PRD** sebagai `README.md` (v1.0 Draft) dengan panduan repositori.
- **Prototipe web** (`apps/web`; Vite 7, React 19, TypeScript strict) mencakup halaman Beranda, Transfer, Konfirmasi, PIN (simulasi), Hasil Transaksi, Informasi Kendala, Detail Transaksi, Riwayat (filter status), Pusat Bantuan, dan Layanan Pelanggan (simulasi) — FR-01 s.d. FR-07.
- **Empat skenario uji** lewat panel pengujian: Berhasil; Gagal (penyebab terverifikasi, aman diulang); Gagal (penyebab belum dapat dipastikan); Sedang Diproses (timeout). Plus pilihan hasil "Periksa Status".
- **Aturan bisnis PRD §7** diimplementasikan di `src/domain/rules.ts`: tiga status, timeout ≠ Gagal, Coba Kembali hanya bila Gagal pasti dan aman diulang, penyebab hanya bila ada bukti, status konsisten di seluruh halaman.
- **Pencegahan transaksi ganda:** guard kirim ganda, transaksi lama ditandai `retriedBy` setelah Coba Kembali.
- **Validasi form** transfer (bank, rekening 10–16 digit, nominal minimal dan batas saldo) dengan pesan inline dan fokus ke field bermasalah.
- **Persistensi** data dummy lewat `localStorage` (terversi) dan tombol Reset data dummy.
- **UX Skill** `.agent/skills/ux-transfer-recovery/`: SKILL, UX-SPEC, INTERACTION-SPEC, DESIGN-SYSTEM, CONTENT-GUIDELINES, ACCEPTANCE-CRITERIA, UX-REVIEW-CHECKLIST.
- **AGENTS.md** (instruksi AI agent) dan `docs/DECISIONS.md` (keputusan, asumsi, bagian PRD yang belum diimplementasikan).
- **Pengujian:** 47 tes Vitest (aturan domain, layanan, reducer, persistensi, alur UI), skrip Playwright dan axe-core di `apps/web/e2e`.
- **Deployment:** workflow GitHub Actions `ci.yml` dan `deploy-web.yml` (GitHub Pages), `Dockerfile` + `nginx.conf`, `docs/DEPLOYMENT.md`.

### Changed
- Warna aksi tombol utama dari `#118eea` ke `#0a64b8` agar kontras teks putih ≥ 4,5:1 (temuan axe-core; D-008).
- Vite dikunci ke 7.x agar selaras dengan Vitest 5 (D-010).

### Fixed
- Panduan pada transaksi yang sudah dicoba ulang tidak lagi menyuruh mengetuk Coba Kembali setelah tombolnya disembunyikan.
- Toast tidak lagi menghalangi klik pada tombol di bawahnya (`pointer-events: none`).

### Security
- Nomor rekening selalu disamarkan; PIN simulasi tidak disimpan; tidak ada secret di repositori; `npm audit` 0 kerentanan.

### Known issues
- Belum diuji: usability dengan peserta (AC-10), pembaca layar dan navigasi keyboard penuh (AC-N06b), performa (AC-N03).
- Workflow GitHub Actions dan Docker image belum dijalankan di lingkungan sebenarnya.
- Refresh halaman selalu kembali ke Beranda (router tanpa URL; D-002).

## [0.0.1] - 2026-11-23

### Added
- Prototipe awal berupa satu file HTML tanpa build (basis sebelum dipindah ke `apps/web`).

[Unreleased]: https://github.com/OWNER/REPO/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/OWNER/REPO/releases/tag/v0.1.0
[0.0.1]: https://github.com/OWNER/REPO/releases/tag/v0.0.1
