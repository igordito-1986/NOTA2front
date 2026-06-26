import store from './store.js';

class Router {
  constructor() {
    this._routes = new Map();
    this._beforeHooks = [];
    this._afterHooks = [];
    this._notFound = null;

    window.addEventListener('hashchange', () => this._handleRoute());
    window.addEventListener('load', () => this._handleRoute());
  }

  route(pattern, handler) {
    const regex = new RegExp(
      '^' + pattern.replace(/:(\w+)/g, '(?<$1>[^/]+)') + '$'
    );
    this._routes.set(pattern, { regex, handler, pattern });
    return this;
  }

  before(fn) {
    this._beforeHooks.push(fn);
    return this;
  }

  after(fn) {
    this._afterHooks.push(fn);
    return this;
  }

  notFound(fn) {
    this._notFound = fn;
    return this;
  }

  navigate(path) {
    window.location.hash = path;
  }

  getCurrentPath() {
    return window.location.hash.slice(1) || '/';
  }

  getParams(pattern, hash) {
    const route = this._routes.get(pattern);
    if (!route) return null;
    const match = hash.match(route.regex);
    return match?.groups || {};
  }

  async _handleRoute() {
    const path = this.getCurrentPath();

    store.set('currentRoute', path);

    for (const hook of this._beforeHooks) {
      const result = hook(path);
      if (result === false) return;
    }

    for (const [, route] of this._routes) {
      const match = path.match(route.regex);
      if (match) {
        const params = match.groups || {};
        await route.handler(params, path);
        for (const hook of this._afterHooks) {
          hook(path);
        }
        return;
      }
    }

    if (this._notFound) {
      await this._notFound(path);
    }
  }

  goBack() {
    window.history.back();
  }
}

const router = new Router();

router.before((path) => {
  const publicRoutes = ['/', '/login', '/register', '/recuperar', '/productos', '/producto/:id', '/terminos', '/privacidad', '/ayuda', '/vendedor/:username'];
  const isPublic = publicRoutes.some(p => {
    const regex = new RegExp('^' + p.replace(/:(\w+)/g, '[^/]+') + '$');
    return regex.test(path);
  });

  if (!isPublic && !store.get('isAuthenticated')) {
    router.navigate('/login');
    return false;
  }
});

export default router;
