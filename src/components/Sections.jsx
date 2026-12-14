import { useState } from 'react'
import { contact, faqs, products } from '../site.js'
import { hello, waLink } from '../whatsapp.js'
import { WhatsApp } from './Icons.jsx'

export function Bulk() {
  const [qty, setQty] = useState('5 to 10 kg')
  const [use, setUse] = useState('Shop or resale')
  const [city, setCity] = useState('')
  const text = `Namaste AKT, I have a bulk enquiry.\nQuantity: ${qty}\nFor: ${use}${city.trim() ? `\nCity: ${city.trim()}` : ''}\nPlease share your rates.`

  return (
    <section className="band sand" id="bulk">
      <div className="wrap bulk">
        <div className="head">
          <h2>Buying for a shop, a wedding or an office?</h2>
          <p>Tell us how much you need and where. We send you a rate for that quantity on WhatsApp.</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="bulk-qty">How much
            <select id="bulk-qty" value={qty} onChange={(e) => setQty(e.target.value)}>
              {['5 to 10 kg', '10 to 50 kg', '50 to 100 kg', 'More than 100 kg'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label htmlFor="bulk-use">What for
            <select id="bulk-use" value={use} onChange={(e) => setUse(e.target.value)}>
              {['Shop or resale', 'Wedding or event', 'Corporate gifting', 'Restaurant or sweets shop'].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label htmlFor="bulk-city">City
            <input id="bulk-city" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" placeholder="Your city" />
          </label>
          <a className="btn dark" href={waLink(text)} target="_blank" rel="noopener"><WhatsApp /> Ask for a bulk rate</a>
        </form>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="band ivory" id="questions">
      <div className="wrap faq">
        <h2>Questions people ask</h2>
        <div>{faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>
  )
}

const pages = [['shop', 'Shop'], ['why', 'Why makhana'], ['sizes', 'Size guide'], ['journey', 'How it is made'], ['farmers', 'Farmers'], ['kitchen', 'Recipes'], ['questions', 'Questions']]

export function Footer() {
  return (
    <footer>
      <div className="foot">
        <div className="about">
          <h2>Pure and premium, one pack at a time</h2>
          <img src="./img/emblem.webp" alt="AKT White Gold Makhana, Pure and Premium" width="1000" height="1000" loading="lazy" />
        </div>
        <nav aria-label="Our makhana">
          <h3>Our makhana</h3>
          <ul>
            {products.map((p) => <li key={p.id}><a href="#shop">{p.name}, {p.suta}</a></li>)}
            <li><a href="#bulk">Bulk orders</a></li>
          </ul>
        </nav>
        <nav aria-label="Explore">
          <h3>Explore</h3>
          <ul>{pages.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>
        <div className="reach">
          <h3>Talk to us</h3>
          <ul>
            {contact.whatsapp && <li><span>WhatsApp</span><a href={waLink(hello)} target="_blank" rel="noopener">+{contact.whatsapp}</a></li>}
            {contact.email && <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.address && <li><span>Address</span>{contact.address}</li>}
            {contact.fssai && <li><span>FSSAI licence</span>{contact.fssai}</li>}
          </ul>
          <a className="btn" href={waLink(hello)} target="_blank" rel="noopener"><WhatsApp /> Chat with us</a>
        </div>
      </div>
      <div className="legal">
        <p>© {new Date().getFullYear()} AKT White Gold Makhana</p>
        <p>Pictures are illustrations; packs may look different.</p>
      </div>
    </footer>
  )
}
