# AKT White Gold Makhana website

One-page React site (Vite). Customers choose packs and send the order on WhatsApp. No backend and no payment gateway.

## Run it

```
npm install
npm run dev      # opens a local address
npm run build    # writes the finished site to dist/
```

Upload `dist/` to any static host (Netlify, Vercel, GitHub Pages, Hostinger).

## Contact details: .env

Copy `.env.example` to `.env` and fill in `VITE_WHATSAPP_NUMBER` and `VITE_EMAIL`. Restart `npm run dev`, or build again, after a change. The current `.env` holds demo values.

`.env` is not uploaded to GitHub, so add the same values in your host's environment settings. They appear on the public site, so never put passwords or secret keys there.

## Change content

- `src/site.js`: products, sizes, prices and nutrition numbers. Change them once and both languages follow.
- `src/text/en.js`: all English wording.
- `src/text/hi.js`: all Hindi wording, in the same order. When you change a line in one, change it in the other.

`prices` are rupees per pack. While a price is `null`, the site shows "Price on WhatsApp". When every item in an order has a price, the order shows a total.

`farmers.people` is empty in both text files. Add real names, quotes and photos and the cards appear on the site.

## Languages

The EN / हिन्दी switch in the header changes the whole page and the WhatsApp messages. The site remembers each visitor's choice. On a first visit it opens in Hindi if the phone or browser is set to Hindi, otherwise in English.

To share the Hindi site directly, add `?lang=hi` to the address. Use `?lang=en` for English.

## Falling makhana and pop sound

- `src/components/Drop.jsx`: `ONE_CLICK` and `BULK_CLICK` set how many makhana fall when a menu link is clicked.
- `src/sound.js`: `VOLUME` sets how loud the pops are and `GAP` sets the time between them. The browser makes the sound, so there is no audio file. Nothing plays before a click, and the round button at the bottom left turns it off.

## Pictures

All files are in `public/img`. Replace a file with one of the same name to change it. The bowl, packs, steps, recipes and the farmers video are 3D renders made for this demo. `emblem.webp`, `mark.svg` and `lotus.svg` come from the AKT logo.

## Before launch

- [ ] Real WhatsApp number and email in `.env`
- [ ] Real sizes, pack weights and prices
- [ ] FSSAI licence number, business address, email
- [ ] Hindi wording read once by someone who sells makhana in Hindi
- [ ] Nutrition values from your own lab report or pack label
- [ ] Photos of the real packs and, with their permission, your farmers
- [ ] Domain name, and the full address of `share.jpg` in `index.html` so link previews show a picture
