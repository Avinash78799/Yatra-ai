// ChatAssistant component - AI-powered chat panel with Gemini integration
import { askGemini, hasApiKey, setApiKey, getApiKey } from '../services/gemini.js';

export function renderChatFab() {
  return `
    <button class="chat-fab" id="chat-fab" aria-label="Open AI Chat Assistant">
      🤖
    </button>
  `;
}

export function renderChatPanel() {
  return `
    <div class="chat-panel" id="chat-panel">
      <div class="chat-header">
        <div class="chat-header-info">
          <div class="chat-avatar">🤖</div>
          <div>
            <h3 class="chat-title">YatraAI Guide</h3>
            <p class="chat-subtitle">AI-powered travel assistant</p>
          </div>
        </div>
        <button class="chat-close" id="chat-close" aria-label="Close chat">&times;</button>
      </div>
      <div class="chat-messages" id="chat-messages">
        <div class="chat-message bot">
          <div class="msg-avatar">🤖</div>
          <div class="msg-bubble">
            <p>Namaste! 🙏 I'm <strong>YatraAI</strong>, your personal Indian travel guide. Ask me about any destination in India — from the snow-capped Himalayas to the serene backwaters of Kerala!</p>
          </div>
        </div>
      </div>
      <div class="chat-suggestions" id="chat-suggestions">
        <button class="chat-suggestion" data-prompt="Best places in Kerala">🌴 Best places in Kerala</button>
        <button class="chat-suggestion" data-prompt="Hidden gems in Rajasthan">💎 Hidden gems in Rajasthan</button>
        <button class="chat-suggestion" data-prompt="3-day trip to Goa">🏖️ 3-day trip to Goa</button>
        <button class="chat-suggestion" data-prompt="Monsoon destinations in India">🌧️ Monsoon destinations</button>
      </div>
      <div class="chat-input-area">
        <input type="text" class="chat-input" id="chat-input" placeholder="Ask me about any place in India..." autocomplete="off" />
        <button class="chat-send-btn" id="chat-send" aria-label="Send message">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>
    </div>
  `;
}

function formatBotResponse(text) {
  // Convert **bold** to <strong>
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Convert *italic* to <em>
  formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
  // Convert bullet points (lines starting with - or •)
  formatted = formatted.replace(/^[\-•]\s+(.+)$/gm, '<li>$1</li>');
  // Wrap consecutive <li> in <ul>
  formatted = formatted.replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>');
  // Convert newlines to <br>
  formatted = formatted.replace(/\n/g, '<br>');
  // Clean up double <br> after </ul>
  formatted = formatted.replace(/<\/ul><br>/g, '</ul>');
  return formatted;
}

function addMessage(container, content, type = 'bot') {
  const bubble = document.createElement('div');
  bubble.className = `chat-message ${type}`;
  
  if (type === 'bot') {
    bubble.innerHTML = `
      <div class="msg-avatar">🤖</div>
      <div class="msg-bubble">${content}</div>
    `;
  } else {
    bubble.innerHTML = `
      <div class="msg-bubble">${content}</div>
    `;
  }
  
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function showTypingIndicator(container) {
  const typing = document.createElement('div');
  typing.className = 'chat-message bot typing-indicator';
  typing.id = 'typing-indicator';
  typing.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble">
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  container.appendChild(typing);
  container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}

function renderApiKeyModal() {
  return `
    <div class="api-key-modal active" id="apikey-modal">
      <div class="api-key-card">
        <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
          <h2 style="font-size: 1.25rem; margin: 0;">🔑 Enter Your API Key</h2>
          <button class="modal-close" id="apikey-close" aria-label="Close modal" style="background: none; border: none; font-size: 1.5rem; color: var(--text-muted); cursor: pointer;">&times;</button>
        </div>
        <div class="apikey-body" style="text-align: left;">
          <p style="margin-bottom: var(--space-md); font-size: 0.9rem; color: var(--text-secondary);">To use the AI chat, you need an API key.</p>
          <div style="background: var(--primary-lighter); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-md); margin-bottom: var(--space-md); font-size: 0.82rem; color: var(--primary-dark); border: 1px solid rgba(245, 139, 68, 0.2);">
            💡 <strong>Quick Access:</strong> Paste the Groq API key (starts with <code>gsk_</code>) for faster response and higher limits.
          </div>
          <div class="form-group">
            <label for="apikey-input" style="font-weight: 600; font-size: 0.85rem; display: block; margin-bottom: var(--space-xs);">API Key</label>
            <input type="password" id="apikey-input" class="form-input" placeholder="Paste your API key here..." style="text-align: left; margin-bottom: 0;" />
          </div>
          <div class="form-actions" style="display: flex; gap: var(--space-sm); justify-content: flex-end; margin-top: var(--space-lg);">
            <button class="btn btn-outline btn-sm" id="apikey-cancel">Cancel</button>
            <button class="btn btn-primary btn-sm" id="apikey-save">Save & Start Chatting</button>
          </div>
          <p class="form-note" style="font-size: 0.72rem; color: var(--text-muted); text-align: center; margin-top: var(--space-md); margin-bottom: 0;">🔒 Your key is stored locally in your browser and never sent to our servers.</p>
        </div>
      </div>
    </div>
  `;
}

export function initChat() {
  const fab = document.getElementById('chat-fab');
  const panel = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const messagesContainer = document.getElementById('chat-messages');
  const suggestionsContainer = document.getElementById('chat-suggestions');

  if (!fab || !panel) return;

  let isOpen = false;

  function toggleChat() {
    isOpen = !isOpen;
    panel.classList.toggle('active', isOpen);
    fab.classList.toggle('hidden', isOpen);
    if (isOpen && input) {
      setTimeout(() => input.focus(), 300);
    }
  }

  function closeChat() {
    isOpen = false;
    panel.classList.remove('active');
    fab.classList.remove('hidden');
  }

  // Toggle on FAB click
  fab.addEventListener('click', toggleChat);

  // Toggle on custom event from header
  window.addEventListener('toggle-chat', (e) => {
    if (!isOpen) toggleChat();
    if (e.detail && e.detail.message) {
      if (input) {
        input.value = e.detail.message;
      }
      sendMessage(e.detail.message);
    }
  });

  // Close button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeChat);
  }

  // Send message handler
  async function sendMessage(text) {
    if (!text.trim()) return;

    // Check for API key
    if (!hasApiKey()) {
      showApiKeyModal();
      return;
    }

    // Hide suggestions after first user message
    if (suggestionsContainer) {
      suggestionsContainer.style.display = 'none';
    }

    // Add user message
    addMessage(messagesContainer, `<p>${escapeHtml(text)}</p>`, 'user');

    // Clear input
    if (input) input.value = '';

    // Show typing indicator
    showTypingIndicator(messagesContainer);

    try {
      const response = await askGemini(text);
      removeTypingIndicator();
      addMessage(messagesContainer, formatBotResponse(response), 'bot');
    } catch (error) {
      removeTypingIndicator();
      let errorMsg = error.message.includes('API key')
        ? 'Invalid API key. Please check your Gemini API key in settings.'
        : `Sorry, something went wrong: ${error.message}`;
      
      if (error.message.includes('quota') || error.message.includes('Limit') || error.message.includes('limit') || error.message.includes('exceeded')) {
        errorMsg = `⚠️ <strong>Gemini API Quota Exceeded</strong><br><br>
        Your Gemini API key has hit its free-tier rate limits. Please wait a moment and try again.<br><br>
        💡 <strong>Offline Mode is Active!</strong> You can still use the <strong><a href="#/planner">Plan Trip</a></strong> page which has an automatic offline database fallback to instantly generate itineraries without needing the API!`;
      }
      
      addMessage(messagesContainer, `<p class="chat-error">${errorMsg}</p>`, 'bot');
    }
  }

  // Send on button click
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      sendMessage(input?.value || '');
    });
  }

  // Send on Enter key
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
      }
    });
  }

  // Suggestion chip clicks
  if (suggestionsContainer) {
    suggestionsContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-suggestion');
      if (chip) {
        const prompt = chip.dataset.prompt;
        if (input) input.value = prompt;
        sendMessage(prompt);
      }
    });
  }
}

function showApiKeyModal() {
  // Remove existing modal if any
  const existing = document.getElementById('apikey-modal');
  if (existing) existing.remove();

  // Insert modal into body
  document.body.insertAdjacentHTML('beforeend', renderApiKeyModal());

  const modal = document.getElementById('apikey-modal');
  const closeBtn = document.getElementById('apikey-close');
  const cancelBtn = document.getElementById('apikey-cancel');
  const saveBtn = document.getElementById('apikey-save');
  const keyInput = document.getElementById('apikey-input');

  function closeModal() {
    if (modal) modal.remove();
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const key = keyInput?.value?.trim();
      if (!key) {
        keyInput.style.borderColor = '#d32f2f';
        keyInput.placeholder = 'Please enter a valid API key';
        return;
      }
      setApiKey(key);
      closeModal();

      // Show confirmation
      const toast = document.createElement('div');
      toast.style.cssText = `
        position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%);
        padding: 1rem 2rem; border-radius: 12px; color: #fff; font-weight: 500;
        z-index: 10000; background: #138808; box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      `;
      toast.textContent = '✅ API key saved! You can now chat with YatraAI.';
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    });
  }

  if (keyInput) {
    keyInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveBtn?.click();
      }
    });
    setTimeout(() => keyInput.focus(), 100);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
