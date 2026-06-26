import { sanitize } from '../utils/dom.js';
import { formatRelativeDate } from '../utils/formatters.js';

export function renderChatList(conversations = []) {
  const container = document.createElement('div');
  container.className = 'container';

  container.innerHTML = `
    <h1 class="section-title">Mensajes</h1>
  `;

  if (conversations.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <div class="empty-state-icon">💬</div>
      <h2 class="empty-state-title">No tienes mensajes</h2>
      <p>Cuando tengas conversaciones con compradores o vendedores, aparecerán aquí.</p>
      <a href="#/productos" class="btn btn-primary mt-lg">Explorar Productos</a>
    `;
    container.appendChild(empty);
    return container;
  }

  const list = document.createElement('div');
  list.className = 'chat-conversations';
  list.innerHTML = conversations.map(c => `
    <a href="#/mensajes/${c.id}" class="chat-conversation-item ${c.unread > 0 ? 'unread' : ''}">
      <div class="chat-conversation-avatar">
        ${c.user.username?.[0]?.toUpperCase() || '?'}
      </div>
      <div class="chat-conversation-body">
        <div class="chat-conversation-header">
          <span class="chat-conversation-name">${sanitize(c.user.username)}</span>
          <span class="chat-conversation-date">${formatRelativeDate(c.lastDate)}</span>
        </div>
        <div class="chat-conversation-preview">${sanitize(c.lastMessage || '')}</div>
      </div>
      ${c.unread > 0 ? `<span class="chat-conversation-badge">${c.unread}</span>` : ''}
    </a>
  `).join('');
  container.appendChild(list);

  return container;
}

export function renderChatDetail(conversation = null, messages = []) {
  const container = document.createElement('div');
  container.className = 'container';

  if (!conversation) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">💬</div>
        <h2 class="empty-state-title">Conversación no encontrada</h2>
        <a href="#/mensajes" class="btn btn-primary mt-lg">Volver a mensajes</a>
      </div>
    `;
    return container;
  }

  container.innerHTML = `
    <div style="display:flex;align-items:center;gap:var(--spacing-md);margin-bottom:var(--spacing-lg)">
      <a href="#/mensajes" class="btn btn-ghost btn-sm">← Volver</a>
      <h1 class="section-title" style="margin-bottom:0">${sanitize(conversation.user.username)}</h1>
    </div>
    <div class="chat-layout" style="height:500px">
      <div class="chat-messages" id="chat-messages-container">
        ${messages.map(m => `
          <div class="chat-message ${m.from === '1' ? 'sent' : 'received'}">
            ${sanitize(m.text)}
            <div style="font-size:10px;opacity:0.7;margin-top:4px;text-align:right">
              ${formatRelativeDate(m.date)}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="chat-input">
        <input type="text" class="input" id="chat-message-input" placeholder="Escribe un mensaje..." autocomplete="off">
        <button class="btn btn-primary" id="chat-send-btn">Enviar</button>
      </div>
    </div>
  `;

  const msgsContainer = document.getElementById('chat-messages-container');
  if (msgsContainer) {
    msgsContainer.scrollTop = msgsContainer.scrollHeight;
  }

  return container;
}
