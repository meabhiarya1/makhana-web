import { useEffect, useRef, useState } from 'react'
import { popSound } from '../sound.js'
import { drawPuff, getSheets, reducedMotion, runCanvas } from '../spin.js'

// How many makhana fall on a click. Set ONE_CLICK to 1 for a single makhana.
const ONE_CLICK = 40
const BULK_CLICK = 110 // the "Bulk" link pours a bigger heap
const REST = 0.7 // seconds they sit on the heading before it lets go
const GRAVITY = 2300 // px per second, per second
const FOOT = 1.05 // middle of a makhana to its lower edge, as a share of its radius

// Fewer on small screens. The pour takes a little longer when there are more.
const howMany = (count) => (count === 1 ? 1 : Math.round(count * Math.max(0.55, Math.min(window.innerWidth / 1300, 1))))
const pourTime = (n) => (n === 1 ? 0 : 0.35 + n * 0.006) // seconds from the first makhana to the last

// The first line of a heading: the makhana lands on top of these letters.
function topOf(heading) {
  const words = document.createRange()
  words.selectNodeContents(heading)
  const line = words.getClientRects()[0]
  if (!line) return null
  const size = parseFloat(getComputedStyle(heading).fontSize)
  return { y: line.top + Math.max(0, (line.height - size * 0.74) / 2), left: line.left, right: line.right }
}

// A soft round shadow, drawn once and reused. Cheaper than a live blur on every makhana.
let shade
function getShade() {
  if (shade) return shade
  shade = document.createElement('canvas')
  shade.width = shade.height = 64
  const c = shade.getContext('2d'), g = c.createRadialGradient(32, 32, 8, 32, 32, 32)
  g.addColorStop(0, 'rgb(30 12 3 / .4)'); g.addColorStop(1, 'rgb(30 12 3 / 0)')
  c.fillStyle = g; c.fillRect(0, 0, 64, 64)
  return shade
}

// One click: makhana pour out of the link, travel with the page, hit the heading of the section and tumble away.
function Fall({ from, heading, count, onEnd }) {
  const canvas = useRef(null)
  useEffect(() => {
    const sheets = getSheets(), shadow = getShade()
    const wide = window.innerWidth
    const n = howMany(count), pour = pourTime(n)
    const size = count === 1 ? Math.max(22, Math.min(wide / 42, 35)) : Math.max(15, Math.min(wide / 52, 28))
    const first = topOf(heading)
    const above = first && first.y < from.y // the section is higher up the page
    const puffs = Array.from({ length: n }, (_, i) => ({
      at: (i / n) * pour, x: from.x, y: from.y, vx: n === 1 ? 0 : (Math.random() - 0.5) * 520, vy: -120 - Math.random() * 160,
      r: size * (n === 1 ? 1 : 0.72 + Math.random() * 0.45), turn: Math.random(), spin: (Math.random() - 0.5) * 2.2,
      wait: n === 1 ? 0.46 : 0.2 + Math.random() * 0.42, // where it floats while the page moves, as a share of the screen
      goal: n === 1 ? null : Math.random(), // where it aims, from just before the heading to just after it: some will miss
      sheet: sheets[Math.random() < 0.5 ? 0 : 1], ready: !above, hit: false, past: false, gone: false,
    }))
    let bits = [], age = 0, still = 0, landed = 0, over = false, lastScroll = window.scrollY, lastTop = first?.y ?? 0

    const crumbs = (x, y, k, speed, up) => {
      for (let i = 0; i < k && bits.length < 220; i++) {
        const a = up ? -Math.PI * Math.random() : Math.PI * 2 * Math.random(), v = speed * (0.35 + Math.random())
        bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 1.4 + Math.random() * 2.6, life: 1, colour: i % 3 ? '#f0cb74' : '#b4743a' })
      }
    }
    crumbs(from.x, from.y, 12, 140)

    return runCanvas(canvas.current, (ctx, w, h, dt) => {
      if (over) return
      age += dt
      const moved = window.scrollY - lastScroll; lastScroll = window.scrollY
      still = Math.abs(moved) > 0.5 ? 0 : still + dt
      const scrolling = age < 0.16 || still < 0.07
      const top = topOf(heading)
      if (!top || age > 9) { over = true; onEnd(); return }
      const slow = !scrolling || (top.y > 60 && Math.abs(moved) < 900 * dt)
      const lift = dt ? Math.max(-500, Math.min((top.y - lastTop) / dt, 0)) : 0 // speed of the heading when it rises
      const open = landed && age - landed > REST + pour
      const spare = (top.right - top.left) * 0.35
      const start = Math.max(size, top.left - spare), end = Math.min(w - size, top.right + spare)
      const live = puffs.filter((p) => !p.gone && age >= p.at)

      for (const p of live) {
        const foot = p.r * FOOT, before = p.y + foot
        p.vy += GRAVITY * dt
        if (!p.ready) {
          // Going up the page: hop out of the top of the screen, then rain in as the section slows down.
          p.vy = Math.min(p.vy, 0) - GRAVITY * 2.4 * dt
          if (p.y < -p.r * 1.5) { p.y = -p.r * 1.5; if (slow) { p.ready = true; p.vy = 0; p.y -= n === 1 ? 0 : Math.random() * h * 0.7 } }
        }
        p.x += p.vx * dt; p.y += p.vy * dt

        // Going down the page: float with it until the section rises to meet them.
        const wait = h * p.wait
        if (p.ready && !above && !p.hit && scrolling && p.y > wait) { p.y += (wait - p.y) * Math.min(1, dt * 14); p.vy = Math.min(p.vy, 260) }

        if (!p.hit && !p.past) {
          const aim = p.goal == null ? Math.max(top.left + p.r, Math.min(p.x, top.right - p.r)) : start + (end - start) * p.goal
          p.x += (aim - p.x) * Math.min(1, dt * (n === 1 ? 5.5 : 3.6)); p.vx *= 1 - Math.min(1, dt * 2)
        }

        // Land on the letters and bounce. They can roll off either end.
        const on = p.x > top.left - p.r * 0.3 && p.x < top.right + p.r * 0.3
        if (!open && p.ready && on && before <= lastTop + p.r * 0.9 && p.y + foot >= top.y && top.y < h) {
          const hit = p.vy - lift
          p.y = top.y - foot
          if (!landed) landed = age
          if (!p.hit) {
            p.hit = true
            crumbs(p.x, top.y, n === 1 ? 14 : 3, 190, true)
            if (n > 1) p.vx = (Math.random() - 0.5) * 300 + ((p.x - (top.left + top.right) / 2) / (top.right - top.left)) * 260
          }
          p.vy = hit > 130 ? Math.max(-560, lift * 0.5 - hit * (0.28 + Math.random() * 0.2)) : Math.min(0, lift)
          p.vx *= 0.985
          p.spin = p.vx / (p.r * 7)
        } else if (p.ready && p.y > top.y + p.r && !scrolling) p.past = true

        p.turn += (p.spin + (p.hit ? 0 : moved * 0.0012)) * dt
        if (p.ready && (p.y > h + p.r * 2 || p.x < -p.r * 2 || p.x > w + p.r * 2)) p.gone = true
      }

      // Makhana push each other apart, so they heap up instead of overlapping.
      for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
        const a = live[i], b = live[j]
        if (!a.ready || !b.ready || age - a.at < 0.25 || age - b.at < 0.25) continue
        const dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * 0.94, d2 = dx * dx + dy * dy
        if (d2 >= min * min || d2 === 0) continue
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, push = (min - d) * 0.3
        a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push
        const speed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
        if (speed < 0) { const q = speed * 0.6; a.vx += q * nx; a.vy += q * ny; b.vx -= q * nx; b.vy -= q * ny }
      }
      lastTop = top.y

      // Crumbs stay with the page, so they stream past while it scrolls.
      if (scrolling && !landed && Math.abs(moved) > 4 && live.length) { const p = live[Math.floor(Math.random() * live.length)]; if (p.ready) crumbs(p.x, p.y, 2, 45) }
      bits = bits.filter((b) => (b.life -= dt * 1.7) > 0)
      for (const b of bits) {
        b.vy += 520 * dt; b.x += b.vx * dt; b.y += b.vy * dt - moved
        ctx.globalAlpha = b.life; ctx.fillStyle = b.colour
        ctx.beginPath(); ctx.arc(b.x, b.y, b.s, 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 1

      const grown = (p) => p.r * Math.min(1, 0.45 + (age - p.at) * 3.5)
      // All shadows first, so none falls across a neighbour.
      for (const p of live) { const r = grown(p); ctx.drawImage(shadow, p.x - r * 1.3, p.y - r * 1.02, r * 2.6, r * 2.6) }
      for (const p of live) drawPuff(ctx, p.sheet, p.x, p.y, grown(p), p.turn)
      if (puffs.every((p) => p.gone)) { over = true; onEnd() }
    })
  }, [from, heading, count, onEnd])
  return <canvas ref={canvas} className="drop" aria-hidden="true" />
}

// Watches every link that jumps to a section: menu, buttons and footer.
export default function Drop() {
  const [fall, setFall] = useState(null)
  const end = useRef(() => setFall(null)).current

  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]')
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey || reducedMotion()) return
      const heading = document.getElementById(link.hash.slice(1))?.querySelector('h1, h2')
      if (!heading) return
      // Taken now, because the phone menu closes on the same click.
      const box = link.getBoundingClientRect()
      const from = { x: e.detail ? e.clientX : box.left + box.width / 2, y: box.top + box.height / 2 }
      const count = link.hash === '#bulk' ? BULK_CLICK : ONE_CLICK
      popSound(howMany(count), from.x / window.innerWidth)
      setFall({ id: e.timeStamp, heading, count, from })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return fall && <Fall key={fall.id} from={fall.from} heading={fall.heading} count={fall.count} onEnd={end} />
}
