import { UNITS, type Issue, type RejectedRecord, type Unit, type ValidRecord } from '../../data/models'

export type ValidationResult = {
  company: string | null
  note: string | null
  records: ValidRecord[]
  rejected: RejectedRecord[]
  issues: Issue[]
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)
const isWholeAmount = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0
const isTextList = (value: unknown): value is string[] => Array.isArray(value) && value.every(isText)

/** "2018-19": the second part must be the year after the first. */
export function isFinancialYear(value: unknown): value is string {
  const match = typeof value === 'string' && /^(\d{4})-(\d{2})$/.exec(value)
  return !!match && (Number(match[1]) + 1) % 100 === Number(match[2])
}

type Field = { source: string; target: keyof ValidRecord; accepts: (value: unknown) => boolean }
const field = (source: string, target: keyof ValidRecord, accepts: Field['accepts']): Field => ({ source, target, accepts })

/** Fields each form is expected to carry. */
const expected: Record<string, Field[]> = {
  Incorporation: [field('directors', 'directors', isTextList), field('capital_inr', 'capitalInr', isWholeAmount)],
  Accounts: [field('unit', 'unit', (v) => UNITS.includes(v as Unit)), field('revenue', 'revenue', isNumber), field('profit', 'profit', isNumber)],
  'Annual return': [field('shareholders', 'shareholders', isWholeAmount)],
  'Share allotment': [field('shares', 'shares', isWholeAmount), field('raised_inr', 'raisedInr', isWholeAmount)],
  'Loan registered': [field('lender', 'lender', isText), field('amount_inr', 'amountInr', isWholeAmount)],
  'Loan repaid': [field('lender', 'lender', isText), field('amount_inr', 'amountInr', isWholeAmount)],
  'Director left': [field('name', 'name', isText)],
  'Director joined': [field('name', 'name', isText)],
}
const needsFinancialYear = new Set(['Accounts', 'Annual return'])

export function validateDataset(input: unknown): ValidationResult {
  const result: ValidationResult = { company: null, note: null, records: [], rejected: [], issues: [] }
  const problem = (code: Issue['code'], message: string, rows: number[] = [], filings: string[] = []) =>
    result.issues.push({ code, kind: 'confirmed', severity: 'high', confidence: 'confirmed', message, rows, filings })

  if (!isObject(input) || !Array.isArray(input.filings)) {
    problem('invalid-dataset', 'The file has no list of filings.')
    return result
  }
  result.company = isText(input.company) ? input.company : null
  result.note = isText(input.note) ? input.note : null

  input.filings.forEach((raw: unknown, row) => {
    if (!isObject(raw) || !isText(raw.id) || !isText(raw.form) || !isText(raw.filed)) {
      result.rejected.push({ row, raw, reason: 'A record needs an id, a form and a filing date.' })
      problem('invalid-record', `Record ${row + 1} could not be read.`, [row])
      return
    }
    const { id, form, filed } = raw as { id: string; form: string; filed: string }
    const record: ValidRecord = { row, id, form, filed, financialYear: null, raw }
    const fields = expected[form]
    if (!fields) problem('unknown-form', `${id} has a filing type this page does not know: ${form}.`, [row], [id])

    if (isFinancialYear(raw.financial_year)) record.financialYear = raw.financial_year
    else if (raw.financial_year != null) problem('invalid-field', `${id}: financial_year is not in the form 2018-19.`, [row], [id])
    else if (needsFinancialYear.has(form)) problem('missing-field', `${id}: financial_year is missing.`, [row], [id])

    for (const { source, target, accepts } of fields ?? []) {
      const value = raw[source]
      if (value === undefined || value === null) problem('missing-field', `${id}: ${source} is missing.`, [row], [id])
      else if (!accepts(value)) problem('invalid-field', `${id}: ${source} cannot be used (${JSON.stringify(value)}).`, [row], [id])
      else Object.assign(record, { [target]: Array.isArray(value) ? [...value] : value })
    }
    if (isText(raw.note)) record.note = raw.note
    result.records.push(record)
  })
  return result
}

/** Parses file text. Bad JSON is reported, not thrown. */
export function parseDataset(text: string): ValidationResult {
  try {
    return validateDataset(JSON.parse(text))
  } catch {
    return validateDataset(null)
  }
}
