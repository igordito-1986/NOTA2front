import mockHandlers from './mock.js';

const USE_MOCK = true;
const API_BASE_URL = 'https://api.nota2.com/v1';

class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function parseRoute(method, endpoint) {
  const parts = endpoint.split('?')[0];
  for (const key of Object.keys(mockHandlers)) {
    const [m, pattern] = key.split(' ');
    if (m !== method) continue;

    const patternParts = pattern.split('/');
    const endpointParts = parts.split('/');

    if (patternParts.length !== endpointParts.length) continue;

    const params = {};
    let match = true;

    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) {
        params[patternParts[i].slice(1)] = endpointParts[i];
      } else if (patternParts[i] !== endpointParts[i]) {
        match = false;
        break;
      }
    }

    if (match) return { key, params };
  }
  return null;
}

async function request(endpoint, options = {}) {
  const { method = 'GET', body = null, headers = {}, timeout = 15000, retries = 0 } = options;

  if (USE_MOCK) {
    const route = parseRoute(method, endpoint);
    if (route) {
      const queryParams = Object.fromEntries(new URLSearchParams(endpoint.split('?')[1] || ''));
      const allParams = { ...queryParams, ...route.params };

      const handler = mockHandlers[route.key];
      if (handler) {
        try {
          const result = await handler(allParams, body);
          return result;
        } catch (err) {
          throw new ApiError(err.message || 'Error', err.status || 500);
        }
      }
    }
    throw new ApiError(`Mock handler not found: ${method} ${endpoint}`, 404);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  const config = {
    method,
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', ...headers },
    signal: controller.signal
  };

  if (body) config.body = JSON.stringify(body);

  const token = localStorage.getItem('auth_token');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      clearTimeout(timeoutId);
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new ApiError(errorData?.message || `Error ${response.status}`, response.status, errorData);
      }
      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      lastError = error;
      if (error instanceof ApiError) throw error;
      if (error.name === 'AbortError') throw new ApiError('Tiempo de espera agotado', 408);
      if (attempt < retries) {
        await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
        continue;
      }
      throw new ApiError('Error de conexión', 0);
    }
  }
}

export const api = {
  get: (endpoint, options) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options) => request(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options) => request(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options) => request(endpoint, { ...options, method: 'PATCH', body }),
  delete: (endpoint, options) => request(endpoint, { ...options, method: 'DELETE' })
};

export { ApiError };
export function setMockMode(enabled) {
  window.__USE_MOCK = enabled;
}
