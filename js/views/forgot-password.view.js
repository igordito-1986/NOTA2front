export function renderForgotPassword() {
  const container = document.createElement('div');
  container.className = 'auth-page';
  container.innerHTML = `
    <form class="auth-form" id="forgot-password-form" novalidate>
      <h1 class="auth-form-title">Recuperar Contraseña</h1>
      <p class="auth-form-subtitle">Te enviaremos un enlace para restablecer tu contraseña</p>

      <div class="input-group">
        <label for="email">Email</label>
        <input type="email" class="input" id="email" name="email" placeholder="tu@email.com" required autocomplete="email">
      </div>

      <button type="submit" class="btn btn-primary btn-lg btn-block" id="reset-submit">
        Enviar Enlace
      </button>

      <p class="auth-form-footer">
        <a href="#/login">Volver a Inicio de Sesión</a>
      </p>
    </form>
  `;
  return container;
}
