// Products, prices and text live here. Phone and email live in .env.

// Contact details come from the .env file. See .env.example.
const env = import.meta.env
export const contact = {
  whatsapp: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  email: env.VITE_EMAIL || '',
  address: env.VITE_ADDRESS || '',
  fssai: env.VITE_FSSAI || '',
}

// Sizes, uses and packs below are a starting point. Replace them with what you sell.
// prices: rupees per pack. Leave a price as null to show "Price on WhatsApp".
export const products = [
  {
    id: 'classic',
    name: 'Classic',
    suta: '4 suta',
    mm: [12, 15],
    note: 'The everyday size. Quick to roast, and it soaks up milk well.',
    goodFor: 'Kheer, sabzi, daily snacking',
    prices: { '250 g': null, '500 g': null, '1 kg': null },
  },
  {
    id: 'premium',
    name: 'Premium',
    suta: '5 suta',
    mm: [15, 18],
    note: 'Rounder and lighter. Holds ghee and masala without going soft.',
    goodFor: 'Roasting, tea time, lunch boxes',
    prices: { '250 g': null, '500 g': null, '1 kg': null },
  },
  {
    id: 'jumbo',
    name: 'Jumbo',
    suta: '6 suta+',
    mm: [18, 22],
    note: 'The biggest puffs, with the loudest crunch. The one to put on the table for guests.',
    goodFor: 'Gifting, festivals, dry fruit trays',
    prices: { '250 g': null, '500 g': null, '1 kg': null },
  },
]

export const steps = [
  { img: 'step-pond', title: 'It begins underwater', text: 'Makhana is the seed of a prickly water lily that grows in still ponds. Bihar grows most of India’s crop. Divers gather the fallen seeds from the pond bed by hand.', alt: 'Round lily leaves on a still pond with dark seeds resting on one leaf' },
  { img: 'step-dry', title: 'Washed and sun-dried', text: 'The seeds come up black and hard as pebbles. They are washed, dried in the sun and sorted by size so that each batch roasts evenly.', alt: 'A heap of black makhana seeds drying on a jute mat' },
  { img: 'step-roast', title: 'Roasted, rested, roasted again', text: 'The seeds are turned in a hot iron pan, rested for two to three days, then roasted once more. The kernel loosens inside its shell.', alt: 'Black seeds roasting in an iron pan with firelight below' },
  { img: 'step-pop', title: 'One strike, and it pops', text: 'While still very hot, each seed is struck with a wooden mallet. The shell cracks and the kernel bursts out, white and light.', alt: 'White makhana puffs leaping up from a pile beside black seeds' },
  { img: 'step-sort', title: 'Graded by size', text: 'The puffs are rubbed clean and graded. Traders measure them in suta: the higher the number, the bigger the makhana.', alt: 'Three rows of makhana from small to large' },
]

// General facts about makhana harvesting in Bihar, from published reports.
export const farmFacts = [
  { value: 'Aug to Oct', label: 'The main harvest. Work starts early in the morning, before the sun is high.' },
  { value: '6 to 8 hours', label: 'A day spent chest-deep in the pond, feeling for seeds in the mud.' },
  { value: '2 to 3 rounds', label: 'The same pond is searched again and again until the bed is clear.' },
]

// Your own farmers. The cards appear on the site once you add real people here. Example:
// { name: 'Full name', village: 'Village, district', quote: 'In their own words', photo: './img/farmer-1.webp' }
export const farmers = []

export const recipes = [
  { img: 'dish-ghee', name: 'Ghee and sea salt', time: '10 min', alt: 'Ghee roasted makhana in a brass bowl',
    need: '2 cups makhana, 1 tbsp ghee, salt, black pepper',
    how: 'Warm the ghee on a low flame. Add the makhana and stir for 8 to 10 minutes, until one snaps cleanly between your fingers. Season while hot.' },
  { img: 'dish-peri', name: 'Peri peri', time: '12 min', alt: 'Red spiced makhana in a black bowl',
    need: '2 cups makhana, 1 tbsp oil, 2 tsp peri peri masala, pinch of sugar',
    how: 'Roast the makhana in the oil until crisp. Turn off the heat, wait one minute, then toss with the masala and sugar so the spice does not burn.' },
  { img: 'dish-caramel', name: 'Jaggery crunch', time: '15 min', alt: 'Glossy jaggery coated makhana in a wooden bowl',
    need: '3 cups roasted makhana, ½ cup jaggery, 1 tbsp ghee, sesame',
    how: 'Melt the jaggery with the ghee until a drop turns hard in cold water. Fold in the makhana and sesame, spread on a greased plate and break apart when cool.' },
  { img: 'dish-kheer', name: 'Makhana kheer', time: '30 min', alt: 'Makhana kheer with pistachio and saffron in a white bowl',
    need: '1 cup makhana, 1 litre full cream milk, sugar, cardamom, pistachio',
    how: 'Roast the makhana in a little ghee and crush half. Simmer all of it in the milk for 20 to 25 minutes until thick. Add sugar, cardamom and pistachio.' },
]

// "Why makhana" section. Figures are typical published values for plain makhana, worked out for a 30 g bowl:
// per 100 g, about 350 kcal, 9.7 g protein and 0.1 g fat. Replace them with your own lab report.
// Keep to facts about the food here. FSSAI does not allow claims to treat or prevent a disease.
export const bowl = [
  { value: 105, unit: 'kcal', label: 'energy' },
  { value: 2.9, unit: 'g', label: 'protein' },
  { value: 0.1, unit: 'g', label: 'fat', under: true },
]

export const fatInBowl = [
  { name: 'Plain makhana', grams: 0.03, text: 'under 0.1 g', ours: true },
  { name: 'Potato chips', grams: 10, text: 'about 10 g' },
  { name: 'Roasted peanuts', grams: 15, text: 'about 15 g' },
]

export const reasons = [
  { title: 'Very low in fat', text: 'Makhana is popped with dry heat, not fried in oil, so the plain puff carries almost no fat.' },
  { title: 'A source of plant protein', text: 'About 9.7 g in every 100 g, from a seed. Useful if you eat vegetarian.' },
  { title: 'A big bowl for few calories', text: 'The puffs are mostly air. A 30 g serving looks generous and stays near 105 kcal.' },
  { title: 'A seed, not a grain', text: 'It comes from a water lily, not wheat, barley or rye. That is also why many families eat it during a vrat.' },
  { title: 'You decide what goes on it', text: 'Our packs are plain. Salt, ghee, masala or jaggery are your choice, and so is the amount.' },
]

export const faqs = [
  { q: 'How do I place an order?', a: 'Choose a size and pack above, tap Add, then Send order on WhatsApp. Your order opens as a ready message. We reply with the total, the delivery charge and how to pay.' },
  { q: 'Which size should I buy?', a: 'Take Classic for kheer and daily cooking, Premium for roasting and snacking, and Jumbo for guests and gifts. The taste is the same; the size and crunch change.' },
  { q: 'How do I keep makhana crisp?', a: 'Keep it in an airtight jar, away from steam and sunlight. If it turns soft, dry roast it on a low flame for 5 minutes and let it cool fully before closing the jar.' },
  { q: 'Is it roasted or raw?', a: 'These packs are plain popped makhana with no salt or spice. Roast for 8 to 10 minutes at home for the best crunch.' },
  { q: 'Where do you deliver?', a: 'Send your PIN code with the order. We confirm the delivery time and charge before you pay.' },
]
