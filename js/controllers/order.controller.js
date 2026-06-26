import store from '../store.js';
import router from '../router.js';
import ordersService from '../services/orders.service.js';
import { renderOrderDetail } from '../views/order-detail.view.js';
import { renderHeader } from '../views/layout.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { renderInteractiveStars } from '../components/star-rating.js';

export async function orderDetailPage(params) {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }

  try {
    const data = await ordersService.getById(params.id);
    const order = data.order || data;
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderOrderDetail(order));
    _bindOrderEvents(order);
  } catch {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderOrderDetail(null));
  }
}

function _bindOrderEvents(order) {
  const confirmBtn = document.getElementById('confirm-delivery-btn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', async () => {
      try {
        await ordersService.confirmDelivery(order.id);
        toastSuccess('Entrega confirmada. ¡Gracias por tu compra!');
        orderDetailPage({ id: order.id });
      } catch (err) {
        toastError(err.message || 'Error al confirmar entrega');
      }
    });
  }

  const cancelBtn = document.getElementById('cancel-order-btn');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', async () => {
      if (!confirm('¿Estás seguro de cancelar esta orden?')) return;
      try {
        await ordersService.cancel(order.id);
        toastSuccess('Orden cancelada');
        orderDetailPage({ id: order.id });
      } catch (err) {
        toastError(err.message || 'Error al cancelar');
      }
    });
  }

  const rateBtn = document.getElementById('rate-seller-btn');
  const reviewModal = document.getElementById('review-modal');
  if (rateBtn && reviewModal) {
    rateBtn.addEventListener('click', () => {
      reviewModal.classList.add('open');
      const starsContainer = document.getElementById('review-stars');
      let selectedRating = 0;
      if (starsContainer) {
        starsContainer.innerHTML = '';
        const interactive = renderInteractiveStars((val) => {
          selectedRating = val;
        });
        starsContainer.appendChild(interactive);
      }

      const closeBtn = reviewModal.querySelector('[data-action="close-review"]');
      if (closeBtn) closeBtn.addEventListener('click', () => reviewModal.classList.remove('open'));

      reviewModal.addEventListener('click', (e) => {
        if (e.target === reviewModal) reviewModal.classList.remove('open');
      });

      const submitReview = document.getElementById('submit-review-btn');
      if (submitReview) {
        submitReview.onclick = () => {
          if (selectedRating === 0) {
            toastError('Selecciona una calificación');
            return;
          }
          toastSuccess('¡Calificación enviada! Gracias por tu feedback.');
          reviewModal.classList.remove('open');
        };
      }
    });
  }
}
