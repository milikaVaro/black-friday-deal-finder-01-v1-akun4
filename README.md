# DealHound — Black Friday Deal Finder

A static deal finder for Black Friday & Cyber Monday 2026, built for the
`black-friday-deal-finder-01` bounty on make.fun.

- **19 real deals**, each with its product, store, sale price, usual price,
  discount, a link to the product at its store, when the price was checked,
  where it was read, and an honest verdict (TRUE LOW / STRONG DEAL /
  ROUTINE SALE) with the evidence for it.
- **Search and filters** by keyword, category, store and minimum discount,
  plus sorting by verdict, biggest % off, biggest $ saving or lowest price.
- **Works offline**: the deals are data in `app/data.js`; nothing is fetched
  from the network. Desktop and phone layouts.

Every price was read by the maker on 28 Nov 2026 in a deals roundup that
names the store (The Shortcut, TradingView / Benzinga, beebulletin). No
product, store, price or link is listed that no store or deals source showed.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080 (dev only)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `vendor/makefun-frontend.ts` library.

## Layout

- `app/index.html` — page shell: masthead, search + filters, deal grid.
- `app/data.js` — the 19 checked deals.
- `app/cards.js` — HTML for the deal cards and the deal page.
- `app/main.js` — state, filtering, sorting and hash routes.
- `app/style.css` — the look.
- `screenshots/` — renders of the site in a browser (cover first).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
