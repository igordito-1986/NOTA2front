import store from '../store.js';
import storage from '../utils/storage.js';
import { api } from './api.js';

const CART_KEY = 'nota2_cart';

class CartService {
  constructor() {
    this._loadCart();
  }

  _loadCart() {
    const saved = storage.get(CART_KEY);
    if (saved && Array.isArray(saved)) {
      store.set('cart', saved);
    }
  }

  _saveCart() {
    storage.set(CART_KEY, store.get('cart'));
  }

  add(product) {
    const cart = [...store.get('cart')];
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    store.set('cart', cart);
    this._saveCart();
    return cart;
  }

  remove(productId) {
    const cart = store.get('cart').filter(item => item.id !== productId);
    store.set('cart', cart);
    this._saveCart();
    return cart;
  }

  updateQuantity(productId, quantity) {
    const cart = [...store.get('cart')];
    const item = cart.find(i => i.id === productId);
    if (item) {
      if (quantity <= 0) return this.remove(productId);
      item.quantity = quantity;
    }
    store.set('cart', cart);
    this._saveCart();
    return cart;
  }

  clear() {
    store.set('cart', []);
    this._saveCart();
  }

  getTotal() {
    return store.get('cart').reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );
  }

  getItemCount() {
    return store.get('cart').reduce(
      (count, item) => count + item.quantity, 0
    );
  }

  async syncWithServer() {
    const cart = store.get('cart');
    if (cart.length > 0) {
      try {
        await api.post('/cart/sync', { items: cart });
      } catch {
        console.warn('Failed to sync cart with server');
      }
    }
  }
}

const cartService = new CartService();
export default cartService;
