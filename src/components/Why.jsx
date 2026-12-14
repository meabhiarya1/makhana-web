import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang.jsx'
import { nutrition } from '../site.js'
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
  const { why } = useLang().t
  const [numbers, numbersSeen] = useSeen()
  const [chart, chartSeen] = useSeen()
  const most = Math.max(...why.bars.map((f) => f.grams))

  return (
    <section id="why">
      <div className="macro">
        <div className="wrap" ref={numbers}>
          <h2>{why.title}</h2>
          <p>{why.text}</p>
          <dl>
            <div><dt>{why.energy}</dt><dd><CountUp to={nutrition.kcal} run={numbersSeen} /><small> {why.kcal}</small></dd></div>
            <div><dt>{why.protein}</dt><dd><CountUp to={nutrition.protein} run={numbersSeen} /><small> {why.g}</small></dd></div>
            <div><dt>{why.fat}</dt><dd>{`<${nutrition.fatUnder}`}<small> {why.g}</small></dd></div>
          </dl>
        </div>
      </div>
      <div className="band ivory">
        <div className="wrap why">
          <div className={`chart ${chartSeen ? 'seen' : ''}`} ref={chart}>
            <h3>{why.chart}</h3>
            <ul>
              {why.bars.map((f, i) => (
                <li key={i} className={f.ours ? 'ours' : ''}>
                  <span>{f.name}</span><b>{f.text}</b>
                  <i aria-hidden="true"><em style={{ width: `${Math.max((f.grams / most) * 100, 1.2)}%` }} /></i>
                </li>
              ))}
            </ul>
            <p>{why.note}</p>
          </div>
          <ul className="reasons">
            {why.reasons.map((r, i) => <li key={i}><h3>{r.title}</h3><p>{r.text}</p></li>)}
          </ul>
          <p className="fine">{why.fine}</p>
        </div>
      </div>
    </section>
  )
}
