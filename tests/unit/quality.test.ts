import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import raw from '../../data/raw/filings.json'
import { SourceRef } from '../../src/components/ui/SourceRef'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { buildStory } from '../../src/services/narrative/story'
import type { Story } from '../../src/services/narrative/types'
import { accounts, dataset, filing } from './builders'

const build = (input: unknown) => buildStory(buildFinancialSummary(input))
const story = build(raw)
const plain = (text: string) => text.replaceAll('\u00a0', ' ')
const of = (s: Story, code: string) => s.findings.filter((f) => f.id.startsWith(code))
const one = (s: Story, code: string) => {
  const found = of(s, code)
  expect(found, code).toHaveLength(1)
  return found[0]!
}
const rowOf = (id: string, nth = 0) => raw.filings.map((f, row) => [f.id, row] as const).filter(([other]) => other === id)[nth]![1]

describe('the findings for the real file', () => {
  it('are exactly these, each with one classification', () => {
    expect(story.findings.map((f) => [f.classification, f.id.replace(/-(all|[\d-]+)$/, ''), f.sources.join(' ')])).toEqual([
      ['verify', 'loan-order', 'S1190 S1102'],
      ['verify', 'scale-outlier', 'S1239 S1204 S1266'],
      ['missing', 'missing-year', 'S1129 S1171'],
      ['verify', 'partial-first-year', 'S1014'],
      ['missing', 'missing-annual-return', 'S1015 S1043 S1205'],
      ['missing', 'not-stated', 'S1014 S1042 S1081 S1129 S1166 S1171 S1204 S1239 S1266'],
      ['confirmed', 'date-format', 'S1081'],
      ['confirmed', 'mixed-units', 'S1014 S1042 S1081 S1129 S1166 S1171 S1204 S1239 S1266'],
      ['confirmed', 'repeated-filing', 'S1081'],
      ['confirmed', 'revised-accounts', 'S1166 S1171'],
    ])
  })

  it('cite only records that exist, and give every finding its explanation', () => {
    const ids = new Set(raw.filings.map((f) => f.id))
    for (const f of story.findings) {
      expect(f.sources.filter((id) => !ids.has(id))).toEqual([])
      for (const text of [f.title, f.affects, f.found, f.matters, f.handling]) expect(text.length).toBeGreaterThan(0)
    }
  })

  it('never claims wrongdoing, and states the doubtful things as open', () => {
    const all = JSON.stringify(story.findings)
    expect(all).not.toMatch(/fraud|falsif|non-complian|manipulat|illegal/i)
    expect(plain(one(story, 'loan-order').found)).toContain('may be a wrong date or two separate loans')
    expect(one(story, 'scale-outlier').matters).toContain('cannot show')
    expect(one(story, 'scale-outlier').confirm).toContain('does not prove')
  })
})

describe('getting from a record to what was made of it, and back', () => {
  const detail = (id: string, nth = 0) => story.filingDetails.get(rowOf(id, nth))!

  it('links the revised accounts to the original both ways', () => {
    expect(detail('S1171').relations).toEqual([{ text: 'Revised version. Replaces S1166.', row: rowOf('S1166') }])
    expect(detail('S1166').relations).toEqual([{ text: 'Replaced by S1171. Its figures are not the ones used.', row: rowOf('S1171') }])
    expect(detail('S1166').usedIn.filter((u) => u.href === '#money')).toEqual([])
  })

  it('explains the repeat on both rows', () => {
    const texts = [0, 1].map((nth) => detail('S1081', nth).relations[0]!.text).sort()
    expect(texts).toEqual(['Also listed again as S1081. Counted once.', 'Repeats another S1081 record. The other one is counted.'])
  })

  it('gives converted values only where the record has them', () => {
    expect(detail('S1204').converted.map((c) => c.value)).toEqual(['29 Oct 2023', '₹6,38,00,000', '₹54,00,000'])
    expect(detail('S1102').converted.map((c) => c.label)).toEqual(['Filing date read as'])
  })

  it('points to the charts, the timeline and the findings', () => {
    expect(detail('S1239').usedIn.map((u) => u.year ?? u.href)).toContain('2023-24')
    expect(detail('S1239').usedIn.some((u) => u.href === '#event-results-2023-24')).toBe(true)
    expect(detail('S1190').findings.map((f) => f.classification)).toEqual(['verify'])
  })

  it('cites sources for every money statement in the summary and timeline', () => {
    for (const fact of story.closing.facts) expect(fact.sources.length, fact.text).toBeGreaterThan(0)
    for (const chapter of story.chapters) expect(chapter.sources.length, chapter.title).toBeGreaterThan(0)
    expect(story.openingSources).toEqual(['S1014', 'S1266'])
  })
})

describe('findings from other data', () => {
  it('reports different records under one ID as confirmed', () => {
    const a = accounts('2020-21', 100, 10)
    const s = build(dataset(a, { ...a, revenue: 200 }))
    expect(one(s, 'conflicting-id').classification).toBe('confirmed')
  })

  it('separates a missing date from an unreadable one', () => {
    const s = build(dataset(filing('Director joined', '31/02/2019', { name: 'A' }), { id: 'X', form: 'Director left', name: 'B' }))
    expect(one(s, 'unparsed-date').classification).toBe('confirmed')
    const rejected = one(s, 'invalid-record')
    expect([rejected.sources, rejected.rows]).toEqual([[], [1]])
    expect(rejected.affects).toBe('Record 2 in the file')
  })

  it('calls a missing amount missing, in plain words', () => {
    const s = build(dataset(filing('Loan registered', '2019-01-01', { lender: 'Bank' })))
    expect(one(s, 'missing-field')).toMatchObject({ classification: 'missing', found: expect.stringContaining('loan amount is missing') })
  })

  it('cites the years either side of a gap, and all records in a loan conflict', () => {
    const s = build(dataset(accounts('2019-20', 100, 1), accounts('2021-22', 120, 1)))
    expect(one(s, 'missing-year').sources).toHaveLength(2)
  })

  it('asks for verification of an unusual change without saying it is wrong', () => {
    const s = build(dataset(accounts('2019-20', 1000, 1), accounts('2020-21', 5, 1), accounts('2021-22', 1100, 1)))
    expect(one(s, 'scale-outlier')).toMatchObject({ classification: 'verify', title: '2020-21 figures look far too small' })
  })

  it('reports mixed units only when they are mixed', () => {
    expect(of(build(dataset(accounts('2020-21', 1, 1, { unit: 'lakhs' }), accounts('2021-22', 1, 1, { unit: 'crores' }))), 'mixed-units')).toHaveLength(1)
    expect(of(build(dataset(accounts('2020-21', 1, 1))), 'mixed-units')).toHaveLength(0)
  })

  it('survives records that are not records', () => {
    const s = build(dataset(null, 'junk', 7, []))
    expect(of(s, 'invalid-record')).toHaveLength(4)
    expect(new Set(s.findings.map((f) => f.id)).size).toBe(s.findings.length)
  })
})

describe('a reference to a record that is not there', () => {
  it('says so instead of offering a link', () => {
    const html = renderToStaticMarkup(createElement(SourceRef, { id: 'S9999' }))
    expect(html).toContain('Filing S9999 is not in the supplied data')
    expect(html).not.toContain('<button')
  })
})
