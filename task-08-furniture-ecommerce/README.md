# Furnitur — Furniture E-Commerce Website

A pixel-focused clone of the "Furnitur" Figma design, built with vanilla HTML, CSS, and JavaScript.



## Folder Structure
```
furniture-ecommerce/
├── index.html          # Single-page site markup
├── css/
│   └── style.css       # All styling, responsive breakpoints
├── js/
│   ├── products.js      # Product / blog / review data (Array of Objects)
│   ├── cart.js           # Cart logic + localStorage persistence
│   ├── render.js         # DOM rendering functions
│   └── app.js             # Event wiring: filters, search, cart, UI
└── assets/
    └── images/          # All design assets (product photos, icons, logos)
```

## Features

### Dynamic Product Rendering
All products live in a JS array of objects (`js/products.js`). Product cards are generated at runtime by `renderProducts()` in `js/render.js` — nothing is hardcoded in the HTML.

### Category Filtering
Clicking a category pill (`All`, `On Sale`, `Sofa`, `Hanging Light`) instantly re-filters the product grid client-side — no page reload.

### Persistent Shopping Cart
- "Add to cart" button on every product card.
- Cart icon in the navbar shows a live item count.
- Cart contents are saved to `localStorage` on every change and reloaded on page load, so the cart survives a refresh.
- A slide-out cart drawer lets you adjust quantities, remove items, or clear the cart.

### Product Search
The search icon in the navbar opens a search bar that filters products by name in real time, combined with the active category filter.

## Running Locally
Just open `index.html` in a browser, or serve the folder with any static server, e.g.:


```

## Deploying
This is a fully static site — drag-and-drop the folder into Netlify, or run:

```
