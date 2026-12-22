# BelajarPas — Kuis Gaya Belajar

Produk digital **fiktif** untuk tugas latihan desain & pengembangan web dengan bantuan AI. Dibangun untuk siswa SMA dan mahasiswa agar sederhana, jelas, ramah layar HP (mobile-first), dan langsung berfungsi tanpa login, database, maupun penyimpanan data.

## Fitur Utama

- **Landing page (5 bagian):** Hero + tombol **Mulai Kuis**, masalah pelajar, 3 manfaat, 3 langkah cara kerja, dan ajakan kedua (**Mulai Kuis Sekarang**).
- **Kuis 8 pertanyaan:** Satu pertanyaan per layar, indikator progres (`X dari 8` + progress bar), pengacakan urutan opsi (`A/B/C`) dengan Fisher-Yates, tombol **Kembali**, dan wajib memilih sebelum lanjut.
- **Formulir demo:** Validasi Nama wajib diisi & format Email, disertai keterangan bahwa data tidak disimpan atau dikirim.
- **Hasil & tips:** Sapaan personal (aman dengan `textContent`), skor ketiga gaya, dukungan **Gaya Campuran** saat skor tertinggi seri beserta tips masing-masing gaya, tombol **Ulangi kuis**, serta disclaimer ilmiah yang jujur.

## Struktur Folder

```text
BelajarPass/
├── index.html               # Struktur HTML semantik
├── css/
│   └── styles.css           # Styling mobile-first di atas Bootstrap 5.3
├── js/
│   ├── data.js              # Profil gaya belajar, tips, & 8 pertanyaan
│   └── app.js               # State, pengacakan, validasi, & render hasil
├── .gitignore
└── README.md
```

## Menjalankan Secara Lokal

Tidak memerlukan build tool atau server lokal. Cukup buka `index.html` langsung di browser (memerlukan koneksi internet untuk memuat Bootstrap 5.3 CDN dan Google Fonts `Plus Jakarta Sans`).

## Deploy ke Vercel

Proyek ini adalah situs statis murni tanpa proses build:

- **Framework Preset:** `Other`
- **Build Command:** *(kosongkan)*
- **Output Directory:** *(kosongkan / `.`)*
- **Root Directory:** `./`

## Catatan

Ini adalah proyek fiktif/demo. Tidak ada login, database, `localStorage`, maupun pengiriman data ke server. Hasil kuis hanya gambaran preferensi belajar, bukan diagnosis resmi.
