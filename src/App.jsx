import React, { useState, useMemo, useEffect } from 'react';
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { ITEMS, MONTHS, getItemById, buildLineChartData, buildBarChartData } from './data.js';
import { STRINGS, MONTH_LABELS } from './translations.js';

const DEFAULT_ITEM_IDS = ['tomatoes', 'bananas', 'milk'];

export default function App() {
  const [lang, setLang] = useState('en');
  const [selectedItemIds, setSelectedItemIds] = useState(DEFAULT_ITEM_IDS);
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[MONTHS.length - 1]);

  const t = STRINGS[lang];
  const locale = lang === 'fr' ? 'fr-CA' : 'en-CA';

  const lineData = useMemo(() => buildLineChartData(selectedItemIds), [selectedItemIds]);
  const barData = useMemo(() => buildBarChartData(selectedMonth), [selectedMonth]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleItem = (id) => {
    setSelectedItemIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const itemName = (id) => getItemById(id)[lang];
  const formatPrice = (n) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'CAD' }).format(n);
  const monthLabel = (m) => MONTH_LABELS[lang][m];
  const referenceDate = new Date(2026, 6, 19);
  const formattedDate = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(referenceDate);

  return (
    <div style={styles.appShell}>
      <div aria-live="polite" style={styles.srOnly} />

      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>{t.eyebrow}</p>
          <h1 style={styles.title}><span aria-hidden="true">🧺</span> {t.title}</h1>
          <p style={styles.subtitle}>{t.subtitle}</p>
        </div>
        <div style={styles.langToggle} role="group" aria-label={t.langToggleLabel}>
          <button
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
            style={{ ...styles.langButton, ...(lang === 'en' ? styles.langButtonActive : {}) }}
          >
            EN
          </button>
          <button
            onClick={() => setLang('fr')}
            aria-pressed={lang === 'fr'}
            style={{ ...styles.langButton, ...(lang === 'fr' ? styles.langButtonActive : {}) }}
          >
            FR
          </button>
        </div>
      </header>
      <div style={styles.headerRule} />

      <p style={styles.notice} role="note">{t.syntheticNotice}</p>

      <main style={styles.panels}>
        {/* ── LINE CHART ── */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>{t.lineChartTitle}</h2>
          <p style={styles.cardIntro}>{t.lineChartIntro}</p>

          <fieldset style={styles.fieldset}>
            <legend style={styles.legend}>{t.itemSelectorLabel}</legend>
            {ITEMS.map(item => (
              <label key={item.id} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={selectedItemIds.includes(item.id)}
                  onChange={() => toggleItem(item.id)}
                  style={{ ...styles.checkbox, accentColor: item.color }}
                />
                {item[lang]}
              </label>
            ))}
          </fieldset>

          <div style={{ width: '100%', height: 210 }}>
            <ResponsiveContainer>
              <LineChart data={lineData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid stroke="#E9E4D8" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickFormatter={monthLabel}
                  tick={{ fill: '#6B6B62', fontSize: 12 }}
                />
                <YAxis
                  tick={{ fill: '#6B6B62', fontSize: 12 }}
                  tickFormatter={formatPrice}
                  width={70}
                  label={{ value: t.lineChartYAxis, angle: -90, position: 'insideLeft', fill: '#6B6B62', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value, name) => [formatPrice(value), itemName(name)]}
                  labelFormatter={monthLabel}
                  contentStyle={{ borderRadius: 6, border: '1px solid #E9E4D8', fontSize: 13 }}
                />
                <Legend formatter={(value) => itemName(value)} wrapperStyle={{ fontSize: 13 }} />
                {selectedItemIds.map(id => (
                  <Line
                    key={id}
                    type="monotone"
                    dataKey={id}
                    name={id}
                    stroke={getItemById(id).color}
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* ── BAR CHART ── */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>{t.barChartTitle}</h2>
          <p style={styles.cardIntro}>{t.barChartIntro}</p>

          <div style={styles.fieldset}>
            <label htmlFor="month-select" style={styles.legend}>{t.monthSelectorLabel}</label>
            <select
              id="month-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              style={styles.select}
            >
              {MONTHS.map(m => (
                <option key={m} value={m}>{monthLabel(m)}</option>
              ))}
            </select>
          </div>

          <div style={{ width: '100%', height: 210 }}>
            <ResponsiveContainer>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                <CartesianGrid stroke="#E9E4D8" vertical={false} />
                <XAxis
                  dataKey={(row) => row.item[lang]}
                  tick={{ fill: '#6B6B62', fontSize: 11 }}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                  height={50}
                />
                <YAxis
                  tick={{ fill: '#6B6B62', fontSize: 12 }}
                  tickFormatter={formatPrice}
                  width={70}
                  label={{ value: t.barChartYAxis, angle: -90, position: 'insideLeft', fill: '#6B6B62', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value) => [formatPrice(value), t.barChartYAxis]}
                  contentStyle={{ borderRadius: 6, border: '1px solid #E9E4D8', fontSize: 13 }}
                />
                <Bar dataKey="price" radius={[4, 4, 0, 0]}>
                  {barData.map((row) => (
                    <Cell key={row.id} fill={row.item.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        {t.footerNote} {formattedDate}
      </footer>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STYLES — simple light theme, one accent color, no animation.
// ─────────────────────────────────────────────────────────────
const styles = {
  appShell: {
    backgroundColor: '#FAF8F4',
    color: '#2B2B26',
    minHeight: '100vh',
    fontFamily: "'Inter', sans-serif",
    padding: '24px 40px 16px',
  },
  srOnly: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px',
    flexWrap: 'wrap',
    paddingBottom: '10px',
  },
  eyebrow: { margin: '0 0 3px 0', fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px', color: '#3E8564', textTransform: 'uppercase' },
  title: { margin: '0 0 3px 0', fontSize: '22px', fontWeight: 800, letterSpacing: '-0.3px' },
  subtitle: { margin: 0, color: '#6B6B62', fontSize: '13px', maxWidth: '560px', lineHeight: 1.3 },
  headerRule: { height: '3px', background: 'linear-gradient(90deg, #3E8564, rgba(62,133,100,0))', marginBottom: '12px' },
  langToggle: { display: 'flex', border: '1px solid #E9E4D8', borderRadius: '999px', overflow: 'hidden', height: 'fit-content', background: '#FFFFFF' },
  langButton: { padding: '7px 16px', border: 'none', background: 'transparent', color: '#2B2B26', cursor: 'pointer', fontSize: '13px', fontWeight: 600 },
  langButtonActive: { background: '#3E8564', color: '#FFFFFF' },
  notice: {
    background: '#FFFFFF',
    border: '1px solid #E9E4D8',
    borderLeft: '3px solid #3E8564',
    padding: '8px 14px',
    borderRadius: '4px',
    fontSize: '12px',
    color: '#6B6B62',
    marginBottom: '12px',
    maxWidth: '900px',
  },
  panels: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '14px',
  },
  card: {
    background: '#FFFFFF',
    border: '1px solid #E9E4D8',
    borderRadius: '8px',
    padding: '14px',
  },
  cardTitle: { margin: '0 0 3px 0', fontSize: '15px', fontWeight: 700 },
  cardIntro: { margin: '0 0 8px 0', color: '#6B6B62', fontSize: '12px', lineHeight: 1.3 },
  fieldset: { border: 'none', padding: 0, margin: '0 0 8px 0' },
  legend: { display: 'block', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#6B6B62', marginBottom: '5px', padding: 0 },
  checkboxLabel: { display: 'inline-flex', alignItems: 'center', marginRight: '12px', marginBottom: '2px', cursor: 'pointer', fontSize: '13px' },
  checkbox: { marginRight: '6px', width: '15px', height: '15px' },
  select: { padding: '6px 10px', borderRadius: '6px', border: '1px solid #E9E4D8', background: '#FFFFFF', color: '#2B2B26', fontSize: '13px', minWidth: '160px' },
  footer: { textAlign: 'center', color: '#9B9B8F', fontSize: '12px', marginTop: '8px' },
};