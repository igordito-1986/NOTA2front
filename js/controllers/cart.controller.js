import store from '../store.js';
import router from '../router.js';
import cartService from '../services/cart.service.js';
import { renderCart } from '../views/cart.view.js';
import { renderHeader } from '../views/layout.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { $ } from '../utils/dom.js';

export function cartPage() {
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderCart());
  _bindCartEvents();
}

function _bindCartEvents() {
  document.querySelectorAll('[data-action="increase"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const item = store.get('cart').find(i => i.id === id);
      if (item) {
        cartService.updateQuantity(id, item.quantity + 1);
        cartPage();
        renderHeader();
      }
    });
  });

  document.querySelectorAll('[data-action="decrease"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const item = store.get('cart').find(i => i.id === id);
      if (item && item.quantity > 1) {
        cartService.updateQuantity(id, item.quantity - 1);
        cartPage();
        renderHeader();
      }
    });
  });

  document.querySelectorAll('[data-action="remove"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      cartService.remove(id);
      cartPage();
      renderHeader();
      toastSuccess('Producto eliminado del carrito');
    });
  });

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (!store.get('isAuthenticated')) {
        router.navigate('/login');
        toastError('Debes iniciar sesión para comprar');
        return;
      }
      router.navigate('/checkout');
    });
  }
}
