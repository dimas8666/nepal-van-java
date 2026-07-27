/**
 * Destinasi Page Renderer
 * Renders all destination cards on /pages/destinasi.html from centralized data.
 */

import { getAllDestinations, PLACEHOLDER_IMAGE } from './data/destinations.js';

export function renderDestinasiPage() {
    const grid = document.getElementById('destinasi-grid');
    if (!grid) return;

    const destinations = getAllDestinations();

    const html = destinations.map(dest => `
        <div class="destinasi-card" id="${dest.slug}">
            <div class="dest-img-wrapper">
                <img 
                    src="${dest.image}" 
                    alt="${dest.name} — ${dest.description.substring(0, 60)}" 
                    class="dest-img"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGE}'"
                >
                <span class="dest-badge">${dest.category}</span>
            </div>
            <div class="dest-info">
                <h3 class="dest-name">${dest.name}</h3>
                <p class="dest-desc">${dest.description}</p>
                <div class="dest-meta">
                    <span class="dest-meta-item">🕐 ${dest.hours}</span>
                    <span class="dest-meta-item">🎫 ${dest.price}</span>
                    <span class="dest-meta-item">📍 ${dest.location}</span>
                </div>
                <a href="/pages/kontak.html" class="btn-dest-cta">Pesan Panduan Lokal</a>
            </div>
        </div>
    `).join('');

    grid.innerHTML = html;

    // Scroll to hash if present (e.g. from Beranda card click)
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    }

    // Animate cards on scroll
    const cards = grid.querySelectorAll('.destinasi-card');
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    cards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.08}s`;
        observer.observe(card);
    });
}

// Auto-run on page load
document.addEventListener('DOMContentLoaded', renderDestinasiPage);
