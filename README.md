# Sheetpop!

Spreadsheets that just work. Pay once, own forever. $1–$5 each.

## Stack

Static site — React 18 + Babel-in-browser. No build step yet (Vite migration planned).

## Local dev

Open `index.html` in a browser, or serve from the repo root:

```
npx serve .
```

## Structure

- `index.html` — entry point
- `app.jsx` — root component, routing, modals, cart state
- `views.jsx` — page-level views (Home, Browse, Detail, Cart, Checkout, Success, Library, About, Legal)
- `components.jsx` — shared UI (Nav, Footer, TemplateCard, Stars, MiniGrid, Toast, FridayBar)
- `sheet.jsx` — interactive spreadsheet preview component
- `data.jsx` — template catalog, categories, creators
- `styles.css` — design system + component styles
- `uploads/Excel_Templates_Library/` — the actual .xlsx files (70 templates)

## Status

Pre-launch. No payment processing wired yet. No email capture wired yet.
