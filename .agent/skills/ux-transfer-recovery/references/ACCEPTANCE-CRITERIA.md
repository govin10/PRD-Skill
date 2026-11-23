# ACCEPTANCE-CRITERIA

Dasar pengujian. Status: **Pass · Fail · Blocked · Not Tested**. Pass hanya dengan bukti.
Prioritas: **M** = Must Have, **S** = Should Have.

Tanggal pengujian terakhir: **2026-11-23** · Build: `apps/web` v0.1.0 · Lingkungan: Node 22, Chrome (Playwright), jsdom.

## Cara bukti dihasilkan

| Kode bukti | Perintah / lokasi | Cakupan |
|---|---|---|
| **UT** | `npm test` → `apps/web/src/**/*.test.ts(x)` (47 tes, Vitest) | Aturan domain, layanan, reducer, persistensi, alur UI (Testing Library) |
| **E2E** | `apps/web/e2e/e2e.py` (Playwright, build produksi) | Overflow di 4 viewport, alur gagal/diproses, reload |
| **A11Y** | `apps/web/e2e/axe.py` (axe-core, WCAG 2.0/2.1 A–AA) | 9 tampilan; **0 pelanggaran** |
| **VIS** | `docs/evidence/screenshots/` (13 halaman @390 px + 2 viewport) | Inspeksi visual terhadap UX-SPEC |

## A. Kriteria penerimaan PRD §13

| ID | Kriteria | P | Status | Bukti |
|---|---|:-:|:-:|---|
| AC-01 | Pengguna dapat membedakan Berhasil, Gagal, Sedang Diproses | M | Pass | UT `Skenario 1/2/3`; VIS 05–09 |
| AC-02 | Pesan kendala berdasar informasi tersedia, tidak mengarang penyebab | M | Pass | UT `rules.test › penyebab kendala`; UT `failed_unknown`; VIS 07–08 |
| AC-03 | Panduan tindakan dapat ditemukan dari halaman informasi kendala | M | Pass | UT `rules.test › FR-03`; VIS 08 |
| AC-04 | Panduan tidak bertentangan dengan status | M | Pass | UT `guidanceFor` (processing/failed aman/tidak aman/sudah diulang/success) |
| AC-05 | Detail transaksi dapat dibuka dari hasil atau informasi kendala | M | Pass | UT `Skenario 1 › Detail`, `dua kali › Lihat informasi kendala`; VIS 10 |
| AC-06 | Riwayat transaksi dapat ditemukan | M | Pass | UT `Konsistensi & persistensi`; VIS 11 |
| AC-07 | Coba kembali tidak tampil langsung saat Sedang Diproses/belum pasti | M | Pass | UT `rules.test`, `Skenario 3`; E2E `processing: tidak ada Coba Kembali` |
| AC-08 | Pengguna dapat menemukan akses pusat bantuan | M | Pass | UT `Bantuan & konsistensi`; VIS 12–13 |
| AC-09 | Status konsisten di halaman hasil dan riwayat | M | Pass | UT `status … konsisten setelah Periksa Status` |
| AC-10 | Pengujian usability: peserta memahami status dan memilih tindakan sesuai skenario | M | **Not Tested** | Memerlukan peserta nyata (PRD §4.2). Belum dilakukan. |

## B. Functional requirements

| ID | Kebutuhan | P | Status | Bukti |
|---|---|:-:|:-:|---|
| AC-F01 | FR-01 Status transaksi (3 status; tidak menyatakan berhasil/gagal bila belum pasti) | M | Pass | UT `initialStatusFor`, `buildTransaction`, `applyStatusCheck` |
| AC-F02 | FR-02 Informasi kendala berdasarkan data; netral bila penyebab tak diketahui | M | Pass | UT `causeView`; VIS 06–09 |
| AC-F03 | FR-03 Panduan sesuai status/kondisi | M | Pass | UT `guidanceFor` |
| AC-F04 | FR-04 Detail transaksi (rekening tersamar, nominal, waktu, ID/ref, status, kendala) | M | Pass | UT `Skenario 1`; VIS 10 |
| AC-F05 | FR-05 Akses riwayat → pilih transaksi → detail & status konsisten | M | Pass | UT `dua kali` (Riwayat → detail → kendala), `filter Riwayat` |
| AC-F06 | FR-06 Coba kembali hanya bila Gagal pasti & aman; data ditampilkan ulang; cegah ganda | M | Pass | UT `Coba Kembali tersedia…`, `tidak dapat dilakukan dua kali`, `dataReducer › percobaan ulang` |
| AC-F07 | FR-07 Akses pusat bantuan dari kendala; data minimal | M | Pass | UT `Pusat Bantuan dapat diakses…` |

## C. Aturan bisnis (PRD §7)

| ID | Aturan | Status | Bukti |
|---|---|:-:|---|
| AC-B01 | BR1–2 Status berbasis sistem; hanya tiga status | Pass | UT `initialStatusFor`, data awal memuat 3 status |
| AC-B03 | BR3 Timeout bukan Gagal | Pass | UT `processing: timeout → Sedang Diproses` |
| AC-B04 | BR4 Status tak pasti → periksa status dulu | Pass | UT `Skenario 3`; VIS 09 |
| AC-B05 | BR5 Panduan sesuai status dan kendala | Pass | UT `guidanceFor` |
| AC-B06 | BR6 Coba kembali hanya bila pasti gagal & aman | Pass | UT `canRetry` matriks |
| AC-B07 | BR7 Detail dapat diperiksa sebelum mengulang | Pass | UT `Coba Kembali` (tombol Detail tersedia di hasil/kendala); VIS 06 |
| AC-B08 | BR8 Status konsisten hasil–riwayat | Pass | lihat AC-09 |
| AC-B09 | BR9 Penyebab hanya bila didukung data | Pass | UT `causeView` |
| AC-B10 | BR10 Bantuan tersedia bila tak selesai mandiri | Pass | lihat AC-08 |

## D. Non-functional

| ID | Kebutuhan | P | Status | Bukti / catatan |
|---|---|:-:|:-:|---|
| AC-N01 | Usability: informasi mudah ditemukan, bahasa sederhana | M | **Not Tested** | Butuh uji pengguna. Kepatuhan CONTENT-GUIDELINES hanya ditinjau penulis. |
| AC-N02 | Akurasi & konsistensi; tangani status belum tersedia | M | Pass | AC-09, AC-B03 |
| AC-N03 | Performa: halaman responsif; indikator proses saat memperbarui status | S | **Not Tested** | Indikator (overlay/loading) terverifikasi UT; performa tidak diukur. Bundle JS 256 kB (80 kB gzip). |
| AC-N04 | Keandalan: tidak menyimpulkan gagal saat timeout; cegah transaksi ganda | M | Pass | UT `klik ganda … satu transaksi`, `timeout` |
| AC-N05 | Keamanan & privasi: rekening tersamar; PIN tidak disimpan; data minimal ke bantuan | M | Pass | UT `maskAccount`, `klik ganda … PIN tidak tersimpan`, `Nomor rekening tetap disamarkan` |
| AC-N06a | Aksesibilitas otomatis (kontras, label, ARIA) | M | Pass | A11Y: 0 pelanggaran pada 9 tampilan |
| AC-N06b | Aksesibilitas manual (pembaca layar, navigasi keyboard penuh) | M | **Not Tested** | Belum dilakukan |
| AC-N06c | Status tidak hanya dibedakan warna (ikon + teks) | M | Pass | VIS 05–11; komponen `StatusBadge` |

## E. Responsif, persistensi, visual

| ID | Pengujian | Status | Bukti |
|---|---|:-:|---|
| AC-R01 | Tanpa gulir horizontal pada 375, 768, 1280, 1600 px | Pass | E2E |
| AC-R02 | Halaman kendala nyaman di mobile | Pass | E2E (`issue: mobile tanpa overflow`); VIS 08 |
| AC-P01 | Data tetap ada setelah reload | Pass | E2E (`persistensi setelah reload`); UT `persistence` |
| AC-V01 | Visual sesuai UX-SPEC (struktur, hierarki, spacing) | Pass | VIS (inspeksi manual 15 screenshot). Belum ada screenshot-diff otomatis. |
| AC-V02 | Responsif pada rentang tablet 640–1023 px | Pass | E2E 768 px (tanpa overflow); VIS `viewport_tablet_768.png` |

## Ringkasan

- **Pass:** 35 · **Fail:** 0 · **Blocked:** 0 · **Not Tested:** 4 (AC-10, AC-N01, AC-N03, AC-N06b)
- Seluruh kriteria Must Have yang dapat diuji otomatis lulus. **Aplikasi belum dapat dinyatakan memenuhi seluruh Must Have** karena AC-10, AC-N01, AC-N06b membutuhkan uji pengguna/aksesibilitas manual.
