import store from '../store.js';
import { api } from '../services/api.js';
import { showLoading, showError } from '../views/layout.js';
import { renderProductCard } from '../views/home.view.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { sanitize } from '../utils/dom.js';

export async function sellerStorePage(params) {
  showLoading();
  const content = document.getElementById('main-content');

  try {
    const data = await api.get(`/users/${params.username}/products`);
    const { products, seller } = data;

    const container = document.createElement('div');
    container.className = 'container';

    container.innerHTML = `
      <div class="seller-store-header">
        <div class="seller-store-avatar">${seller.username?.[0]?.toUpperCase() || 'V'}</div>
        <div class="seller-store-info">
          <h1>${sanitize(seller.username)}</h1>
          <div class="seller-store-stats">
            <span>✦ ${seller.rating || 0} ★</span>
            <span>📦 ${seller.sales || 0} ventas</span>
            <span>🎮 ${products.length} productos</span>
            ${seller.verified ? '<span class="badge badge-primary">✓ Verificado</span>' : ''}
          </div>
          <p class="text-sm text-muted">Miembro desde ${seller.createdAt ? formatDate(seller.createdAt) : 'hoy'}</p>
        </div>
      </div>

      <h2 class="section-title">Productos de ${sanitize(seller.username)}</h2>

      ${products.length > 0 ? `
        <div class="products-grid" id="seller-products-grid">
          ${products.map(p => renderProductCard(p)).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <div class="empty-state-icon">🎮</div>
          <h2 class="empty-state-title">Este vendedor no tiene productos aún</h2>
        </div>
      `}
    `;

    content.innerHTML = '';
    content.appendChild(container);
  } catch (err) {
    if (err.status === 404) {
      showError('Vendedor no encontrado');
    } else {
      showError('Error al cargar la tienda del vendedor');
    }
  }
}
