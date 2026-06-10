import { getStateById } from '../data/destinations.js';
import { renderPlaceCard } from '../components/Cards.js';
import { getWeatherForState } from '../services/weather.js';
import { initTiltCards } from '../utils/effects3d.js';

function render3DWeatherIcon(status) {
  if (status === 'sunny') {
    return `
      <div class="weather-3d-scene">
        <div class="weather-sun">
          <div class="sun-core"></div>
          <div class="sun-rays">
            <span style="--i:1"></span>
            <span style="--i:2"></span>
            <span style="--i:3"></span>
            <span style="--i:4"></span>
            <span style="--i:5"></span>
            <span style="--i:6"></span>
            <span style="--i:7"></span>
            <span style="--i:8"></span>
          </div>
        </div>
      </div>
    `;
  } else if (status === 'rainy') {
    return `
      <div class="weather-3d-scene">
        <div class="weather-cloud-rain">
          <div class="cloud-body"></div>
          <div class="rain-particles">
            <span style="--i:1; --delay: 0.1s; --left: 15%"></span>
            <span style="--i:2; --delay: 0.5s; --left: 35%"></span>
            <span style="--i:3; --delay: 0.3s; --left: 55%"></span>
            <span style="--i:4; --delay: 0.7s; --left: 75%"></span>
            <span style="--i:5; --delay: 0.2s; --left: 45%"></span>
          </div>
        </div>
      </div>
    `;
  } else if (status === 'snowy') {
    return `
      <div class="weather-3d-scene">
        <div class="weather-cloud-snow">
          <div class="cloud-body frosty"></div>
          <div class="snowflakes">
            <span style="--i:1; --delay: 0.2s; --left: 15%">❄</span>
            <span style="--i:2; --delay: 0.6s; --left: 45%">❄</span>
            <span style="--i:3; --delay: 0.1s; --left: 75%">❄</span>
            <span style="--i:4; --delay: 0.4s; --left: 30%">❄</span>
            <span style="--i:5; --delay: 0.8s; --left: 60%">❄</span>
          </div>
        </div>
      </div>
    `;
  } else {
    return `
      <div class="weather-3d-scene">
        <div class="weather-clouds">
          <div class="cloud-back"></div>
          <div class="cloud-front"></div>
        </div>
      </div>
    `;
  }
}

// Curated metadata for major states to populate slide content.
const stateMetadata = {
  'telangana': {
    culture: "Telangana's culture is a rich blend of Persian and South Indian traditions, reflecting its history under the Qutb Shahis and Nizams. It is celebrated for its exquisite Bidriware (silver inlay on black metal), Cheriyal scroll paintings, and folk arts like Oggu Katha. The state is also home to centuries-old Kuchipudi classical dance schools.",
    food: [
      { name: "Hyderabadi Biryani", desc: "A slow-cooked aromatic basmati rice dish prepared with marinated meat, saffron, and complex spices.", emoji: "🍛" },
      { name: "Sarva Pindi", desc: "A savory pancake made of rice flour, chana dal, peanuts, and green chilies.", emoji: "🫓" },
      { name: "Qubani ka Meetha", desc: "An apricot dessert cooked into a sweet compote, served with fresh cream.", emoji: "🍨" }
    ],
    festivals: [
      { name: "Bonalu", desc: "A colorful Thanksgiving festival dedicated to Goddess Mahakali with women carrying decorated brass pots.", emoji: "🏺" },
      { name: "Bathukamma", desc: "A floral festival celebrated by women arranging seasonal flowers in concentric mounds.", emoji: "🌸" }
    ],
    guide: {
      transit: "Rajiv Gandhi International Airport (HYD) in Hyderabad is a major hub. Hyderabad, Warangal, and Secunderabad have excellent rail connections.",
      budget: "Mid-Range: Approx. ₹3,500 - ₹6,000 per day.",
      duration: "4 - 5 Days is ideal to explore Hyderabad monuments and Warangal Forts.",
      packing: "Light breathable cotton clothing, sunscreen, and walking shoes for ruins."
    }
  },
  'kerala': {
    culture: "Kerala is known for its classical Kathakali dance-drama with elaborate makeup, Mohiniyattam dance, and Kalaripayattu—one of the oldest martial arts in the world. It is also famous for Aranmula metal mirrors, coir handicrafts, and snake boat races.",
    food: [
      { name: "Kerala Sadya", desc: "A grand vegetarian feast served on a banana leaf featuring over 24 traditional dishes.", emoji: "🍃" },
      { name: "Karimeen Pollichathu", desc: "Pearl spot fish marinated in aromatic spices and slow-roasted inside a banana leaf.", emoji: "🐟" },
      { name: "Puttu and Kadala Curry", desc: "Steamed cylinders of ground rice and grated coconut served with a spicy black chickpeas curry.", emoji: "🍛" }
    ],
    festivals: [
      { name: "Onam", desc: "The official state festival celebrating harvest and the homecoming of King Mahabali, featuring massive floral carpets.", emoji: "🌾" },
      { name: "Thrissur Pooram", desc: "The most spectacular temple festival, famous for its grand procession of decorated elephants and drumming.", emoji: "🐘" }
    ],
    guide: {
      transit: "Four international airports: Kochi (COK), Trivandrum (TRV), Kozhikode (CCJ), and Kannur (CNN). Strong train network.",
      budget: "Mid-Range to Luxury: Approx. ₹4,000 - ₹8,000 per day.",
      duration: "6 - 7 Days to experience backwaters, hill stations (Munnar), and beaches.",
      packing: "Umbrella/raincoat, mosquito repellent, light cotton clothes."
    }
  },
  'goa': {
    culture: "Goan culture is a unique blend of Indian and Portuguese history. It is characterized by colonial-era Latin style homes, manddo folk music, local feni distilleries, and a relaxed, welcoming lifestyle (known as 'Susegad').",
    food: [
      { name: "Fish Curry Rice", desc: "A staple Goan dish prepared with fresh catch, grated coconut, sour kokum, and spices.", emoji: "🐟" },
      { name: "Goan Vindaloo", desc: "A spicy, tangy curry flavored with vinegar, garlic, and red chilies, with Portuguese heritage.", emoji: "🍲" },
      { name: "Bebinca", desc: "A traditional multi-layered Goan dessert made of coconut milk, ghee, and egg yolk.", emoji: "🍰" }
    ],
    festivals: [
      { name: "Shigmo", desc: "The Goan version of Holi, celebrated with street parades, folk dances, and floats representing mythology.", emoji: "🎭" },
      { name: "Goa Carnival", desc: "A colorful, vibrant street festival introduced by the Portuguese, full of floats, music, and masquerade balls.", emoji: "🎭" }
    ],
    guide: {
      transit: "Airports: Dabolim (GOI) and Mopa (GOX). Scooter rentals are highly popular for exploring coastal lanes.",
      budget: "Mid-Range: Approx. ₹3,500 - ₹7,000 per day.",
      duration: "3 - 5 Days to explore North Goa beaches and Old Goa churches.",
      packing: "Beachwear, sunglasses, sunscreen, sandals, and light cotton shirts."
    }
  },
  'rajasthan': {
    culture: "Rajasthan, the 'Land of Kings', is home to magnificent forts and palaces. Its culture is rich in Ghoomar dance, puppet shows (Kathputli), colorful block-printed textiles, and beautiful blue pottery from Jaipur.",
    food: [
      { name: "Dal Baati Churma", desc: "A signature dish featuring hard wheat rolls (Baati), mixed lentils (Dal), and sweet crumbled wheat.", emoji: "🫓" },
      { name: "Laal Maas", desc: "A fiery mutton curry cooked with local Mathania red chilies and yogurt.", emoji: "🌶️" },
      { name: "Gatte ki Sabzi", desc: "Gram flour dumplings cooked in a rich, tangy yogurt-based gravy.", emoji: "🍛" }
    ],
    festivals: [
      { name: "Pushkar Camel Fair", desc: "A massive, world-famous animal trade fair full of cultural competitions, musicians, and camel races.", emoji: "🐪" },
      { name: "Desert Festival Jaisalmer", desc: "A colorful festival held in Jaisalmer dunes celebrating folklore, camel sports, and Rajasthani arts.", emoji: "🏜️" }
    ],
    guide: {
      transit: "Airports in Jaipur, Udaipur, and Jodhpur. Excellent rail connectivity across all cities.",
      budget: "Budget to Luxury: Approx. ₹3,000 - ₹9,000 per day.",
      duration: "6 - 8 Days to cover Jaipur, Jodhpur, Udaipur, and Jaisalmer.",
      packing: "Warm jacket (desert nights are cold), sun hats, loose cotton wear."
    }
  }
};

function getExtendedMetadata(state) {
  if (stateMetadata[state.id]) {
    return stateMetadata[state.id];
  }
  
  // Dynamic fallback generator for other states
  return {
    culture: `${state.name} has a rich cultural heritage shaped by its unique history. Local communities preserve traditional folk arts, classical music, and local handicrafts that have been passed down through generations.`,
    food: [
      { name: `Traditional Curry of ${state.name}`, desc: "Prepared with locally sourced spices and seasonal produce matching the regional palate.", emoji: "🍛" },
      { name: "Local Flatbread / Rice specialties", desc: "A staple carb prepared fresh to accompany main course gravies.", emoji: "🌾" },
      { name: "Signature Sweet Treat", desc: "A popular dessert made with milk, sugar, and local nuts for festive occasions.", emoji: "🍨" }
    ],
    festivals: [
      { name: `State Harvest Festival`, desc: "A grand seasonal celebration marked by local dance, music, and community feasts.", emoji: "🌾" },
      { name: "Cultural Fair & Parades", desc: "A vibrant festival highlighting local folklore, temple processions, and handicrafts.", emoji: "🎭" }
    ],
    guide: {
      transit: `State capitals and major hubs have airports or direct rail links connected to major metro networks. Local transport is easily hired.`,
      budget: "Mid-Range: Approx. ₹3,500 - ₹5,500 per day.",
      duration: "4 - 5 Days is highly recommended to explore the major attractions.",
      packing: "Comfortable breathable clothing, active walking shoes, and weather-appropriate gear."
    }
  };
}

export function render(stateId) {
  const state = getStateById(stateId);

  if (!state) {
    return `
      <section class="section">
        <div class="container">
          <div class="empty-state">
            <div class="empty-state-emoji">😕</div>
            <h2>State Not Found</h2>
            <p>The state you're looking for doesn't exist or may have been removed.</p>
            <a href="#/" class="btn btn-primary" style="margin-top: var(--space-lg)">← Back to Home</a>
          </div>
        </div>
      </section>`;
  }

  const meta = getExtendedMetadata(state);
  const weather = getWeatherForState(state.id, state.name);
  const popularPlaces = state.places.filter(p => !p.isHiddenGem);
  const hiddenGems = state.places.filter(p => p.isHiddenGem);

  // Render HTML structure for the horizontal journey
  return `
    <div class="slides-container-wrapper theme-${state.id}">
      <div class="mesh-glow-3" style="position: absolute; top: 10%; right: 10%; width: 40vw; height: 40vh; opacity: 0.04;"></div>
      
      <!-- Slide Progress Timeline Nav -->
      <div class="slides-timeline" id="slides-timeline">
        <div class="timeline-line"></div>
        <div class="timeline-line-active" id="timeline-active-line"></div>
        <button class="timeline-node active" data-slide="0"><span class="node-dot"></span><span class="node-label">Overview</span></button>
        <button class="timeline-node" data-slide="1"><span class="node-dot"></span><span class="node-label">Destinations</span></button>
        <button class="timeline-node" data-slide="2"><span class="node-dot"></span><span class="node-label">Culture</span></button>
        <button class="timeline-node" data-slide="3"><span class="node-dot"></span><span class="node-label">Food</span></button>
        <button class="timeline-node" data-slide="4"><span class="node-dot"></span><span class="node-label">Festivals</span></button>
        <button class="timeline-node" data-slide="5"><span class="node-dot"></span><span class="node-label">Travel Guide</span></button>
        <button class="timeline-node" data-slide="6"><span class="node-dot"></span><span class="node-label">AI Planner</span></button>
      </div>

      <!-- Slides Viewport -->
      <div class="slides-viewport">
        <div class="slides-track" id="slides-track">
          
          <!-- Slide 1: Overview -->
          <div class="journey-slide active" id="slide-0">
            <div class="slide-grid-2">
              <div class="slide-content-left">
                <span style="font-size: 3.5rem; margin-bottom: var(--space-xs); display: block;">${state.emoji || '📍'}</span>
                <h1 style="font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; color: white; margin-bottom: var(--space-xs);">${state.name}</h1>
                <p style="font-size: 1.1rem; color: var(--accent); font-family: var(--font-heading); font-weight: 600; margin-bottom: var(--space-md);">${state.tagline || 'Explore India\'s beauty'}</p>
                <p style="color: var(--text-secondary); line-height: 1.7; max-width: 480px; font-size: 0.95rem;">${state.description}</p>
              </div>
              <div class="slide-content-right">
                <div class="glass-panel" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); max-width: 420px; margin: 0 auto; background: rgba(13, 20, 38, 0.55);">
                  <div class="state-info-card" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-light); padding: var(--space-md); border-radius: var(--radius-md); text-align: center;">
                    <span style="font-size: 1.25rem;">🏛️</span>
                    <h5 style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; margin: 4px 0 2px 0;">Capital</h5>
                    <p style="font-size: 0.88rem; font-weight: 700; color: white; margin: 0;">${state.capital || '—'}</p>
                  </div>
                  <div class="state-info-card" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-light); padding: var(--space-md); border-radius: var(--radius-md); text-align: center;">
                    <span style="font-size: 1.25rem;">📅</span>
                    <h5 style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; margin: 4px 0 2px 0;">Best Time</h5>
                    <p style="font-size: 0.85rem; font-weight: 700; color: white; margin: 0; line-height: 1.2;">${state.bestTime || '—'}</p>
                  </div>
                  <div class="state-info-card" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-light); padding: var(--space-md); border-radius: var(--radius-md); text-align: center;">
                    <span style="font-size: 1.25rem;">🗣️</span>
                    <h5 style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; margin: 4px 0 2px 0;">Language</h5>
                    <p style="font-size: 0.88rem; font-weight: 700; color: white; margin: 0;">${state.language || '—'}</p>
                  </div>
                  <div class="state-info-card" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-light); padding: var(--space-md); border-radius: var(--radius-md); text-align: center;">
                    <span style="font-size: 1.25rem;">📌</span>
                    <h5 style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; margin: 4px 0 2px 0;">Places</h5>
                    <p style="font-size: 0.88rem; font-weight: 700; color: white; margin: 0;">${state.places.length} Spots</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Slide 2: Destinations -->
          <div class="journey-slide" id="slide-1">
            <div style="width: 100%; max-width: var(--container-max); margin: 0 auto;">
              <h2 style="font-size: 1.4rem; color: white; text-align: center; margin-bottom: var(--space-lg); display: flex; align-items: center; justify-content: center; gap: 8px;">
                ✨ Destinations in ${state.name}
              </h2>
              <div class="places-grid" style="max-height: 52vh; overflow-y: auto; padding: 10px; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-md); scrollbar-width: none;">
                ${state.places.map(p => renderPlaceCard(p, state.id)).join('')}
              </div>
            </div>
          </div>

          <!-- Slide 3: Culture -->
          <div class="journey-slide" id="slide-2">
            <div class="slide-grid-2">
              <div class="slide-content-left">
                <span style="font-size: 3rem; margin-bottom: var(--space-xs); display: block;">🎭</span>
                <h2 style="font-size: 1.6rem; color: white; margin-bottom: var(--space-sm);">Culture &amp; Heritage</h2>
                <p style="color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; max-width: 460px;">${meta.culture}</p>
              </div>
              <div class="slide-content-right">
                <div class="glass-panel" style="max-width: 400px; margin: 0 auto; background: rgba(13, 20, 38, 0.55); border-left: 4px solid var(--accent);">
                  <h4 style="font-size: 0.95rem; color: white; margin-bottom: var(--space-sm); font-family: var(--font-heading); text-transform: uppercase;">Traditional Elements</h4>
                  <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: var(--space-xs);">
                    <li style="color: var(--text-secondary); font-size: 0.88rem; display: flex; align-items: center; gap: 8px;">🎨 Craft & Arts</li>
                    <li style="color: var(--text-secondary); font-size: 0.88rem; display: flex; align-items: center; gap: 8px;">🎶 Classical Music & Folk Lore</li>
                    <li style="color: var(--text-secondary); font-size: 0.88rem; display: flex; align-items: center; gap: 8px;">👗 Handloom & Textiles heritage</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- Slide 4: Food -->
          <div class="journey-slide" id="slide-3">
            <div class="slide-grid-2">
              <div class="slide-content-left">
                <span style="font-size: 3rem; margin-bottom: var(--space-xs); display: block;">🍛</span>
                <h2 style="font-size: 1.6rem; color: white; margin-bottom: var(--space-sm);">Culinary Delights</h2>
                <p style="color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; max-width: 460px;">
                  Savor the authentic spices and flavors of ${state.name}. The regional cuisine is crafted using traditional cooking techniques and fresh ingredients grown in local orchards and farms.
                </p>
              </div>
              <div class="slide-content-right" style="display: flex; flex-direction: column; gap: var(--space-sm); width: 100%; max-width: 400px; margin: 0 auto;">
                ${meta.food.map(f => `
                  <div class="glass-panel" style="padding: var(--space-md); display: flex; align-items: center; gap: var(--space-md); background: rgba(13, 20, 38, 0.55);">
                    <span style="font-size: 1.8rem; flex-shrink:0;">${f.emoji}</span>
                    <div>
                      <h4 style="font-size: 0.88rem; color: white; margin: 0; font-weight: 700;">${f.name}</h4>
                      <p style="font-size: 0.78rem; color: var(--text-muted); margin: 2px 0 0 0; line-height: 1.4;">${f.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Slide 5: Festivals -->
          <div class="journey-slide" id="slide-4">
            <div class="slide-grid-2">
              <div class="slide-content-left">
                <span style="font-size: 3rem; margin-bottom: var(--space-xs); display: block;">🌸</span>
                <h2 style="font-size: 1.6rem; color: white; margin-bottom: var(--space-sm);">Festivals &amp; Traditions</h2>
                <p style="color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; max-width: 460px;">
                  Experience the colors, drum rhythms, and community unity during local celebrations. These festivals reflect historical legends and natural cycles.
                </p>
              </div>
              <div class="slide-content-right" style="display: flex; flex-direction: column; gap: var(--space-sm); width: 100%; max-width: 400px; margin: 0 auto;">
                ${meta.festivals.map(fest => `
                  <div class="glass-panel" style="padding: var(--space-md); border-radius: var(--radius-md); background: rgba(13, 20, 38, 0.55); border-left: 3px solid var(--primary);">
                    <h4 style="font-size: 0.88rem; color: white; margin: 0; display: flex; align-items: center; gap: var(--space-xs);">
                      <span>${fest.emoji}</span> <strong>${fest.name}</strong>
                    </h4>
                    <p style="font-size: 0.78rem; color: var(--text-muted); margin: 6px 0 0 0; line-height: 1.4;">${fest.desc}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Slide 6: Travel Guide -->
          <div class="journey-slide" id="slide-5">
            <div style="width: 100%; max-width: var(--container-max); margin: 0 auto; padding: 0 var(--space-md);">
              <h2 style="font-size: 1.5rem; color: white; text-align: center; margin-bottom: var(--space-lg); display: flex; align-items: center; justify-content: center; gap: 8px;">
                🧭 Travel Planner Guide
              </h2>
              <div class="guide-layout-grid">
                <!-- Left: 2x2 grid guide cards -->
                <div class="guide-cards-grid">
                  <div class="glass-panel tilt-card" style="background: rgba(13, 20, 38, 0.55); padding: var(--space-lg); border-radius: var(--radius-md);">
                    <span style="font-size: 1.5rem;">✈️</span>
                    <h4 style="font-size: 0.85rem; color: white; margin: var(--space-sm) 0 4px 0; text-transform: uppercase;">Transit &amp; Cabs</h4>
                    <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; margin: 0;">${meta.guide.transit}</p>
                  </div>
                  <div class="glass-panel tilt-card" style="background: rgba(13, 20, 38, 0.55); padding: var(--space-lg); border-radius: var(--radius-md);">
                    <span style="font-size: 1.5rem;">💳</span>
                    <h4 style="font-size: 0.85rem; color: white; margin: var(--space-sm) 0 4px 0; text-transform: uppercase;">Daily Budget</h4>
                    <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; margin: 0;">${meta.guide.budget}</p>
                  </div>
                  <div class="glass-panel tilt-card" style="background: rgba(13, 20, 38, 0.55); padding: var(--space-lg); border-radius: var(--radius-md);">
                    <span style="font-size: 1.5rem;">📅</span>
                    <h4 style="font-size: 0.85rem; color: white; margin: var(--space-sm) 0 4px 0; text-transform: uppercase;">Ideal Duration</h4>
                    <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; margin: 0;">${meta.guide.duration}</p>
                  </div>
                  <div class="glass-panel tilt-card" style="background: rgba(13, 20, 38, 0.55); padding: var(--space-lg); border-radius: var(--radius-md);">
                    <span style="font-size: 1.5rem;">🧳</span>
                    <h4 style="font-size: 0.85rem; color: white; margin: var(--space-sm) 0 4px 0; text-transform: uppercase;">Packing list</h4>
                    <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; margin: 0;">${meta.guide.packing}</p>
                  </div>
                </div>
                
                <!-- Right: 3D Weather Forecast Widget -->
                <div class="glass-panel weather-widget-container" style="background: rgba(13, 20, 38, 0.65); border: 1px solid rgba(0, 229, 255, 0.2); border-radius: var(--radius-lg); padding: var(--space-xl); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; position: relative; overflow: hidden; box-shadow: var(--shadow-lg), 0 0 20px rgba(0,229,255,0.05);">
                  <div class="weather-glass-header" style="position: absolute; top: var(--space-md); left: var(--space-md); right: var(--space-md); display: flex; justify-content: space-between; align-items: center; width: calc(100% - 2 * var(--space-md)); z-index: 2;">
                    <span style="font-size: 0.75rem; color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">${weather.month} Forecast</span>
                    <span class="weather-temp-badge" style="background: rgba(0, 229, 255, 0.1); border: 1px solid rgba(0, 229, 255, 0.2); color: var(--accent); padding: 2px 8px; border-radius: 20px; font-size: 0.75rem; font-weight: 700;">${weather.temp}</span>
                  </div>
                  
                  <div class="weather-icon-3d-wrapper" style="margin: var(--space-xl) 0 var(--space-md) 0; height: 120px; display: flex; align-items: center; justify-content: center; transform-style: preserve-3d; transition: transform 0.5s ease;">
                    ${render3DWeatherIcon(weather.status)}
                  </div>
                  
                  <div class="weather-info-3d" style="transform-style: preserve-3d; z-index: 2;">
                    <h3 style="color: white; font-size: 1.25rem; font-weight: 800; margin: 0 0 4px 0;">${weather.label}</h3>
                    <p style="color: var(--text-muted); font-size: 0.78rem; line-height: 1.4; max-width: 240px; margin: 0 0 var(--space-md) 0;">${weather.desc}</p>
                    <div class="weather-tips-box" style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.05); border-radius: var(--radius-sm); padding: var(--space-sm) var(--space-md); text-align: left; font-size: 0.72rem; color: var(--text-secondary); max-width: 280px; margin: 0 auto; transform: translateZ(10px);">
                      ${weather.tips}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Slide 7: AI Planner -->
          <div class="journey-slide" id="slide-6">
            <div style="width: 100%; max-width: 500px; margin: 0 auto; text-align: center; position: relative;">
              <!-- Pulsating Orb backdrop -->
              <div class="ai-orb-container" style="position: absolute; inset: 0; transform: scale(1.3); z-index: -1;">
                <div class="ai-orb" style="width: 160px; height: 160px;"></div>
              </div>
              
              <div class="glass-panel" style="background: rgba(13, 20, 38, 0.65); padding: var(--space-2xl); border-radius: var(--radius-xl); box-shadow: var(--shadow-xl), 0 0 30px rgba(0,229,255,0.15);">
                <span style="font-size: 3.5rem; display: block; margin-bottom: var(--space-md);">🤖</span>
                <h2 style="font-size: 1.5rem; color: white; margin-bottom: var(--space-sm);">AI Trip Planner</h2>
                <p style="color: var(--text-secondary); line-height: 1.6; font-size: 0.9rem; margin-bottom: var(--space-xl);">
                  Let YatraAI design a personalized day-by-day itinerary for your trip to <strong>${state.name}</strong> based on your duration and budget tiers.
                </p>
                <button class="btn btn-primary btn-lg" id="btn-prefill-planner" style="width: 100%;">
                  ✨ Build ${state.name} Itinerary
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <!-- Arrow Navigation Buttons -->
      <button class="slide-nav-btn prev-btn" id="slide-prev-btn" aria-label="Previous Slide">←</button>
      <button class="slide-nav-btn next-btn" id="slide-next-btn" aria-label="Next Slide">→</button>
    </div>
  `;
}

export function mount(stateId) {
  const state = getStateById(stateId);
  if (!state) return;

  const slidesTrack = document.getElementById('slides-track');
  const timelineNodes = document.querySelectorAll('.timeline-node');
  const journeySlides = document.querySelectorAll('.journey-slide');
  const prevBtn = document.getElementById('slide-prev-btn');
  const nextBtn = document.getElementById('slide-next-btn');
  const activeLine = document.getElementById('timeline-active-line');
  const prefillBtn = document.getElementById('btn-prefill-planner');

  if (!slidesTrack || timelineNodes.length === 0) return;

  let currentSlide = 0;
  const totalSlides = 7;

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    
    // De-activate old slide
    journeySlides[currentSlide].classList.remove('active');
    timelineNodes[currentSlide].classList.remove('active');

    // Update index
    currentSlide = index;

    // Shift track: 14.2857% is 100% / 7 slides
    slidesTrack.style.transform = `translate3d(${-currentSlide * 14.2857}%, 0, 0)`;

    // Activate new slide
    journeySlides[currentSlide].classList.add('active');
    timelineNodes[currentSlide].classList.add('active');

    // Update active timeline line width
    if (activeLine) {
      activeLine.style.width = `${(currentSlide / (totalSlides - 1)) * 100}%`;
    }

    // Enable/disable arrows
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;
  }

  // Set initial state
  goToSlide(0);

  // Wire Arrow Clicks
  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  }

  // Wire Timeline Node Clicks
  timelineNodes.forEach((node, i) => {
    node.addEventListener('click', () => goToSlide(i));
  });

  // Wire AI Planner pre-fill button click
  if (prefillBtn) {
    prefillBtn.addEventListener('click', () => {
      // Set the local storage flag to pre-fill
      localStorage.setItem('yatraai_prefill_state', state.name);
      
      // Navigate to planner page
      window.location.hash = '#/planner';
    });
  }

  // Fade out transition overlay
  const overlay = document.getElementById('map-transition-overlay');
  if (overlay) {
    overlay.classList.remove('active');
  }

  // Initialize tilt cards for newly mounted page elements
  initTiltCards();
}
