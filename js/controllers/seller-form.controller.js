import store from '../store.js';
import router from '../router.js';
import productsService from '../services/products.service.js';
import { renderSellerForm } from '../views/seller-form.view.js';
import { renderHeader } from '../views/layout.js';
import { toastSuccess, toastError } from '../components/toast.js';
import { $, sanitize } from '../utils/dom.js';

export function sellerFormPage() {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }

  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderSellerForm(null));
  _bindFormEvents(null);
}

export async function sellerEditPage(params) {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }

  try {
    const data = await productsService.getById(params.id);
    const product = data.product || data;

    if (product.seller?.id !== store.get('user')?.id && store.get('user')?.role !== 'admin') {
      toastError('No tienes permiso para editar este producto');
      router.navigate('/');
      return;
    }

    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderSellerForm(product));
    _bindFormEvents(product);
  } catch {
    toastError('Producto no encontrado');
    router.navigate('/perfil/ventas');
  }
}

function _bindFormEvents(product) {
  const form = document.getElementById('seller-product-form');
  const imageInput = document.getElementById('product-images');
  const dropzone = document.getElementById('image-dropzone');

  if (dropzone && imageInput) {
    dropzone.addEventListener('click', () => imageInput.click());
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--clr-primary)';
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.style.borderColor = 'var(--clr-border)';
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--clr-border)';
      imageInput.files = e.dataTransfer.files;
      _previewImages(imageInput.files);
    });
    imageInput.addEventListener('change', () => {
      _previewImages(imageInput.files);
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const specsText = sanitize(form.specs.value.trim());
    const specs = {};
    if (specsText) {
      specsText.split('\n').forEach(line => {
        const [key, ...vals] = line.split(':');
        if (key && vals.length > 0) {
          specs[key.trim()] = vals.join(':').trim();
        }
      });
    }

    const productData = {
      title: sanitize(form.title.value.trim()),
      category: form.category.value,
      price: parseFloat(form.price.value),
      originalPrice: form.originalPrice.value ? parseFloat(form.originalPrice.value) : null,
      description: sanitize(form.description.value.trim()),
      specs: Object.keys(specs).length > 0 ? specs : undefined,
      images: []
    };

    if (!productData.title || !productData.category || !productData.price) {
      toastError('Completa todos los campos obligatorios');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Publicando...';

    try {
      if (product) {
        await productsService.update(product.id, productData);
        toastSuccess('Producto actualizado');
      } else {
        await productsService.create(productData);
        toastSuccess('Producto publicado');
      }
      router.navigate('/perfil/ventas');
    } catch (err) {
      toastError(err.message || 'Error al publicar');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = product ? 'Guardar Cambios' : 'Publicar Producto';
    }
  });
}

function _previewImages(files) {
  const preview = document.getElementById('image-preview');
  if (!preview) return;
  preview.innerHTML = '';
  for (const file of files) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.style.width = '80px';
      img.style.height = '60px';
      img.style.objectFit = 'cover';
      img.style.borderRadius = 'var(--radius-sm)';
      img.style.border = '1px solid var(--clr-border)';
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
}
