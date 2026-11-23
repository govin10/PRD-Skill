# UX-REVIEW-CHECKLIST

Jalankan sebelum menyatakan perubahan selesai. Centang hanya bila sudah **dibuktikan**.

## Kesesuaian PRD
- [ ] Perubahan merujuk FR/NFR/BR yang spesifik; tidak ada fitur di luar §10 PRD.
- [ ] Hanya tiga status yang ada; tidak ada label status baru.
- [ ] Tidak ada tombol Coba Kembali/transfer ulang pada Sedang Diproses atau status tak pasti.
- [ ] Penyebab hanya tampil bila ada bukti; selain itu kalimat baku.
- [ ] Status konsisten di Hasil, Detail, Riwayat, Beranda.

## Kejelasan informasi
- [ ] Pengguna tahu: apa statusnya, apa yang diketahui, apa langkah berikutnya, ke mana minta bantuan.
- [ ] Satu tindakan utama jelas pada tiap kondisi.
- [ ] Teks mengikuti CONTENT-GUIDELINES (tanpa kata terlarang).

## Keamanan alur
- [ ] Rekening selalu tersamar; PIN tidak disimpan/dilog.
- [ ] Pengiriman ganda dicegah (klik ganda, keypad saat sibuk).
- [ ] Coba Kembali tidak bisa dilakukan dua kali untuk transaksi yang sama.

## Visual & responsif
- [ ] Hanya token dari `tokens.css`; tidak ada warna/ukuran acak.
- [ ] Status memakai ikon + teks + warna.
- [ ] Tidak ada gulir horizontal di 375, 768, 1280, 1600 px.
- [ ] Screenshot dibandingkan dengan UX-SPEC (struktur, hierarki, spacing).

## Aksesibilitas
- [ ] axe-core: 0 pelanggaran pada halaman yang diubah.
- [ ] Operasi keyboard penuh; fokus terlihat; target ≥ 44 px.
- [ ] Error form: `aria-invalid` + `aria-describedby` + `role=alert`.

## Pengujian & dokumentasi
- [ ] `npm run check` lulus (typecheck + tes + build).
- [ ] Tes baru untuk aturan/gating yang berubah.
- [ ] `ACCEPTANCE-CRITERIA.md` diperbarui dengan bukti (bukan asumsi).
- [ ] `CHANGELOG.md` dan, bila ada keputusan, `docs/DECISIONS.md` diperbarui.
