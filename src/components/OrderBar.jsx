import { useEffect, useRef, useState } from 'react'
import { orderText, orderTotal, rupees, waLink } from '../whatsapp.js'
import { Close, WhatsApp } from './Icons.jsx'
import Stepper from './Stepper.jsx'

export default function OrderBar({ items, setQty }) {
  const dialog = useRef(null)
  const [name, setName] = useState('')
  const [pin, setPin] = useState('')
  const count = items.reduce((n, i) => n + i.qty, 0)
  const total = orderTotal(items)

  useEffect(() => { if (!count) dialog.current?.close() }, [count])

  return (
    <>
      {count > 0 && (
        <div className="bar" role="status">
          <span><b>{count} {count === 1 ? 'pack' : 'packs'}</b> in your order{total != null && `, ${rupees(total)}`}</span>
          <button type="button" className="btn small" onClick={() => dialog.current.showModal()}>Review order</button>
        </div>
      )}
      <dialog ref={dialog} aria-labelledby="order-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className="sheet">
          <div className="name"><h2 id="order-title">Your order</h2><button type="button" className="x" aria-label="Close" onClick={() => dialog.current.close()}><Close /></button></div>
          <ul>
            {items.map((i) => (
              <li key={i.key}>
                <div><b>{i.name}</b><span>{i.suta}, {i.pack}{i.price != null && `, ${rupees(i.price)} each`}</span></div>
                <Stepper qty={i.qty} min={0} onChange={(q) => setQty(i.key, q)} label={`${i.name} ${i.pack} quantity`} />
              </li>
            ))}
          </ul>
          <div className="two">
            <label htmlFor="o-name">Your name<input id="o-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label htmlFor="o-pin">PIN code<input id="o-pin" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="postal-code" /></label>
          </div>
          <p className="total">{total == null ? 'We reply with the price and delivery charge.' : <>Total <b>{rupees(total)}</b> plus delivery</>}</p>
          <a className="btn wide" href={waLink(orderText(items, { name, pin }))} target="_blank" rel="noopener"><WhatsApp /> Send order on WhatsApp</a>
          <p className="fine">WhatsApp opens with your order typed in. Nothing is sent until you press send.</p>
        </div>
      </dialog>
    </>
  )
}
