/* Margin, growth and comparisons. Every "no answer" carries its reason. */

export type YearStatus = 'reported' | 'flagged' | 'missing' | 'unresolved'

export type Comparable = {
  year: string
  status: YearStatus
  revenue: number | null
  profit: number | null
  /** The company did not exist for the whole year. */
  partial: boolean
}

export type Margin = { ratio: number; reason: null } | { ratio: null; reason: 'missing' | 'zero-revenue' | 'negative-revenue' }

export function profitMargin(revenue: number | null, profit: number | null): Margin {
  if (revenue === null || profit === null) return { ratio: null, reason: 'missing' }
  if (revenue === 0) return { ratio: null, reason: 'zero-revenue' }
  if (revenue < 0) return { ratio: null, reason: 'negative-revenue' }
  return { ratio: profit / revenue, reason: null }
}

export const isLoss = (profit: number | null) => profit !== null && profit < 0

export type GrowthBlock = 'first-year' | 'missing-value' | 'previous-missing' | 'previous-unresolved' | 'zero-or-negative-base' | 'flagged'

export type Growth =
  | { available: true; change: number; from: string; caveats: Array<'from-partial-year'> }
  | { available: false; reason: GrowthBlock; asFiled: number | null }

/** Change from the financial year immediately before. Never reaches across a gap. */
export function yearOnYear(previous: Comparable | undefined, current: Comparable): Growth {
  const block = (reason: GrowthBlock, asFiled: number | null = null): Growth => ({ available: false, reason, asFiled })
  if (!previous) return block('first-year')
  if (current.revenue === null) return block('missing-value')
  if (previous.status === 'unresolved') return block('previous-unresolved')
  if (previous.revenue === null) return block('previous-missing')
  if (previous.revenue <= 0 || current.revenue < 0) return block('zero-or-negative-base')
  const change = (current.revenue - previous.revenue) / previous.revenue
  if (previous.status === 'flagged' || current.status === 'flagged') return block('flagged', change)
  return { available: true, change, from: previous.year, caveats: previous.partial ? ['from-partial-year'] : [] }
}

export type Comparison = {
  from: string
  to: string
  years: number
  change: number
  /** Compound rate per year, when the span is longer than one year. */
  perYear: number
  skipped: string[]
}

/** The latest year against the nearest earlier year that can be trusted, naming what it skips. */
export function latestComparison(series: readonly Comparable[]): Comparison | null {
  const usable = (y: Comparable) => y.status === 'reported' && y.revenue !== null && y.revenue > 0
  const toIndex = series.findLastIndex(usable)
  const fromIndex = series.slice(0, Math.max(toIndex, 0)).findLastIndex(usable)
  if (toIndex < 0 || fromIndex < 0) return null
  const from = series[fromIndex]!
  const to = series[toIndex]!
  const years = toIndex - fromIndex
  return {
    from: from.year,
    to: to.year,
    years,
    change: to.revenue! / from.revenue! - 1,
    perYear: (to.revenue! / from.revenue!) ** (1 / years) - 1,
    skipped: series.slice(fromIndex + 1, toIndex).map((y) => y.year),
  }
}

export type ProfitChange = 'turned-to-profit' | 'turned-to-loss' | 'higher' | 'lower' | 'unchanged' | null

/** Words rather than a percentage: a percentage between a loss and a profit has no meaning. */
export function profitChange(previous: number | null | undefined, current: number | null): ProfitChange {
  if (previous === null || previous === undefined || current === null) return null
  if (previous <= 0 && current > 0) return 'turned-to-profit'
  if (previous >= 0 && current < 0) return 'turned-to-loss'
  return current > previous ? 'higher' : current < previous ? 'lower' : 'unchanged'
}
