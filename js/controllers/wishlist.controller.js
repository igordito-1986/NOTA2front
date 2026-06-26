import store from '../store.js';
import router from '../router.js';
import productsService from '../services/products.service.js';
import wishlistService from '../services/wishlist.service.js';
import { showLoading } from '../views/layout.js';
import { renderProductCard } from '../views/home.view.js';
import { toastSuccess } from '../components/toast.js';
import { sanitize } from '../utils/dom.js';

export async function wishlistPage() {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }
  showLoading();

  const content = document.getElementById('main-content');
  const container = document.createElement('div');
  container.className = 'container';

  const items = wishlistService.getItems();

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❤️</div>
        <h2 class="empty-state-title">No tienes favoritos</h2>
        <p>Guarda productos que te interesen y aparecerán aquí.</p>
        <a href="#/productos" class="btn btn-primary mt-lg">Explorar Productos</a>
      </div>
    `;
    content.innerHTML = '';
    content.appendChild(container);
    return;
  }

  try {
    const allProducts = await productsService.list({ limit: 100 }).catch(() => ({ products: [] }));
    const wishlistProducts = allProducts.products.filter(p =>
      items.some(w => w.id === p.id)
    );

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--spacing-xl)">
        <h1 class="section-title" style="margin-bottom:0">Mis Favoritos</h1>
        <span class="text-muted text-sm">${wishlistProducts.length} productos</span>
      </div>
      <div class="products-grid" id="wishlist-grid">
        ${wishlistProducts.length > 0
          ? wishlistProducts.map(p => renderProductCard(p)).join('')
          : `<div class="empty-state"><p>Los productos ya no están disponibles</p></div>`
        }
      </div>
    `;

    content.innerHTML = '';
    content.appendChild(container);

    document.querySelectorAll('[data-action="wishlist"]').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const productId = btn.dataset.id;
        const product = { id: productId };
        wishlistService.toggle(product);
        wishlistPage();
        toastSuccess('Eliminado de favoritos');
        const { default: layout } = await import('../views/layout.js');
        layout.renderHeader();
      });
    });
  } catch {
    container.innerHTML = `<div class="empty-state"><p>Error al cargar favoritos</p></div>`;
    content.innerHTML = '';
    content.appendChild(container);
  }
}
