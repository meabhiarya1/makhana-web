import { contact } from './site.js'

// With no number set, WhatsApp opens its own "choose a chat" screen, so no stranger gets a message.
export const waLink = (text) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const hello = 'Namaste AKT, I would like to know more about your makhana.'

export const rupees = (n) => '₹' + n.toLocaleString('en-IN')

export function orderTotal(items) {
  if (!items.length || items.some((i) => i.price == null)) return null
  return items.reduce((sum, i) => sum + i.price * i.qty, 0)
}

export function orderText(items, { name, pin }) {
  const total = orderTotal(items)
  return [
    'Namaste AKT, I would like to order:',
    '',
    ...items.map((i) => `• ${i.name} (${i.suta}), ${i.pack} x ${i.qty}${i.price != null ? ` = ${rupees(i.price * i.qty)}` : ''}`),
    '',
    total != null ? `Total: ${rupees(total)} + delivery` : null,
    name.trim() ? `Name: ${name.trim()}` : null,
    pin.trim() ? `PIN code: ${pin.trim()}` : null,
    total == null ? 'Please share the price and delivery charge.' : null,
  ].filter((line) => line != null).join('\n')
}
