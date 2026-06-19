/**
 * Destination Detail Router (detail-router.js)
 * Website Profil Desa Wisata "Nepal van Java"
 * 
 * Manages rendering spot details dynamically on detail-destinasi.html 
 * based on query parameter (?spot=slug).
 */

const spotDatabase = {
    'teras-nepal': {
        title: 'Teras Nepal',
        price: 'Rp 10.000',
        location: 'Dusun Butuh, Kaliangkrik, Magelang',
        subtitle: 'Menikmati Panorama Sawah Berundak & Rumah Bertumpuk',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1472214222555-d404758b1c42?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop'
        ],
        description: 'Teras Nepal adalah salah satu spot gardu pandang terpopuler di Dusun Butuh. Berada di ketinggian yang ideal, spot ini menawarkan pemandangan langsung hamparan sawah hijau berundak (terasering) berlatar belakang perumahan warga yang bertumpuk indah khas lereng Gunung Sumbing. Sangat cocok bagi Anda yang menyukai fotografi lanskap atau sekadar ingin menikmati udara pagi yang menyegarkan.',
        hours: '06.00 - 18.00 WIB',
        facilities: 'Gardu Pandang, Toilet, Gazebo, Warung Kopi Tradisional',
        activities: 'Fotografi Lanskap, Bersantai, Menyaksikan Matahari Terbit (Sunrise)',
        tips: 'Datanglah pukul 06.00 - 08.00 pagi untuk mendapatkan pencahayaan terbaik (golden hour) dan kabut tipis pegunungan yang sangat eksotis.',
        waText: 'Halo Admin Nepal Van Java, saya ingin bertanya mengenai pemesanan tiket dan akses menuju spot Teras Nepal...'
    },
    'patung-naga': {
        title: 'Patung Naga',
        price: 'Rp 10.000',
        location: 'Dusun Butuh, Kaliangkrik, Magelang',
        subtitle: 'Ikon Spot Foto Megah Lereng Sumbing',
        image: 'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=1200&auto=format&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1542224566-6e85f2e6772f?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600&auto=format&fit=crop'
        ],
        description: 'Spot Patung Naga merupakan salah satu ikon terbaru dan paling diminati oleh wisatawan muda. Terletak di tepi perbukitan Dusun Butuh, replika patung naga raksasa ini berdiri megah seolah melayang di atas pemukiman warga. Spot ini didesain khusus sebagai area swafoto (selfie) yang menakjubkan, menawarkan latar belakang pemandangan desa bertumpuk yang sangat indah dan megah.',
        hours: '06.00 - 17.30 WIB',
        facilities: 'Spot Selfie Naga, Pembatas Keamanan, Pemandu Foto, Tempat Parkir Dekat',
        activities: 'Swafoto Kreatif, Fotografi Instagramable, Menikmati Matahari Terbenam',
        tips: 'Gunakan lensa lebar (wide-angle) untuk menangkap keseluruhan patung naga beserta panorama desa bertumpuk di bawahnya secara utuh.',
        waText: 'Halo Admin Nepal Van Java, saya ingin bertanya mengenai spot foto Patung Naga...'
    },
    'lembah-sumbing': {
        title: 'Lembah Sumbing',
        price: 'Rp 15.000',
        location: 'Dusun Butuh, Kaliangkrik, Magelang',
        subtitle: 'Hamparan Perkebunan Sayur Hijau Menyejukkan',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop'
        ],
        description: 'Lembah Sumbing mengajak Anda untuk menyusuri jalan setapak di tengah-tengah perkebunan sayur aktif milik warga lokal Dusun Butuh. Terletak di lereng yang lebih tinggi, Anda akan dikelilingi oleh tanaman bawang daun, kol, dan kentang yang tertata rapi membentuk garis-garis hijau estetik di perbukitan. Angin gunung yang berembus kencang menambah kesegaran petualangan Anda di spot ini.',
        hours: '05.30 - 17.00 WIB',
        facilities: 'Hiking Path, Spot Istirahat/Shelter, Interaksi Petani Lokal, Spot Foto Alami',
        activities: 'Trekking Ringan, Edukasi Pertanian Sayur, Refreshing Jiwa',
        tips: 'Kenakan jaket hangat dan sepatu kets yang nyaman karena jalan setapak tanah bisa menjadi agak licin di pagi hari setelah berembun.',
        waText: 'Halo Admin Nepal Van Java, saya tertarik untuk berkunjung dan tracking di area Lembah Sumbing...'
    },
    'taman-depok': {
        title: 'Taman Depok',
        price: 'Rp 10.000',
        location: 'Dusun Butuh, Kaliangkrik, Magelang',
        subtitle: 'Taman Bunga Cantik di Atas Awan Sumbing',
        image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1200&auto=format&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=600&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=600&auto=format&fit=crop'
        ],
        description: 'Taman Depok adalah destinasi ramah keluarga yang menyuguhkan keindahan taman bunga warna-warni di lereng bukit Dusun Butuh. Ditata dengan rapi, taman ini dipenuhi dengan berbagai jenis bunga musiman pegunungan. Spot ini sangat disukai anak-anak dan keluarga untuk bersantai karena terdapat banyak tempat duduk dan gardu pandang kayu dengan latar belakang kegagahan Gunung Sumbing yang sangat jelas.',
        hours: '07.00 - 17.00 WIB',
        facilities: 'Taman Bunga Indah, Area Duduk Santai, Gardu Pandang Kayu, Toilet Pengunjung',
        activities: 'Piknik Santai Keluarga, Swafoto Bunga, Edukasi Pengenalan Flora Pegunungan',
        tips: 'Bulan terbaik untuk berkunjung adalah pertengahan musim kemarau saat bunga-bunga mekar dengan sempurna dan cuaca sangat cerah berlatar langit biru.',
        waText: 'Halo Admin Nepal Van Java, saya ingin menanyakan jam buka dan fasilitas terbaru di spot Taman Depok...'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Extract query parameter '?spot=slug'
    const urlParams = new URLSearchParams(window.location.search);
    const spotSlug = urlParams.get('spot');

    // Redirect to destinasi.html if no valid parameter is found
    if (!spotSlug || !spotDatabase[spotSlug]) {
        window.location.href = '/pages/destinasi.html';
        return;
    }

    const spot = spotDatabase[spotSlug];

    // Render data to DOM elements
    document.title = `${spot.title} - Detail Destinasi Nepal van Java`;
    
    // Breadcrumb title
    const activeBreadcrumb = document.getElementById('active-breadcrumb');
    if (activeBreadcrumb) activeBreadcrumb.textContent = spot.title;

    // Spot titles
    const detailTitle = document.getElementById('detail-title');
    const detailSubtitle = document.getElementById('detail-subtitle');
    if (detailTitle) detailTitle.textContent = spot.title;
    if (detailSubtitle) detailSubtitle.textContent = spot.subtitle;

    // Spot location & price
    const detailLoc = document.getElementById('detail-location');
    const detailPrice = document.getElementById('detail-price');
    if (detailLoc) detailLoc.textContent = spot.location;
    if (detailPrice) detailPrice.textContent = spot.price;

    // Description
    const detailDesc = document.getElementById('detail-desc');
    if (detailDesc) detailDesc.textContent = spot.description;

    // Main Image
    const detailMainImg = document.getElementById('detail-main-img');
    if (detailMainImg) {
        detailMainImg.src = spot.image;
        detailMainImg.alt = `Foto utama spot ${spot.title}`;
    }

    // Gallery Images
    const galleryContainer = document.getElementById('detail-gallery');
    if (galleryContainer && spot.gallery) {
        galleryContainer.innerHTML = ''; // Clear skeleton
        spot.gallery.forEach((imgUrl, index) => {
            const imgElement = document.createElement('img');
            imgElement.src = imgUrl;
            imgElement.alt = `Foto galeri ${index + 1} spot ${spot.title}`;
            imgElement.className = 'gallery-thumb';
            
            // Add click listener to change main image
            imgElement.addEventListener('click', () => {
                if (detailMainImg) {
                    detailMainImg.src = imgUrl;
                }
                // Toggle active class on thumbnails
                document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
                imgElement.classList.add('active');
            });

            // Set first thumbnail as active
            if (index === 0) imgElement.classList.add('active');

            galleryContainer.appendChild(imgElement);
        });
    }

    // Sidebar Information
    const infoHours = document.getElementById('info-hours');
    const infoFacilities = document.getElementById('info-facilities');
    const infoActivities = document.getElementById('info-activities');
    const infoTips = document.getElementById('info-tips');

    if (infoHours) infoHours.textContent = spot.hours;
    if (infoFacilities) infoFacilities.textContent = spot.facilities;
    if (infoActivities) infoActivities.textContent = spot.activities;
    if (infoTips) infoTips.textContent = spot.tips;

    // Booking / Inquiry Button
    const bookingBtn = document.getElementById('detail-booking-btn');
    if (bookingBtn) {
        bookingBtn.setAttribute('data-message', spot.waText);
    }
});
