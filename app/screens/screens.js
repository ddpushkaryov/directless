// v61-i18n: Multilingual support + AI chatbot ready
import { scenarios, getCalendarData } from "../data/catalog.js?v=70-premium-final";
import { getState, getSelectedScenario, getMaxSteps, getCurrentStep, confirmScenario as submitScenario, setLanguage, t } from "../state/store.js?v=71-partners";
import { mountPCB } from "../components/pcb.js?v=1-pcb";

// Back button handling via event delegation  
document.addEventListener("click", function(e) {
  const target = e.target.closest("[data-action='back']");
  if (target) {
    document.dispatchEvent(new CustomEvent("go-to-showcase"));
  }
});

// Language switcher — flag buttons click handler (global event delegation)
document.addEventListener("click", function(e) {
  const flagBtn = e.target.closest(".flag-btn");
  if (flagBtn && flagBtn.dataset.lang) {
    setLanguage(flagBtn.dataset.lang);
  }
});

export function renderApp(root) {
  const state = getState();
  console.log("[renderApp] Called! state.screen =", state.screen);
  
  root.innerHTML = "";

  switch (state.screen) {
    case "showcase":
      console.log("[renderApp] Rendering showcase");
      renderShowcaseScreen(root);
      break;
    case "scenario_flow":
      console.log("[renderApp] Rendering scenario_flow");
      renderScenarioFlowScreen(root);
      break;
    case "confirm":
      console.log("[renderApp] Rendering confirm");
      renderConfirmScreen(root);
      break;
    case "operations_view":
      console.log("[renderApp] Rendering operations_view");
      renderOperationsViewScreen(root);
      break;
    case "about":
      console.log("[renderApp] Rendering about");
      renderAboutScreen(root);
      break;
    case "partners":
      console.log("[renderApp] Rendering partners");
      renderPartnersScreen(root);
      break;
    default:
      console.warn(`[renderApp] Unknown screen "${state.screen}", falling back to showcase`);
      renderShowcaseScreen(root);
  }

  // Attach About Us header listener if on about/partners screen
  if (state.screen === "about" || state.screen === "partners") {
    root.querySelector("[data-action='showcase']")?.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("go-to-showcase"));
    });
    root.querySelector("[data-action='partners']")?.addEventListener("click", (e) => {
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("go-to-partners"));
    });

    // Problem Mapper: start scenario from problem type
    root.querySelectorAll(".mapper-demo-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const scenarioType = btn.dataset.startType; // "booking", "consultation", "reservation"

        // Find first matching scenario and start it
        const scenariosList = Object.values(scenarios);
        const match = scenariosList.find(s => s.type === scenarioType);
        if (match) {
          document.dispatchEvent(new CustomEvent("start-scenario", { detail: { scenarioId: match.id } }));
        } else {
          console.warn("[ABOUT] No matching scenario for type:", scenarioType);
        }
      });
    });
  }
}

// ===================== SHOWCASE SCREEN =====================

function renderShowcaseScreen(root) {
  const state = getState();

  root.innerHTML = `
    <div class="showcase">
      ${renderHeader()}

      <!-- Ambient background orbs -->
      <div class="ambient-orbs">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>

      <!-- Neon divider after header area -->
      <div class="neon-divider"></div>

      <section class="showcase-hero">
        <div class="hero-grid">
          <!-- LEFT COLUMN: Hero Content -->
          <div class="hero-content">
            <span class="hero-badge">${t('showcase.heroBadge')}</span>
            <h1 class="hero-title">${t('showcase.heroTitle')}</h1>
            <p class="hero-subtitle">${t('showcase.subtitle')}</p>
            
            <div class="hero-actions">
              <button class="btn-primary hero-cta" data-action="scroll-to-scenarios">${t('showcase.ctaButton')}</button>
            </div>

            <!-- Stats Row -->
            <div class="hero-stats">
              <div class="stat-item"><span class="stat-value">3+</span><span class="stat-label">${t('showcase.statNiches')}</span></div>
              <div class="stat-divider"></div>
              <div class="stat-item"><span class="stat-value">24/7</span><span class="stat-label">${t('showcase.statWork')}</span></div>
              <div class="stat-divider"></div>
              <div class="stat-item"><span class="stat-value">100%</span><span class="stat-label">${t('showcase.statAuto')}</span></div>
            </div>
          </div>

          <!-- RIGHT COLUMN: Animated Business Process Visualization -->
          <div class="hero-visual">
            ${renderBusinessProcessSVG()}
          </div>
        </div>
      </section>

      <!-- Neon divider before filters -->
      <div class="neon-divider"></div>

      ${renderFilterBar()}

      <!-- Neon divider before grid -->
      <div class="neon-divider"></div>

      <section class="scenarios-carousel">
        <button class="carousel-arrow carousel-arrow-left" data-carousel="prev" aria-label="Previous scenarios">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 L8 12 L15 19"/></svg>
        </button>
        <div class="scenarios-grid">
          ${getFilteredScenarioCards(state.activeFilter)}
        </div>
        <button class="carousel-arrow carousel-arrow-right" data-carousel="next" aria-label="Next scenarios">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5 L16 12 L9 19"/></svg>
        </button>
      </section>

      ${renderCTASection()}
    </div>
  `;

  // PCB micro-circuit layer — fills the empty left/right margins in brand style
  const showcase = root.querySelector('.showcase');
  if (showcase) mountPCB(showcase, 'home');

  attachShowcaseListeners(root);
}

// Atom-style Business OS visualization (hero right column)
// Multiple tilted orbits with electrons circling the "BUSINESS OS" nucleus.
function renderBusinessProcessSVG() {
  // One tilted orbit: static plane rotation + inner group that spins the electrons
  const orbit = (tilt, dur, color, r1, r2) => `
    <g transform="rotate(${tilt} 200 175)">
      <ellipse cx="200" cy="175" rx="152" ry="54" fill="none" stroke="${color}" stroke-width="1.4" opacity="0.5"/>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 200 175" to="360 200 175" dur="${dur}" repeatCount="indefinite"/>
        <circle cx="48" cy="175" r="${r1}" fill="#22d3ee">
          <animate attributeName="r" values="${r1};${r1 + 2};${r1}" dur="1.6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="352" cy="175" r="${r2}" fill="#60a5fa"/>
      </g>
    </g>`;

  return `
    <svg class="business-process-svg" viewBox="0 0 400 350" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="nucleus-grad" cx="50%" cy="40%" r="70%">
          <stop offset="0" stop-color="#16233f"/>
          <stop offset="1" stop-color="#0a0f24"/>
        </radialGradient>
        <filter id="atom-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- Ambient halo -->
      <circle cx="200" cy="175" r="120" fill="rgba(37,99,235,0.06)"/>

      <!-- Three tilted electron orbits -->
      ${orbit(0, 7, 'rgba(37,99,235,0.55)', 6, 4)}
      ${orbit(60, 10, 'rgba(59,130,246,0.5)', 5, 4)}
      ${orbit(120, 13, 'rgba(34,211,238,0.45)', 4, 5)}

      <!-- Extra free-floating electrons for detail -->
      <circle cx="120" cy="90" r="3" fill="#22d3ee" opacity="0.8">
        <animate attributeName="cy" values="90;104;90" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="292" cy="250" r="2.5" fill="#60a5fa" opacity="0.7">
        <animate attributeName="cy" values="250;238;250" dur="3.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="300" cy="110" r="2" fill="#7dd3fc" opacity="0.6">
        <animate attributeName="cx" values="300;290;300" dur="4s" repeatCount="indefinite"/>
      </circle>

      <!-- Nucleus: BUSINESS OS -->
      <g class="hub-node" filter="url(#atom-glow)">
        <circle cx="200" cy="175" r="50" fill="url(#nucleus-grad)" stroke="#2563EB" stroke-width="2.5"/>
        <circle cx="200" cy="175" r="38" fill="rgba(37,99,235,0.14)"/>
        <circle cx="200" cy="175" r="50" fill="none" stroke="rgba(34,211,238,0.4)" stroke-width="1">
          <animate attributeName="r" values="50;54;50" dur="2.4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.5;0;0.5" dur="2.4s" repeatCount="indefinite"/>
        </circle>
        <text x="200" y="171" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" letter-spacing="0.5">BUSINESS</text>
        <text x="200" y="190" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" letter-spacing="2">OS</text>
      </g>
    </svg>`;
}

function renderHeader() {
  const lang = getState().language || "ua";
  
  return `
    <header class="app-header">
      <div class="logo">
        <img class="logo-d" src="../assets/logo-d.jpg" alt="Directless"/>
        <span>Directless</span>
      </div>
      <nav class="header-nav">
        <a href="#" data-action="about" class="${getState().screen === 'about' ? 'active' : ''}">${t('header.aboutUs')}</a>
        <a href="#" data-action="partners" class="${getState().screen === 'partners' ? 'active' : ''}">${t('header.partners')}</a>
        
        <!-- Instagram Link -->
        <a href="https://www.instagram.com/directlessagency?igsh=MTJkY3FieDlxMHpobQ==" target="_blank" rel="noopener" class="instagram-link" title="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        
        <!-- Language Switcher -->
        <div class="lang-switcher">
          <button data-lang="ua" class="flag-btn ${lang === 'ua' ? 'active' : ''}" title="Українська">
            <svg width="20" height="14" viewBox="0 0 60 36"><rect fill="#ffd700" width="60" height="18"/><rect fill="#0057b7" y="18" width="60" height="18"/></svg>
          </button>
          <button data-lang="en" class="flag-btn ${lang === 'en' ? 'active' : ''}" title="English">
            <svg width="20" height="14" viewBox="0 0 60 36"><rect fill="#012169"/><path d="M0,0 L60,36 M60,0 L0,36" stroke="#fff" stroke-width="5"/><path d="M30,0 V36 M0,18 H60" stroke="#fff" stroke-width="8"/><path d="M30,0 V36 M0,18 H60" stroke="#C8102E" stroke-width="4"/></svg>
          </button>
          <button data-lang="pl" class="flag-btn ${lang === 'pl' ? 'active' : ''}" title="Polski">
            <svg width="20" height="14" viewBox="0 0 60 36"><rect fill="#fff" width="60" height="18"/><rect fill="#dc143c" y="18" width="60" height="18"/></svg>
          </button>
        </div>
      </nav>
    </header>
  `;
}

function renderFilterBar() {
  const state = getState();
  const scenarioTypes = [
    { id: "all", label: t('showcase.filterAll') },
    { id: "booking", label: t('showcase.filterBooking') },
    { id: "consultation", label: t('showcase.filterConsultation') },
    { id: "reservation", label: t('showcase.filterReservation') }
  ];

  return `
    <div class="filter-bar">
      ${scenarioTypes.map(t => `
        <button
          class="filter-btn ${state.activeFilter === t.id ? 'active' : ''}"
          data-filter="${t.id}">
          ${t.label}
        </button>
      `).join("")}
    </div>
  `;
}

function getAllScenarioList() {
  return Object.values(scenarios);
}

function getFilteredScenarioCards(filterId) {
  let scenarioList = getAllScenarioList();

  if (filterId && filterId !== "all") {
    scenarioList = scenarioList.filter(s => s.type === filterId);
  }

  // Theme-specific icons for each niche
  const themeIcons = {
    beauty_booking: '✨', tattoo_consultation: '⚡', pub_reservation: '🍸'
  };

  return scenarioList.map((s, idx) => {
    const icon = themeIcons[s.id] || '🔹';
    const staggerDelay = idx * 100;

    // Theme preview content — mini interior design shown on hover transform
    let transformPreview = '';
    if (s.id === 'beauty_booking') {
      transformPreview = `
        <div class="transform-preview beauty-theme">
          <div class="preview-bg"></div>
          <div class="preview-content">
            <div class="preview-hero">
              <span class="preview-hero-title">Beauty Salon</span>
              <span class="preview-hero-sub">Оберіть день, послугу та майстра</span>
            </div>
            <div class="preview-cta">Записатись</div>
          </div>
        </div>`;
    } else if (s.id === 'tattoo_consultation') {
      transformPreview = `
        <div class="transform-preview tattoo-theme">
          <div class="preview-bg"></div>
          <div class="preview-content">
            <div class="preview-hero">
              <span class="preview-hero-title">Tattoo Studio</span>
              <span class="preview-hero-sub">Оберіть стиль, ідею та артиста</span>
            </div>
            <div class="preview-cta">Записатись</div>
          </div>
        </div>`;
    } else if (s.id === 'pub_reservation') {
      transformPreview = `
        <div class="transform-preview pub-theme">
          <div class="preview-bg"></div>
          <div class="preview-content">
            <div class="preview-hero">
              <span class="preview-hero-title">Bar & Pub</span>
              <span class="preview-hero-sub">Оберіть дату, час та зону</span>
            </div>
            <div class="preview-cta">Забронювати столик</div>
          </div>
        </div>`;
    }

    return `
      <div class="scenario-card" data-scenario="${s.id}" style="--stagger-delay:${staggerDelay}ms">
        <div class="card-circuit" aria-hidden="true">
          <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
            <g fill="none" stroke="var(--cc-trace, rgba(96,165,250,0.5))" stroke-width="1.6" stroke-linecap="round">
              <path d="M10 120 L70 120 L90 100 L150 100"/>
              <path d="M210 20 L150 20 L130 40 L70 40"/>
              <path d="M10 60 L50 60 L70 80 L130 80"/>
            </g>
            <g fill="var(--cc-node, #0b1220)" stroke="var(--cc-trace-strong, rgba(96,165,250,0.7))" stroke-width="1.4">
              <circle cx="10" cy="120" r="4"/><circle cx="150" cy="100" r="4"/><circle cx="210" cy="20" r="4"/>
              <circle cx="70" cy="40" r="4"/><circle cx="10" cy="60" r="4"/><circle cx="130" cy="80" r="4"/>
            </g>
            <g fill="var(--cc-core, rgba(34,211,238,0.9))">
              <circle cx="10" cy="120" r="1.6"/><circle cx="150" cy="100" r="1.6"/><circle cx="210" cy="20" r="1.6"/>
              <circle cx="70" cy="40" r="1.6"/><circle cx="10" cy="60" r="1.6"/><circle cx="130" cy="80" r="1.6"/>
            </g>
            <rect x="150" y="55" width="46" height="34" rx="5" fill="var(--cc-chip, rgba(22,35,63,0.9))" stroke="var(--cc-trace-strong, rgba(47,77,128,0.9))" stroke-width="1.2"/>
            <circle cx="160" cy="65" r="2.4" fill="var(--cc-core, #22d3ee)"/>
          </svg>
        </div>
        <div class="card-inner">
          <div class="card-icon">${icon}</div>
          <div class="card-tags">
            ${s.tags_keys ? s.tags_keys.map(tag => `<span class="tag">${t(tag)}</span>`).join("") : ""}
          </div>
          <h3>${t(s.title_key)}</h3>
          <p>${t(s.description_key) || ""}</p>
          <button class="demo-btn" data-start="${s.id}">${t('showcase.demoButton')}</button>
        </div>
        ${transformPreview}
      </div>`;
  }).join("");
}

function renderCTASection() {
  return `
    <section class="cta-section">
      <h2>${t('cta.title')}</h2>
      <p>${t('cta.description')}</p>

      <div class="cta-actions">
        <a href="https://t.me/DirectlessBot" target="_blank" rel="noopener" class="btn-primary cta-btn">
          ${t('cta.telegramBtn')}
        </a>
        <a href="https://www.instagram.com/directlessagency?igsh=MTJkY3FieDlxMHpobQ==" target="_blank" rel="noopener" class="btn-secondary cta-btn">
          ${t('cta.instagramBtn')}
        </a>
      </div>
    </section>
  `;
}

// Shared two-button CTA footer (Telegram + showcase). Used by the About/Partners
// screens. Blocks 2 & 3 were previously duplicated inline; the only difference
// between them was the primary button's text, so we pass it as a parameter.
function renderSharedCtaActions(primaryBtnText) {
  return `
        <div class="cta-actions">
          <a href="https://t.me/DirectlessBot" target="_blank" rel="noopener" class="btn-primary cta-btn">
            ${primaryBtnText}
          </a>
          <a href="#" data-action="showcase" class="btn-secondary cta-btn">
            🔄 Подивитися вітрину кейсів
          </a>
        </div>`;
}

function attachShowcaseListeners(root) {
  // About Us navigation from header
  root.querySelector("[data-action='about']")?.addEventListener("click", (e) => {
    e.preventDefault();
    document.dispatchEvent(new CustomEvent("go-to-about"));
  });

  root.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      document.dispatchEvent(new CustomEvent("filter-scenarios", { detail: { filter } }));
    });
  });

  // Carousel arrows — scroll the scenarios strip one card at a time
  const grid = root.querySelector(".scenarios-carousel .scenarios-grid");
  if (grid) {
    const step = () => {
      const card = grid.querySelector(".scenario-card");
      const gap = 28;
      return card ? card.getBoundingClientRect().width + gap : grid.clientWidth * 0.8;
    };
    root.querySelector('[data-carousel="prev"]')?.addEventListener("click", () => {
      grid.scrollBy({ left: -step(), behavior: "smooth" });
    });
    root.querySelector('[data-carousel="next"]')?.addEventListener("click", () => {
      grid.scrollBy({ left: step(), behavior: "smooth" });
    });
  }

  // FIX: Click on entire card area starts scenario (card was blocking button clicks)
  root.querySelectorAll(".scenario-card").forEach(card => {
    card.addEventListener("click", () => {
      const btn = card.querySelector('[data-start]');
      if (!btn) return;
      const scenarioId = btn.dataset.start;
      
      // Add clicking class for theme-specific exit animation (beautyDissolve/tattooFlipSketch/pubDoorSlide)
      card.classList.add("clicking");
      
      // Dispatch event with delay to let animation start before mosaic transition takes over
      setTimeout(() => {
        document.dispatchEvent(new CustomEvent("start-scenario", { detail: { scenarioId } }));
      }, 120);
    });
  });

  root.querySelectorAll("[data-start]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent double-fire from card click
      
      const scenarioId = btn.dataset.start;
      console.log("[SHOWCASE] Demo button clicked:", scenarioId);
      
      // Add clicking class for theme-specific exit animation
      const card = btn.closest(".scenario-card");
      if (card) card.classList.add("clicking");
      
      setTimeout(() => {
        document.dispatchEvent(new CustomEvent("start-scenario", { detail: { scenarioId } }));
      }, 120);
    });
  });

}

// ===================== SCENARIO FLOW SCREEN =====================

function renderScenarioFlowScreen(root) {
  const state = getState();
  console.log("[RENDER] scenario_flow: screen=", state.screen, ", selectedScenarioId=", state.selectedScenarioId);
  
  const scenario = getSelectedScenario();
  console.log("[RENDER] scenario =", scenario ? scenario.id : "NULL");
  
  if (!scenario) {
    console.warn("[RENDER] No scenario found!");
    return goToShowcaseFallback(root);
  }

  const step = getCurrentStep();
  console.log("[RENDER] currentStep =", step ? step.key : "NULL");
  
  if (!step) {
    console.warn("[RENDER] No step found!");
    return goToShowcaseFallback(root);
  }

  const totalSteps = getMaxSteps();
  const progress = ((state.currentStepIndex + 1) / totalSteps * 100).toFixed(0);
const themeDebugInfo = document.body.getAttribute("data-theme");

  // Add theme-specific classes for premium interior styling (beauty_booking, tattoo_consultation)
  const flowScreenClasses = scenario.id === 'beauty_booking' 
    ? `flow-screen beauty-ambient` 
    : scenario.id === 'tattoo_consultation'
      ? `flow-screen tattoo-ambient`
      : `flow-screen`;

  root.innerHTML = `
    <!-- DEBUG THEME BADGE -->
    <div id='debug-theme-badge' style='position:fixed;top:5px;left:5px;z-index:99999;background:#ff0;color:#000;padding:6px 10px;border-radius:8px;font-size:11px;font-weight:bold;font-family:monospace;'>THEME: ${document.body.getAttribute('data-theme')} | SCENARIO: ${scenario.id}</div>

    <div class="${flowScreenClasses}">
      <!-- No header on flow screen — back button is primary nav -->

      <div class="flow-container">
        <button class="back-btn" data-action="back">${t('flow.backBtn')}</button>

        <h2>${t(scenario.title_key)}</h2>

        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        <p class="step-label">${t('flow.stepLabel').replace('{current}', state.currentStepIndex + 1).replace('{total}', totalSteps)}</p>

        <div class="step-content">
          <h3>${t(step.title_key)}</h3>

          ${renderStepContent(step, scenario)}
        </div>

        <!-- Flow actions — hide "Next" on auto-advance steps (select/calendar/number-input) -->
        <div class="flow-actions">
          <button class="btn-secondary" data-action="prev-step">${t('flow.prevBtn')}</button>
          ${step.type === "confirm" || step.type === "submit-scenario"
            ? `<button class="btn-primary" data-action="submit-scenario">${t('flow.submitScenario')}</button>`
            : step.type === "input" && step.key === "contact"
              ? `<button class="btn-primary" data-action="next-step">Підтвердити дані</button>`
              : ''}   <!-- No button on select/calendar steps — auto-advance works -->
        </div>
      </div>
    </div>
  `;

  attachFlowListeners(root);
}

function goToShowcaseFallback(root) {
  document.dispatchEvent(new CustomEvent("go-to-showcase"));
}

// ===================== STEP CONTENT RENDERING =====================

function renderStepContent(step, scenario) {
  const state = getState();

  // Number input for guest count (pub_reservation guests step with guestCountInput flag)
  if (step.key === "guests" && scenario.demoData?.guestCountInput) {
    const currentValue = state.scenarioSelections[step.key] || "";
    return `
      <div class="number-input-step">
        <label>${t('steps.pub_guests_title')}</label>
        <input 
          type="number" 
          id="guest-count-input" 
          class="guest-count-input"
          min="1" max="50" value="${currentValue}" placeholder="2">
      </div>
    `;
  }

  if (step.type === "select") {
    return renderSelectOptions(step, scenario);
  }

  if (step.type === "calendar") {
    return renderCalendarPicker(scenario.id);
  }

  if (step.type === "input" && step.key === "contact") {
    return `
      <div class="contact-form">
        <label>${t('contactForm.nameLabel')}</label>
        <input type="text" id="contact-name" value="${state.contact.name || ''}" placeholder="${t('contactForm.namePlaceholder')}">

        <label>${t('contactForm.phoneLabel')}</label>
        <input type="tel" id="contact-phone" value="${state.contact.phone || ''}" placeholder="${t('contactForm.phonePlaceholder')}">
      </div>
    `;
  }

  // NEW: Lead Animation step — shows lead traveling from client to CRM to manager
  if (step.type === "animation") {
    return renderLeadAnimation();
  }

  // NEW: Manager View step — manager's perspective with confirm/assign actions
  if (step.type === "confirm") {
    return renderManagerView(step, scenario);
  }

   return `<p>${t(step.title_key)}</p>`;
}

function renderSelectOptions(step, scenario) {
  const state = getState();
  const dataKey = getDemoDataKeyForStep(step.key);
  const options = scenario.demoData?.[dataKey] || [];
  const currentSelection = state.scenarioSelections[step.key];

  // Handle both string and object options (new format with name/desc)
  return `
    <div class="option-grid">
      ${options.map(opt => {
        // Handle name_key (translated) or name (direct string like "Анна")
        let label, desc;
        if (typeof opt === "string") {
          label = opt;
        } else {
          label = opt.name_key ? t(opt.name_key) : opt.name;
          desc = opt.desc_key ? t(opt.desc_key) : (opt.specialty_key ? t(opt.specialty_key) : (opt.desc || ""));
        }
        const selected = currentSelection === label;
        
        return `
          <button
            class="option-card ${selected ? 'selected' : ''}"
            data-option-value="${label}">
            ${desc ? `<span class="opt-label">${label}</span><span class="opt-desc">${desc}</span>` : label}
          </button>
        `;
      }).join("")}
    </div>
  `;
}

// ===================== CALENDAR + TIME PICKER (Baymard-proven pattern) =====================

function renderCalendarPicker(scenarioId) {
  const state = getState();
  const calendarData = getCalendarData(scenarioId);
  
  // Current selections from store
  const selectedDateKey = state.scenarioSelections.date || null;
  const selectedTime = state.scenarioSelections[getCurrentStep().key] || "";

  // Group days into weeks for display (2 weeks of data)
  const week1 = calendarData.slice(0, 7);
  const week2 = calendarData.slice(7, 14);

  return `
    <div class="booking-calendar">
      <!-- Week selector tabs -->
      <div class="calendar-week-tabs">
        ${renderWeekTab(calendarData.slice(0,7), true)}
        ${renderWeekTab(calendarData.slice(7,14), false)}
      </div>

      <!-- Date selection grid -->
      <div class="date-grid" id="date-grid-1">
        ${week1.map(day => renderDateCell(day, selectedDateKey)).join("")}
      </div>
      <div class="date-grid date-grid-hidden" id="date-grid-2">
        ${week2.map(day => renderDateCell(day, selectedDateKey)).join("")}
      </div>

      <!-- Time slots (shown when date is selected) -->
      <div class="time-slots-section ${selectedDateKey ? 'visible' : ''}" id="time-slots-container">
        <p class="time-label" id="selected-date-label"></p>
        <div class="time-grid" id="time-grid"></div>
        ${!hasAvailableSlotsForDate(calendarData, selectedDateKey) && selectedDateKey 
          ? '<p class="no-slots-message">' + t('calendar.noSlotsMessage') + '</p>' 
          : ''}
      </div>

      <!-- Selected display -->
      <div class="selection-display ${selectedTime ? 'visible' : ''}" id="selection-display">
        <span class="sel-icon">📅</span>
        <span class="sel-text" id="selection-text"></span>
      </div>
    </div>
  `;

  function renderWeekTab(days, isActive) {
    const first = days[0];
    const last = days[days.length - 1];
    return `<button class="week-tab ${isActive ? 'active' : ''}" data-week="${isActive ? '1' : '2'}">
      ${first.dateLabel} — ${last.dateLabel}
    </button>`;
  }

  function renderDateCell(day, selectedKey) {
    const dateStr = formatDateKey(day.date);
    const isSelected = dateStr === selectedKey;
    const isAvailable = day.slots !== null && day.slots.length > 0;
    
    return `
      <button class="date-cell ${isSelected ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''}" 
              data-date="${dateStr}" title="${day.dateLabel}, ${getDayName(day.dayName)}">
        <span class="date-day">${day.dayName}</span>
        <span class="date-num">${day.shortDate}</span>
        ${isSelected ? '<span class="date-check">✓</span>' : ''}
      </button>
    `;
  }

  function hasAvailableSlotsForDate(data, dateKey) {
    const day = data.find(d => formatDateKey(d.date) === dateKey);
    return day && day.slots && day.slots.length > 0;
  }
}

function renderConfirmSummary(step, scenario) {
  const state = getState();

  return `
    <div class="confirm-summary">
      ${Object.entries(state.scenarioSelections).map(([key, value]) => {
        if (key === "date") return ""; // date is displayed inline with time
        const stepDef = scenario.steps.find(s => s.key === key);
        return `<p><strong>${stepDef ? t(stepDef.title_key) : key}:</strong> ${value}</p>`;
      }).join("")}
      <hr class="summary-divider">
      <div class="contact-form">
        <label>${t('contactForm.nameLabel')}</label>
        <input type="text" id="confirm-name" value="${state.contact.name || ''}" placeholder="${t('contactForm.namePlaceholder')}">

        <label>${t('contactForm.phoneLabel')}</label>
        <input type="tel" id="confirm-phone" value="${state.contact.phone || ''}" placeholder="${t('contactForm.phonePlaceholder')}">
      </div>
    </div>
  `;
}

// ===================== LEAD ANIMATION STEP =====================

function renderLeadAnimation() {
  return `
    <div class="lead-animation-container" id="lead-animation">
      <div class="animation-phases">
        <div class="phase phase-client active" data-phase="client">
          <span class="phase-icon">📝</span>
          <span class="phase-label">${t('steps.lead_submission_title')}</span>
        </div>
        <svg class="phase-connector connector-to-crm" viewBox="0 0 40 20">
          <line x1="0" y1="10" x2="40" y2="10" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4 2"/>
        </svg>
        <div class="phase phase-crm waiting" data-phase="crm">
          <span class="phase-icon">💼</span>
          <span class="phase-label">${t('steps.lead_crm_title')}</span>
        </div>
        <svg class="phase-connector connector-to-manager" viewBox="0 0 40 20">
          <line x1="0" y1="10" x2="40" y2="10" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4 2"/>
        </svg>
        <div class="phase phase-manager waiting" data-phase="manager">
          <span class="phase-icon">👤</span>
          <span class="phase-label">${t('steps.lead_notified_title')}</span>
        </div>
      </div>
    </div>
  `;
}

// ===================== MANAGER VIEW STEP =====================

function renderManagerView(step, scenario) {
  const state = getState();
  const selections = state.scenarioSelections;
  
  // Build summary of client request details
  let detailRows = '';
  if (selections.service || selections.style || selections.guests) {
    if (selections.service) detailRows += `<div class="detail-row"><span>${t('managerView.type')}:</span> <strong>${selections.service}</strong></div>`;
    if (selections.style) detailRows += `<div class="detail-row"><span>${t('managerView.requestType')}:</span> <strong>${selections.style}</strong></div>`;
    if (selections.guests) detailRows += `<div class="detail-row"><span>${t('managerView.guestCount')}:</span> <strong>${selections.guests} ${t('managerView.people')}</strong></div>`;
  }
  
  if (selections.specialist || selections.artist) {
    const specLabel = scenario.id.startsWith('beauty_') ? t('managerView.specialist') : 
                      scenario.id.startsWith('tattoo_') ? t('managerView.artist') : t('managerView.specialist');
    detailRows += `<div class="detail-row"><span>${specLabel}:</span> <strong>${selections.specialist || selections.artist}</strong></div>`;
  }
  
  if (selections.slot) {
    detailRows += `<div class="detail-row"><span>${t('managerView.dateTime')}:</span> <strong>${selections.slot}</strong></div>`;
  }
  
  if (selections.zone) {
    detailRows += `<div class="detail-row"><span>${t('managerView.location')}:</span> <strong>${selections.zone}</strong></div>`;
  }

  return `
    <div class="manager-view-container">
      <!-- Lead Status Header -->
      <div class="lead-header">
        <div class="lead-badge new">${t('managerView.newLead')}</div>
        <span class="lead-timestamp">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
      </div>

      <!-- Client Info Card -->
      <div class="client-info-card">
        <div class="info-section-title">${t('managerView.clientInfo')}</div>
        <div class="detail-row"><span>${t('contactForm.nameLabel')}:</span> <strong>${state.contact.name}</strong></div>
        <div class="detail-row"><span>${t('contactForm.phoneLabel')}:</span> <strong>${state.contact.phone}</strong></div>
      </div>

      <!-- Request Details -->
      <div class="request-details-card">
        <div class="info-section-title">${t('managerView.requestDetails')}</div>
        ${detailRows}
      </div>

      <!-- Action Buttons -->
      <div class="manager-actions">
        <button class="btn-manager-confirm" data-action="confirm-lead">
          ✓ ${t('managerView.confirmBtn')}
        </button>
        <button class="btn-manager-assign" data-action="assign-specialist">
          👤 ${t('managerView.assignBtn')}
        </button>
      </div>

      <!-- Status message area -->
      <div id="manager-status-message" class="status-message hidden"></div>
    </div>
  `;
}

// ===================== HELPERS =====================

function getDemoDataKeyForStep(stepKey) {
  const state = getState();
  const scenarioId = state.selectedScenarioId || "";

  // Context-aware mapping: tattoo uses "artists", beauty uses "specialists"
  if (stepKey === "specialist") {
    return scenarioId.startsWith("tattoo_") ? "artists" : "specialists";
  }

  const map = {
    service: "services",
    slot: "timeSlots", // calendar step doesn't use this anymore, but kept for safety
    style: "styles",
    guests: "guestCounts",
    zone: "zones"
  };
  return map[stepKey] || stepKey;
}

function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDayName(short) {
  const names = { "Нд": "Неділя", "Пн": "Понеділок", "Вт": "Вівторок", "Ср": "Середа", "Чт": "Четвер", "Пт": "П'ятниця", "Сб": "Субота" };
  return names[short] || short;
}

function getDayLabel(dateKey) {
  const parts = dateKey.split('-');
  const d = new Date(parts[0], parseInt(parts[1])-1, parseInt(parts[2]));
  const today = new Date();
  today.setHours(0,0,0,0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

   if (d.getTime() === today.getTime()) return t('calendar.today');
   if (d.getTime() === tomorrow.getTime()) return t('calendar.tomorrow');
  
  return `${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')} ${getMonthName(d.getMonth())}`;
}

function getMonthName(m) {
  const months = ["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];
  return months[m];
}

// ===================== FLOW LISTENERS =====================

function attachFlowListeners(root) {
  const currentStep = getCurrentStep();

  // BACK button — return to showcase
  root.querySelector("[data-action='back']")?.addEventListener("click", () => {
    document.dispatchEvent(new CustomEvent("go-to-showcase"));
  });

  // PREV STEP button
  root.querySelector("[data-action='prev-step']")?.addEventListener("click", () => {
    document.dispatchEvent(new CustomEvent("prev-step"));
  });

  // NEXT STEP button — with validation for select steps
  const nextBtn = root.querySelector("[data-action='next-step']");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const currentState = getState();

      // For select-type steps, must have chosen an option first
      if (currentStep.type === "select" && !currentState.scenarioSelections[currentStep.key]) {
        shakeElement(root.querySelector(".option-grid"));
        return;
      }

      // For guest count step (number input), must enter valid number 1-50  
      if (currentStep.key === "guests" && (!currentState.scenarioSelections.guests || parseInt(currentState.scenarioSelections.guests) < 1)) {
        const guestInput = root.querySelector("#guest-count-input");
        if (guestInput) shakeElement(guestInput);
        return;
      }

      // For calendar step, must have selected date + time
      if (currentStep.type === "calendar") {
        if (!currentState.scenarioSelections.date || !currentState.scenarioSelections[currentStep.key]) {
          shakeElement(root.querySelector(".booking-calendar"));
          return;
        }
      }

      document.dispatchEvent(new CustomEvent("next-step"));
    });
  }

  // SUBMIT button on confirm step — calls store directly (async)
  const submitBtn = root.querySelector("[data-action='submit-scenario']");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const currentState = getState();
      if (!currentState.contact.name || !currentState.contact.phone) {
        shakeElement(root.querySelector(".contact-form"));
        return;
      }
      submitScenario();
    });
  }

  // OPTION selection — select an option card
  root.querySelectorAll(".option-card").forEach(btn => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.optionValue;
      document.dispatchEvent(new CustomEvent("select-option", { detail: { value } }));

      // AUTO-ADVANCE to next step after a short delay (demo UX improvement)
      // Fixes "stuck on step 1" issue — user doesn't need to find/remember "Next" button
      if (currentStep.type === "select") {
        setTimeout(() => {
          document.dispatchEvent(new CustomEvent("next-step"));
        }, 400);
      }
    });
  });

  // GUEST COUNT INPUT (pub_reservation guests step) — also auto-advance on valid input
  const guestInput = root.querySelector("#guest-count-input");
  if (guestInput) {
    guestInput.addEventListener("change", () => {
      const val = parseInt(guestInput.value);
      if (!isNaN(val) && val >= 1 && val <= 50) {
        document.dispatchEvent(new CustomEvent("select-option", { detail: { value: String(val) } }));
      }
    });
    
    // Also save on blur for smoother UX — auto-advance if valid  
    guestInput.addEventListener("blur", () => {
      const val = parseInt(guestInput.value);
      if (!isNaN(val) && val >= 1 && val <= 50) {
        document.dispatchEvent(new CustomEvent("select-option", { detail: { value: String(val) } }));
        setTimeout(() => {
          document.dispatchEvent(new CustomEvent("next-step"));
        }, 400);
      }
    });
    
    // Set initial value from state if exists  
    const currentState = getState();
    if (currentState.scenarioSelections[currentStep.key]) {
      guestInput.value = currentState.scenarioSelections[currentStep.key];
    }
  }

  // CALENDAR: week tab switching
  root.querySelectorAll(".week-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const week = tab.dataset.week;
      
      // Update active tab
      root.querySelectorAll(".week-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      // Show/hide grids
      root.getElementById("date-grid-1").classList.toggle("date-grid-hidden", week !== "1");
      root.getElementById("date-grid-2").classList.toggle("date-grid-hidden", week !== "2");
    });
  });

  // CALENDAR: date selection
  root.querySelectorAll(".date-cell:not(.unavailable)").forEach(cell => {
    cell.addEventListener("click", () => {
      const dateKey = cell.dataset.date;

      // Store date selection in store  
      document.dispatchEvent(new CustomEvent("set-date-selection", { detail: { dateKey } }));

      // Update UI immediately for responsiveness
      root.querySelectorAll(".date-cell").forEach(c => c.classList.remove("selected"));
      cell.classList.add("selected");

      // SIMPLIFIED DEMO MODE: Auto-select default time when date is clicked  
      // No need for complex time slot picker in a showcase demo — just show process works
      const scenario = getSelectedScenario();
      if (scenario && getCurrentStep().key === "slot") {
        document.dispatchEvent(new CustomEvent("set-time-selection", { detail: { value: "14:00" } }));
      }

      // Show confirmation that date+time is selected  
      const display = root.getElementById("selection-display");
      const textEl = root.getElementById("selection-text");
      if (display && textEl) {
        display.classList.add("visible");
        textEl.textContent = `${getDayLabel(dateKey)}, 14:00`;
      }
    });
  });

  // CONTACT inputs — track name/phone changes
  const nameInput = root.querySelector("#contact-name") || root.querySelector("#confirm-name");
  const phoneInput = root.querySelector("#contact-phone") || root.querySelector("#confirm-phone");

  if (nameInput) {
    nameInput.addEventListener("input", (e) => {
      document.dispatchEvent(new CustomEvent("set-contact", { detail: { field: "name", value: e.target.value } }));
    });
  }
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      document.dispatchEvent(new CustomEvent("set-contact", { detail: { field: "phone", value: e.target.value } }));
    });
  }

  // NEW: Lead Animation step — auto-play animation then advance to manager view
  if (currentStep.type === "animation") {
    playLeadAnimation(root);
  }

  // NEW: Manager View step — handle confirm/assign buttons
  if (currentStep.type === "confirm" && currentStep.key === "manager_view") {
    const confirmBtn = root.querySelector("[data-action='confirm-lead']");
    const assignBtn = root.querySelector("[data-action='assign-specialist']");

    if (confirmBtn) {
      confirmBtn.addEventListener("click", () => {
        showManagerStatus(root, t('managerView.confirmed'), "success");
        setTimeout(() => submitScenario(), 800);
      });
    }
    if (assignBtn) {
      assignBtn.addEventListener("click", () => {
        showManagerStatus(root, t('managerView.assigned'), "info");
        setTimeout(() => submitScenario(), 800);
      });
    }
  }
}

// Play lead animation sequence: client → CRM → manager notified → auto-advance to next step
function playLeadAnimation(root) {
  const phases = root.querySelectorAll(".phase");
  const connectors = root.querySelectorAll(".phase-connector");
  
  if (phases.length === 0) return;

  // Phase 1 already active from render
  
  // Phase 2: CRM receives lead (~1.5s in)
  setTimeout(() => {
    connectors[0]?.classList.add("active");
    phases[1]?.classList.remove("waiting");
    phases[1]?.classList.add("active", "pulse-in");
    
    // Phase 3: Manager notified (~2.8s in)
    setTimeout(() => {
      connectors[1]?.classList.add("active");
      phases[2]?.classList.remove("waiting");
      phases[2]?.classList.add("active", "pulse-in");

      // Auto-advance to manager_view step after animation completes (~3.5s total)
      setTimeout(() => {
        document.dispatchEvent(new CustomEvent("next-step"));
      }, 700);
    }, 1300);
  }, 1200);
}

// Show status message in manager view
function showManagerStatus(root, message, type = "info") {
  const msgEl = root.querySelector("#manager-status-message");
  if (!msgEl) return;
  
  msgEl.textContent = message;
  msgEl.className = `status-message visible ${type}`;
}

function showTimeSlots(root, dateKey) {
  const calendarData = getCalendarData(getSelectedScenario().id);
  const day = calendarData.find(d => formatDateKey(d.date) === dateKey);
  
  if (!day || !day.slots || day.slots.length === 0) {
    root.getElementById("time-slots-container").classList.add("visible");
    root.querySelector(".no-slots-message")?.remove();
    const msg = document.createElement("p");
    msg.className = "no-slots-message";
    msg.textContent = t('calendar.noSlotsMessage');
    root.getElementById("time-grid").after(msg);
    return;
  }

  // Update label
  const labelEl = root.getElementById("selected-date-label");
  if (labelEl) {
    labelEl.textContent = `Доступний час: ${getDayLabel(dateKey)}`;
  }

  // Render time grid
  const timeGrid = root.getElementById("time-grid");
  if (!timeGrid) return;
  
  const state = getState();
  const currentStep = getCurrentStep();
  const selectedTime = state.scenarioSelections[currentStep.key] || "";

  timeGrid.innerHTML = day.slots.map(time => `
    <button class="time-slot ${selectedTime === time ? 'selected' : ''}" 
            data-time="${time}">
      ${time}
    </button>
  `).join("");

  // Show section
  root.getElementById("time-slots-container").classList.add("visible");

  // Attach listeners to new time slots
  timeGrid.querySelectorAll(".time-slot").forEach(slot => {
    slot.addEventListener("click", () => {
      const time = slot.dataset.time;
      
      // Update UI immediately
      timeGrid.querySelectorAll(".time-slot").forEach(s => s.classList.remove("selected"));
      slot.classList.add("selected");

      // Store in store via set-time-selection event
      const fullValue = `${getDayLabel(dateKey)} ${time}`;
      document.dispatchEvent(new CustomEvent("set-time-selection", { detail: { value: fullValue } }));

      console.log("[CALENDAR] Time selected:", time);
    });
  });
}

// Visual feedback helper — shake animation for validation errors
function shakeElement(el) {
  if (!el || !el.style) return;
  el.style.animation = "none";
  void el.offsetHeight; // force reflow
  el.style.animation = "shake 0.4s ease";
  setTimeout(() => { el.style.animation = ""; }, 400);
}

// ===================== OPERATIONS VIEW SCREEN =====================

function renderOperationsViewScreen(root) {
  const state = getState();
  const obj = state.createdObject;

  root.innerHTML = `
    <div class="flow-screen">
      ${renderHeader()}
      <div class="flow-container">
        <button class="back-btn" data-action="back">${t('flow.backBtn')}</button>
        
        <h2>Операційна панель</h2>

        <div class="step-content operations-card">
          <h3>${obj?.id || "demo_123456"}</h3>
          <p><strong>Тип:</strong> ${obj.type}</p>
          <p><strong>Статус:</strong> <span class="status-badge new">${obj.status}</span></p>
          <hr class="summary-divider">
          <div style="margin-top: 16px;">
            <h4>Деталі заявки</h4>
            ${Object.entries(state.scenarioSelections).map(([key, value]) => 
              `<p><strong>${key}:</strong> ${value}</p>`
            ).join("")}
          </div>
          <hr class="summary-divider">
          <div style="margin-top: 16px;">
            <h4>Контакти</h4>
            <p><strong>Ім'я:</strong> ${state.contact.name}</p>
            <p><strong>Телефон:</strong> ${state.contact.phone}</p>
          </div>
        </div>

        <div class="flow-actions">
          <button class="btn-secondary" data-action="back">${t('flow.backBtn')}</button>

        <!-- CTA Section — Want this for your business? -->
        <div style="margin-top: 28px; padding: 24px; border-radius: 16px; background: linear-gradient(135deg, rgba(37,99,235,0.15), rgba(59,130,246,0.1)); border: 1px solid rgba(37,99,235,0.3); text-align: center;">
          <h3 style="font-size: 1rem; color: #e4e7eb; margin-bottom: 8px; letter-spacing: 0.02em;">Хочете таке для свого бізнесу?</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">Залишай свої дані в Telegram боті — ми зв'яжемося з вами!</p>
          <a href="https://t.me/DirectlessBot" target="_blank" rel="noopener" class="btn-primary">🚀 Запускати в Directless Bot</a>
        </div>

      </div>
    </div>
  `;

  root.querySelector("[data-action='back']")?.addEventListener("click", () => {
    document.dispatchEvent(new CustomEvent("go-to-showcase"));
  });
}


// ===================== ABOUT US SCREEN =====================

function renderAboutScreen(root) {
  root.innerHTML = `
    <div class="about-page">
      ${renderAboutHeader()}
      <div class="about-pcb" aria-hidden="true"></div>
      
      <!-- Hero: Who We Are -->
      <section class="about-hero scroll-reveal">
        <h1>Ми — Directless</h1>
        <p class="hero-subtitle">Команда з України, яка будує новий стандарт бізнес-автоматизації.</p>
        <div class="flag-accent">🇺🇦 Made with purpose from Ukraine</div>
      </section>

      <!-- Our Story -->
      <section class="about-story scroll-reveal">
        <h2>Хто ми насправді</h2>
        <p class="story-text">Ми не "ще одна IT-компанія". Ми — інженери, дизайнери та бізнес-консультанти,
           які втомилися бачити як малий та середній бізнес втрачає клієнтів через хаотичні процеси.
        </p>
        <p class="story-text">Наша історія почалася просто: побачили проблему → вирішили її системно. 
           І тепер робимо це для кожного, хто хоче працювати розумніше.
        </p>
      </section>

      <!-- Mission -->
      <section class="about-mission scroll-reveal">
        <h2>Наша місія</h2>
        <div class="mission-content">
          <blockquote>"Зробити бізнес-автоматизацію доступною, прозорою та реально корисною — 
            не як витрату, а як інвестицію в стабільність."
          </blockquote>
        </div>
      </section>

      <!-- Three Tiers (CHARTER v2 / D-0005) -->
      <section class="about-tiers scroll-reveal">
        <h2>Три рівні рішень</h2>
        <p class="tiers-intro">Рівні відрізняються <strong>обсягом рішення</strong>, а не якістю. Якість на всіх рівнях однакова — кожен продукт проходить той самий контроль.</p>
        <div class="tiers-grid">
          <div class="tier-card">
            <span class="tier-badge">START</span>
            <h3>Повноцінний бот</h3>
            <p>Для бізнесу, якому достатньо бота: запис, заявки, FAQ, нагадування, база клієнтів, адмін-панель. Швидко, передбачувано, доступно.</p>
          </div>
          <div class="tier-card">
            <span class="tier-badge">BUSINESS</span>
            <h3>Система під ваш процес</h3>
            <p>Кастомні сценарії, CRM-об'єкти, менеджерський погляд, нагадування клієнтам, 1 інтеграція на вибір. Веде особисто CEO.</p>
          </div>
          <div class="tier-card">
            <span class="tier-badge">PARTNER</span>
            <h3>Повна система</h3>
            <p>Багатоканальні потоки, розширена аналітика, AI-підказки, пріоритетна підтримка. Для складних процесів і кількох локацій.</p>
          </div>
        </div>
        <div class="tiers-note">
          <strong>Одне ядро, багато поверхонь:</strong> той самий код → різний бізнес. А живі демо — beauty, tattoo, bar, barber — ви можете пройти прямо на вітрині.
        </div>
      </section>

      <!-- Values -->
      <section class="about-values scroll-reveal">
        <h2>Чому ми так працюємо</h2>
        <div class="values-grid">
          <div class="value-card">
            <span class="value-icon">🎯</span>
            <h3>Конкретика замість порожнечі</h3>
            <p>Жодних шаблонів "під усіх". Кожен кейс — індивідуальний підхід, реальні процеси вашого бізнесу.</p>
          </div>
          <div class="value-card">
            <span class="value-icon">⚡</span>
            <h3>Швидкість без компромісів</h3>
            <p>Від ідеї до роботи — тижнями, не місяцями. Результат, який бачите відразу.</p>
          </div>
          <div class="value-card">
            <span class="value-icon">🤝</span>
            <h3>Прозорість у всьому</h3>
            <p>Ви завжди знаєте що відбувається, який наступний крок і до якого результату йдемо.</p>
          </div>
        </div>
      </section>

      <!-- Problems We Solve -->
      <section class="about-problems scroll-reveal">
        <h2>Проблеми, з якими ми стикалися і вирішили</h2>
        <p class="problems-intro">Саме ці болі натхнули нас створити Directless Business OS:</p>
        <div class="problem-grid">
          ${renderProblemCard("multi_channel", "Заявки розкидані по каналах", "Instagram, Telegram, сайт і телефон не складаються в одну картину.")}
          ${renderProblemCard("no_next_step", "Команда діє хаотично", "Ліди є, але незрозуміло хто, що і коли має зробити далі.")}
          ${renderProblemCard("owner_blind", "Власник не бачить систему", "Є активність, але немає управлінського погляду на бізнес.")}
        </div>
      </section>

      <!-- How We Optimize -->
      <section class="about-process scroll-reveal">
        <h2>Як ми оптимізуємо ваш процес</h2>
        <div class="process-flow">
          ${renderProcessStep("🎯", "Аудит", "Вивчаємо ваш бізнес, болі, процеси. Без шаблонів.")}
          ${renderProcessArrow("→")}
          ${renderProcessStep("⚙️", "Проектування", "Створюємо індивідуальну Business OS під ваші потреби.")}
          ${renderProcessArrow("→")}
          ${renderProcessStep("🚀", "Запуск", "Впроваджуємо, тестуємо, налаштовуємо — все працює з першого дня.")}
          ${renderProcessArrow("→")}
          ${renderProcessStep("📈", "Ріст", "Аналізуємо метрики, оптимізуємо процеси, масштабуємо рішення.")}
        </div>
      </section>

      <!-- Split Screen Comparison -->
      <section class="about-comparison scroll-reveal">
        <h2>Як це працює на практиці</h2>
        <div class="comparison-container">
          <div class="comparison-side without">
            <h3>❌ Без системи</h3>
            ${renderComparisonItem("Заявка в Instagram Stories", "Клієнт пише у Direct")}
            ${renderComparisonItem("Менеджер копіює дані вручну", "Помилки, затримки")}
            ${renderComparisonItem("Забув відповісти або підтвердити", "Клієнт втрачений")}
          </div>
          <div class="comparison-divider"><span>VS</span></div>
          <div class="comparison-side with">
            <h3>✅ З Directless Business OS</h3>
            ${renderComparisonItem("Структурована форма запису", "Всі дані автоматично")}
            ${renderComparisonItem("Авто-CRM об'єкт миттєво створено", "Ніяких ручних ввідів")}
            ${renderComparisonItem("Менеджер отримує сповіщення", "Реальний час, жодної заявки не губиться")}
          </div>
        </div>
      </section>

      <!-- Interactive Problem Mapper -->
      <section class="about-mapper scroll-reveal">
        <h2>Оберіть свою проблему — побачите рішення</h2>
        <p class="mapper-subtitle">Прогрійте як сценарій або залиште заявку, якщо вашого кейсу немає в списку.</p>
        <div class="mapper-grid">
          ${renderMapperCard("Заявки розкидані по каналах", "booking", "Booking flow + CRM object + Auto-routing")}
          ${renderMapperCard("Команда не бачить наступну дію", "consultation", "Task assignment + Status tracking + Notifications")}
          ${renderMapperCard("Власник не бачить повної картини", "reservation", "Dashboard analytics + Lead pipeline + Reports")}
        </div>
        <div class="mapper-cta">
          <p>Не знайшли свою проблему?</p>
          <a href="https://t.me/DirectlessBot" target="_blank" rel="noopener" class="btn-primary mapper-btn">
            ✍️ Залишити заявку — зв'яжемося напряму
          </a>
        </div>
      </section>

      <!-- CTA Footer -->
      <section class="about-cta scroll-reveal">
        <h2>Готові до інновацій?</h2>
        <p>Ми створюємо Business OS, яка працює на ваш бізнес 24/7.</p>
        ${renderSharedCtaActions('✍️ Замовити Business OS')}
      </section>
    </div>`;

  // PCB micro-circuit layer — same brand style as the homepage
  const aboutPcb = root.querySelector('.about-pcb');
  if (aboutPcb) mountPCB(aboutPcb, 'about');
}

// ===================== FOR PARTNERS SCREEN =====================

function renderPartnersScreen(root) {
  root.innerHTML = `
    <div class="about-page">
      ${renderAboutHeader()}
      <div class="about-pcb" aria-hidden="true"></div>

      <!-- Hero -->
      <section class="about-hero scroll-reveal">
        <h1>Для партнерів</h1>
        <p class="hero-subtitle">Directless будує цифрові системи для локального бізнесу. Ми відкриті до співпраці — але спочатку чесний research, а не швидка угода.</p>
        <div class="flag-accent">🤝 Referral · Joint sales · White-label · Integration</div>
      </section>

      <!-- Who we are (short) -->
      <section class="about-story scroll-reveal">
        <h2>Хто ми — коротко для партнера</h2>
        <p class="story-text">Повноцінні Telegram-боти (запис, заявки, FAQ, нагадування, база клієнтів) та повні Business OS (сценарії під процес, CRM, менеджерський погляд, аналітика).
           <strong>Одне ядро, багато поверхонь:</strong> той самий код → різний бізнес.</p>
        <p class="story-text">Живі демо: beauty, tattoo, bar, barber. Ви можете показувати їх своїм клієнтам — це працюючі боти, а не скріншоти.</p>
      </section>

      <!-- Partnership options (research) -->
      <section class="about-values scroll-reveal">
        <h2>Варіанти співпраці (research)</h2>
        <div class="values-grid">
          <div class="value-card">
            <span class="value-icon">🔗</span>
            <h3>Реферальна</h3>
            <p>Партнер приводить клієнта, отримує відсоток від угоди. Просто, швидко, без передачі контролю. <strong>Основний вектор.</strong></p>
          </div>
          <div class="value-card">
            <span class="value-icon">🤝</span>
            <h3>Спільні продажі</h3>
            <p>Агентство, IT-компанія або бухгалтерська служба рекомендує нас як експертів по автоматизації. <strong>Основний вектор.</strong></p>
          </div>
          <div class="value-card">
            <span class="value-icon">🏷️</span>
            <h3>White-label</h3>
            <p>Партнер продає наші рішення під своїм брендом. Розглядаємо обережно: якість завжди наша відповідальність.</p>
          </div>
        </div>
        <div class="tiers-note">
          <strong>Технічна інтеграція</strong> (вбудовування бота/CRM у продукт партнера) — розглядаємо на пізнішому етапі.
        </div>
      </section>

      <!-- Our position -->
      <section class="about-mission scroll-reveal">
        <h2>Наша позиція</h2>
        <div class="mission-content">
          <blockquote>"Якість — наша відповідальність завжди. Навіть у white-label ми не передаємо контроль за якістю. Кінцевий клієнт має знати, хто будує і хто відповідає."</blockquote>
        </div>
      </section>

      <!-- What partner gets -->
      <section class="about-problems scroll-reveal">
        <h2>Що отримує партнер (орієнтовно)</h2>
        <div class="problem-grid">
          ${renderProblemCard("demos", "Живі демо", "Beauty / tattoo / bar / barber — для показу своїм клієнтам.")}
          ${renderProblemCard("materials", "Матеріали", "One-pager, FAQ та демо-посилання на showcase для комунікації.")}
          ${renderProblemCard("priority", "Пріоритетна комунікація", "Пряма лінія з командою Directless.")}
        </div>
      </section>

      <!-- What we ask -->
      <section class="about-comparison scroll-reveal">
        <h2>Що ми просимо від партнера</h2>
        <div class="comparison-container">
          <div class="comparison-side with">
            <h3>✅ Чесна співпраця</h3>
            ${renderComparisonItem("Directless будує, Directless відповідає за якість", "Прозоре позиціонування")}
            ${renderComparisonItem("Не обіцяти клієнту того, чого немає в SERVICES", "Чесні обіцянки")}
            ${renderComparisonItem("Повна картина бізнесу клієнта для аудиту", "Якісний старт")}
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="about-cta scroll-reveal">
        <h2>Почнемо розмову</h2>
        <p>Розкажіть: хто ваші клієнти, що ви продаєте, де бачите нашу цінність. Ми пропонуємо формат співпраці та умови.</p>
        ${renderSharedCtaActions('✍️ Написати нам')}
        <p class="partners-disclaimer" style="margin-top:16px; font-size:0.8rem; color:var(--text-muted);">
          ⚠️ Це research-матеріал, а не фінальна модель. Конкретні умови визначаються індивідуально після розмови.
        </p>
      </section>
    </div>`;

  // PCB micro-circuit layer — same brand style as the homepage
  const partnersPcb = root.querySelector('.about-pcb');
  if (partnersPcb) mountPCB(partnersPcb, 'partners');
}

function renderAboutHeader() {
  return `
    <header class="app-header about-header">
      <div class="logo">
        <img class="logo-d" src="../assets/logo-d.jpg" alt="Directless"/>
        <span>Directless</span>
      </div>
      <nav class="header-nav">
        <a href="#" data-action="showcase" class="${getState().screen === 'showcase' ? 'active' : ''}">Вітрина кейсів</a>
        <a href="#" data-action="partners" class="${getState().screen === 'partners' ? 'active' : ''}">Партнерам</a>
      </nav>
    </header>`;
}

function renderProblemCard(id, title, description) {
  return `
    <div class="problem-card" data-problem="${id}">
      <div class="problem-icon">⚠️</div>
      <h3>${title}</h3>
      <p>${description}</p>
    </div>`;
}

function renderProcessStep(icon, title, desc) {
  return `
    <div class="process-step">
      <div class="step-icon">${icon}</div>
      <h3>${title}</h3>
      <p>${desc}</p>
    </div>`;
}

function renderProcessArrow(dir) {
  return `<div class="process-arrow">${dir}</div>`;
}

function renderComparisonItem(title, desc) {
  return `
    <div class="comparison-item">
      <strong>${title}</strong>
      <span>${desc}</span>
    </div>`;
}

function renderMapperCard(problemTitle, scenarioType, solution) {
  return `
    <div class="mapper-card" data-scenario-type="${scenarioType}">
      <h3>❓ ${problemTitle}</h3>
      <p class="solution-text">✅ Рішення: ${solution}</p>
      <button class="demo-btn mapper-demo-btn" data-start-type="${scenarioType}">Програти як сценарій →</button>
    </div>`;
}

// ===================== CONFIRM SCREEN (Dual Lens + Timeline) =====================

function renderConfirmScreen(root) {
  const state = getState();
  const obj = state.createdObject || {};
  const lens = state.lens || "client";

  root.innerHTML = `
    <div class="confirm-screen">
      ${renderAboutHeader()}
      
      <div class="confirm-layout">
        <!-- Dual Lens Toggle -->
        <div class="lens-toggle-container">
          <h2>🔁 Переключити погляд</h2>
          <p class="toggle-subtitle">Бачте як це працює з обох боків?</p>
          <div class="lens-toggle-switch">
            <button class="lens-btn ${lens === 'client' ? 'active' : ''}" data-lens="client">👤 Клієнт</button>
            <div class="toggle-slider"></div>
            <button class="lens-btn ${lens === 'manager' ? 'active' : ''}" data-lens="manager">💼 Менеджер в CRM</button>
          </div>
        </div>

        <!-- Live Timeline -->
        <div class="live-timeline">
          <h3>📋 Що сталося з вашою заявкою</h3>
          ${renderTimelineItem("✅", "Клієнт залишив заявку", `Ви щойно: ${state.contact.name}`, true)}
          ${renderTimelineItem("⚡", "CRM створила об\'єкт", `ID: ${obj.id || "demo_" + Math.random().toString(36).substr(2,9)}`, true)}
          ${renderTimelineItem("📱", "Менеджер отримав сповіщення", `"Нова заявка!" — миттєво в Telegram/CRM`, lens === 'manager' ? true : false)}
          ${renderTimelineItem(lens === 'manager' ? "✅" : "⏳", "Заявку підтверджено, майстер призначений", `Статус: ${(obj.status || "pending")}`, lens === 'manager' ? true : false)}
          ${renderTimelineItem("🔔", "Нагадування клієнту за 24h (SMS/Push)", "Автоматично — жодного no-show", false)}
        </div>

        <!-- Client View -->
        <div class="view-panel client-view ${lens === 'client' ? 'active' : ''}">
          <div class="success-icon">✅</div>
          <h2>Заявку прийнято!</h2>
          <p class="sub-text">Ваша заявка зафіксована в системі. Очікуйте підтвердження.</p>

          <div class="confirm-card">
            <h3>Деталі</h3>
            ${Object.entries(state.scenarioSelections || {}).map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`).join("")}
            <hr class="summary-divider">
            <p><strong>Контакт:</strong> ${state.contact.name}, ${state.contact.phone}</p>
          </div>

          <!-- Notification Preview -->
          <div class="notification-preview">
            <h3>📱 Що ви отримаєте</h3>
            <div class="phone-mockup">
              <div class="sms-bubble">
                <p><strong>Directless:</strong></p>
                <p>Ваша заявка прийнята! ID: ${obj.id || "#demo_123"}</p>
                <p>Очікуйте підтвердження від менеджера.</p>
              </div>
            </div>
          </div>

          <div class="flow-actions">
            <button class="btn-secondary" data-action="back">${t('flow.backBtn')}</button>

        <!-- CTA Section — Want this for your business? -->
        <div style="margin-top: 28px; padding: 24px; border-radius: 16px; background: linear-gradient(135deg, rgba(37,99,235,0.15), rgba(59,130,246,0.1)); border: 1px solid rgba(37,99,235,0.3); text-align: center;">
          <h3 style="font-size: 1rem; color: #e4e7eb; margin-bottom: 8px; letter-spacing: 0.02em;">Хочете таке для свого бізнесу?</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">Залишай свої дані в Telegram боті — ми зв'яжемося з вами!</p>
          <a href="https://t.me/DirectlessBot" target="_blank" rel="noopener" class="btn-primary">🚀 Запускати в Directless Bot</a>
        </div>

        </div>

        <!-- Manager View (CRM Dashboard) -->
        <div class="view-panel manager-view ${lens === 'manager' ? 'active' : ''}">
          <h2>💼 CRM Dashboard — Менеджер</h2>
          
          <div class="crm-lead-list">
            <div class="crm-header-bar">
              <span>📋 Всі заявки (3)</span>
              <div class="crm-filters">
                <button class="crm-filter active">NEW</button>
                <button class="crm-filter">CONFIRMED</button>
              </div>
            </div>
            
            <!-- Our Lead Card -->
            <div class="crm-lead-card new-lead">
              <div class="lead-badge new">NEW</div>
              <h3>${obj.scenarioId || "booking"}</h3>
              <p><strong>${state.contact.name}</strong> • ${state.contact.phone}</p>
              ${Object.entries(state.scenarioSelections || {}).map(([key, value]) => `<span class="lead-tag">${value}</span>`).join("")}
              <div class="lead-actions">
                <button class="crm-action-btn confirm-lead">✅ Підтвердити</button>
                <button class="crm-action-btn assign-lead">👤 Призначити майстра</button>
              </div>
            </div>

            <!-- Other Demo Leads -->
            ${renderDemoLeadCard("consultation", "Олександр К.", "+380 97 123", ["Fine Line", "Середа 14:00"], "confirmed")}
            ${renderDemoLeadCard("reservation", "Марія Л.", "+380 67 765", ["4 гості", "П\'ятниця 19:00"], "pending")}
          </div>

          <!-- Manager Notification -->
          <div class="notification-preview">
            <h3>💼 Що отримав менеджер</h3>
            <div class="telegram-mockup">
              <div class="tg-message new-lead-msg">
                <p><strong>🔔 Directless CRM:</strong></p>
                <p>НОВА ЗАЯВКА!</p>
                <p>${obj.scenarioId || "booking"}</p>
                <p>Клієнт: ${state.contact.name}, ${state.contact.phone}</p>
              </div>
            </div>
          </div>

          <div class="flow-actions">
            <button class="btn-secondary" data-lens="client-btn">👤 Переключитися на погляд клієнта</button>

        <!-- CTA Section — Want this for your business? -->
        <div style="margin-top: 28px; padding: 24px; border-radius: 16px; background: linear-gradient(135deg, rgba(37,99,235,0.15), rgba(59,130,246,0.1)); border: 1px solid rgba(37,99,235,0.3); text-align: center;">
          <h3 style="font-size: 1rem; color: #e4e7eb; margin-bottom: 8px; letter-spacing: 0.02em;">Хочете таке для свого бізнесу?</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">Залишай свої дані в Telegram боті — ми зв'яжемося з вами!</p>
          <a href="https://t.me/DirectlessBot" target="_blank" rel="noopener" class="btn-primary">🚀 Запускати в Directless Bot</a>
        </div>

        </div>
      </div>
    </div>`;

  // Attach listeners for lens toggle
  root.querySelectorAll("[data-lens]").forEach(btn => {
    btn.addEventListener("click", () => {
      const newLens = btn.dataset.lens === "manager-btn" ? "manager" : (btn.dataset.lens === "client-btn" ? "client" : btn.dataset.lens);
      console.log("[CONFIRM] Switching lens to:", newLens);
      document.dispatchEvent(new CustomEvent("switch-lens", { detail: { lens: newLens } }));
    });
  });

  root.querySelector("[data-action='back']")?.addEventListener("click", () => {
    document.dispatchEvent(new CustomEvent("go-to-showcase"));
  });
}

function renderTimelineItem(icon, title, desc, isActive) {
  return `
    <div class="timeline-item ${isActive ? 'active' : ''}">
      <span class="timeline-icon">${icon}</span>
      <div class="timeline-content">
        <strong>${title}</strong>
        <p>${desc}</p>
      </div>
    </div>`;
}

function renderDemoLeadCard(type, name, phone, tags, status) {
  return `
    <div class="crm-lead-card ${status === 'confirmed' ? 'confirmed' : ''}">
      <div class="lead-badge ${status}">${status.toUpperCase()}</div>
      <h3>${type}</h3>
      <p><strong>${name}</strong> • ${phone}</p>
      ${tags.map(t => `<span class="lead-tag">${t}</span>`).join("")}
    </div>`;
}
