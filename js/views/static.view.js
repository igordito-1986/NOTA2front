const PAGES = {
  'terminos': {
    title: 'Términos y Condiciones',
    content: `
      <h2>1. Aceptación de los Términos</h2>
      <p>Al acceder y usar NOTA2, aceptas cumplir con estos términos. Si no estás de acuerdo, no uses la plataforma.</p>

      <h2>2. Descripción del Servicio</h2>
      <p>NOTA2 es un marketplace que conecta compradores y vendedores de productos de videojuegos. No somos responsables directos de las transacciones entre usuarios.</p>

      <h2>3. Registro de Usuario</h2>
      <p>Debes proporcionar información precisa y mantenerla actualizada. Eres responsable de mantener la confidencialidad de tu cuenta.</p>

      <h2>4. Conducta del Usuario</h2>
      <p>No está permitido publicar productos falsos, realizar estafas, o usar la plataforma para actividades ilegales. Los infractores serán baneados permanentemente.</p>

      <h2>5. Política de Reembolsos</h2>
      <p>Los reembolsos se gestionan caso por caso. Si el producto no coincide con la descripción, puedes abrir una disputa dentro de los 7 días posteriores a la compra.</p>

      <h2>6. Tarifas</h2>
      <p>NOTA2 cobra una comisión del 5% sobre cada venta realizada. No hay cargos por publicar productos.</p>

      <h2>7. Privacidad</h2>
      <p>Tu privacidad es importante. Consulta nuestra política de privacidad para más detalles sobre cómo manejamos tus datos.</p>
    `
  },
  'privacidad': {
    title: 'Política de Privacidad',
    content: `
      <h2>1. Información que Recopilamos</h2>
      <p>Recopilamos información de registro (nombre, email), datos de perfil, e información de transacciones.</p>

      <h2>2. Uso de la Información</h2>
      <p>Usamos tu información para facilitar transacciones, mejorar nuestros servicios, y comunicarnos contigo sobre tu cuenta.</p>

      <h2>3. Protección de Datos</h2>
      <p>Implementamos medidas de seguridad técnicas y organizativas para proteger tus datos personales contra acceso no autorizado.</p>

      <h2>4. Cookies</h2>
      <p>Usamos cookies necesarias para el funcionamiento de la plataforma. No usamos cookies de rastreo de terceros.</p>

      <h2>5. Tus Derechos</h2>
      <p>Tienes derecho a acceder, corregir o eliminar tus datos personales en cualquier momento desde la configuración de tu perfil.</p>

      <h2>6. Contacto</h2>
      <p>Para cualquier consulta sobre privacidad, contáctanos a privacidad@nota2.com.</p>
    `
  },
  'ayuda': {
    title: 'Centro de Ayuda',
    content: `
      <h2>¿Cómo comprar un producto?</h2>
      <p>Navega por el catálogo, selecciona un producto, agrégalo al carrito y procede al checkout. Recibirás instrucciones del vendedor después del pago.</p>

      <h2>¿Cómo vender en NOTA2?</h2>
      <p>Crea una cuenta, ve a "Vender" y completa el formulario con los detalles de tu producto. Una vez publicado, los compradores podrán contactarte.</p>

      <h2>¿Cómo funciona la protección al comprador?</h2>
      <p>Si el producto no coincide con la descripción o no se entrega, puedes abrir una disputa dentro de los 7 días. Nuestro equipo revisará el caso.</p>

      <h2>¿Cómo contactar al vendedor?</h2>
      <p>Usa nuestro sistema de mensajes interno desde la página de detalles del producto o desde tu historial de compras.</p>

      <h2>¿Cómo calificar a un vendedor?</h2>
      <p>Después de confirmar la entrega, puedes calificar al vendedor con estrellas y dejar un comentario sobre tu experiencia.</p>

      <h2>Métodos de pago disponibles</h2>
      <p>Aceptamos tarjetas de crédito/débito, transferencias bancarias y criptomonedas (según disponibilidad del vendedor).</p>
    `
  }
};

export function renderStaticPage(pageKey) {
  const page = PAGES[pageKey];
  const container = document.createElement('div');
  container.className = 'container';

  if (!page) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📄</div>
        <h2 class="empty-state-title">Página no encontrada</h2>
        <a href="#/" class="btn btn-primary mt-lg">Volver al inicio</a>
      </div>
    `;
    return container;
  }

  const article = document.createElement('article');
  article.className = 'static-page';
  article.innerHTML = `
    <h1 class="section-title">${page.title}</h1>
    <div class="static-page-content">
      ${page.content}
    </div>
  `;
  container.appendChild(article);
  return container;
}
