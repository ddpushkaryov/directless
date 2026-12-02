/**
 * Directless Business OS — Translations v4.0
 * Languages: Ukrainian (ua), English (en), Polish (pl)
 */

export const translations = {
  ua: {
    header: { aboutUs: "Про нас", partners: "Партнерам" },

    showcase: {
      heroBadge: "Інтерактивна вітрина кейсів",
      heroTitle: "Directless Business OS",
      subtitle: "Інтерактивна вітрина кейсів. Оберіть сценарій і пройдіть його live.",
      ctaButton: "Переглянути сценарії ↓",
      demoButton: "Пройти демо",
      filterAll: "Усі сценарії",
      filterBooking: "Booking",
      filterConsultation: "Consultation",
      filterReservation: "Reservation",
      statNiches: "ніш під ключ",
      statWork: "робота системи",
      statAuto: "без втручання"
    },

    scenarios: {
      beauty_booking_title: "Онлайн-запис на послугу",
      beauty_booking_desc: "Клієнт обирає послугу, майстра та зручний час — заявка автоматично потрапляє в CRM салону. Жодна заявка не губиться.",

      tattoo_consultation_title: "Заявка на консультацію татуювання",
      tattoo_consultation_desc: "Складний креативний процес структурований: стиль, ідея, артист. Студія одразу розуміє запит і готується до зустрічі.",

      pub_reservation_title: "Бронювання столу в барі",
      pub_reservation_desc: "Клієнт бачить доступні зони, обирає час для компанії — бронювання фіксується. Адміністратор одразу отримує структуру заходу."
    },

    flow: {
      nextStep: "Далі →",
      backBtn: "← Назад до вітрини",
      prevBtn: "Назад",
      stepLabel: "Крок {current} з {total}",
      submitScenario: "✅ Підтвердити заявку"
    },

    calendar: {
      today: "Сьогодні",
      tomorrow: "Завтра",
      unavailable: "Недоступно",
      selectDateTitle: "Оберіть дату та час",
      timeSlotsLabel: "Доступний час",
      noSlotsMessage: "Цей день повністю зайнятий. Оберіть іншу дату."
    },

    contactForm: {
      nameLabel: "Як вас звати?",
      namePlaceholder: "Наприклад: Олександр Коваленко",
      phoneLabel: "Телефон",
      phonePlaceholder: "+380..."
    },

    confirmation: {
      successTitle: "Заявку подано!",
      successSubtitle: "Ваша заявка успішно створена. Ми зв'яжемося з вами найближчим часом.",
      clientView: "Погляд клієнта",
      managerView: "Погляд менеджера",
      toggleTitle: "🔁 Переключити погляд",
      toggleSubtitle: "Бачте як це працює з обох боків?",
      clientViewIcon: "👤 Клієнт",
      managerViewIcon: "💼 Менеджер в CRM",
      timelineTitle: "📋 Що сталося з вашою заявкою"
    },

    cta: {
      title: "Потрібно таке для вашого бізнесу?",
      description: "Ми створюємо Business OS під конкретний бізнес — не шаблони, а систему, яка робить процес керованішим.",
      telegramBtn: "✍️ Залишити заявку в Telegram",
      instagramBtn: "📸 Instagram"
    },

    steps: {
      contact_title: "Контакти клієнта",
      beauty_service_title: "Оберіть послугу",
      beauty_specialist_title: "Оберіть майстра",
      tattoo_style_title: "Оберіть стиль",
      tattoo_artist_title: "Оберіть артиста або попросити пораду",
      pub_guests_title: "Кількість гостей",
      pub_zone_title: "Оберіть зону в барі",
      beauty_confirm_title: "Перевірте запис",
      tattoo_confirm_title: "Перевірте заявку на консультацію",
      pub_confirm_title: "Перевірте бронювання",
      
      // NEW: Lead submission animation step
      lead_submission_title: "Відправляємо вашу заявку...",
      
      // NEW: Manager review/confirmation step  
      manager_review_title: "Погляд менеджера — перевірка заявки",
      
      // Lead animation phases
      lead_crm_title: "CRM отримала заявку",
      lead_notified_title: "Менеджер сповіщений"
    },

    // Manager view step labels
    managerView: {
      newLead: "НОВА ЗАЯВКА",
      clientInfo: "Інформація про клієнта",
      requestDetails: "Деталі запиту",
      type: "Тип послуги",
      requestType: "Стиль",
      guestCount: "Кількість гостей",
      people: "осіб",
      specialist: "Майстер/Артист",
      artist: "Артист",
      dateTime: "Дата та час",
      location: "Локація/Зона",
      confirmBtn: "Підтвердити заявку",
      assignBtn: "Призначити майстра",
      confirmed: "✓ Заявку підтверджено! Перевіряємо доступність...",
      assigned: "✓ Майстра призначено! Повідомлення клієнту..."
    },

    next_steps: {
      beauty_booking: "Підтвердити запис і зафіксувати клієнта в базі",
      tattoo_consultation: "Уточнити ідею і підготувати консультацію",
      pub_reservation: "Підтвердити бронювання і повідомити адміністратора"
    },

    timeline: {
      clientSubmitted: "Клієнт залишив заявку",
      justNow: "Ви щойно:",
      crmCreated: "CRM створила об'єкт",
      managerNotified: "Менеджер отримав сповіщення",
      newLead: "Нова заявка!",
      confirmedAssigned: "Заявку підтверджено, майстер призначений",
      status: "Статус:"
    },

    services: {
      beauty_manicure: "Манікюр",
      beauty_eyebrows: "Брови",
      beauty_lashes: "Вії",
      beauty_facial: "Догляд обличчя"
    },

    specialties: {
      beauty_anna: "Манікюр, педикюр",
      beauty_maria: "Брови, вії",
      beauty_sofia: "Косметологія",
      any_specialist: "Будь-який майстер"
    },

    styles: {
      tattoo_fine_line: "Fine Line",
      tattoo_fine_line_desc: "Тонкі лінії, мінімалізм",
      tattoo_blackwork: "Blackwork",
      tattoo_blackwork_desc: "Чорна графіка, паттерни",
      tattoo_minimal: "Minimal",
      tattoo_minimal_desc: "Лаконічні символи",
      tattoo_custom: "Індивідуальний ескіз",
      tattoo_custom_desc: "Власна ідея"
    },

    artists: {
      tattoo_ira: "Fine line, floral",
      tattoo_oleg: "Blackwork, geometric",
      tattoo_max: "Realism, portraits",
      recommend_artist: "Порадьте артиста"
    },

    zones: {
      pub_main_hall: "Основний зал",
      pub_main_hall_desc: "Центральне місце, жива музика ввечері",
      pub_bar_area: "Біля бару",
      pub_bar_area_desc: "Вид на міксерів, спілкування з барменами",
      pub_quiet_zone: "Тиха зона",
      pub_quiet_zone_desc: "Для приватних розмов і ділових зустрічей"
    }
  },

  en: {
    header: { aboutUs: "About Us", partners: "For Partners" },

    showcase: {
      heroBadge: "Interactive Case Showcase",
      heroTitle: "Directless Business OS",
      subtitle: "Interactive case showcase. Choose a scenario and experience it live.",
      ctaButton: "View Scenarios ↓",
      demoButton: "Try Demo",
      filterAll: "All Scenarios",
      filterBooking: "Booking",
      filterConsultation: "Consultation",
      filterReservation: "Reservation",
      statNiches: "turnkey niches",
      statWork: "system uptime",
      statAuto: "fully automated"
    },

    scenarios: {
      beauty_booking_title: "Online Service Booking",
      beauty_booking_desc: "Client chooses service, specialist, and convenient time — request automatically goes to salon's CRM. No requests lost.",

      tattoo_consultation_title: "Tattoo Consultation Request",
      tattoo_consultation_desc: "Complex creative process structured: style, idea, artist. Studio immediately understands the request and prepares for the meeting.",

      pub_reservation_title: "Bar Table Reservation",
      pub_reservation_desc: "Client sees available zones, chooses time for their party — reservation is confirmed. Admin instantly receives event details."
    },

    flow: {
      nextStep: "Next →",
      backBtn: "← Back to Showcase",
      prevBtn: "Back",
      stepLabel: "Step {current} of {total}",
      submitScenario: "✅ Confirm Request"
    },

    calendar: {
      today: "Today",
      tomorrow: "Tomorrow",
      unavailable: "Unavailable",
      selectDateTitle: "Choose Date & Time",
      timeSlotsLabel: "Available Times",
      noSlotsMessage: "This day is fully booked. Please choose another date."
    },

    contactForm: {
      nameLabel: "What's your name?",
      namePlaceholder: "e.g. John Smith",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+48..."
    },

    confirmation: {
      successTitle: "Request Submitted!",
      successSubtitle: "Your request has been successfully created. We'll contact you shortly.",
      clientView: "Client View",
      managerView: "Manager View",
      toggleTitle: "🔁 Switch View",
      toggleSubtitle: "See how it works from both sides?",
      clientViewIcon: "👤 Client",
      managerViewIcon: "💼 Manager in CRM",
      timelineTitle: "📋 What happened to your request"
    },

    cta: {
      title: "Need this for your business?",
      description: "We create Business OS tailored to specific businesses — not templates, but a system that makes processes manageable.",
      telegramBtn: "✍️ Submit Request via Telegram",
      instagramBtn: "📸 Instagram"
    },

    steps: {
      contact_title: "Client Contact Details",
      beauty_service_title: "Choose Service",
      beauty_specialist_title: "Choose Specialist",
      tattoo_style_title: "Choose Style",
      tattoo_artist_title: "Choose Artist or Ask for Recommendation",
      pub_guests_title: "Number of Guests",
      pub_zone_title: "Choose Zone in Bar",
      beauty_confirm_title: "Review Booking",
      tattoo_confirm_title: "Review Consultation Request",
      pub_confirm_title: "Review Reservation",
      
      // NEW: Lead submission animation step
      lead_submission_title: "Submitting your request...",
      
      // NEW: Manager review/confirmation step  
      manager_review_title: "Manager View — Reviewing Your Request"
    },

    next_steps: {
      beauty_booking: "Confirm booking and register client in database",
      tattoo_consultation: "Clarify idea and prepare for consultation",
      pub_reservation: "Confirm reservation and notify administrator"
    },

    timeline: {
      clientSubmitted: "Client submitted request",
      justNow: "You just:",
      crmCreated: "CRM created object",
      managerNotified: "Manager received notification",
      newLead: "New lead!",
      confirmedAssigned: "Request confirmed, specialist assigned",
      status: "Status:"
    },

    services: {
      beauty_manicure: "Manicure",
      beauty_eyebrows: "Eyebrows",
      beauty_lashes: "Lash Extensions",
      beauty_facial: "Facial Treatment"
    },

    specialties: {
      beauty_anna: "Manicure, pedicure",
      beauty_maria: "Eyebrows, lashes",
      beauty_sofia: "Cosmetology",
      any_specialist: "Any specialist"
    },

    styles: {
      tattoo_fine_line: "Fine Line",
      tattoo_fine_line_desc: "Thin lines, minimalism",
      tattoo_blackwork: "Blackwork",
      tattoo_blackwork_desc: "Black graphics, patterns",
      tattoo_minimal: "Minimal",
      tattoo_minimal_desc: "Simple symbols",
      tattoo_custom: "Custom design",
      tattoo_custom_desc: "Your own idea"
    },

    artists: {
      tattoo_ira: "Fine line, floral",
      tattoo_oleg: "Blackwork, geometric",
      tattoo_max: "Realism, portraits",
      recommend_artist: "Recommend an artist"
    },

    zones: {
      pub_main_hall: "Main Hall",
      pub_main_hall_desc: "Central location, live music in the evening",
      pub_bar_area: "Bar Area",
      pub_bar_area_desc: "View of bartenders, social atmosphere",
      pub_quiet_zone: "Quiet Zone",
      pub_quiet_zone_desc: "For private conversations and business meetings"
    }
  },

  pl: {
    header: { aboutUs: "O nas", partners: "Dla partnerów" },

    showcase: {
      heroBadge: "Interaktywne Prezentacje",
      heroTitle: "Directless Business OS",
      subtitle: "Interaktywne prezentacje przypadków. Wybierz scenariusz i przetestuj go na żywo.",
      ctaButton: "Zobacz Scenariusze ↓",
      demoButton: "Spróbuj Demo",
      filterAll: "Wszystkie Scenariusze",
      filterBooking: "Rezerwacja",
      filterConsultation: "Konsultacja",
      filterReservation: "Zarezerwuj",
      statNiches: "nisz pod klucz",
      statWork: "praca systemu",
      statAuto: "w pełni automatyczne"
    },

    scenarios: {
      beauty_booking_title: "Online Rezerwacja Usługi",
      beauty_booking_desc: "Klient wybiera usługę, specjalistę i dogodny czas — zgłoszenie automatycznie trafia do CRM salonu. Żadne zgłoszenie nie ginie.",

      tattoo_consultation_title: "Zgłoszenie Konsultacji Tatuażu",
      tattoo_consultation_desc: "Skomplikowany proces twórczy uporządkowany: styl, idea, artysta. Studio od razu rozumie zapytanie i przygotowuje się na spotkanie.",

      pub_reservation_title: "Rezerwacja Stołu w Baru",
      pub_reservation_desc: "Klient widzi dostępne strefy, wybiera czas dla grupy — rezerwacja jest potwierdzona. Administrator natychmiast otrzymuje szczegóły wydarzenia."
    },

    flow: {
      nextStep: "Dalej →",
      backBtn: "← Powrót do Prezentacji",
      prevBtn: "Wstecz",
      stepLabel: "Krok {current} z {total}",
      submitScenario: "✅ Potwierdź Zgłoszenie"
    },

    calendar: {
      today: "Dzisiaj",
      tomorrow: "Jutro",
      unavailable: "Niedostępne",
      selectDateTitle: "Wybierz Datę i Godzinę",
      timeSlotsLabel: "Dostępne Godziny",
      noSlotsMessage: "Ten dzień jest całkowicie zajęty. Wybierz inną datę."
    },

    contactForm: {
      nameLabel: "Jak masz na imię?",
      namePlaceholder: "np. Jan Kowalski",
      phoneLabel: "Numer Telefonu",
      phonePlaceholder: "+48..."
    },

    confirmation: {
      successTitle: "Zgłoszenie Wysłane!",
      successSubtitle: "Twoje zgłoszenie zostało pomyślnie utworzone. Skontaktujemy się wkrótce.",
      clientView: "Widok Klienta",
      managerView: "Widok Menedżera",
      toggleTitle: "🔁 Przełącz widok",
      toggleSubtitle: "Zobacz jak to działa z obu stron?",
      clientViewIcon: "👤 Klient",
      managerViewIcon: "💼 Menedżer w CRM",
      timelineTitle: "📋 Co się stało z Twoim zgłoszeniem"
    },

    cta: {
      title: "Potrzebujesz tego dla swojej firmy?",
      description: "Tworzymy Business OS dostosowany do konkretnego biznesu — nie szablony, ale system, który sprawia, że procesy są zarządzalne.",
      telegramBtn: "✍️ Wyślij Zgłoszenie przez Telegram",
      instagramBtn: "📸 Instagram"
    },

    steps: {
      contact_title: "Dane Kontaktowe Klienta",
      beauty_service_title: "Wybierz Usługę",
      beauty_specialist_title: "Wybierz Specjalistę",
      tattoo_style_title: "Wybierz Styl",
      tattoo_artist_title: "Wybierz Artystę lub Poproś o Rekomendację",
      pub_guests_title: "Liczba Gości",
      pub_zone_title: "Wybierz Strefę w Baru",
      beauty_confirm_title: "Przejrzyj Rezerwację",
      tattoo_confirm_title: "Przejrzyj Zgłoszenie Konsultacji",
      pub_confirm_title: "Przejrzyj Rezerwację",
      
      // NEW: Lead submission animation step
      lead_submission_title: "Wysyłamy Twoją wiadomość...",
      
      // NEW: Manager review/confirmation step  
      manager_review_title: "Pogląd menedżera — sprawdzanie zgłoszenia"
    },

    next_steps: {
      beauty_booking: "Potwierdzić rezerwację i zarejestrować klienta w bazie",
      tattoo_consultation: "Doprecyzować pomysł i przygotować się do konsultacji",
      pub_reservation: "Potwierdzić rezerwację i powiadomić administratora"
    },

    timeline: {
      clientSubmitted: "Klient wysłał zgłoszenie",
      justNow: "Właśnie:",
      crmCreated: "CRM utworzył obiekt",
      managerNotified: "Menedżer otrzymał powiadomienie",
      newLead: "Nowy lead!",
      confirmedAssigned: "Zgłoszenie potwierdzone, specjalista przypisany",
      status: "Status:"
    },

    services: {
      beauty_manicure: "Manicure",
      beauty_eyebrows: "Brwi",
      beauty_lashes: "Rzęsy",
      beauty_facial: "Pielęgnacja twarzy"
    },

    specialties: {
      beauty_anna: "Manicure, pedicure",
      beauty_maria: "Brwi, rzęsy",
      beauty_sofia: "Kosmetologia",
      any_specialist: "Dowolny specjalista"
    },

    styles: {
      tattoo_fine_line: "Fine Line",
      tattoo_fine_line_desc: "Cienkie linie, minimalizm",
      tattoo_blackwork: "Blackwork",
      tattoo_blackwork_desc: "Czarna grafika, wzory",
      tattoo_minimal: "Minimal",
      tattoo_minimal_desc: "Proste symbole",
      tattoo_custom: "Projekt indywidualny",
      tattoo_custom_desc: "Twój własny pomysł"
    },

    artists: {
      tattoo_ira: "Fine line, floral",
      tattoo_oleg: "Blackwork, geometryczny",
      tattoo_max: "Realizm, portrety",
      recommend_artist: "Zaleć artystę"
    },

    zones: {
      pub_main_hall: "Główna Sala",
      pub_main_hall_desc: "Centralne miejsce, muzyka na żywo wieczorami",
      pub_bar_area: "Strefa Baru",
      pub_bar_area_desc: "Widok na barmanów, towarzyska atmosfera",
      pub_quiet_zone: "Cicha Strefa",
      pub_quiet_zone_desc: "Do prywatnych rozmów i spotkań biznesowych"
    }
  }
};

// Helper function for accessing nested keys by dot notation
export const t = (lang, keyPath) => {
  if (!lang || !keyPath) return keyPath;

  // Normalize lang code
  const normalizedLang = lang === 'uk' ? 'ua' : lang;

  const keys = keyPath.split('.');
  let value = translations[normalizedLang];

  for (const k of keys) {
    if (!value || typeof value !== 'object') return keyPath; // fallback to key path
    value = value[k];
  }

  return typeof value === 'string' ? value : keyPath;
};

