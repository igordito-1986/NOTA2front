const CACHE_NAME = 'nota2-v3';
const ASSETS = [
  '/',
  '/index.html',
  '/css/reset.css',
  '/css/variables.css',
  '/css/base.css',
  '/css/components.css',
  '/css/pages/home.css',
  '/css/pages/product.css',
  '/js/app.js',
  '/js/store.js',
  '/js/router.js',
  '/js/services/api.js',
  '/js/services/mock.js',
  '/js/services/auth.service.js',
  '/js/services/products.service.js',
  '/js/services/cart.service.js',
  '/js/services/orders.service.js',
  '/js/services/chat.service.js',
  '/js/services/wishlist.service.js',
  '/js/services/recently-viewed.service.js',
  '/js/controllers/auth.controller.js',
  '/js/controllers/products.controller.js',
  '/js/controllers/cart.controller.js',
  '/js/controllers/checkout.controller.js',
  '/js/controllers/profile.controller.js',
  '/js/controllers/seller-form.controller.js',
  '/js/controllers/admin.controller.js',
  '/js/controllers/chat.controller.js',
  '/js/controllers/order.controller.js',
  '/js/controllers/static.controller.js',
  '/js/controllers/wishlist.controller.js',
  '/js/controllers/seller-store.controller.js',
  '/js/views/layout.js',
  '/js/views/home.view.js',
  '/js/views/product-list.view.js',
  '/js/views/product-detail.view.js',
  '/js/views/cart.view.js',
  '/js/views/checkout.view.js',
  '/js/views/login.view.js',
  '/js/views/register.view.js',
  '/js/views/profile.view.js',
  '/js/views/seller-form.view.js',
  '/js/views/admin.view.js',
  '/js/views/chat.view.js',
  '/js/views/forgot-password.view.js',
  '/js/views/order-detail.view.js',
  '/js/views/static.view.js',
  '/js/components/toast.js',
  '/js/components/modal.js',
  '/js/components/pagination.js',
  '/js/components/carousel.js',
  '/js/components/star-rating.js',
  '/js/utils/dom.js',
  '/js/utils/storage.js',
  '/js/utils/validators.js',
  '/js/utils/formatters.js',
  '/assets/images/favicon.svg',
  '/assets/images/placeholder.svg',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);

      return cached || fetchPromise;
    })
  );
});
