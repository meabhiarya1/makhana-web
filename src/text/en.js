// All English wording on the site. Change the same line in hi.js to keep both languages matching.
import { fatInBowl, nutrition } from '../site.js'

export default {
  title: 'AKT White Gold Makhana',
  description: 'AKT White Gold Makhana: crisp phool makhana in three sizes. Choose your packs and order on WhatsApp. Bulk and gifting orders welcome.',
  language: 'Language',

  pack: (p) => p, // '250 g' stays '250 g'

  header: {
    home: 'AKT White Gold Makhana, home',
    menu: 'Main',
    open: 'Open menu',
    close: 'Close menu',
    chat: 'Chat with us',
    links: { shop: 'Shop', why: 'Why makhana', sizes: 'Sizes', journey: 'How it is made', farmers: 'Farmers', kitchen: 'Recipes', bulk: 'Bulk', questions: 'FAQ' },
  },

  sound: { on: 'Turn pop sound on', off: 'Turn pop sound off' },

  hero: {
    title: 'Makhana worth calling white gold',
    text: 'Big, light, crisp phool makhana in three sizes. Pick your packs here and send the order on WhatsApp.',
    shop: 'Choose your pack',
    journey: 'See how it is made',
    alt: 'A wooden bowl heaped with white makhana beside an AKT White Gold Makhana pack',
  },

  products: {
    classic: { name: 'Classic', suta: '4 suta', note: 'The everyday size. Quick to roast, and it soaks up milk well.', goodFor: 'Kheer, sabzi, daily snacking' },
    premium: { name: 'Premium', suta: '5 suta', note: 'Rounder and lighter. Holds ghee and masala without going soft.', goodFor: 'Roasting, tea time, lunch boxes' },
    jumbo: { name: 'Jumbo', suta: '6 suta+', note: 'The biggest puffs, with the loudest crunch. The one to put on the table for guests.', goodFor: 'Gifting, festivals, dry fruit trays' },
  },

  shop: {
    title: 'Three sizes, nothing added',
    text: 'Plain popped makhana. Add what you need and we confirm the price and delivery on WhatsApp.',
    goodFor: 'Good for',
    pack: 'Pack size',
    askPrice: 'Price on WhatsApp',
    add: 'Add to order',
    added: 'Added',
    alt: (name) => `${name} makhana pack`,
    quantity: (name) => `${name} quantity`,
    less: 'One less',
    more: 'One more',
  },

  // Keep to facts about the food here. FSSAI does not allow claims to treat or prevent a disease.
  why: {
    title: 'Why makhana?',
    text: 'Because a full 30 g bowl of plain makhana comes to just this much.',
    energy: 'energy', protein: 'protein', fat: 'fat', kcal: 'kcal', g: 'g',
    chart: 'Fat in a 30 g bowl',
    bars: [
      { name: 'Plain makhana', grams: fatInBowl.makhana, text: `under ${nutrition.fatUnder} g`, ours: true },
      { name: 'Potato chips', grams: fatInBowl.chips, text: `about ${fatInBowl.chips} g` },
      { name: 'Roasted peanuts', grams: fatInBowl.peanuts, text: `about ${fatInBowl.peanuts} g` },
    ],
    note: 'Peanuts have more fat, and more protein too. If you roast makhana in ghee, count the ghee: one teaspoon adds about 5 g of fat.',
    reasons: [
      { title: 'Very low in fat', text: 'Makhana is popped with dry heat, not fried in oil, so the plain puff carries almost no fat.' },
      { title: 'A source of plant protein', text: `About ${nutrition.proteinPer100} g in every 100 g, from a seed. Useful if you eat vegetarian.` },
      { title: 'A big bowl for few calories', text: `The puffs are mostly air. A 30 g serving looks generous and stays near ${nutrition.kcal} kcal.` },
      { title: 'A seed, not a grain', text: 'It comes from a water lily, not wheat, barley or rye. That is also why many families eat it during a vrat.' },
      { title: 'You decide what goes on it', text: 'Our packs are plain. Salt, ghee, masala or jaggery are your choice, and so is the amount.' },
    ],
    fine: 'Typical published values for plain makhana, chips and dry roasted peanuts. The label on your pack is the final word. Makhana is a food, not a medicine, so please ask your doctor if you follow a special diet.',
  },

  sizes: {
    title: 'What does suta mean?',
    text: 'Suta is the trade’s measure for makhana. A higher number means a bigger puff. Every puff is a little different, so treat the millimetres as a guide.',
    mm: 'mm',
  },

  journey: {
    title: 'From black seed to white puff',
    steps: [
      { img: 'step-pond', title: 'It begins underwater', text: 'Makhana is the seed of a prickly water lily that grows in still ponds. Bihar grows most of India’s crop. Divers gather the fallen seeds from the pond bed by hand.', alt: 'Round lily leaves on a still pond with dark seeds resting on one leaf' },
      { img: 'step-dry', title: 'Washed and sun-dried', text: 'The seeds come up black and hard as pebbles. They are washed, dried in the sun and sorted by size so that each batch roasts evenly.', alt: 'A heap of black makhana seeds drying on a jute mat' },
      { img: 'step-roast', title: 'Roasted, rested, roasted again', text: 'The seeds are turned in a hot iron pan, rested for two to three days, then roasted once more. The kernel loosens inside its shell.', alt: 'Black seeds roasting in an iron pan with firelight below' },
      { img: 'step-pop', title: 'One strike, and it pops', text: 'While still very hot, each seed is struck with a wooden mallet. The shell cracks and the kernel bursts out, white and light.', alt: 'White makhana puffs leaping up from a pile beside black seeds' },
      { img: 'step-sort', title: 'Graded by size', text: 'The puffs are rubbed clean and graded. Traders measure them in suta: the higher the number, the bigger the makhana.', alt: 'Three rows of makhana from small to large' },
    ],
  },

  farmers: {
    title: 'Before it is white gold, it is hard work',
    video: 'Illustration: at sunrise, one farmer poles a boat across a pond while another lifts a basket of makhana seeds from the water',
    lead: 'Every puff in the pack was once a black seed at the bottom of a pond, found by hand.',
    text: [
      'In the Mithila region of Bihar this skill belongs largely to the Mallah community, who have worked the ponds for generations. They wade in, dive to the mud and bring the seeds up in cane baskets. At home, families roast and pop them, and much of that work is done by women.',
      'When you pay for good makhana, this is the work you are paying for.',
    ],
    // General facts about makhana harvesting in Bihar, from published reports.
    facts: [
      { value: 'Aug to Oct', label: 'The main harvest. Work starts early in the morning, before the sun is high.' },
      { value: '6 to 8 hours', label: 'A day spent chest-deep in the pond, feeling for seeds in the mud.' },
      { value: '2 to 3 rounds', label: 'The same pond is searched again and again until the bed is clear.' },
    ],
    // Your own farmers. Cards appear on the site once you add real people here and in hi.js. Example:
    // { name: 'Full name', village: 'Village, district', quote: 'In their own words', photo: './img/farmer-1.webp' }
    people: [],
  },

  pop: {
    title: 'Pop one yourself',
    text: 'Tap the hot pan and a seed turns into makhana.',
    button: 'Pop a seed',
    count: (n) => `You popped ${n} makhana`,
  },

  kitchen: {
    title: 'Four ways to finish a pack',
    text: 'Makhana tastes mild, so it takes on whatever you cook it with.',
    recipes: [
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
    ],
  },

  bulk: {
    title: 'Buying for a shop, a wedding or an office?',
    text: 'Tell us how much you need and where. We send you a rate for that quantity on WhatsApp.',
    qty: 'How much', use: 'What for', city: 'City', cityHint: 'Your city',
    quantities: ['5 to 10 kg', '10 to 50 kg', '50 to 100 kg', 'More than 100 kg'],
    uses: ['Shop or resale', 'Wedding or event', 'Corporate gifting', 'Restaurant or sweets shop'],
    button: 'Ask for a bulk rate',
  },

  faq: {
    title: 'Questions people ask',
    items: [
      { q: 'How do I place an order?', a: 'Choose a size and pack above, tap Add to order, then Send order on WhatsApp. Your order opens as a ready message. We reply with the total, the delivery charge and how to pay.' },
      { q: 'Which size should I buy?', a: 'Take Classic for kheer and daily cooking, Premium for roasting and snacking, and Jumbo for guests and gifts. The taste is the same; the size and crunch change.' },
      { q: 'How do I keep makhana crisp?', a: 'Keep it in an airtight jar, away from steam and sunlight. If it turns soft, dry roast it on a low flame for 5 minutes and let it cool fully before closing the jar.' },
      { q: 'Is it roasted or raw?', a: 'These packs are plain popped makhana with no salt or spice. Roast for 8 to 10 minutes at home for the best crunch.' },
      { q: 'Where do you deliver?', a: 'Send your PIN code with the order. We confirm the delivery time and charge before you pay.' },
    ],
  },

  footer: {
    title: 'Pure and premium, one pack at a time',
    logo: 'AKT White Gold Makhana, Pure and Premium',
    products: 'Our makhana', bulk: 'Bulk orders', explore: 'Explore', talk: 'Talk to us',
    links: { shop: 'Shop', why: 'Why makhana', sizes: 'Size guide', journey: 'How it is made', farmers: 'Farmers', kitchen: 'Recipes', questions: 'Questions' },
    email: 'Email', address: 'Address', fssai: 'FSSAI licence',
    note: 'Pictures are illustrations; packs may look different.',
  },

  order: {
    packs: (n) => (n === 1 ? '1 pack' : `${n} packs`),
    inOrder: 'in your order',
    review: 'Review order',
    title: 'Your order',
    close: 'Close',
    each: (price) => `${price} each`,
    name: 'Your name', pin: 'PIN code',
    noTotal: 'We reply with the price and delivery charge.',
    total: 'Total', plusDelivery: 'plus delivery',
    send: 'Send order on WhatsApp',
    fine: 'WhatsApp opens with your order typed in. Nothing is sent until you press send.',
  },

  // Messages that open in WhatsApp
  message: {
    hello: 'Namaste AKT, I would like to know more about your makhana.',
    order: 'Namaste AKT, I would like to order:',
    total: (amount) => `Total: ${amount} + delivery`,
    name: 'Name', pin: 'PIN code',
    askPrice: 'Please share the price and delivery charge.',
    bulk: 'Namaste AKT, I have a bulk enquiry.',
    qty: 'Quantity', use: 'For', city: 'City',
    askRate: 'Please share your rates.',
  },
}
