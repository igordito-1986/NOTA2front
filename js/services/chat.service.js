import { api } from './api.js';
import store from '../store.js';

const MOCK_CONVERSATIONS = [
  {
    id: 'conv-1',
    user: { id: '2', username: 'LootMaster' },
    lastMessage: '¡Código enviado! Revisa tu DM',
    lastDate: '2024-11-15T14:30:00Z',
    unread: 2,
    messages: [
      { id: 'm1', from: '2', text: 'Hola, me interesa el producto', date: '2024-11-14T10:00:00Z' },
      { id: 'm2', from: '1', text: 'Claro, está disponible', date: '2024-11-14T10:05:00Z' },
      { id: 'm3', from: '2', text: 'Perfecto, procedo con la compra', date: '2024-11-14T10:10:00Z' },
      { id: 'm4', from: '2', text: '¡Código enviado! Revisa tu DM', date: '2024-11-15T14:30:00Z' }
    ]
  },
  {
    id: 'conv-2',
    user: { id: '3', username: 'PixelKing' },
    lastMessage: 'Gracias por la compra',
    lastDate: '2024-11-10T09:15:00Z',
    unread: 0,
    messages: [
      { id: 'm5', from: '3', text: 'Buenas, ¿todavía tienes la cuenta?', date: '2024-11-09T16:00:00Z' },
      { id: 'm6', from: '1', text: 'Sí, sigue disponible', date: '2024-11-09T16:05:00Z' },
      { id: 'm7', from: '3', text: 'Gracias por la compra', date: '2024-11-10T09:15:00Z' }
    ]
  }
];

class ChatService {
  async getConversations() {
    return { conversations: MOCK_CONVERSATIONS };
  }

  async getMessages(conversationId) {
    const conv = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
    if (!conv) throw { status: 404, message: 'Conversación no encontrada' };
    return { messages: conv.messages, conversation: conv };
  }

  async sendMessage(conversationId, text) {
    const conv = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
    if (!conv) throw { status: 404, message: 'Conversación no encontrada' };
    const msg = {
      id: `m${Date.now()}`,
      from: store.get('user')?.id || '1',
      text,
      date: new Date().toISOString()
    };
    conv.messages.push(msg);
    conv.lastMessage = text;
    conv.lastDate = msg.date;
    return { message: msg };
  }

  async markAsRead(conversationId) {
    const conv = MOCK_CONVERSATIONS.find(c => c.id === conversationId);
    if (conv) conv.unread = 0;
    return { success: true };
  }
}

const chatService = new ChatService();
export default chatService;
