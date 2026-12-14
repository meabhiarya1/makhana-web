import { useEffect, useRef } from 'react'
import { useLang } from '../lang.jsx'
import { reducedMotion } from '../spin.js'

export default function Farmers() {
  const { farmers } = useLang().t
  const video = useRef(null)

  // Play only while on screen, and never for people who ask for less motion.
  useEffect(() => {
    if (reducedMotion()) return
    const v = video.current
    const seen = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause() })
    seen.observe(v)
    return () => seen.disconnect()
  }, [])

  return (
    <section className="farm" id="farmers">
      <div className="dawn">
        <video ref={video} src="./img/farm.mp4" poster="./img/farm.webp" muted loop playsInline preload="metadata" aria-label={farmers.video} />
        <div className="wrap"><h2>{farmers.title}</h2></div>
      </div>
      <div className="band">
        <div className="wrap farm-text">
          <div>
            <p className="lead">{farmers.lead}</p>
            {farmers.text.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <dl>{farmers.facts.map((f, i) => <div key={i}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}</dl>
        </div>
        {farmers.people.length > 0 && (
          <div className="wrap people">
            {farmers.people.map((f) => (
              <figure key={f.name}>
                {f.photo && <img src={f.photo} alt={f.name} loading="lazy" />}
                <blockquote>{f.quote}</blockquote>
                <figcaption><b>{f.name}</b>, {f.village}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
