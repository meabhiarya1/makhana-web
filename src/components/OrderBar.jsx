import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang.jsx'
import { orderText, orderTotal, rupees, waLink } from '../whatsapp.js'
import { Close, WhatsApp } from './Icons.jsx'
import Stepper from './Stepper.jsx'

export default function OrderBar({ items, setQty }) {
  const { t } = useLang()
  const { order } = t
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
          <span><b>{order.packs(count)}</b> {order.inOrder}{total != null && `, ${rupees(total)}`}</span>
          <button type="button" className="btn small" onClick={() => dialog.current.showModal()}>{order.review}</button>
        </div>
      )}
      <dialog ref={dialog} aria-labelledby="order-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div className="sheet">
          <div className="name"><h2 id="order-title">{order.title}</h2><button type="button" className="x" aria-label={order.close} onClick={() => dialog.current.close()}><Close /></button></div>
          <ul>
            {items.map((i) => (
              <li key={i.key}>
                <div><b>{t.products[i.id].name}</b><span>{t.products[i.id].suta}, {t.pack(i.pack)}{i.price != null && `, ${order.each(rupees(i.price))}`}</span></div>
                <Stepper qty={i.qty} min={0} onChange={(q) => setQty(i.key, q)} label={t.shop.quantity(`${t.products[i.id].name} ${t.pack(i.pack)}`)} />
              </li>
            ))}
          </ul>
          <div className="two">
            <label htmlFor="o-name">{order.name}<input id="o-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label htmlFor="o-pin">{order.pin}<input id="o-pin" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="postal-code" /></label>
          </div>
          <p className="total">{total == null ? order.noTotal : <>{order.total} <b>{rupees(total)}</b> {order.plusDelivery}</>}</p>
          <a className="btn wide" href={waLink(orderText(t, items, { name, pin }))} target="_blank" rel="noopener"><WhatsApp /> {order.send}</a>
          <p className="fine">{order.fine}</p>
        </div>
      </dialog>
    </>
  )
}
