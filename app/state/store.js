import { scenarios, getCalendarData } from "../data/catalog.js?v=61-i18n-ai";
import { t as translate } from "../i18n/translations.js?v=62-partners";

const initialState = {
  screen: "showcase",
  activeFilter: null,
  selectedScenarioId: null,
  currentStepIndex: 0,
  scenarioSelections: {},
  contact: { name: "", phone: "" },
  createdObject: null,
  lens: "client", // NEW: client or manager view in confirm screen
  language: localStorage.getItem("directless-lang") || "ua", // Multilingual support
};

let state = structuredClone(initialState);
const listeners = new Set();

// API configuration — Core Kernel endpoint (adjust for deployment)
// Local dev: http://localhost:8000 (run: cd core_kernel && docker-compose up)
// Production: your-railway-app-url.up.railway.app
const API_BASE_URL = "http://localhost:8000";

export function getState() {
  return state;
}

function emit() {
  // console.log("[EMIT] Called! listeners:", listeners.size, "state.screen=", state.screen);
  listeners.forEach((listener, i) => { 
    console.log(`[EMIT] Calling listener ${i}, current getState().screen =`, getState().screen);
    listener(state);
    console.log(`[EMIT] After listener ${i}, getState().screen =`, getState().screen);
  });
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Theme management — maps scenario to visual theme on <body data-theme="...">
export function setTheme(themeName) {
  const body = document.body;

  // Remove all ambient classes first
  body.classList.remove("beauty-ambient", "tattoo-ambient", "barpub-ambient", "barber-ambient");

  if (!themeName || themeName === "default") {
    body.removeAttribute("data-theme");
    console.log("[DEBUG setTheme] Removed data-theme. Body classes:", body.className);
  } else {
    body.setAttribute("data-theme", themeName);
    // Add ambient class for floating orbs effect per theme
    const ambientClass = `${themeName}-ambient`;
    if (["beauty-ambient", "tattoo-ambient", "barpub-ambient", "barber-ambient"].includes(ambientClass)) {
      body.classList.add(ambientClass);
    }
    console.log("[DEBUG setTheme] Set data-theme=", themeName, "| Body attr:", body.getAttribute("data-theme"), "| Classes:", body.className);
  }
}

function getThemeForScenario(scenarioId) {
  if (scenarioId.startsWith("beauty_")) return "beauty";
  if (scenarioId.startsWith("tattoo_")) return "tattoo";
  if (scenarioId.startsWith("pub_")) return "barpub";
  if (scenarioId.startsWith("barber_")) return "barber";
  return null;
}

// Actions

export function startScenario(scenarioId) {
  // console.log("[STORE] startScenario called with:", scenarioId, "available:", Object.keys(scenarios));
  const scenario = scenarios[scenarioId];
  if (!scenario) return;

  // Apply theme for this scenario's niche before rendering flow
  const theme = getThemeForScenario(scenarioId);
  // console.log("[STORE] Before setTheme");
  setTheme(theme);
  // console.log("[STORE] After setTheme, now setting state fields...");

  // FIX: Explicitly set ALL fields to avoid spread operator mutation issues
  state.screen = "scenario_flow";
  state.selectedScenarioId = scenarioId;
  state.currentStepIndex = 0;
  state.scenarioSelections = {};
  state.contact = { name: "", phone: "" };
  state.createdObject = null;
  state.lens = "client";
  
  // console.log("[STORE] All fields set. screen=",state.screen,", id=",state.selectedScenarioId);
  // console.log("[STORE] About to call emit()...");
  emit();
  // console.log("[STORE] emit() done. Verify screen =", getState().screen);
}

export function goToShowcase() {
  // Reset theme when returning to showcase (neutral)
  setTheme("default");

  state = structuredClone(initialState);
  // Reset lens when returning to showcase (always start as client)
  state.lens = "client";
  window.activeFilter = null;
  emit();
}

export function goToAbout() {
  // Navigate to About Us page — preserve current filter context
  state.screen = "about";
  emit();
}

export function goToPartners() {
  // Navigate to For Partners page
  state.screen = "partners";
  emit();
}

export function switchLens(newLens) {
  console.log("[STORE] Switching lens from", state.lens, "to", newLens);
  state.lens = newLens;
  // Re-render current screen with new lens view
  emit();
}

export function setFilter(filterId) {
  state.activeFilter = filterId;
  window.activeFilter = state.activeFilter;
  emit();
}

// ═══════════════════════════════
// Language Management (UA/EN/PL)
// ═══════════════════════════════

export function setLanguage(lang) {
  if (!["ua", "en", "pl"].includes(lang)) return;
  
  state.language = lang;
  localStorage.setItem("directless-lang", lang);
  
  // Update HTML lang attribute for accessibility/SEO
  document.documentElement.lang = lang === "pl" ? "pl" : lang === "en" ? "en" : "uk";
  
  emit();
}

// Translation helper — used throughout screens.js via import { t } from store
export const t = (keyPath) => {
  return translate(state.language, keyPath);
};

// ═══════════════════════════
// AI Chatbot Hooks (Ready for Integration)
// ═══════════════════════════

export function sendAiMessage(message) {
  // TODO: Connect real AI backend here — replace setTimeout with fetch() call to your API endpoint
  
  return new Promise((resolve) => {
    const lang = state.language || "ua";
    
    // MOCK RESPONSES (replace when real AI is connected):
    const responses = {
      ua: "Дякую за ваше повідомлення! Зараз це демо-режим — наш AI-асистент скоро буде тут. Для швидкої відповіді залиште заявку через форму або Telegram.",
      en: "Thank you for your message! Currently in demo mode — our AI assistant will be available soon. For a quick response, use the contact form or Telegram.",  
      pl: "Dziękuję za wiadomość! Obecnie tryb demo — nasz asystent AI wkrótce będzie dostępny. Napisz przez formularz lub Telegram."
    };
    
    setTimeout(() => resolve(responses[lang] || responses.ua), 800);
  });
}

// FIX: nextStep only advances within the flow, never changes screen to "confirm" directly.
// The confirm screen is reached ONLY via confirmScenario() which creates createdObject first.
export function nextStep() {
  const scenario = getSelectedScenario();
  if (!scenario) return;

  // Only advance if not on the last step
  if (state.currentStepIndex < scenario.steps.length - 1) {
    state.currentStepIndex++;
    emit();
  }
  // On last step: do nothing — user must click "Підтвердити заявку" button instead
}

export function prevStep() {
  if (state.currentStepIndex > 0) {
    state.currentStepIndex--;
    emit();
  } else {
    goToShowcase();
  }
}

export function selectOption(value) {
  console.log("[STORE] selectOption called:", value);
  const scenario = getSelectedScenario();
  if (!scenario) return;

  const step = getCurrentStep();
  if (step) {
    state.scenarioSelections[step.key] = value;
    emit();
  }
}

export function setDateSelection(dateKey) {
  console.log("[STORE] setDateSelection called:", dateKey);
  state.scenarioSelections.date = dateKey;
  
  // Clear time selection when date changes (time is specific to a date)
  const scenario = getSelectedScenario();
  if (!scenario) return;
  const step = getCurrentStep();
  if (step && step.type === "calendar") {
    state.scenarioSelections[step.key] = ""; // clear old time selection
  }
  
  emit();
}

export function setTimeSelection(timeValue) {
  console.log("[STORE] setTimeSelection called:", timeValue);
  const scenario = getSelectedScenario();
  if (!scenario || !state.scenarioSelections.date) return;
  
  const step = getCurrentStep();
  if (step && step.type === "calendar") {
    // Store full formatted value: "Date Label Time"
    state.scenarioSelections[step.key] = timeValue;
    emit();

    // AUTO-ADVANCE to next step after date+time selected (demo UX improvement)
    setTimeout(() => {
      if (state.currentStepIndex < scenario.steps.length - 1) {
        state.currentStepIndex++;
        emit();
      }
    }, 500);
  }
}

export function setContact(field, value) {
  // Don't trigger full re-render for contact inputs — just update the data silently.
  // Contact values are only used on submit/confirm screen, not displayed live in flow step.
  state.contact[field] = value;
}

export async function confirmScenario() {
  const scenario = getSelectedScenario();
  if (!scenario || !state.contact.name || !state.contact.phone) return;

  // Prepare payload for API
  const nicheId = getNicheForScenario(scenario.id);
  const payload = {
    scenario_id: scenario.id,
    niche_type: nicheId,
    customer_name: state.contact.name,
    customer_phone: state.contact.phone,
    selections: { ...state.scenarioSelections }
  };

  // Try to save via API (graceful fallback if offline)
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/showcase/demo-lead`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      const result = await response.json();
      state.createdObject = {
        id: result.id,
        type: scenario.outputType,
        source: "showcase_demo",
        nicheId: nicheId,
        scenarioId: scenario.id,
        customer: { ...state.contact },
        selections: { ...state.scenarioSelections },
        status: result.status,
        owner: "Admin",
        nextStep: result.next_step || scenario.nextStep,
        createdAt: new Date().toISOString()
      };
    } else {
      // Fallback: create local demo object
      state.createdObject = buildLocalDemoObject(scenario, nicheId);
    }
  } catch (err) {
    // Offline fallback — still works for demo
    console.warn("API unavailable, using offline mode", err);
    state.createdObject = buildLocalDemoObject(scenario, nicheId);
  }

  state.screen = "confirm";
  emit();
}

function buildLocalDemoObject(scenario, nicheId) {
  return {
    id: "demo_" + Math.random().toString(36).substr(2, 9),
    type: scenario.outputType,
    source: "showcase_demo",
    nicheId: nicheId,
    scenarioId: scenario.id,
    customer: { ...state.contact },
    selections: { ...state.scenarioSelections },
    status: "new",
    owner: "Admin",
    nextStep: scenario.nextStep,
    createdAt: new Date().toISOString()
  };
}

export function viewInOperations() {
  if (!state.createdObject) return;
  state.screen = "operations_view";
  emit();
}

// Helpers

export function getSelectedScenario() {
  return scenarios[state.selectedScenarioId];
}

export function getMaxSteps() {
  const scenario = getSelectedScenario();
  return scenario ? scenario.steps.length : 0;
}

export function getCurrentStep() {
  const scenario = getSelectedScenario();
  if (!scenario || state.currentStepIndex >= scenario.steps.length) return null;
  return scenario.steps[state.currentStepIndex];
}

function getNicheForScenario(scenarioId) {
  // Check by prefix
  if (scenarioId.startsWith("beauty_")) return "beauty";
  if (scenarioId.startsWith("tattoo_")) return "tattoo";
  if (scenarioId.startsWith("pub_")) return "barpub";
  return null;
}

