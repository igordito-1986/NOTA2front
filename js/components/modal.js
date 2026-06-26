import { $ } from '../utils/dom.js';

const BACKDROP_ID = 'modal-backdrop';
const CONTENT_ID = 'modal-content';

export function openModal(content, options = {}) {
  const backdrop = document.getElementById(BACKDROP_ID);
  const container = document.getElementById(CONTENT_ID);
  if (!backdrop || !container) return;

  const { title = '', closable = true, onClose } = options;

  container.innerHTML = `
    ${title ? `
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
        ${closable ? '<button class="modal-close" data-action="close">&times;</button>' : ''}
      </div>
    ` : ''}
    ${typeof content === 'string' ? content : ''}
  `;

  if (typeof content === 'function') {
    content(container);
  }

  backdrop.classList.add('open');

  const close = () => {
    backdrop.classList.remove('open');
    onClose?.();
  };

  backdrop.querySelector('[data-action="close"]')?.addEventListener('click', close);

  if (closable) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    }, { once: true });
  }

  return { close, container };
}

export function closeModal() {
  document.getElementById(BACKDROP_ID)?.classList.remove('open');
}
