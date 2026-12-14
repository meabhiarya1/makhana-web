// Spinning makhana: 48 pre-rendered 3D frames per puff, laid out 8 across.
const FRAMES = 48
const COLS = 8
const SIZE = 220

const load = (src) => { const img = new Image(); img.src = src; return img }
let sheets
export const getSheets = () => (sheets ??= [load('./img/spin1.webp'), load('./img/spin3.webp')])
let seed
export const getSeed = () => (seed ??= load('./img/cut4.webp'))

// turn: 0..1 is one full rotation. Two neighbouring frames are blended so slow spins stay smooth.
export function drawPuff(ctx, sheet, x, y, r, turn, tilt = 0) {
  if (!sheet.complete || !sheet.naturalWidth) return
  const f = (((turn % 1) + 1) % 1) * FRAMES
  const a = Math.floor(f) % FRAMES
  const mix = f - Math.floor(f)
  const d = r * 2.26
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(tilt)
  const frame = (i, alpha) => {
    ctx.globalAlpha *= alpha
    ctx.drawImage(sheet, (i % COLS) * SIZE, Math.floor(i / COLS) * SIZE, SIZE, SIZE, -d / 2, -d / 2, d, d)
  }
  frame(a, 1)
  if (mix > 0.02) frame((a + 1) % FRAMES, mix)
  ctx.restore()
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs draw(dt, time) only while the canvas is on screen. Handles sharp screens and resizing.
export function runCanvas(canvas, draw) {
  const ctx = canvas.getContext('2d')
  let raf = 0, last = 0, w = 0, h = 0, visible = false
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = canvas.clientWidth; h = canvas.clientHeight
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  const loop = (t) => {
    const dt = Math.min((t - last) / 1000, 0.04); last = t
    ctx.clearRect(0, 0, w, h)
    draw(ctx, w, h, dt, t / 1000)
    raf = visible ? requestAnimationFrame(loop) : 0
  }
  const resized = new ResizeObserver(size)
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop) }
  })
  size(); resized.observe(canvas); seen.observe(canvas)
  return () => { visible = false; cancelAnimationFrame(raf); resized.disconnect(); seen.disconnect() }
}
