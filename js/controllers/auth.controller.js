import store from '../store.js';
import router from '../router.js';
import authService from '../services/auth.service.js';
import { renderLogin } from '../views/login.view.js';
import { renderRegister } from '../views/register.view.js';
import { renderForgotPassword } from '../views/forgot-password.view.js';
import { renderHeader } from '../views/layout.js';
import { toastError, toastSuccess } from '../components/toast.js';
import { $, sanitize } from '../utils/dom.js';

export async function loginPage() {
  if (store.get('isAuthenticated')) {
    router.navigate('/');
    return;
  }
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderLogin());

  const form = document.getElementById('login-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = sanitize(form.email.value.trim());
    const password = form.password.value;

    if (!email || !password) {
      toastError('Completa todos los campos');
      return;
    }

    const submitBtn = document.getElementById('login-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Ingresando...';

    try {
      const user = await authService.login(email, password);
      store.set('user', user);
      store.set('isAuthenticated', true);
      renderHeader();
      toastSuccess(`¡Bienvenido, ${user.username}!`);
      router.navigate('/');
    } catch (err) {
      toastError(err.message || 'Error al iniciar sesión');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Iniciar Sesión';
    }
  });
}

export async function registerPage() {
  if (store.get('isAuthenticated')) {
    router.navigate('/');
    return;
  }
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderRegister());

  const form = document.getElementById('register-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = sanitize(form.username.value.trim());
    const email = sanitize(form.email.value.trim());
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (!username || !email || !password) {
      toastError('Completa todos los campos');
      return;
    }

    if (password !== confirmPassword) {
      toastError('Las contraseñas no coinciden');
      return;
    }

    if (password.length < 6) {
      toastError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (!form.terms.checked) {
      toastError('Debes aceptar los términos y condiciones');
      return;
    }

    const submitBtn = document.getElementById('register-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creando cuenta...';

    try {
      const user = await authService.register(username, email, password);
      store.set('user', user);
      store.set('isAuthenticated', true);
      renderHeader();
      toastSuccess(`¡Bienvenido a NOTA2, ${user.username}!`);
      router.navigate('/');
    } catch (err) {
      toastError(err.message || 'Error al registrarse');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Crear Cuenta';
    }
  });
}

export async function forgotPasswordPage() {
  if (store.get('isAuthenticated')) {
    router.navigate('/');
    return;
  }
  const content = document.getElementById('main-content');
  content.innerHTML = '';
  content.appendChild(renderForgotPassword());

  const form = document.getElementById('forgot-password-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = sanitize(form.email.value.trim());

    if (!email) {
      toastError('Ingresa tu email');
      return;
    }

    const submitBtn = document.getElementById('reset-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    try {
      await authService.requestPasswordReset(email);
      toastSuccess('Si el email existe, recibirás un enlace para restablecer tu contraseña.');
      form.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📧</div>
          <h2 class="empty-state-title">Revisa tu email</h2>
          <p>Te hemos enviado un enlace para restablecer tu contraseña.</p>
          <a href="#/login" class="btn btn-primary mt-lg">Volver al inicio</a>
        </div>
      `;
    } catch (err) {
      toastError(err.message || 'Error al enviar el enlace');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar Enlace';
    }
  });
}
