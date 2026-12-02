/**
 * Directless Business OS — Pricing & Currency Data v4.0
 * Realistic market prices for beauty/tattoo/bar services (2025-2026)
 * 
 * Research sources: Polish beauty industry reports, tattoo pricing surveys, European hospitality averages
 */

// Currency configurations per language/market
export const currencies = {
  ua: { symbol: "₴", code: "UAH", locale: "uk-UA", name: "грн" },
  pl: { symbol: "zł", code: "PLN", locale: "pl-PL", name: "złoty" },
  en: { symbol: "€", code: "EUR", locale: "en-EU", name: "euro" }
};

// Service pricing by market (researched realistic prices for 2025-2026)
export const pricing = {
  ua: { // Ukraine — UAH prices
    beauty_manicure: 450,
    beauty_eyebrows: 350,
    beauty_lashes: 600,
    beauty_facial: 900,
    
    tattoo_consultation: 250,
    tattoo_small: 1500,     // small design up to palm size
    tattoo_medium: 3500,    // forearm/hand sized
    tattoo_large: 7000,     // sleeve/large back piece
    
    pub_drink: 80,          // beer/drink
    pub_meal: 180,          // plate/snack
    pub_cocktail: 140       // craft cocktail
  },
  
  pl: { // Poland — PLN prices (verified against 2025 Polish market rates)
    beauty_manicure: 120,   // average manicure in mid-range salon: 90-180 zł
    beauty_eyebrows: 90,    // brow styling: 60-130 zł
    beauty_lashes: 180,     // lash extensions: 150-250 zł  
    beauty_facial: 250,     // facial treatment: 200-400 zł
    
    tattoo_consultation: 80, // consultation: 50-150 zł
    tattoo_small: 400,      // small design: 300-600 zł
    tattoo_medium: 900,     // medium piece: 700-1500 zł  
    tattoo_large: 2000,     // large/sleeve: 1500-4000+ zł
    
    pub_drink: 18,          // beer: 15-25 zł
    pub_meal: 45,           // plate: 35-65 zł
    pub_cocktail: 35        // cocktail: 28-45 zł
  },
  
  en: { // Europe average — EUR prices (international showcase)
    beauty_manicure: 28,
    beauty_eyebrows: 22,
    beauty_lashes: 45,
    beauty_facial: 60,
    
    tattoo_consultation: 18,
    tattoo_small: 90,
    tattoo_medium: 200,
    tattoo_large: 450,
    
    pub_drink: 5,
    pub_meal: 12,
    pub_cocktail: 9
  }
};

// Helper functions
export const getCurrencySymbol = (lang) => {
  const normalizedLang = lang === 'uk' ? 'ua' : lang;
  return currencies[normalizedLang]?.symbol || "₴";
};

export const formatPrice = (amount, lang) => {
  const currency = currencies[lang] || currencies.ua;
  
  // Polish: number before symbol ("120 zł")
  if (lang === 'pl') return `${Math.round(amount)} ${currency.symbol}`;
  
  // Ukrainian/European: symbol before number ("₴450", "€28")
  return `${currency.symbol}${Math.round(amount)}`;
};

export const getPrice = (key, lang) => {
  const normalizedLang = lang === 'uk' ? 'ua' : lang;
  return pricing[normalizedLang]?.[key] || pricing.ua[key];
};
