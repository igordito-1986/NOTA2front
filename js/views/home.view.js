import { html, sanitize } from '../utils/dom.js';
import { formatCurrency } from '../utils/formatters.js';
import { renderStars } from '../components/star-rating.js';
import wishlistService from '../services/wishlist.service.js';
import recentlyViewedService from '../services/recently-viewed.service.js';

const CATEGORIES = [
  { icon: '👤', name: 'Cuentas', key: 'cuentas', count: 0 },
  { icon: '🎮', name: 'Ítems', key: 'items', count: 0 },
  { icon: '💰', name: 'Moneda Virtual', key: 'moneda', count: 0 },
  { icon: '🚀', name: 'Boosting', key: 'boosting', count: 0 },
  { icon: '🎟️', name: 'Códigos', key: 'codigos', count: 0 }
];

export function renderHome(products = [], categories = CATEGORIES) {
  const recentlyViewed = recentlyViewedService.get();
  const fragment = document.createDocumentFragment();

  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.innerHTML = `
    <div class="container">
      <div class="hero-content">
        <h1 class="hero-title">
          El Mercado <span>Gamer</span><br>
          más seguro y rápido
        </h1>
        <p class="hero-subtitle">
          Compra y vende cuentas, ítems, moneda virtual, boosting y códigos digitales
          con protección al comprador y entrega inmediata.
        </p>
        <div class="hero-actions">
          <a href="#/productos" class="btn btn-primary btn-lg">Explorar Productos</a>
          <a href="#/vender" class="btn btn-outline btn-lg">Comenzar a Vender</a>
        </div>
      </div>
    </div>
  `;
  fragment.appendChild(hero);

  const section = document.createElement('section');
  section.className = 'section featured-products';
  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Categorías</h2>
      <div class="categories-grid">
        ${categories.map(cat => `
          <a href="#/productos?categoria=${cat.key}" class="category-card">
            <div class="category-card-icon">${cat.icon}</div>
            <div class="category-card-name">${sanitize(cat.name)}</div>
            ${cat.count > 0 ? `<div class="category-card-count">${cat.count} productos</div>` : ''}
          </a>
        `).join('')}
      </div>

      ${products.length > 0 ? `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--spacing-lg)">
          <h2 class="section-title" style="margin-bottom:0">Productos Destacados</h2>
          <a href="#/productos" class="btn btn-ghost">Ver todos →</a>
        </div>
        <div class="carousel" id="featured-carousel">
          <div class="carousel-track">
            ${chunk(products, 4).map(group => `
              <div class="carousel-slide">
                <div class="products-grid">
                  ${group.map(p => renderProductCard(p)).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          <button class="carousel-btn carousel-prev" aria-label="Anterior">‹</button>
          <button class="carousel-btn carousel-next" aria-label="Siguiente">›</button>
          <div class="carousel-dots"></div>
        </div>
      ` : ''}

      ${recentlyViewed.length > 0 ? `
        <h2 class="section-title">Vistos Recientemente</h2>
        <div class="recently-viewed-grid" id="recently-viewed-grid">
          ${renderRecentlyViewedCards(recentlyViewed)}
        </div>
      ` : ''}
    </div>
  `;
  fragment.appendChild(section);

  return fragment;
}

function chunk(arr, size) {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}

export function renderProductCard(product) {
  const inWishlist = wishlistService.has(product.id);
  return `
    <div class="product-card-wrapper" data-product-id="${product.id}">
      <a href="#/producto/${product.id}" class="product-card">
        <div class="product-card-image">
          <img
            src="${product.images?.[0] || '/assets/images/placeholder.svg'}"
            alt="${sanitize(product.title)}"
            loading="lazy"
          >
          ${product.badge ? `<span class="badge badge-${product.badge.type} product-card-badge">${sanitize(product.badge.text)}</span>` : ''}
          <button class="product-card-wishlist" data-action="wishlist" data-id="${product.id}" aria-label="${inWishlist ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="product-card-body">
          <div class="product-card-category">${sanitize(product.category)}</div>
          <h3 class="product-card-title">${sanitize(product.title)}</h3>
          <div class="product-card-meta">
            <span>${renderStars(product.rating || 0).outerHTML}</span>
            <span>(${product.reviews || 0})</span>
          </div>
          <div class="product-card-seller">
            <div class="product-card-seller-avatar"></div>
            <span>${sanitize(product.seller?.username || 'Vendedor')}</span>
            ${product.seller?.verified ? '<span class="badge badge-primary" style="font-size:10px">✓ Verificado</span>' : ''}
          </div>
          <div class="product-card-footer">
            <div class="product-card-price">
              ${formatCurrency(product.price)}
              ${product.originalPrice ? `<span class="original">${formatCurrency(product.originalPrice)}</span>` : ''}
            </div>
          </div>
        </div>
      </a>
    </div>
  `;
}

function renderRecentlyViewedCards(items) {
  return items.map(item => `
    <a href="#/producto/${item.id}" class="recently-viewed-card">
      <div class="recently-viewed-card-image">
        <img src="${item.image || '/assets/images/placeholder.svg'}" alt="${sanitize(item.title)}" loading="lazy">
      </div>
      <div class="recently-viewed-card-body">
        <div class="recently-viewed-card-category">${sanitize(item.category || '')}</div>
        <div class="recently-viewed-card-title">${sanitize(item.title)}</div>
        <div class="recently-viewed-card-price">${formatCurrency(item.price)}</div>
      </div>
    </a>
  `).join('');
}
