import { useEffect, useState } from 'react'
import { Close, Menu, WhatsApp } from './Icons.jsx'
import { hello, waLink } from '../whatsapp.js'

const links = [['shop', 'Shop'], ['why', 'Why makhana'], ['sizes', 'Sizes'], ['journey', 'How it is made'], ['farmers', 'Farmers'], ['kitchen', 'Recipes'], ['bulk', 'Bulk'], ['questions', 'FAQ']]

export default function Header() {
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
      <a className="brand" href="#home" aria-label="AKT White Gold Makhana, home">
        <img src="./img/mark.svg" alt="" width="66" height="56" />
        <span>White Gold Makhana</span>
      </a>
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn small" href={waLink(hello)} target="_blank" rel="noopener"><WhatsApp /> <span>Chat with us</span></a>
      <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <Close /> : <Menu />}
      </button>
    </header>
  )
}
