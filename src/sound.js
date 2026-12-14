// Popping sounds, made in the browser with no audio file. They play only after a click or tap.
const VOLUME = 0.05 // 0 is silent, 1 is loud
const GAP = 0.15 // seconds from one pop to the next. Higher is slower. The total length stays the same.
const LONGEST = 0.5 // seconds: the sound never runs longer than this
const KEY = 'akt-sound'

let muted = false
try { muted = localStorage.getItem(KEY) === 'off' } catch { /* storage is blocked */ }
let heard = false // has anything played yet? The sound button appears after that.
let ctx, out, pops, pouring
const watchers = new Set()
const tell = () => watchers.forEach((f) => f())

export const watchSound = (f) => { watchers.add(f); return () => watchers.delete(f) }
export const soundState = () => (muted ? 'off' : heard ? 'on' : 'unheard')

// One pop: the shell cracks, the kernel gives a short hollow "pok", then a little husk rustle.
export function makePops(rate, makeBuffer) {
  return Array.from({ length: 7 }, (_, k) => {
    const buffer = makeBuffer(Math.round(rate * 0.17), rate), d = buffer.getChannelData(0)
    const pitch = 560 + k * 85, second = k % 3 === 1 ? 0.02 + k * 0.003 : 1 // some crack twice
    let phase = 0, last = 0, soft = 0, peak = 0
    for (let i = 0; i < d.length; i++) {
      const t = i / rate, noise = Math.random() * 2 - 1
      const sharp = noise - last; last = noise
      soft += (noise - soft) * 0.35
      phase += (2 * Math.PI * pitch * (0.42 + 0.58 * Math.exp(-t / 0.011))) / rate
      const pok = Math.sin(phase) * (1 - Math.exp(-t / 0.0005)) * Math.exp(-t / 0.017)
      const crack = sharp * 0.42 * (Math.exp(-t / 0.0019) + (t > second ? 0.5 * Math.exp(-(t - second) / 0.0016) : 0))
      d[i] = (pok + crack + soft * 0.13 * Math.exp(-t / 0.032)) * Math.min(1, (d.length - i) / (rate * 0.02))
      peak = Math.max(peak, Math.abs(d[i]))
    }
    for (let i = 0; i < d.length; i++) d[i] /= peak
    return buffer
  })
}

// Pops for n makhana: a bigger heap sounds a little longer, from about 1.2 to 1.9 seconds. x is where on the screen, 0 left to 1 right.
export function schedule(audio, to, sounds, n, x) {
  const length = Math.min(LONGEST, 1 + n * 0.0082)
  const hits = n === 1 ? 1 : Math.floor((length - 0.1) / GAP) + 1
  const level = 0.55
  for (let i = 0; i < hits; i++) {
    const source = audio.createBufferSource(), gain = audio.createGain(), side = audio.createStereoPanner()
    source.buffer = sounds[Math.floor(Math.random() * sounds.length)]
    source.playbackRate.value = 0.82 + Math.random() * 0.55
    gain.gain.value = i === 0 ? 0.85 : level * (0.45 + Math.random() * 0.55)
    side.pan.value = Math.max(-0.7, Math.min((x * 2 - 1) * 0.6 + (hits === 1 ? 0 : Math.random() - 0.5) * 0.6, 0.7))
    source.connect(gain).connect(side).connect(to)
    source.start(audio.currentTime + (i === 0 ? 0 : (i + (Math.random() - 0.5) * 0.5) * GAP)) // slightly uneven, like real popping
  }
  return hits
}

// Rounds off the loudest peaks, so a big pour stays clean and each pop keeps its snap.
export function master(audio) {
  const round = audio.createWaveShaper(), volume = audio.createGain()
  round.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 1.6) / Math.tanh(1.6))
  volume.gain.value = VOLUME
  round.connect(volume).connect(audio.destination)
  return round
}

export function popSound(n = 1, x = 0.5) {
  if (muted) return
  try {
    if (!ctx) {
      if (navigator.audioSession) navigator.audioSession.type = 'ambient' // on iPhone, do not stop the visitor's music
      ctx = new AudioContext({ latencyHint: 'interactive' })
      out = master(ctx)
      pops = makePops(ctx.sampleRate, (length, rate) => ctx.createBuffer(1, length, rate))
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {})
    const group = ctx.createGain()
    group.connect(out)
    if (n > 1) {
      // A new pour replaces the one before it, so quick clicks do not pile up into noise.
      pouring?.gain.setTargetAtTime(0, ctx.currentTime, 0.015)
      pouring = group
    }
    schedule(ctx, group, pops, n, x)
  } catch { return /* no sound on this device; the page works the same */ }
  if (!heard) { heard = true; tell() }
}

// On a touch screen the sound is allowed only once the finger lifts.
if (typeof document !== 'undefined') document.addEventListener('click', () => { if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}) }, true)

export function toggleSound() {
  muted = !muted
  try { localStorage.setItem(KEY, muted ? 'off' : 'on') } catch { /* storage is blocked */ }
  if (muted) pouring?.gain.setTargetAtTime(0, ctx.currentTime, 0.015)
  else popSound()
  tell()
}
