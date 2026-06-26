import store from '../store.js';
import router from '../router.js';
import cartService from '../services/cart.service.js';
import wishlistService from '../services/wishlist.service.js';
import { $ } from '../utils/dom.js';

export function renderHeader() {
  const header = document.getElementById('main-header');
  const user = store.get('user');
  const cartCount = cartService.getItemCount();
  const wishlistCount = wishlistService.getCount();
  const isAuth = store.get('isAuthenticated');

  header.innerHTML = `
    <a href="#main-content" class="skip-link">Saltar al contenido principal</a>
    <div class="container">
      <div class="header-inner">
        <a href="#/" class="header-logo" aria-label="NOTA2 - Ir al inicio">
          <svg class="header-logo-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="8" fill="currentColor"/>
            <text x="18" y="24" text-anchor="middle" fill="white" font-size="20" font-weight="bold">N</text>
          </svg>
          NOTA2
        </a>

        <button class="header-mobile-toggle" id="mobile-menu-toggle" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>

        <div class="header-search" id="header-search-desktop">
          <span class="header-search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </span>
          <input type="text" class="input" id="search-input" placeholder="Buscar productos..." aria-label="Buscar productos" autocomplete="off">
        </div>
        <button class="header-search-mobile-toggle" id="search-mobile-toggle" aria-label="Buscar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>

        <nav class="header-nav" id="main-nav">
          <a href="#/" class="header-nav-link" data-route="/">Inicio</a>
          <a href="#/productos" class="header-nav-link" data-route="/productos">Productos</a>

          ${isAuth ? `
            <a href="#/vender" class="header-nav-link" data-route="/vender">Vender</a>
          ` : ''}

          <button class="header-nav-link" id="theme-toggle" aria-label="Cambiar tema">
            <span id="theme-icon">${store.get('theme') === 'dark' ? '🌙' : '☀️'}</span>
          </button>

          <a href="#/carrito" class="header-nav-link header-cart-badge" data-route="/carrito">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            ${cartCount > 0 ? `<span class="header-cart-count">${cartCount}</span>` : ''}
          </a>

          ${isAuth ? `
            <a href="#/perfil/favoritos" class="header-nav-link" data-route="/perfil/favoritos" aria-label="Favoritos">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              ${wishlistCount > 0 ? `<span class="header-cart-count">${wishlistCount}</span>` : ''}
            </a>
          ` : ''}

          ${isAuth && user ? `
            <div class="header-user-menu">
              <div class="header-user-avatar" id="user-menu-trigger">
                ${user.username?.[0]?.toUpperCase() || 'U'}
              </div>
              <div class="header-user-dropdown" id="user-dropdown">
                <a href="#/perfil">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Mi Perfil
                </a>
                <a href="#/perfil/compras">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  Mis Compras
                </a>
                <a href="#/perfil/favoritos">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  Favoritos
                </a>
                <a href="#/mensajes">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  Mensajes
                </a>
                <a href="#/perfil/ventas">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  Mis Ventas
                </a>
                ${user.role === 'admin' ? `
                  <a href="#/admin">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    Admin
                  </a>
                ` : ''}
                <div class="divider"></div>
                <button id="logout-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                  Cerrar Sesión
                </button>
              </div>
            </div>
          ` : `
            <a href="#/login" class="btn btn-primary btn-sm">Ingresar</a>
          `}
        </nav>
      </div>
    </div>
  `;

  _bindHeaderEvents();
}

function _bindHeaderEvents() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const q = searchInput.value.trim();
        if (q) {
          closeMobileMenu();
          router.navigate(`/productos?search=${encodeURIComponent(q)}`);
        }
      }, 400);
    });
  }

  const searchToggle = document.getElementById('search-mobile-toggle');
  const searchDesktop = document.getElementById('header-search-desktop');
  if (searchToggle && searchDesktop) {
    searchToggle.addEventListener('click', () => {
      searchDesktop.classList.toggle('mobile-visible');
      const input = searchDesktop.querySelector('.input');
      if (searchDesktop.classList.contains('mobile-visible')) {
        setTimeout(() => input?.focus(), 100);
      }
    });
    document.addEventListener('click', (e) => {
      if (searchDesktop?.classList.contains('mobile-visible') &&
          !e.target.closest('.header-search') &&
          !e.target.closest('#search-mobile-toggle')) {
        searchDesktop.classList.remove('mobile-visible');
      }
    });
  }

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mainNav.classList.toggle('open');
      mobileToggle.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });
    mainNav.querySelectorAll('.header-nav-link').forEach(link => {
      link.addEventListener('click', () => closeMobileMenu());
    });
  }

  function closeMobileMenu() {
    mainNav?.classList.remove('open');
    mobileToggle?.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  document.addEventListener('click', (e) => {
    if (mainNav?.classList.contains('open') && !e.target.closest('.header-nav') && !e.target.closest('.header-mobile-toggle')) {
      closeMobileMenu();
    }
  });

  const userMenu = document.getElementById('user-menu-trigger');
  const dropdown = document.getElementById('user-dropdown');
  if (userMenu && dropdown) {
    userMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'), { once: false });
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      closeMobileMenu();
      const { default: authService } = await import('../services/auth.service.js');
      await authService.logout();
      store.set('user', null);
      store.set('isAuthenticated', false);
      router.navigate('/');
    });
  }

  _bindThemeToggle();
  _highlightActiveLink();
}

function _bindThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  if (toggle && icon) {
    toggle.addEventListener('click', () => {
      const current = store.get('theme');
      const next = current === 'dark' ? 'light' : 'dark';
      store.set('theme', next);
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      icon.textContent = next === 'dark' ? '🌙' : '☀️';
    });
  }
}

function _highlightActiveLink() {
  const path = store.get('currentRoute');
  document.querySelectorAll('.header-nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.route === path);
  });
}

export function renderFooter() {
  const footer = document.getElementById('main-footer');
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">NOTA2</div>
          <p class="footer-desc">
            El marketplace definitivo para la comunidad gamer.
            Compra y vende cuentas, ítems, moneda virtual y más con total seguridad.
          </p>
        </div>
        <div>
          <h4 class="footer-heading">Productos</h4>
          <div class="footer-links">
            <a href="#/productos?categoria=cuentas">Cuentas</a>
            <a href="#/productos?categoria=items">Ítems</a>
            <a href="#/productos?categoria=moneda">Moneda Virtual</a>
            <a href="#/productos?categoria=boosting">Boosting</a>
            <a href="#/productos?categoria=codigos">Códigos Digitales</a>
          </div>
        </div>
        <div>
          <h4 class="footer-heading">Soporte</h4>
          <div class="footer-links">
            <a href="#/ayuda">Centro de Ayuda</a>
            <a href="#/disputas">Disputas</a>
            <a href="#/terminos">Términos y Condiciones</a>
            <a href="#/privacidad">Privacidad</a>
          </div>
        </div>
        <div>
          <h4 class="footer-heading">Comunidad</h4>
          <div class="footer-links">
            <a href="#">Discord</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} NOTA2. Todos los derechos reservados.</span>
        <span>Hecho para la comunidad 🎮</span>
      </div>
    </div>
  `;
}

export function showLoading(options = {}) {
  const { type = 'spinner' } = options;
  const content = document.getElementById('main-content');
  if (type === 'skeleton') {
    content.innerHTML = `
      <div class="container" style="padding:var(--spacing-2xl) 0">
        <div class="skeleton" style="height:32px;width:200px;margin-bottom:var(--spacing-xl)"></div>
        <div class="products-grid">
          ${Array(6).fill('').map(() => `
            <div class="product-card">
              <div class="product-card-image skeleton" style="height:180px;width:100%"></div>
              <div class="product-card-body" style="padding:var(--spacing-md)">
                <div class="skeleton" style="height:12px;width:80px;margin-bottom:var(--spacing-sm)"></div>
                <div class="skeleton" style="height:16px;width:100%;margin-bottom:var(--spacing-xs)"></div>
                <div class="skeleton" style="height:16px;width:60%;margin-bottom:var(--spacing-md)"></div>
                <div class="skeleton" style="height:20px;width:100px"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    content.innerHTML = `
      <div class="container" style="display:flex;justify-content:center;padding:4rem 0">
        <div class="spinner spinner-lg"></div>
      </div>
    `;
  }
}

export function showError(message) {
  const content = document.getElementById('main-content');
  content.innerHTML = `
    <div class="container">
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h2 class="empty-state-title">Error</h2>
        <p>${message}</p>
        <button class="btn btn-primary mt-lg" onclick="location.reload()">Reintentar</button>
      </div>
    </div>
  `;
}
