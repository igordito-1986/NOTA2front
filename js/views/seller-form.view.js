import { sanitize } from '../utils/dom.js';

export function renderSellerForm(product = null) {
  const isEdit = !!product;
  const container = document.createElement('div');
  container.className = 'container';

  container.innerHTML = `
    <h1 class="section-title">${isEdit ? 'Editar Producto' : 'Publicar Nuevo Producto'}</h1>
    <form class="seller-form" id="seller-product-form" novalidate>
      <div class="input-group">
        <label for="product-title">Título del Producto *</label>
        <input type="text" class="input" id="product-title" name="title"
          value="${isEdit ? sanitize(product.title) : ''}"
          placeholder="Ej: Cuenta Fortnite con 120 skins" required>
      </div>

      <div class="input-group">
        <label for="product-category">Categoría *</label>
        <select class="select" id="product-category" name="category" required>
          <option value="">Selecciona una categoría</option>
          <option value="Cuentas" ${isEdit && product.category === 'Cuentas' ? 'selected' : ''}>Cuentas</option>
          <option value="Ítems" ${isEdit && product.category === 'Ítems' ? 'selected' : ''}>Ítems</option>
          <option value="Moneda Virtual" ${isEdit && product.category === 'Moneda Virtual' ? 'selected' : ''}>Moneda Virtual</option>
          <option value="Boosting" ${isEdit && product.category === 'Boosting' ? 'selected' : ''}>Boosting</option>
          <option value="Códigos Digitales" ${isEdit && product.category === 'Códigos Digitales' ? 'selected' : ''}>Códigos Digitales</option>
        </select>
      </div>

      <div class="input-group">
        <label for="product-price">Precio (USD) *</label>
        <input type="number" class="input" id="product-price" name="price"
          value="${isEdit ? product.price : ''}"
          step="0.01" min="0.01" placeholder="29.99" required>
      </div>

      <div class="input-group">
        <label for="product-original-price">Precio Original (opcional, para mostrar descuento)</label>
        <input type="number" class="input" id="product-original-price" name="originalPrice"
          value="${isEdit && product.originalPrice ? product.originalPrice : ''}"
          step="0.01" min="0.01" placeholder="49.99">
      </div>

      <div class="input-group">
        <label for="product-description">Descripción *</label>
        <textarea class="input" id="product-description" name="description"
          placeholder="Describe tu producto en detalle...">${isEdit ? sanitize(product.description) : ''}</textarea>
      </div>

      <div class="input-group">
        <label for="product-specs">Especificaciones (una por línea, formato: clave: valor)</label>
        <textarea class="input" id="product-specs" name="specs"
          placeholder="Ej:&#10;Rango: Diamante&#10;Skins: 120&#10;V-Bucks: 5000">${isEdit && product.specs ? Object.entries(product.specs).map(([k, v]) => `${k}: ${v}`).join('\n') : ''}</textarea>
      </div>

      <div class="input-group">
        <label>Imágenes del Producto</label>
        <div style="border:2px dashed var(--clr-border);border-radius:var(--radius-lg);padding:var(--spacing-2xl);text-align:center;cursor:pointer" id="image-dropzone">
          <div style="font-size:2rem;margin-bottom:var(--spacing-sm)">📸</div>
          <p class="text-muted">Arrastra imágenes aquí o haz clic para seleccionar</p>
          <p class="text-xs text-muted mt-sm">PNG, JPG, WebP · Máximo 5MB</p>
        </div>
        <input type="file" id="product-images" accept="image/*" multiple style="display:none">
        <div id="image-preview" class="flex gap-sm mt-md" style="flex-wrap:wrap"></div>
      </div>

      <button type="submit" class="btn btn-primary btn-lg btn-block">
        ${isEdit ? 'Guardar Cambios' : 'Publicar Producto'}
      </button>
    </form>
  `;

  return container;
}
