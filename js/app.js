import store from './store.js';
import router from './router.js';
import authService from './services/auth.service.js';
import cartService from './services/cart.service.js';
import { renderHeader, renderFooter } from './views/layout.js';
import { homePage, productListPage, productDetailPage } from './controllers/products.controller.js';
import { loginPage, registerPage, forgotPasswordPage } from './controllers/auth.controller.js';
import { cartPage } from './controllers/cart.controller.js';
import { checkoutPage } from './controllers/checkout.controller.js';
import { profilePage, sellerDashboardPage } from './controllers/profile.controller.js';
import { wishlistPage } from './controllers/wishlist.controller.js';
import { sellerStorePage } from './controllers/seller-store.controller.js';
import { sellerFormPage, sellerEditPage } from './controllers/seller-form.controller.js';
import { adminPage } from './controllers/admin.controller.js';
import { chatListPage, chatDetailPage } from './controllers/chat.controller.js';
import { orderDetailPage } from './controllers/order.controller.js';
import { staticPage } from './controllers/static.controller.js';

function initApp() {
  const theme = store.get('theme');
  document.documentElement.setAttribute('data-theme', theme);

  const storedUser = authService.getStoredUser();
  if (storedUser) {
    store.set('user', storedUser);
    store.set('isAuthenticated', true);
  }

  renderHeader();
  renderFooter();

  router
    .route('/', homePage)
    .route('/productos', productListPage)
    .route('/producto/:id', productDetailPage)
    .route('/login', loginPage)
    .route('/register', registerPage)
    .route('/recuperar', forgotPasswordPage)
    .route('/carrito', cartPage)
    .route('/checkout', checkoutPage)
    .route('/perfil', profilePage)
    .route('/perfil/compras', profilePage)
    .route('/perfil/favoritos', wishlistPage)
    .route('/orden/:id', orderDetailPage)
    .route('/perfil/ventas', sellerDashboardPage)
    .route('/vender', sellerFormPage)
    .route('/vender/:id', sellerEditPage)
    .route('/vendedor/:username', sellerStorePage)
    .route('/admin', adminPage)
    .route('/terminos', (params) => staticPage({ ...params, page: 'terminos' }))
    .route('/privacidad', (params) => staticPage({ ...params, page: 'privacidad' }))
    .route('/ayuda', (params) => staticPage({ ...params, page: 'ayuda' }))
    .route('/mensajes', chatListPage)
    .route('/mensajes/:id', chatDetailPage)
    .notFound(() => {
      document.getElementById('main-content').innerHTML = `
        <div class="container">
          <div class="empty-state">
            <div class="empty-state-icon">404</div>
            <h2 class="empty-state-title">Página no encontrada</h2>
            <p>La página que buscas no existe.</p>
            <a href="#/" class="btn btn-primary mt-lg">Volver al inicio</a>
          </div>
        </div>
      `;
    });

  store.on('isAuthenticated', () => renderHeader());
  store.on('cart', () => renderHeader());

  router.after(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const content = document.getElementById('main-content');
    if (content) {
      content.style.animation = 'none';
      requestAnimationFrame(() => {
        content.style.animation = '';
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', initApp);
