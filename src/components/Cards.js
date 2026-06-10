// Card components - state cards, place cards, and category cards

function getCategoryBg(typeId) {
  const backgrounds = {
    'heritage': 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    'nature': 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    'beach': 'linear-gradient(135deg, #e0f7fa, #b2ebf2)',
    'mountain': 'linear-gradient(135deg, #e8eaf6, #c5cae9)',
    'spiritual': 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
    'adventure': 'linear-gradient(135deg, #fff8e1, #ffecb3)',
    'wildlife': 'linear-gradient(135deg, #f1f8e9, #dcedc8)',
    'city': 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
    'hill-station': 'linear-gradient(135deg, #e0f2f1, #b2dfdb)',
    'desert': 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    'lake': 'linear-gradient(135deg, #e1f5fe, #b3e5fc)',
    'waterfall': 'linear-gradient(135deg, #e0f7fa, #80deea)',
    'temple': 'linear-gradient(135deg, #fff3e0, #ffcc80)',
    'palace': 'linear-gradient(135deg, #f3e5f5, #ce93d8)',
    'fort': 'linear-gradient(135deg, #efebe9, #d7ccc8)',
    'backwater': 'linear-gradient(135deg, #e0f2f1, #80cbc4)',
  };
  return backgrounds[typeId] || 'linear-gradient(135deg, #f5f5f5, #e0e0e0)';
}

export function renderStateCard(state) {
  return `
    <a href="#/state/${state.id}" class="state-card" data-state="${state.id}">
      <div class="state-card-image">
        <div class="gradient-bg" style="background: ${state.gradient}">
          <span class="state-emoji">${state.emoji}</span>
        </div>
        <span class="state-places-count">${state.places.length} places</span>
      </div>
      <div class="state-card-body">
        <h3>${state.name}</h3>
        <p class="state-tagline">${state.tagline}</p>
        <p class="state-desc">${state.description}</p>
        <div class="state-tags">
          ${state.places.slice(0, 3).map(p => `<span class="tag">${p.name}</span>`).join('')}
        </div>
      </div>
    </a>
  `;
}

export function renderPlaceCard(place, stateId) {
  return `
    <a href="#/place/${stateId}/${place.id}" class="place-card" data-place="${place.id}">
      <div class="place-card-image">
        <div class="gradient-bg" style="background: ${place.gradient}">
          <span class="place-emoji">${place.emoji}</span>
        </div>
        ${place.isHiddenGem ? '<span class="badge badge-gem gem-badge">💎 Hidden Gem</span>' : ''}
        <span class="badge badge-primary type-badge">${place.type}</span>
        <span class="rating-badge">⭐ ${place.rating}</span>
      </div>
      <div class="place-card-body">
        <h3>${place.name}</h3>
        <p class="place-location">📍 ${place.district}</p>
        <p class="place-desc">${place.description}</p>
        <div class="place-meta">
          <span>🗓️ ${place.bestTime}</span>
          <span class="btn-ghost btn-sm">Explore →</span>
        </div>
      </div>
    </a>
  `;
}

export function renderCategoryCard(category) {
  return `
    <a href="#/explore?type=${category.id}" class="category-card" data-category="${category.id}">
      <div class="cat-icon" style="background: ${getCategoryBg(category.id)}">${category.emoji}</div>
      <span class="cat-name">${category.name}</span>
    </a>
  `;
}
