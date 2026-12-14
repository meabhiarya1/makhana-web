import { recipes } from '../site.js'

export default function Kitchen() {
  return (
    <section className="band ivory" id="kitchen">
      <div className="wrap">
        <div className="head">
          <h2>Four ways to finish a pack</h2>
          <p>Makhana tastes mild, so it takes on whatever you cook it with.</p>
        </div>
        <div className="recipes">
          {recipes.map((r) => (
            <article key={r.img}>
              <img src={`./img/${r.img}.webp`} alt={r.alt} width="1000" height="1000" loading="lazy" />
              <div className="name"><h3>{r.name}</h3><span>{r.time}</span></div>
              <p className="need">{r.need}</p>
              <p>{r.how}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
