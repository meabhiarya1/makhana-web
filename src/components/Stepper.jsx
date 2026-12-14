import { Minus, Plus } from './Icons.jsx'

export default function Stepper({ qty, onChange, label, min = 1 }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label="One less" disabled={qty <= min} onClick={() => onChange(qty - 1)}><Minus /></button>
      <output aria-live="polite">{qty}</output>
      <button type="button" aria-label="One more" disabled={qty >= 99} onClick={() => onChange(qty + 1)}><Plus /></button>
    </div>
  )
}
