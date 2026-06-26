import { api } from './api.js';

class ProductsService {
  async list(params = {}) {
    const query = new URLSearchParams();
    if (params.page) query.set('page', params.page);
    if (params.limit) query.set('limit', params.limit);
    if (params.category) query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    if (params.sort) query.set('sort', params.sort);
    if (params.minPrice) query.set('minPrice', params.minPrice);
    if (params.maxPrice) query.set('maxPrice', params.maxPrice);
    return api.get(`/products?${query.toString()}`);
  }

  async getById(id) {
    return api.get(`/products/${id}`);
  }

  async create(productData) {
    return api.post('/products', productData);
  }

  async update(id, productData) {
    return api.put(`/products/${id}`, productData);
  }

  async delete(id) {
    return api.delete(`/products/${id}`);
  }

  async getFeatured() {
    return api.get('/products/featured');
  }

  async getCategories() {
    return api.get('/categories');
  }

  async getBySeller(sellerId) {
    return api.get(`/users/${sellerId}/products`);
  }

  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/uploads', formData, {
      headers: {} // Let browser set Content-Type with boundary
    });
  }
}

const productsService = new ProductsService();
export default productsService;
