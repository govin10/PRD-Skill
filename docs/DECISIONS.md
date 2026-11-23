# DECISIONS & ASSUMPTIONS

Format: ID · tanggal · keputusan · alasan · dampak. Perubahan yang memengaruhi kebutuhan produk memerlukan persetujuan pemilik produk.

## Keputusan teknis

| ID | Tanggal | Keputusan | Alasan |
|---|---|---|---|
| D-001 | 2026-11-23 | Vite + React 19 + TypeScript (strict) | Komponen dapat dipakai ulang, tipe aman, build statis ringan (≈80 kB gzip) |
| D-002 | 2026-11-23 | Router berbasis tumpukan state buatan sendiri, tanpa react-router | Prototipe tanpa deep-link; mengurangi dependensi. Konsekuensi: refresh selalu kembali ke Beranda (data tetap) |
| D-003 | 2026-11-23 | Logika bisnis di `src/domain` (fungsi murni) dan `src/services`; komponen hanya menampilkan | Memungkinkan tes aturan PRD tanpa UI |
| D-004 | 2026-11-23 | State: `useReducer` + Context; persistensi `localStorage` (terversi `v1`) | Cukup untuk prototipe; reload tidak menghilangkan riwayat. Bukan penyimpanan produksi |
| D-005 | 2026-11-23 | Monorepo npm workspaces (`apps/web`) | Siap ditambah aplikasi/paket lain tanpa mengubah struktur |
| D-006 | 2026-11-23 | Deploy utama GitHub Pages (Actions); Docker/nginx alternatif | Repo di GitHub, tanpa biaya, tanpa secret |
| D-007 | 2026-11-23 | `base: './'` | Satu build berjalan di root maupun subpath |
| D-008 | 2026-11-23 | Warna aksi tombol `#0a64b8`, bukan `#118eea` | axe-core menemukan kontras putih/`#118eea` = 3,45:1 (< 4,5:1) |
| D-009 | 2026-11-23 | Teks tebal pada panduan memakai penanda `**…**` + `RichText` | Menghindari `dangerouslySetInnerHTML` |
| D-010 | 2026-11-23 | Vite 7 (bukan 8) | Vitest 5 bergantung pada Vite 7; menghindari dua salinan Vite dengan tipe tidak kompatibel |

## Asumsi desain (PRD tidak mendefinisikan)

| ID | Asumsi | Dasar / dampak |
|---|---|---|
| A-01 | Skenario Gagal dipecah dua varian: *penyebab terverifikasi & aman diulang* dan *penyebab tak diketahui & tidak aman diulang* | Agar BR5/BR7/FR-06 dapat didemonstrasikan. Varian tambahan masih berstatus Gagal (tetap tiga status) |
| A-02 | "Bukti" penyebab (koneksi terputus, timeout, ditolak) adalah **data simulasi** berlabel "Data sistem (simulasi)" | PRD melarang penyebab tak terverifikasi; di prototipe tidak ada sistem nyata |
| A-03 | Setelah 2 pemeriksaan status tanpa perubahan, panduan menekankan layanan pelanggan | Usulan atas Open Question #5 (eskalasi). Perlu divalidasi tim operasional |
| A-04 | Saldo berkurang hanya saat transaksi menjadi Berhasil; tidak ada klaim soal dana pada Gagal/Diproses | PRD tidak menjelaskan perlakuan dana; hindari klaim yang tak terbukti |
| A-05 | Coba Kembali membuat transaksi baru dan menandai transaksi lama `retriedBy` | Implementasi "mencegah transaksi ganda" (FR-06, NFR-04) |
| A-06 | Nama penerima ditentukan dari digit terakhir rekening (dummy) | Tidak ada pencarian rekening nyata |
| A-07 | Batas nominal minimum Rp10.000, rekening 10–16 digit | Nilai simulasi untuk validasi |
| A-08 | PIN simulasi menerima 6 digit apa pun; ada tombol Lewati | Brief proyek: "simulasi PIN dapat dilewati" |
| A-09 | Layanan pelanggan hanya simulasi lokal; tidak ada pengiriman | Tidak ada integrasi |

## Bagian PRD yang belum dapat diimplementasikan

| Bagian | Alasan |
|---|---|
| §14.2 Open Questions #1–#5 (data status nyata, pembeda jenis kendala, mekanisme aman-diulang, kebijakan privasi, eskalasi) | Memerlukan sistem pemrosesan transaksi dan keputusan pemangku kepentingan |
| §4.2 Success Metrics (baseline & target) | Memerlukan usability testing dengan peserta |
| §3.2 Validasi riset (wawancara aktual) | Persona dan insight masih ilustratif |

## Usulan di luar ruang lingkup (belum dibangun)

- (kosong) — catat di sini ide tambahan yang muncul; jangan dibangun tanpa persetujuan.
