# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Produk: Usulan Perbaikan Informasi dan Pemulihan Kendala Transfer pada Aplikasi DANA

**Versi:** 1.0  
**Status:** Draft  
**Jenis Produk:** Usulan peningkatan pengalaman pengguna pada aplikasi dompet digital  
**Fokus:** Alur informasi status, penjelasan kendala, dan pemulihan transaksi transfer ke rekening bank

---

## Panduan Repositori

> **Prototipe konsep untuk simulasi UX. Bukan aplikasi resmi DANA.** Seluruh data adalah dummy; tidak ada backend, pembayaran, atau transaksi sungguhan.

Dokumen ini (`README.md`) adalah **PRD** dan menjadi sumber utama kebutuhan produk. Implementasi prototipe berada di `apps/web`.

### Status implementasi

| Item | Status |
|---|---|
| Prototipe web interaktif (halaman A–I, 3 status + 4 skenario uji) | v0.1.0 tersedia di `apps/web` |
| Pengujian otomatis | 47 tes Vitest lulus; axe-core 0 pelanggaran pada 9 tampilan |
| Kriteria penerimaan | 35 Pass · 0 Fail · 4 Not Tested (butuh uji pengguna/aksesibilitas manual); lihat [ACCEPTANCE-CRITERIA](.agent/skills/ux-transfer-recovery/references/ACCEPTANCE-CRITERIA.md) |

### Struktur repositori

```text
.
├── README.md                  # PRD (dokumen ini)
├── CHANGELOG.md               # Riwayat perubahan (Keep a Changelog)
├── AGENTS.md                  # Instruksi untuk AI coding agent
├── .agent/skills/ux-transfer-recovery/
│   ├── SKILL.md               # UX Skill: titik masuk
│   └── references/            # UX-SPEC, INTERACTION-SPEC, DESIGN-SYSTEM,
│                              # CONTENT-GUIDELINES, ACCEPTANCE-CRITERIA, UX-REVIEW-CHECKLIST
├── docs/
│   ├── DECISIONS.md           # Keputusan teknis, asumsi, bagian PRD yang belum diimplementasikan
│   ├── DEPLOYMENT.md          # Panduan deployment
│   └── evidence/screenshots/  # Bukti visual pengujian
├── .github/workflows/         # ci.yml, deploy-web.yml (GitHub Pages)
└── apps/web/                  # Source code + deployment (Vite, React, TypeScript)
    ├── src/{domain,services,state,components,pages,styles,test}
    ├── e2e/                   # Skrip Playwright & axe-core
    ├── Dockerfile · nginx.conf
    └── vite.config.ts
```

### Mulai cepat

```bash
npm install          # Node >= 20
npm run dev          # http://localhost:5173
npm run check        # typecheck + tes + build
```

Gunakan **Panel pengujian** di samping layar untuk memilih skenario: Berhasil, Gagal (penyebab terverifikasi, aman diulang), Gagal (penyebab belum dapat dipastikan), dan Sedang Diproses (timeout).

### Dokumen terkait

| Dokumen | Isi |
|---|---|
| [AGENTS.md](AGENTS.md) | Aturan kerja AI agent di repo ini |
| [UX Skill](.agent/skills/ux-transfer-recovery/SKILL.md) | UX-SPEC, interaksi, design system, panduan teks, kriteria penerimaan |
| [DECISIONS.md](docs/DECISIONS.md) | Keputusan dan asumsi |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Cara deploy (GitHub Pages, Docker, Vercel/Netlify) |
| [CHANGELOG.md](CHANGELOG.md) | Perubahan per versi |

---

## 1. Product Overview

### 1.1 Latar Belakang

Pengguna aplikasi DANA dapat melakukan transfer saldo ke rekening bank melalui alur transfer yang mencakup pemilihan menu transfer, pengisian rekening tujuan dan nominal, konfirmasi transaksi, serta verifikasi PIN. Namun, berdasarkan permasalahan UX yang diidentifikasi dalam rangkaian tugas analisis, pengguna dapat mengalami kendala ketika proses transfer berlangsung.

Pada kondisi tersebut, aplikasi dapat menampilkan pesan umum seperti “sedang ada kendala” dan menyarankan pengguna mencoba kembali nanti atau memeriksa koneksi internet. Pesan seperti ini belum tentu cukup menjelaskan kondisi transaksi kepada pengguna, terutama ketika koneksi internet pengguna sebenarnya masih dapat digunakan. Pengguna kemudian dapat merasa bingung mengenai penyebab kendala, status dana atau transaksi, serta tindakan yang sebaiknya dilakukan.

Permasalahan utama yang menjadi dasar PRD ini bukan menyimpulkan penyebab teknis kegagalan transfer, melainkan kebutuhan pengguna terhadap informasi yang lebih spesifik, status transaksi yang jelas, dan arahan penanganan yang relevan. Karena itu, dokumen ini mengusulkan rancangan peningkatan pengalaman pada tahap hasil transaksi dan pemulihan kendala (*error recovery*).

### 1.2 Product Vision

Menyediakan pengalaman penanganan kendala transfer yang informatif dan mudah dipahami agar pengguna dapat mengetahui status transaksi, memahami informasi kendala yang tersedia, serta menentukan tindakan berikutnya dengan lebih yakin dan aman.

### 1.3 Target Pengguna

Pengguna aplikasi DANA yang melakukan transfer saldo ke rekening bank, khususnya pengguna yang pernah mengalami kendala atau pesan kesalahan selama proses transfer.

### 1.4 Produk/Fitur yang Diusulkan

Fitur utama yang diusulkan adalah **Informasi Kendala dan Pemulihan Transfer**, yaitu bagian dari alur hasil transaksi yang menyajikan:

- Status transaksi yang mudah dikenali.
- Penjelasan kendala berdasarkan informasi yang benar-benar tersedia dari sistem.
- Panduan tindakan sesuai status atau kondisi transaksi.
- Akses ke detail dan riwayat transaksi.
- Akses ke pusat bantuan atau layanan pelanggan.
- Opsi mencoba kembali hanya ketika sistem telah memastikan transaksi sebelumnya gagal dan aman untuk diulang.

---

## 2. User Problem

### 2.1 Permasalahan Utama

Pengguna DANA yang melakukan transfer ke rekening bank membutuhkan informasi yang lebih spesifik dan relevan ketika transaksi mengalami kendala karena pesan yang terlalu umum dapat membuat pengguna tidak memahami kondisi transaksi dan kesulitan menentukan tindakan selanjutnya.

### 2.2 Permasalahan Turunan

1. Pesan kesalahan yang umum belum menjelaskan kondisi atau jenis kendala secara memadai.
2. Arahan untuk memeriksa koneksi internet atau mencoba kembali belum tentu menjawab kondisi yang sedang dialami pengguna.
3. Pengguna membutuhkan kepastian apakah transaksi berhasil, gagal, atau masih diproses.
4. Pengguna membutuhkan panduan tindakan yang sesuai dengan status transaksi.
5. Pengguna membutuhkan akses ke detail transaksi dan bantuan ketika kendala tidak dapat diselesaikan secara mandiri.

### 2.3 Problem Statement

Pengguna DANA yang melakukan transfer ke rekening bank membutuhkan penjelasan kendala, informasi status transaksi, dan panduan pemulihan yang jelas agar dapat memahami kondisi transaksi serta menentukan tindakan yang tepat tanpa menebak-nebak penyebab masalah.

### 2.4 Ruang Lingkup Masalah

PRD ini berfokus pada pengalaman pengguna ketika transfer mengalami kendala. Dokumen ini tidak menetapkan atau mengasumsikan penyebab teknis tertentu, seperti gangguan jaringan pengguna, server DANA, atau bank tujuan. Penentuan penyebab dan status harus bersumber dari informasi sistem yang dapat diverifikasi.

---

## 3. Research Basis and User Understanding

### 3.1 Dasar Perancangan

PRD ini diturunkan dari rangkaian pekerjaan UX sebelumnya:

- **Pertemuan 01 – UX Detective:** identifikasi pesan kendala transfer yang belum cukup spesifik sebagai salah satu masalah UX.
- **Pertemuan 02 – Design Challenge:** perumusan tantangan untuk menyediakan informasi error yang lebih spesifik dan relevan.
- **Pertemuan 03 – Know Your User:** identifikasi pengguna transfer bank, tujuan, aktivitas, pain point, dan stakeholder.
- **Pertemuan 04 – UX Research Plan:** pemilihan metode wawancara (*interview*) sebagai metode riset.
- **Pertemuan 05 – User Interview:** format pencatatan wawancara dan kebutuhan untuk menggali pengalaman, pemahaman pesan error, serta tindakan pengguna.
- **Pertemuan 06 – Empathy Map:** pemetaan dugaan kebingungan, kekhawatiran status transaksi, tindakan memeriksa koneksi atau riwayat, serta kebutuhan informasi.
- **Pertemuan 07 – User Journey Map:** identifikasi tahap *During* sebagai momen penting ketika pesan kendala muncul, dan tahap *After* ketika pengguna memeriksa status serta menentukan tindakan.
- **Pertemuan 08 – From Insight to Requirement:** pemetaan insight menjadi kebutuhan pengguna, functional requirement, UX requirement, dan user stories.
- **Pertemuan 09 – Information Architecture:** pengelompokan fitur menjadi Transaksi Utama, Informasi dan Status Transaksi, serta Bantuan dan Dukungan.

### 3.2 Catatan Validitas Riset

Dokumen dan pemetaan UX sebelumnya menjadi dasar perumusan kebutuhan. Namun, setiap insight, kutipan, persona, dan kesimpulan yang masih berupa contoh, simulasi, atau asumsi harus divalidasi menggunakan hasil wawancara aktual sebelum diperlakukan sebagai temuan empiris. PRD ini tidak menganggap contoh jawaban responden sebagai data wawancara nyata.

### 3.3 Ringkasan User Needs

| ID | User Need |
|---|---|
| UN-01 | Pengguna membutuhkan informasi kendala yang jelas dan mudah dipahami. |
| UN-02 | Pengguna membutuhkan informasi apakah transaksi berhasil, gagal, atau masih diproses. |
| UN-03 | Pengguna membutuhkan panduan tindakan yang sesuai dengan kondisi transaksi. |
| UN-04 | Pengguna membutuhkan akses ke detail dan riwayat transaksi sebelum mengulangi transaksi. |
| UN-05 | Pengguna membutuhkan akses bantuan ketika kendala tidak dapat diselesaikan secara mandiri. |

### 3.4 Persona Sementara

**Persona:** Pengguna DANA yang melakukan transfer ke rekening bank  
**Nama:** Persona ilustratif – bukan responden nyata  
**Karakteristik:** Menggunakan DANA untuk transaksi digital dan pernah atau berpotensi menghadapi kendala ketika melakukan transfer bank.

**Goals**
- Menyelesaikan transfer dengan mudah dan aman.
- Mengetahui status transaksi ketika terjadi kendala.
- Memahami informasi masalah yang ditampilkan aplikasi.
- Mengetahui tindakan yang tepat setelah menerima pesan kendala.

**Pain Points**
- Pesan kendala terlalu umum.
- Arahan yang diberikan belum tentu sesuai dengan kondisi pengguna.
- Status transaksi belum cukup jelas bagi pengguna.
- Pengguna ragu untuk mencoba kembali karena belum mengetahui kondisi transaksi sebelumnya.

**Needs**
- Informasi kendala yang spesifik berdasarkan data sistem.
- Status transaksi yang jelas.
- Panduan pemulihan yang sesuai.
- Akses mudah ke detail transaksi dan bantuan.

---

## 4. Product Goals and Success Metrics

### 4.1 Product Goals

1. Membantu pengguna memahami informasi kendala transfer.
2. Menyediakan informasi status transaksi yang jelas dan mudah ditemukan.
3. Membantu pengguna menentukan tindakan berikutnya berdasarkan kondisi transaksi.
4. Mengurangi risiko pengguna mengulangi transaksi ketika transaksi sebelumnya belum dipastikan gagal.
5. Memudahkan pengguna mengakses detail transaksi dan pusat bantuan.

### 4.2 Success Metrics

Metrik berikut merupakan usulan evaluasi awal dan belum memiliki baseline maupun target numerik yang tervalidasi.

| Indikator | Cara Evaluasi |
|---|---|
| Pemahaman status transaksi | Persentase peserta pengujian yang dapat mengidentifikasi status transaksi dengan benar. |
| Pemahaman pesan kendala | Persentase peserta yang dapat menjelaskan arti pesan kendala setelah membacanya. |
| Keberhasilan menemukan tindakan berikutnya | Persentase peserta yang memilih tindakan sesuai dengan skenario status transaksi. |
| Keberhasilan menemukan detail transaksi | Persentase peserta yang dapat menemukan detail atau riwayat transaksi tanpa bantuan. |
| Keberhasilan menemukan bantuan | Persentase peserta yang dapat menemukan akses pusat bantuan dari halaman kendala. |
| Potensi pengulangan transaksi yang tidak aman | Jumlah peserta yang mencoba mengulang transaksi ketika status masih diproses atau belum pasti. |

**Catatan:** Nilai target ditetapkan setelah pengujian awal (*baseline usability testing*) dan disepakati berdasarkan hasil evaluasi.

---

## 5. Functional Requirements

### FR-01: Menampilkan Status Transaksi

Sistem harus menampilkan status transaksi setelah proses transfer memperoleh hasil atau informasi status dari sistem pemrosesan.

Ketentuan:
- Status yang ditampilkan sekurang-kurangnya mencakup **Berhasil**, **Gagal**, dan **Sedang Diproses**.
- Status harus sesuai dengan hasil atau status yang diterima dari sistem transaksi.
- Status harus menggunakan label yang mudah dipahami.
- Jika status belum dapat dipastikan, sistem tidak boleh menyatakannya sebagai berhasil atau gagal.
- Pengguna dapat membuka detail transaksi untuk melihat informasi pendukung yang tersedia.

### FR-02: Menampilkan Informasi Kendala

Sistem harus menampilkan informasi kendala ketika proses transfer tidak berjalan sesuai harapan dan sistem memiliki informasi yang dapat ditampilkan.

Ketentuan:
- Pesan menjelaskan kondisi kendala berdasarkan informasi yang tersedia.
- Pesan menggunakan bahasa yang sederhana dan tidak ambigu.
- Sistem tidak boleh menyatakan penyebab tertentu jika penyebab tersebut belum terverifikasi.
- Jika penyebab belum diketahui, sistem harus menyampaikan bahwa penyebab belum dapat dipastikan.
- Informasi kendala ditampilkan bersama status transaksi yang relevan.

### FR-03: Menyediakan Panduan Penanganan

Sistem harus memberikan arahan tindakan yang sesuai dengan status atau kondisi transaksi.

Ketentuan:
- Untuk status **Sedang Diproses**, sistem mengarahkan pengguna untuk menunggu atau memeriksa pembaruan status, bukan langsung mengulangi transfer.
- Untuk status **Gagal** yang telah dipastikan, sistem dapat menampilkan langkah yang relevan dan opsi mencoba kembali apabila aman.
- Untuk kendala yang berkaitan dengan koneksi, sistem dapat menyarankan pemeriksaan koneksi apabila informasi sistem mendukung arahan tersebut.
- Jika kondisi belum dapat dipastikan atau memerlukan penanganan lebih lanjut, sistem menyediakan akses bantuan.
- Panduan tidak boleh memberikan instruksi yang bertentangan dengan status transaksi.

### FR-04: Menampilkan Detail Transaksi

Sistem harus menyediakan akses ke detail transaksi dari halaman hasil atau informasi kendala.

Informasi yang ditampilkan mengikuti data yang tersedia, antara lain:
- Informasi rekening tujuan yang relevan dan disamarkan sesuai kebijakan keamanan.
- Nominal transaksi.
- Waktu transaksi.
- Nomor referensi atau ID transaksi jika tersedia.
- Status transaksi.
- Informasi kendala jika ada.

### FR-05: Menyediakan Akses Riwayat Transaksi

Sistem harus memungkinkan pengguna membuka riwayat atau mutasi untuk memeriksa transaksi yang mengalami kendala.

Ketentuan:
- Pengguna dapat membuka daftar riwayat transaksi.
- Pengguna dapat memilih transaksi untuk melihat detailnya.
- Status transaksi ditampilkan pada detail transaksi.
- Informasi yang ditampilkan harus konsisten dengan status transaksi yang tersedia dari sistem.

### FR-06: Menyediakan Opsi Coba Kembali Secara Aman

Sistem dapat menampilkan opsi untuk mencoba kembali transaksi apabila status transaksi sebelumnya telah dipastikan gagal dan pengulangan dinyatakan aman oleh sistem.

Ketentuan:
- Opsi coba kembali tidak ditampilkan sebagai tindakan langsung ketika status masih diproses atau belum diketahui.
- Sistem harus mencegah atau menangani risiko pengiriman transaksi ganda.
- Jika pengguna perlu mengulangi proses, informasi rekening tujuan dan nominal dapat ditampilkan kembali untuk diperiksa sebelum konfirmasi.
- Pengguna tetap melakukan konfirmasi sesuai mekanisme keamanan transaksi yang berlaku.

### FR-07: Menyediakan Akses Pusat Bantuan

Sistem harus menyediakan akses menuju pusat bantuan atau layanan pelanggan dari halaman informasi kendala.

Ketentuan:
- Akses bantuan mudah ditemukan.
- Label tombol atau tautan menggunakan istilah yang jelas.
- Jika tersedia, informasi transaksi yang relevan dapat digunakan untuk membantu proses pelaporan tanpa mengekspos data sensitif secara tidak perlu.

---

## 6. Non-Functional Requirements

### NFR-01: Usability

- Informasi status dan kendala harus mudah ditemukan.
- Pesan menggunakan bahasa sederhana dan tidak mengandalkan istilah teknis yang tidak dijelaskan.
- Tindakan utama dan tindakan alternatif harus dibedakan dengan jelas.
- Alur pemulihan harus konsisten dengan kondisi transaksi.

### NFR-02: Accuracy and Consistency

- Status transaksi dan informasi kendala harus bersumber dari data sistem yang relevan.
- Sistem tidak boleh menampilkan status yang bertentangan dengan hasil pemrosesan transaksi.
- Informasi status pada halaman hasil transaksi dan riwayat harus konsisten.
- Sistem harus menangani kondisi ketika status belum tersedia atau belum dapat dipastikan.

### NFR-03: Performance

- Halaman hasil transaksi dan informasi kendala harus ditampilkan secara responsif.
- Permintaan pembaruan status tidak boleh membuat pengguna kehilangan informasi transaksi yang sedang dilihat.
- Indikator proses harus ditampilkan ketika sistem sedang mengambil atau memperbarui status.

### NFR-04: Reliability

- Sistem harus menangani kegagalan komunikasi atau keterlambatan respons tanpa langsung menyimpulkan transaksi gagal.
- Pembaruan status harus mengikuti sumber data transaksi yang berwenang.
- Pengulangan permintaan atau transaksi harus mempertimbangkan pencegahan transaksi ganda.

### NFR-05: Security and Privacy

- Informasi rekening dan data transaksi harus ditampilkan sesuai kebijakan keamanan dan privasi.
- Data sensitif tidak boleh ditampilkan secara penuh jika tidak diperlukan.
- Akses detail transaksi hanya diberikan kepada pengguna yang berwenang.
- Informasi yang diteruskan ke layanan bantuan harus dibatasi pada data yang diperlukan.

### NFR-06: Accessibility and Responsive Design

- Informasi penting tidak hanya dibedakan melalui warna, tetapi juga melalui teks atau ikon yang sesuai.
- Ukuran teks dan elemen interaksi harus mudah dibaca dan digunakan.
- Tampilan harus menyesuaikan perangkat yang didukung aplikasi.

---

## 7. Business Rules

1. Setiap hasil transfer harus menampilkan status berdasarkan informasi dari sistem pemrosesan transaksi.
2. Status transaksi yang digunakan pada rancangan ini adalah Berhasil, Gagal, dan Sedang Diproses.
3. Sistem tidak boleh menyimpulkan transaksi gagal hanya karena terjadi timeout atau respons belum diterima.
4. Jika status transaksi belum dapat dipastikan, pengguna harus diberi informasi bahwa status masih perlu diperiksa.
5. Panduan penanganan harus sesuai dengan status dan informasi kendala yang tersedia.
6. Opsi coba kembali hanya dapat diberikan apabila transaksi sebelumnya telah dipastikan gagal dan aman untuk diulang.
7. Pengguna harus dapat memeriksa detail transaksi sebelum mengulangi transaksi.
8. Informasi status pada halaman hasil transaksi dan riwayat harus konsisten.
9. Informasi penyebab kendala hanya boleh ditampilkan sebagai penyebab teridentifikasi apabila didukung data sistem.
10. Akses pusat bantuan harus tersedia ketika kendala tidak dapat diselesaikan melalui panduan mandiri.

---

## 8. User Stories

### US-01: Memahami Status Transaksi

Sebagai pengguna DANA yang mengalami kendala transfer, saya ingin melihat apakah transaksi berhasil, gagal, atau sedang diproses, sehingga saya mengetahui kondisi transaksi sebelum mengambil tindakan selanjutnya.

### US-02: Memahami Informasi Kendala

Sebagai pengguna DANA yang menerima pesan kendala, saya ingin mendapatkan penjelasan yang mudah dipahami berdasarkan informasi yang tersedia, sehingga saya dapat memahami kondisi yang sedang terjadi.

### US-03: Mendapatkan Panduan Penanganan

Sebagai pengguna DANA yang mengalami kendala transfer, saya ingin mendapatkan panduan tindakan yang sesuai dengan status transaksi, sehingga saya mengetahui langkah yang tepat untuk dilakukan.

### US-04: Memeriksa Detail Transaksi

Sebagai pengguna DANA, saya ingin membuka detail transaksi yang mengalami kendala, sehingga saya dapat memeriksa informasi transaksi sebelum menentukan tindakan berikutnya.

### US-05: Mengulangi Transaksi dengan Aman

Sebagai pengguna DANA yang transaksinya telah dipastikan gagal, saya ingin mendapatkan opsi untuk mencoba kembali apabila aman, sehingga saya dapat mengulangi transfer tanpa meningkatkan risiko transaksi ganda.

### US-06: Mengakses Pusat Bantuan

Sebagai pengguna DANA yang tidak dapat menyelesaikan kendala secara mandiri, saya ingin mengakses pusat bantuan dari halaman informasi kendala, sehingga saya dapat memperoleh bantuan lebih lanjut.

---

## 9. Information Architecture

### 9.1 Struktur Kategori Utama

Berdasarkan *Card Sorting Mini Exercise* pada Pertemuan 09, fitur dikelompokkan menjadi tiga kategori:

**Kategori 1 – Transaksi Utama**
- Transfer Bank
- Input Rekening Tujuan
- Input Nominal Transfer
- Konfirmasi Transfer
- Verifikasi PIN

**Kategori 2 – Informasi dan Status Transaksi**
- Status Transaksi
- Informasi Penyebab Kendala
- Panduan Penanganan Kendala
- Riwayat atau Mutasi Transaksi
- Detail Transaksi
- Opsi Coba Kembali

**Kategori 3 – Bantuan dan Dukungan**
- Pusat Bantuan
- Panduan Transfer
- Informasi Kendala Transaksi
- Layanan Pelanggan

### 9.2 Sitemap Usulan

```text
[HOME / DASHBOARD]
│
├── [TRANSFER]
│   ├── Input Rekening Tujuan
│   ├── Input Nominal Transfer
│   ├── Konfirmasi Transfer
│   ├── Verifikasi PIN
│   └── [HASIL TRANSAKSI]
│       ├── Status Transaksi
│       └── [INFORMASI KENDALA]
│           ├── Penjelasan Kendala
│           ├── Panduan Penanganan
│           ├── Detail Transaksi
│           ├── Opsi Coba Kembali (jika aman)
│           └── Pusat Bantuan
│
├── [RIWAYAT / MUTASI]
│   ├── Daftar Transaksi
│   └── Detail Transaksi
│
└── [PUSAT BANTUAN]
    ├── Panduan Transfer
    ├── Informasi Kendala
    └── Layanan Pelanggan
```

---

## 10. Scope

### 10.1 In Scope

- Menampilkan status transaksi transfer.
- Menampilkan informasi kendala berdasarkan data yang tersedia.
- Menyediakan panduan penanganan sesuai status transaksi.
- Menyediakan akses ke detail dan riwayat transaksi.
- Menyediakan opsi coba kembali dengan pemeriksaan keamanan status transaksi.
- Menyediakan akses pusat bantuan dari halaman informasi kendala.
- Menyusun informasi dan navigasi untuk mendukung proses pemulihan kendala transfer.

### 10.2 Out of Scope

- Mengubah keseluruhan proses bisnis transfer DANA.
- Mengubah kebijakan biaya, limit, atau ketentuan transfer.
- Mengganti sistem inti pemrosesan transaksi atau jaringan antarbank.
- Menentukan penyebab gangguan teknis tanpa data dari sistem terkait.
- Menjamin seluruh transaksi selalu berhasil atau bebas gangguan.
- Mengembangkan chatbot atau diagnosis berbasis AI.
- Menambahkan fitur baru yang tidak berkaitan langsung dengan informasi dan pemulihan kendala transfer.

---

## 11. Assumptions and Dependencies

### 11.1 Assumptions

- Pengguna telah memiliki akun DANA dan dapat mengakses fitur transfer.
- Sistem pemrosesan transaksi menyediakan status atau mekanisme pemeriksaan status yang dapat digunakan.
- Informasi kendala yang ditampilkan dibatasi pada informasi yang dapat diverifikasi.
- Pengguna membutuhkan informasi yang jelas sebelum mencoba kembali transaksi.
- Persona dan insight yang belum didukung data wawancara aktual masih bersifat sementara.

### 11.2 Dependencies

- Sistem pemrosesan dan pencatatan transaksi.
- Sumber data status transaksi yang berwenang.
- Layanan riwayat atau mutasi transaksi.
- Mekanisme keamanan untuk mencegah transaksi ganda.
- Sistem autentikasi dan otorisasi pengguna.
- Pusat bantuan atau layanan pelanggan.
- Kolaborasi tim produk, UX/UI, backend, frontend, QA, dan pihak operasional terkait.

---

## 12. Expected Deliverables

Rancangan produk diharapkan menghasilkan:

1. Alur pengguna ketika transfer mengalami kendala.
2. Desain halaman hasil transaksi.
3. Desain tampilan status Berhasil, Gagal, dan Sedang Diproses.
4. Desain halaman atau modal informasi kendala.
5. Desain panduan penanganan sesuai kondisi transaksi.
6. Akses detail dan riwayat transaksi.
7. Desain opsi coba kembali dengan kondisi keamanan yang jelas.
8. Akses pusat bantuan dari halaman kendala.
9. Sitemap dan struktur informasi fitur.
10. Prototipe untuk pengujian usability.

---

## 13. Product Acceptance Criteria

Produk atau prototipe dinyatakan memenuhi kebutuhan awal apabila:

1. Pengguna dapat membedakan status Berhasil, Gagal, dan Sedang Diproses melalui informasi yang ditampilkan.
2. Pesan kendala menjelaskan kondisi berdasarkan informasi yang tersedia dan tidak mengarang penyebab.
3. Pengguna dapat menemukan panduan tindakan dari halaman informasi kendala.
4. Panduan yang diberikan tidak bertentangan dengan status transaksi.
5. Pengguna dapat membuka detail transaksi dari halaman hasil atau informasi kendala.
6. Pengguna dapat menemukan riwayat transaksi.
7. Opsi coba kembali tidak ditampilkan sebagai tindakan langsung ketika status transaksi masih diproses atau belum pasti.
8. Pengguna dapat menemukan akses pusat bantuan.
9. Informasi status disajikan secara konsisten pada halaman hasil dan riwayat transaksi.
10. Dalam pengujian usability, peserta dapat memahami status dan memilih tindakan yang sesuai dengan skenario yang diberikan.

---

## 14. Risks and Open Questions

### 14.1 Risks

| Risiko | Dampak | Mitigasi Usulan |
|---|---|---|
| Status transaksi terlambat diperbarui | Pengguna dapat salah memahami kondisi transaksi. | Tampilkan bahwa status sedang diperiksa dan sediakan pembaruan status. |
| Penyebab kendala tidak tersedia | Sistem berisiko menampilkan penjelasan yang tidak akurat. | Gunakan pesan netral bahwa penyebab belum dapat dipastikan. |
| Pengguna mengulangi transaksi saat status belum pasti | Berpotensi menimbulkan transaksi ganda. | Batasi opsi coba kembali sampai status gagal dan keamanan pengulangan terkonfirmasi. |
| Informasi pada halaman dan riwayat tidak konsisten | Menurunkan kepercayaan pengguna. | Gunakan sumber status transaksi yang konsisten. |
| Panduan tidak sesuai dengan kondisi aktual | Pengguna mengambil tindakan yang keliru. | Validasi aturan panduan bersama tim teknis dan operasional. |

### 14.2 Open Questions

1. Data status transaksi apa saja yang dapat disediakan oleh sistem pemrosesan?
2. Apakah sistem dapat membedakan jenis kendala secara andal, atau hanya dapat menyampaikan bahwa status belum dapat dipastikan?
3. Mekanisme apa yang digunakan untuk memastikan transaksi aman diulangi?
4. Informasi transaksi apa yang boleh ditampilkan pada halaman kendala sesuai kebijakan keamanan dan privasi?
5. Bagaimana alur eskalasi ke layanan pelanggan jika status transaksi tidak kunjung jelas?

Pertanyaan tersebut perlu dijawab bersama pemangku kepentingan produk dan teknis sebelum implementasi.

---

## 15. End of Document

**PRD v1.0 – Draft**

Dokumen ini merupakan PRD usulan berdasarkan rangkaian analisis UX Pertemuan 01–09. Dokumen perlu diperbarui setelah hasil wawancara aktual, validasi kebutuhan, evaluasi teknis, dan pengujian prototipe tersedia.
