# UX-SPEC – Informasi Kendala & Pemulihan Transfer

Turunan dari PRD §2–§5 dan §9. Dokumen ini menjelaskan *siapa*, *mengapa*, *alur*, dan *isi tiap halaman*.

## 1. Pengguna dan kebutuhan

Pengguna: pengguna dompet digital yang mentransfer saldo ke rekening bank, khususnya saat transfer mengalami kendala.
Persona dalam PRD bersifat ilustratif; validasi dengan wawancara aktual sebelum dianggap temuan empiris (PRD §3.2).

| ID | Kebutuhan | Diwujudkan oleh |
|---|---|---|
| UN-01 | Informasi kendala jelas dan mudah dipahami | Panel penyebab + bahasa sederhana |
| UN-02 | Tahu transaksi berhasil, gagal, atau diproses | Status hero + badge (ikon+teks+warna) |
| UN-03 | Panduan tindakan sesuai kondisi | Daftar langkah per status |
| UN-04 | Akses detail & riwayat sebelum mengulang | Tombol Detail, tab Riwayat |
| UN-05 | Bantuan bila tidak selesai mandiri | Pusat Bantuan + layanan pelanggan (simulasi) |

## 2. Prinsip UX

1. **Jujur pada ketidakpastian.** Bila sistem belum yakin, katakan belum pasti. Jangan menebak.
2. **Satu tindakan utama per kondisi.** Tindakan paling aman paling menonjol.
3. **Cegah kesalahan mahal.** Transfer ulang saat status tidak pasti berisiko ganda → tidak ditawarkan.
4. **Tidak perlu mengingat.** ID, jumlah, status, dan langkah berikutnya selalu terlihat.
5. **Dapat dipulihkan.** Setiap layar kendala punya jalan ke detail, riwayat, dan bantuan.

## 3. Struktur informasi (sitemap, PRD §9.2)

```text
HOME
├── TRANSFER → Konfirmasi → PIN (simulasi) → HASIL TRANSAKSI
│                                           ├── Status
│                                           └── INFORMASI KENDALA
│                                               ├── Penjelasan kendala
│                                               ├── Panduan penanganan
│                                               ├── Detail transaksi
│                                               ├── Coba Kembali (jika aman)
│                                               └── Pusat Bantuan
├── RIWAYAT → Daftar → Detail transaksi
└── PUSAT BANTUAN → FAQ, Layanan pelanggan (simulasi)
```

Navigasi utama (bottom nav): Beranda · Riwayat · Bantuan. Halaman alur (transfer…hasil) memakai tombol Kembali.

## 4. Alur utama

```mermaid
flowchart TD
  A[Beranda] --> B[Transfer]
  B -->|valid| C[Konfirmasi]
  C --> D[PIN simulasi]
  D --> E{Hasil}
  E -->|Berhasil| S[Hasil: Berhasil] --> DT[Detail]
  E -->|Gagal| F[Hasil: Gagal] --> I[Informasi Kendala]
  E -->|Sedang Diproses| P[Hasil: Sedang Diproses] --> CK[Periksa Status]
  CK -->|masih| P
  CK -->|Berhasil| S
  CK -->|Gagal| F
  F -->|aman diulang & belum diulang| R[Coba Kembali] --> C
  F & P & I --> H[Pusat Bantuan] --> L[Layanan pelanggan simulasi]
```

## 5. Spesifikasi halaman

Kode halaman mengikuti brief proyek (A–I). Komponen merujuk `DESIGN-SYSTEM.md`.

### A. Beranda
- **Tujuan:** titik masuk; ringkasan; akses Transfer/Riwayat/Bantuan.
- **Isi:** penanda "Prototipe • bukan produk resmi"; saldo (simulasi) dengan tombol tampil/sembunyi; menu 3 item; 3 transaksi terakhir.
- **Aksi:** Transfer Bank, Riwayat, Pusat Bantuan, buka detail transaksi, Lihat semua.

### B. Transfer
- **Isi:** bank (select), nomor rekening (10–16 digit, hanya angka), nominal (format ribuan, min Rp10.000, ≤ saldo), chip nominal cepat, pratinjau nama penerima dummy.
- **Validasi:** lihat INTERACTION-SPEC §5. Error inline dengan ikon + teks, fokus ke field pertama yang salah.
- **Aksi:** Lanjutkan.

### C. Konfirmasi
- **Isi:** nama penerima dummy, bank, rekening **disamarkan**, nominal.
- **Varian percobaan ulang:** banner info "percobaan ulang dari transaksi X… periksa kembali rekening dan nominal" (FR-06).
- **Aksi:** Konfirmasi (primer), Ubah data.

### D. PIN (simulasi)
- 6 titik indikator, keypad. Teks eksplisit bahwa PIN tidak disimpan/dikirim. Tombol "Lewati" untuk pengujian. Enam digit memicu pengiriman otomatis; tombol diabaikan saat memproses.

### E. Hasil transaksi (tiga kondisi)
| Kondisi | Hero | Isi | Aksi (urutan) |
|---|---|---|---|
| Berhasil | ✓ hijau "Berhasil" | ringkasan transaksi | Detail Transaksi · Kembali ke Beranda (primer) |
| Gagal, aman diulang | ✕ merah "Gagal" | panel penyebab terverifikasi + ringkasan | **Coba Kembali** · Lihat penjelasan & panduan · Detail · Pusat Bantuan |
| Gagal, tidak aman/penyebab tak diketahui | ✕ merah "Gagal" | "Penyebab belum dapat dipastikan." + catatan mengapa tidak ada Coba Kembali | **Lihat penjelasan & panduan** · Detail · Pusat Bantuan |
| Sedang Diproses | ⏱ kuning "Sedang Diproses" | banner "Status belum pasti… jangan transfer ulang", penjelasan timeout | **Periksa Status** · Lihat penjelasan & panduan · Detail · Pusat Bantuan |

### F. Informasi Kendala
- **Urutan konten:** status + nominal → "Apa yang terjadi" (panel penyebab) → catatan hasil pemeriksaan → "Yang dapat Anda lakukan" (langkah bernomor) → aksi.
- **Aksi:** sama dengan matriks gating; ditambah Riwayat Transaksi dan Pusat Bantuan.
- Dapat dibuka dari Hasil dan Detail (untuk status ≠ Berhasil).

### G. Detail Transaksi
- Status, nominal, nama penerima, bank, rekening disamarkan, tanggal & waktu, ID transaksi, nomor referensi, informasi tambahan, "percobaan ulang dari" (bila ada), jumlah/waktu pemeriksaan status.
- Aksi: Periksa Status (diproses), Lihat informasi kendala (≠ Berhasil), Salin ID, Pusat Bantuan.

### H. Riwayat
- Filter: Semua · Berhasil · Gagal · Sedang diproses (`aria-pressed`). Item: avatar, penerima, bank, waktu, nominal, badge status. Keadaan kosong tersedia.

### I. Pusat Bantuan & Layanan pelanggan
- FAQ akordeon (5 topik: arti status, sedang diproses, kapan boleh coba lagi, internet normal tapi kendala, cara transfer).
- Layanan pelanggan (simulasi): menampilkan data yang akan dilampirkan (ID, status, waktu, rekening tersamar); kirim = hanya status lokal, tidak ada pengiriman.

## 6. Keadaan khusus

| Keadaan | Perilaku |
|---|---|
| Memproses transfer | Overlay `role=status` "Memproses transfer…"; interaksi diblokir |
| Menunggu respons (timeout) | Overlay "Menunggu respons dari sistem…" lalu hasil Sedang Diproses |
| Memeriksa status | Tombol loading `aria-busy`; hasil diumumkan lewat toast `role=status` |
| Transaksi tidak ditemukan | Pesan netral, tombol Kembali tetap ada |
| Penyimpanan lokal tidak tersedia | Aplikasi tetap berjalan (tanpa persistensi) |
