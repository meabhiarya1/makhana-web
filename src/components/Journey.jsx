import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang.jsx'

export default function Journey() {
  const { title, steps } = useLang().t.journey
  const [active, setActive] = useState(0)
  const list = useRef(null)

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    list.current.querySelectorAll('li').forEach((li) => seen.observe(li))
    return () => seen.disconnect()
  }, [])

  return (
    <section className="band espresso" id="journey">
      <div className="wrap journey">
        <div className="stage" aria-hidden="true">
          {steps.map((s, i) => <img key={s.img} src={`./img/${s.img}.webp`} alt="" className={i === active ? 'on' : ''} loading="lazy" />)}
        </div>
        <div>
          <h2>{title}</h2>
          <ol ref={list}>
            {steps.map((s, i) => (
              <li key={s.img} data-i={i} className={i === active ? 'on' : ''}>
                <img src={`./img/${s.img}.webp`} alt={s.alt} width="1000" height="1200" loading="lazy" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
