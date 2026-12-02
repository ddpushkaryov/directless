/**
 * AI Chatbot Widget — Directless Business OS v4.0
 * Floating chat interface ready for real AI backend integration.
 * Currently uses mock responses; TODO comments mark where to connect the API.
 */

// Local state (self-contained until store.js is updated with aiChat fields)
const chatState = {
  enabled: true,
  context: {},
  history: []
};

export function initChatbot(container) {
  if (!container || !document.getElementById('ai-chat-panel')) return;

  const toggleBtn = container.querySelector('.chat-toggle-btn');
  const closeBtn = document.querySelector('.chat-close-btn');
  const sendBtn = document.querySelector('.chat-send-btn');
  const messageInput = document.querySelector('#chat-message-input');
  const messagesContainer = document.querySelector('#chat-messages-container');

  if (!toggleBtn || !messagesContainer) return;

  let isOpen = false;
  let isTypingVisible = false;

  // Toggle panel open/close
  toggleBtn.addEventListener('click', () => {
    isOpen = !isOpen;
    const panel = document.getElementById('ai-chat-panel');
    panel.classList.toggle('open', isOpen);
    toggleBtn.classList.toggle('active', isOpen);

    if (isOpen) {
      updateChatContext(); // sync context when opening

      // Show welcome message only on first open
      if (messagesContainer.children.length === 0) {
        addWelcomeMessage();
      }
      messageInput.focus();
    } else {
      toggleBtn.classList.remove('active');
    }
  });

  // Close button handler
  closeBtn?.addEventListener('click', () => {
    isOpen = false;
    document.getElementById('ai-chat-panel').classList.remove('open');
    toggleBtn.classList.remove('active');
  });

  // Send message handler
  const sendMessage = () => {
    const text = messageInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    chatState.history.push({ role: 'user', content: text });
    messageInput.value = '';

    showTypingIndicator();

    // Call sendAiMessage (currently mock — see function below for TODO)
    sendAiMessage(text).then(response => {
      removeTypingIndicator();
      if (response) {
        addMessage(response, 'assistant');
        chatState.history.push({ role: 'assistant', content: response });
      }
    }).catch(err => {
      console.error('[Chatbot] Error sending message:', err);
      removeTypingIndicator();
      const errorMsg = getLang() === 'en'
        ? "Sorry, something went wrong. Please try again."
        : "Вибачте, сталася помилка. Спробуйте ще раз.";
      addMessage(errorMsg, 'assistant');
    });
  };

  // Send button click
  sendBtn?.addEventListener('click', sendMessage);

  // Enter key to send
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Close panel when clicking outside
  document.addEventListener('click', (e) => {
    if (!isOpen || isTypingVisible) return;
    const panel = document.getElementById('ai-chat-panel');
    if (!container.contains(e.target)) {
      isOpen = false;
      panel.classList.remove('open');
      toggleBtn.classList.remove('active');
    }
  });

  console.log('[Chatbot] Initialized successfully');
}

function addMessage(text, role) {
  const container = document.getElementById('chat-messages-container');
  if (!container || !text) return;

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;
  bubble.textContent = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function addWelcomeMessage() {
  // Will use translation system when ready, for now hardcoded welcome
  const lang = getLang();
  const msgs = {
    ua: "Привіт! 👋 Я AI-асистент Directless. Запитайте про наші послуги!",
    en: "Hi there! 👋 I'm the Directless AI assistant. Ask me about our services!",
    pl: "Cześć! 👋 Jestem asystentem Directless. Zapytaj mnie o nasze usługi!"
  };

  addMessage(msgs[lang] || msgs.ua, 'assistant');
}

function showTypingIndicator() {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  // Remove existing indicator if any
  removeTypingIndicator();

  const indicator = document.createElement('div');
  indicator.className = 'chat-bubble assistant typing-indicator';
  indicator.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
  container.appendChild(indicator);
  container.scrollTop = container.scrollHeight;

  isTypingVisible = true;
}

function removeTypingIndicator() {
  const indicator = document.querySelector('.typing-indicator');
  if (indicator) {
    indicator.remove();
  }
  isTypingVisible = false;
}

// Helper: get current language from page
function getLang() {
  const lang = document.documentElement.lang || 'uk';
  return lang === 'pl' ? 'pl' : lang === 'en' ? 'en' : 'ua';
}

/**
 * sendAiMessage — MOCK implementation.
 * TODO: Connect real AI backend here — replace setTimeout with fetch() call to your API.
 * Example when ready:
 *   const res = await fetch('https://your-ai-api.com/chat', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ message, context: chatState.context })
 *   });
 *   return (await res.json()).reply;
 */
export function sendAiMessage(message) {
  return new Promise((resolve) => {
    const lang = getLang();

    // MOCK RESPONSES (replace when real AI is connected):
    const responses = {
      ua: "Дякую за ваше повідомлення! Зараз це демо-режим — наш AI-асистент скоро буде тут. Для швидкої відповіді залиште заявку через форму або Telegram.",
      en: "Thank you for your message! Currently in demo mode — our AI assistant will be available soon. For a quick response, use the contact form or Telegram.",
      pl: "Dziękuję za wiadomość! Obecnie tryb demo — nasz asystent AI wkrótce będzie dostępny. Napisz przez formularz lub Telegram."
    };

    setTimeout(() => resolve(responses[lang] || responses.ua), 800);
  });
}

/**
 * updateChatContext — syncs current app state into chat context for AI personalization.
 * TODO: When store.js is updated with aiChat fields, call this from startScenario/nextStep/etc.
 */
export function updateChatContext() {
  // Try to pull from global store if available; otherwise use defaults
  const script = document.querySelector('script[src*="main.js"]');
  chatState.context = {
    language: getLang(),
    currentScenarioId: null,     // TODO: read from store when integrated
    currentStepIndex: 0,         // TODO: read from store when integrated
    userSelections: {},          // TODO: read from store when integrated
    contactInfo: {}              // TODO: read from store when integrated
  };
}
