import { contact } from './site.js'

// With no number set, WhatsApp opens its own "choose a chat" screen, so no stranger gets a message.
export const waLink = (text) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const rupees = (n) => '₹' + n.toLocaleString('en-IN')

export function orderTotal(items) {
  if (!items.length || items.some((i) => i.price == null)) return null
  return items.reduce((sum, i) => sum + i.price * i.qty, 0)
}

// t is the wording of the language the customer is reading, so the message matches the page.
export function orderText(t, items, { name, pin }) {
  const m = t.message
  const total = orderTotal(items)
  return [
    m.order,
    '',
    ...items.map((i) => `• ${t.products[i.id].name} (${t.products[i.id].suta}), ${t.pack(i.pack)} x ${i.qty}${i.price != null ? ` = ${rupees(i.price * i.qty)}` : ''}`),
    '',
    total != null ? m.total(rupees(total)) : null,
    name.trim() ? `${m.name}: ${name.trim()}` : null,
    pin.trim() ? `${m.pin}: ${pin.trim()}` : null,
    total == null ? m.askPrice : null,
  ].filter((line) => line != null).join('\n')
}

export function bulkText(t, { qty, use, city }) {
  const m = t.message
  return [
    m.bulk,
    `${m.qty}: ${t.bulk.quantities[qty]}`,
    `${m.use}: ${t.bulk.uses[use]}`,
    city.trim() ? `${m.city}: ${city.trim()}` : null,
    m.askRate,
  ].filter((line) => line != null).join('\n')
}
