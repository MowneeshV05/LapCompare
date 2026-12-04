# LapCompare

A static web application for browsing, filtering, and comparing laptop specifications side by side, with a budget-based Laptop Finder and favorites support.

## Project Structure

- `index.html`, `style.css`, `script.js` — Initial standalone LapCompare web app.
- `lapcompare/` — Updated version with expanded catalog (45 models across 10 brands), favorites section, and image assets (`lapcompare/images/`).

## Features

- **Explore & Filter**: Search by model, brand, or processor, filter by brand and use category, and sort by featured, price, or estimated performance score.
- **Side-by-Side Comparison**: Select up to 3 laptops to compare specifications (CPU, RAM, storage, GPU, display, battery, weight, OS, price, and estimated score).
- **Laptop Finder**: Get a recommendation based on your primary use case and maximum budget.
- **Favorites**: Save laptops locally using `localStorage`.

## Running Locally

Start a local static server from the repository root (or inside `lapcompare/`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` (or `http://localhost:8000/lapcompare/`) in your browser.
