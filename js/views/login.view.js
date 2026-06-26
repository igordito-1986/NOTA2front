export function renderLogin() {
  const container = document.createElement('div');
  container.className = 'auth-page';
  container.innerHTML = `
    <form class="auth-form" id="login-form" novalidate>
      <h1 class="auth-form-title">Iniciar Sesión</h1>
      <p class="auth-form-subtitle">Bienvenido de vuelta a NOTA2</p>

      <div class="input-group">
        <label for="email">Email o Usuario</label>
        <input type="text" class="input" id="email" name="email" placeholder="tu@email.com" required autocomplete="email">
      </div>

      <div class="input-group">
        <label for="password">Contraseña</label>
        <input type="password" class="input" id="password" name="password" placeholder="••••••••" required autocomplete="current-password">
      </div>

      <div class="flex items-center justify-between mb-md" style="font-size:var(--fs-sm)">
        <label class="flex items-center gap-sm">
          <input type="checkbox" name="remember"> Recordarme
        </label>
        <a href="#/recuperar" style="color:var(--clr-primary)" id="forgot-password-link">¿Olvidaste tu contraseña?</a>
      </div>

      <button type="submit" class="btn btn-primary btn-lg btn-block" id="login-submit">
        Iniciar Sesión
      </button>

      <p class="auth-form-footer">
        ¿No tienes cuenta? <a href="#/register">Regístrate aquí</a>
      </p>
      <div style="margin-top:var(--spacing-lg);padding:var(--spacing-md);background:var(--clr-bg-alt);border-radius:var(--radius-md);font-size:var(--fs-xs);text-align:center;color:var(--clr-text-muted)">
        <strong style="color:var(--clr-text-secondary)">Demo:</strong> usa cualquier email/contraseña para ingresar<br>
        Admin: <code style="color:var(--clr-primary)">admin@nota2.com</code>
      </div>
    </form>
  `;
  return container;
}
