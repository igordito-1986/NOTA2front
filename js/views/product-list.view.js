import { html, sanitize } from '../utils/dom.js';
import { formatCurrency } from '../utils/formatters.js';
import { renderStars } from '../components/star-rating.js';
import { renderPagination } from '../components/pagination.js';
import { renderProductCard } from './home.view.js';

const CATEGORIES_LIST = [
  { key: '', name: 'Todas' },
  { key: 'cuentas', name: 'Cuentas' },
  { key: 'items', name: 'Ítems' },
  { key: 'moneda', name: 'Moneda Virtual' },
  { key: 'boosting', name: 'Boosting' },
  { key: 'codigos', name: 'Códigos Digitales' }
];

export function renderProductList(products, pagination, activeFilters = {}) {
  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('div');
  header.className = 'products-header';
  header.innerHTML = `
    <div>
      <h1 class="section-title" style="margin-bottom:4px">Productos</h1>
      <p class="text-muted text-sm">${pagination?.total || 0} productos encontrados</p>
    </div>
    <div class="products-filters">
      <select class="select" id="sort-select" style="width:auto">
        <option value="">Ordenar por</option>
        <option value="price_asc" ${activeFilters.sort === 'price_asc' ? 'selected' : ''}>Precio: menor a mayor</option>
        <option value="price_desc" ${activeFilters.sort === 'price_desc' ? 'selected' : ''}>Precio: mayor a menor</option>
        <option value="newest" ${activeFilters.sort === 'newest' ? 'selected' : ''}>Más recientes</option>
        <option value="popular" ${activeFilters.sort === 'popular' ? 'selected' : ''}>Más populares</option>
      </select>
    </div>
  `;
  container.appendChild(header);

  const chips = document.createElement('div');
  chips.className = 'category-chips';
  chips.innerHTML = CATEGORIES_LIST.map(c => `
    <a href="#/productos${c.key ? `?categoria=${c.key}` : ''}"
       class="category-chip${activeFilters.category === c.key ? ' active' : ''}">
      ${c.name}
    </a>
  `).join('');
  container.appendChild(chips);

  if (products.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <div class="empty-state-icon">🔍</div>
      <h2 class="empty-state-title">No se encontraron productos</h2>
      <p>Intenta ajustar los filtros o probar con otra búsqueda.</p>
    `;
    container.appendChild(empty);
  } else {
    const grid = document.createElement('div');
    grid.className = 'products-grid';
    grid.innerHTML = products.map(p => renderProductCard(p)).join('');
    container.appendChild(grid);

    if (pagination && pagination.totalPages > 1) {
      const paginationEl = renderPagination(
        pagination.currentPage,
        pagination.totalPages,
        (page) => {
          const params = new URLSearchParams(window.location.hash.split('?')[1]);
          params.set('page', page);
          window.location.hash = `/productos?${params.toString()}`;
        }
      );
      container.appendChild(paginationEl);
    }
  }

  return container;
}
