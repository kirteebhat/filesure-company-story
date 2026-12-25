import { describe, expect, it } from 'vitest'
import { repeatedNote, rowsFor, toFilingRows } from '../../src/data/filings'
import { buildFinancialSummary } from '../../src/services/financial/summary'
import { buildStory } from '../../src/services/narrative/story'
import { accounts, dataset, filing } from './builders'

describe('R1: the filings list survives damaged records', () => {
  it('keeps every record, showing an unreadable date as it was written', () => {
    const rows = toFilingRows([{ id: 'A', form: 'Accounts', filed: '31/02/2019' }, { id: 'B', form: 'Accounts' }, null, 'junk', { id: 'C', form: 'Accounts', filed: '29/10/2019' }])
    expect(rows.map((r) => [r.id, r.filedLabel, r.filedOn])).toEqual([
      ['A', '31/02/2019', ''],
      ['B', 'date not given', ''],
      ['No ID', 'date not given', ''],
      ['No ID', 'date not given', ''],
      ['C', '29 Oct 2019', '2019-10-29'],
    ])
    expect(rows[2]!.raw).toEqual({ record: null })
  })

  it('copes with no list at all', () => {
    expect(toFilingRows(undefined)).toEqual([])
  })
})

describe('R2: a repeated ID is only called the same when it is', () => {
  const note = (...filings: unknown[]) => {
    const summary = buildFinancialSummary(dataset(...filings))
    return repeatedNote(toFilingRows(filings), summary.repeatOf)
  }
  const one = accounts('2020-21', 100, 10)

  it('says so for identical rows', () => {
    expect(note(one, { ...one })).toBe('This ID appears 2 times in the data, with the same content.')
  })
  it('does not for rows that differ', () => {
    expect(note(one, { ...one, revenue: 200 })).toContain('not all the same')
  })
  it('does not when one of them could not be read', () => {
    expect(note(one, { id: one.id })).toContain('not all the same')
  })
  it('says nothing for a single row, or for the real repeat says it matches', () => {
    expect(note(one)).toBeNull()
    expect(repeatedNote(rowsFor('S1081'))).toContain('with the same content')
  })
})

describe('R4: loans with missing details', () => {
  const build = (...filings: unknown[]) => buildStory(buildFinancialSummary(dataset(...filings)))
  const loans = (repaid: Record<string, unknown>, registered: Record<string, unknown>) => [
    filing('Loan repaid', '2019-06-30', { lender: 'Bank', amount_inr: 500, ...repaid }),
    filing('Loan registered', '2020-01-20', { lender: 'Bank', amount_inr: 500, ...registered }),
  ]
  const loanFindings = (s: ReturnType<typeof build>) => s.findings.filter((f) => f.id.startsWith('loan-order')).map((f) => f.title)
  const entries = (s: ReturnType<typeof build>) => s.chapters.flatMap((c) => c.events)

  it('words a missing amount and claims no match', () => {
    const story = build(...loans({ amount_inr: undefined }, { amount_inr: undefined }))
    expect(loanFindings(story)).toEqual([])
    expect(entries(story).map((e) => e.title)).toEqual(['A loan is recorded as repaid', 'A loan is registered'])
    expect(entries(story)[0]!.what).toBe('A repayment to Bank. The amount is not stated.')
  })

  it('does not judge the order when a date cannot be read', () => {
    expect(loanFindings(build(...loans({}, { filed: 'abc' })))).toEqual([])
    expect(loanFindings(build(...loans({ filed: 'abc' }, {})))).toEqual([])
  })

  it('still reports the order when everything is known', () => {
    expect(loanFindings(build(...loans({}, {})))).toEqual(['Loan repaid before it was registered'])
  })
})
