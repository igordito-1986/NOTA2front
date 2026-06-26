import store from '../store.js';
import { sanitize } from '../utils/dom.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';

export function renderProfile(orders = []) {
  const user = store.get('user');
  const container = document.createElement('div');
  container.className = 'container';

  if (!user) {
    container.innerHTML = `<div class="empty-state"><p>Cargando...</p></div>`;
    return container;
  }

  container.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">${user.username?.[0]?.toUpperCase() || 'U'}</div>
      <div class="profile-info">
        <h1>${sanitize(user.username || 'Usuario')}</h1>
        <p>${sanitize(user.email || '')}${user.verified ? ' · ✓ Verificado' : ''}</p>
        <p class="text-sm text-muted">Miembro desde ${user.createdAt ? formatDate(user.createdAt) : 'hoy'}</p>
      </div>
    </div>

    <div class="profile-tabs">
      <button class="profile-tab active" data-tab="orders">📦 Mis Compras</button>
      <button class="profile-tab" data-tab="settings">⚙️ Configuración</button>
    </div>

    <div id="profile-tab-content">
      ${_renderOrdersTab(orders)}
    </div>
  `;

  return container;
}

function _renderOrdersTab(orders) {
  if (orders.length > 0) {
    return `
      <div class="profile-orders">
        ${orders.map(order => `
          <a href="#/orden/${order.id}" class="order-card" style="cursor:pointer">
            <div class="order-card-left">
              <span class="order-card-id">#${order.id}</span>
              <span class="order-card-product">${sanitize(order.product?.title || 'Producto')}</span>
              <span class="order-card-date">${formatDate(order.createdAt)}</span>
            </div>
            <div style="text-align:right">
              <div style="font-weight:var(--fw-bold);color:var(--clr-primary)">${formatCurrency(order.total)}</div>
              <span class="badge badge-${order.status === 'completed' ? 'success' : order.status === 'pending' ? 'warning' : 'error'}">
                ${order.status === 'completed' ? 'Completado' : order.status === 'pending' ? 'Pendiente' : 'Cancelado'}
              </span>
            </div>
          </a>
        `).join('')}
      </div>
    `;
  }
  return `
    <div class="empty-state">
      <div class="empty-state-icon">📦</div>
      <h2 class="empty-state-title">No tienes compras aún</h2>
      <p>Cuando realices una compra, aparecerá aquí.</p>
      <a href="#/productos" class="btn btn-primary mt-lg">Explorar Productos</a>
    </div>
  `;
}

export function renderSettingsForm() {
  const user = store.get('user');
  if (!user) return '<p>Cargando...</p>';

  return `
    <div class="settings-form">
      <h2 style="margin-bottom:var(--spacing-lg)">Editar Perfil</h2>
      <form id="edit-profile-form">
        <div class="input-group">
          <label for="edit-username">Nombre de usuario</label>
          <input type="text" class="input" id="edit-username" value="${sanitize(user.username || '')}" required minlength="3" maxlength="30">
        </div>
        <div class="input-group">
          <label for="edit-email">Correo electrónico</label>
          <input type="email" class="input" id="edit-email" value="${sanitize(user.email || '')}" required>
        </div>
        <div class="input-group">
          <label for="edit-bio">Biografía</label>
          <textarea class="input" id="edit-bio" rows="3" placeholder="Cuéntanos sobre ti..." maxlength="500">${sanitize(user.bio || '')}</textarea>
        </div>
        <div class="input-group">
          <label>Redes sociales</label>
          <input type="text" class="input" id="edit-discord" value="${sanitize(user.discord || '')}" placeholder="Discord (ej: usuario#1234)" style="margin-bottom:var(--spacing-sm)">
          <input type="text" class="input" id="edit-twitter" value="${sanitize(user.twitter || '')}" placeholder="Twitter (ej: @usuario)">
        </div>
        <div style="display:flex;gap:var(--spacing-md);margin-top:var(--spacing-lg)">
          <button type="submit" class="btn btn-primary" id="save-profile-btn">💾 Guardar Cambios</button>
          <button type="button" class="btn btn-outline" id="cancel-edit-btn">Cancelar</button>
        </div>
      </form>
    </div>
  `;
}

export function renderSellerDashboard(stats = {}, products = [], orders = []) {
  const container = document.createElement('div');
  container.className = 'container';

  container.innerHTML = `
    <h1 class="section-title">Panel de Vendedor</h1>

    <div class="dashboard-grid">
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon">💰</div>
        <div class="dashboard-stat-value">${formatCurrency(stats.totalRevenue || 0)}</div>
        <div class="dashboard-stat-label">Ingresos Totales</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon">📦</div>
        <div class="dashboard-stat-value">${stats.totalSales || 0}</div>
        <div class="dashboard-stat-label">Ventas Realizadas</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon">🎮</div>
        <div class="dashboard-stat-value">${products.length || 0}</div>
        <div class="dashboard-stat-label">Productos Activos</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon">⭐</div>
        <div class="dashboard-stat-value">${stats.averageRating || 0}★</div>
        <div class="dashboard-stat-label">Calificación Promedio</div>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--spacing-lg)">
      <h2 class="section-title" style="margin-bottom:0">Mis Productos</h2>
      <a href="#/vender" class="btn btn-primary">+ Nuevo Producto</a>
    </div>

    ${products.length > 0 ? `
      <div class="products-grid" style="margin-bottom:var(--spacing-2xl)">
        ${products.map(p => `
          <div class="product-card" style="cursor:default">
            <div class="product-card-image">
              <img src="${p.images?.[0] || '/assets/images/placeholder.svg'}" alt="${sanitize(p.title)}" loading="lazy">
            </div>
            <div class="product-card-body">
              <div class="product-card-category">${sanitize(p.category)}</div>
              <h3 class="product-card-title">${sanitize(p.title)}</h3>
              <div class="product-card-footer">
                <div class="product-card-price">${formatCurrency(p.price)}</div>
                <div class="flex gap-sm">
                  <button class="btn btn-outline btn-sm" data-action="edit" data-id="${p.id}">✏️</button>
                  <button class="btn btn-ghost btn-sm" data-action="delete" data-id="${p.id}" style="color:var(--clr-error)">🗑</button>
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : `
      <div class="empty-state" style="margin-bottom:var(--spacing-2xl)">
        <div class="empty-state-icon">🎮</div>
        <h2 class="empty-state-title">No tienes productos publicados</h2>
        <a href="#/vender" class="btn btn-primary mt-lg">Publicar tu primer producto</a>
      </div>
    `}
  `;

  return container;
}
