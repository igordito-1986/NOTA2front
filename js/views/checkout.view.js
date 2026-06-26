import store from '../store.js';
import { sanitize } from '../utils/dom.js';
import { formatCurrency } from '../utils/formatters.js';

export function renderCheckout() {
  const cart = store.get('cart');
  const container = document.createElement('div');
  container.className = 'container';

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h2 class="empty-state-title">Tu carrito está vacío</h2>
        <a href="#/productos" class="btn btn-primary mt-lg">Explorar Productos</a>
      </div>
    `;
    return container;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  container.innerHTML = `
    <h1 class="section-title">Finalizar Compra</h1>
    <div class="cart-layout">
      <div>
        <form id="checkout-form" novalidate>
          <div style="background:var(--clr-bg-card);border:1px solid var(--clr-border);border-radius:var(--radius-lg);padding:var(--spacing-xl);margin-bottom:var(--spacing-lg)">
            <h3 style="margin-bottom:var(--spacing-lg)">Información de Contacto</h3>
            <div class="input-group mb-md">
              <label for="checkout-email">Email</label>
              <input type="email" class="input" id="checkout-email" name="email" required placeholder="tu@email.com">
            </div>
            <div class="input-group mb-md">
              <label for="checkout-phone">Teléfono (opcional)</label>
              <input type="tel" class="input" id="checkout-phone" name="phone" placeholder="+56 9 1234 5678">
            </div>
            <div class="input-group">
              <label for="checkout-notes">Notas para el vendedor</label>
              <textarea class="input" id="checkout-notes" name="notes" rows="3" placeholder="Instrucciones especiales..."></textarea>
            </div>
          </div>

          <div style="background:var(--clr-bg-card);border:1px solid var(--clr-border);border-radius:var(--radius-lg);padding:var(--spacing-xl)">
            <h3 style="margin-bottom:var(--spacing-lg)">Método de Pago</h3>
            <div style="display:flex;flex-direction:column;gap:var(--spacing-sm)">
              <label class="flex items-center gap-sm" style="padding:var(--spacing-md);background:var(--clr-bg-alt);border-radius:var(--radius-md);cursor:pointer">
                <input type="radio" name="payment" value="card" checked>
                <span>💳 Tarjeta de Crédito/Débito</span>
              </label>
              <label class="flex items-center gap-sm" style="padding:var(--spacing-md);background:var(--clr-bg-alt);border-radius:var(--radius-md);cursor:pointer">
                <input type="radio" name="payment" value="transfer">
                <span>🏦 Transferencia Bancaria</span>
              </label>
              <label class="flex items-center gap-sm" style="padding:var(--spacing-md);background:var(--clr-bg-alt);border-radius:var(--radius-md);cursor:pointer">
                <input type="radio" name="payment" value="crypto">
                <span>₿ Criptomonedas</span>
              </label>
            </div>
          </div>

          <button type="submit" class="btn btn-primary btn-lg btn-block mt-lg">
            Confirmar y Pagar — ${formatCurrency(total * 1.05)}
          </button>
        </form>
      </div>

      <div>
        <div class="cart-summary">
          <h3 class="cart-summary-title">Resumen del Pedido</h3>
          ${cart.map(item => `
            <div class="flex items-center gap-md" style="padding:var(--spacing-sm) 0;border-bottom:1px solid var(--clr-border)">
              <div style="width:48px;height:36px;border-radius:var(--radius-sm);overflow:hidden;background:var(--clr-bg-alt);flex-shrink:0">
                <img src="${item.images?.[0] || '/assets/images/placeholder.svg'}" alt="" style="width:100%;height:100%;object-fit:cover">
              </div>
              <div style="flex:1;font-size:var(--fs-sm)">
                <div style="font-weight:var(--fw-semibold)">${sanitize(item.title)}</div>
                <div class="text-muted">Qty: ${item.quantity}</div>
              </div>
              <div style="font-weight:var(--fw-semibold)">${formatCurrency(item.price * item.quantity)}</div>
            </div>
          `).join('')}
          <div class="cart-summary-row total" style="margin-top:var(--spacing-md)">
            <span>Total</span>
            <span class="cart-summary-value">${formatCurrency(total * 1.05)}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  return container;
}
