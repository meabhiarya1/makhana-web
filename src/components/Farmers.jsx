import { useEffect, useRef } from 'react'
import { farmers, farmFacts } from '../site.js'
import { reducedMotion } from '../spin.js'

export default function Farmers() {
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
        <video ref={video} src="./img/farm.mp4" poster="./img/farm.webp" muted loop playsInline preload="metadata" aria-label="Illustration: at sunrise, one farmer poles a boat across a pond while another lifts a basket of makhana seeds from the water" />
        <div className="wrap"><h2>Before it is white gold, it is hard work</h2></div>
      </div>
      <div className="band">
        <div className="wrap farm-text">
          <div>
            <p className="lead">Every puff in the pack was once a black seed at the bottom of a pond, found by hand.</p>
            <p>In the Mithila region of Bihar this skill belongs largely to the Mallah community, who have worked the ponds for generations. They wade in, dive to the mud and bring the seeds up in cane baskets. At home, families roast and pop them, and much of that work is done by women.</p>
            <p>When you pay for good makhana, this is the work you are paying for.</p>
          </div>
          <dl>{farmFacts.map((f) => <div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}</dl>
        </div>
        {farmers.length > 0 && (
          <div className="wrap people">
            {farmers.map((f) => (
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
