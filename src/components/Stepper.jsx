import { useLang } from '../lang.jsx'
import { Minus, Plus } from './Icons.jsx'

export default function Stepper({ qty, onChange, label, min = 1 }) {
  const { shop } = useLang().t
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label={shop.less} disabled={qty <= min} onClick={() => onChange(qty - 1)}><Minus /></button>
      <output aria-live="polite">{qty}</output>
      <button type="button" aria-label={shop.more} disabled={qty >= 99} onClick={() => onChange(qty + 1)}><Plus /></button>
    </div>
  )
}
