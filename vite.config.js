import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.', // Project root directory
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        profil: resolve(__dirname, 'pages/profil.html'),
        destinasi: resolve(__dirname, 'pages/destinasi.html'),
        kuliner: resolve(__dirname, 'pages/kuliner.html'),
        homestay: resolve(__dirname, 'pages/homestay.html'),
        galeri: resolve(__dirname, 'pages/galeri.html'),
        kontak: resolve(__dirname, 'pages/kontak.html'),
        detailDestinasi: resolve(__dirname, 'pages/detail-destinasi.html'),
        umkm: resolve(__dirname, 'pages/umkm.html'),
      }
    }
  }
});
