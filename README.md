# Bundle Builder

Front-end coding test for EcomExperts. **Test ID: 47749**

A "build your security system" page made with React and Vite. You pick cameras, a plan, sensors and extras, and the summary updates the prices and the total as you go. The design comes from the Figma file in three sizes: wide (1440), tablet (1212) and mobile (390).

## Run it

You need Node.js 18 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

To make a production build: `npm run build`, and `npm run preview` to look at it.

## Pages

| Route      | What you see                                   |
| ---------- | ---------------------------------------------- |
| `/`        | Picks the layout from the window width         |
| `/wide`    | Wide layout, always                            |
| `/tablet`  | Tablet layout, always                          |
| `/mobile`  | Mobile layout, always                          |

On `/`, the layout changes with the window width:

- 1440px and up: wide
- 1212px to 1439px: tablet
- 481px to 1211px: narrow (the wide design in one column, steps open)
- 480px and under: mobile (the 390 phone design, steps closed)

The widths come from the Figma frames. The tablet design is 1212px wide because the summary sits next to the steps, so below that the narrow layout is used. It has no Figma frame; it reuses the wide styles (`narrow.css`).

## What it does

- Choose cameras and colors, change quantities
- Choose a monitoring plan, sensors and extras
- Prices, savings and total update live
- The selection is saved in the browser (`localStorage`)
- The Checkout button is only part of the design. There is no payment or order page.

## Folders

```
src/
  main.jsx          routes
  store.jsx         selection state and totals
  data.js           products, plans and prices
  components/       Layout, Review (summary), Qty, icons
  pages/            BuildPage
  styles/
    base.css        shared styles and the wide layout
    tablet.css      tablet only (starts with .tablet)
    mobile.css      mobile only (starts with .mobile)
    narrow.css      narrow windows, 481 to 1211px (starts with .narrow)
public/
  fonts/            Outfit
  products/         product photos
```

## Notes

- **Font:** the design uses Gilroy and TT Norms Pro. They are paid fonts, so Outfit is used instead. Price widths are fixed to the Figma values so nothing jumps around.
- **Mobile:** the Figma mobile frame only shows the four closed steps, so on mobile they stay closed.
- **Icons:** the step icons are simple SVGs I drew, not the exported Figma vectors.
- **Deploy:** pushing to `main` publishes the site with GitHub Pages (see `.github/workflows/deploy.yml`). In the repo settings, set Pages to use GitHub Actions. `vercel.json` and `public/_redirects` are there for Vercel and Netlify.
