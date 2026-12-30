# AmanMakan — Cek Bahan Alergen & Kimia Kemasan Makanan

Karya untuk **IT 9.0 Competition (Dinus Fest 2027)** — Kategori Front-End (SMA/SMK Sederajat).  
Sub-Tema: **Pelayanan Masyarakat (Public Service)**.

## Tujuan Website
**AmanMakan** membantu orang tua, keluarga, dan masyarakat umum memeriksa daftar komposisi makanan dan minuman kemasan secara cepat sebelum dikonsumsi. Istilah teknis maupun kode bahan tambahan pangan (seperti *kasein*, *whey*, *E102/tartrazin*, *HFCS*, *BHA/BHT*, atau *sulfit*) diterjemahkan menjadi penjelasan bahasa Indonesia yang sederhana beserta tingkat keamanannya.

## Fitur Utama
1. **Scan Foto & Buka Kamera Langsung (OCR):** Membaca teks label komposisi makanan langsung dari unggahan foto maupun kamera perangkat (`Buka Kamera` → `Ambil Foto & Scan`) menggunakan **Tesseract.js** (`ind+eng`) di sisi browser tanpa mengirim gambar ke server, lengkap dengan deteksi tabel nilai gizi dan benda non-pangan.
2. **Detektor Profil Alergi & Zat Tambahan:** Mencocokkan daftar bahan terhadap **48 entri kamus bahan** di database (alergen susu, kacang/kedelai, gluten/gandum, telur, seafood, wijen, mustard, seledri, jagung, gula tersembunyi, pengawet, pewarna sintetis, pemanis buatan, lemak olahan, stimulan, hingga aditif kode E-number) dengan 4 pilihan profil di antarmuka (**Alergi Susu**, **Alergi Kacang/Kedelai**, **Alergi Gluten/Gandum**, dan **Anak-Anak/Sensitif Pewarna**).
3. **Contoh Produk 1-Klik:** Tersedia tombol cepat **Snack Keju** dan **Minuman Jeruk** pada halaman Cek Komposisi (didukung 17 preset contoh produk di `js/database.js`) untuk mencoba analisis secara instan.
4. **Indikator Keamanan & Dashboard:** Ringkasan status yang jelas (**Relatif Aman**, **Perlu Dibatasi**, **Tidak Disarankan / Pemicu Alergi**) disertai tampilan dashboard responsif dan statistik ringkas riwayat di Beranda.
5. **Kamus Istilah Kemasan Populer (`#kamus`):** Menampilkan seluruh daftar bahan, alergen, dan kode E-number yang tersebar ke dalam **11 kelompok kategori** (Susu, Kacang & Kedelai, Gluten, Telur & Seafood, Alergen Lain, Gula & Pemanis, Pewarna, Pengawet, Penyedap & Lemak, Stimulan & Khusus, serta Aditif & Nutrisi), lengkap dengan pencarian semua alias/kode E-number dan tombol **Uji di Cek Komposisi**.
6. **Bagikan ke WhatsApp & Riwayat (`#riwayat`):** Kirim ringkasan hasil pengecekan ke WhatsApp (`wa.me`) dan simpan hingga **5 riwayat pengecekan terakhir** secara otomatis di `localStorage` (`amanmakan_history`) tanpa duplikasi berulang, lengkap dengan tombol **Cek Ulang** (memulihkan komposisi beserta profil alergi), **Hapus** satuan, dan **Hapus Semua Riwayat**.

## Panduan Indikator Keamanan
- 🟢 **Aman:** Bahan umum atau bahan tambahan pangan yang relatif aman dikonsumsi dalam batas wajar.
- 🟡 **Waspada / Batasi:** Mengandung pengawet, pewarna sintetis, pemanis buatan, lemak olahan, atau gula tersembunyi yang sebaiknya dibatasi.
- 🔴 **Alergi / Bahaya:** Mengandung pemicu alergi sesuai profil yang dipilih atau bahan berisiko tinggi (seperti BHA/BHT).

## Struktur Proyek
```text
AmanMakan/
├── index.html        # Struktur halaman utama (Navbar, Hero, Cek Komposisi, Kamus, Riwayat, Footer)
├── css/
│   └── style.css     # Desain tema Clean Health-Tech Dashboard & animasi UI
├── js/
│   ├── database.js   # Database 48 kelompok bahan/alergen/kode E & 17 contoh produk
│   ├── analyzer.js   # Logika kamera langsung, OCR Tesseract.js, analisis & share WhatsApp
│   ├── main.js       # Menu mobile, kamus populer terkelompok & manajemen riwayat (localStorage)
│   └── ui.js         # Mode dashboard, pratinjau chip bahan, tampilan kamus & statistik riwayat
└── README.md         # Dokumentasi proyek
```

## Pembagian Tugas Tim (4 Orang)
- **Anggota 1:** `js/database.js` — Tambah daftar bahan, alergen, dan contoh produk.
- **Anggota 2:** `css/style.css` + Navbar, `#hero` (serta peningkatan UI/UX di `js/ui.js`) — Rapikan tampilan & animasi.
- **Anggota 3:** `js/analyzer.js` — Fitur buka kamera, scan OCR, logika analisis komposisi, & share WhatsApp.
- **Anggota 4:** `js/main.js` + `#kamus`, `#riwayat`, & `README.md` — Menu mobile, kamus populer, riwayat pengecekan, & dokumentasi.
- **Proposal, Validasi Pengguna, & Video Demo:** Dikerjakan bersama-sama oleh seluruh anggota tim.

## Cara Menjalankan & Menguji
1. Unduh atau clone repository ini ke perangkat Anda.
2. Buka folder proyek di VS Code, lalu jalankan menggunakan ekstensi **Live Server** (`http://127.0.0.1` / `localhost`) agar fitur **Buka Kamera** diizinkan oleh browser (membuka lewat `file://` dapat memblokir akses kamera pada sebagian browser).
3. Pastikan perangkat terhubung ke internet saat membuka halaman agar **Tailwind CSS CDN**, **Google Fonts (`Plus Jakarta Sans`)**, dan pustaka **Tesseract.js** termuat dengan baik.
4. Uji alur utama:
   - Buka menu **Cek Komposisi**, pilih profil alergi, klik **Contoh: Snack Keju**, unggah foto label, atau gunakan **Buka Kamera** → **Ambil Foto & Scan**, lalu klik **Analisis Keamanan Bahan**.
   - Buka menu **Kamus Bahan**, uji filter kelompok kategori (misalnya *Susu*, *Pewarna*, *Pengawet*, *Gula & Pemanis*), ketik kata kunci (misalnya `whey`, `E102`, `HFCS`), dan uji tombol **Uji di Cek Komposisi**.
   - Buka menu **Riwayat**, pastikan hasil pengecekan tersimpan (maksimal 5 dan tidak menumpuk duplikat saat klik analisis ulang), lalu uji tombol **Cek Ulang**, **Hapus**, dan **Hapus Semua Riwayat**.

## Catatan Penggunaan AI & Disclaimer
- Proyek ini memanfaatkan bantuan AI sebagai alat bantu pengembangan struktur kode dan telah ditinjau, disesuaikan, serta dipahami oleh seluruh anggota tim.
- Informasi pada aplikasi ini bersifat **edukasi awal** dan **bukan pengganti label asli kemasan maupun saran medis** dari tenaga kesehatan profesional.
