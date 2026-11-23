# INTERACTION-SPEC – Perilaku, Status, dan Validasi

## 1. Mesin status transaksi

```mermaid
stateDiagram-v2
  [*] --> processing: kirim, respons belum diterima / timeout
  [*] --> success: kirim, sistem mengonfirmasi berhasil
  [*] --> failed: kirim, sistem mengonfirmasi gagal
  processing --> processing: Periksa Status → masih diproses
  processing --> success: Periksa Status → berhasil
  processing --> failed: Periksa Status → gagal (penyebab terverifikasi, aman diulang)
  failed --> [*]: Coba Kembali membuat transaksi BARU (transaksi lama ditandai sudah diulang)
```

- Tidak ada transisi `success → *` atau `failed → processing`.
- Timeout tidak pernah menghasilkan `failed` (R2).
- Saldo berkurang **hanya** ketika transaksi menjadi `success` (asumsi A-04).

## 2. Matriks gating tombol (sumber: `domain/rules.ts`)

| Tombol | success | failed + aman + belum diulang | failed + aman + sudah diulang | failed + tidak aman/tak diketahui | processing |
|---|:-:|:-:|:-:|:-:|:-:|
| Periksa Status | – | – | – | – | **✓** |
| Coba Kembali | – | **✓** | – | – | **tidak pernah** |
| Lihat penjelasan & panduan | – | ✓ | ✓ | ✓ | ✓ |
| Detail Transaksi | ✓ | ✓ | ✓ | ✓ | ✓ |
| Pusat Bantuan | – | ✓ | ✓ | ✓ | ✓ |

Pengujian wajib: setiap sel ✓/– di atas memiliki tes di `domain/rules.test.ts` atau `test/flow.test.tsx`.

## 3. Coba Kembali (FR-06)

1. Hanya jika `canRetry(tx)`; kalau dipanggil di luar syarat → toast "Coba kembali tidak tersedia…" dan tidak ada perubahan.
2. Data bank, rekening, nominal diisi ulang dan **ditampilkan di Konfirmasi** dengan banner pemeriksaan.
3. Pengguna tetap melewati Konfirmasi dan PIN.
4. Transaksi baru menyimpan `retryOf`; transaksi lama menyimpan `retriedBy` → tombol Coba Kembali hilang dan panduan berubah (cegah transaksi ganda).

## 4. Periksa Status

- Tombol masuk keadaan loading; klik ganda diabaikan (guard per ID).
- Hasil mengikuti pilihan panel pengujian: *masih diproses* (catatan "Status belum berubah… pukul HH.MM"), *berhasil*, *gagal (aman diulang)*.
- Setelah `ESCALATION_AFTER_CHECKS` (=2) pemeriksaan tanpa perubahan, panduan menekankan layanan pelanggan (asumsi A-03).
- Perubahan status memperbarui hasil, detail, riwayat, dan beranda sekaligus (satu sumber data).
- Hasil diumumkan lewat toast `role=status`.

## 5. Validasi form transfer

| Field | Aturan | Pesan |
|---|---|---|
| Bank | wajib | Pilih bank tujuan. |
| Rekening | wajib | Nomor rekening wajib diisi. |
| | hanya digit | Nomor rekening hanya boleh berisi angka. |
| | 10–16 digit | Nomor rekening harus 10–16 digit. |
| Nominal | wajib | Nominal transfer wajib diisi. |
| | ≥ 10.000 | Nominal minimal Rp10.000. |
| | ≤ saldo | Saldo tidak mencukupi untuk nominal ini. |

Perilaku: validasi penuh saat Lanjutkan; setelah sebuah field punya error, field itu divalidasi ulang saat berubah. Input rekening/nominal menolak non-digit saat mengetik. Fokus pindah ke field pertama yang salah.

## 6. Pencegahan pengiriman ganda

- `submitTransfer` dijaga `busyRef`; saat sibuk, keypad dan tombol Lewati tidak memicu lagi.
- Overlay memblokir interaksi selama pemrosesan.

## 7. Umpan balik dan waktu (nilai simulasi)

| Peristiwa | Umpan balik | Durasi |
|---|---|---|
| Kirim transfer | Overlay "Memproses transfer…" | 1,4 dtk |
| Kirim, skenario timeout | Overlay "Menunggu respons…" | 2,4 dtk |
| Periksa status | Tombol loading | 1,3 dtk |
| Toast | `role=status`, `pointer-events:none` | 2,6 dtk |

## 8. Fokus dan aksesibilitas interaksi

- Pada pergantian halaman, fokus dipindah ke area gulir utama (`tabIndex=-1`), kecuali form Transfer (agar tidak mengganggu pengisian).
- Error validasi: `aria-invalid`, `aria-describedby`, wadah `role=alert`.
- Semua target sentuh ≥ 44 px; semua kontrol dapat dioperasikan dengan keyboard.
- `prefers-reduced-motion` menonaktifkan animasi.

## 9. Persistensi (prototipe)

- Data dummy (saldo, transaksi, skenario) disimpan di `localStorage` kunci `dana-transfer-recovery:prototype:v1`; kegagalan storage ditangani diam-diam. "Reset data dummy" memulihkan data awal.
- Draf form, PIN, dan toast **tidak** disimpan.
