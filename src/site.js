// Products, prices and numbers live here, once for both languages.
// The wording is in src/text/en.js (English) and src/text/hi.js (Hindi).

// Contact details come from the .env file. See .env.example.
const env = import.meta.env
export const contact = {
  whatsapp: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  email: env.VITE_EMAIL || '',
  address: env.VITE_ADDRESS || '',
  fssai: env.VITE_FSSAI || '',
}

// Sizes and packs below are a starting point. Replace them with what you sell.
// prices: rupees per pack. Leave a price as null to show "Price on WhatsApp".
// Write packs as '250 g' or '1 kg'. The Hindi site turns them into ग्राम and किलो by itself.
export const products = [
  { id: 'classic', mm: [12, 15], prices: { '250 g': null, '500 g': null, '1 kg': null } },
  { id: 'premium', mm: [15, 18], prices: { '250 g': null, '500 g': null, '1 kg': null } },
  { id: 'jumbo', mm: [18, 22], prices: { '250 g': null, '500 g': null, '1 kg': null } },
]

// "Why makhana" section. Typical published values for plain makhana: about 350 kcal, 9.7 g protein
// and 0.1 g fat per 100 g, worked out for a 30 g bowl. Replace them with your own lab report.
export const nutrition = { kcal: 105, protein: 2.9, fatUnder: 0.1, proteinPer100: 9.7 }

// Grams of fat in 30 g, used for the bars.
export const fatInBowl = { makhana: 0.03, chips: 10, peanuts: 15 }
