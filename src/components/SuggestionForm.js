// SuggestionForm component - allows users to suggest hidden gem destinations
import { states } from '../data/destinations.js';

export function renderSuggestFab() {
  return `
    <button class="suggest-fab" id="suggest-fab" aria-label="Suggest a hidden gem">
      <span class="fab-icon">💎</span>
      <span class="fab-text">Know a Hidden Gem?</span>
    </button>
  `;
}

export function renderSuggestModal() {
  const stateOptions = states
    .map(s => `<option value="${s.id}">${s.name}</option>`)
    .join('');

  return `
    <div class="suggest-modal-overlay" id="suggest-modal">
      <div class="suggest-modal">
        <div class="suggest-modal-header">
          <h2>💎 Suggest a Hidden Gem</h2>
          <button class="modal-close" id="suggest-close" aria-label="Close modal">&times;</button>
        </div>
        <form id="suggest-form" class="suggest-form">
          <div class="suggest-modal-body">
            <div class="form-group">
              <label for="suggest-name">Place Name *</label>
              <input type="text" id="suggest-name" class="form-input" placeholder="Enter place name" required />
            </div>
            <div class="form-group">
              <label for="suggest-state">State *</label>
              <select id="suggest-state" class="form-select" required>
                <option value="">Select a state</option>
                ${stateOptions}
              </select>
            </div>
            <div class="form-group">
              <label for="suggest-district">District</label>
              <input type="text" id="suggest-district" class="form-input" placeholder="Enter district name" />
            </div>
            <div class="form-group">
              <label for="suggest-desc">Description *</label>
              <textarea id="suggest-desc" class="form-textarea" rows="4" placeholder="Tell us what makes this place special..." required></textarea>
            </div>
            <div class="form-group">
              <label for="suggest-author">Your Name</label>
              <input type="text" id="suggest-author" class="form-input" placeholder="Enter your name" />
            </div>
            <p class="form-note">📝 You can submit up to 2 suggestions. Thank you for helping fellow travelers!</p>
          </div>
          <div class="suggest-modal-footer">
            <button type="button" class="btn btn-outline" id="suggest-cancel">Cancel</button>
            <button type="submit" class="btn btn-secondary">Submit Suggestion</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function initSuggestion() {
  const fab = document.getElementById('suggest-fab');
  const modal = document.getElementById('suggest-modal');
  const closeBtn = document.getElementById('suggest-close');
  const cancelBtn = document.getElementById('suggest-cancel');
  const form = document.getElementById('suggest-form');

  if (!fab || !modal) return;

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Toggle modal on FAB click
  fab.addEventListener('click', openModal);

  // Close on close button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close on cancel button
  if (cancelBtn) {
    cancelBtn.addEventListener('click', closeModal);
  }

  // Close on overlay click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Handle form submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check suggestion count
      const count = parseInt(localStorage.getItem('yatraai_suggest_count') || '0', 10);
      if (count >= 2) {
        showToast('You have already submitted the maximum of 2 suggestions. Thank you! 🙏', 'warning');
        return;
      }

      // Gather form data
      const name = document.getElementById('suggest-name').value.trim();
      const state = document.getElementById('suggest-state').value;
      const district = document.getElementById('suggest-district').value.trim();
      const desc = document.getElementById('suggest-desc').value.trim();
      const author = document.getElementById('suggest-author').value.trim();

      // Validate required fields
      if (!name || !state || !desc) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      // Save suggestion to localStorage
      const suggestions = JSON.parse(localStorage.getItem('yatraai_suggestions') || '[]');
      suggestions.push({
        name,
        state,
        district,
        description: desc,
        author: author || 'Anonymous',
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('yatraai_suggestions', JSON.stringify(suggestions));

      // Increment counter
      localStorage.setItem('yatraai_suggest_count', String(count + 1));

      // Show success toast
      showToast(`Thank you for suggesting "${name}"! 💎 Our team will review it.`, 'success');

      // Reset form and close modal
      form.reset();
      closeModal();
    });
  }
}

function showToast(message, type = 'info') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    padding: 1rem 2rem;
    border-radius: 12px;
    color: #fff;
    font-weight: 500;
    z-index: 10000;
    animation: slideUp 0.3s ease;
    max-width: 90vw;
    text-align: center;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
    background: ${type === 'success' ? '#138808' : type === 'error' ? '#d32f2f' : type === 'warning' ? '#f57c00' : '#1976d2'};
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
