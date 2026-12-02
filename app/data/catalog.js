export const problems = [
  {
    id: "multi_channel",
    title: "Заявки розкидані між каналами",
    symptom: "Instagram, Telegram, сайт і телефон не складаються в одну картину.",
    recommends: ["booking", "reservation", "consultation"]
  },
  {
    id: "no_next_step",
    title: "Команда не бачить наступну дію",
    symptom: "Ліди є, але незрозуміло, хто і що має зробити далі.",
    recommends: ["booking", "consultation", "audit"]
  },
  {
    id: "owner_blind_spot",
    title: "Власник не бачить систему",
    symptom: "Є активність, але немає простого управлінського погляду.",
    recommends: ["dashboard", "reservation", "audit"]
  }
];

export const niches = [
  {
    id: "beauty",
    name: "Beauty Studio",
    descriptor: "записи, майстри, повторні візити",
    primaryScenarioId: "beauty_booking",
    modules: ["Booking flow", "CRM object", "Client database", "Reminders", "Dashboard insight"],
    terms: { specialist: "майстер", clientAction: "запис" }
  },
  {
    id: "tattoo",
    name: "Tattoo Studio",
    descriptor: "ідеї, консультації, артисти, ескізи",
    primaryScenarioId: "tattoo_consultation",
    modules: ["Consultation flow", "Artist routing", "Idea brief", "CRM object", "AI summary"],
    terms: { specialist: "артист", clientAction: "консультація" }
  },
  {
    id: "barpub",
    name: "Bar / Pub",
    descriptor: "меню, бронювання, події, передзамовлення",
    primaryScenarioId: "pub_reservation",
    modules: ["Reservation flow", "Menu preview", "Events", "Subscriber list", "Admin notification"],
    terms: { specialist: "зона", clientAction: "бронювання" }
  }
];

// Helper to generate proper business-hours-based calendar data
function generateCalendarData(scenarioType) {
  const today = new Date();
  const days = [];
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayOfWeek = date.getDay();
    
    let slots = [];
    
    if (scenarioType === "beauty") {
      if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        for (let h = 9; h <= 12 || (h >= 14 && h <= 17); h++) {
          if ((h === 12 && false) || (h === 13)) continue;
          slots.push(h + ":00");
          if (h < 12 || (h >= 14 && h < 17)) slots.push(h + ":30");
        }
      } else {
        for (let h = 10; h <= 15; h++) {
          if (h === 15) { slots.push("15:30"); break; }
          slots.push(h + ":00");
          slots.push(h + ":30");
        }
      }
    } else if (scenarioType === "tattoo") {
      const startHour = dayOfWeek >= 1 && dayOfWeek <= 5 ? 10 : 11;
      const endHour = dayOfWeek >= 1 && dayOfWeek <= 5 ? 19 : 17;
      for (let h = startHour; h <= endHour; h++) {
        slots.push(h + ":00");
      }
    } else if (scenarioType === "pub") {
      const startHour = dayOfWeek >= 1 && dayOfWeek <= 5 ? 17 : 16;
      const endHour = dayOfWeek >= 1 && dayOfWeek <= 5 ? 23 : 24;
      for (let h = startHour; h < endHour; h++) {
        const displayH = h === 24 ? "00" : String(h).padStart(2, '0');
        slots.push(displayH + ":00");
      }
    }
    
    if ((i + today.getDate()) % 3 === 0 && slots.length > 4) {
      slots = slots.filter((_, idx) => idx % 2 === 0);
    }
    
    const lang = document.documentElement.lang || 'uk';
    const dayNamesUk = ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
    const dayNamesEn = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const dayNamesPl = ["Nd", "Pn", "Wt", "Śr", "Cz", "Pt", "Sb"];
    const todayUk = "Сьогодні", tomorrowUk = "Завтра";
    const todayEn = "Today", tomorrowEn = "Tomorrow";
    const todayPl = "Dzisiaj", tomorrowPl = "Jutro";
    
    const dayNameList = lang === 'pl' ? dayNamesPl : lang === 'en' ? dayNamesEn : dayNamesUk;
    const [todayLabel, tomorrowLabel] = 
      lang === 'pl' ? [todayPl, tomorrowPl] : lang === 'en' ? [todayEn, tomorrowEn] : [todayUk, tomorrowUk];
    
    const dayName = dayNameList[dayOfWeek];
    const dateLabel = i === 0 ? todayLabel : i === 1 ? tomorrowLabel : `${date.getDate()}.${String(date.getMonth()+1).padStart(2,'0')}`;
    
    days.push({
      date: new Date(date),
      dayName,
      dateLabel,
      shortDate: `${date.getDate()}`,
      slots: slots.length > 0 ? slots : null
    });
  }
  
  return days;
}

export function getCalendarData(scenarioId) {
  if (scenarioId === "beauty_booking") return generateCalendarData("beauty");
  if (scenarioId === "tattoo_consultation") return generateCalendarData("tattoo");
  if (scenarioId === "pub_reservation") return generateCalendarData("pub");
  return [];
}

export const scenarios = {
  beauty_booking: {
    id: "beauty_booking",
    type: "booking",
    title_key: "scenarios.beauty_booking_title",
    description_key: "scenarios.beauty_booking_desc",
    tags_keys: ["Booking", "Beauty"],
    outputType: "booking",
    themeId: "beauty", // For background theming
    
    demoData: {
      services: [
        { name_key: "services.beauty_manicure", duration: "45 хв" },
        { name_key: "services.beauty_eyebrows", duration: "30 хв" },
        { name_key: "services.beauty_lashes", duration: "60 хв" },
        { name_key: "services.beauty_facial", duration: "90 хв" }
      ],
      specialists: [
        { name: "Анна", specialty_key: "specialties.beauty_anna" },
        { name: "Марія", specialty_key: "specialties.beauty_maria" },
        { name: "Софія", specialty_key: "specialties.beauty_sofia" },
        { name_key: "specialties.any_specialist", specialty: "" }
      ],
    },
    
    // FULL FLOW: Client fills → Animation to CRM → Manager view with confirm
    steps: [
      { key: "service", title_key: "steps.beauty_service_title", type: "select" },
      { key: "specialist", title_key: "steps.beauty_specialist_title", type: "select" },
      { key: "slot", title_key: "calendar.selectDateTitle", type: "calendar" },
      { key: "contact", title_key: "steps.contact_title", type: "input", fields: ["name", "phone"] },
      // NEW: Lead animation step - shows how lead travels to manager
      { key: "lead_animation", title_key: "steps.lead_submission_title", type: "animation" },
      // NEW: Manager view with confirmation capability  
      { key: "manager_view", title_key: "steps.manager_review_title", type: "confirm" }
    ],
    nextStep_key: "next_steps.beauty_booking"
  },

  tattoo_consultation: {
    id: "tattoo_consultation",
    type: "consultation",
    title_key: "scenarios.tattoo_consultation_title",
    description_key: "scenarios.tattoo_consultation_desc",
    tags_keys: ["Consultation", "Tattoo"],
    outputType: "consultation",
    themeId: "tattoo",
    
    demoData: {
      styles: [
        { name_key: "styles.tattoo_fine_line", desc_key: "styles.tattoo_fine_line_desc" },
        { name_key: "styles.tattoo_blackwork", desc_key: "styles.tattoo_blackwork_desc" },
        { name_key: "styles.tattoo_minimal", desc_key: "styles.tattoo_minimal_desc" },
        { name_key: "styles.tattoo_custom", desc_key: "styles.tattoo_custom_desc" }
      ],
      artists: [
        { name: "Іра", specialty_key: "artists.tattoo_ira" },
        { name: "Олег", specialty_key: "artists.tattoo_oleg" },
        { name: "Макс", specialty_key: "artists.tattoo_max" },
        { name_key: "artists.recommend_artist", specialty: "" }
      ],
    },
    
    steps: [
      { key: "style", title_key: "steps.tattoo_style_title", type: "select" },
      { key: "specialist", title_key: "steps.tattoo_artist_title", type: "select" },
      { key: "slot", title_key: "calendar.selectDateTitle", type: "calendar" },
      { key: "contact", title_key: "steps.contact_title", type: "input", fields: ["name", "phone"] },
      // NEW: Lead animation step
      { key: "lead_animation", title_key: "steps.lead_submission_title", type: "animation" },
      // NEW: Manager view with confirmation
      { key: "manager_view", title_key: "steps.manager_review_title", type: "confirm" }
    ],
    nextStep_key: "next_steps.tattoo_consultation"
  },

  pub_reservation: {
    id: "pub_reservation",
    type: "reservation",
    title_key: "scenarios.pub_reservation_title",
    description_key: "scenarios.pub_reservation_desc",
    tags_keys: ["Reservation", "Bar/Pub"],
    outputType: "reservation",
    themeId: "barpub",
    
    demoData: {
      guestCountInput: true,
      zones: [
        { name_key: "zones.pub_main_hall", desc_key: "zones.pub_main_hall_desc" },
        { name_key: "zones.pub_bar_area", desc_key: "zones.pub_bar_area_desc" },
        { name_key: "zones.pub_quiet_zone", desc_key: "zones.pub_quiet_zone_desc" }
      ],
    },
    
    steps: [
      { key: "guests", title_key: "steps.pub_guests_title", type: "number-input" },
      { key: "slot", title_key: "calendar.selectDateTitle", type: "calendar" },
      { key: "zone", title_key: "steps.pub_zone_title", type: "select" },
      { key: "contact", title_key: "steps.contact_title", type: "input", fields: ["name", "phone"] },
      // NEW: Lead animation step  
      { key: "lead_animation", title_key: "steps.lead_submission_title", type: "animation" },
      // NEW: Manager view with confirmation
      { key: "manager_view", title_key: "steps.manager_review_title", type: "confirm" }
    ],
    nextStep_key: "next_steps.pub_reservation"
  }
};

export const scenarioTypes = [
  { id: "booking", label: "Booking (Онлайн-запис)" },
  { id: "consultation", label: "Consultation (Консультація)" },
  { id: "reservation", label: "Reservation (Бронювання)" }
];
