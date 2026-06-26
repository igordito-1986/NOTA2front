import store from '../store.js';
import router from '../router.js';
import productsService from '../services/products.service.js';
import cartService from '../services/cart.service.js';
import wishlistService from '../services/wishlist.service.js';
import recentlyViewedService from '../services/recently-viewed.service.js';
import { showLoading, showError, renderHeader } from '../views/layout.js';
import { renderHome } from '../views/home.view.js';
import { renderProductList } from '../views/product-list.view.js';
import { renderProductDetail } from '../views/product-detail.view.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { Carousel } from '../components/carousel.js';
import { $ } from '../utils/dom.js';

export async function homePage() {
  showLoading();
  try {
    const data = await productsService.getFeatured().catch(() => ({ products: [] }));
    const categories = await productsService.getCategories().catch(() => null);
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderHome(data.products || [], categories?.categories));
    _initFeaturedCarousel();
    _bindWishlistEvents();
  } catch (err) {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderHome([], []));
    _initFeaturedCarousel();
    _bindWishlistEvents();
  }
}

function _initFeaturedCarousel() {
  const el = document.getElementById('featured-carousel');
  if (el && el.querySelectorAll('.carousel-slide').length > 1) {
    new Carousel(el, { autoplay: true, interval: 6000 });
  }
}

export async function productListPage() {
  showLoading({ type: 'skeleton' });
  try {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const filters = {
      page: parseInt(params.get('page')) || 1,
      category: params.get('categoria') || '',
      search: params.get('search') || '',
      sort: params.get('sort') || ''
    };

    const data = await productsService.list(filters);
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderProductList(
      data.products || [],
      data.pagination || { total: 0, totalPages: 1, currentPage: 1 },
      filters
    ));
    _bindListEvents();
    _bindWishlistEvents();
  } catch (err) {
    showError(err.message);
  }
}

function _bindListEvents() {
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
      params.set('sort', sortSelect.value);
      params.set('page', '1');
      window.location.hash = `/productos?${params.toString()}`;
    });
  }
}

export async function productDetailPage(params) {
  showLoading();
  try {
    const data = await productsService.getById(params.id);
    const product = data.product || data;
    recentlyViewedService.add(product);
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderProductDetail(product));
    _bindDetailEvents(product);
  } catch (err) {
    showError('Producto no encontrado');
  }
}

function _bindWishlistEvents() {
  document.querySelectorAll('[data-action="wishlist"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const productId = btn.dataset.id;
      const product = { id: productId };
      const added = wishlistService.toggle(product);
      const svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', added ? 'currentColor' : 'none');
      }
      btn.setAttribute('aria-label', added ? 'Quitar de favoritos' : 'Agregar a favoritos');
      if (added) {
        toastSuccess('Agregado a favoritos');
      } else {
        toastSuccess('Eliminado de favoritos');
      }
      renderHeader();
    });
  });
}

function _bindDetailEvents(product) {
  document.querySelectorAll('.product-detail-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const idx = thumb.dataset.index;
      const mainImg = document.getElementById('main-image');
      const thumbs = document.querySelectorAll('.product-detail-thumb');
      mainImg.src = product.images[idx];
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  const qtyInput = document.getElementById('qty-input');
  const qtyDecrease = document.getElementById('qty-decrease');
  const qtyIncrease = document.getElementById('qty-increase');

  if (qtyInput && qtyDecrease && qtyIncrease) {
    qtyDecrease.addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      if (val > 1) qtyInput.value = val - 1;
    });
    qtyIncrease.addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      if (val < 99) qtyInput.value = val + 1;
    });
  }

  const addBtn = document.getElementById('add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', async () => {
      const quantity = parseInt(qtyInput?.value) || 1;
      for (let i = 0; i < quantity; i++) {
        cartService.add(product);
      }
      toastSuccess(`${product.title} agregado al carrito (${quantity})`);
      renderHeader();
    });
  }

  const wishlistBtn = document.getElementById('wishlist-toggle');
  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
      const added = wishlistService.toggle(product);
      const svg = wishlistBtn.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', added ? 'currentColor' : 'none');
      }
      wishlistBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${added ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        ${added ? 'En Favoritos' : 'Favoritos'}
      `;
      toastSuccess(added ? 'Agregado a favoritos' : 'Eliminado de favoritos');
      renderHeader();
    });
  }
}
