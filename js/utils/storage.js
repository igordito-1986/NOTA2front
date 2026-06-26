const storage = {
  get(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const { data, expiry } = JSON.parse(raw);
      if (expiry && Date.now() > expiry) {
        localStorage.removeItem(key);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  },

  set(key, data, ttlMs = null) {
    const item = {
      data,
      expiry: ttlMs ? Date.now() + ttlMs : null
    };
    try {
      localStorage.setItem(key, JSON.stringify(item));
    } catch {
      console.warn('localStorage is full');
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  clear() {
    localStorage.clear();
  }
};

export default storage;
