import store from '../store.js';
import { html, sanitize } from '../utils/dom.js';
import { formatCurrency } from '../utils/formatters.js';

export function renderCart() {
  const cart = store.get('cart');
  const container = document.createElement('div');
  container.className = 'container';

  container.innerHTML = `
    <h1 class="section-title">Carrito de Compras</h1>
  `;

  if (cart.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <div class="empty-state-icon">🛒</div>
      <h2 class="empty-state-title">Tu carrito está vacío</h2>
      <p>Explora nuestros productos y agrega lo que necesites.</p>
      <a href="#/productos" class="btn btn-primary mt-lg">Explorar Productos</a>
    `;
    container.appendChild(empty);
    return container;
  }

  const layout = document.createElement('div');
  layout.className = 'cart-layout';

  const itemsDiv = document.createElement('div');
  itemsDiv.className = 'cart-items';

  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.images?.[0] || '/assets/images/placeholder.svg'}" alt="${sanitize(item.title)}" loading="lazy">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-title">${sanitize(item.title)}</div>
        <div class="cart-item-meta">${sanitize(item.category)} · ${sanitize(item.seller?.username || 'Vendedor')}</div>
      </div>
      <div class="cart-item-actions">
        <div class="cart-item-price">${formatCurrency(item.price)}</div>
        <div class="flex items-center gap-sm">
          <button class="btn btn-outline btn-sm" data-action="decrease" data-id="${item.id}">−</button>
          <span style="min-width:24px;text-align:center">${item.quantity}</span>
          <button class="btn btn-outline btn-sm" data-action="increase" data-id="${item.id}">+</button>
          <button class="btn btn-ghost btn-sm" data-action="remove" data-id="${item.id}" style="color:var(--clr-error)">🗑</button>
        </div>
        <div class="text-sm text-muted">Subtotal: ${formatCurrency(item.price * item.quantity)}</div>
      </div>
    `;
    itemsDiv.appendChild(itemEl);
  });

  layout.appendChild(itemsDiv);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const summary = document.createElement('div');
  summary.className = 'cart-summary';
  summary.innerHTML = `
    <h3 class="cart-summary-title">Resumen</h3>
    <div class="cart-summary-row">
      <span>Subtotal (${cart.length} productos)</span>
      <span>${formatCurrency(total)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Comisión de servicio</span>
      <span>${formatCurrency(total * 0.05)}</span>
    </div>
    <div class="cart-coupon">
      <input type="text" class="input" placeholder="Cupón de descuento" id="coupon-input">
      <button class="btn btn-outline" id="apply-coupon">Aplicar</button>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span class="cart-summary-value">${formatCurrency(total * 1.05)}</span>
    </div>
    <button class="btn btn-primary btn-lg btn-block mt-lg" id="checkout-btn">
      Proceder al Pago
    </button>
    <a href="#/productos" class="btn btn-ghost btn-block mt-sm">Seguir Comprando</a>
  `;

  layout.appendChild(summary);
  container.appendChild(layout);

  return container;
}
