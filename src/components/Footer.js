// Footer component - site footer with links and branding

export function renderFooter() {
  return `
    <footer class="footer" style="position: relative; overflow: hidden; border-top: 1px solid var(--border-light); background: #03050a; padding-top: var(--space-3xl); margin-top: var(--space-4xl);">
      <div class="mesh-glow-2" style="position: absolute; bottom: -50px; left: -50px; width: 300px; height: 300px; opacity: 0.05; pointer-events: none;"></div>
      <div class="container">
        <div class="footer-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-2xl); margin-bottom: var(--space-3xl);">
          
          <div class="footer-brand" style="display: flex; flex-direction: column; gap: var(--space-md);">
            <a href="#/" class="footer-logo" style="display: flex; align-items: center; gap: var(--space-sm); text-decoration: none;">
              <div class="flag-icon" style="width: 34px; height: 34px; border-radius: 50%; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.1);">
                <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                  <rect y="0" width="40" height="13.3" fill="#FF671F"/>
                  <rect y="13.3" width="40" height="13.4" fill="#FFFFFF"/>
                  <rect y="26.7" width="40" height="13.3" fill="#046A38"/>
                  <g stroke="#06038D" stroke-width="0.3">
                    <circle cx="20" cy="20" r="4.8" fill="none" stroke-width="0.8"/>
                    <circle cx="20" cy="20" r="0.9" fill="#06038D"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(0 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(15 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(30 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(45 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(60 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(75 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(90 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(105 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(120 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(135 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(150 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(165 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(180 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(195 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(210 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(225 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(240 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(255 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(270 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(285 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(300 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(315 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(330 20 20)"/>
                    <line x1="20" y1="20" x2="20" y2="15.2" transform="rotate(345 20 20)"/>
                  </g>
                </svg>
              </div>
              <span class="logo-text" style="color: white; font-family: var(--font-heading); font-size: 1.4rem; font-weight: 800; background: linear-gradient(135deg, var(--flag-saffron), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">YatraAI</span>
            </a>
            <p class="footer-desc" style="font-size: 0.85rem; line-height: 1.6; color: var(--text-muted); max-width: 280px;">An immersive AI-powered travel tech guide to discover India's historical treasures, hidden gems, and custom day-by-day itineraries.</p>
          </div>
          
          <div class="footer-col">
            <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: white; margin-bottom: var(--space-md); text-transform: uppercase; letter-spacing: 0.05em;">AI Features</h4>
            <ul style="display: flex; flex-direction: column; gap: var(--space-sm); list-style: none; padding: 0;">
              <li><a href="#/planner" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">📅 Day Itinerary Planner</a></li>
              <li><a href="#/planner" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">💰 Budget Estimator</a></li>
              <li><a href="#/" onclick="window.dispatchEvent(new CustomEvent('toggle-chat', {detail: {message: 'Show me hidden gems in Goa'}}))" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">🤖 24/7 AI Guide Chat</a></li>
            </ul>
          </div>
          
          <div class="footer-col">
            <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: white; margin-bottom: var(--space-md); text-transform: uppercase; letter-spacing: 0.05em;">Popular States</h4>
            <ul style="display: flex; flex-direction: column; gap: var(--space-sm); list-style: none; padding: 0;">
              <li><a href="#/state/rajasthan" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">🏰 Rajasthan</a></li>
              <li><a href="#/state/kerala" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">🌴 Kerala</a></li>
              <li><a href="#/state/goa" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">🏖️ Goa</a></li>
              <li><a href="#/state/telangana" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">🏛️ Telangana</a></li>
            </ul>
          </div>


          <div class="footer-col">
            <h4 style="font-family: var(--font-heading); font-size: 0.95rem; font-weight: 700; color: white; margin-bottom: var(--space-md); text-transform: uppercase; letter-spacing: 0.05em;">Connect</h4>
            <ul style="display: flex; flex-direction: column; gap: var(--space-sm); list-style: none; padding: 0;">
              <li><a href="javascript:void(0)" id="footer-about-link" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">🌐 About Us</a></li>
              <li><a href="javascript:void(0)" id="footer-contact-link" style="color: var(--text-muted); font-size: 0.85rem; transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">📞 Contact Support</a></li>
              <li><span style="color: var(--text-muted); font-size: 0.95rem; display: flex; gap: 14px; margin-top: 4px;">
                <a href="https://x.com/yatra_ai" target="_blank" rel="noopener noreferrer" style="color: var(--text-muted); transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">𝕏</a>
                <a href="https://instagram.com/yatra_ai" target="_blank" rel="noopener noreferrer" style="color: var(--text-muted); transition: color var(--transition-fast);" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-muted)'">📸</a>
              </span></li>
              <li><span style="color: var(--text-muted); font-size: 0.76rem; display: block; margin-top: var(--space-xs); border-top: 1px dashed rgba(255, 255, 255, 0.1); padding-top: var(--space-xs); line-height: 1.4;">
                For any queries:<br/>
                <a href="mailto:yatraai89@gmail.com" style="color: var(--accent); text-decoration: none; font-weight: 500;" onmouseover="this.style.color='white'" onmouseout="this.style.color='var(--accent)'">yatraai89@gmail.com</a>
              </span></li>
            </ul>
          </div>
          
        </div>
        
        <div class="footer-bottom" style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: var(--space-lg); font-size: 0.8rem; color: var(--text-muted); flex-wrap: wrap; gap: var(--space-sm);">
          <p>© 2026 YatraAI. Built with ❤️ for Incredible India.</p>
          <div class="footer-tricolor" style="display: flex; height: 3px; width: 60px; border-radius: var(--radius-full); overflow: hidden;">
            <span style="flex: 1; background: #FF9933;"></span>
            <span style="flex: 1; background: #FFFFFF;"></span>
            <span style="flex: 1; background: #138808;"></span>
          </div>
        </div>
      </div>
    </footer>

    <!-- About Us Modal -->
    <div id="about-modal" class="api-key-modal" style="z-index: 10000;">
      <div class="api-key-card" style="max-width: 480px; text-align: left;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-light); padding-bottom: var(--space-md); margin-bottom: var(--space-md);">
          <h3 style="margin: 0; color: white; display: flex; align-items: center; gap: 8px;">🌐 About YatraAI</h3>
          <button id="close-about-btn" class="modal-close" style="background: transparent; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer;">&times;</button>
        </div>
        <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: var(--space-md);">
          YatraAI is a next-generation, immersive AI-powered travel companion designed to unveil the rich heritage, scenic wonders, and hidden gems of India. 
        </p>
        <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: var(--space-md);">
          By blending state-of-the-art AI intelligence with rich cultural datasets, we generate customized day-by-day itineraries, estimate local travel budgets, and provide a 24/7 interactive chat assistant to guide you through your voyages.
        </p>
        <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-light); padding: var(--space-md); border-radius: var(--radius-md); font-size: 0.8rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 6px;">
          <div><strong>Version:</strong> 1.1.0 (Cyber-Glass Edition)</div>
          <div><strong>Built for:</strong> Incredible India 🇮🇳</div>
          <div><strong>Mission:</strong> Demystifying travel tech, one destination at a time.</div>
        </div>
        <div style="margin-top: var(--space-lg); text-align: right;">
          <button id="about-confirm-btn" class="btn btn-primary" style="padding: 8px 20px; font-size: 0.85rem;">Let's Explore</button>
        </div>
      </div>
    </div>

    <!-- Contact Support Modal -->
    <div id="contact-modal" class="api-key-modal" style="z-index: 10000;">
      <div class="api-key-card" style="max-width: 480px; text-align: left;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-light); padding-bottom: var(--space-md); margin-bottom: var(--space-md);">
          <h3 style="margin: 0; color: white; display: flex; align-items: center; gap: 8px;">📞 Contact Support</h3>
          <button id="close-contact-btn" class="modal-close" style="background: transparent; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer;">&times;</button>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: var(--space-md); line-height: 1.5;">
          Have questions or suggestions? Reach out to us. Our team is here to assist!<br/>
          For any queries: <a href="mailto:yatraai89@gmail.com" style="color: var(--accent); text-decoration: none; font-weight: 600;">yatraai89@gmail.com</a>
        </p>
        
        <form id="contact-support-form" style="display: flex; flex-direction: column; gap: var(--space-md);">
          <div>
            <label style="display: block; font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px; font-weight: 600;">Your Name</label>
            <input type="text" required placeholder="Enter your name" style="width: 100%; padding: 10px 14px; background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-md); color: white; outline: none; font-size: 0.9rem; transition: border-color 0.3s;" />
          </div>
          <div>
            <label style="display: block; font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px; font-weight: 600;">Email Address</label>
            <input type="email" required placeholder="you@example.com" style="width: 100%; padding: 10px 14px; background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-md); color: white; outline: none; font-size: 0.9rem; transition: border-color 0.3s;" />
          </div>
          <div>
            <label style="display: block; font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px; font-weight: 600;">Message</label>
            <textarea required rows="3" placeholder="How can we help you?" style="width: 100%; padding: 10px 14px; background: rgba(0,0,0,0.2); border: 1px solid var(--border); border-radius: var(--radius-md); color: white; outline: none; font-size: 0.9rem; resize: none; transition: border-color 0.3s;"></textarea>
          </div>
          <div style="background: rgba(0, 229, 255, 0.05); border: 1px solid rgba(0, 229, 255, 0.15); padding: 8px 12px; border-radius: var(--radius-md); font-size: 0.75rem; color: var(--accent); text-align: center;">
            ⚡ Standard response time is under 12 hours.
          </div>
          <div style="display: flex; gap: var(--space-md); justify-content: flex-end; margin-top: var(--space-sm);">
            <button type="button" id="contact-cancel-btn" class="btn btn-outline" style="padding: 8px 16px; font-size: 0.85rem;">Cancel</button>
            <button type="submit" class="btn btn-primary" style="padding: 8px 24px; font-size: 0.85rem;">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function initFooter() {
  const aboutLink = document.getElementById('footer-about-link');
  const contactLink = document.getElementById('footer-contact-link');
  const aboutModal = document.getElementById('about-modal');
  const contactModal = document.getElementById('contact-modal');
  
  const closeAboutBtn = document.getElementById('close-about-btn');
  const aboutConfirmBtn = document.getElementById('about-confirm-btn');
  const closeContactBtn = document.getElementById('close-contact-btn');
  const contactCancelBtn = document.getElementById('contact-cancel-btn');
  
  const contactForm = document.getElementById('contact-support-form');

  if (!aboutLink || !contactLink || !aboutModal || !contactModal) return;

  function openAbout() {
    aboutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeAbout() {
    aboutModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openContact() {
    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeContact() {
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Event Listeners for Openers
  aboutLink.addEventListener('click', (e) => {
    e.preventDefault();
    openAbout();
  });

  contactLink.addEventListener('click', (e) => {
    e.preventDefault();
    openContact();
  });

  // Closers for About Modal
  if (closeAboutBtn) closeAboutBtn.addEventListener('click', closeAbout);
  if (aboutConfirmBtn) aboutConfirmBtn.addEventListener('click', closeAbout);
  aboutModal.addEventListener('click', (e) => {
    if (e.target === aboutModal) closeAbout();
  });

  // Closers for Contact Modal
  if (closeContactBtn) closeContactBtn.addEventListener('click', closeContact);
  if (contactCancelBtn) contactCancelBtn.addEventListener('click', closeContact);
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContact();
  });

  // Form submission for support form
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = contactForm.querySelector('input[type="text"]');
      const name = nameInput ? nameInput.value.trim() : 'Guest';
      
      // Show success toast
      showToast(`Thank you, ${name}! Your support message has been sent. ✉️`, 'success');
      
      // Reset and close
      contactForm.reset();
      closeContact();
    });
  }
}

function showToast(message, type = 'info') {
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

