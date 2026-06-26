import store from '../store.js';
import router from '../router.js';
import chatService from '../services/chat.service.js';
import { renderChatList, renderChatDetail } from '../views/chat.view.js';
import { toastError } from '../components/toast.js';
import { $, sanitize } from '../utils/dom.js';

export async function chatListPage() {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }

  try {
    const data = await chatService.getConversations();
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderChatList(data.conversations || []));
    _bindChatListEvents();
  } catch {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderChatList([]));
  }
}

function _bindChatListEvents() {
}

export async function chatDetailPage(params) {
  if (!store.get('isAuthenticated')) {
    router.navigate('/login');
    return;
  }

  try {
    const data = await chatService.getMessages(params.id);
    await chatService.markAsRead(params.id);
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderChatDetail(data.conversation, data.messages || []));
    _bindChatDetailEvents(params.id);
  } catch {
    const content = document.getElementById('main-content');
    content.innerHTML = '';
    content.appendChild(renderChatDetail(null, []));
  }
}

function _bindChatDetailEvents(conversationId) {
  const input = document.getElementById('chat-message-input');
  const sendBtn = document.getElementById('chat-send-btn');

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    try {
      await chatService.sendMessage(conversationId, text);
      const data = await chatService.getMessages(conversationId);
      const content = document.getElementById('main-content');
      content.innerHTML = '';
      content.appendChild(renderChatDetail(data.conversation, data.messages || []));
      _bindChatDetailEvents(conversationId);
    } catch (err) {
      toastError('Error al enviar mensaje');
    }
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
  }

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
    input.focus();
  }
}
