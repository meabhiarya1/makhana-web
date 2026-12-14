import { useState } from 'react'
import { useLang } from '../lang.jsx'
import { contact, products } from '../site.js'
import { bulkText, waLink } from '../whatsapp.js'
import { WhatsApp } from './Icons.jsx'

export function Bulk() {
  const { t } = useLang()
  const { bulk } = t
  // The place in the list is kept, not the words, so a choice survives a change of language.
  const [qty, setQty] = useState(0)
  const [use, setUse] = useState(0)
  const [city, setCity] = useState('')

  return (
    <section className="band sand" id="bulk">
      <div className="wrap bulk">
        <div className="head">
          <h2>{bulk.title}</h2>
          <p>{bulk.text}</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="bulk-qty">{bulk.qty}
            <select id="bulk-qty" value={qty} onChange={(e) => setQty(e.target.value)}>
              {bulk.quantities.map((o, i) => <option key={i} value={i}>{o}</option>)}
            </select>
          </label>
          <label htmlFor="bulk-use">{bulk.use}
            <select id="bulk-use" value={use} onChange={(e) => setUse(e.target.value)}>
              {bulk.uses.map((o, i) => <option key={i} value={i}>{o}</option>)}
            </select>
          </label>
          <label htmlFor="bulk-city">{bulk.city}
            <input id="bulk-city" value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" placeholder={bulk.cityHint} />
          </label>
          <a className="btn dark" href={waLink(bulkText(t, { qty, use, city }))} target="_blank" rel="noopener"><WhatsApp /> {bulk.button}</a>
        </form>
      </div>
    </section>
  )
}

export function Faq() {
  const { faq } = useLang().t
  return (
    <section className="band ivory" id="questions">
      <div className="wrap faq">
        <h2>{faq.title}</h2>
        <div>{faq.items.map((f, i) => <details key={i} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  const { footer } = t
  return (
    <footer>
      <div className="foot">
        <div className="about">
          <h2>{footer.title}</h2>
          <img src="./img/emblem.webp" alt={footer.logo} width="1000" height="1000" loading="lazy" />
        </div>
        <nav aria-label={footer.products}>
          <h3>{footer.products}</h3>
          <ul>
            {products.map((p) => <li key={p.id}><a href="#shop">{t.products[p.id].name}, {t.products[p.id].suta}</a></li>)}
            <li><a href="#bulk">{footer.bulk}</a></li>
          </ul>
        </nav>
        <nav aria-label={footer.explore}>
          <h3>{footer.explore}</h3>
          <ul>{Object.entries(footer.links).map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>
        <div className="reach">
          <h3>{footer.talk}</h3>
          <ul>
            {contact.whatsapp && <li><span>WhatsApp</span><a href={waLink(t.message.hello)} target="_blank" rel="noopener">+{contact.whatsapp}</a></li>}
            {contact.email && <li><span>{footer.email}</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.address && <li><span>{footer.address}</span>{contact.address}</li>}
            {contact.fssai && <li><span>{footer.fssai}</span>{contact.fssai}</li>}
          </ul>
          <a className="btn" href={waLink(t.message.hello)} target="_blank" rel="noopener"><WhatsApp /> {t.header.chat}</a>
        </div>
      </div>
      <div className="legal">
        <p>© {new Date().getFullYear()} AKT White Gold Makhana</p>
        <p>{footer.note}</p>
      </div>
    </footer>
  )
}
