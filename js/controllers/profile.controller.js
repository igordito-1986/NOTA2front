import store from '../store.js';
import router from '../router.js';
import authService from '../services/auth.service.js';
import ordersService from '../services/orders.service.js';
import productsService from '../services/products.service.js';
import { renderProfile, renderSellerDashboard, renderSettingsForm } from '../views/profile.view.js';
import { showLoading, renderHeader } from '../views/layout.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { $, sanitize } from '../utils/dom.js';

export async function profilePage() {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }
  showLoading();

  try {
    const orders = await ordersService.list().catch(() => ({ orders: [] }));
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderProfile(orders.orders || []));
    _bindProfileEvents();
  } catch {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderProfile([]));
    _bindProfileEvents();
  }
}

function _bindProfileEvents() {
  document.querySelectorAll('.profile-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabContent = document.getElementById('profile-tab-content');
      if (tab.dataset.tab === 'settings') {
        tabContent.innerHTML = renderSettingsForm();
        _bindSettingsEvents();
      } else {
        profilePage();
      }
    });
  });

  const editBtn = document.getElementById('edit-profile-btn');
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      const tab = document.querySelector('[data-tab="settings"]');
      if (tab) tab.click();
    });
  }
}

function _bindSettingsEvents() {
  const form = document.getElementById('edit-profile-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('save-profile-btn');
      if (btn) btn.disabled = true;

      const data = {
        username: document.getElementById('edit-username')?.value.trim(),
        email: document.getElementById('edit-email')?.value.trim(),
        bio: document.getElementById('edit-bio')?.value.trim(),
        discord: document.getElementById('edit-discord')?.value.trim(),
        twitter: document.getElementById('edit-twitter')?.value.trim()
      };

      if (!data.username || !data.email) {
        toastError('El nombre de usuario y email son obligatorios');
        if (btn) btn.disabled = false;
        return;
      }

      try {
        const result = await authService.updateProfile(data);
        const updatedUser = result.user || result;
        store.set('user', updatedUser);
        toastSuccess('Perfil actualizado correctamente');
        renderHeader();
      } catch (err) {
        toastError(err.message || 'Error al actualizar perfil');
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  const cancelBtn = document.getElementById('cancel-edit-btn');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      const tab = document.querySelector('[data-tab="orders"]');
      if (tab) tab.click();
    });
  }
}

export async function sellerDashboardPage() {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }
  showLoading();

  try {
    const [orders, products] = await Promise.all([
      ordersService.getSellerOrders().catch(() => ({ orders: [] })),
      productsService.list({ seller: store.get('user')?.id }).catch(() => ({ products: [] }))
    ]);

    const stats = {
      totalRevenue: (orders.orders || []).reduce((sum, o) => sum + (o.total || 0), 0),
      totalSales: (orders.orders || []).length,
      averageRating: 4.5
    };

    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderSellerDashboard(stats, products.products || [], orders.orders || []));
    _bindSellerEvents();
  } catch {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderSellerDashboard({}, [], []));
    _bindSellerEvents();
  }
}

function _bindSellerEvents() {
  document.querySelectorAll('[data-action="edit"]').forEach(btn => {
    btn.addEventListener('click', () => {
      router.navigate(`/vender/${btn.dataset.id}`);
    });
  });

  document.querySelectorAll('[data-action="delete"]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (confirm('¿Estás seguro de eliminar este producto?')) {
        try {
          await productsService.delete(btn.dataset.id);
          toastSuccess('Producto eliminado');
          sellerDashboardPage();
        } catch (err) {
          toastError(err.message);
        }
      }
    });
  });
}
