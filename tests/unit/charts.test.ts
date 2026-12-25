import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { formatPercent } from '../../src/lib/format'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { chartSeries } from '../../src/services/narrative/charts'
import { buildStory } from '../../src/services/narrative/story'
import { accounts, dataset } from './builders'

const build = (input: unknown) => buildStory(buildFinancialSummary(input))
const plain = (value: unknown) => JSON.stringify(value).replaceAll('\u00a0', ' ')
const story = build(raw)
const year = (s: typeof story, name: string) => s.years.find((y) => y.year === name)!
const change = (s: typeof story, name: string) => s.charts.changes.find((c) => c.year === name)!

describe('the real series', () => {
  it('has a slot for every year, with the missing one empty rather than zero', () => {
    for (const measure of ['revenue', 'profit', 'margin'] as const) {
      const series = chartSeries(story.years, measure)
      expect(series.map((p) => p.year)).toEqual(['2016-17', '2017-18', '2018-19', '2019-20', '2020-21', '2021-22', '2022-23', '2023-24', '2024-25'])
      expect(series.filter((p) => p.value === null).map((p) => p.year)).toEqual(['2020-21'])
    }
  })

  it('converts mixed units to rupees and keeps the number as filed', () => {
    expect([year(story, '2016-17').revenue, year(story, '2022-23').revenue, year(story, '2024-25').revenue]).toEqual([1_840_000, 63_800_000, 112_460_000])
    expect(year(story, '2022-23').asFiled).toEqual({ unit: 'crores', revenue: 6.38, profit: 0.54 })
    expect(story.charts.unitsNote).toContain('rupees, lakhs and crores')
  })

  it('plots the revised accounts and keeps the first version', () => {
    expect(chartSeries(story.years, 'revenue').find((p) => p.revised)).toMatchObject({ year: '2021-22', value: 41_290_000 })
    expect(plain(story.charts.readingNotes)).toContain('"S1171","S1166"')
  })

  it('takes margin from the engine', () => {
    expect(formatPercent(year(story, '2019-20').margin!)).toBe('−11.4%')
    expect(formatPercent(year(story, '2024-25').margin!)).toBe('9.1%')
    expect(year(story, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: a figure is not available.' })
  })

  it('gives year-on-year change only between comparable years', () => {
    expect(plain(change(story, '2022-23').revenue)).toBe('"Up 54.5%"')
    expect(change(story, '2017-18').revenue).toContain('from a shorter first year')
    expect(change(story, '2020-21')).toMatchObject({ revenue: null, profit: null, revenueBlocked: 'No usable accounts for 2020-21' })
    expect(change(story, '2021-22')).toMatchObject({ revenue: null, profit: null, revenueBlocked: 'No usable accounts for 2020-21' })
    for (const name of ['2023-24', '2024-25']) expect(change(story, name)).toMatchObject({ revenue: null, profit: null, revenueBlocked: '2023-24 needs verification' })
  })

  it('states profit change in rupees, with the direction in words', () => {
    expect(plain(change(story, '2017-18').profit)).toBe('"Loss to profit, up ₹7.2 lakh"')
    expect(plain(change(story, '2019-20').profit)).toBe('"Profit to loss, down ₹40.8 lakh"')
  })

  it('every change and note points at real filings', () => {
    const ids = new Set(raw.filings.map((f) => f.id))
    const cited = [...story.charts.changes.flatMap((c) => [c.filing, c.previousFiling]), ...story.charts.readingNotes.flatMap((n) => n.sources)]
    expect(cited.filter((id) => id !== null && !ids.has(id))).toEqual([])
  })
})

describe('awkward data', () => {
  it('keeps zero revenue as zero, with no margin and no growth from it', () => {
    const s = build(dataset(accounts('2020-21', 0, -10), accounts('2021-22', 100, 5)))
    expect(chartSeries(s.years, 'revenue')[0]!.value).toBe(0)
    expect(year(s, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: revenue is zero.' })
    expect(change(s, '2021-22')).toMatchObject({ revenue: null, revenueBlocked: 'Revenue is zero or negative' })
    expect(change(s, '2021-22').profit).toContain('Loss to profit')
  })

  it('gives no margin for negative revenue', () => {
    const s = build(dataset(accounts('2020-21', -100, -10)))
    expect(year(s, '2020-21')).toMatchObject({ margin: null, marginNote: 'No margin: revenue is negative.' })
  })

  it('keeps a loss negative', () => {
    const s = build(dataset(accounts('2020-21', 100, -250)))
    expect(chartSeries(s.years, 'profit')[0]!.value).toBe(-250)
    expect(formatPercent(year(s, '2020-21').margin!)).toBe('−250.0%')
  })

  it('handles very large values exactly', () => {
    const s = build(dataset(accounts('2020-21', 250_000, 1, { unit: 'crores' })))
    expect(year(s, '2020-21').revenue).toBe(2_500_000_000_000)
    expect(plain(s.charts.summaries.revenue)).toContain('₹2,50,000 crore')
  })

  it('treats an unusable value as unavailable', () => {
    const s = build(dataset(accounts('2020-21', 100, 10), accounts('2021-22', 'n/a', 5), accounts('2022-23', 300, 10)))
    expect(chartSeries(s.years, 'revenue').map((p) => p.value)).toEqual([100, null, 300])
    expect(change(s, '2022-23').revenue).toBeNull()
  })

  it('copes with no accounts at all', () => {
    const s = build(dataset())
    expect(s.charts.changes).toEqual([])
    expect(s.charts.summaries.margin).toBe('No year has the figures needed for a margin.')
  })
})
