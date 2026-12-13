import { renderEksplorasi } from './eksplorasi-renderer.js';

/**
 * main.js — Global JavaScript
 * Website Profil Desa Wisata "Nepal Van Java"
 *
 * Handles:
 * 1. Sticky Header Scroll Effect (padding-only, transparent stays transparent)
 * 2. Mobile Navigation Toggle
 * 3. Language Switcher (ID/EN) — Dictionary-based, no page reload
 * 4. Image Extension Fallback — auto-retry jpg/jpeg/png/webp
 */

/* ============================================================
   0. IMAGE EXTENSION FALLBACK
   Kalau <img src="...foto.jpg"> ternyata file aslinya .png/.webp
   (atau sebaliknya), browser akan gagal menampilkan gambar.
   Script ini otomatis mencoba ekstensi lain sebelum menyerah,
   supaya tidak perlu rename file manual setiap upload foto baru.
   ============================================================ */
(function () {
    const candidateExts = ['jpg', 'jpeg', 'png', 'webp'];

    function tryNextExtension(img) {
        const tried = (img.dataset.extTried || '').split(',').filter(Boolean);
        const currentSrc = img.currentSrc || img.src;
        const lastDot = currentSrc.lastIndexOf('.');
        if (lastDot === -1) return;

        const base = currentSrc.substring(0, lastDot);
        const currentExt = currentSrc.substring(lastDot + 1).split(/[?#]/)[0].toLowerCase();
        if (!tried.includes(currentExt)) tried.push(currentExt);

        const nextExt = candidateExts.find(ext => !tried.includes(ext));
        if (!nextExt) return; // semua ekstensi sudah dicoba, biarkan seperti biasa

        tried.push(nextExt);
        img.dataset.extTried = tried.join(',');
        img.src = `${base}.${nextExt}`;
    }

    // Event 'error' tidak bubbling, jadi harus pasang di capture phase
    document.addEventListener('error', function (e) {
        const el = e.target;
        if (el && el.tagName === 'IMG') {
            tryNextExtension(el);
        }
    }, true);
})();

/* ============================================================
   1. STICKY HEADER — Hanya ubah padding, bukan warna background
   ============================================================ */
const header = document.getElementById('main-header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('header-scrolled');
            header.classList.add('nav-adapt');
        } else {
            header.classList.remove('header-scrolled');
            header.classList.remove('nav-adapt');
        }

        // Karena header pakai position:fixed, dia bisa menutupi bagian
        // atas footer saat halaman discroll sampai mentok bawah.
        // Solusi: header otomatis memudar begitu mendekati footer.
        const distanceFromBottom =
            document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);

        if (distanceFromBottom < 160) {
            header.classList.add('header-hide-footer');
        } else {
            header.classList.remove('header-hide-footer');
        }
    }, { passive: true });
}

/* ============================================================
   2. MOBILE NAVIGATION — Side Drawer
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('primary-navigation');

    if (mobileToggle && navMenu) {
        // --- Move nav to body only on tablet/mobile for proper fixed positioning ---
        // The #primary-navigation is inside #main-header which has 
        // backdrop-filter creating stacking context issues.
        const isMobileOrTablet = () => window.innerWidth <= 1024;
        let navMovedToBody = false;
        const originalParent = navMenu.parentElement;
        const originalNextSibling = navMenu.nextElementSibling;

        function moveNavToBody() {
            if (isMobileOrTablet() && !navMovedToBody) {
                document.body.appendChild(navMenu);
                navMovedToBody = true;
            } else if (!isMobileOrTablet() && navMovedToBody) {
                // Move back to header for desktop
                if (originalNextSibling) {
                    originalParent.insertBefore(navMenu, originalNextSibling);
                } else {
                    originalParent.appendChild(navMenu);
                }
                navMovedToBody = false;
                // Reset drawer state
                navMenu.classList.remove('nav-open');
                document.body.style.overflow = '';
            }
        }

        moveNavToBody();
        window.addEventListener('resize', moveNavToBody);

        // --- Create overlay ---
        const overlay = document.createElement('div');
        overlay.className = 'drawer-overlay';
        overlay.setAttribute('aria-hidden', 'true');
        document.body.appendChild(overlay);

        // --- Create drawer close button ---
        const closeBtn = document.createElement('button');
        closeBtn.className = 'drawer-close-btn';
        closeBtn.setAttribute('aria-label', 'Tutup menu navigasi');
        closeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
        navMenu.prepend(closeBtn);

        // --- Create drawer logo ---
        const drawerLogo = document.createElement('a');
        drawerLogo.className = 'drawer-logo';
        drawerLogo.href = '/';
        drawerLogo.setAttribute('aria-label', 'Nepal Van Java Homepage');
        drawerLogo.innerHTML = '<span class="logo-accent">Nepal</span> Van Java';
        navMenu.insertBefore(drawerLogo, navMenu.children[1]);

        // --- Create drawer lang switcher ---
        const drawerLang = document.createElement('div');
        drawerLang.className = 'drawer-lang-switcher';
        drawerLang.innerHTML = `
            <a href="#" class="lang-btn" id="drawer-lang-en" title="English" aria-label="Switch to English">
                <img src="https://flagcdn.com/24x18/us.png" alt="English" class="flag-icon-rect" width="24" height="18">
                <span>English</span>
            </a>
            <a href="#" class="lang-btn active" id="drawer-lang-id" title="Indonesia" aria-label="Switch to Indonesian">
                <img src="https://flagcdn.com/24x18/id.png" alt="Indonesia" class="flag-icon-rect" width="24" height="18">
                <span>Indonesia</span>
            </a>
        `;
        navMenu.appendChild(drawerLang);

        // --- Set ARIA attributes ---
        mobileToggle.setAttribute('aria-controls', 'primary-navigation');
        navMenu.setAttribute('aria-label', 'Menu navigasi utama');

        // --- Open drawer ---
        function openDrawer() {
            navMenu.classList.add('nav-open');
            overlay.classList.add('active');
            mobileToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            // Focus close button for accessibility
            setTimeout(() => closeBtn.focus(), 100);
        }

        // --- Close drawer ---
        function closeDrawer() {
            navMenu.classList.remove('nav-open');
            overlay.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
            mobileToggle.focus();
        }

        // --- Event Listeners ---
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (navMenu.classList.contains('nav-open')) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });

        closeBtn.addEventListener('click', closeDrawer);
        overlay.addEventListener('click', closeDrawer);

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('nav-open')) {
                closeDrawer();
            }
        });

        // Close drawer when a nav link is clicked (navigation)
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                closeDrawer();
            });
        });

        // Sync drawer lang buttons with main lang buttons
        const drawerLangEn = document.getElementById('drawer-lang-en');
        const drawerLangId = document.getElementById('drawer-lang-id');
        if (drawerLangEn) {
            drawerLangEn.addEventListener('click', (e) => {
                e.preventDefault();
                const mainBtn = document.getElementById('lang-en');
                if (mainBtn) mainBtn.click();
                // Update active state
                drawerLangEn.classList.add('active');
                if (drawerLangId) drawerLangId.classList.remove('active');
            });
        }
        if (drawerLangId) {
            drawerLangId.addEventListener('click', (e) => {
                e.preventDefault();
                const mainBtn = document.getElementById('lang-id');
                if (mainBtn) mainBtn.click();
                // Update active state
                drawerLangId.classList.add('active');
                if (drawerLangEn) drawerLangEn.classList.remove('active');
            });
        }
    }

    /* ============================================================
       3. LANGUAGE SWITCHER — Kamus Terjemahan (ID / EN)
       ============================================================ */
    const translations = {
        id: {
            // Navbar
            nav_home: 'Beranda',
            nav_profil: 'Profil',
            nav_destinasi: 'Destinasi',
            nav_kuliner: 'Kuliner',
            nav_homestay: 'Homestay',
            nav_galeri: 'Galeri',
            nav_kontak: 'Kontak',

            // Hero Section
            hero_tagline: 'Desa Wisata • Magelang, Jawa Tengah',
            hero_title: 'Surga Tersembunyi di Lereng Sumbing',
            hero_subtitle: 'Merasakan kemegahan panorama gunung, lautan awan, dan pemukiman bertumpuk ikonik yang dijuluki "Nepal Van Java".',
            scroll_text: 'Scroll',

            // Sticky Story Section
            story_tagline: 'DUSUN BUTUH',
            story_title: 'Menyentuh Awan di 1.620 mdpl',
            story_p1: 'Dusun Butuh merupakan pemukiman tertinggi di lereng Gunung Sumbing, Kaliangkrik, Magelang. Terhampar indah pada elevasi 1.620 meter di atas permukaan laut, dusun ini menawarkan pemandangan magis pemukiman penduduk yang bertumpuk rapi di lereng bukit, menyerupai arsitektur eksotis khas negara Nepal.',
            story_p2: 'Setiap pagi, kabut tipis dan lautan awan berarak perlahan menyelimuti atap-atap rumah warga, menciptakan sensasi luar biasa seolah Anda sedang berdiri di atas awan. Udara pegunungan yang sangat bersih dan dingin berpadu harmonis dengan kehangatan senyuman ramah penduduk lokal yang menyambut setiap langkah perjalanan Anda.',
            story_p3: 'Bukan sekadar destinasi wisata, tempat ini adalah pelarian sempurna dari hiruk-pikuk kehidupan kota. Di sini, Anda dapat kembali menyatu dengan alam, menikmati hijaunya ladang sayur berundak, menghirup aroma kopi arabika khas Kaliangkrik, dan menemukan kedamaian yang sejati.',

            // Floating Bento Destinations
            bento_tagline: 'EKSPLORASI',
            bento_title: 'Jelajahi Sudut Dusun',
            bento_dest1_title: 'Silancur Highland',
            bento_dest1_desc: 'Hamparan padang rumput hijau di lereng Sumbing dengan panorama gunung dan langit biru yang memukau.',
            bento_dest2_title: 'Mangli Skyview',
            bento_dest2_desc: 'Gardu pandang di atas awan dengan pemandangan Gunung Sumbing, Sindoro, dan lautan kabut pagi.',
            bento_dest3_title: 'Teras Nepal',
            bento_dest3_desc: 'Sudut pandang terbaik menikmati lanskap rumah bertumpuk Dusun Butuh.',
            dest_link: 'Lihat Detail',

            // Impact & CTA
            stat_spot: 'Spot Ikonik',
            stat_homestay: 'Homestay',
            stat_pollution: 'Polusi',
            cta_title: 'Siap Merasakan Petualangan Cinematic Anda?',
            cta_desc: 'Rencanakan kunjungan Anda sekarang dan abadikan momen tak terlupakan di atas awan lereng Gunung Sumbing.',
            cta_button: 'Rencanakan Perjalanan',

            // Footer
            footer_desc: 'Menikmati pesona eksotis Dusun Butuh, lereng Gunung Sumbing. Harmoni alam dan budaya di satu tempat.',
            footer_title_links: 'Tautan Cepat',
            footer_title_contact: 'Kontak & Sosial',
            footer_address: 'Dusun Butuh, Kaliangkrik, Magelang, Jawa Tengah 56153',
            footer_copyright: '© 2026 Desa Wisata Nepal Van Java. Hak Cipta Dilindungi.',
            footer_credits: 'Dusun Butuh Pariwisata & Pertanian',
        },
        en: {
            // Navbar
            nav_home: 'Home',
            nav_profil: 'Profile',
            nav_destinasi: 'Destinations',
            nav_kuliner: 'Cuisine',
            nav_homestay: 'Homestay',
            nav_galeri: 'Gallery',
            nav_kontak: 'Contact',

            // Hero Section
            hero_tagline: 'Tourism Village • Magelang, Central Java',
            hero_title: 'A Hidden Paradise on Sumbing\'s Slopes',
            hero_subtitle: 'Experience the grandeur of mountain panoramas, seas of clouds, and iconic stacked settlements dubbed "Nepal Van Java".',
            scroll_text: 'Scroll',

            // Sticky Story Section
            story_tagline: 'BUTUH HAMLET',
            story_title: 'Touching the Clouds at 1,620 masl',
            story_p1: 'Butuh Hamlet is the highest settlement on the slopes of Mount Sumbing, Kaliangkrik, Magelang. Spread beautifully at an elevation of 1,620 meters above sea level, this hamlet offers a magical view of residential houses stacked neatly on the hillside, resembling the exotic architecture of Nepal.',
            story_p2: 'Every morning, light mist and a sea of clouds slowly drift over the residents\' roofs, creating an extraordinary sensation as if you are standing above the clouds. The clean, crisp mountain air blends harmoniously with the warm smiles of the local residents who welcome your every step.',
            story_p3: 'More than just a tourist destination, this place is a perfect escape from the hustle and bustle of city life. Here, you can reconnect with nature, enjoy the lush terraced vegetable fields, breathe in the aroma of Kaliangkrik\'s signature Arabica coffee, and find true peace.',

            // Floating Bento Destinations
            bento_tagline: 'EXPLORATION',
            bento_title: 'Explore the Village Corners',
            bento_dest1_title: 'Silancur Highland',
            bento_dest1_desc: 'Lush green meadows on the slopes of Sumbing with stunning mountain and blue sky panoramas.',
            bento_dest2_title: 'Mangli Skyview',
            bento_dest2_desc: 'A sky-high viewpoint above the clouds with views of Mount Sumbing, Sindoro, and morning mist.',
            bento_dest3_title: 'Nepal Terrace',
            bento_dest3_desc: 'The best vantage point to enjoy the stacked house landscape of Dusun Butuh.',
            dest_link: 'View Details',

            // Impact & CTA
            stat_spot: 'Iconic Spots',
            stat_homestay: 'Homestays',
            stat_pollution: 'Pollution',
            cta_title: 'Ready to Experience Your Cinematic Adventure?',
            cta_desc: 'Plan your visit now and capture unforgettable moments above the clouds on the slopes of Mount Sumbing.',
            cta_button: 'Plan Your Journey',

            // Footer
            footer_desc: 'Enjoy the exotic charm of Dusun Butuh on the slopes of Mount Sumbing. A harmony of nature and culture in one place.',
            footer_title_links: 'Quick Links',
            footer_title_contact: 'Contact & Social',
            footer_address: 'Dusun Butuh, Kaliangkrik, Magelang, Central Java 56153',
            footer_copyright: '© 2026 Nepal Van Java Tourism Village. All Rights Reserved.',
            footer_credits: 'Dusun Butuh Tourism & Agriculture',
        }
    };

    let currentLang = 'id'; // Default bahasa Indonesia

    /**
     * Fungsi untuk menerapkan terjemahan ke semua elemen dengan data-lang-key
     * @param {string} lang - Kode bahasa ('id' atau 'en')
     */
    function applyTranslation(lang) {
        const dict = translations[lang];
        if (!dict) return;

        // Temukan semua elemen dengan atribut data-lang-key
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (dict[key] !== undefined) {
                if (el.classList.contains('rolling-link')) {
                    const text = dict[key];
                    el.innerHTML = `
                        <span class="rolling-text-wrap">
                            <span class="rolling-text-front">${text}</span>
                            <span class="rolling-text-back">${text}</span>
                        </span>
                    `;
                } else {
                    // Jika elemen punya child <span> + elemen lain (misal SVG),
                    // hanya update teks di <span> pertama agar ikon tidak terhapus
                    const textSpan = el.querySelector(':scope > span');
                    const hasSvg = el.querySelector(':scope > svg');
                    if (textSpan && hasSvg) {
                        textSpan.textContent = dict[key];
                    } else {
                        el.textContent = dict[key];
                    }
                }
            }
        });

        // Update atribut lang pada <html>
        document.documentElement.lang = lang;

        // Update visual tombol aktif
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.getElementById(`lang-${lang}`);
        if (activeBtn) activeBtn.classList.add('active');

        currentLang = lang;
    }

    // Event listener untuk tombol bahasa
    const btnEn = document.getElementById('lang-en');
    const btnId = document.getElementById('lang-id');

    if (btnEn) {
        btnEn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentLang !== 'en') applyTranslation('en');
        });
    }

    if (btnId) {
        btnId.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentLang !== 'id') applyTranslation('id');
        });
    }

    // Inisialisasi default (bahasa Indonesia)
    applyTranslation('id');

    // Render Eksplorasi cards pada halaman Beranda
    renderEksplorasi();

    /* ============================================================
       4. HERO PARALLAX SCROLL EFFECT
       ============================================================ */
    const heroContent = document.querySelector('.hero-content');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (heroContent) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            // Fade out
            const opacity = Math.max(0, 1 - (scrolled / 500));
            // Scale down slightly
            const scale = Math.max(0.95, 1 - (scrolled / 2000));
            // Move down slightly for parallax effect
            const translateY = scrolled * 0.4;
            
            heroContent.style.opacity = opacity;
            heroContent.style.transform = `translateY(${translateY}px) scale(${scale})`;
            
            if (opacity === 0) {
                heroContent.style.pointerEvents = 'none';
            } else {
                heroContent.style.pointerEvents = 'auto';
            }

            // Fade scroll indicator faster
            if (scrollIndicator) {
                const indicatorOpacity = Math.max(0, 1 - (scrolled / 200));
                scrollIndicator.style.opacity = indicatorOpacity;
            }
        }, { passive: true });
    }
    /* ============================================================
       5. SCROLL ANIMATION (FADE IN UP)
       ============================================================ */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Hanya animasi sekali
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-scale-up').forEach(el => {
        scrollObserver.observe(el);
    });

    /* ============================================================
       6. NUMBER COUNTER ANIMATION (Home Page Only)
       Animasi angka bertambah dari 0 ke target, smooth dan ringan.
       ============================================================ */
    if (document.body.classList.contains('home-page')) {
        const counterElements = document.querySelectorAll('[data-count-target]');
        
        if (counterElements.length > 0) {
            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const target = parseInt(el.getAttribute('data-count-target'), 10);
                        const suffix = el.getAttribute('data-count-suffix') || '';
                        
                        animateCounter(el, target, suffix);
                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            counterElements.forEach(el => counterObserver.observe(el));
        }

        /**
         * Animasi counter dari 0 ke target value
         * @param {HTMLElement} el - elemen span angka
         * @param {number} target - angka target
         * @param {string} suffix - karakter setelah angka (misal '+')
         */
        function animateCounter(el, target, suffix) {
            const duration = 1800; // ms
            const startTime = performance.now();
            
            el.classList.add('counting');

            function easeOutQuart(t) {
                return 1 - Math.pow(1 - t, 4);
            }

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutQuart(progress);
                const currentValue = Math.round(easedProgress * target);

                el.textContent = currentValue + suffix;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    el.textContent = target + suffix;
                    el.classList.remove('counting');
                }
            }

            requestAnimationFrame(update);
        }
    }
});