import storage from '../utils/storage.js';

const KEY = 'nota2_recently_viewed';
const MAX_ITEMS = 8;

class RecentlyViewedService {
  add(product) {
    let items = storage.get(KEY) || [];
    items = items.filter(item => item.id !== product.id);
    items.unshift({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images?.[0],
      category: product.category,
      seller: product.seller?.username,
      viewedAt: Date.now()
    });
    if (items.length > MAX_ITEMS) items = items.slice(0, MAX_ITEMS);
    storage.set(KEY, items);
  }

  get() {
    return storage.get(KEY) || [];
  }

  clear() {
    storage.remove(KEY);
  }
}

const recentlyViewedService = new RecentlyViewedService();
export default recentlyViewedService;
