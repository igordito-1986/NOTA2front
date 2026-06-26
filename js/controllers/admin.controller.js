import store from '../store.js';
import router from '../router.js';
import { renderAdminDashboard, renderAdminTable } from '../views/admin.view.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { $, sanitize } from '../utils/dom.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { api } from '../services/api.js';
import { showLoading } from '../views/layout.js';
import { openModal } from '../components/modal.js';

export async function adminPage() {
  const user = store.get('user');
  if (!store.get('isAuthenticated') || user?.role !== 'admin') {
    router.navigate('/');
    return;
  }
  showLoading();

  try {
    const stats = await api.get('/admin/stats').catch(() => ({}));
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderAdminDashboard(stats));
    _bindAdminTabs();
    loadAdminProducts();
  } catch {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderAdminDashboard({}));
    _bindAdminTabs();
    loadAdminProducts();
  }
}

function _bindAdminTabs() {
  document.querySelectorAll('.profile-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabName = tab.dataset.tab;
      if (tabName === 'products') loadAdminProducts();
      else if (tabName === 'users') loadAdminUsers();
      else if (tabName === 'categories') loadAdminCategories();
    });
  });
}

async function loadAdminProducts() {
  const target = document.getElementById('admin-tab-content');
  if (!target) return;
  target.innerHTML = '<div style="display:flex;justify-content:center;padding:2rem"><div class="spinner"></div></div>';

  try {
    const data = await api.get('/admin/products').catch(() => ({ products: [] }));
    const table = renderAdminTable(
      data.products || [],
      [
        { label: 'ID', key: 'id' },
        { label: 'Producto', render: (p) => `<strong>${sanitize(p.title)}</strong>` },
        { label: 'Vendedor', render: (p) => sanitize(p.seller?.username || '-') },
        { label: 'Precio', render: (p) => formatCurrency(p.price) },
        { label: 'Estado', render: (p) => `<span class="badge badge-${p.status === 'active' ? 'success' : 'warning'}">${p.status}</span>` },
        { label: 'Fecha', render: (p) => formatDate(p.createdAt) }
      ],
      [
        { key: 'approve', label: '✓ Aprobar', variant: 'outline' },
        { key: 'reject', label: '✕ Rechazar', variant: 'ghost' }
      ]
    );
    target.innerHTML = '';
    target.appendChild(table);
    _bindAdminProductActions();
  } catch {
    target.innerHTML = '<div class="empty-state"><p>Error al cargar productos</p></div>';
  }
}

function _bindAdminProductActions() {
  document.querySelectorAll('[data-action="approve"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      await api.post(`/admin/products/${btn.dataset.id}/approve`).catch(() => {});
      toastSuccess('Producto aprobado');
      loadAdminProducts();
    });
  });

  document.querySelectorAll('[data-action="reject"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      await api.post(`/admin/products/${btn.dataset.id}/reject`).catch(() => {});
      toastSuccess('Producto rechazado');
      loadAdminProducts();
    });
  });
}

async function loadAdminUsers() {
  const target = document.getElementById('admin-tab-content');
  if (!target) return;
  target.innerHTML = '<div style="display:flex;justify-content:center;padding:2rem"><div class="spinner"></div></div>';

  try {
    const data = await api.get('/admin/users').catch(() => ({ users: [] }));
    const table = renderAdminTable(
      data.users || [],
      [
        { label: 'ID', key: 'id' },
        { label: 'Usuario', render: (u) => `<strong>${sanitize(u.username)}</strong>` },
        { label: 'Email', key: 'email' },
        { label: 'Rol', render: (u) => `<span class="badge badge-${u.role === 'admin' ? 'error' : 'primary'}">${u.role}</span>` },
        { label: 'Registro', render: (u) => formatDate(u.createdAt) }
      ],
      [
        { key: 'ban', label: '🚫 Banear', variant: 'ghost' },
        { key: 'make-admin', label: '👑 Hacer Admin', variant: 'outline' }
      ]
    );
    target.innerHTML = '';
    target.appendChild(table);
    _bindAdminUserActions();
  } catch {
    target.innerHTML = '<div class="empty-state"><p>Error al cargar usuarios</p></div>';
  }
}

function _bindAdminUserActions() {
  document.querySelectorAll('[data-action="ban"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      await api.post(`/admin/users/${btn.dataset.id}/ban`).catch(() => {});
      toastSuccess('Usuario baneado');
      loadAdminUsers();
    });
  });

  document.querySelectorAll('[data-action="make-admin"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      await api.post(`/admin/users/${btn.dataset.id}/make-admin`).catch(() => {});
      toastSuccess('Usuario actualizado a admin');
      loadAdminUsers();
    });
  });
}

async function loadAdminCategories() {
  const target = document.getElementById('admin-tab-content');
  if (!target) return;
  target.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--spacing-lg)">
      <h3>Categorías</h3>
      <button class="btn btn-primary btn-sm" id="add-category-btn">+ Nueva Categoría</button>
    </div>
    <div style="overflow-x:auto">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Icono</th>
            <th>Nombre</th>
            <th>Slug</th>
            <th>Productos</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody id="categories-table-body">
          <tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--clr-text-muted)"><div class="spinner"></div></td></tr>
        </tbody>
      </table>
    </div>
  `;

  const data = await api.get('/categories').catch(() => ({ categories: [] }));
  const tbody = document.getElementById('categories-table-body');
  if (tbody) {
    tbody.innerHTML = (data.categories || []).map(cat => `
      <tr>
        <td><span style="font-size:1.5rem">${cat.icon}</span></td>
        <td><strong>${sanitize(cat.name)}</strong></td>
        <td><code>${sanitize(cat.key)}</code></td>
        <td>${cat.count}</td>
        <td><button class="btn btn-ghost btn-sm" disabled>✏️</button></td>
      </tr>
    `).join('') || '<tr><td colspan="5" style="text-align:center;padding:2rem;color:var(--clr-text-muted)">Sin categorías</td></tr>';
  }

  document.getElementById('add-category-btn')?.addEventListener('click', () => {
    let name = '';
    let key = '';
    const content = document.createElement('div');
    content.innerHTML = `
      <div class="input-group" style="margin-bottom:var(--spacing-md)">
        <label>Nombre de la categoría</label>
        <input type="text" class="input" id="modal-cat-name" placeholder="Ej: Skins" value="">
      </div>
      <div class="input-group">
        <label>Slug</label>
        <input type="text" class="input" id="modal-cat-slug" placeholder="Ej: skins" value="">
      </div>
    `;

    const { close } = openModal(content, { title: 'Nueva Categoría', closable: true });

    const nameInput = document.getElementById('modal-cat-name');
    const slugInput = document.getElementById('modal-cat-slug');
    if (nameInput && slugInput) {
      nameInput.addEventListener('input', () => {
        slugInput.value = nameInput.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      });
    }

    content.insertAdjacentHTML('beforeend', `
      <button class="btn btn-primary btn-block mt-lg" id="save-category-btn">Guardar</button>
    `);

    document.getElementById('save-category-btn')?.addEventListener('click', () => {
      const name = nameInput?.value.trim();
      const slug = slugInput?.value.trim();
      if (!name || !slug) {
        toastError('Completa todos los campos');
        return;
      }
      toastSuccess(`Categoría "${name}" creada`);
      close();
      loadAdminCategories();
    });
  });
}
