import type { Confidence, Filing, Issue } from '../../data/models'
import { findScaleOutliers, SCALE_FACTOR } from '../anomalies/scale'
import { yearRange, yearStart } from '../normalization/dates'
import { isLoss, profitChange, profitMargin, yearOnYear, type Comparable, type Margin, type Growth, type ProfitChange } from './metrics'
import { selectStatement } from './statements'

export type YearRecord = Comparable & {
  source: Filing | null
  /** Earlier or competing versions of the same year. */
  history: Filing[]
  revised: boolean
  margin: Margin
  loss: boolean
  growth: Growth
  profitChange: ProfitChange
  /** Rupee change in profit, under the same conditions as profitChange. */
  profitDelta: number | null
  confidence: Confidence
  limitations: string[]
}

export function buildYears(distinct: readonly Filing[]): { years: YearRecord[]; issues: Issue[] } {
  const issues: Issue[] = []
  const accounts = distinct.filter((f) => f.form === 'Accounts' && f.financialYear)
  const incorporated = distinct.filter((f) => f.form === 'Incorporation' && f.filedOn).map((f) => f.filedOn!).sort()[0]

  const selected = yearRange(accounts.map((f) => f.financialYear!)).map((year) => {
    const selection = selectStatement(year, accounts.filter((f) => f.financialYear === year))
    issues.push(...selection.issues)
    return { year, ...selection }
  })

  const outliers = new Map(findScaleOutliers(selected.map((s) => ({ year: s.year, revenue: s.current?.revenueInr ?? null }))).map((o) => [o.year, o]))

  const years: YearRecord[] = []
  for (const { year, current, superseded, confidence } of selected) {
    const revenue = current?.revenueInr ?? null
    const profit = current?.profitInr ?? null
    const unresolved = !current && superseded.length > 0
    const outlier = outliers.get(year)
    const limitations: string[] = []
    const at = current ? { rows: [current.row], filings: [current.id], year } : { rows: [], filings: [], year }

    if (!current && !unresolved) {
      issues.push({ code: 'missing-year', kind: 'gap', severity: 'high', confidence: 'confirmed', message: `There are no accounts for ${year} in the data.`, ...at })
      limitations.push('No accounts in the data. Figures are unknown, not zero.')
    }
    if (unresolved) limitations.push('Competing accounts: none can be chosen.')
    if (current && (revenue === null || profit === null)) limitations.push('A figure is missing or unreadable in the filing.')
    if (outlier) {
      const message = `${year} revenue is ${outlier.direction === 'far-below' ? 'far below' : 'far above'} ${outlier.neighbours.join(' and ')} (at least ${SCALE_FACTOR} times). The unit or figure may be wrong; it is shown as filed.`
      issues.push({ code: 'scale-outlier', kind: 'possible', severity: 'high', confidence: 'medium', message, ...at })
      limitations.push(message)
    }
    if (revenue !== null && revenue < 0) issues.push({ code: 'negative-revenue', kind: 'possible', severity: 'high', confidence: 'medium', message: `${year} revenue is filed as negative.`, ...at })
    if (revenue === 0) issues.push({ code: 'zero-revenue', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `${year} revenue is filed as zero.`, ...at })

    // Incorporated after the year began, so the company did not trade for all of it.
    const partial = !!incorporated && incorporated > yearStart(year) && incorporated <= `${Number(year.slice(0, 4)) + 1}-03-31`
    if (partial) {
      issues.push({ code: 'partial-first-year', kind: 'note', severity: 'medium', confidence: 'medium', message: `The company was incorporated during ${year}, so that year is probably shorter than 12 months.`, ...at })
      limitations.push('Probably shorter than 12 months.')
    }

    const status = unresolved ? 'unresolved' : !current ? 'missing' : outlier ? 'flagged' : 'reported'
    const base: Comparable = { year, status, revenue, profit, partial }
    const previous = years.at(-1)
    const comparable = status === 'reported' && previous?.status === 'reported'
    years.push({
      ...base,
      source: current,
      history: superseded,
      revised: !!current?.revised,
      margin: profitMargin(revenue, profit),
      loss: isLoss(profit),
      growth: yearOnYear(previous, base),
      // Not stated against or from a doubtful figure.
      profitChange: comparable ? profitChange(previous.profit, profit) : null,
      profitDelta: comparable && previous.profit !== null && profit !== null ? profit - previous.profit : null,
      confidence: status === 'reported' ? confidence : status === 'missing' ? 'confirmed' : 'low',
      limitations,
    })
  }
  return { years, issues }
}
