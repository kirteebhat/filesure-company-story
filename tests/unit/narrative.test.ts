import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { buildStory } from '../../src/services/narrative/story'
import type { Story } from '../../src/services/narrative/types'
import { accounts, dataset, filing } from './builders'

const build = (input: unknown) => buildStory(buildFinancialSummary(input))
const story = build(raw)
const events = (s: Story) => s.chapters.flatMap((c) => c.events)
const flat = (value: unknown) => JSON.stringify(value).replaceAll('\u00a0', ' ').replaceAll('\\u00a0', ' ')
/** Only the text a reader could see: every string, not the empty fields. */
const strings = (value: unknown): string[] => (typeof value === 'string' ? [value] : typeof value === 'object' && value ? Object.values(value).flatMap(strings) : [])
const words = (s: Story) => strings([s.opening, s.chapters, s.findings, s.closing, s.headline, s.years.map((y) => y.sentence)]).join('\n').replaceAll('\u00a0', ' ')

describe('ordering', () => {
  it('runs oldest first', () => {
    const dates = events(story).map((e) => e.date)
    expect(dates).toEqual([...dates].sort())
    expect(dates[0]).toBe('2016-07-11')
  })

  it('places a year’s results, then its revision and annual return, at the year’s end', () => {
    expect(events(story).filter((e) => e.date === '2022-03-31').map((e) => e.kind)).toEqual(['results', 'revision'])
    expect(events(story).filter((e) => e.date === '2023-03-31').map((e) => e.kind)).toEqual(['results', 'shareholders'])
  })

  it('keeps the loan filings in filed order, repayment first', () => {
    expect(events(story).filter((e) => e.kind === 'loan').map((e) => [e.date, e.category])).toEqual([
      ['2019-06-30', 'concern'],
      ['2020-01-20', 'concern'],
    ])
  })

  it('does not depend on the order of the file', () => {
    const reversed = build({ ...raw, filings: [...raw.filings].reverse() })
    const shape = (s: Story) => s.chapters.map((c) => [c.title, c.events.map((e) => [e.date, e.kind, e.title])])
    expect(shape(reversed)).toEqual(shape(story))
  })

  it('gives every event its own key, inside exactly one chapter', () => {
    const keys = events(story).map((e) => e.key)
    expect(new Set(keys).size).toBe(keys.length)
  })
})

describe('grounding', () => {
  it('cites at least one real filing for every event', () => {
    const ids = new Set(raw.filings.map((f) => f.id))
    for (const event of events(story)) {
      expect(event.sources.length, event.title).toBeGreaterThan(0)
      expect(event.sources.filter((id) => !ids.has(id))).toEqual([])
    }
  })

  it('leaves no filing out of the timeline', () => {
    const cited = new Set(events(story).flatMap((e) => e.sources))
    expect([...new Set(raw.filings.map((f) => f.id))].filter((id) => !cited.has(id))).toEqual([])
  })

  it('never claims a cause', () => {
    expect(words(story)).not.toMatch(/\b(because|due to|led to|caused|thanks to|as a result|driven by|boosted)\b/i)
  })

  it('avoids jargon', () => {
    expect(words(story)).not.toMatch(/\b(YoY|CAGR|EBITDA|turnover|allotment|margin)\b/i)
  })

  it('has no broken values in any sentence', () => {
    expect(words(story)).not.toMatch(/undefined|NaN|Infinity|\[object|\bnull\b/)
  })
})

describe('the real story', () => {
  it('groups into three chapters', () => {
    expect(story.chapters.map((c) => [c.title, c.period])).toEqual([
      ['Starting out', '2016-17 to 2017-18'],
      ['Growth, then a loss', '2018-19 to 2019-20'],
      ['A missing year, then higher figures', '2020-21 to 2024-25'],
    ])
  })

  it('names the turning points', () => {
    expect(events(story).filter((e) => e.kind === 'results').map((e) => e.title)).toEqual([
      'First accounts: a loss',
      'First profit',
      'Revenue more than doubled',
      'A loss-making year',
      'Revenue more than doubled in two years',
      'Revenue rose strongly',
      '2023-24 figures need verification',
      'Highest revenue on record',
    ])
  })

  it('writes the headline answers', () => {
    expect(flat(story.headline.direction)).toContain('Revenue up 76.3% over two years, from ₹6.38 crore in 2022-23. The year between needs verification.')
    expect(story.headline.profitRecord).toBe('Profit in 6 of 8 reported years. Losses in 2016-17 and 2019-20.')
    expect(story.headline.records).toBe('3 things need verification and 1 year of accounts is missing.')
  })

  it('tells the opening and the closing from the figures', () => {
    expect(flat(story.opening)).toContain('it made a loss of ₹3.1 lakh on ₹18.4 lakh of revenue')
    expect(story.closing.reading.at(-1)).toBe('The filings do not say why revenue or profit changed.')
    expect(story.closing.checkFirst).toHaveLength(3)
  })

  it('marks what needs verification', () => {
    expect(events(story).filter((e) => e.category === 'concern').map((e) => e.kind)).toEqual(['loan', 'loan', 'gap', 'revision', 'results'])
    expect([...story.filingNotes.values()].filter((n) => n === 'Listed twice')).toHaveLength(2)
  })
})

describe('other shapes of data', () => {
  it('copes with an empty file', () => {
    const empty = build(dataset())
    expect([empty.chapters, empty.opening, empty.latest]).toEqual([[], [], null])
    expect(empty.headline).toMatchObject({ direction: null, records: 'No gaps or conflicts were found.' })
  })

  it('copes with one year and no incorporation filing', () => {
    const one = build(dataset(accounts('2020-21', 100, -5)))
    expect(events(one).map((e) => e.title)).toEqual(['First accounts: a loss'])
    expect(one.closing.reading).toEqual(['The filings do not say why revenue or profit changed.'])
  })

  it('says a fall is a fall', () => {
    const falling = build(dataset(accounts('2020-21', 1000, 10), accounts('2021-22', 500, -10)))
    expect(falling.headline.direction).toContain('Revenue down 50.0% in a year')
    expect(falling.headline.rising).toBe(false)
    expect(falling.closing.reading[0]).toContain('does less business')
    expect(events(falling).at(-1)!.title).toBe('A loss-making year')
  })

  it('describes board changes that happen alone', () => {
    const board = build(
      dataset(
        filing('Incorporation', '2016-05-01', { directors: ['A'], capital_inr: 1 }),
        filing('Director joined', '2018-01-01', { name: 'B' }),
        filing('Director left', '2019-01-01', { name: 'A' }),
      ),
    )
    expect(events(board).map((e) => [e.title, e.what])).toEqual([
      ['The company is registered', 'It began with one director, A, and capital of ₹1.'],
      ['A director joins', 'B joined.'],
      ['A director leaves', 'A left.'],
    ])
  })
})
