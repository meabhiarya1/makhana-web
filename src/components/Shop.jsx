import { useEffect, useRef, useState } from 'react'
import { products } from '../site.js'
import { rupees } from '../whatsapp.js'
import Stepper from './Stepper.jsx'

function Card({ product, onAdd }) {
  const packs = Object.keys(product.prices)
  const [pack, setPack] = useState(packs[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const timer = useRef()
  const price = product.prices[pack]

  useEffect(() => () => clearTimeout(timer.current), [])

  const add = () => {
    onAdd(product, pack, qty)
    setQty(1)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className={`card ${product.id}`}>
      <div className="shot"><img src={`./img/pack-${product.id}.webp`} alt={`${product.name} makhana pack`} loading="lazy" /></div>
      <div className="info">
        <div className="name"><h3>{product.name}</h3><span>{product.suta}</span></div>
        <p>{product.note}</p>
        <p className="for"><b>Good for</b> {product.goodFor}</p>
        <fieldset>
          <legend>Pack size</legend>
          <div className="chips">
            {packs.map((p) => (
              <label key={p}>
                <input type="radio" name={`pack-${product.id}`} id={`pack-${product.id}-${p.replace(/\s/g, '')}`} checked={pack === p} onChange={() => setPack(p)} />
                <span>{p}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="price">{price == null ? 'Price on WhatsApp' : rupees(price)}</p>
        <div className="buy">
          <Stepper qty={qty} onChange={setQty} label={`${product.name} quantity`} />
          <button type="button" className="btn dark" onClick={add}>{added ? 'Added' : 'Add to order'}</button>
        </div>
      </div>
    </article>
  )
}

export default function Shop({ onAdd }) {
  return (
    <section className="band ivory" id="shop">
      <div className="wrap">
        <div className="head">
          <h2>Three sizes, nothing added</h2>
          <p>Plain popped makhana. Add what you need and we confirm the price and delivery on WhatsApp.</p>
        </div>
        <div className="cards">{products.map((p) => <Card key={p.id} product={p} onAdd={onAdd} />)}</div>
      </div>
    </section>
  )
}
