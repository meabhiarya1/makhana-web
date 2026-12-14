import { useLang } from '../lang.jsx'
import FloatingPuffs from './FloatingPuffs.jsx'

export default function Hero() {
  const { hero } = useLang().t
  return (
    <section className="hero" id="home">
      <div className="scene">
        <picture>
          <source media="(max-width: 1000px)" srcSet="./img/hero-m.webp" />
          <img src="./img/hero.webp" alt={hero.alt} fetchPriority="high" />
        </picture>
        <FloatingPuffs />
      </div>
      <div className="hero-copy">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>
        <div className="row">
          <a className="btn" href="#shop">{hero.shop}</a>
          <a className="btn line" href="#journey">{hero.journey}</a>
        </div>
      </div>
    </section>
  )
}
