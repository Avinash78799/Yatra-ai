import './styles/index.css';

import { YatraAmbientSynth } from './utils/audioSynth.js';
const ambientSynth = new YatraAmbientSynth();

// ── Page imports ───────────────────────────────────────────
import * as HomePage from './pages/HomePage.js';
import * as ExplorePage from './pages/ExplorePage.js';
import * as PlannerPage from './pages/PlannerPage.js';
import * as StatePage from './pages/StatePage.js';
import * as PlacePage from './pages/PlacePage.js';

// ── Component imports ──────────────────────────────────────
import { renderHeader, initHeader } from './components/Header.js';
import { renderFooter, initFooter } from './components/Footer.js';
import { renderChatFab, renderChatPanel, initChat } from './components/ChatAssistant.js';
import { renderSuggestFab, renderSuggestModal, initSuggestion } from './components/SuggestionForm.js';
import { initTiltCards } from './utils/effects3d.js';

// ── Route definitions ──────────────────────────────────────
const routes = [
  { path: '/', page: HomePage },
  { path: '/explore', page: ExplorePage },
  { path: '/planner', page: PlannerPage },
  { path: '/state/:stateId', page: StatePage },
  { path: '/place/:stateId/:placeId', page: PlacePage },
];

/**
 * Match the current hash against defined routes and extract params.
 */
function matchRoute(hash) {
  // Strip leading # and query string for matching
  let path = hash.replace(/^#/, '') || '/';
  const qIndex = path.indexOf('?');
  if (qIndex !== -1) path = path.substring(0, qIndex);

  for (const route of routes) {
    const routeParts = route.path.split('/').filter(Boolean);
    const pathParts = path.split('/').filter(Boolean);

    // Root path special case
    if (route.path === '/' && pathParts.length === 0) {
      return { page: route.page, params: {} };
    }

    if (routeParts.length !== pathParts.length) continue;

    const params = {};
    let match = true;

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(':')) {
        params[routeParts[i].slice(1)] = pathParts[i];
      } else if (routeParts[i] !== pathParts[i]) {
        match = false;
        break;
      }
    }

    if (match) {
      return { page: route.page, params };
    }
  }

  return null;
}

/**
 * Get the page title based on the matched route.
 */
function getPageTitle(matched) {
  if (!matched) return 'YatraAI — Discover India';
  const { page, params } = matched;
  if (page === HomePage) return 'YatraAI — AI-Powered India Tourism Guide';
  if (page === ExplorePage) return 'Explore India — YatraAI';
  if (page === PlannerPage) return 'AI Trip Planner — YatraAI';
  if (page === StatePage) {
    const name = params.stateId ? params.stateId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : '';
    return `${name} — YatraAI`;
  }
  if (page === PlacePage) {
    const name = params.placeId ? params.placeId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : '';
    return `${name} — YatraAI`;
  }
  return 'YatraAI — Discover India';
}

/**
 * Render the full application.
 */
function renderApp() {
  // Run active page cleanups before rendering new content
  if (window.activePageCleanup && Array.isArray(window.activePageCleanup)) {
    window.activePageCleanup.forEach(cb => {
      try { cb(); } catch (e) { console.error('Cleanup error:', e); }
    });
    window.activePageCleanup = [];
  } else {
    window.activePageCleanup = [];
  }

  const hash = window.location.hash || '#/';
  const matched = matchRoute(hash);

  // Get page content
  let pageContent;
  if (matched) {
    const { page, params } = matched;
    if (page === PlacePage) {
      pageContent = page.render(params.stateId, params.placeId);
    } else if (page === StatePage) {
      pageContent = page.render(params.stateId);
    } else {
      pageContent = page.render();
    }
  } else {
    pageContent = `
      <section class="section">
        <div class="container">
          <div class="empty-state">
            <div class="empty-state-emoji">🗺️</div>
            <h2>Page Not Found</h2>
            <p>The page you're looking for doesn't exist.</p>
            <a href="#/" class="btn btn-primary" style="margin-top: var(--space-lg)">← Go Home</a>
          </div>
        </div>
      </section>`;
  }

  // Assemble full app shell
  const app = document.getElementById('app');
  const currentPath = (hash.replace(/^#/, '') || '/').split('?')[0];
  app.innerHTML = `
    ${renderHeader(currentPath)}
    <main id="main-content">
      ${pageContent}
    </main>
    ${renderFooter()}

    <!-- Chat FAB & Panel -->
    ${renderChatFab()}
    ${renderChatPanel()}

    <!-- Suggestion FAB & Modal -->
    ${renderSuggestFab()}
    ${renderSuggestModal()}

    <!-- Toast Container -->
    <div class="toast-container" id="toast-container"></div>

    <!-- Ambient Soundscape Controller -->
    <button class="ambient-audio-toggle" id="ambient-audio-toggle" aria-label="Toggle Ambient Soundscape">
      <span class="audio-waves">
        <span class="wave-bar bar-1"></span>
        <span class="wave-bar bar-2"></span>
        <span class="wave-bar bar-3"></span>
        <span class="wave-bar bar-4"></span>
      </span>
      <span class="audio-label">Soundscape</span>
    </button>

    <!-- Scroll to Top -->
    <button class="scroll-top" id="scroll-top" aria-label="Scroll to top">↑</button>
  `;

  // ── Mount page-specific logic ────────────────────────────
  if (matched) {
    const { page, params } = matched;
    if (page === PlacePage) {
      page.mount(params.stateId, params.placeId);
    } else if (page === StatePage) {
      page.mount(params.stateId);
    } else {
      page.mount();
    }
  }

  // ── Init components ──────────────────────────────────────
  initHeader();
  initChat();
  initSuggestion();
  initFooter();
  initTiltCards();

  // ── Init Ambient Audio ──
  const audioToggle = document.getElementById('ambient-audio-toggle');
  if (audioToggle) {
    if (ambientSynth.isPlaying) {
      audioToggle.classList.add('active');
    } else {
      audioToggle.classList.remove('active');
    }

    audioToggle.addEventListener('click', () => {
      const active = ambientSynth.toggle();
      if (active) {
        audioToggle.classList.add('active');
        window.showToast('Ambient Sitar/Flute Soundscape Active 🎵', 'info');
      } else {
        audioToggle.classList.remove('active');
        window.showToast('Soundscape Muted 🔇', 'info');
      }
    });
  }

  // ── Scroll to top button ─────────────────────────────────
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleScrollTop, { passive: true });
    toggleScrollTop();

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Global scroll-reveal ─────────────────────────────────
  const revealEls = document.querySelectorAll('.scroll-reveal:not(.revealed)');
  if (revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    revealEls.forEach(el => observer.observe(el));
  }

  // ── Update page title ────────────────────────────────────
  document.title = getPageTitle(matched);

  // ── Scroll to top on navigation ──────────────────────────
  window.scrollTo(0, 0);
}

// ── Toast utility ──────────────────────────────────────────
window.showToast = function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger entrance animation
  requestAnimationFrame(() => toast.classList.add('toast-show'));

  // Auto-remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('toast-show');
    toast.classList.add('toast-hide');
    toast.addEventListener('transitionend', () => toast.remove());
    // Fallback removal
    setTimeout(() => toast.remove(), 500);
  }, 3000);
};

// ── Router event listeners ─────────────────────────────────
window.addEventListener('hashchange', () => {
  if (document.startViewTransition) {
    document.startViewTransition(() => renderApp());
  } else {
    renderApp();
  }
});

let effectsInitialized = false;

function initGlobalEffects() {
  if (effectsInitialized) return;
  effectsInitialized = true;

  // 1. Create Mesh Background
  const meshBg = document.createElement('div');
  meshBg.className = 'mesh-gradient-bg';
  meshBg.innerHTML = `
    <div class="mesh-glow-1"></div>
    <div class="mesh-glow-2"></div>
    <div class="mesh-glow-3"></div>
  `;
  document.body.appendChild(meshBg);

  // 2. Create Canvas Particles
  const canvas = document.createElement('canvas');
  canvas.id = 'bg-particles';
  document.body.appendChild(canvas);

  // 3. Create Cursor Glow
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  // 4. Create Map Cinematic transition overlay
  const overlay = document.createElement('div');
  overlay.id = 'map-transition-overlay';
  overlay.className = 'map-transition-overlay';
  document.body.appendChild(overlay);

  // --- Particle Animation Script ---
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };

  let soundPulseActive = false;
  ambientSynth.onActivity = () => {
    soundPulseActive = true;
    setTimeout(() => {
      soundPulseActive = false;
    }, 850);
  };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Create particles
  class Particle {
    constructor(type) {
      this.type = type || (Math.random() > 0.35 ? 'firefly' : 'butterfly');
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      
      if (this.type === 'firefly') {
        this.size = Math.random() * 1.8 + 1.2;
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * 0.2 - 0.1;
        this.baseOpacity = Math.random() * 0.2 + 0.1;
        this.opacity = this.baseOpacity;
        this.glowAngle = Math.random() * Math.PI;
        this.glowSpeed = Math.random() * 0.03 + 0.01;
        // Soft yellow-green or cyan firefly color
        this.color = Math.random() > 0.55 ? 'rgba(173, 255, 47, ' : 'rgba(0, 229, 255, ';
      } else {
        // Butterfly
        this.size = Math.random() * 2.5 + 4.5; // body length
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.baseOpacity = Math.random() * 0.25 + 0.25;
        this.opacity = this.baseOpacity;
        this.wingAngle = Math.random() * Math.PI;
        this.flapSpeed = Math.random() * 0.14 + 0.09;
        // Neon color palette
        const colors = [
          '#ff8000', // Saffron
          '#00e5ff', // Cyan
          '#ff007f'  // Pink
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.flutterTimer = Math.random() * 100;
      }
    }

    update() {
      let speedMult = soundPulseActive ? 4.5 : (ambientSynth.isPlaying ? 1.6 : 1.0);
      
      if (this.type === 'butterfly') {
        // Flutter erratically: slightly modify speed
        this.flutterTimer++;
        if (this.flutterTimer % 20 === 0) {
          this.speedX += (Math.random() * 0.24 - 0.12);
          this.speedY += (Math.random() * 0.24 - 0.12);
          
          // Clamp speeds
          this.speedX = Math.max(-0.5, Math.min(0.5, this.speedX));
          this.speedY = Math.max(-0.5, Math.min(0.5, this.speedY));
        }
        
        this.wingAngle += this.flapSpeed * (soundPulseActive ? 2.5 : 1.0);
      } else {
        // Firefly flicker
        this.glowAngle += this.glowSpeed;
        this.opacity = this.baseOpacity + Math.sin(this.glowAngle) * 0.08;
        this.opacity = Math.max(0.05, Math.min(0.45, this.opacity));
      }

      this.x += this.speedX * speedMult;
      this.y += this.speedY * speedMult;

      // Wrap around edges
      if (this.x < -20) this.x = canvas.width + 20;
      if (this.x > canvas.width + 20) this.x = -20;
      if (this.y < -20) this.y = canvas.height + 20;
      if (this.y > canvas.height + 20) this.y = -20;

      // Mouse interactive displacement
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.x += (dx / dist) * force * 1.8;
          this.y += (dy / dist) * force * 1.8;
          if (this.type === 'butterfly') {
            this.wingAngle += 0.25; // flap faster when fleeing
          }
        }
      }
    }

    draw() {
      if (this.type === 'firefly') {
        // Draw firefly: core + soft glow ring
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + `${this.opacity})`;
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = this.color + `${this.opacity * 0.3})`;
        ctx.fill();
      } else {
        // Draw butterfly: body + flapping wings
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Rotate body to face velocity direction
        const angle = Math.atan2(this.speedY, this.speedX);
        ctx.rotate(angle);
        
        const wingFlap = Math.abs(Math.sin(this.wingAngle)); // 0 to 1 flap
        
        // Draw wings (scaled horizontally by wingFlap)
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        
        // Top wings
        ctx.beginPath();
        ctx.ellipse(-2, -this.size * 0.7, this.size * 1.4 * wingFlap, this.size * 0.7, -Math.PI / 4, 0, Math.PI * 2);
        ctx.ellipse(-2, this.size * 0.7, this.size * 1.4 * wingFlap, this.size * 0.7, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();

        // Bottom wings
        ctx.beginPath();
        ctx.ellipse(-this.size * 0.6, -this.size * 0.5, this.size * 0.8 * wingFlap, this.size * 0.4, -Math.PI / 8, 0, Math.PI * 2);
        ctx.ellipse(-this.size * 0.6, this.size * 0.5, this.size * 0.8 * wingFlap, this.size * 0.4, Math.PI / 8, 0, Math.PI * 2);
        ctx.fill();

        // Draw body
        ctx.fillStyle = 'rgba(10, 15, 30, 0.9)';
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.ellipse(-this.size * 0.2, 0, this.size * 0.8, 1.2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
        ctx.globalAlpha = 1.0;
      }
    }
  }

  // Populate particles
  const particleCount = Math.min(35, Math.floor((canvas.width * canvas.height) / 45000));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(animate);
  }
  animate();

  // --- Mouse Cursor Glow Tracking & Event listeners ---
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (isTouchDevice) {
    glow.style.display = 'none';
  } else {
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      // Update cursor glow element coordinates (centered)
      glow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      glow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
      glow.style.opacity = '0';
      glow.style.transition = 'opacity 0.5s ease';
    });

    document.addEventListener('mouseenter', () => {
      glow.style.opacity = '1';
      glow.style.transition = 'none';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initGlobalEffects();
  renderApp();

  // Register PWA Service Worker (unregister on localhost to prevent caching development files)
  if ('serviceWorker' in navigator) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        for (const registration of registrations) {
          registration.unregister().then(() => {
            console.log('Unregistered development service worker to bypass caching');
          });
        }
      });
    } else {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(reg => console.log('Service Worker registered successfully:', reg.scope))
          .catch(err => console.log('Service Worker registration failed:', err));
      });
    }
  }
});
