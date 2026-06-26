const CONTAINER_ID = 'toast-container';

const ICONS = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ'
};

export function toast(message, type = 'info', duration = 4000) {
  const container = document.getElementById(CONTAINER_ID);
  if (!container) return;

  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `
    <span class="toast-icon">${ICONS[type] || ''}</span>
    <span>${message}</span>
  `;

  container.appendChild(el);

  setTimeout(() => {
    el.classList.add('removing');
    el.addEventListener('animationend', () => el.remove());
  }, duration);
}

export function toastSuccess(msg) { toast(msg, 'success'); }
export function toastError(msg) { toast(msg, 'error'); }
export function toastWarning(msg) { toast(msg, 'warning'); }
export function toastInfo(msg) { toast(msg, 'info'); }
