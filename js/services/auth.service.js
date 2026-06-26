import { api } from './api.js';
import storage from '../utils/storage.js';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';
const SESSION_TTL = 30 * 60 * 1000;

class AuthService {
  async login(email, password) {
    const data = await api.post('/auth/login', { email, password });
    this._setSession(data.token, data.user);
    return data.user;
  }

  async register(username, email, password) {
    const data = await api.post('/auth/register', { username, email, password });
    this._setSession(data.token, data.user);
    return data.user;
  }

  async logout() {
    try {
      await api.post('/auth/logout');
    } catch {
    } finally {
      this._clearSession();
    }
  }

  async getProfile() {
    return api.get('/auth/profile');
  }

  async updateProfile(data) {
    const result = await api.put('/auth/profile', data);
    const user = result.user || result;
    storage.set(USER_KEY, user, SESSION_TTL);
    return user;
  }

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  getStoredUser() {
    return storage.get(USER_KEY);
  }

  isAuthenticated() {
    return !!this.getToken() && !!this.getStoredUser();
  }

  _setSession(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    storage.set(USER_KEY, user, SESSION_TTL);
  }

  _clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    storage.remove(USER_KEY);
  }

  async requestPasswordReset(email) {
    return api.post('/auth/forgot-password', { email });
  }

  async resetPassword(token, newPassword) {
    return api.post('/auth/reset-password', { token, password: newPassword });
  }
}

const authService = new AuthService();
export default authService;
