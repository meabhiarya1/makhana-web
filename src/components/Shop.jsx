import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang.jsx'
import { products } from '../site.js'
import { rupees } from '../whatsapp.js'
import Stepper from './Stepper.jsx'

function Card({ product, onAdd }) {
  const { t } = useLang()
  const { name, suta, note, goodFor } = t.products[product.id]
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
      <div className="shot"><img src={`./img/pack-${product.id}.webp`} alt={t.shop.alt(name)} loading="lazy" /></div>
      <div className="info">
        <div className="name"><h3>{name}</h3><span>{suta}</span></div>
        <p>{note}</p>
        <p className="for"><b>{t.shop.goodFor}</b> {goodFor}</p>
        <fieldset>
          <legend>{t.shop.pack}</legend>
          <div className="chips">
            {packs.map((p) => (
              <label key={p}>
                <input type="radio" name={`pack-${product.id}`} id={`pack-${product.id}-${p.replace(/\s/g, '')}`} checked={pack === p} onChange={() => setPack(p)} />
                <span>{t.pack(p)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="price">{price == null ? t.shop.askPrice : rupees(price)}</p>
        <div className="buy">
          <Stepper qty={qty} onChange={setQty} label={t.shop.quantity(name)} />
          <button type="button" className="btn dark" onClick={add}>{added ? t.shop.added : t.shop.add}</button>
        </div>
      </div>
    </article>
  )
}

export default function Shop({ onAdd }) {
  const { shop } = useLang().t
  return (
    <section className="band ivory" id="shop">
      <div className="wrap">
        <div className="head">
          <h2>{shop.title}</h2>
          <p>{shop.text}</p>
        </div>
        <div className="cards">{products.map((p) => <Card key={p.id} product={p} onAdd={onAdd} />)}</div>
      </div>
    </section>
  )
}
