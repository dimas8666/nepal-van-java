# Website Resmi Profil & Pariwisata "Nepal van Java" (Dusun Butuh)

Website Resmi Company Profile dan Pariwisata Dusun Butuh, Kaliangkrik, Magelang. Dibuat dengan antarmuka yang modern, responsif, dan performa tinggi menggunakan pendekatan **Vanilla Framework** yang diintegrasikan dengan **Vite.js** sebagai server pengembangan dan bundler aset.

Situs ini menggunakan skema desain visual yang segar bertema **Santorini (Mediterania Blue-White)** yang dipadukan dengan dokumentasi panorama alam dan kearifan lokal Dusun Butuh, Gunung Sumbing.

---

## 🚀 Fitur Utama

1. **Desain UI/UX Premium (Santorini Theme)**: Perpaduan warna biru laut Santorini (`#0E2F76`), biru langit lembut (`#AAC0E1`), latar bersih (`#F5FEFF`), dan tipografi modern *Plus Jakarta Sans*.
2. **Navigasi Responsif (Mobile-First)**: Menu navigasi responsif yang dilengkapi transisi menu laci (*slide-out drawer*) pada perangkat HP dan menu dropdown pada desktop.
3. **Efek Scroll Interaktif (Glassmorphism)**: Navigasi header yang menyusut secara dinamis dan berubah transparan berkabut saat halaman digulir ke bawah.
4. **Detail Destinasi Dinamis (Client-Side Router)**: Memuat halaman detail spot secara dinamis menggunakan satu file template (`detail-destinasi.html`) berdasarkan URL parameter `?spot=slug` yang dicocokkan dengan database lokal.
5. **Katalog Hasil Bumi & UMKM Lokal**: Menampilkan produk unggulan (Kopi Arabika, Sayuran Segar Sumbing, Stroberi, Madu Hutan) dilengkapi tombol order langsung via WhatsApp.
6. **Formulir Kontak Terintegrasi WhatsApp**: Formulir interaktif yang secara otomatis memformat input Nama, Subjek, dan Pesan pengunjung menjadi format teks terstruktur sebelum membuka tab WhatsApp API.

---

## 🛠️ Tech Stack & Dependensi

* **Frontend**: HTML5 Semantik, CSS3 (Custom Variables, Grid, Flexbox), JavaScript Modern (ES6).
* **Development Server & Bundler**: Vite.js (v5.x).
* **Dependency Manager**: npm / Node.js.
* **Deployment Target**: Vercel / Netlify (Statik).

---

## 📁 Struktur Folder Proyek

```text
nepal-van-java/
├── assets/
│   ├── css/
│   │   ├── base.css         # Variabel warna Santorini, reset CSS & font
│   │   ├── layout.css       # Layout global, header sticky, menu, & footer
│   │   └── pages.css        # Desain visual hero, kartu spot, form & grid UMKM
│   └── js/
│       ├── main.js          # Menu burger, dropdown mobile, & efek scroll header
│       ├── wa-handler.js    # Pengarah form kontak & booking ke WhatsApp API
│       └── detail-router.js # Router client-side untuk render detail spot wisata
├── components/              # Draf potongan komponen HTML
│   ├── navbar.html
│   ├── footer.html
│   └── card-wisata.html
├── pages/                   # Halaman-halaman pendukung website
│   ├── destinasi.html       # Daftar lengkap spot wisata
│   ├── detail-destinasi.html# Halaman detail spot dinamis
│   ├── kontak.html          # Halaman formulir kontak & peta Google Maps
│   └── umkm.html            # Katalog produk pertanian warga
├── index.html               # Halaman Beranda (Landing Page Utama)
├── package.json             # File konfigurasi npm script & dev dependencies
├── vite.config.js           # Konfigurasi entry points multi-page Vite.js
├── project-context.md       # Spesifikasi & context web (AI Otak)
└── README.md                # Panduan instruksi ini
```

---

## ⚙️ Panduan Menjalankan Proyek di Localhost

Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di komputer Anda sebelum memulai.

### 1. Instalasi Dependensi (Vite.js)
Buka terminal/Command Prompt Anda di direktori proyek ini, lalu jalankan perintah berikut untuk mengunduh modul pengembang:
```bash
npm install
```

### 2. Menjalankan Server Pengembangan Lokal
Setelah proses instalasi selesai, jalankan perintah berikut untuk menyalakan server Vite:
```bash
npm run dev
```
Terminal akan menampilkan tautan server lokal Anda (biasanya **`http://localhost:5173/`**). Buka tautan tersebut di browser Anda.

*Tips: Server ini dilengkapi fitur Hot Module Replacement (HMR). Setiap kali Anda mengedit HTML, CSS, atau JavaScript, tampilan browser Anda akan langsung diperbarui secara otomatis tanpa perlu melakukan refresh manual.*

### 3. Kompilasi Produksi (Build for Production)
Jika Anda ingin mengekspor website ini menjadi aset statis terkompresi yang siap diunggah ke Vercel/cPanel, jalankan perintah:
```bash
npm run build
```
Vite akan secara otomatis melakukan minifikasi kode, mengoptimalkan aset, menambahkan cache hashing pada file CSS/JS untuk mencegah caching usang di browser pengunjung, lalu menyimpannya dalam folder **`/dist`**.

### 4. Pratinjau Hasil Build Produksi
Untuk menguji performa dan struktur file `/dist` secara lokal sebelum mengunggahnya, gunakan perintah:
```bash
npm run preview
```
Akses alamat localhost baru yang ditampilkan di browser untuk memverifikasi fungsionalitas keseluruhan halaman.

---

## 🤝 Kontribusi & Hak Cipta
Desain website ini dibuat dengan dedikasi penuh untuk mempromosikan wisata Dusun Butuh Kaliangkrik, Magelang. Hak Cipta &copy; 2026 Desa Wisata Nepal van Java.
