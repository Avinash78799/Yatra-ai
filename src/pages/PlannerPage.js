import { states } from '../data/destinations.js';
import { askGemini, hasApiKey, setApiKey } from '../services/gemini.js';
import { initTiltCards } from '../utils/effects3d.js';

function getPlainTextSnippet(content) {
  const clean = content.replace(/<\/?[^>]+(>|$)/g, "");
  if (clean.length > 120) {
    return clean.substring(0, 120) + '...';
  }
  return clean;
}

function renderBookmarkVaultHTML() {
  const saved = JSON.parse(localStorage.getItem('yatraai_saved_itineraries') || '[]');
  
  if (saved.length === 0) {
    return `
      <div class="vault-container scroll-reveal">
        <div class="vault-header">
          <span style="font-size: 2.2rem; display: block; margin-bottom: var(--space-xs);">🗃️</span>
          <h2 style="font-size: 1.5rem; color: white; font-weight: 800;">Your Saved Trip Vault</h2>
          <p style="color: var(--text-muted); font-size: 0.82rem; max-width: 480px; margin: 4px auto 0 auto;">Keep track of your dream vacations. All your customized, AI-generated plans are secured here.</p>
        </div>
        <div class="glass-panel" style="background: rgba(13, 20, 38, 0.45); padding: var(--space-2xl); text-align: center; border-radius: var(--radius-xl); border: 1px dashed rgba(0, 229, 255, 0.15);">
          <div class="empty-suitcase-scene">
            <div class="suitcase-container">
              <div class="suitcase-handle"></div>
              <div class="suitcase-body">
                <div class="suitcase-straps">
                  <span></span>
                  <span></span>
                </div>
                <div class="suitcase-badges">
                  <span class="badge-1">🏖️</span>
                  <span class="badge-2">✈️</span>
                </div>
              </div>
            </div>
          </div>
          <h3 style="color: white; font-size: 1.1rem; margin-top: var(--space-sm); font-weight: 700;">No Itineraries in Vault</h3>
          <p style="color: var(--text-muted); font-size: 0.78rem; max-width: 300px; margin: var(--space-xs) auto 0 auto;">Generate an itinerary above and click 'Save to Vault' to display your plans here.</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="vault-container scroll-reveal">
      <div class="vault-header">
        <span style="font-size: 2.2rem; display: block; margin-bottom: var(--space-xs);">🗃️</span>
        <h2 style="font-size: 1.5rem; color: white; font-weight: 800;">Your Saved Trip Vault</h2>
        <p style="color: var(--text-muted); font-size: 0.82rem; max-width: 480px; margin: 4px auto 0 auto;">Keep track of your dream vacations. All your customized, AI-generated plans are secured here.</p>
      </div>
      <div class="vault-grid">
        ${saved.map((plan, index) => `
          <div class="bookmark-card glass-panel" id="vault-card-${index}">
            <h3 class="bookmark-card-title">${plan.duration} in ${plan.state}</h3>
            <div class="bookmark-card-meta">${plan.style} • ${plan.budget.split(' ')[0]}</div>
            <p class="bookmark-card-summary">${getPlainTextSnippet(plan.content)}</p>
            <div class="bookmark-card-actions">
              <button class="btn btn-primary btn-sm btn-vault-view" data-index="${index}">👁️ View</button>
              <button class="btn btn-outline btn-sm btn-vault-print" data-index="${index}">🖨️ Print</button>
              <button class="btn btn-ghost btn-sm btn-vault-delete" style="color: #ff5252;" data-index="${index}">🗑️ Delete</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function printPlanDirectly(plan) {
  const originalContent = document.body.innerHTML;
  document.body.innerHTML = `
    <div style="padding: 2rem; font-family: 'Inter', sans-serif; background: #fff; color: #000; line-height: 1.6;">
      <h1 style="font-family: 'Outfit', sans-serif; text-align: center; border-bottom: 2px solid #FF9933; padding-bottom: 1rem; margin-bottom: 2rem;">
        🇮🇳 YatraAI Planned Itinerary
      </h1>
      <h2>📅 Trip to ${plan.state} (${plan.duration})</h2>
      <p><strong>Style:</strong> ${plan.style} | <strong>Budget:</strong> ${plan.budget}</p>
      <hr style="margin-bottom: 1.5rem;" />
      <div>
        ${formatItineraryMarkdown(plan.content)}
      </div>
      <p style="margin-top: 3rem; text-align: center; font-size: 0.8rem; color: #666; border-top: 1px solid #ddd; padding-top: 1rem;">
        Generated using YatraAI — Discover India's Hidden Treasures
      </p>
    </div>
  `;
  window.print();
  document.body.innerHTML = originalContent;
  window.location.reload();
}

export function render() {
  const stateOptions = states
    .map(s => `<option value="${s.name}">${s.name}</option>`)
    .join('');

  // Migration: Migrate single last itinerary if it exists and vault is empty
  try {
    const lastItinerary = JSON.parse(localStorage.getItem('yatraai_last_itinerary') || 'null');
    const saved = JSON.parse(localStorage.getItem('yatraai_saved_itineraries') || '[]');
    if (lastItinerary && !saved.some(p => p.state === lastItinerary.state && p.content === lastItinerary.content)) {
      saved.push(lastItinerary);
      localStorage.setItem('yatraai_saved_itineraries', JSON.stringify(saved));
    }
  } catch (e) {
    console.error('Migration error:', e);
  }

  return `
    <!-- ===== PLANNER HERO ===== -->
    <section class="explore-hero">
      <div class="container">
        <span class="section-badge badge-primary">✈️ Itinerary Planner</span>
        <h1 class="explore-hero-title">AI Trip Planner</h1>
        <p class="explore-hero-subtitle">Enter your travel preferences and let YatraAI instantly build a personalized day-by-day itinerary for your next adventure in India.</p>
      </div>
    </section>

    <!-- ===== PLANNER FORM ===== -->
    <section class="section">
      <div class="container container-narrow">
        <div style="position: relative; max-width: 600px; margin: 0 auto var(--space-2xl) auto;">
          <!-- AI Orb backdrop -->
          <div class="ai-orb-container" style="position: absolute; inset: 0; transform: scale(1.4); z-index: -1; display: flex; align-items: center; justify-content: center;">
            <div class="ai-orb"></div>
          </div>
          
          <div class="glass-panel scroll-reveal" style="background: rgba(13, 20, 38, 0.65); padding: var(--space-xl);">
            <h2 style="font-size: 1.4rem; margin-bottom: var(--space-lg); display: flex; align-items: center; gap: 8px; color: white;">
              🧭 Tell Us About Your Dream Trip
            </h2>
            <form id="planner-form" class="suggest-form">
              <div class="form-group">
                <label for="plan-state" style="color: white; font-weight: 600;">Which State / UT do you want to explore? *</label>
                <select id="plan-state" class="form-select" required style="background: rgba(8, 12, 24, 0.7); color: white; border-color: var(--border);">
                  <option value="">Select a state</option>
                  ${stateOptions}
                </select>
              </div>
              
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md);">
                <div class="form-group">
                  <label for="plan-duration" style="color: white; font-weight: 600;">Trip Duration *</label>
                  <select id="plan-duration" class="form-select" required style="background: rgba(8, 12, 24, 0.7); color: white; border-color: var(--border);">
                    <option value="3 Days">3 Days</option>
                    <option value="5 Days">5 Days</option>
                    <option value="7 Days">7 Days</option>
                    <option value="10 Days">10 Days</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="plan-budget" style="color: white; font-weight: 600;">Budget Tier *</label>
                  <select id="plan-budget" class="form-select" required style="background: rgba(8, 12, 24, 0.7); color: white; border-color: var(--border);">
                    <option value="Budget (backpacking, public transit)">Budget</option>
                    <option value="Mid-range (comfortable, taxis, mid hotels)" selected>Mid-range</option>
                    <option value="Luxury (premium resorts, private guides)">Luxury</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="plan-style" style="color: white; font-weight: 600;">Travel Style / Interest *</label>
                <select id="plan-style" class="form-select" required style="background: rgba(8, 12, 24, 0.7); color: white; border-color: var(--border);">
                  <option value="Spiritual & Temples">🛕 Spiritual &amp; Temples</option>
                  <option value="Heritage, Forts & History" selected>🏰 Heritage, Forts &amp; History</option>
                  <option value="Beaches & Leisure">🏖️ Beaches &amp; Leisure</option>
                  <option value="Nature, Mountains & Trekking">🏔️ Nature, Mountains &amp; Trekking</option>
                  <option value="Wildlife Safari & Forests">🐅 Wildlife Safari &amp; Forests</option>
                  <option value="Adventure & Culture">🧗 Adventure &amp; Culture</option>
                </select>
              </div>

              <div class="form-actions" style="margin-top: var(--space-lg); justify-content: stretch;">
                <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;" id="btn-generate-plan">
                  ✨ Generate My Itinerary
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- ===== LOADING INDICATOR ===== -->
        <div id="planner-loading" style="display: none;" class="text-center section-sm">
          <div class="spinner" style="margin: 0 auto var(--space-md) auto; width: 48px; height: 48px; border-width: 4px;"></div>
          <h3 class="heading-sm" id="planner-loading-step">Crafting your itinerary...</h3>
          <p class="text-muted" style="max-width: 320px; margin: var(--space-xs) auto 0 auto;">This might take up to 15 seconds. YatraAI is finding the best spots.</p>
        </div>

        <!-- ===== PLANNER RESULTS ===== -->
        <div id="planner-results" style="display: none;" class="planner-saved-container">
          <div class="planner-saved-header">
            <h3 id="result-title">📅 Custom Itinerary</h3>
            <div id="result-meta"></div>
          </div>
          <div class="planner-itinerary-markdown markdown-content" id="result-body"></div>
          <div class="planner-saved-actions">
            <button class="btn btn-primary btn-sm" id="btn-print-result">🖨️ Print Itinerary</button>
            <button class="btn btn-outline btn-sm" id="btn-copy-result">📋 Copy Plan</button>
            <button class="btn btn-accent btn-sm" id="btn-save-to-vault">💾 Save to Vault</button>
          </div>
        </div>

        <!-- ===== BOOKMARK VAULT CONTAINER ===== -->
        <div id="bookmark-vault-placeholder">
          ${renderBookmarkVaultHTML()}
        </div>

      </div>
    </section>
  `;
}

export function mount() {
  const form = document.getElementById('planner-form');
  const loading = document.getElementById('planner-loading');
  const results = document.getElementById('planner-results');
  const vaultPlaceholder = document.getElementById('bookmark-vault-placeholder');
  
  const resultTitle = document.getElementById('result-title');
  const resultMeta = document.getElementById('result-meta');
  const resultBody = document.getElementById('result-body');
  
  const loadingStep = document.getElementById('planner-loading-step');

  // Pre-fill state selection if redirected from a State Page journey
  const prefillStateName = localStorage.getItem('yatraai_prefill_state');
  if (prefillStateName) {
    const stateSelect = document.getElementById('plan-state');
    if (stateSelect) {
      stateSelect.value = prefillStateName;
    }
    localStorage.removeItem('yatraai_prefill_state'); // Clear it after reading
  }

  // Setup vault button listeners
  function setupVaultListeners() {
    const vp = document.getElementById('bookmark-vault-placeholder');
    if (!vp) return;
    
    // View button
    vp.querySelectorAll('.btn-vault-view').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(btn.dataset.index, 10);
        const saved = JSON.parse(localStorage.getItem('yatraai_saved_itineraries') || '[]');
        const plan = saved[index];
        if (plan) {
          resultTitle.textContent = `📅 Saved Itinerary: ${plan.duration} in ${plan.state}`;
          resultMeta.innerHTML = `
            <span class="badge badge-primary">${plan.style}</span>
            <span class="badge badge-secondary">${plan.budget.split(' ')[0]}</span>
          `;
          resultBody.innerHTML = formatItineraryMarkdown(plan.content);
          results.style.display = 'block';
          
          // Wire result actions for this viewed plan
          wireResultButtons(plan.state, plan.duration, plan.style, plan.budget, plan.content);
          
          results.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Print button
    vp.querySelectorAll('.btn-vault-print').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(btn.dataset.index, 10);
        const saved = JSON.parse(localStorage.getItem('yatraai_saved_itineraries') || '[]');
        const plan = saved[index];
        if (plan) {
          printPlanDirectly(plan);
        }
      });
    });

    // Delete button
    vp.querySelectorAll('.btn-vault-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(btn.dataset.index, 10);
        const saved = JSON.parse(localStorage.getItem('yatraai_saved_itineraries') || '[]');
        saved.splice(index, 1);
        localStorage.setItem('yatraai_saved_itineraries', JSON.stringify(saved));
        window.showToast('Itinerary removed from vault.', 'info');
        
        // Re-render and re-wire
        vp.innerHTML = renderBookmarkVaultHTML();
        setupVaultListeners();
        initTiltCards();
      });
    });
  }

  // Wire action buttons on the active planner results panel
  function wireResultButtons(state, duration, style, budget, content) {
    const printResultBtn = document.getElementById('btn-print-result');
    const copyResultBtn = document.getElementById('btn-copy-result');
    const saveToVaultBtn = document.getElementById('btn-save-to-vault');

    if (printResultBtn) {
      printResultBtn.onclick = () => printItinerary('planner-results');
    }
    if (copyResultBtn) {
      copyResultBtn.onclick = () => {
        navigator.clipboard.writeText(resultBody.innerText || resultBody.textContent);
        window.showToast('Itinerary copied to clipboard!', 'success');
      };
    }
    if (saveToVaultBtn) {
      saveToVaultBtn.onclick = () => {
        const saved = JSON.parse(localStorage.getItem('yatraai_saved_itineraries') || '[]');
        const exists = saved.some(p => p.state === state && p.duration === duration && p.content === content);
        if (exists) {
          window.showToast('This itinerary is already saved in your vault.', 'info');
          return;
        }
        
        saved.push({ state, duration, style, budget, content });
        localStorage.setItem('yatraai_saved_itineraries', JSON.stringify(saved));
        window.showToast('Itinerary saved to vault successfully!', 'success');
        
        // Re-render vault and re-bind listeners
        const vp = document.getElementById('bookmark-vault-placeholder');
        if (vp) {
          vp.innerHTML = renderBookmarkVaultHTML();
          setupVaultListeners();
          initTiltCards();
        }
      };
    }
  }

  // Run on load
  setupVaultListeners();
  initTiltCards();

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!hasApiKey()) {
      showApiKeyModal();
      return;
    }

    const submitBtn = document.getElementById('btn-generate-plan');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>⏳ Planning Trip...</span>`;
    }

    const state = document.getElementById('plan-state').value;
    const duration = document.getElementById('plan-duration').value;
    const budget = document.getElementById('plan-budget').value;
    const style = document.getElementById('plan-style').value;

    // Hide old results
    results.style.display = 'none';
    
    // Show loader
    loading.style.display = 'block';
    
    // Loading stages sequence
    const steps = [
      "Gathering destination hotspots...",
      "Mapping efficient travel routes...",
      "Selecting local culinary experiences...",
      "Polishing day-by-day activities...",
      "Finalizing trip timeline..."
    ];
    let stepIndex = 0;
    loadingStep.textContent = steps[0];
    const stepInterval = setInterval(() => {
      stepIndex = (stepIndex + 1) % steps.length;
      loadingStep.textContent = steps[stepIndex];
    }, 2500);

    const prompt = `Generate a detailed, custom day-by-day travel itinerary for a ${duration} trip to ${state} in India, focused on ${style} experiences. The budget style is ${budget}. 
For each day, structure the plan with Morning, Afternoon, and Evening recommendations. Highlight names of specific places to visit, local culinary dishes to try, and transit tips.
Format the output cleanly in readable HTML tags (use <h3> for days, <h4> for time periods like Morning/Afternoon, and standard paragraphs/bullet lists for the descriptions). 
Start directly with the itinerary content. Do not output conversational preamble or introductory greetings.`;

    try {
      const response = await askGemini(prompt);
      clearInterval(stepInterval);
      loading.style.display = 'none';

      // Save to localStorage
      const plannedItinerary = { state, duration, style, budget, content: response };
      localStorage.setItem('yatraai_last_itinerary', JSON.stringify(plannedItinerary));

      // Display results
      resultTitle.textContent = `📅 Your planned ${duration} trip to ${state}`;
      resultMeta.innerHTML = `
        <span class="badge badge-primary">${style}</span>
        <span class="badge badge-secondary">${budget.split(' ')[0]}</span>
      `;
      resultBody.innerHTML = formatItineraryMarkdown(response);
      results.style.display = 'block';

      // Wire result buttons
      wireResultButtons(state, duration, style, budget, response);

      window.showToast('Itinerary generated successfully!', 'success');
    } catch (err) {
      clearInterval(stepInterval);
      
      // Fallback: generate local database itinerary
      try {
        const localResponse = generateLocalItinerary(state, duration, style, budget);
        loading.style.display = 'none';

        // Save to localStorage
        const plannedItinerary = { state, duration, style, budget, content: localResponse };
        localStorage.setItem('yatraai_last_itinerary', JSON.stringify(plannedItinerary));

        // Display results
        resultTitle.textContent = `📅 Curated Itinerary: ${duration} in ${state}`;
        resultMeta.innerHTML = `
          <span class="badge badge-primary">${style.split(' ')[0]}</span>
          <span class="badge badge-secondary">${budget.split(' ')[0]}</span>
        `;
        resultBody.innerHTML = localResponse;
        results.style.display = 'block';

        // Wire result buttons
        wireResultButtons(state, duration, style, budget, localResponse);

        window.showToast('Gemini quota exceeded. Loaded curated local plan from offline database!', 'warning');
      } catch (fallbackErr) {
        loading.style.display = 'none';
        
        const errorMsg = err.message.includes('API key')
          ? 'Invalid API key. Please check your Gemini API key.'
          : `Failed to plan trip: ${err.message}`;
        window.showToast(errorMsg, 'error');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `✨ Generate My Itinerary`;
      }
    }
  });

  // Reveal animations
  const revealEls = document.querySelectorAll('.scroll-reveal');
  revealEls.forEach(el => el.classList.add('revealed'));
}

function generateLocalItinerary(stateName, duration, style, budget) {
  const state = states.find(s => s.name.toLowerCase() === stateName.toLowerCase());
  if (!state) {
    throw new Error(`State ${stateName} not found in our database.`);
  }

  const daysCount = parseInt(duration, 10) || 3;
  let itineraryHTML = `<h3>🌅 Local Curated Itinerary: ${daysCount} Days in ${state.name}</h3>`;
  itineraryHTML += `<p style="color: var(--primary-dark); font-weight: 500; font-size: 0.9rem; margin-bottom: var(--space-md);">⚠️ Gemini API is rate-limited. We created this plan from our preloaded local database.</p>`;

  const places = [...state.places];
  
  const styleKeywords = {
    'Spiritual': ['temple', 'spiritual', 'shakti', 'pilgrimage', 'jyotirlinga'],
    'Heritage': ['fort', 'historical', 'palace', 'monument', 'archaeological', 'ruins', 'history'],
    'Beach': ['beach', 'sea', 'coast', 'coastline', 'promenade'],
    'Nature': ['valley', 'nature', 'waterfall', 'lake', 'green', 'hills', 'scenic', 'gardens'],
    'Wildlife': ['national park', 'wildlife', 'sanctuary', 'tiger', 'safari', 'elephant', 'bird'],
    'Adventure': ['trek', 'caves', 'climbing', 'boating', 'adventure', 'rafting']
  };

  const selectedKeywords = Object.entries(styleKeywords).find(([key]) => style.includes(key))?.[1] || [];
  
  // Sort places: matching keywords first
  places.sort((a, b) => {
    const aMatch = selectedKeywords.some(kw => a.type.toLowerCase().includes(kw) || a.description.toLowerCase().includes(kw));
    const bMatch = selectedKeywords.some(kw => b.type.toLowerCase().includes(kw) || b.description.toLowerCase().includes(kw));
    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return 0;
  });

  // Generate day-by-day plan
  for (let day = 1; day <= daysCount; day++) {
    itineraryHTML += `<h3>Day ${day}: Exploring ${state.name}</h3>`;
    
    // Pick places for this day
    const place1 = places[(day * 2 - 2) % places.length];
    const place2 = places[(day * 2 - 1) % places.length];
    
    itineraryHTML += `
      <h4>🌅 Morning: Visit ${place1.name}</h4>
      <p>${place1.description}</p>
      <p><strong>📍 Location:</strong> ${place1.district} District. <strong>🗓️ Best time for day visit:</strong> ${place1.bestTime}.</p>
      
      <h4>☀️ Afternoon: Explore ${place2.name}</h4>
      <p>${place2.description}</p>
      <p><strong>📍 Location:</strong> ${place2.district} District. <strong>🗓️ Rating:</strong> ⭐ ${place2.rating} / 5.</p>
      
      <h4>🌙 Evening: Culinary & Cultural Experience</h4>
      <p>Head to the local market in ${place2.district} to try traditional cuisine of ${state.name}. Walk around the bazaar for local handicrafts, and enjoy dinner at a local heritage restaurant matching a ${budget.split(' ')[0]} budget.</p>
      <p><strong>✈️ Transit Tip:</strong> Local auto-rickshaws or app-based cabs are best for traveling between these spots.</p>
    `;
  }

  return itineraryHTML;
}

function formatItineraryMarkdown(text) {
  let formatted = text;
  
  // If it doesn't contain HTML tags, do a full markdown-to-HTML conversion
  if (!text.includes('<h3>') && !text.includes('<h4>') && !text.includes('<p>') && !text.includes('<div>')) {
    formatted = formatted
      .replace(/^###\s+(.+)$/gm, '<h3>$1</h3>')
      .replace(/^####\s+(.+)$/gm, '<h4>$1</h4>')
      // Also format standard Day headers if they don't have tags
      .replace(/^(Day \d+:?.+)$/gim, '<h3>$1</h3>')
      // Also format Morning/Afternoon/Evening headers if they don't have tags
      .replace(/^(Morning|Afternoon|Evening)\s*(\(.*\))?:?$/gim, '<h4>$1 $2</h4>')
      .replace(/^\-\s+(.+)$/gm, '<li>$1</li>')
      .replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>')
      .replace(/\n/g, '<br>');
  }
  
  // Always convert markdown bolding and italics to HTML, even if HTML tags are present
  formatted = formatted
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
    
  return formatted;
}

function printItinerary(elementId) {
  const printContent = document.getElementById(elementId).innerHTML;
  const originalContent = document.body.innerHTML;

  document.body.innerHTML = `
    <div style="padding: 2rem; font-family: 'Inter', sans-serif; background: #fff; color: #000; line-height: 1.6;">
      <h1 style="font-family: 'Outfit', sans-serif; text-align: center; border-bottom: 2px solid #FF9933; padding-bottom: 1rem; margin-bottom: 2rem;">
        🇮🇳 YatraAI Planned Itinerary
      </h1>
      ${printContent}
      <p style="margin-top: 3rem; text-align: center; font-size: 0.8rem; color: #666; border-top: 1px solid #ddd; padding-top: 1rem;">
        Generated using YatraAI — Discover India's Hidden Treasures
      </p>
    </div>
  `;
  window.print();
  document.body.innerHTML = originalContent;
  window.location.reload();
}

function showApiKeyModal() {
  const existing = document.getElementById('apikey-modal');
  if (existing) {
    existing.remove();
  }
  
  const modalHTML = `
    <div class="api-key-modal active" id="apikey-modal">
      <div class="api-key-card">
        <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
          <h2 style="font-size: 1.25rem; margin: 0;">🔑 Enter Your API Key</h2>
          <button class="modal-close" id="apikey-close" aria-label="Close modal" style="background: none; border: none; font-size: 1.5rem; color: var(--text-muted); cursor: pointer;">&times;</button>
        </div>
        <div class="apikey-body" style="text-align: left;">
          <p style="margin-bottom: var(--space-md); font-size: 0.9rem; color: var(--text-secondary);">To use the AI planner, you need an API key.</p>
          <div style="background: var(--primary-lighter); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-md); margin-bottom: var(--space-md); font-size: 0.82rem; color: var(--primary-dark); border: 1px solid rgba(245, 139, 68, 0.2);">
            💡 <strong>Quick Access:</strong> Paste the Groq API key (starts with <code>gsk_</code>) for faster response and higher limits.
          </div>
          <div class="form-group">
            <label for="apikey-input" style="font-weight: 600; font-size: 0.85rem; display: block; margin-bottom: var(--space-xs);">API Key</label>
            <input type="password" id="apikey-input" class="form-input" placeholder="Paste your API key here..." style="text-align: left; margin-bottom: 0;" />
          </div>
          <div class="form-actions" style="display: flex; gap: var(--space-sm); justify-content: flex-end; margin-top: var(--space-lg);">
            <button class="btn btn-outline btn-sm" id="apikey-cancel">Cancel</button>
            <button class="btn btn-primary btn-sm" id="apikey-save">Save & Start Planning</button>
          </div>
          <p class="form-note" style="font-size: 0.72rem; color: var(--text-muted); text-align: center; margin-top: var(--space-md); margin-bottom: 0;">🔒 Your key is stored locally in your browser and never sent to our servers.</p>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);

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
      window.showToast('✅ API key saved! Ready to plan trips.', 'success');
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
