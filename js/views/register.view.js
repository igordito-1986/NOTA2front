export function renderRegister() {
  const container = document.createElement('div');
  container.className = 'auth-page';
  container.innerHTML = `
    <form class="auth-form" id="register-form" novalidate>
      <h1 class="auth-form-title">Crear Cuenta</h1>
      <p class="auth-form-subtitle">Únete a la comunidad NOTA2</p>

      <div class="input-group">
        <label for="username">Nombre de Usuario</label>
        <input type="text" class="input" id="username" name="username" placeholder="gamer123" required autocomplete="username">
      </div>

      <div class="input-group">
        <label for="email">Email</label>
        <input type="email" class="input" id="email" name="email" placeholder="tu@email.com" required autocomplete="email">
      </div>

      <div class="input-group">
        <label for="password">Contraseña</label>
        <input type="password" class="input" id="password" name="password" placeholder="Mínimo 6 caracteres" required autocomplete="new-password">
      </div>

      <div class="input-group">
        <label for="confirm-password">Confirmar Contraseña</label>
        <input type="password" class="input" id="confirm-password" name="confirmPassword" placeholder="Repite tu contraseña" required>
      </div>

      <label class="flex items-center gap-sm" style="font-size:var(--fs-sm);margin-top:var(--spacing-md)">
        <input type="checkbox" name="terms" required>
        Acepto los <a href="#/terminos" style="color:var(--clr-primary)">Términos y Condiciones</a>
      </label>

      <button type="submit" class="btn btn-primary btn-lg btn-block" id="register-submit">
        Crear Cuenta
      </button>

      <p class="auth-form-footer">
        ¿Ya tienes cuenta? <a href="#/login">Inicia sesión</a>
      </p>
    </form>
  `;
  return container;
}
