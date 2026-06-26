import store from '../store.js';
import router from '../router.js';
import cartService from '../services/cart.service.js';
import ordersService from '../services/orders.service.js';
import { renderCheckout } from '../views/checkout.view.js';
import { renderHeader } from '../views/layout.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { $, sanitize } from '../utils/dom.js';

export function checkoutPage() {
  const cart = store.get('cart');
  if (cart.length === 0) {
    router.navigate('/carrito');
    return;
  }
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }

  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderCheckout());
  _bindCheckoutEvents();
}

function _bindCheckoutEvents() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Procesando pago...';

    try {
      const orderData = {
        email: sanitize(form.email.value.trim()),
        phone: sanitize(form.phone.value.trim()),
        notes: sanitize(form.notes.value.trim()),
        paymentMethod: form.payment.value,
        items: store.get('cart').map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      };

      await ordersService.create(orderData);
      cartService.clear();
      renderHeader();

      toastSuccess('¡Compra realizada con éxito! Revisa tu email para los detalles.');
      router.navigate('/perfil/compras');
    } catch (err) {
      toastError(err.message || 'Error al procesar el pago');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirmar y Pagar';
    }
  });
}
