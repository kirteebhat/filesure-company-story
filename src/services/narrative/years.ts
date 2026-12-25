import type { FinancialSummary } from '../financial/summary'
import type { YearRecord } from '../financial/years'
import type { YearStatus, YearView } from './types'
import { inWords, percent, result } from './words'

export const statusOf = (year: YearRecord): YearStatus => (year.status === 'flagged' ? 'check' : year.status !== 'reported' ? 'missing' : year.revised ? 'revised' : 'asFiled')

export const trusted = (year: YearRecord) => year.status === 'reported' && year.revenue !== null && year.profit !== null

export function yearFacts(summary: FinancialSummary) {
  const { years } = summary
  const good = years.filter(trusted)
  return {
    first: good[0] ?? null,
    firstProfit: good.find((y) => y.profit! > 0) ?? null,
    highestRevenue: good.length > 1 ? Math.max(...good.map((y) => y.revenue!)) : null,
    highestProfit: good.length > 1 ? Math.max(...good.map((y) => y.profit!)) : null,
    /** Nearest earlier year that can be compared with. */
    before: (year: YearRecord) => good.filter((y) => y.year < year.year).at(-1) ?? null,
  }
}

/** A short, factual headline for one year. */
export function yearTitle(summary: FinancialSummary, year: YearRecord): string {
  const facts = yearFacts(summary)
  if (year.status === 'flagged') return `${year.year} figures need verification`
  if (year.profit === null || year.revenue === null) return `${year.year} accounts are incomplete`
  if (year === facts.first) return year.profit < 0 ? 'First accounts: a loss' : 'First accounts'
  if (year === facts.firstProfit) return 'First profit'
  if (year === summary.latest && year.revenue === facts.highestRevenue) return 'Highest revenue on record'
  if (year.loss) return 'A loss-making year'
  const before = facts.before(year)
  if (!before?.revenue) return `${year.year} results`
  const change = year.revenue / before.revenue - 1
  const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
  if (change >= 1) return span === 1 ? 'Revenue more than doubled' : `Revenue more than doubled in ${inWords(span)} years`
  if (change >= 0.2) return 'Revenue rose strongly'
  if (change <= -0.2) return 'Revenue fell sharply'
  return change >= 0 ? 'Revenue rose' : 'Revenue fell'
}

export function yearSentence(summary: FinancialSummary, year: YearRecord): string {
  const facts = yearFacts(summary)
  if (year.status === 'missing') return 'There are no accounts for this year in the data. That does not prove none were filed.'
  if (year.status === 'unresolved') return 'The data holds different accounts for this year and does not show which is current.'
  if (year.status === 'flagged') return 'These figures are far out of line with the years around them. Treat them with caution.'
  if (year.revenue === null || year.profit === null) return 'A figure for this year is missing or unreadable.'

  const before = facts.before(year)
  const sentences: string[] = []
  if (year === facts.first) {
    if (year.partial) sentences.push('First year, probably shorter than 12 months.')
    sentences.push(`The company ${result(year.profit)}.`)
    return sentences.join(' ')
  }
  if (year === facts.firstProfit) sentences.push('First profit.')
  else if (before?.loss && year.profit > 0) sentences.push('Back to profit.')
  else if (year.loss) sentences.push('The company made a loss.')

  if (year === summary.latest && year.revenue === facts.highestRevenue) {
    sentences.push(year.profit === facts.highestProfit ? 'Highest revenue and profit on record.' : 'Highest revenue on record.')
  }

  if (year.growth.available) {
    const { change, caveats } = year.growth
    const base = caveats.includes('from-partial-year') ? 'the shorter first year' : 'the year before'
    sentences.push(change >= 1 ? `Revenue more than doubled, up ${percent(change)} on ${base}.` : `Revenue ${change >= 0 ? 'rose' : 'fell'} ${percent(change)} on ${base}.`)
  } else if (before?.revenue) {
    const change = year.revenue / before.revenue - 1
    const span = Number(year.year.slice(0, 4)) - Number(before.year.slice(0, 4))
    sentences.push(`Revenue is ${change >= 0 ? 'up' : 'down'} ${percent(change)} over ${span === 1 ? 'one year' : `${inWords(span)} years`}, since ${before.year}.`)
  }
  return sentences.join(' ')
}

const marginNotes = {
  missing: 'No margin: a figure is not available.',
  'zero-revenue': 'No margin: revenue is zero.',
  'negative-revenue': 'No margin: revenue is negative.',
}

export function yearViews(summary: FinancialSummary): YearView[] {
  return summary.years.map((year) => {
    const original = year.revised ? year.history[0] : undefined
    return {
      year: year.year,
      filing: year.source?.id ?? null,
      revenue: year.revenue,
      profit: year.profit,
      status: statusOf(year),
      sentence: yearSentence(summary, year),
      margin: year.margin.ratio,
      marginNote: year.margin.reason && marginNotes[year.margin.reason],
      asFiled: year.source?.unit ? { unit: year.source.unit, revenue: year.source.raw.revenue, profit: year.source.raw.profit } : null,
      original: original ? { filing: original.id, revenue: original.revenueInr, profit: original.profitInr } : null,
    }
  })
}
