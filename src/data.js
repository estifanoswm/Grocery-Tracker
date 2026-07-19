// ─────────────────────────────────────────────────────────────
// SYNTHETIC DATA — illustrative food price figures created for
// this course assignment. These are NOT real Statistics Canada
// figures. They exist only to demonstrate chart types,
// interactivity, and bilingual localization, as explicitly
// permitted by the assignment brief when clearly labeled as
// synthetic.
// ─────────────────────────────────────────────────────────────

export const MONTHS = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'];

// Color chosen to match the real food, not an arbitrary palette —
// makes the legend readable at a glance without memorizing a key.
export const ITEMS = [
  { id: 'tomatoes', en: 'Tomatoes', fr: 'Tomates', unit: 'kg', color: '#C1443C' },
  { id: 'bananas', en: 'Bananas', fr: 'Bananes', unit: 'kg', color: '#E8A33D' },
  { id: 'chicken', en: 'Chicken breast', fr: 'Poitrine de poulet', unit: 'kg', color: '#B98255' },
  { id: 'milk', en: 'Milk', fr: 'Lait', unit: 'L', color: '#7FA6BF' },
  { id: 'bread', en: 'Bread', fr: 'Pain', unit: 'loaf', color: '#A67C42' },
];

// Price per unit, per month (synthetic, in CAD).
const RAW_PRICES = {
  tomatoes: { '2026-01': 4.29, '2026-02': 4.49, '2026-03': 4.85, '2026-04': 5.10, '2026-05': 4.95, '2026-06': 4.60 },
  bananas:  { '2026-01': 1.59, '2026-02': 1.62, '2026-03': 1.65, '2026-04': 1.58, '2026-05': 1.55, '2026-06': 1.60 },
  chicken:  { '2026-01': 11.99, '2026-02': 12.49, '2026-03': 12.79, '2026-04': 13.20, '2026-05': 13.10, '2026-06': 12.85 },
  milk:     { '2026-01': 3.79, '2026-02': 3.79, '2026-03': 3.85, '2026-04': 3.99, '2026-05': 4.05, '2026-06': 4.10 },
  bread:    { '2026-01': 3.49, '2026-02': 3.55, '2026-03': 3.60, '2026-04': 3.75, '2026-05': 3.80, '2026-06': 3.90 },
};

export function getItemById(id) {
  return ITEMS.find(i => i.id === id);
}

// Rows for the line chart: one object per month, each selected
// item's price as a separate key, e.g. { month: '2026-01', tomatoes: 4.29, ... }
export function buildLineChartData(itemIds) {
  return MONTHS.map(month => {
    const row = { month };
    itemIds.forEach(id => {
      row[id] = RAW_PRICES[id][month];
    });
    return row;
  });
}

// Rows for the bar chart: price of every item in a single selected
// month, sorted highest first.
export function buildBarChartData(month) {
  return Object.values(ITEMS)
    .map(item => ({ id: item.id, item, price: RAW_PRICES[item.id][month] }))
    .sort((a, b) => b.price - a.price);
}
