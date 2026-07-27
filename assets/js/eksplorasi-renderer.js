/**
 * Eksplorasi Section Renderer
 * Renders destination cards on the home page from centralized data.
 */

import { getHomeFeatured, PLACEHOLDER_IMAGE } from './data/destinations.js';

export function renderEksplorasi() {
    const grid = document.getElementById('eksplorasi-grid');
    if (!grid) return;

    const destinations = getHomeFeatured(6);

    const html = destinations.map(dest => `
        <article class="eks-card animate-on-scroll">
            <a href="/pages/destinasi.html#${dest.slug}" class="eks-card-link">
                <div class="eks-card-img-wrap">
                    <img 
                        src="${dest.image}" 
                        alt="${dest.name} — ${dest.location}" 
                        class="eks-card-img"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='${PLACEHOLDER_IMAGE}'"
                    >
                    <span class="eks-card-badge">${dest.category}</span>
                </div>
                <div class="eks-card-body">
                    <h3 class="eks-card-name">${dest.name}</h3>
                    <p class="eks-card-desc">${dest.description}</p>
                    <div class="eks-card-meta">
                        <span class="eks-card-location">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                            ${dest.location}
                        </span>
                    </div>
                </div>
            </a>
        </article>
    `).join('');

    grid.innerHTML = html;
}
