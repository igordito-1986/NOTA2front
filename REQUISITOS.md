# Documento de Requisitos - NOTA2 Gaming Marketplace

## Descripción del Proyecto
Aplicación web SPA (Single Page Application) para compra/venta de productos de videojuegos: cuentas, ítems, skins, moneda virtual, servicios de boosting, y códigos digitales. Cliente 100% HTML5 + CSS3 + Vanilla JS. Sin frameworks ni librerías externas.

---

## Requisitos Funcionales

### Módulo 1: Catálogo y Navegación
| ID | Requisito | Prioridad |
|----|-----------|-----------|
| RF-01 | Visualizar listado paginado de productos con foto, precio, nombre, categoría y estado (disponible/vendido) | Alta |
| RF-02 | Filtrar productos por categoría (Cuentas, Ítems, Moneda Virtual, Boosting, Códigos Digitales) | Alta |
| RF-03 | Buscar productos por nombre o palabra clave con búsqueda en tiempo real | Alta |
| RF-04 | Ordenar productos por precio (asc/desc), fecha de publicación, popularidad | Media |
| RF-05 | Vista detalle del producto con galería de imágenes, descripción, especificaciones y botón de compra | Alta |
| RF-06 | Productos destacados en carrusel/página principal | Media |

### Módulo 2: Autenticación y Usuarios
| ID | Requisito | Prioridad |
|----|-----------|-----------|
| RF-07 | Registro de usuario con email, nombre de usuario y contraseña (hash en cliente + backend) | Alta |
| RF-08 | Inicio de sesión con email/usuario y contraseña | Alta |
| RF-09 | Cierre de sesión | Alta |
| RF-10 | Recuperación de contraseña | Media |
| RF-11 | Perfil de usuario con historial de compras, datos personales y método de pago guardado | Media |

### Módulo 3: Carrito y Checkout
| ID | Requisito | Alta |
|----|-----------|------|
| RF-12 | Agregar/quitar productos del carrito de compras | Alta |
| RF-13 | Carrito persistente en localStorage | Alta |
| RF-14 | Aplicar cupón de descuento | Media |
| RF-15 | Proceso de compra: resumen del pedido, datos de contacto y método de pago | Alta |
| RF-16 | Confirmación de compra con número de orden y datos del producto adquirido | Alta |

### Módulo 4: Gestión de Ventas (Vendedores)
| ID | Requisito | Prioridad |
|----|-----------|-----------|
| RF-17 | Publicar nuevo producto con fotos, descripción, precio y categoría | Alta |
| RF-18 | Editar/Eliminar productos propios | Alta |
| RF-19 | Panel de vendedor con listado de ventas realizadas y estado | Alta |
| RF-20 | Marcar producto como entregado tras validación del comprador | Media |

### Módulo 5: Administración
| ID | Requisito | Prioridad |
|----|-----------|-----------|
| RF-21 | Panel admin con CRUD completo de categorías | Alta |
| RF-22 | Moderación de productos (aprobar/rechazar publicaciones) | Alta |
| RF-23 | Gestión de usuarios (suspender/banear) | Media |
| RF-24 | Panel de estadísticas básicas (ventas del día, usuarios nuevos, productos más vendidos) | Media |

### Módulo 6: Seguridad y Confianza
| ID | Requisito | Prioridad |
|----|-----------|-----------|
| RF-25 | Sistema de reputación: calificación y reseñas de compradores hacia vendedores | Alta |
| RF-26 | Sistema de disputas/ reclamos con soporte interno | Baja |
| RF-27 | Chat interno comprador-vendedor para coordinar entrega | Media |

### Módulo 7: UX/UI
| ID | Requisito | Prioridad |
|----|-----------|-----------|
| RF-28 | Modo oscuro / modo claro | Media |
| RF-29 | Notificaciones toast (feedback de acciones del usuario) | Alta |
| RF-30 | Indicador de carga (spinner/skeleton) en todas las operaciones asíncronas | Alta |
| RF-31 | Paginación o scroll infinito en listados | Alta |
| RF-32 | Diseño responsive adaptable a móvil, tablet y desktop | Alta |

---

## Requisitos No Funcionales

### RNF-01: Rendimiento (Alta)
- Tiempo de carga inicial < 3s en conexión 3G
- Tiempo de respuesta a interacciones < 100ms (sin considerar latencia de red)
- Lazy loading de imágenes y componentes fuera del viewport
- Bundle JS total < 200KB (sin minificar)

### RNF-02: Seguridad (Alta)
- Todas las contraseñas hasheadas con SHA-256 en cliente antes de enviar
- Protección contra XSS: sanitización de todo input de usuario
- Protección contra CSRF mediante tokens
- No almacenar datos sensibles (contraseñas, tokens) en localStorage
- Toda comunicación vía HTTPS (API)

### RNF-03: Disponibilidad y Robustez (Media)
- La app debe funcionar offline parcialmente (Service Worker para cache de assets)
- Manejo graceful de errores de red con reintentos
- Validación de formularios tanto en cliente como en servidor

### RNF-04: Mantenibilidad (Alta)
- Código modular con patrón MVC (Model-View-Controller) en Vanilla JS
- Separación clara: `services/`, `views/`, `controllers/`, `models/`, `utils/`
- Comentarios JSDoc en todas las funciones públicas
- Variables y funciones nombradas en inglés, UI en español

### RNF-05: Compatibilidad (Alta)
- Navegadores: Chrome 90+, Firefox 90+, Edge 90+, Safari 14+
- Diseño responsive: 320px a 1920px de ancho
- CSS Grid y Flexbox para layouts (sin float ni table-based layouts)

### RNF-06: SEO y Accesibilidad (Media)
- Meta tags OG para compartir productos en redes sociales
- URLs amigables con hash-based routing (`#/producto/123`)
- Atributos ARIA en componentes interactivos
- Navegación por teclado (Tab, Enter, Escape)
- Contraste de color WCAG AA mínimo

### RNF-07: UX (Alta)
- Feedback visual inmediato en toda interacción (hover, click, carga, error)
- Estados vacío, carga, error y éxito para cada vista
- Tiempo máximo de sesión inactiva: 30 minutos (redirigir a login)
- Confirmación antes de acciones destructivas (eliminar producto, cancelar orden)

---

## Arquitectura Propuesta

```
NOTA2front/
├── index.html              # Entry point SPA
├── css/
│   ├── reset.css           # Normalize / reset
│   ├── variables.css       # CSS custom properties (colores, spacing, etc.)
│   ├── base.css            # Estilos base (tipografía, layout)
│   ├── components.css      # Componentes reutilizables (cards, buttons, forms)
│   └── pages/              # Estilos específicos por vista
├── js/
│   ├── app.js              # Inicializador y enrutador
│   ├── router.js           # Hash-based SPA router
│   ├── store.js            # Estado global reactivo (Proxy)
│   ├── services/           # Llamadas a API externa
│   │   ├── api.js          # Cliente HTTP genérico (fetch wrapper)
│   │   ├── auth.service.js
│   │   ├── products.service.js
│   │   ├── cart.service.js
│   │   └── orders.service.js
│   ├── controllers/        # Lógica de negocio por módulo
│   │   ├── auth.controller.js
│   │   ├── products.controller.js
│   │   ├── cart.controller.js
│   │   ├── checkout.controller.js
│   │   └── profile.controller.js
│   ├── views/              # Renderizado de vistas (template strings)
│   │   ├── layout.js       # Header, footer, sidebar, nav
│   │   ├── home.view.js
│   │   ├── product-list.view.js
│   │   ├── product-detail.view.js
│   │   ├── cart.view.js
│   │   ├── checkout.view.js
│   │   ├── login.view.js
│   │   ├── register.view.js
│   │   ├── profile.view.js
│   │   ├── seller-dashboard.view.js
│   │   └── admin.view.js
│   ├── utils/              # Utilidades
│   │   ├── validators.js   # Validación de formularios
│   │   ├── formatters.js   # Formateo de moneda, fechas
│   │   ├── storage.js      # Wrapper de localStorage con expiración
│   │   └── dom.js          # Helpers de manipulación del DOM
│   └── components/         # Web components o funciones reutilizables
│       ├── toast.js
│       ├── modal.js
│       ├── pagination.js
│       ├── carousel.js
│       └── star-rating.js
├── assets/
│   ├── images/             # Imágenes estáticas (logo, iconos, placeholders)
│   └── fonts/              # Fuentes locales si aplica
└── REQUISITOS.md           # Este archivo
```

---

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | HTML5 + CSS3 + Vanilla JS (ES Modules) |
| API | Backend externo RESTful (JSON) |
| Almacenamiento local | localStorage (carrito, preferencias de tema) |
| Routing | Hash-based (`window.location.hash`) |
| Testing | No especificado (a definir) |

---

## Flujo de Usuario Principal

```
[Landing] → [Explorar Catálogo] → [Filtrar/Buscar] → [Ver Detalle] → [Agregar al Carrito]
    ↓                                                                          ↓
[Login/Registro] ← [Checkout] ← [Carrito] ← [Seguir Comprando] ←──────────────┘
    ↓
[Confirmación de Compra] → [Perfil / Historial] → [Calificar Vendedor]
```

---

## Definiciones y Glosario

| Término | Definición |
|---------|-----------|
| **Producto** | Cuenta, ítem, moneda virtual, boost o código digital listado para la venta |
| **Categoría** | Tipo de producto: Cuentas, Ítems, Moneda Virtual, Boosting, Códigos |
| **Vendedor** | Usuario que publica productos para vender |
| **Comprador** | Usuario que adquiere productos |
| **Boosting** | Servicio donde un jugador experimentado sube de rango/estadísticas en una cuenta ajena |
| **Entrega** | Proceso donde el vendedor transfiere el producto al comprador tras la compra |

---

*Documento generado por el equipo de ingeniería - NOTA2 Gaming Marketplace*
