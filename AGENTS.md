# AGENTS.md

Instruksi untuk AI coding agent (Claude Code, Codex, Cursor, dll.) yang bekerja di repositori ini.

> Proyek ini adalah **prototipe konsep untuk simulasi UX, bukan produk resmi DANA**. Semua data dummy. Jangan menambahkan logo, merek, atau klaim yang menyiratkan keresmian.

## 1. Dokumen wajib dibaca sebelum bekerja

1. `README.md` — **PRD**; sumber utama kebutuhan (FR, NFR, aturan bisnis §7).
2. `.agent/skills/ux-transfer-recovery/SKILL.md` lalu `references/` yang relevan:
   UX-SPEC, INTERACTION-SPEC, DESIGN-SYSTEM, CONTENT-GUIDELINES, ACCEPTANCE-CRITERIA, UX-REVIEW-CHECKLIST.
3. `docs/DECISIONS.md` — keputusan, asumsi, dan bagian PRD yang sengaja belum diimplementasikan.
4. `CHANGELOG.md` — riwayat perubahan.

Bila dokumen bertentangan: PRD > UX Skill > DECISIONS > kode. Jangan menebak; catat sebagai asumsi di `docs/DECISIONS.md`.

## 2. Prinsip

- **PRD adalah sumber kebenaran.** Jangan menambah fitur di luar PRD; usulan baru dicatat, bukan dibangun.
- **Aturan bisnis ditegakkan di domain, bukan di UI.** UI hanya membaca fungsi di `src/domain/rules.ts`.
- **Jangan mengarang penyebab.** Penyebab tampil hanya bila ada bukti; selain itu "Penyebab belum dapat dipastikan."
- **Status konsisten** di semua halaman: hanya `Berhasil`, `Gagal`, `Sedang Diproses`.
- **Aksesibilitas bawaan:** status = ikon + teks + warna; kontras ≥ 4,5:1; target sentuh ≥ 44px; fokus terlihat.
- **Bahasa Indonesia** untuk semua teks antarmuka dan dokumen; ikuti CONTENT-GUIDELINES.
- **Keamanan:** tidak ada secret, data nyata, atau PIN tersimpan; nomor rekening selalu disamarkan.

## 3. Aturan bisnis yang tidak boleh dilanggar (PRD §7)

| Aturan | Implementasi |
|---|---|
| Hanya 3 status | `TxStatus` di `domain/types.ts` |
| Timeout ≠ Gagal | timeout → `Sedang Diproses` |
| Sedang Diproses tidak pernah menawarkan Coba Kembali | `canRetry` |
| Coba Kembali hanya bila Gagal + aman diulang + belum diulang | `canRetry` |
| Penyebab hanya bila ada bukti | `causeView` |
| Cegah transaksi ganda | `busyRef` di `state/flow.tsx`, `retriedBy` |
| Status konsisten di semua halaman | satu sumber data di `state/appData.tsx` |

Mengubah aturan ini wajib: ubah PRD lebih dulu (atau minta persetujuan pemilik), perbarui tes, catat di CHANGELOG.

## 4. Arsitektur `apps/web`

```text
src/
  domain/      # tipe, aturan, validasi, format (fungsi murni, tanpa React)
  services/    # simulasi transfer, seed data (asinkron dummy)
  state/       # reducer, persistensi localStorage, navigasi, alur
  components/  # ui/ layout/ transactions/ (presentational)
  pages/       # satu file per layar
  styles/      # tokens.css (design tokens), app.css
  test/        # setup, helper, fixture, tes alur
e2e/           # skrip Playwright dan axe-core
```

Aturan: domain tidak mengimpor React; komponen tidak berisi logika aturan bisnis; warna/spasi memakai token, bukan nilai mentah.

## 5. Alur kerja

1. **Pahami:** baca dokumen §1 dan telusuri FR/BR yang terkait.
2. **Rencanakan:** tuliskan perubahan dan dampak ke aturan bisnis; tandai asumsi.
3. **Tes dulu** untuk logika domain (TDD), lalu implementasi.
4. **Implementasi** kecil dan terfokus; jangan refactor di luar lingkup.
5. **Verifikasi:** `npm run check` (typecheck + tes + build). Untuk perubahan UI jalankan juga e2e/axe (`npm run e2e -w apps/web`, `npm run a11y -w apps/web`) bila tersedia.
6. **Dokumentasi:** perbarui CHANGELOG (Unreleased), ACCEPTANCE-CRITERIA, DECISIONS bila relevan.

## 6. Pengujian

- Setiap aturan bisnis punya tes di `domain/*.test.ts`; alur UI di `test/flow.test.tsx`.
- Gunakan selector berbasis role/label, bukan teks yang bisa ambigu.
- Status bukti uji memakai: **Pass / Fail / Blocked / Not Tested**. Jangan menandai Pass tanpa bukti yang dijalankan; yang belum dijalankan ditulis Not Tested.
- Jangan menghapus atau melemahkan tes agar lulus.

## 7. Kontrol lingkup

- Di luar lingkup: backend nyata, pembayaran sungguhan, autentikasi, integrasi DANA, multi-bahasa.
- Jangan menambah dependensi tanpa alasan; catat di DECISIONS bila ditambah. Pertahankan `npm audit` bersih.
- Jangan commit `node_modules`, `dist`, `.env`, atau secret.
- Commit memakai pesan ringkas (Conventional Commits disarankan: `feat:`, `fix:`, `docs:`, `test:`, `chore:`).

## 8. Laporan penyelesaian

Setiap tugas diakhiri laporan singkat:

1. Apa yang berubah (file utama).
2. Aturan bisnis/FR yang tersentuh.
3. Hasil verifikasi (perintah dan hasilnya; jujur bila ada yang tidak dijalankan).
4. Asumsi baru, risiko, dan hal yang belum diuji.

## 9. Instruksi akhir

Utamakan kejelasan bagi pengguna yang sedang cemas karena transfernya bermasalah: tampilkan status yang jujur, langkah berikutnya yang aman, dan jangan pernah mendorong tindakan yang dapat menggandakan transaksi.
