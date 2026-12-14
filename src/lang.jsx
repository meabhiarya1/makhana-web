import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import en from './text/en.js'
import hi from './text/hi.js'

const texts = { en, hi }
const KEY = 'akt-lang'

// A link ending in ?lang=hi wins, then the visitor's last choice, then the language of their phone or browser.
function firstLang() {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (texts[asked]) return asked
  try { const saved = localStorage.getItem(KEY); if (texts[saved]) return saved } catch { /* storage is blocked */ }
  return navigator.language?.toLowerCase().startsWith('hi') ? 'hi' : 'en'
}

const Lang = createContext(null)
export const useLang = () => useContext(Lang)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(firstLang)
  const place = useRef(null)
  const t = texts[lang]

  const choose = (next) => {
    if (next === lang) return
    // Hindi and English run to different lengths. Remember the section being read, to stay on it.
    const line = window.innerHeight / 3
    const el = [...document.querySelectorAll('main > section, footer')].find((s) => s.getBoundingClientRect().bottom > line)
    if (el) { const r = el.getBoundingClientRect(); place.current = { el, line, part: (line - r.top) / r.height } }
    setLang(next)
    try { localStorage.setItem(KEY, next) } catch { /* storage is blocked */ }
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', next)
      window.history.replaceState(window.history.state, '', url)
    } catch { /* preview frames may not allow it */ }
  }

  useLayoutEffect(() => {
    document.documentElement.lang = `${lang}-IN`
    const at = place.current
    place.current = null
    if (!at || window.scrollY < 40) return
    const r = at.el.getBoundingClientRect()
    window.scrollBy({ top: r.top + at.part * r.height - at.line, behavior: 'instant' })
  }, [lang])

  useEffect(() => {
    document.title = t.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description)
  }, [t])

  return <Lang.Provider value={{ lang, choose, t }}>{children}</Lang.Provider>
}

export function LangSwitch() {
  const { lang, choose, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.language}>
      <button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => choose('en')}>EN</button>
      <button type="button" lang="hi" aria-pressed={lang === 'hi'} onClick={() => choose('hi')}>हिन्दी</button>
    </div>
  )
}
