# CONTENT-GUIDELINES – Teks dan Nada

Bahasa Indonesia, kalimat pendek, sapaan netral ("Anda"), tanpa jargon teknis yang tidak dijelaskan (NFR-01).

## 1. Prinsip

1. **Katakan apa yang diketahui, dan hanya itu.** Pernyataan penyebab harus punya bukti data (R6). Bila tidak, gunakan kalimat baku:
   *"Penyebab belum dapat dipastikan."*
2. **Pisahkan fakta dari saran.** Fakta di panel "Apa yang terjadi"; saran di "Yang dapat Anda lakukan".
3. **Arahan harus searah status.** Jangan menyuruh "coba lagi" pada Sedang Diproses atau status tak pasti.
4. **Tenang, bukan alarmis.** Hindari huruf kapital semua, tanda seru berlebihan, dan kata menakutkan.
5. **Tindakan di tombol = kata kerja jelas.** "Periksa Status", "Coba Kembali", "Lihat penjelasan & panduan".

## 2. Kata baku

| Gunakan | Hindari |
|---|---|
| Berhasil · Gagal · Sedang Diproses | Pending, Error, Tertunda, Failed, Gagal sementara |
| kendala | masalah teknis, bug, error |
| Periksa Status | Refresh, Cek ulang |
| Coba Kembali | Ulangi transaksi, Transfer ulang |
| layanan pelanggan | CS, admin |
| (simulasi) / data dummy | — (selalu beri penanda pada data buatan) |

## 3. Templat pesan

| Keadaan | Judul | Pesan utama |
|---|---|---|
| Berhasil | Berhasil | Transfer ke {nama} berhasil. |
| Gagal | Gagal | Transfer ke {nama} tidak berhasil. |
| Sedang diproses | Sedang Diproses | Transfer ke {nama} sedang diproses. |
| Peringatan status tak pasti | **Status belum pasti.** | Periksa status terlebih dahulu. Jangan transfer ulang agar tidak terjadi transaksi ganda. |
| Timeout (terverifikasi) | – | Aplikasi belum menerima hasil akhir dari sistem (waktu tunggu habis). Ini belum berarti transaksi gagal. |
| Penyebab tidak diketahui | – | Penyebab belum dapat dipastikan. + "Kami tidak menampilkan dugaan penyebab yang belum terbukti." |
| Coba Kembali tak tersedia | – | Opsi coba kembali tidak ditampilkan karena sistem belum memastikan bahwa pengulangan aman. |
| Pemeriksaan: tak berubah | – | Status belum berubah dan masih diproses (diperiksa pukul {HH.MM}). Mohon tunggu sebelum memeriksa lagi. |
| Sudah diulang | – | Transaksi ini sudah dicoba kembali. Lihat transaksi baru {ID} di Riwayat. |
| Percobaan ulang (Konfirmasi) | – | Ini percobaan ulang dari transaksi {ID} yang telah dipastikan gagal. **Periksa kembali rekening tujuan dan nominal** sebelum konfirmasi. |

## 4. Sumber informasi

Penyebab terverifikasi selalu diikuti baris `Sumber: Data sistem (simulasi)`. Di prototipe ini seluruh "bukti" adalah data simulasi dan harus berlabel demikian.

## 5. Larangan

- Menyebut penyebab spesifik (jaringan pengguna, server, bank tujuan) tanpa bukti.
- Memberi saran "periksa koneksi internet" bila bukti sistem tidak menunjukkan masalah koneksi.
- Menjanjikan hasil ("dana pasti kembali", "pasti berhasil") yang tidak dijamin PRD.
- Menyatakan laporan/notifikasi "terkirim" di simulasi: gunakan "Laporan simulasi dibuat".
- Meniru merek resmi: gunakan "DANA konsep" dan penanda "bukan produk resmi".
