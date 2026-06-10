import { getStateById, getPlaceById } from '../data/destinations.js';
import { renderPlaceCard } from '../components/Cards.js';

export function render(stateId, placeId) {
  const state = getStateById(stateId);
  if (!state) {
    return renderError('State not found');
  }

  const place = getPlaceById(stateId, placeId);
  if (!place) {
    return renderError('Place not found');
  }

  // Related places from same state (exclude current)
  const relatedPlaces = state.places
    .filter(p => p.id !== place.id)
    .slice(0, 4);

  const ratingStars = place.rating
    ? '⭐'.repeat(Math.round(place.rating)) + ` <span class="rating-value">${place.rating}</span>`
    : '';

  return `
    <!-- ===== PLACE HERO ===== -->
    <section class="place-hero" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-surface) 100%)">
      <div class="container">
        <nav class="breadcrumb" aria-label="breadcrumb">
          <a href="#/">Home</a>
          <span class="breadcrumb-sep">›</span>
          <a href="#/explore">Explore</a>
          <span class="breadcrumb-sep">›</span>
          <a href="#/state/${state.id}">${state.name}</a>
          <span class="breadcrumb-sep">›</span>
          <span class="breadcrumb-current">${place.name}</span>
        </nav>

        <div class="place-hero-content">
          <div class="place-hero-badges">
            ${place.type ? `<span class="place-type-badge">${place.type}</span>` : ''}
            ${place.isHiddenGem ? '<span class="place-gem-badge">💎 Hidden Gem</span>' : ''}
          </div>
          <h1 class="place-hero-title">${place.emoji || '📍'} ${place.name}</h1>
          <p class="place-hero-location">📍 ${place.district ? place.district + ', ' : ''}${state.name}</p>
          ${ratingStars ? `<div class="place-hero-rating">${ratingStars}</div>` : ''}
        </div>
      </div>
    </section>

    <!-- ===== PLACE DETAIL ===== -->
    <section class="section">
      <div class="container">
        <div class="place-detail-grid">
          <!-- Main Column -->
          <div class="place-detail-main">
            <div class="detail-section">
              <h2>About ${place.name}</h2>
              <p class="place-description">${place.description || 'Discover the beauty and culture of this amazing destination in ' + state.name + '.'}</p>
            </div>

            <button class="btn btn-primary ask-ai-btn" id="ask-ai-btn" data-place="${place.name}" data-state="${state.name}">
              <span class="ask-ai-icon">🤖</span>
              Ask AI about ${place.name}
            </button>
          </div>

          <!-- Sidebar -->
          <aside class="place-detail-sidebar">
            <div class="info-box">
              <h3>Quick Info</h3>
              ${place.bestTime ? `
              <div class="info-row">
                <div class="info-icon">📅</div>
                <div class="info-content">
                  <h4>Best Time</h4>
                  <p>${place.bestTime}</p>
                </div>
              </div>` : ''}
              ${place.district ? `
              <div class="info-row">
                <div class="info-icon">📍</div>
                <div class="info-content">
                  <h4>District</h4>
                  <p>${place.district}</p>
                </div>
              </div>` : ''}
              ${place.type ? `
              <div class="info-row">
                <div class="info-icon">🏷️</div>
                <div class="info-content">
                  <h4>Type</h4>
                  <p>${place.type}</p>
                </div>
              </div>` : ''}
              ${place.rating ? `
              <div class="info-row">
                <div class="info-icon">⭐</div>
                <div class="info-content">
                  <h4>Rating</h4>
                  <p>${place.rating} / 5</p>
                </div>
              </div>` : ''}
            </div>

            <!-- Related places -->
            ${relatedPlaces.length > 0 ? `
            <div class="related-places">
              <h3>More in ${state.name}</h3>
              <div class="related-places-list">
                ${relatedPlaces.map(p => `
                  <a href="#/place/${state.id}/${p.id}" class="related-place-item">
                    <span class="related-place-emoji">${p.emoji || '📍'}</span>
                    <div class="related-place-info">
                      <strong>${p.name}</strong>
                      <small>${p.type || 'Destination'}</small>
                    </div>
                    <span class="related-place-arrow">→</span>
                  </a>
                `).join('')}
              </div>
            </div>` : ''}
          </aside>
        </div>
      </div>
    </section>

    <!-- ===== BACK LINK ===== -->
    <section class="section">
      <div class="container text-center">
        <a href="#/state/${state.id}" class="btn btn-outline">← Back to ${state.name}</a>
      </div>
    </section>
  `;
}

function renderError(message) {
  return `
    <section class="section">
      <div class="container">
        <div class="empty-state">
          <div class="empty-state-emoji">😕</div>
          <h2>${message}</h2>
          <p>The destination you're looking for doesn't exist or may have been removed.</p>
          <a href="#/explore" class="btn btn-primary" style="margin-top: var(--space-lg)">← Back to Explore</a>
        </div>
      </div>
    </section>`;
}

export function mount(stateId, placeId) {
  // ── Ask AI button ────────────────────────────────────────
  const askAiBtn = document.getElementById('ask-ai-btn');
  if (askAiBtn) {
    askAiBtn.addEventListener('click', () => {
      const placeName = askAiBtn.dataset.place;
      const stateName = askAiBtn.dataset.state;
      const question = `Tell me about ${placeName} in ${stateName}. What are the best things to see, local food to try, and tips for visiting?`;

      window.dispatchEvent(new CustomEvent('toggle-chat', {
        detail: { message: question }
      }));
    });
  }

  // ── Scroll-reveal ────────────────────────────────────────
  const revealEls = document.querySelectorAll('.place-about, .place-info-box, .related-places, .place-card');
  revealEls.forEach(el => el.classList.add('scroll-reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));
}
