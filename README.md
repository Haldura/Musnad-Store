# متجر مُسند | Musnad Store

A bilingual (Arabic / English) online shop for Yemeni goods: honey, raisins, almonds, janbiyas, shawls and printed clothing. Plain HTML, CSS and JavaScript, with no build step.

## Run it

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly does not load the products.

## Files

| File | What it holds |
|---|---|
| `products.json` | Products, prices, stock and descriptions (currently samples) |
| `store.json` | Shipping fees, free-shipping minimums, custom garment prices, and `open`: `true` turns on WhatsApp orders |
| `pages.js` | Privacy policy, terms and "not found" text |
| `app.js` | Store, cart, WhatsApp order message, product management |
| `art.js` | Drawings used when a product has no photo |
| `photos/` | Product photos: `name.jpg` and a smaller `name-s.jpg` |
| `logo/`, `fonts/` | Logo files and self-hosted fonts |

The product management page saves to a shared database only on the claude.ai version. Anywhere else its changes stay in that one browser, so edit the JSON files instead.
