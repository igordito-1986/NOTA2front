import { api } from './api.js';

class OrdersService {
  async create(orderData) {
    return api.post('/orders', orderData);
  }

  async list(params = {}) {
    const query = new URLSearchParams();
    if (params.page) query.set('page', params.page);
    if (params.status) query.set('status', params.status);
    return api.get(`/orders?${query.toString()}`);
  }

  async getById(id) {
    return api.get(`/orders/${id}`);
  }

  async cancel(id) {
    return api.post(`/orders/${id}/cancel`);
  }

  async confirmDelivery(id) {
    return api.post(`/orders/${id}/deliver`);
  }

  async getSellerOrders() {
    return api.get('/orders/sales');
  }

  async markShipped(id) {
    return api.post(`/orders/${id}/ship`);
  }
}

const ordersService = new OrdersService();
export default ordersService;
