/**
 * Sumber Data Terpusat — Destinasi Wisata Nepal Van Java
 * 
 * File ini menjadi single source of truth untuk:
 * - Section Eksplorasi di halaman Beranda (max 6, prioritas featured)
 * - Halaman Destinasi (semua data)
 * 
 * Cara menambah destinasi baru:
 * 1. Tambahkan objek baru di array DESTINATIONS di bawah.
 * 2. Isi semua field yang diperlukan.
 * 3. Set featured: true jika ingin tampil di Beranda (max 6 slot).
 * 4. Halaman Destinasi otomatis menampilkan data baru.
 * 5. Beranda otomatis menampilkan jika slot featured belum penuh.
 */

export const DESTINATIONS = [
    {
        id: 'silancur-highland',
        name: 'Silancur Highland',
        slug: 'silancur-highland',
        image: '/assets/images/silancur-highland.jpg',
        description: 'Hamparan padang rumput hijau di lereng Sumbing dengan panorama gunung dan langit biru yang memukau.',
        location: 'Lereng Barat Sumbing',
        category: 'Alam',
        featured: true,
        hours: '06.00–18.00 WIB',
        price: 'Rp 10.000'
    },
    {
        id: 'mangli-skyview',
        name: 'Mangli Skyview',
        slug: 'mangli-skyview',
        image: '/assets/images/mangli-skyview.jpg',
        description: 'Gardu pandang di atas awan dengan pemandangan Gunung Sumbing, Sindoro, dan lautan kabut pagi.',
        location: 'Puncak Dusun',
        category: 'Panorama',
        featured: true,
        hours: '04.00–10.00 WIB',
        price: 'Rp 15.000'
    },
    {
        id: 'teras-nepal',
        name: 'Teras Nepal',
        slug: 'teras-nepal',
        image: '/assets/images/galeri/nepal photogallery.png',
        description: 'Spot foto paling ikonik — deretan rumah bertumpuk di lereng bukit diselimuti kabut pagi dengan latar Gunung Sumbing.',
        location: 'Dusun Butuh Utara',
        category: 'Ikonik',
        featured: true,
        hours: 'Buka 24 Jam',
        price: 'Rp 10.000'
    },
    {
        id: 'sunrise-point',
        name: 'Sunrise Point',
        slug: 'sunrise-point',
        image: '/assets/images/home-body.jpg',
        description: 'Titik terbaik menyaksikan matahari terbit di balik Gunung Sumbing dengan lautan awan putih terhampar di bawah.',
        location: 'Puncak Dusun',
        category: 'Premium',
        featured: true,
        hours: '04.00–07.00 WIB',
        price: 'Rp 15.000'
    },
    {
        id: 'patung-naga',
        name: 'Patung Naga',
        slug: 'patung-naga',
        image: '/assets/images/galeri/image.png',
        description: 'Patung naga landmark unik Dusun Butuh, simbol penjaga desa yang berdiri gagah dengan latar kabut pegunungan.',
        location: 'Dusun Butuh Tengah',
        category: 'Budaya',
        featured: true,
        hours: '07.00–17.00 WIB',
        price: 'Rp 5.000'
    },
    {
        id: 'kebun-organik',
        name: 'Kebun Organik Lereng Sumbing',
        slug: 'kebun-organik',
        image: '/assets/images/galeri/image 2.png',
        description: 'Pengalaman agrowisata langsung di kebun sayuran organik milik warga — panen sayur segar dari lereng gunung.',
        location: 'Kebun Warga',
        category: 'Agrowisata',
        featured: true,
        hours: '07.00–16.00 WIB',
        price: 'Rp 20.000'
    },
    {
        id: 'taman-depok',
        name: 'Taman Depok',
        slug: 'taman-depok',
        image: '/assets/images/galeri/image 3.png',
        description: 'Area taman terbuka dengan panorama lereng gunung, cocok untuk piknik keluarga sambil menikmati kopi Kaliangkrik.',
        location: 'Area Bawah Desa',
        category: 'Alam',
        featured: false,
        hours: '06.00–18.00 WIB',
        price: 'Gratis'
    },
    {
        id: 'lembah-sumbing',
        name: 'Lembah Sumbing',
        slug: 'lembah-sumbing',
        image: '/assets/images/galeri/image 4.png',
        description: 'Panorama lembah dramatis dengan ladang sayuran berundak hijau membentuk pola geometris alami yang cantik.',
        location: 'Sisi Selatan Dusun',
        category: 'Panorama',
        featured: false,
        hours: 'Buka 24 Jam',
        price: 'Gratis'
    }
];

/**
 * Ambil destinasi untuk section Eksplorasi Beranda
 * Prioritas: featured === true, max 6 item
 * Jika featured < 6, isi sisanya dengan destinasi lain
 */
export function getHomeFeatured(maxCount = 6) {
    const featured = DESTINATIONS.filter(d => d.featured);
    if (featured.length >= maxCount) {
        return featured.slice(0, maxCount);
    }
    const nonFeatured = DESTINATIONS.filter(d => !d.featured);
    return [...featured, ...nonFeatured].slice(0, maxCount);
}

/**
 * Ambil semua destinasi untuk halaman Destinasi
 */
export function getAllDestinations() {
    return DESTINATIONS;
}

/**
 * Placeholder image path jika gambar gagal dimuat
 */
export const PLACEHOLDER_IMAGE = '/assets/images/hero-bg.jpg';
