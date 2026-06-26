import { sanitize } from '../utils/dom.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';

export function renderAdminDashboard(stats = {}) {
  const container = document.createElement('div');
  container.className = 'container';

  container.innerHTML = `
    <h1 class="section-title">Panel de Administración</h1>

    <div class="dashboard-grid">
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon" style="background:var(--clr-primary)">👥</div>
        <div class="dashboard-stat-value">${stats.totalUsers || 0}</div>
        <div class="dashboard-stat-label">Usuarios Registrados</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon" style="background:var(--clr-success)">🎮</div>
        <div class="dashboard-stat-value">${stats.totalProducts || 0}</div>
        <div class="dashboard-stat-label">Productos Totales</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon" style="background:var(--clr-warning);color:var(--clr-text-inverse)">💰</div>
        <div class="dashboard-stat-value">${formatCurrency(stats.totalRevenue || 0)}</div>
        <div class="dashboard-stat-label">Ingresos por Comisiones</div>
      </div>
      <div class="dashboard-stat">
        <div class="dashboard-stat-icon" style="background:var(--clr-secondary)">📊</div>
        <div class="dashboard-stat-value">${stats.pendingApproval || 0}</div>
        <div class="dashboard-stat-label">Pendientes de Aprobación</div>
      </div>
    </div>

    <div class="profile-tabs">
      <button class="profile-tab active" data-tab="products">🎮 Productos</button>
      <button class="profile-tab" data-tab="users">👥 Usuarios</button>
      <button class="profile-tab" data-tab="categories">📁 Categorías</button>
    </div>

    <div id="admin-tab-content">
      <div class="empty-state">
        <p>Selecciona una pestaña para gestionar</p>
      </div>
    </div>
  `;

  return container;
}

export function renderAdminTable(items, columns, actions = []) {
  const table = document.createElement('div');
  table.innerHTML = `
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead>
          <tr>${columns.map(col => `<th>${col.label}</th>`).join('')}
            ${actions.length > 0 ? '<th>Acciones</th>' : ''}
          </tr>
        </thead>
        <tbody>
          ${items.map(item => `
            <tr>
              ${columns.map(col => `<td>${col.render ? col.render(item) : sanitize(item[col.key] || '')}</td>`).join('')}
              ${actions.length > 0 ? `
                <td>
                  <div class="admin-actions">
                    ${actions.map(action => `
                      <button class="btn btn-${action.variant || 'outline'} btn-sm" data-action="${action.key}" data-id="${item.id}">
                        ${action.label}
                      </button>
                    `).join('')}
                  </div>
                </td>
              ` : ''}
            </tr>
          `).join('')}
          ${items.length === 0 ? `
            <tr><td colspan="${columns.length + (actions.length > 0 ? 1 : 0)}" style="text-align:center;padding:2rem;color:var(--clr-text-muted)">Sin registros</td></tr>
          ` : ''}
        </tbody>
      </table>
    </div>
  `;

  return table;
}
