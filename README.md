# Grocery Price Tracker

My SEG3125 Assignment 5 project — a small bilingual interactive dashboard comparing grocery prices in Canada over the first half of 2026.

Data is synthetic (made up for this assignment) and clearly labeled as such in the dashboard itself.

## Running it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## What's in it

Two charts:
- A line chart comparing price over time, where I can check which items to compare
- A bar chart showing the price of every item for whichever month I pick from the dropdown

Both charts and all the surrounding text switch between English and French with the EN/FR toggle in the header. Prices are formatted as currency using each locale's conventions.

## Structure

- `src/App.jsx` — the dashboard itself
- `src/data.js` — the synthetic dataset and helper functions to shape it for each chart
- `src/translations.js` — the English/French text dictionary
# Grocery-Tracker
