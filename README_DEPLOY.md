# Deploy Guide — Nepal van Java

## Menjalankan Lokal

```bash
npm install
npm run dev       # Development server (http://localhost:5173)
npm run build     # Build production ke /dist
npm run preview   # Preview hasil build lokal
```

## Push ke GitHub

```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

## Deploy ke Vercel

### Langkah Import Project

1. Buka https://vercel.com/new
2. Pilih "Import Git Repository"
3. Hubungkan akun GitHub, pilih repository **nepal-van-java**
4. Konfigurasi akan terdeteksi otomatis dari `vercel.json`

### Konfigurasi Vercel

| Setting | Value |
|---------|-------|
| Framework Preset | **Vite** |
| Root Directory | `.` (root) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version | 18.x atau lebih baru |

### Environment Variables

Project ini **tidak membutuhkan environment variables**. Tidak ada API key, database, atau secret yang digunakan.

### Setelah Deploy

- Semua halaman bersifat statis (HTML/CSS/JS murni)
- Navigasi menggunakan path absolut (`/pages/profil.html`, dll.)
- Asset di-hash oleh Vite untuk cache busting otomatis
- Vercel akan serve file dari `/dist` dengan CDN global

## Teknologi

- HTML5, CSS3, Vanilla JavaScript (ES6 Modules)
- Vite 5.x (bundler & dev server)
- Multi-page static site (bukan SPA)
- Deployment: Vercel Static

## Struktur Output (dist/)

```
dist/
├── index.html
├── pages/
│   ├── profil.html
│   ├── destinasi.html
│   ├── detail-destinasi.html
│   ├── kuliner.html
│   ├── homestay.html
│   ├── galeri.html
│   ├── kontak.html
│   └── umkm.html
└── assets/
    ├── main-[hash].css
    ├── main-[hash].js
    ├── wa-handler-[hash].js
    ├── detailDestinasi-[hash].js
    └── [images...]
```
