# Project Context: Website Profil Desa Wisata "Nepal van Java (Dusun Butuh)"

## 1. Ringkasan Proyek
* **Nama Proyek:** Website Resmi Profil & Pariwisata Dusun Butuh, "Nepal van Java" Magelang.
* **Jenis Website:** Company Profile / Website Statis (Informatif & Promosi Pariwisata).
* **Target Audiens:** Wisatawan domestik & internasional, investor lokal.
* **Tujuan Utama:** Mempromosikan keindahan alam dan perumahan unik Dusun Butuh, produk pertanian sayuran lokal, serta menyediakan akses informasi kontak/pemesanan WhatsApp yang mudah.

## 2. Arsitektur & Tech Stack
Proyek ini dibangun menggunakan pendekatan "Vanilla Framework" dengan bantuan **Vite.js** sebagai server pengembangan (*local development server*) dan bundler untuk pengoptimalan aset (minifikasi HTML/CSS/JS, bundling modul, dan cache hashing) agar performa maksimal, SEO friendly, dan mudah di-deploy ke Vercel.
* **Frontend:** HTML5 (Semantik), CSS3 (Variabel & Flexbox/Grid), JavaScript murni (Vanilla ES6).
* **Development & Bundler:** Vite.js (untuk Hot Module Replacement di local server & bundling aset teroptimasi ke `/dist`).
* **Deployment:** Vercel (Statis - menyajikan direktori `/dist` hasil kompilasi Vite).
* **Interaktivitas:** Manipulasi DOM dasar, routing dinamis client-side (`detail-router.js`), integrasi API WhatsApp (`wa.me`).

## 3. Struktur Direktori Proyek
AI harus mematuhi dan mengikuti struktur folder berikut:

/ (Root)
├── project-context.md       <- Dokumen ini (Otak AI)
├── package.json             <- Dependensi NPM & skrip eksekusi Vite
├── vite.config.js           <- Konfigurasi input halaman multi-page Vite
├── index.html               <- Landing Page (Utama)
│
├── /pages                   <- Semua halaman statis lainnya
│   ├── destinasi.html       <- Daftar spot foto/objek (Teras Nepal, Taman Depok, dll.)
│   ├── detail-destinasi.html<- Halaman detail per tempat wisata (dinamis via script)
│   ├── kontak.html          <- Halaman kontak (WhatsApp Integration)
│   └── umkm.html            <- Halaman katalog hasil bumi & UMKM lokal
│
├── /components              <- Draft komponen global (Sebelum disatukan)
│   ├── navbar.html          <- Draft struktur Navbar
│   ├── footer.html          <- Draft struktur Footer
│   └── card-wisata.html     <- Draft desain kartu destinasi
│
└── /assets                  <- Pusat file aset statis
    ├── /css
    │   ├── base.css         <- Definisikan variabel warna palet Santorini, font dasar
    │   ├── layout.css       <- Desain Navbar/Footer (Kombinasi Biru Tua-Putih)
    │   └── pages.css        <- Desain konten spesifik per halaman
    ├── /js
    │   ├── main.js          <- Logika global (Mobile menu toggle, scroll effects)
    │   ├── wa-handler.js    <- Logika pengiriman form kontak ke WhatsApp
    │   └── detail-router.js <- Logika dynamic routing & render detail destinasi
    └── /images              <- Manajemen gambar/media (Gunakan foto Dusun Butuh/Sumbing)

## 4. Aturan Penulisan Kode & Desain (Design System)
* **Kombinasi Unik:** Konten dan visual utama (gambar) harus menonjolkan panorama alam Nepal van Java. Namun, *estetika desain* (elemen UI, tipografi, warna dasar) menggunakan palet warna segar khas Mediterania (Santorini) yang dilampirkan pengguna.
* **Warna Tema (CSS Variables) - Wajib Masuk di `base.css`:**
  * `--bg-main: #F5FEFF;` -> Latar belakang bersih/langit.
  * `--bg-accent: #AAC0E1;` -> Overlay lembut/area sekunder.
  * `--text-primary: #0E2F76;` -> Teks judul/utama, warna latar belakang header.
  * `--text-secondary: #FFF;` -> Teks kontras pada latar belakang biru tua.
  * `--color-cta: #0E2F76;` -> Warna tombol utama.
* **Responsivitas:** Wajib Mobile-First Approach. Gunakan Flexbox dan CSS Grid. Jangan gunakan framework CSS eksternal (Bootstrap/Tailwind).
* **Navbar (Header/Footer):**
  * **Header/Navbar:** Latar belakang biru tua (`--text-primary`), teks putih, dengan drop-down menu yang bersih. Masukkan logo ikonik minimalis.
  * **Footer:** Gunakan palet biru tua atau biru muda. Tampilkan info kontak (WhatsApp, Google Maps), tautan media sosial, dan hak cipta. Sesuaikan fungsionalitas seperti website desa lainnya.
* **Separation of Concerns:** Tidak ada tag `<style>` atau `<script>` dalam bodi HTML. Isolasi semua kode di foldernya masing-masing.

## 5. Aturan UI/UX Ketat (Anti-Template & Anti-Slop) 
Saat menulis CSS, AI DILARANG menggunakan gaya template generik. Patuhi aturan ini:
1. **White-Space:** Desain harus lega. Gunakan padding/margin besar (min. `4rem` untuk padding section).
2. **Shadows:** Dilarang menggunakan shadow hitam pekat. Gunakan bayangan besar yang sangat pudar dengan warna biru gelap dari palet Santorini: `box-shadow: 0 20px 40px rgba(14, 47, 118, 0.08);`.
3. **Border-Radius:** Hindari sudut melengkung ekstrem seperti pil. Gunakan kelengkungan halus yang konsisten, misal `border-radius: 12px;` untuk semua kartu dan gambar.
4. **Tipografi Modern:** Gunakan hierarki teks kontras tinggi. H1 besar dan tebal, sub-teks lebih kecil dengan `line-height` minimal 1.6.
5. **Transisi:** Semua elemen yang bisa diklik (tombol, tautan, kartu) HARUS memiliki transisi halus menggunakan `transition: all 0.3s ease;`.

## 6. Alur Kerja Perintah (Prompting Workflow)
Setiap kali menerima perintah:
1. Baca file `project-context.md` ini terlebih dahulu.
2. Buat komponen kecilnya di folder `/components` (misal: Navbar).
3. Tulis CSS di file yang sesuai di `/assets/css/`.
4. Berikan kode yang bersih, terdokumentasi dengan komentar.