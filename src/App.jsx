import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Shop from './components/Shop.jsx'
import Why from './components/Why.jsx'
import Sizes from './components/Sizes.jsx'
import Journey from './components/Journey.jsx'
import Farmers from './components/Farmers.jsx'
import Pop from './components/Pop.jsx'
import Kitchen from './components/Kitchen.jsx'
import { Bulk, Faq, Footer } from './components/Sections.jsx'
import OrderBar from './components/OrderBar.jsx'
import Drop from './components/Drop.jsx'
import SoundButton from './components/SoundButton.jsx'

export default function App() {
  const [items, setItems] = useState([])

  // Links such as /?lang=hi#kitchen: the section exists only after the page is drawn, so go to it now.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  const setQty = (key, qty) =>
    setItems((list) => (qty < 1 ? list.filter((i) => i.key !== key) : list.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 99) } : i))))

  const add = (product, pack, qty) => {
    const key = `${product.id}-${pack}`
    setItems((list) =>
      list.some((i) => i.key === key)
        ? list.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 99) } : i))
        : [...list, { key, id: product.id, pack, qty, price: product.prices[pack] }],
    )
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Shop onAdd={add} />
        <Why />
        <Sizes />
        <Journey />
        <Farmers />
        <Pop />
        <Kitchen />
        <Bulk />
        <Faq />
      </main>
      <Footer />
      <OrderBar items={items} setQty={setQty} />
      <Drop />
      <SoundButton />
    </>
  )
}
