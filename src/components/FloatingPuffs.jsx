import { useEffect, useRef } from 'react'
import { drawPuff, getSheets, reducedMotion, runCanvas } from '../spin.js'

// x and y are fractions of the hero picture, so the puffs stay above the bowl at any size.
const WIDE = [[0.53, 0.24, 0.030, 0], [0.62, 0.13, 0.026, 1], [0.69, 0.25, 0.022, 0], [0.455, 0.30, 0.019, 1], [0.725, 0.12, 0.016, 1]]
const TALL = [[0.16, 0.37, 0.052, 0], [0.36, 0.28, 0.046, 1], [0.50, 0.40, 0.036, 0], [0.60, 0.17, 0.034, 1]]

export default function FloatingPuffs() {
  const ref = useRef(null)
  useEffect(() => {
    const sheets = getSheets()
    const still = reducedMotion()
    const aim = { x: 0, y: 0 }, at = { x: 0, y: 0 }
    const move = (e) => { aim.x = e.clientX / window.innerWidth - 0.5; aim.y = e.clientY / window.innerHeight - 0.5 }
    window.addEventListener('pointermove', move, { passive: true })
    const dust = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 1.7, v: 0.008 + Math.random() * 0.018, p: Math.random() * 6 }))
    const stop = runCanvas(ref.current, (ctx, w, h, dt, time) => {
      const t = still ? 0 : time
      at.x += (aim.x - at.x) * 0.05; at.y += (aim.y - at.y) * 0.05
      // gold dust, like the glitter at the foot of the logo
      for (const d of dust) {
        if (!still) { d.y -= d.v * dt; if (d.y < 0) d.y = 1 }
        ctx.globalAlpha = 0.16 + 0.5 * Math.max(0, Math.sin(t * 1.3 + d.p))
        ctx.fillStyle = '#f0cb74'
        ctx.beginPath(); ctx.arc((d.x + Math.sin(t * 0.3 + d.p) * 0.01) * w, d.y * h, d.s, 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 1
      const tall = h > w
      const unit = tall ? w : Math.max(w, h * 1.778) // matches how the picture is cropped
      const left = tall ? 0 : w - unit
      ;(tall ? TALL : WIDE).forEach(([x, y, r, s], i) => {
        const depth = 0.5 + r * 14
        drawPuff(ctx, sheets[s],
          left + x * unit + Math.sin(t * 0.45 + i * 2) * 10 - at.x * 46 * depth,
          y * h + Math.sin(t * 0.8 + i * 1.7) * 14 - at.y * 30 * depth,
          r * unit, t * (0.05 + i * 0.012) * (i % 2 ? 1 : -1) + i * 0.2, Math.sin(t * 0.3 + i) * 0.4)
      })
    })
    return () => { stop(); window.removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} className="floats" aria-hidden="true" />
}
