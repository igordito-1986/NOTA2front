class Store {
  constructor(initial = {}) {
    this._listeners = new Map();
    this._state = new Proxy(initial, {
      set: (target, prop, value) => {
        if (target[prop] !== value) {
          target[prop] = value;
          this._notify(prop, value);
        }
        return true;
      },
      get: (target, prop) => target[prop]
    });
  }

  get state() {
    return this._state;
  }

  set(prop, value) {
    this._state[prop] = value;
  }

  get(prop) {
    return this._state[prop];
  }

  on(event, fn) {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, new Set());
    }
    this._listeners.get(event).add(fn);
    return () => this._listeners.get(event)?.delete(fn);
  }

  _notify(prop, value) {
    this._listeners.get(prop)?.forEach(fn => fn(value, prop));
    this._listeners.get('*')?.forEach(fn => fn(value, prop));
  }
}

const store = new Store({
  user: null,
  cart: [],
  theme: localStorage.getItem('theme') || 'dark',
  isAuthenticated: false,
  currentRoute: '',
  products: [],
  loading: false,
  searchQuery: '',
  selectedCategory: '',
  wishlist: []
});

export default store;
