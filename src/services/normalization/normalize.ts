import { FORMS, type Filing, type Form, type Issue, type ValidRecord } from '../../data/models'
import { parseFiledDate } from './dates'
import { toRupees } from './money'

export function normalize(records: readonly ValidRecord[]): { filings: Filing[]; issues: Issue[] } {
  const issues: Issue[] = []
  const filings = records.map((record): Filing => {
    const { form, revenue, profit, unit, ...rest } = record
    const date = parseFiledDate(record.filed)
    const at = { rows: [record.row], filings: [record.id] }

    if (!date) {
      issues.push({ code: 'unparsed-date', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${record.id}: the filing date "${record.filed}" could not be read.`, ...at })
    } else if (date.format !== 'iso') {
      issues.push({ code: 'date-format', kind: 'note', severity: 'low', confidence: 'high', message: `${record.id}: date written "${record.filed}", read as day/month/year.`, ...at })
    }

    const convert = (value: number | undefined, label: string) => {
      if (value === undefined || !unit) return null
      const rupees = toRupees(value, unit)
      if (rupees === null) {
        issues.push({ code: 'invalid-field', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${record.id}: ${label} ${value} ${unit} is not a whole number of rupees.`, ...at })
      }
      return rupees
    }

    return {
      ...rest,
      unit,
      form: (FORMS as readonly string[]).includes(form) ? (form as Form) : null,
      formText: form,
      filedOn: date?.iso ?? null,
      dateFormat: date?.format ?? null,
      revenueInr: convert(revenue, 'revenue'),
      profitInr: convert(profit, 'profit'),
      revised: /\brevised\b/i.test(record.note ?? ''),
    }
  })

  const accounts = filings.filter((filing) => filing.form === 'Accounts' && filing.unit)
  const units = [...new Set(accounts.map((filing) => filing.unit!))]
  if (units.length > 1) {
    issues.push({ code: 'mixed-units', kind: 'note', severity: 'medium', confidence: 'confirmed', message: `Accounts are filed in ${units.join(', ')}. Each was converted using its own unit.`, rows: accounts.map((f) => f.row), filings: accounts.map((f) => f.id) })
  }
  return { filings, issues }
}
