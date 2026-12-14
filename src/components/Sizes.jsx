import { useLang } from '../lang.jsx'
import { products } from '../site.js'

const SCALE = 26 // widest size shown, in mm

export default function Sizes() {
  const { t } = useLang()
  return (
    <section className="band gold" id="sizes">
      <div className="wrap sizes">
        <div className="head">
          <h2>{t.sizes.title}</h2>
          <p>{t.sizes.text}</p>
        </div>
        <ul className="ruler">
          {products.map((p, i) => (
            <li key={p.id}>
              <div className="puff"><img src={`./img/cut${i + 1}.webp`} alt="" style={{ width: `${(((p.mm[0] + p.mm[1]) / 2) / SCALE) * 100}%` }} loading="lazy" /></div>
              <strong>{p.mm[0]}–{p.mm[1]} {t.sizes.mm}</strong>
              <span>{t.products[p.id].name}, {t.products[p.id].suta}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
