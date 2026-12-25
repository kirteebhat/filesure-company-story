/* One place for chart styling, so every chart follows the same rules (docs/DESIGN_SYSTEM.md, "Charts"). */
export const chart = {
  revenue: 'var(--color-revenue)',
  profit: 'var(--color-profit)',
  loss: 'var(--color-loss)',
  flag: 'var(--color-flag)',
  grid: 'var(--color-line)',
  axis: { fill: 'var(--color-text-muted)', fontSize: 12 },
  label: { fill: 'var(--color-text)', fontSize: 12, fontWeight: 500 },
  maxBarSize: 36,
  barRadius: 4,
} as const
