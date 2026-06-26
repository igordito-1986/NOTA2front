import { sanitize } from '../utils/dom.js';
import { formatCurrency, formatDate } from '../utils/formatters.js';
import { renderStars, renderInteractiveStars } from '../components/star-rating.js';

export function renderOrderDetail(order) {
  const container = document.createElement('div');
  container.className = 'container';

  if (!order) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📦</div>
        <h2 class="empty-state-title">Orden no encontrada</h2>
        <a href="#/perfil/compras" class="btn btn-primary mt-lg">Volver a mis compras</a>
      </div>
    `;
    return container;
  }

  const statusMap = {
    pending: { label: 'Pendiente', class: 'warning' },
    completed: { label: 'Completado', class: 'success' },
    cancelled: { label: 'Cancelado', class: 'error' },
    delivered: { label: 'Entregado', class: 'success' }
  };

  const status = statusMap[order.status] || { label: order.status, class: 'warning' };

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:var(--spacing-md);margin-bottom:var(--spacing-xl)">
      <a href="#/perfil/compras" class="btn btn-ghost btn-sm">← Volver</a>
      <h1 class="section-title" style="margin-bottom:0">Orden #${sanitize(order.id)}</h1>
    </div>

    <div class="order-detail-card">
      <div class="order-detail-header">
        <span class="badge badge-${status.class}">${status.label}</span>
        <span class="text-sm text-muted">${formatDate(order.createdAt)}</span>
      </div>

      <div class="order-detail-body">
        <div class="order-detail-product">
          <div class="order-detail-product-image">
            <img src="${order.product?.images?.[0] || '/assets/images/placeholder.svg'}" alt="">
          </div>
          <div class="order-detail-product-info">
            <h3>${sanitize(order.product?.title || 'Producto')}</h3>
            <p class="text-muted text-sm">${sanitize(order.product?.category || '')}</p>
            <p class="text-sm">Vendedor: ${sanitize(order.product?.seller?.username || 'N/A')}</p>
          </div>
          <div class="order-detail-product-price">
            ${formatCurrency(order.total)}
          </div>
        </div>
      </div>

      <div class="order-detail-timeline">
        <div class="order-timeline-step completed">
          <div class="order-timeline-dot"></div>
          <div class="order-timeline-content">
            <strong>Compra realizada</strong>
            <span class="text-xs text-muted">${formatDate(order.createdAt)}</span>
          </div>
        </div>
        ${order.status === 'pending' ? `
          <div class="order-timeline-step active">
            <div class="order-timeline-dot"></div>
            <div class="order-timeline-content">
              <strong>Pendiente de entrega</strong>
              <span class="text-xs text-muted">El vendedor procesará tu pedido pronto</span>
            </div>
          </div>
        ` : ''}
        ${order.status === 'completed' || order.status === 'delivered' ? `
          <div class="order-timeline-step completed">
            <div class="order-timeline-dot"></div>
            <div class="order-timeline-content">
              <strong>${order.status === 'delivered' ? 'Entregado' : 'Completado'}</strong>
              <span class="text-xs text-muted">Producto entregado</span>
            </div>
          </div>
        ` : ''}
        ${order.status === 'cancelled' ? `
          <div class="order-timeline-step cancelled">
            <div class="order-timeline-dot"></div>
            <div class="order-timeline-content">
              <strong>Cancelado</strong>
              <span class="text-xs text-muted">La orden fue cancelada</span>
            </div>
          </div>
        ` : ''}
      </div>

      <div class="order-detail-actions">
        ${order.status === 'completed' ? `
          <button class="btn btn-primary" id="confirm-delivery-btn" data-order-id="${order.id}">
            ✓ Confirmar Entrega
          </button>
          <button class="btn btn-outline" id="rate-seller-btn" data-order-id="${order.id}">
            ⭐ Calificar Vendedor
          </button>
        ` : ''}
        ${order.status === 'pending' ? `
          <button class="btn btn-ghost" id="cancel-order-btn" data-order-id="${order.id}" style="color:var(--clr-error)">
            Cancelar Orden
          </button>
        ` : ''}
        <a href="#/mensajes" class="btn btn-outline">
          💬 Contactar Vendedor
        </a>
      </div>
    </div>

    <div class="modal-backdrop" id="review-modal">
      <div class="modal" style="max-width:400px">
        <div class="modal-header">
          <h3 class="modal-title">Calificar Vendedor</h3>
          <button class="modal-close" data-action="close-review">&times;</button>
        </div>
        <div style="text-align:center;padding:var(--spacing-lg)">
          <p style="margin-bottom:var(--spacing-md)">¿Qué tal fue tu experiencia con ${sanitize(order.product?.seller?.username || 'el vendedor')}?</p>
          <div id="review-stars"></div>
          <textarea class="input" id="review-comment" placeholder="Escribe un comentario (opcional)..." rows="3" style="margin-top:var(--spacing-md)"></textarea>
          <button class="btn btn-primary btn-block mt-lg" id="submit-review-btn">Enviar Calificación</button>
        </div>
      </div>
    </div>
  `;

  return container;
}
