import storage from '../utils/storage.js';

const WISHLIST_KEY = 'nota2_wishlist';

class WishlistService {
  constructor() {
    this._items = this._load();
  }

  _load() {
    return storage.get(WISHLIST_KEY) || [];
  }

  _save() {
    storage.set(WISHLIST_KEY, this._items);
  }

  getItems() {
    return [...this._items];
  }

  has(productId) {
    return this._items.some(item => item.id === productId);
  }

  toggle(product) {
    const idx = this._items.findIndex(item => item.id === product.id);
    if (idx > -1) {
      this._items.splice(idx, 1);
      this._save();
      return false;
    }
    this._items.push({ id: product.id, addedAt: Date.now() });
    this._save();
    return true;
  }

  remove(productId) {
    this._items = this._items.filter(item => item.id !== productId);
    this._save();
  }

  getCount() {
    return this._items.length;
  }
}

const wishlistService = new WishlistService();
export default wishlistService;
