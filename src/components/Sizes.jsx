import { products } from '../site.js'

const SCALE = 26 // widest size shown, in mm

export default function Sizes() {
  return (
    <section className="band gold" id="sizes">
      <div className="wrap sizes">
        <div className="head">
          <h2>What does suta mean?</h2>
          <p>Suta is the trade’s measure for makhana. A higher number means a bigger puff. Every puff is a little different, so treat the millimetres as a guide.</p>
        </div>
        <ul className="ruler">
          {products.map((p, i) => (
            <li key={p.id}>
              <div className="puff"><img src={`./img/cut${i + 1}.webp`} alt="" style={{ width: `${(((p.mm[0] + p.mm[1]) / 2) / SCALE) * 100}%` }} loading="lazy" /></div>
              <strong>{p.mm[0]}–{p.mm[1]} mm</strong>
              <span>{p.name}, {p.suta}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
