# Perbandingan: PRD Only vs PRD + UX Skill

**Proyek:** Perbaikan Informasi dan Pemulihan Kendala Transfer (prototipe konsep DANA, bukan produk resmi)
**Mata kuliah:** Rekayasa Interaksi · **Pengujian:** 17 Desember 2026

| | PRD Only | PRD + UX Skill |
|---|---|---|
| Repositori | `govin10/PRD-Only` | `govin10/PRD-Skill` |
| Masukan AI | PRD saja | PRD + UX Skill + `AGENTS.md` |

Teknologi dan PRD sama (Vite, React, TypeScript strict, Vitest, GitHub Pages + Docker). Semua angka di bawah dijalankan ulang dari kedua repositori, bukan diambil dari klaim README.

## 1. Hasil

| Aspek | PRD Only | PRD + Skill |
|---|---|---|
| Typecheck, build, `npm audit` | Lolos, 0 kerentanan | Lolos, 0 kerentanan |
| Tes Vitest | 25 lulus | 47 lulus |
| Tes browser | 5 lulus (Playwright, ikut di workflow deploy) | Semua PASS (skrip Python, tidak di CI) |
| Aksesibilitas axe-core (WCAG 2.1 A/AA) | 0 pelanggaran (8 layar) | 0 pelanggaran (9 layar) |
| Aturan bisnis PRD (status, timeout, coba kembali, anti-ganda, persistensi) | Semua diterapkan | Semua diterapkan |
| Kriteria penerimaan | Tidak ada | 39: 35 Pass, 0 Fail, 4 Not Tested |
| Tangkapan layar di repo | Tidak ada | 15 |
| Dokumen keputusan | `KEPUTUSAN.md` (15 butir) | `DECISIONS.md` |
| Kode `src` | ±1.185 baris | ±1.967 baris |
| Bundel gzip (JS / CSS) | 75 kB / 1,2 kB | 80 kB / 3,4 kB |

## 2. Perbedaan Utama

**Lebih kuat di PRD + Skill**
- Kriteria penerimaan dengan status dan bukti per butir, sehingga mudah diverifikasi.
- Tes hampir dua kali lipat, termasuk validasi input.
- Bukti visual tersimpan di repo; pada PRD Only tangkapan layar tidak di-commit.
- Enam dokumen panduan UX (spesifikasi, design system, interaksi, teks, kriteria, checklist).
- Pemeriksaan responsif lebih luas (mobile, tablet, desktop).

**Lebih kuat di PRD Only**
- Lebih ringkas, mudah dibaca dan diaudit.
- Tes browser menyatu di workflow deploy, jadi build gagal bila skenario gagal.
- Dokumen keputusan padat dan menunjuk dasar PRD.

**Tidak berbeda:** kebenaran logika, aksesibilitas otomatis, keamanan dependensi, kelengkapan deployment.

## 3. Kesimpulan

Skill meningkatkan **bukti dan keterlacakan**, bukan kebenaran fungsional: PRD yang rinci sudah cukup untuk logika yang benar. Untuk proyek yang akan diuji pengguna, direvisi, atau dikerjakan banyak pihak, PRD + Skill lebih unggul. Untuk prototipe kecil sekali jalan, PRD Only sudah memadai, dengan biaya perawatan lebih rendah.

```
