import { useEffect, useState } from 'react'
import { Close, Menu, WhatsApp } from './Icons.jsx'
import { LangSwitch, useLang } from '../lang.jsx'
import { waLink } from '../whatsapp.js'

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  return (
    <header className={`top ${solid || open ? 'solid' : ''}`}>
      <a className="brand" href="#home" aria-label={t.header.home}>
        <img src="./img/mark.svg" alt="" width="66" height="56" />
        <span>White Gold Makhana</span>
      </a>
      <nav id="menu" className={open ? 'open' : ''} aria-label={t.header.menu}>
        {Object.entries(t.header.links).map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <LangSwitch />
      <a className="btn small chat" href={waLink(t.message.hello)} target="_blank" rel="noopener" aria-label={t.header.chat}><WhatsApp /> <span>{t.header.chat}</span></a>
      <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? t.header.close : t.header.open} onClick={() => setOpen(!open)}>
        {open ? <Close /> : <Menu />}
      </button>
    </header>
  )
}
