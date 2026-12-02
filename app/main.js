import { renderApp } from "./screens/screens.js?v=78-partners";
import { 
  subscribe, startScenario as storeStartScenario, goToShowcase as storeGoToShowcase, goToAbout, goToPartners, nextStep, prevStep, 
  selectOption, setDateSelection, setTimeSelection, setContact, setFilter, switchLens
} from "./state/store.js?v=71-partners";

const root = document.querySelector("#app");

// Store subscription — re-render on state change
subscribe(() => renderApp(root));
renderApp(root);

// ═══════════════════════════════════════
// Theme-Specific Transition Animations   */
// Beauty Dissolve / Tattoo FlipSketch / Pub DoorSlide
// ═══════════════════════════════════════

// Get theme type for scenario ID
function getThemeForScenario(scenarioId) {
  if (scenarioId.startsWith("beauty_")) return "beauty";
  if (scenarioId.startsWith("tattoo_")) return "tattoo";
  if (scenarioId.startsWith("pub_")) return "barpub";
  return null;
}

// ─── SCENARIO TRANSITION (click) — SOFT & SIMPLE, ONE PRINCIPLE FOR ALL 3 ───
// The heavy themed spread lives on HOVER (see the veil below). The click
// transition is deliberately gentle: the page blurs, a soft light flash
// blooms from the card with a few light glints, then everything resolves
// into the scenario. Same timing for every scenario.
const ST_DURATION = 3500;

function stCardCenter(scenarioId) {
  const card = document.querySelector('.scenario-card[data-scenario="' + scenarioId + '"]');
  if (card) {
    const r = card.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

// Per-theme art inside the spreading circle. Same engine, same speed —
// only the design differs (beauty=blooming, tattoo=ink drawing, bar=beer splash).
function stContent(theme) {
  if (theme === "beauty") {
    return `
      <svg class="st-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path class="st-grow" pathLength="1" d="M720 900 C 700 700, 760 560, 720 420 C 690 320, 740 220, 720 120"/>
        <path class="st-grow" pathLength="1" d="M720 620 C 600 560, 520 480, 470 380"/>
        <path class="st-grow" pathLength="1" d="M720 500 C 850 450, 940 380, 990 280"/>
        <path class="st-grow" pathLength="1" d="M720 380 C 620 330, 560 260, 540 180"/>
        <path class="st-grow" pathLength="1" d="M720 300 C 820 260, 880 200, 900 120"/>
        <circle class="st-bloom" cx="470" cy="380" r="14"/>
        <circle class="st-bloom" cx="990" cy="280" r="16"/>
        <circle class="st-bloom" cx="540" cy="180" r="12"/>
        <circle class="st-bloom" cx="900" cy="120" r="14"/>
        <circle class="st-bloom" cx="720" cy="120" r="18"/>
        <circle class="st-bloom" cx="600" cy="470" r="10"/>
        <circle class="st-bloom" cx="850" cy="430" r="10"/>
      </svg>`;
  }
  if (theme === "tattoo") {
    return `
      <svg class="st-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path class="st-grow" pathLength="1" d="M200 750 C 400 600, 350 400, 550 350 C 750 300, 800 500, 1000 450 C 1150 410, 1200 250, 1300 180"/>
        <path class="st-grow" pathLength="1" d="M300 800 C 500 700, 650 650, 800 550 C 950 450, 1100 400, 1250 300"/>
        <path class="st-grow" pathLength="1" d="M150 600 C 350 550, 500 450, 650 480 C 800 510, 950 350, 1100 320"/>
        <path class="st-grow" pathLength="1" d="M500 700 C 600 600, 700 620, 780 520"/>
        <circle class="st-bloom" cx="1300" cy="180" r="8"/>
        <circle class="st-bloom" cx="1250" cy="300" r="6"/>
        <circle class="st-bloom" cx="1100" cy="320" r="7"/>
      </svg>
      <div class="st-ink-flood"></div>`;
  }
  if (theme === "barpub") {
    return `
      <div class="st-wave"></div>
      <span class="st-bubble" style="left:18%"></span>
      <span class="st-bubble" style="left:34%; width:16px; height:16px"></span>
      <span class="st-bubble" style="left:52%; width:26px; height:26px"></span>
      <span class="st-bubble" style="left:68%; width:14px; height:14px"></span>
      <span class="st-bubble" style="left:82%"></span>`;
  }
  return "";
}

function playScenarioTransition(scenarioId, onComplete) {
  const theme = getThemeForScenario(scenarioId) || "plain";
  const { x, y } = stCardCenter(scenarioId);

  const overlay = document.createElement("div");
  overlay.className = "theme-transition-overlay st-overlay st-" + theme;
  overlay.style.setProperty("--st-x", x + "px");
  overlay.style.setProperty("--st-y", y + "px");
  overlay.innerHTML = `<div class="st-spread">${stContent(theme)}</div>`;

  document.body.appendChild(overlay);
  void overlay.offsetWidth;
  overlay.classList.add("active");

  setTimeout(() => { if (onComplete) onComplete(); }, ST_DURATION);
  setTimeout(() => overlay.remove(), ST_DURATION + 350);
}

// Theme-specific transition router — one shared engine for all themes
function playThemeTransition(scenarioId, onComplete) {
  const existing = document.querySelector(".theme-transition-overlay");
  if (existing) existing.remove();
  playScenarioTransition(scenarioId, onComplete);
}

// ═══════════════════════════════════════════════════════════
// Scenario Veil — theme spreads from the hovered card across
// the whole page background, snaps back on mouseout.
// Delegated so it survives SPA re-renders of the card grid.
// ═══════════════════════════════════════════════════════════
const veil = document.getElementById("scenario-veil");
let veilTimer = null;

function veilThemeFor(scenarioId) {
  if (scenarioId.startsWith("beauty_")) return "veil-beauty";
  if (scenarioId.startsWith("tattoo_")) return "veil-tattoo";
  if (scenarioId.startsWith("pub_")) return "veil-pub";
  return null;
}

function activateVeil(card) {
  if (!veil) return;
  const theme = veilThemeFor(card.dataset.scenario);
  if (!theme) return;
  if (veil.classList.contains("active")) return; // already showing — avoid flicker on child-element mouseover

  const rect = card.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  veil.className = "scenario-veil " + theme;
  veil.style.setProperty("--veil-x", x + "px");
  veil.style.setProperty("--veil-y", y + "px");
  veil.innerHTML = `<div class="veil-photo"></div>`;

  // Force reflow so the transition runs from the collapsed state
  void veil.offsetWidth;
  veil.classList.add("active");
}

function deactivateVeil() {
  if (!veil) return;
  veil.classList.add("snap-back");
  veil.classList.remove("active");
  // Clear snap-back after the fast transition so next spread is smooth
  clearTimeout(veilTimer);
  veilTimer = setTimeout(() => veil.classList.remove("snap-back"), 320);
}

document.addEventListener("mouseover", (e) => {
  const card = e.target.closest(".scenario-card[data-scenario]");
  if (card) activateVeil(card);
});

document.addEventListener("mouseout", (e) => {
  const card = e.target.closest(".scenario-card[data-scenario]");
  if (card && !card.contains(e.relatedTarget)) deactivateVeil();
});

// Wrapped startScenario with theme-specific transition
function startScenario(scenarioId) {
  console.log("[MAIN] startScenario called with:", scenarioId);
  
  // Play theme-specific animation, then change screen
  playThemeTransition(scenarioId, () => {
    console.log("[MAIN] Transition complete, calling storeStartScenario...");
    storeStartScenario(scenarioId);
    console.log("[MAIN] storeStartScenario done");
  });
}

// Wrapped goToShowcase — direct call (no transition needed when going back)
function goToShowcase() {
  // Remove any existing transition overlay first
  const existing = document.querySelector(".theme-transition-overlay");
  if (existing) existing.remove();
  
  storeGoToShowcase();
}

// Event routing (UI → Store)
// console.log("[MAIN] Setup event listeners");

document.addEventListener("go-to-about", () => goToAbout());
document.addEventListener("go-to-partners", () => goToPartners());
document.addEventListener("start-scenario", (e) => startScenario(e.detail.scenarioId));
document.addEventListener("go-to-showcase", () => goToShowcase());
document.addEventListener("next-step", () => nextStep());
document.addEventListener("prev-step", () => prevStep());
document.addEventListener("select-option", (e) => selectOption(e.detail.value));
document.addEventListener("set-date-selection", (e) => setDateSelection(e.detail.dateKey));
document.addEventListener("set-time-selection", (e) => setTimeSelection(e.detail.value));
document.addEventListener("switch-lens", (e) => switchLens(e.detail.lens));
document.addEventListener("set-contact", (e) => { setContact(e.detail.field, e.detail.value); });

// NOTE: confirm-scenario is handled directly in screens.js to support async validation
// document.addEventListener("confirm-scenario", () => confirmScenario());

document.addEventListener("filter-scenarios", (e) => setFilter(e.detail.filter));


// About Us page: scroll reveal animation
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => { 
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("revealed"); }); 
  }, { threshold: 0.15 });

  function observeReveals() {
    document.querySelectorAll(".scroll-reveal:not(.observed)").forEach(el => {
      el.classList.add("observed"); 
      observer.observe(el);
    });
  }
  observeReveals();

  // Re-observe on state change (SPA navigation)
  const originalRenderApp = window._renderAppRef; 
  subscribe(() => { setTimeout(observeReveals, 100); });
});