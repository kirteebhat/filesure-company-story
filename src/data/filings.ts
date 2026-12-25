/*
 * Every record exactly as filed, for the evidence views. It does not rely on validation having
 * passed: a damaged record must still be listed, with what it does say.
 */
import raw from '../../data/raw/filings.json'
import { formatDate, formatInrExact } from '../lib/format'
import { parseFiledDate } from '../services/normalization/dates'
import { toRupees } from '../services/normalization/money'
import { UNITS, type Unit } from './models'
import { financialSummary } from './dataset'

export type FilingRow = {
  /** Position in the file: the only unique key, because an ID repeats. */
  index: number
  id: string
  form: string
  /** ISO date for sorting, or '' when the filed date cannot be read. */
  filedOn: string
  /** The date to show: formatted, or the text as filed. */
  filedLabel: string
  financialYear: string | null
  raw: Readonly<Record<string, unknown>>
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown) => (typeof value === 'string' && value.trim() !== '' ? value : null)

export function toFilingRows(records: unknown): FilingRow[] {
  if (!Array.isArray(records)) return []
  return records.map((entry: unknown, index) => {
    const record = isObject(entry) ? entry : { record: entry }
    const filed = text(record.filed)
    const date = filed ? parseFiledDate(filed) : null
    return {
      index,
      id: text(record.id) ?? 'No ID',
      form: text(record.form) ?? 'Unknown form',
      filedOn: date?.iso ?? '',
      filedLabel: date ? formatDate(date.iso) : (filed ?? 'date not given'),
      financialYear: text(record.financial_year),
      raw: record,
    }
  })
}

export const filingRows = toFilingRows(raw.filings)

export const companyName = raw.company
export const fictionalNote = raw.note

export const rowsFor = (id: string) => filingRows.filter((row) => row.id === id)

/** What to say when one ID covers several rows. "Same" only if the duplicate check found them identical. */
export function repeatedNote(rows: readonly FilingRow[], repeatOf: ReadonlyMap<number, number> = financialSummary.repeatOf): string | null {
  if (rows.length < 2) return null
  const distinct = rows.filter((row) => !repeatOf.has(row.index)).length
  const count = `This ID appears ${rows.length} times in the data`
  return distinct === 1 ? `${count}, with the same content.` : `${count}, and the records are not all the same. Compare them below.`
}

const isUnit = (unit: unknown): unit is Unit => UNITS.includes(unit as Unit)

/** Filed values restated in exact rupees, shown beside the originals. */
export function inRupees({ raw: filing }: FilingRow): string | null {
  const { revenue, profit, unit } = filing
  if (typeof revenue !== 'number' || typeof profit !== 'number' || !isUnit(unit)) return null
  const [a, b] = [toRupees(revenue, unit), toRupees(profit, unit)]
  return a === null || b === null ? null : `Revenue ${formatInrExact(a)}, profit ${formatInrExact(b)}`
}
