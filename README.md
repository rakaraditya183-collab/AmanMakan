# AmanMakan — Cek Bahan Alergen & Kimia Kemasan Makanan

Karya untuk **IT 9.0 Competition (Dinus Fest 2027)** — Kategori Front-End (SMA/SMK Sederajat).
Sub-Tema: **Pelayanan Masyarakat (Public Service)**.

## Tujuan Website
**AmanMakan** membantu orang tua, keluarga, dan masyarakat umum memeriksa komposisi makanan maupun minuman kemasan secara cepat sebelum dikonsumsi. Istilah teknis atau kode bahan tambahan pangan (seperti *kasein*, *E102/tartrazin*, *HFCS*, *BHA/BHT*, atau *sulfit*) diterjemahkan menjadi bahasa yang sederhana beserta status keamanannya.

## Fitur Utama
1. **Scan Foto Komposisi (OCR):** Membaca teks label komposisi makanan langsung dari foto menggunakan **Tesseract.js** (`ind+eng`) langsung di browser tanpa perlu upload ke server.
2. **Detektor Alergi & Zat Tambahan:** Mencocokkan daftar bahan dengan profil alergi pengguna (**Susu**, **Kacang/Kedelai**, **Gluten/Gandum**, dan **Anak-Anak/Sensitif Pewarna**) sekaligus mendeteksi gula tersembunyi, pengawet, pemanis buatan, lemak trans, serta bahan non-pangan atau tabel nilai gizi.
3. **17 Contoh Produk 1-Klik:** Pengujian cepat menggunakan contoh komposisi produk populer (snack keju, minuman jeruk, biskuit, mi instan, sosis, es krim, minuman energi, dan lainnya).
4. **Indikator Keamanan & Dashboard:** Ringkasan status yang jelas (**Relatif Aman**, **Perlu Dibatasi**, **Tidak Disarankan / Pemicu Alergi**) lengkap dengan statistik pengecekan di tampilan dashboard.
5. **Kamus Istilah Kemasan Populer:** Daftar istilah bahan, alergen, dan kode E-number dari database yang dilengkapi kolom pencarian dan filter kategori.
6. **Bagikan ke WhatsApp & Riwayat:** Kirim ringkasan hasil pengecekan ke grup keluarga melalui WhatsApp dan simpan hingga 5 riwayat pengecekan terakhir di `localStorage` (mendukung cek ulang & hapus riwayat).

## Panduan Indikator Keamanan
- 🟢 **Aman:** Bahan umum atau bahan tambahan pangan yang relatif aman dikonsumsi dalam batas wajar.
- 🟡 **Waspada / Batasi:** Mengandung pengawet, pewarna sintetis, pemanis buatan, lemak olahan, atau gula tersembunyi yang sebaiknya dibatasi.
- 🔴 **Alergi / Bahaya:** Mengandung pemicu alergi sesuai profil yang dipilih atau bahan berisiko tinggi.

## Struktur Proyek
```text
AmanMakan/
├── index.html        # Struktur halaman utama (Hero, Cek Komposisi, Kamus, Riwayat)
├── css/
│   └── style.css     # Desain tema Clean Health-Tech Dashboard & animasi UI
├── js/
│   ├── database.js   # Database bahan kimia, alergen, gula tersembunyi & contoh produk
│   ├── analyzer.js   # Logika OCR Tesseract.js, analisis bahan & bagikan WhatsApp
│   ├── main.js       # Navigasi mobile, render kamus populer & manajemen riwayat
│   └── ui.js         # Interaksi dashboard, pratinjau chip bahan, filter kamus & statistik
└── README.md         # Dokumentasi proyek
```

## Pembagian Tugas Tim (4 Orang)
- **Anggota 1:** Database Kamus Bahan, Alergen & Contoh Produk (`js/database.js`)
- **Anggota 2:** UI/UX, Dashboard, Navbar, Animasi & Hero (`css/style.css`, `js/ui.js`, & `#hero` di `index.html`)
- **Anggota 3:** Logika Scan Foto OCR, Analisis Alergi & Share WhatsApp (`js/analyzer.js` & `#cek`)
- **Anggota 4:** Menu Mobile, Kamus Populer, Riwayat Pengecekan & Dokumentasi (`js/main.js`, `#kamus`, `#riwayat`, & `README.md`)
- **Proposal, Validasi Pengguna, & Video Demo:** Dikerjakan bersama-sama oleh seluruh anggota tim.

## Cara Menjalankan
1. Unduh atau clone repository ini.
2. Buka folder proyek di VS Code, lalu jalankan menggunakan ekstensi **Live Server** (atau buka file `index.html` langsung di browser modern).
3. Pastikan perangkat terhubung ke internet saat pertama kali membuka halaman agar **Tailwind CSS CDN**, **Google Fonts (Plus Jakarta Sans)**, dan pustaka **Tesseract.js** dapat dimuat dengan sempurna.

## Catatan Penggunaan AI & Disclaimer
- Proyek ini memanfaatkan bantuan AI sebagai alat bantu pengembangan struktur kode dan telah ditinjau, disesuaikan, serta dipahami oleh seluruh anggota tim.
- Informasi pada aplikasi ini bersifat **edukasi awal** dan **bukan pengganti label asli kemasan maupun saran medis** dari tenaga kesehatan profesional.
