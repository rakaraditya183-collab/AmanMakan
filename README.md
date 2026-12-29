# AmanMakan — Cek Bahan Alergen & Kimia Kemasan Makanan

Karya untuk **IT 9.0 Competition (Dinus Fest 2027)** — Kategori Front-End (SMA/SMK Sederajat).
Sub-Tema: **Pelayanan Masyarakat (Public Service)**.

## Fitur Utama
1. **Scan Foto Komposisi (OCR):** Membaca teks label komposisi makanan langsung dari foto menggunakan Tesseract.js di browser.
2. **Detektor Alergi & Gula Tersembunyi:** Mencocokkan komposisi dengan profil alergi pengguna (Susu, Kacang, Gluten, Anak-Anak) serta mendeteksi gula tersembunyi.
3. **Indikator Keamanan & Kamus Bahasa Awam:** Penjelasan bahan dengan status 🟢 Aman, 🟡 Waspada, 🔴 Bahaya Alergi.
4. **Bagikan ke WhatsApp & Riwayat:** Kirim peringatan ke grup keluarga dan simpan riwayat pengecekan di `localStorage`.

## Pembagian Tugas Tim (4 Orang — Semua Mengerjakan Website)
- **Anggota 1:** Database Kamus Bahan & Contoh Produk (`js/database.js`)
- **Anggota 2:** UI/UX, Landing Page, Navbar & Footer (`css/style.css` & `#hero` di `index.html`)
- **Anggota 3:** Logika Scan Foto OCR, Analisis Alergi & Share WhatsApp (`js/analyzer.js` & `#cek`)
- **Anggota 4:** Kamus Populer, Riwayat Pengecekan, Navigasi Mobile & Dokumentasi (`js/main.js`, `#kamus`, `#riwayat`, & `README.md`)
- **Proposal, Validasi 3 Pengguna, & Video Demo:** Dikerjakan bersama-sama oleh seluruh tim.

## Cara Menjalankan
Buka file `index.html` langsung di browser, atau gunakan ekstensi **Live Server** di VS Code.

## Catatan Penggunaan AI
Proyek ini menggunakan bantuan AI sebagai alat bantu penulisan struktur awal kode dan telah dimodifikasi serta dipahami oleh seluruh anggota tim.
