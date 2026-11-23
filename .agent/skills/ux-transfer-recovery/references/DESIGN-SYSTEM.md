# DESIGN-SYSTEM

Token berada di `apps/web/src/styles/tokens.css`; gaya komponen di `app.css`. **Jangan memakai nilai warna/ukuran acak bila token tersedia.**
Identitas visual hanya *terinspirasi* DANA (biru + label "konsep"). Tidak ada logo, ikon, atau aset resmi. Jangan menambahkannya.

## 1. Warna

| Token | Nilai | Pemakaian | Kontras (WCAG) |
|---|---|---|---|
| `--color-action` | `#0a64b8` | Tombol utama, chip aktif | putih di atasnya **5,95:1** |
| `--color-action-hover` | `#084f93` | Hover tombol utama | 8,24:1 |
| `--color-brand-500` | `#118eea` | Aksen non-teks (fokus, gradien, border aktif). **Bukan** latar teks putih (3,45:1 – gagal) | – |
| `--color-brand-700` | `#0a64b8` | Teks tautan, tombol sekunder/ghost | 5,95:1 di putih |
| `--color-brand-50` | `#e8f3fd` | Latar info/ikon | – |
| `--color-ink` | `#0f1b2d` | Teks utama | 17,28:1 |
| `--color-muted` | `#5b6b80` | Teks sekunder | 5,44:1 (putih), 4,84:1 (bg) |
| `--color-success` / `-bg` | `#0b7a4f` / `#e6f6ee` | Status Berhasil | 4,80:1 |
| `--color-danger` / `-bg` | `#b42318` / `#fdecea` | Status Gagal, error form | 5,75:1 |
| `--color-warning` / `-bg` | `#8a4b00` / `#fff3dc` | Status Sedang Diproses, peringatan | 6,19:1 |

Aturan: warna **tidak pernah** menjadi satu-satunya pembeda status. Selalu ikon + teks + warna (NFR-06).

## 2. Status transaksi

| Status | Label | Ikon | Tone | Komponen |
|---|---|---|---|---|
| success | Berhasil | check | `tone-ok` | `StatusBadge`, hero ring |
| failed | Gagal | x | `tone-bad` | `StatusBadge`, hero ring |
| processing | Sedang Diproses | clock | `tone-wait` | `StatusBadge`, hero ring |

Sumber tunggal: `STATUS_META` di `domain/rules.ts`. Tidak ada status lain (R1).

## 3. Tipografi

Font: **Plus Jakarta Sans** (fallback system-ui). Skala: 11 / 12 / 14 (dasar) / 15 / 16 / 20 / 26 px.
Judul halaman 16 px bold (topbar); hero status 20 px; nominal hero 26 px 800. Tinggi baris dasar 1,5.

## 4. Spacing, radius, elevasi

- Spacing skala 4 px: 4, 8, 12, 16, 20, 24. Padding layar 16 px.
- Radius: 10 (input kecil), 14 (tombol, kartu daftar), 16 (kartu), pill 999.
- Elevasi hanya untuk kartu saldo (`--shadow-card`) dan toast.
- Target sentuh minimum `--tap-min` = 44 px (tombol 48 px).

## 5. Breakpoint dan tata letak

| Rentang | Perilaku |
|---|---|
| < 640 px (mobile) | Aplikasi memenuhi layar; panel pengujian di atas (lipat, tertutup bawaan) |
| 640–1023 px (tablet) | Bingkai ponsel 400 px; panel di samping bila muat, jika tidak membungkus ke atas |
| ≥ 1024 px (desktop) | Panel pengujian (340 px) + bingkai ponsel berdampingan, di tengah |
| ≥ 1440 px (wide) | Celah dan margin atas diperlebar; ukuran bingkai tetap |

Tidak boleh ada gulir horizontal pada rentang mana pun (diuji di AC-NFR-03).

## 6. Komponen (folder `components/`)

| Komponen | Varian / keadaan | Catatan |
|---|---|---|
| `Button` | primary · secondary · ghost; `icon`, `loading`, disabled | Loading memakai `aria-busy` |
| `StatusBadge` | 3 status | Ikon + teks |
| `Note` | info · warn · good · error | `role=note`, ikon wajib |
| `Rows/Row` | label–nilai | Nilai rata kanan, `word-break` |
| `TxItem` | – | Seluruh kartu adalah tombol |
| `TxSummary` | – | Penerima, bank, rekening tersamar, nominal, waktu, ID |
| `CausePanel` | terverifikasi · belum dapat dipastikan · berhasil | Menampilkan sumber data bila terverifikasi |
| `GuidanceList` | 0–4 langkah | Teks `**tebal**` lewat `RichText` (tanpa HTML mentah) |
| `TxActions` | gating dari `rules.ts` | Satu-satunya tempat tombol pemulihan dirender |
| `Topbar`, `BottomNav`, `Screen` | – | `Screen` memindahkan fokus saat navigasi |
| `BusyOverlay`, `Toast` | – | `role=status` |
| `ScenarioPanel` | – | Alat pengujian, bukan UI produk |

Aturan komponen: logika bisnis (status, gating, panduan, validasi) **tidak** ditulis di komponen; panggil `domain/*`.

## 7. Ikon

Set ikon garis 24×24 buatan sendiri (`components/ui/Icon.tsx`), `aria-hidden`, stroke 2. Ikon dekoratif; makna selalu ada pada teks.

## 8. Aksesibilitas minimum

- Kontras teks ≥ 4,5:1; diverifikasi otomatis dengan axe-core (WCAG 2.0/2.1 A–AA).
- Fokus terlihat: outline 3 px `#7cc4fa`.
- Struktur heading logis; landmark `main`, `nav`.
- Form berlabel; error terhubung via `aria-describedby`.
