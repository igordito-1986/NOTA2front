import { html, sanitize } from '../utils/dom.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { renderStars } from '../components/star-rating.js';
import wishlistService from '../services/wishlist.service.js';

export function renderProductDetail(product) {
  const inWishlist = wishlistService.has(product.id);
  const container = document.createElement('div');
  container.className = 'container';

  container.innerHTML = `
    <div class="product-detail">
      <div class="product-detail-gallery">
        <div class="product-detail-main-image">
          <img src="${product.images?.[0] || '/assets/images/placeholder.svg'}" alt="${sanitize(product.title)}" id="main-image">
        </div>
        ${product.images?.length > 1 ? `
          <div class="product-detail-thumbnails">
            ${product.images.map((img, i) => `
              <div class="product-detail-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
                <img src="${img}" alt="">
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="product-detail-info">
        <span class="product-detail-category">${sanitize(product.category)}</span>
        <h1 class="product-detail-title">${sanitize(product.title)}</h1>

        <div class="product-detail-rating">
          ${renderStars(product.rating || 0).outerHTML}
          <span class="text-muted text-sm">(${product.reviews || 0} reseñas)</span>
        </div>

        <div class="product-detail-price-box">
          <span class="product-detail-current-price">${formatCurrency(product.price)}</span>
          ${product.originalPrice ? `<span class="product-detail-original-price">${formatCurrency(product.originalPrice)}</span>` : ''}
        </div>

        ${product.description ? `
          <div>
            <h3 style="margin-bottom:var(--spacing-sm)">Descripción</h3>
            <p class="product-detail-description">${sanitize(product.description)}</p>
          </div>
        ` : ''}

        ${product.specs ? `
          <div>
            <h3 style="margin-bottom:var(--spacing-sm)">Especificaciones</h3>
            <div class="product-detail-specs">
              ${Object.entries(product.specs).map(([key, val]) => `
                <div class="product-detail-spec">
                  <div class="product-detail-spec-label">${sanitize(key)}</div>
                  <div class="product-detail-spec-value">${sanitize(val)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        ${product.seller ? `
          <div class="product-detail-seller-box">
            <div class="product-detail-seller-avatar">
              ${product.seller.username?.[0]?.toUpperCase() || 'V'}
            </div>
            <div class="product-detail-seller-info">
              <div class="product-detail-seller-name">
                <a href="#/vendedor/${sanitize(product.seller.username)}" style="color:inherit;text-decoration:none">
                  ${sanitize(product.seller.username)}
                </a>
                ${product.seller.verified ? '<span class="badge badge-primary" style="font-size:10px">✓ Verificado</span>' : ''}
              </div>
              <div class="product-detail-seller-stats">
                ${product.seller.sales || 0} ventas · ${product.seller.rating ? `${product.seller.rating}★` : 'Sin calificaciones'}
              </div>
            </div>
            <a href="#/vendedor/${sanitize(product.seller.username)}" class="btn btn-outline btn-sm">Ver Tienda</a>
          </div>
        ` : ''}

        <div class="product-detail-actions">
          <div class="quantity-selector">
            <button class="btn btn-outline btn-sm" id="qty-decrease" aria-label="Disminuir cantidad">−</button>
            <input type="number" class="input quantity-input" id="qty-input" value="1" min="1" max="99" readonly>
            <button class="btn btn-outline btn-sm" id="qty-increase" aria-label="Aumentar cantidad">+</button>
          </div>
          <button class="btn btn-outline btn-sm" id="wishlist-toggle" data-id="${product.id}" aria-label="${inWishlist ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            ${inWishlist ? 'En Favoritos' : 'Favoritos'}
          </button>
        </div>

        <div class="product-detail-actions">
          <button class="btn btn-primary btn-lg btn-block" id="add-to-cart-btn">
            🛒 Agregar al Carrito
          </button>
        </div>
      </div>
    </div>

    ${product.reviewList && product.reviewList.length > 0 ? `
      <section class="product-reviews">
        <h3 class="section-title">Reseñas (${product.reviewList.length})</h3>
        ${product.reviewList.map(r => `
          <div class="review-card">
            <div class="review-header">
              <div class="review-avatar">${r.author?.[0]?.toUpperCase() || 'U'}</div>
              <span class="review-author">${sanitize(r.author)}</span>
              ${renderStars(r.rating || 0).outerHTML}
              <span class="review-date">${formatDate(r.createdAt)}</span>
            </div>
            ${r.comment ? `<p class="review-text">${sanitize(r.comment)}</p>` : ''}
          </div>
        `).join('')}
      </section>
    ` : ''}
  `;

  return container;
}
