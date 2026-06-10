import { states, placeTypes, getHiddenGems, getPlacesByType, searchDestinations } from '../data/destinations.js';
import { renderStateCard, renderPlaceCard } from '../components/Cards.js';

/**
 * Parse simple query-string params from the hash.
 * e.g. "#/explore?type=temple&gems=true"
 */
function getHashParams() {
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  if (qIndex === -1) return {};
  const params = {};
  const searchStr = hash.slice(qIndex + 1);
  searchStr.split('&').forEach(pair => {
    const [key, val] = pair.split('=');
    if (key) params[decodeURIComponent(key)] = decodeURIComponent(val || '');
  });
  return params;
}

function renderFilterChips(activeType) {
  return placeTypes.map(t => {
    const isActive = t.id === activeType ? 'active' : '';
    return `<button class="filter-chip ${isActive}" data-type="${t.id}">${t.emoji || ''} ${t.name}</button>`;
  }).join('');
}

function renderPlaceResults(places) {
  if (!places || places.length === 0) {
    return `
      <div class="empty-state">
        <div class="empty-state-emoji">🏜️</div>
        <h3>No destinations found</h3>
        <p>Try a different filter or browse all states below.</p>
      </div>`;
  }
  return `
    <div class="places-grid">
      ${places.map(({ place, state, stateId }) => renderPlaceCard(place, stateId || state?.id)).join('')}
    </div>`;
}

export function render() {
  const params = getHashParams();
  const activeType = params.type || 'all';
  const showGems = params.gems === 'true';
  const searchQuery = params.q || '';

  let contentHTML = '';

  if (searchQuery) {
    // Show search results
    const results = searchDestinations(searchQuery);
    const placeResults = results.filter(r => r.type === 'place').map(r => ({ place: r.place, stateId: r.stateId }));
    const stateResults = results.filter(r => r.type === 'state');

    contentHTML = `
      <div class="explore-results">
        <h3 class="results-title">Search results for "<em>${searchQuery}</em>"</h3>
        ${stateResults.length > 0 ? `
          <div class="results-section">
            <h4>States</h4>
            <div class="states-grid">
              ${stateResults.map(r => renderStateCard(r.state)).join('')}
            </div>
          </div>
        ` : ''}
        ${placeResults.length > 0 ? `
          <div class="results-section">
            <h4>Places</h4>
            ${renderPlaceResults(placeResults)}
          </div>
        ` : ''}
        ${results.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-emoji">🔍</div>
            <h3>No results found</h3>
            <p>Try a different search term</p>
          </div>
        ` : ''}
      </div>`;
  } else if (showGems) {
    // Show hidden gems
    const gems = getHiddenGems();
    contentHTML = `
      <div class="explore-results">
        <h3 class="results-title">💎 Hidden Gems of India <span class="results-count">(${gems.length} gems)</span></h3>
        ${renderPlaceResults(gems.map(g => ({ place: g.place, stateId: g.state.id })))}
      </div>`;
  } else if (activeType !== 'all') {
    // Show filtered by type
    const filtered = getPlacesByType(activeType);
    const typeInfo = placeTypes.find(t => t.id === activeType);
    contentHTML = `
      <div class="explore-results">
        <h3 class="results-title">${typeInfo?.emoji || ''} ${typeInfo?.name || activeType} <span class="results-count">(${filtered.length} places)</span></h3>
        ${renderPlaceResults(filtered.map(f => ({ place: f.place, stateId: f.state?.id || f.stateId })))}
      </div>`;
  } else {
    // Default: show all states
    contentHTML = `
      <div class="states-grid">
        ${states.map(s => renderStateCard(s)).join('')}
      </div>`;
  }

  return `
    <!-- ===== EXPLORE HERO ===== -->
    <section class="explore-hero">
      <div class="container">
        <span class="section-badge badge-primary">🗺️ Discover</span>
        <h1 class="explore-hero-title">Explore India</h1>
        <p class="explore-hero-subtitle">Browse through India's stunning states, filter by category, or discover hidden gems waiting to be explored.</p>
      </div>
    </section>

    <!-- ===== FILTERS ===== -->
    <section class="section explore-filters-section">
      <div class="container">
        <div class="explore-filters">
          <div class="filter-chips" id="filter-chips">
            ${renderFilterChips(activeType)}
          </div>
          <label class="gems-toggle" id="gems-toggle">
            <input type="checkbox" id="gems-checkbox" ${showGems ? 'checked' : ''} />
            <span class="gems-toggle-slider"></span>
            <span class="gems-toggle-label">💎 Hidden Gems Only</span>
          </label>
        </div>
      </div>
    </section>

    <!-- ===== RESULTS ===== -->
    <section class="section">
      <div class="container" id="explore-content">
        ${contentHTML}
      </div>
    </section>
  `;
}

export function mount() {
  // ── Filter chips ─────────────────────────────────────────
  const chipContainer = document.getElementById('filter-chips');
  if (chipContainer) {
    chipContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;

      const type = chip.dataset.type;
      const params = getHashParams();

      // Remove gems filter when switching types
      if (type === 'all') {
        window.location.hash = '/explore';
      } else {
        const gems = params.gems === 'true' ? '&gems=true' : '';
        window.location.hash = `/explore?type=${type}${gems}`;
      }
    });
  }

  // ── Hidden gems toggle ──────────────────────────────────
  const gemsCheckbox = document.getElementById('gems-checkbox');
  if (gemsCheckbox) {
    gemsCheckbox.addEventListener('change', () => {
      const params = getHashParams();
      if (gemsCheckbox.checked) {
        const type = params.type ? `&type=${params.type}` : '';
        window.location.hash = `/explore?gems=true${type}`;
      } else {
        const type = params.type ? `?type=${params.type}` : '';
        window.location.hash = `/explore${type}`;
      }
    });
  }

  // ── Scroll-reveal ────────────────────────────────────────
  const revealEls = document.querySelectorAll('.state-card, .place-card, .section-header');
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
