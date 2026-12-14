import FloatingPuffs from './FloatingPuffs.jsx'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="scene">
        <picture>
          <source media="(max-width: 1000px)" srcSet="./img/hero-m.webp" />
          <img src="./img/hero.webp" alt="A wooden bowl heaped with white makhana beside an AKT White Gold Makhana pack" fetchPriority="high" />
        </picture>
        <FloatingPuffs />
      </div>
      <div className="hero-copy">
        <h1>Makhana worth calling white gold</h1>
        <p>Big, light, crisp phool makhana in three sizes. Pick your packs here and send the order on WhatsApp.</p>
        <div className="row">
          <a className="btn" href="#shop">Choose your pack</a>
          <a className="btn line" href="#journey">See how it is made</a>
        </div>
      </div>
    </section>
  )
}
