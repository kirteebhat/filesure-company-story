/* The real file, against figures worked out separately (fixtures/expected.py) and by hand. */
import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import expected from './fixtures/expected.json'

const summary = buildFinancialSummary(raw)
const year = (name: string) => summary.years.find((y) => y.year === name)!

describe('against the independent calculation', () => {
  it.each(expected.years)('$year', (want) => {
    const got = year(want.year)
    expect([got.source?.id ?? null, got.revenue, got.profit]).toEqual([want.filing, want.revenue, want.profit])
    if (want.margin === null) expect(got.margin.ratio).toBeNull()
    else expect(got.margin.ratio).toBeCloseTo(want.margin, 10)
    if (want.growth === null) expect(got.growth.available).toBe(false)
    else expect(got.growth.available && got.growth.change).toBeCloseTo(want.growth, 10)
  })

  it('agrees on the lists and the comparison', () => {
    expect([summary.flaggedYears, summary.missingYears, summary.lossYears, summary.profitYears]).toEqual([expected.flagged, expected.missing, expected.losses, expected.profits])
    expect(summary.comparison).toMatchObject({ from: expected.comparison.from, to: expected.comparison.to, years: 2, skipped: ['2023-24'] })
    expect(summary.comparison!.change).toBeCloseTo(expected.comparison.change, 10)
    expect(summary.comparison!.perYear).toBeCloseTo(expected.comparison.perYear, 10)
  })
})

describe('facts of this file', () => {
  it('counts records and keeps all of them', () => {
    expect(summary.counts).toEqual({ records: 19, uniqueIds: 18, rejected: 0, distinct: 18 })
    expect(summary.filings).toHaveLength(19)
  })

  it('raises exactly these issues', () => {
    expect(summary.issues.map((i) => `${i.code} ${[...new Set(i.filings)].join('+')}`).sort()).toEqual(
      [
        'date-format S1081',
        'loan-order S1190+S1102',
        'missing-annual-return ',
        'missing-year ',
        'mixed-units S1014+S1042+S1081+S1129+S1166+S1171+S1204+S1239+S1266',
        'partial-first-year S1014',
        'repeated-filing S1081',
        'revised-accounts S1166+S1171',
        'scale-outlier S1239',
      ].sort(),
    )
  })

  it('keeps the doubtful year as filed and states no growth around it', () => {
    expect(year('2023-24')).toMatchObject({ status: 'flagged', revenue: 891_000, profit: 77_000, confidence: 'low' })
    for (const name of ['2023-24', '2024-25']) expect(year(name).growth).toMatchObject({ available: false, reason: 'flagged' })
    expect(year('2024-25').profitChange).toBeNull()
  })

  it('selects the revised accounts and keeps the original', () => {
    expect(year('2021-22')).toMatchObject({ revised: true, revenue: 41_290_000 })
    expect(year('2021-22').history.map((f) => [f.id, f.revenueInr, f.profitInr])).toEqual([['S1166', 40_290_000, 3_150_000]])
  })

  it('reads the company facts', () => {
    expect(summary.latest?.year).toBe('2024-25')
    expect(summary.incorporatedOn).toBe('2016-07-11')
    expect(summary.directors).toEqual(['Meera Joshi', 'Farah Khan'])
    expect(summary.shareholders.map((s) => [s.year, s.count])).toEqual([['2016-17', 2], ['2017-18', 2], ['2022-23', 5]])
  })

  it('gives the same answer every time, whatever order the records arrive in', () => {
    const reversed = buildFinancialSummary({ ...raw, filings: [...raw.filings].reverse() })
    const figures = (s: typeof summary) => s.years.map((y) => [y.year, y.status, y.revenue, y.profit, y.source?.id])
    expect(figures(reversed)).toEqual(figures(summary))
    expect(reversed.directors).toEqual(summary.directors)
    expect(buildFinancialSummary(raw)).toEqual(summary)
  })
})
