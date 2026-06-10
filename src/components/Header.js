// Header component - renders navigation bar with Indian flag logo, nav links, and mobile menu

export function renderHeader(currentPath) {
  return `
    <header class="header" id="main-header">
      <div class="header-inner">
        <a href="#/" class="header-logo">
          <div class="flag-icon">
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
          <div class="logo-info" style="display: flex; flex-direction: column;">
            <span class="logo-text" style="line-height: 1.1;">YatraAI</span>
            <span class="logo-quote" style="font-size: 0.65rem; color: var(--text-muted); font-weight: 500; font-family: var(--font-heading); margin-top: 2px;">India's Tourism Treasures</span>
          </div>
        </a>
        <nav class="header-nav" id="main-nav">
          <a href="#/" class="nav-link ${currentPath === '/' ? 'active' : ''}">Home</a>
          <a href="#/explore" class="nav-link ${currentPath === '/explore' ? 'active' : ''}">Explore</a>
          <a href="#/planner" class="nav-link ${currentPath === '/planner' ? 'active' : ''}">Plan Trip</a>
        </nav>
        <div class="header-actions">
          <button class="btn btn-primary btn-sm" id="ai-chat-btn" aria-label="Open AI Chat">
            🤖 Ask AI
          </button>
          <button class="menu-toggle" id="menu-toggle" aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function initHeader() {
  const header = document.getElementById('main-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const aiChatBtn = document.getElementById('ai-chat-btn');

  // Add scrolled class when page is scrolled
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('mobile-open');
    });
  }

  // AI Chat button dispatches custom event
  if (aiChatBtn) {
    aiChatBtn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('toggle-chat'));
    });
  }
}
