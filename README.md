# LapCompare

A static web application for browsing, filtering, and comparing laptop specifications side by side, with a budget-based Laptop Finder and favorites support.

- **Live Public Site:** https://lapcompare-mowneeshv05.netlify.app
- **Repository:** https://github.com/MowneeshV05/LapCompare

## Project Structure

- `lapcompare/` — Main web app (published to Netlify):
  - `lapcompare/index.html` — Tabbed dashboard layout (`#home`, `#explore`, `#compare`, `#finder`, `#favorites`).
  - `lapcompare/style.css` — Comfortable dark theme, pill-tab navigation, and responsive grid styles.
  - `lapcompare/data.js` — Dataset of 45 laptop models across 10 brands.
  - `lapcompare/script.js` — Tab switching, filtering, sorting, side-by-side comparison, finder, and favorites (`localStorage`).
  - `lapcompare/images/` — Logo and laptop image assets.
- `index.html`, `style.css`, `script.js` — Initial standalone LapCompare draft.
- `netlify.toml` — Netlify configuration publishing `lapcompare/`.

## Features

- **Dashboard (`#home`)**: Overview with quick-launch cards and live counts for catalog, selected comparisons, and saved favorites.
- **Explore (`#explore`)**: Search by model or brand, filter by brand, category, and maximum budget, and sort by featured, price, or estimated score.
- **Compare (`#compare`)**: Select up to 3 laptops to compare specifications side by side with highlighted best values.
- **Laptop Finder (`#finder`)**: Get recommendations based on primary use case and maximum budget.
- **Favorites (`#favorites`)**: Save laptops locally using `localStorage`.

## Running Locally

Start a local static server from the `lapcompare/` folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
