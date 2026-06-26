const MOCK_USERS = [
  { id: '1', username: 'DemonSlayer', email: 'demon@nota2.com', role: 'admin', verified: true, sales: 234, rating: 4.9, createdAt: '2024-01-15T10:00:00Z' },
  { id: '2', username: 'LootMaster', email: 'loot@nota2.com', role: 'user', verified: true, sales: 89, rating: 4.7, createdAt: '2024-03-22T10:00:00Z' },
  { id: '3', username: 'PixelKing', email: 'pixel@nota2.com', role: 'user', verified: false, sales: 12, rating: 4.2, createdAt: '2024-06-10T10:00:00Z' },
  { id: '4', username: 'NoScopePro', email: 'noscope@nota2.com', role: 'user', verified: true, sales: 156, rating: 4.8, createdAt: '2024-02-01T10:00:00Z' },
  { id: '5', username: 'FarmBot', email: 'farm@nota2.com', role: 'user', verified: false, sales: 45, rating: 4.0, createdAt: '2024-08-05T10:00:00Z' }
];

const MOCK_PRODUCTS = [
  {
    id: 'p1', title: 'Cuenta Fortnite - 150+ Skins + Pase de Batalla', category: 'Cuentas', price: 84900, originalPrice: 142000,
    description: 'Cuenta Fortnite con más de 150 skins incluyendo las raras Renegade Raider y Ghoul Trooper. Incluye pase de batalla de la temporada actual, 1200 V-Bucks y niveles 200+. La cuenta tiene verificación en dos factores desactivada para fácil acceso. Más de 50 gestos, 30 mochilas y 20 picos.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=Fortnite+150+Skins', 'https://placehold.co/800x600/1a1a2e/a29bfe?text=Fortnite+Gameplay', 'https://placehold.co/800x600/16213e/a29bfe?text=V-Bucks+incluidos'],
    rating: 4.8, reviews: 127, seller: MOCK_USERS[1],
    specs: { Rango: 'Leyenda', Skins: '150+', 'V-Bucks': '1,200', 'Pase Batalla': 'Sí', Plataforma: 'PC/PS/Xbox' },
    badge: { type: 'success', text: 'Oferta' }, status: 'active', createdAt: '2024-10-01T10:00:00Z',
    reviewList: [
      { author: 'NightHawk', rating: 5, comment: 'Excelente cuenta, todo funcionando. Vendedor confiable.', createdAt: '2024-10-05T14:00:00Z' },
      { author: 'ProGamer99', rating: 5, comment: 'Tal como se describe, skins increíbles. Recomendado.', createdAt: '2024-10-08T09:30:00Z' },
      { author: 'SniperElite', rating: 4, comment: 'Muy buena cuenta, solo le faltan algunos skins de temporada 2.', createdAt: '2024-10-12T11:00:00Z' }
    ]
  },
  {
    id: 'p2', title: 'League of Legends - Cuenta Diamante 200+ Skins', category: 'Cuentas', price: 125000, originalPrice: null,
    description: 'Cuenta League of Legends rankeada Diamante I. 200+ skins incluyendo legendarias y ultimate. 50+ cromas. 80+ guardias. Incluye todos los campeones desbloqueados. Cuenta con más de 4 años de antigüedad, cuenta con emotes exclusivos de ediciones pasadas.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=League+200+Skins', 'https://placehold.co/800x600/1a1a2e/a29bfe?text=Diamante+I'],
    rating: 4.9, reviews: 89, seller: MOCK_USERS[0],
    specs: { Rango: 'Diamante I', Skins: '200+', Campeones: 'Todos', 'Años': '4+', Región: 'LAS' },
    badge: { type: 'primary', text: 'Verificado' }, status: 'active', createdAt: '2024-09-28T10:00:00Z'
  },
  {
    id: 'p3', title: 'CS2 - Cuchillo Doppler Fase 2 (Factory New)', category: 'Ítems', price: 440000, originalPrice: 570000,
    description: 'Cuchillo Doppler Fase 2 (Ruby) en estado Factory New. Float 0.008. Patrón 567 con gran cantidad de rojo. Skin inspeccionable en mi inventario. Precio negociable para compradores serios. Acepto skins como parte de pago.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=CS2+Doppler+Ruby', 'https://placehold.co/800x600/1a1a2e/a29bfe?text=CS2+Knife', 'https://placehold.co/800x600/16213e/a29bfe?text=Factory+New'],
    rating: 4.7, reviews: 34, seller: MOCK_USERS[0],
    specs: { Float: '0.008', Estado: 'Factory New', Patrón: '567', Colección: 'Doppler', Juego: 'CS2' },
    badge: { type: 'error', text: 'Premium' }, status: 'active', createdAt: '2024-10-05T10:00:00Z'
  },
  {
    id: 'p4', title: 'Valorant Points - 11,000 VP', category: 'Moneda Virtual', price: 84900, originalPrice: 95000,
    description: '11,000 Valorant Points al mejor precio. Entrega inmediata vía código digital. Válido para cualquier región. Método seguro Riot Games. Compra con protección total, si hay algún problema con el código se te reembolsa el 100%.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=Valorant+11000+VP'],
    rating: 4.5, reviews: 312, seller: MOCK_USERS[1],
    specs: { Cantidad: '11,000 VP', Plataforma: 'PC', Región: 'Global', Entrega: 'Inmediata' },
    badge: { type: 'warning', text: 'Más vendido' }, status: 'active', createdAt: '2024-10-10T10:00:00Z'
  },
  {
    id: 'p5', title: 'Servicio Boosting - Valorant Radiante', category: 'Boosting', price: 240000, originalPrice: 335000,
    description: 'Servicio de boosting de Valorant desde tu rank actual hasta Radiante. Jugador Radiante con 3 temporadas de experiencia. Juego en horario LATAM. Incluye sesiones de coaching. Se usa VPN para proteger tu cuenta. Resultados garantizados en 2-4 semanas.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=Boosting+Radiante', 'https://placehold.co/800x600/1a1a2e/a29bfe?text=Valorant+Boost'],
    rating: 4.6, reviews: 67, seller: MOCK_USERS[3],
    specs: { 'Rank Objetivo': 'Radiante', 'Duración': '2-4 semanas', 'Coaching': 'Incluido', Modalidad: 'Duo Queue' },
    status: 'active', createdAt: '2024-10-12T10:00:00Z'
  },
  {
    id: 'p6', title: 'Código Digital - God of War Ragnarök PC', category: 'Códigos Digitales', price: 38000, originalPrice: 57000,
    description: 'Código digital de God of War Ragnarök para PC (Steam). Entrega inmediata. Código válido globalmente. Canjea en tu cuenta de Steam. Versión estándar. Envío por mensaje directo post-compra.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=God+of+War+Ragnarok'],
    rating: 4.4, reviews: 198, seller: MOCK_USERS[4],
    specs: { Plataforma: 'Steam', Región: 'Global', Entrega: 'Inmediata', Idioma: 'Multi' },
    badge: { type: 'success', text: '-33%' }, status: 'active', createdAt: '2024-10-15T10:00:00Z'
  },
  {
    id: 'p7', title: 'Cuenta Minecraft Java + Bedrock - Full Acceso', category: 'Cuentas', price: 24000, originalPrice: null,
    description: 'Cuenta Minecraft con acceso completo a Java Edition y Bedrock Edition. Incluye capa de minecon, nombre premium personalizable. La cuenta tiene más de 5 años sin baneos. Se entrega con correo original.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=Minecraft+Java+Bedrock'],
    rating: 4.3, reviews: 445, seller: MOCK_USERS[2],
    specs: { Edición: 'Java + Bedrock', Capa: 'Sí', 'Sin Baneos': '5 años', 'Correo': 'Incluido' },
    status: 'active', createdAt: '2024-10-18T10:00:00Z'
  },
  {
    id: 'p8', title: 'GTA V - 10 Millones de GTA$', category: 'Moneda Virtual', price: 14000, originalPrice: 19000,
    description: '10 millones de GTA$ para GTA V Online. Método seguro con entrega por glitch verificado. Rango de entrega 24-48 horas. No requiere acceso a tu cuenta. Protección anti-ban incluida. Más de 500 entregas exitosas.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=GTA+10+Mills', 'https://placehold.co/800x600/1a1a2e/a29bfe?text=GTA+Online'],
    rating: 4.1, reviews: 523, seller: MOCK_USERS[4],
    specs: { Cantidad: '$10,000,000', Plataforma: 'PC/PS/Xbox', Entrega: '24-48hs', 'Anti-Ban': 'Sí' },
    badge: { type: 'warning', text: 'Popular' }, status: 'active', createdAt: '2024-10-20T10:00:00Z'
  },
  {
    id: 'p9', title: 'Consola PS5 + 3 Juegos + Mando Extra', category: 'Cuentas', price: 570000, originalPrice: 712000,
    description: 'PlayStation 5 edición estándar en perfecto estado. Incluye 3 juegos: Spider-Man 2, God of War Ragnarök, y FIFA 24. Mando DualSense extra color blanco. Todo con caja original y factura de compra. Solo envío presencial.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=PS5+3+Juegos'],
    rating: 5.0, reviews: 12, seller: MOCK_USERS[3],
    specs: { Estado: 'Como nuevo', Almacenamiento: '825GB', Juegos: '3 incluidos', Mandos: '2' },
    badge: { type: 'primary', text: 'Destacado' }, status: 'active', createdAt: '2024-10-22T10:00:00Z'
  },
  {
    id: 'p10', title: 'Boosting FIFA 24 - A Campeón Div 1', category: 'Boosting', price: 76000, originalPrice: null,
    description: 'Servicio de boosting FIFA 24 desde tu división actual hasta Campeón Div 1. Se juega en tu cuenta con VPN. Estadísticas semi-pro, más de 1000 partidos en FIFA 24. Incluye objetivos semanales y playoffs de FUT Champs.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=FIFA+Boost+Campeon'],
    rating: 4.2, reviews: 156, seller: MOCK_USERS[2],
    specs: { 'Rank Objetivo': 'Campeón Div 1', Modalidad: 'RANKED', 'FUT Champs': 'Incluido' },
    status: 'active', createdAt: '2024-10-25T10:00:00Z'
  },
  {
    id: 'p11', title: 'COD Modern Warfare III - 5000 COD Points', category: 'Moneda Virtual', price: 33000, originalPrice: 38000,
    description: '5,000 COD Points para Call of Duty Modern Warfare III / Warzone. Entrega inmediata por código. Válido en cualquier plataforma (PC, PS, Xbox). Código digital entregado por mensaje directo.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=COD+5000+Points'],
    rating: 4.0, reviews: 89, seller: MOCK_USERS[4],
    specs: { Cantidad: '5,000 CP', Plataforma: 'Multiplataforma', Entrega: 'Inmediata' },
    status: 'active', createdAt: '2024-10-28T10:00:00Z'
  },
  {
    id: 'p12', title: 'Cuenta Warzone - 200+ Horas + Bundles Exclusivos', category: 'Cuentas', price: 142000, originalPrice: 190000,
    description: 'Cuenta Warzone con bundles exclusivos de temporadas pasadas. Incluye skins de operadores de la Season 1 a Season 5, 20+ proyectos de armas, pase de batalla completo de temporada actual, y más de 200 horas de juego.',
    images: ['https://placehold.co/800x600/2d2d5e/a29bfe?text=Warzone+200+Horas', 'https://placehold.co/800x600/1a1a2e/a29bfe?text=Warzone+Bundles'],
    rating: 4.6, reviews: 73, seller: MOCK_USERS[1],
    specs: { Horas: '200+', Bundles: '15+', 'Pase Batalla': 'Completo', 'Rango': '250+' },
    badge: { type: 'success', text: 'Oferta' }, status: 'active', createdAt: '2024-11-01T10:00:00Z'
  }
];

const MOCK_ORDERS = [
  { id: 'ord-001', product: MOCK_PRODUCTS[0], total: 84900, status: 'completed', createdAt: '2024-10-20T10:00:00Z' },
  { id: 'ord-002', product: MOCK_PRODUCTS[3], total: 84900, status: 'completed', createdAt: '2024-10-22T10:00:00Z' },
  { id: 'ord-003', product: MOCK_PRODUCTS[5], total: 38000, status: 'pending', createdAt: '2024-11-01T10:00:00Z' },
  { id: 'ord-004', product: MOCK_PRODUCTS[7], total: 14000, status: 'completed', createdAt: '2024-11-05T10:00:00Z' },
  { id: 'ord-005', product: MOCK_PRODUCTS[1], total: 125000, status: 'delivered', createdAt: '2024-11-10T10:00:00Z' },
  { id: 'ord-006', product: MOCK_PRODUCTS[2], total: 440000, status: 'completed', createdAt: '2024-11-15T10:00:00Z' },
  { id: 'ord-007', product: MOCK_PRODUCTS[4], total: 240000, status: 'pending', createdAt: '2024-11-18T10:00:00Z' }
];

const CATEGORIES = [
  { key: 'cuentas', name: 'Cuentas', icon: '👤', count: 18 },
  { key: 'items', name: 'Ítems', icon: '🎮', count: 24 },
  { key: 'moneda', name: 'Moneda Virtual', icon: '💰', count: 15 },
  { key: 'boosting', name: 'Boosting', icon: '🚀', count: 9 },
  { key: 'codigos', name: 'Códigos Digitales', icon: '🎟️', count: 21 }
];

function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function paginate(items, page = 1, limit = 12) {
  const start = (page - 1) * limit;
  return items.slice(start, start + limit);
}

const mockHandlers = {
  async 'GET /products'(params) {
    await delay(400);
    let filtered = [...MOCK_PRODUCTS];
    const page = parseInt(params.page) || 1;
    const limit = parseInt(params.limit) || 12;

    if (params.category) {
      const catMap = { cuentas: 'Cuentas', items: 'Ítems', moneda: 'Moneda Virtual', boosting: 'Boosting', codigos: 'Códigos Digitales' };
      const cat = catMap[params.category] || params.category;
      filtered = filtered.filter(p => p.category.toLowerCase() === cat.toLowerCase());
    }

    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (params.sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
    else if (params.sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
    else if (params.sort === 'newest') filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    else if (params.sort === 'popular') filtered.sort((a, b) => b.reviews - a.reviews);

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const products = paginate(filtered, page, limit);

    return { products, pagination: { total, totalPages, currentPage: page, limit } };
  },

  async 'GET /products/featured'() {
    await delay(300);
    return { products: MOCK_PRODUCTS.filter(p => p.badge).slice(0, 6) };
  },

  async 'GET /products/:id'(params) {
    await delay(250);
    const product = MOCK_PRODUCTS.find(p => p.id === params.id);
    if (!product) throw { status: 404, message: 'Producto no encontrado' };
    return { product };
  },

  async 'POST /products'(params, body) {
    await delay(500);
    const newProduct = {
      id: `p${Date.now()}`,
      ...body,
      rating: 0,
      reviews: 0,
      seller: { id: '1', username: 'Tú', verified: true, sales: 1, rating: 5.0 },
      status: 'active',
      createdAt: new Date().toISOString()
    };
    MOCK_PRODUCTS.unshift(newProduct);
    return { product: newProduct };
  },

  async 'PUT /products/:id'(params, body) {
    await delay(400);
    const idx = MOCK_PRODUCTS.findIndex(p => p.id === params.id);
    if (idx === -1) throw { status: 404, message: 'Producto no encontrado' };
    MOCK_PRODUCTS[idx] = { ...MOCK_PRODUCTS[idx], ...body };
    return { product: MOCK_PRODUCTS[idx] };
  },

  async 'DELETE /products/:id'(params) {
    await delay(300);
    const idx = MOCK_PRODUCTS.findIndex(p => p.id === params.id);
    if (idx === -1) throw { status: 404, message: 'Producto no encontrado' };
    MOCK_PRODUCTS.splice(idx, 1);
    return { success: true };
  },

  async 'POST /auth/login'(params, body) {
    await delay(600);
    if (body.email === 'admin@nota2.com' || body.email === 'admin') {
      return { token: 'mock_token_admin', user: { ...MOCK_USERS[0] } };
    }
    const user = MOCK_USERS.find(u => u.email === body.email || u.username === body.email);
    if (!user) throw { status: 401, message: 'Credenciales inválidas' };
    return { token: 'mock_token_' + user.id, user: { ...user } };
  },

  async 'POST /auth/register'(params, body) {
    await delay(700);
    if (MOCK_USERS.find(u => u.email === body.email)) {
      throw { status: 409, message: 'El email ya está registrado' };
    }
    const newUser = {
      id: String(Date.now()), username: body.username, email: body.email,
      role: 'user', verified: false, sales: 0, rating: 0, createdAt: new Date().toISOString()
    };
    MOCK_USERS.push(newUser);
    return { token: 'mock_token_new', user: { ...newUser } };
  },

  async 'GET /auth/profile'() {
    await delay(200);
    return { user: { ...MOCK_USERS[0] } };
  },

  async 'PUT /auth/profile'(params, body) {
    await delay(300);
    const idx = MOCK_USERS.findIndex(u => u.id === '1');
    if (idx !== -1) MOCK_USERS[idx] = { ...MOCK_USERS[idx], ...body };
    return { user: { ...MOCK_USERS[idx] } };
  },

  async 'POST /orders'(params, body) {
    await delay(600);
    const order = {
      id: `ord-${Date.now()}`,
      ...body,
      status: 'pending',
      total: body.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      createdAt: new Date().toISOString()
    };
    MOCK_ORDERS.unshift(order);
    return { order };
  },

  async 'GET /orders'() {
    await delay(300);
    return { orders: MOCK_ORDERS };
  },

  async 'GET /orders/sales'() {
    await delay(300);
    return { orders: MOCK_ORDERS.filter(o => o.status === 'completed') };
  },

  async 'GET /orders/:id'(params) {
    await delay(200);
    const order = MOCK_ORDERS.find(o => o.id === params.id);
    if (!order) throw { status: 404, message: 'Orden no encontrada' };
    return { order };
  },

  async 'GET /categories'() {
    await delay(150);
    return { categories: CATEGORIES };
  },

  async 'GET /uploads'() {
    await delay(100);
    return { url: 'https://picsum.photos/seed/upload/800/600' };
  },

  async 'GET /admin/stats'() {
    await delay(200);
    return {
      totalUsers: MOCK_USERS.length,
      totalProducts: MOCK_PRODUCTS.length,
      totalRevenue: 4599.99,
      pendingApproval: 3
    };
  },

  async 'GET /admin/products'() {
    await delay(300);
    return { products: MOCK_PRODUCTS };
  },

  async 'GET /admin/users'() {
    await delay(300);
    return { users: MOCK_USERS };
  },

  async 'POST /admin/products/:id/approve'(params) {
    await delay(200);
    return { success: true };
  },

  async 'POST /admin/products/:id/reject'(params) {
    await delay(200);
    return { success: true };
  },

  async 'POST /admin/users/:id/ban'(params) {
    await delay(200);
    return { success: true };
  },

  async 'POST /admin/users/:id/make-admin'(params) {
    await delay(200);
    return { success: true };
  },

  async 'POST /auth/logout'() {
    await delay(100);
    return { success: true };
  },

  async 'POST /orders/:id/cancel'(params) {
    await delay(300);
    const order = MOCK_ORDERS.find(o => o.id === params.id);
    if (order) order.status = 'cancelled';
    return { success: true };
  },

  async 'POST /orders/:id/deliver'(params) {
    await delay(300);
    const order = MOCK_ORDERS.find(o => o.id === params.id);
    if (order) order.status = 'delivered';
    return { success: true };
  },

  async 'GET /users/:username/products'(params) {
    await delay(300);
    const user = MOCK_USERS.find(u => u.username.toLowerCase() === params.username.toLowerCase());
    if (!user) throw { status: 404, message: 'Vendedor no encontrado' };
    const products = MOCK_PRODUCTS.filter(p => p.seller?.id === user.id);
    return { products, seller: user };
  },

  async 'POST /orders/:id/ship'(params) {
    await delay(300);
    const order = MOCK_ORDERS.find(o => o.id === params.id);
    if (order) order.status = 'completed';
    return { success: true };
  }
};

export function getMockData(type) {
  switch (type) {
    case 'products': return MOCK_PRODUCTS;
    case 'users': return MOCK_USERS;
    case 'orders': return MOCK_ORDERS;
    case 'categories': return CATEGORIES;
    default: return [];
  }
}

export default mockHandlers;
