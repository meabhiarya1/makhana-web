import { useEffect, useRef, useState } from 'react'
import { bowl, fatInBowl, reasons } from '../site.js'
import { reducedMotion } from '../spin.js'

// True once the element has scrolled into view.
function useSeen(margin = '-12%') {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); watch.disconnect() } }, { rootMargin: `0px 0px ${margin} 0px` })
    watch.observe(ref.current)
    return () => watch.disconnect()
  }, [margin])
  return [ref, seen]
}

function CountUp({ to, run }) {
  const [n, setN] = useState(to)
  useEffect(() => {
    if (!run || reducedMotion()) return
    let raf
    const start = performance.now()
    const step = (t) => {
      const p = Math.min((t - start) / 1300, 1)
      setN(to * (1 - (1 - p) ** 3))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => { cancelAnimationFrame(raf); setN(to) }
  }, [to, run])
  return n.toFixed(Number.isInteger(to) ? 0 : 1)
}

export default function Why() {
  const [numbers, numbersSeen] = useSeen()
  const [chart, chartSeen] = useSeen()
  const most = Math.max(...fatInBowl.map((f) => f.grams))

  return (
    <section id="why">
      <div className="macro">
        <div className="wrap" ref={numbers}>
          <h2>Why makhana?</h2>
          <p>Because a full 30 g bowl of plain makhana comes to just this much.</p>
          <dl>
            {bowl.map((b) => (
              <div key={b.label}>
                <dt>{b.label}</dt>
                <dd>{b.under ? `<${b.value}` : <CountUp to={b.value} run={numbersSeen} />}<small> {b.unit}</small></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="band ivory">
        <div className="wrap why">
          <div className={`chart ${chartSeen ? 'seen' : ''}`} ref={chart}>
            <h3>Fat in a 30 g bowl</h3>
            <ul>
              {fatInBowl.map((f) => (
                <li key={f.name} className={f.ours ? 'ours' : ''}>
                  <span>{f.name}</span><b>{f.text}</b>
                  <i aria-hidden="true"><em style={{ width: `${Math.max((f.grams / most) * 100, 1.2)}%` }} /></i>
                </li>
              ))}
            </ul>
            <p>Peanuts have more fat, and more protein too. If you roast makhana in ghee, count the ghee: one teaspoon adds about 5 g of fat.</p>
          </div>
          <ul className="reasons">
            {reasons.map((r) => <li key={r.title}><h3>{r.title}</h3><p>{r.text}</p></li>)}
          </ul>
          <p className="fine">Typical published values for plain makhana, chips and dry roasted peanuts. The label on your pack is the final word. Makhana is a food, not a medicine, so please ask your doctor if you follow a special diet.</p>
        </div>
      </div>
    </section>
  )
}
