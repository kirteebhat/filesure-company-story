import { describe, expect, it } from 'vitest'
import { parseDataset, validateDataset, isFinancialYear } from '../../src/services/validation/validate'
import { parseFiledDate, financialYearOf, yearRange } from '../../src/services/normalization/dates'
import { toRupees } from '../../src/services/normalization/money'
import { normalize } from '../../src/services/normalization/normalize'
import { accounts, dataset, filing } from './builders'

describe('money', () => {
  it.each([
    [1840000, 'rupees', 1_840_000],
    [96.4, 'lakhs', 9_640_000],
    [0.77, 'lakhs', 77_000],
    [-22.6, 'lakhs', -2_260_000],
    [6.38, 'crores', 63_800_000],
    [0, 'crores', 0],
    [-0, 'lakhs', 0],
  ] as const)('%s %s is %i rupees', (value, unit, rupees) => {
    expect(toRupees(value, unit)).toBe(rupees)
  })

  it('returns null rather than rounding or overflowing', () => {
    expect(toRupees(1.5, 'rupees')).toBeNull()
    expect(toRupees(1.000001, 'lakhs')).toBeNull()
    expect(toRupees(1e12, 'crores')).toBeNull()
    expect(toRupees(Number.NaN, 'rupees')).toBeNull()
    expect(toRupees(1e-9, 'crores')).toBeNull()
  })
})

describe('dates', () => {
  it('reads both supported formats', () => {
    expect(parseFiledDate('2019-10-29')).toEqual({ iso: '2019-10-29', format: 'iso' })
    expect(parseFiledDate('29/10/2019')).toEqual({ iso: '2019-10-29', format: 'day-month-year' })
    expect(parseFiledDate('03/04/2020')?.iso).toBe('2020-04-03')
  })
  it.each(['31/02/2020', '2020-13-01', '10-29-2019', '29.10.2019', 'soon', ''])('refuses %j', (text) => {
    expect(parseFiledDate(text)).toBeNull()
  })
  it('uses April to March years', () => {
    expect(financialYearOf('2020-03-31')).toBe('2019-20')
    expect(financialYearOf('2020-04-01')).toBe('2020-21')
    expect(yearRange(['2021-22', '2018-19'])).toEqual(['2018-19', '2019-20', '2020-21', '2021-22'])
    expect(yearRange([])).toEqual([])
    expect(isFinancialYear('1999-00')).toBe(true)
    expect(isFinancialYear('2018-20')).toBe(false)
  })
})

describe('validation', () => {
  it('reports unreadable files without throwing', () => {
    for (const input of ['{ not json', '[]', '{"filings": 3}']) {
      expect(parseDataset(input).issues[0]?.code).toBe('invalid-dataset')
    }
    expect(validateDataset(null).records).toEqual([])
  })

  it('sets aside a record with no id, form or date, and keeps the rest', () => {
    const result = validateDataset(dataset({ form: 'Accounts' }, 7, accounts('2020-21', 1, 1)))
    expect(result.records).toHaveLength(1)
    expect(result.rejected.map((r) => r.row)).toEqual([0, 1])
    expect(result.issues.filter((i) => i.code === 'invalid-record')).toHaveLength(2)
  })

  it('leaves bad or missing values empty, never zero, and says why', () => {
    const result = validateDataset(dataset(accounts('2020-21', '100', null, { unit: 'millions' })))
    const [record] = result.records
    expect([record!.revenue, record!.profit, record!.unit]).toEqual([undefined, undefined, undefined])
    expect(result.issues.map((i) => i.code).sort()).toEqual(['invalid-field', 'invalid-field', 'missing-field'])
  })

  it('reports unknown forms and bad years', () => {
    const result = validateDataset(dataset(filing('Merger', '2020-01-01'), accounts('2020-21', 1, 1, { financial_year: '2020' })))
    expect(result.issues.map((i) => i.code)).toEqual(['unknown-form', 'invalid-field'])
  })

  it('does not change the input', () => {
    const input = dataset(accounts('2020-21', 1, 1), filing('Incorporation', '2020-05-01', { directors: ['A'], capital_inr: 1 }))
    const before = structuredClone(input)
    normalize(validateDataset(input).records)
    expect(input).toEqual(before)
  })
})

describe('normalization', () => {
  it('reports a value that is not a whole number of rupees instead of rounding it', () => {
    const { filings, issues } = normalize(validateDataset(dataset(accounts('2020-21', 10.5, 1))).records)
    expect([filings[0]!.revenueInr, filings[0]!.profitInr]).toEqual([null, 1])
    expect(issues.map((i) => i.code)).toEqual(['invalid-field'])
  })

  it('marks revisions, date formats and unreadable dates', () => {
    const { filings, issues } = normalize(validateDataset(dataset(accounts('2020-21', 1, 1, { note: 'Revised', filed: '29/10/2021' }), accounts('2021-22', 1, 1, { filed: 'later' }))).records)
    expect(filings.map((f) => [f.revised, f.filedOn])).toEqual([[true, '2021-10-29'], [false, null]])
    expect(issues.map((i) => i.code)).toEqual(['date-format', 'unparsed-date'])
  })
})
