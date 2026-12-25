import { describe, expect, it } from 'vitest'
import { findScaleOutliers } from '../../src/services/anomalies/scale'
import { latestComparison, profitChange, profitMargin, yearOnYear, type Comparable } from '../../src/services/financial/metrics'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { accounts, dataset, filing } from './builders'

const year = (name: string, revenue: number | null, extra: Partial<Comparable> = {}): Comparable => ({ year: name, status: revenue === null ? 'missing' : 'reported', revenue, profit: 0, partial: false, ...extra })
const codes = (input: unknown) => buildFinancialSummary(input).issues.map((i) => i.code)

describe('margin and profit', () => {
  it('handles zero, negative and missing values', () => {
    expect(profitMargin(200, 50)).toEqual({ ratio: 0.25, reason: null })
    expect(profitMargin(200, -50).ratio).toBe(-0.25)
    expect(profitMargin(200, 0).ratio).toBe(0)
    expect(profitMargin(0, 5).reason).toBe('zero-revenue')
    expect(profitMargin(-10, 5).reason).toBe('negative-revenue')
    expect(profitMargin(null, 5).reason).toBe('missing')
    expect(profitMargin(10, null).reason).toBe('missing')
  })
  it('describes profit changes in words', () => {
    expect([profitChange(-5, 3), profitChange(3, -5), profitChange(3, 5), profitChange(-3, -5), profitChange(4, 4), profitChange(0, 1), profitChange(null, 1), profitChange(1, null)]).toEqual([
      'turned-to-profit', 'turned-to-loss', 'higher', 'lower', 'unchanged', 'turned-to-profit', null, null,
    ])
  })
})

describe('year on year', () => {
  const current = year('2021-22', 150)
  it.each([
    [undefined, current, 'first-year'],
    [year('2020-21', null), current, 'previous-missing'],
    [year('2020-21', 100), year('2021-22', null), 'missing-value'],
    [year('2020-21', null, { status: 'unresolved' }), current, 'previous-unresolved'],
    [year('2020-21', 0), current, 'zero-or-negative-base'],
    [year('2020-21', 100, { status: 'flagged' }), current, 'flagged'],
    [year('2020-21', 100), year('2021-22', 150, { status: 'flagged' }), 'flagged'],
  ])('is unavailable with a reason (%#)', (previous, now, reason) => {
    expect(yearOnYear(previous, now)).toMatchObject({ available: false, reason })
  })
  it('calculates rises, falls and a drop to zero', () => {
    expect(yearOnYear(year('2020-21', 100), current)).toMatchObject({ change: 0.5, from: '2020-21' })
    expect(yearOnYear(year('2020-21', 200), current)).toMatchObject({ change: -0.25 })
    expect(yearOnYear(year('2020-21', 200), year('2021-22', 0))).toMatchObject({ change: -1 })
  })
  it('notes a part-year base', () => {
    expect(yearOnYear(year('2020-21', 100, { partial: true }), current)).toMatchObject({ caveats: ['from-partial-year'] })
  })
})

describe('latest comparison', () => {
  it('reaches back past untrusted years and names them', () => {
    const series = [year('2019-20', 100), year('2020-21', null), year('2021-22', 400)]
    expect(latestComparison(series)).toMatchObject({ from: '2019-20', to: '2021-22', years: 2, change: 3, perYear: 1, skipped: ['2020-21'] })
  })
  it('is null with fewer than two usable years', () => {
    expect(latestComparison([])).toBeNull()
    expect(latestComparison([year('2019-20', 100)])).toBeNull()
    expect(latestComparison([year('2019-20', 0), year('2020-21', 100)])).toBeNull()
  })
})

describe('scale outliers', () => {
  const points = (...revenues: Array<number | null>) => revenues.map((revenue, i) => ({ year: `y${i}`, revenue }))
  it('flags the odd one out, not its neighbours', () => {
    expect(findScaleOutliers(points(100, 2, 150))).toEqual([{ year: 'y1', direction: 'far-below', neighbours: ['y0', 'y2'] }])
    expect(findScaleOutliers(points(100, 2000, 150))[0]).toMatchObject({ year: 'y1', direction: 'far-above' })
  })
  it('checks the last year against the nearest trusted one', () => {
    expect(findScaleOutliers(points(100, 120, 1))).toEqual([{ year: 'y2', direction: 'far-below', neighbours: ['y1'] }])
  })
  it('ignores steady growth, gaps, zeros and tiny series', () => {
    expect(findScaleOutliers(points(1, 5, 25, 125))).toEqual([])
    expect(findScaleOutliers(points(100, null, 0, 120))).toEqual([])
    expect(findScaleOutliers(points(1, 1000))).toEqual([])
  })
})

describe('duplicates and versions', () => {
  it('counts an identical repeat once, even across date formats and units', () => {
    const a = accounts('2020-21', 2, 1, { id: 'D1', unit: 'lakhs', filed: '30/10/2021' })
    const b = { ...a, unit: 'rupees', revenue: 200000, profit: 100000, filed: '2021-10-30' }
    const summary = buildFinancialSummary(dataset(a, b))
    expect(summary.counts).toMatchObject({ records: 2, distinct: 1 })
    expect(summary.repeatOf.get(0)).toBe(1)
    expect(summary.filings).toHaveLength(2)
    expect(summary.years[0]).toMatchObject({ revenue: 200000, history: [] })
  })

  it('keeps both records when one ID says two different things', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1, { id: 'D2' }), accounts('2020-21', 200, 1, { id: 'D2', filed: '2021-12-01' })))
    expect(summary.counts.distinct).toBe(2)
    expect(summary.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['conflicting-id', 'unmarked-multiple-accounts']))
  })

  it('reports the same content under two IDs without removing either', () => {
    expect(codes(dataset(accounts('2020-21', 100, 1), accounts('2020-21', 100, 1)))).toContain('possible-duplicate')
  })

  it('prefers a revised filing even if an unmarked one is later', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1, { note: 'Revised', filed: '2021-10-01' }), accounts('2020-21', 900, 1, { filed: '2021-12-01' })))
    expect(summary.years[0]).toMatchObject({ revenue: 100, revised: true, confidence: 'high' })
    expect(summary.years[0]!.history.map((f) => f.revenueInr)).toEqual([900])
  })

  it('takes the latest of several revisions', () => {
    const revised = (revenue: number, filed: string) => accounts('2020-21', revenue, 1, { note: 'Revised', filed })
    expect(buildFinancialSummary(dataset(revised(2, '2022-01-01'), revised(3, '2022-03-01'), accounts('2020-21', 1, 1))).years[0]!.revenue).toBe(3)
  })

  it('shows no figure when versions cannot be ordered', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, 1), accounts('2020-21', 200, 1), accounts('2021-22', 300, 1)))
    expect(summary.years[0]).toMatchObject({ status: 'unresolved', revenue: null, confidence: 'low' })
    expect(summary.years[0]!.history).toHaveLength(2)
    expect(summary.years[1]!.growth).toMatchObject({ available: false, reason: 'previous-unresolved' })
    expect(summary.missingYears).toEqual([])
  })
})

describe('missing, zero and negative values', () => {
  it('leaves a gap year empty', () => {
    const summary = buildFinancialSummary(dataset(accounts('2018-19', 100, 1), accounts('2020-21', 200, 1)))
    expect(summary.missingYears).toEqual(['2019-20'])
    expect(summary.years[1]).toMatchObject({ revenue: null, profit: null, loss: false, margin: { ratio: null } })
    expect(summary.years[2]!.growth).toMatchObject({ available: false, reason: 'previous-missing' })
  })

  it('does not treat a missing profit as zero', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 100, null)))
    expect(summary.years[0]).toMatchObject({ revenue: 100, profit: null, loss: false })
    expect([summary.reportedYears, summary.profitYears, summary.latest]).toEqual([[], [], null])
  })

  it('keeps zeros and negatives as filed and notes them', () => {
    const summary = buildFinancialSummary(dataset(accounts('2020-21', 0, -5), accounts('2021-22', -10, 0)))
    expect(summary.years.map((y) => [y.revenue, y.profit, y.loss])).toEqual([[0, -5, true], [-10, 0, false]])
    expect(summary.issues.map((i) => i.code)).toEqual(expect.arrayContaining(['zero-revenue', 'negative-revenue']))
  })

  it('works on an empty list', () => {
    expect(buildFinancialSummary(dataset())).toMatchObject({ years: [], latest: null, comparison: null, issues: [] })
  })
})

describe('event checks', () => {
  const loan = (form: string, filed: string) => filing(form, filed, { lender: 'Bank', amount_inr: 5 })
  it('flags a repayment dated before registration, only then', () => {
    expect(codes(dataset(loan('Loan repaid', '2019-01-01'), loan('Loan registered', '2020-01-01')))).toContain('loan-order')
    expect(codes(dataset(loan('Loan registered', '2019-01-01'), loan('Loan repaid', '2020-01-01')))).not.toContain('loan-order')
    expect(codes(dataset(loan('Loan repaid', '2019-01-01')))).toEqual(['unmatched-repayment'])
  })

  it('replays the board and reports impossible changes', () => {
    const summary = buildFinancialSummary(
      dataset(
        filing('Incorporation', '2016-05-01', { directors: ['A', 'B'], capital_inr: 1 }),
        filing('Director joined', '2018-01-01', { name: 'C' }),
        filing('Director left', '2018-01-01', { name: 'B' }),
        filing('Director left', '2019-01-01', { name: 'Z' }),
      ),
    )
    expect(summary.directors).toEqual(['A', 'C'])
    expect(summary.issues.filter((i) => i.code === 'director-mismatch')).toHaveLength(1)
  })
})
