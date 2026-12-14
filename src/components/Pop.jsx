import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lang.jsx'
import { popSound } from '../sound.js'
import { drawPuff, getSeed, getSheets, reducedMotion, runCanvas } from '../spin.js'

const MAX_PUFFS = 46

export default function Pop() {
  const t = useLang().t.pop
  const canvas = useRef(null)
  const pop = useRef(() => {})
  const [count, setCount] = useState(0)

  useEffect(() => {
    const sheets = getSheets(), seedImg = getSeed(), still = reducedMotion()
    let seeds = [], puffs = [], bits = [], W = 0, H = 0, wait = 1.2
    const floor = () => H - 26
    const R = () => Math.max(19, Math.min(W / 34, 34))

    const puff = (o) => ({ vx: 0, vy: 0, r: R() * (0.82 + Math.random() * 0.42), grow: 1, turn: Math.random(), spin: 0, sheet: sheets[Math.random() < 0.5 ? 0 : 1], fade: 1, ...o })
    const layout = (w, h) => {
      W = w; H = h
      const n = Math.max(7, Math.min(19, Math.floor(w / 62)))
      seeds = Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5) / n) * w, ready: 1, a: i * 2.1 }))
      // open with a few already popped
      if (!puffs.length) puffs = Array.from({ length: Math.round(n * 1.3) }, () => puff({ x: Math.random() * w, y: h - 60 - Math.random() * 60 }))
    }
    const burst = (s, byHand) => {
      if (!s || s.ready < 1) return
      s.ready = 0
      puffs.push(puff({ x: s.x, y: floor() - 20, vx: (Math.random() - 0.5) * 250, vy: -(H * 1.25 + Math.random() * H * 0.55), grow: 0.25, spin: (Math.random() - 0.5) * 2.4 }))
      for (let i = 0; i < 12; i++) { const a = -Math.PI * Math.random(), v = 90 + Math.random() * 270; bits.push({ x: s.x, y: floor() - 14, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, s: 1.5 + Math.random() * 3, gold: i % 3 === 0 }) }
      if (byHand) { popSound(1, s.x / W); setCount((c) => c + 1) }
    }
    // Nearest ready seed to the tap, or a random one from the button.
    pop.current = (x, byHand = true) => {
      const ready = seeds.filter((s) => s.ready >= 1)
      burst(x == null ? ready[Math.floor(Math.random() * ready.length)] : ready.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0], byHand)
    }

    return runCanvas(canvas.current, (ctx, w, h, dt, t) => {
      if (w !== W || h !== H) layout(w, h)
      if (!still && (wait -= dt) < 0) { wait = 0.9 + Math.random() * 1.3; pop.current(null, false) }

      // hot iron line
      const glow = ctx.createLinearGradient(0, floor() - 46, 0, h)
      glow.addColorStop(0, 'rgba(230,110,20,0)'); glow.addColorStop(1, `rgba(235,120,25,${0.34 + Math.sin(t * 3) * 0.05})`)
      ctx.fillStyle = glow; ctx.fillRect(0, floor() - 46, w, h)
      ctx.fillStyle = '#0d0603'; ctx.fillRect(0, floor() + 8, w, 40)
      ctx.fillStyle = '#d9772a'; ctx.fillRect(0, floor() + 7, w, 1.5)

      const overflow = puffs.length - MAX_PUFFS
      puffs.forEach((p, i) => {
        p.grow = Math.min(1, p.grow + dt * 6)
        p.vy += h * 2.1 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.turn += p.spin * dt
        if (p.x < p.r) { p.x = p.r; p.vx = Math.abs(p.vx) * 0.5 }
        if (p.x > w - p.r) { p.x = w - p.r; p.vx = -Math.abs(p.vx) * 0.5 }
        const ground = floor() - p.r * 0.8
        if (p.y > ground) { p.y = ground; p.vy = p.vy > 60 ? -p.vy * 0.34 : 0; p.vx *= 0.8; p.spin = p.vx / (p.r * 7) }
        if (i < overflow) p.fade -= dt * 1.5
      })
      for (let k = 0; k < 2; k++) for (let i = 0; i < puffs.length; i++) for (let j = i + 1; j < puffs.length; j++) {
        const a = puffs[i], b = puffs[j], dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * 0.9, d2 = dx * dx + dy * dy
        if (d2 >= min * min || d2 === 0) continue
        const d = Math.sqrt(d2), push = (min - d) / 2, nx = dx / d, ny = dy / d
        a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push
        const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
        if (rel < 0) { const q = rel * 0.6; a.vx += q * nx; a.vy += q * ny; b.vx -= q * nx; b.vy -= q * ny }
      }
      puffs = puffs.filter((p) => p.fade > 0)
      for (const p of puffs) { ctx.globalAlpha = p.fade; drawPuff(ctx, p.sheet, p.x, p.y, p.r * p.grow, p.turn) ; ctx.globalAlpha = 1 }

      const sr = R() * 0.6
      for (const s of seeds) {
        s.ready = Math.min(1, s.ready + dt * 0.5)
        if (s.ready <= 0.4 || !seedImg.naturalWidth) continue
        const size = sr * Math.min(1, (s.ready - 0.4) / 0.5), j = still ? 0 : Math.sin(t * 34 + s.a * 5) * 0.8
        ctx.save(); ctx.translate(s.x + j, floor() + 8 - size * 0.95); ctx.rotate(s.a); ctx.drawImage(seedImg, -size, -size, size * 2, size * 2); ctx.restore()
      }
      bits = bits.filter((b) => (b.life -= dt * 1.5) > 0)
      for (const b of bits) {
        b.vy += 620 * dt; b.x += b.vx * dt; b.y += b.vy * dt
        ctx.globalAlpha = b.life; ctx.fillStyle = b.gold ? '#f0cb74' : '#6b3416'
        ctx.fillRect(b.x, b.y, b.s, b.s)
      }
      ctx.globalAlpha = 1
    })
  }, [])

  return (
    <section className="pop" id="pop">
      <div className="wrap">
        <h2>{t.title}</h2>
        <p>{t.text}</p>
        <div className="row">
          <button type="button" className="btn" onClick={() => pop.current()}>{t.button}</button>
          <span role="status">{count > 0 && t.count(count)}</span>
        </div>
      </div>
      <canvas ref={canvas} aria-hidden="true" onPointerDown={(e) => pop.current(e.nativeEvent.offsetX)} />
    </section>
  )
}
