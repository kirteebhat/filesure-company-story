/* The words around the charts, and the series they plot. All figures come from the engine. */
import type { FinancialSummary } from '../financial/summary'
import type { YearRecord } from '../financial/years'
import type { ChangeRow, ChartStory, YearView } from './types'
import { list, money, percent } from './words'

/**
 * One point for every financial year, absent ones included. A year without a value stays null,
 * which the charts draw as an empty slot and a break in the line, never as zero.
 */
export const chartSeries = (years: readonly YearView[], measure: 'revenue' | 'profit' | 'margin') =>
  years.map((y) => ({ year: y.year, value: y[measure], flagged: y.status === 'check', revised: y.status === 'revised' }))

export const signedPercent = (ratio: number) => `${ratio < 0 ? '−' : ''}${percent(ratio)}`

type Valued = { year: string; value: number; flagged: boolean }

function extremes(series: ReturnType<typeof chartSeries>) {
  const valued = series.filter((p): p is typeof p & Valued => p.value !== null)
  if (!valued.length) return null
  const sorted = [...valued].sort((a, b) => a.value - b.value)
  return { valued, low: sorted[0]!, high: sorted.at(-1)! }
}

const caution = (p: Valued) => (p.flagged ? ' (needs verification)' : '')
const at = (p: Valued, text = money(p.value)) => `${text} in ${p.year}${caution(p)}`

function summaries(summary: FinancialSummary, years: readonly YearView[]): ChartStory['summaries'] {
  const gaps = summary.missingYears.length ? ` No accounts for ${list(summary.missingYears)}.` : ''
  const revenue = extremes(chartSeries(years, 'revenue'))
  const profit = extremes(chartSeries(years, 'profit'))
  const margin = extremes(chartSeries(years, 'margin'))
  const losses = profit?.valued.filter((p) => p.value < 0) ?? []
  const flagged = margin?.valued.filter((p) => p.flagged).map((p) => p.year) ?? []

  return {
    revenue: revenue ? `Highest ${at(revenue.high)}, lowest ${at(revenue.low)}.${gaps}` : 'No revenue figures.',
    profit: profit
      ? `${losses.length ? `Losses in ${list(losses.map((p) => p.year))}, the largest ${money(-profit.low.value)}.` : 'No losses.'}${profit.high.value > 0 ? ` Largest profit ${at(profit.high)}.` : ''}${gaps}`
      : 'No profit figures.',
    margin: margin
      ? `From ${at(margin.low, signedPercent(margin.low.value))} to ${at(margin.high, signedPercent(margin.high.value))}.${flagged.length ? ` ${list(flagged)} comes from figures that need verification.` : ''}${gaps}`
      : 'No year has the figures needed for a margin.',
  }
}

function changeRow(year: YearRecord, previous: YearRecord): ChangeRow {
  const { growth, profitChange, profitDelta } = year
  const flagged = [previous, year].filter((y) => y.status === 'flagged').map((y) => y.year)
  const blocked = {
    'first-year': 'No year before it',
    'missing-value': `No usable accounts for ${year.year}`,
    'previous-missing': `No usable accounts for ${previous.year}`,
    'previous-unresolved': `${previous.year} has competing accounts`,
    'zero-or-negative-base': 'Revenue is zero or negative',
    flagged: `${list(flagged)} ${flagged.length === 1 ? 'needs' : 'need'} verification`,
  }
  const amount = profitDelta === null ? '' : money(Math.abs(profitDelta))
  const profitWords = {
    'turned-to-profit': `Loss to profit, up ${amount}`,
    'turned-to-loss': `Profit to loss, down ${amount}`,
    higher: `Up ${amount}`,
    lower: `Down ${amount}`,
    unchanged: 'No change',
  }
  return {
    year: year.year,
    filing: year.source?.id ?? null,
    previousFiling: previous.source?.id ?? null,
    revenue: growth.available
      ? `${growth.change > 0 ? 'Up' : growth.change < 0 ? 'Down' : 'No change,'} ${percent(growth.change)}${growth.caveats.includes('from-partial-year') ? ', from a shorter first year' : ''}`
      : null,
    revenueBlocked: growth.available ? null : blocked[growth.reason],
    profit: profitChange && profitWords[profitChange],
  }
}

function readingNotes(summary: FinancialSummary): ChartStory['readingNotes'] {
  const { years } = summary
  const usable = (y: YearRecord) => y.status === 'reported' && y.revenue !== null
  return years.flatMap((year, i) => {
    if (year.status === 'flagged') {
      const around = [years.slice(0, i).findLast(usable), years.slice(i + 1).find(usable)].filter((y) => !!y)
      return [{
        text: `${year.year} revenue is filed as ${money(year.revenue!)}, against ${list(around.map((y) => `${money(y.revenue!)} in ${y.year}`))}. The data cannot show whether business changed that sharply or the figure or unit is wrong.`,
        sources: [year, ...around].flatMap((y) => (y.source ? [y.source.id] : [])),
      }]
    }
    if (year.status === 'missing') {
      // Nothing to cite for the year itself, so cite the accounts either side of it.
      const around = [years.slice(0, i).findLast((y) => y.source), years.slice(i + 1).find((y) => y.source)]
      return [{ text: `There are no accounts for ${year.year}. Its place is left empty, not zero, and the margin line breaks there.`, sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])) }]
    }
    if (year.revised && year.source && year.history.length) {
      return [{ text: `${year.year} shows the revised accounts. The first version is kept.`, sources: [year.source.id, ...year.history.map((f) => f.id)] }]
    }
    return []
  })
}

export function buildChartStory(summary: FinancialSummary, years: readonly YearView[]): ChartStory {
  const units = [...new Set(years.flatMap((y) => (y.asFiled ? [y.asFiled.unit] : [])))]
  return {
    summaries: summaries(summary, years),
    readingNotes: readingNotes(summary),
    unitsNote: units.length > 1 ? `Accounts were filed in ${list(units)}. All are converted to the same scale here.` : units.length ? `Accounts were filed in ${units[0]}.` : '',
    changes: summary.years.slice(1).map((year, i) => changeRow(year, summary.years[i]!)),
  }
}
