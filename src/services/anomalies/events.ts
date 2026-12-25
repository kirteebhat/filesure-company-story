/* Consistency checks on the non-financial filings. */
import type { Filing, Issue } from '../../data/models'

const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row

/** A repayment should not be dated before every matching registration (same lender and amount). */
export function checkLoans(filings: readonly Filing[]): Issue[] {
  // Two unknowns are not a match.
  const known = (f: Filing) => !!f.lender && f.amountInr !== undefined
  const same = (a: Filing, b: Filing) => a.lender === b.lender && a.amountInr === b.amountInr
  const registrations = filings.filter((f) => f.form === 'Loan registered')
  return filings
    .filter((f) => f.form === 'Loan repaid')
    .flatMap((repaid): Issue[] => {
      const gap = (message: string): Issue[] => [{ code: 'unmatched-repayment', kind: 'gap', severity: 'low', confidence: 'confirmed', message, rows: [repaid.row], filings: [repaid.id] }]
      if (!known(repaid)) return gap(`${repaid.id} repays a loan but its lender or amount is missing, so it cannot be matched to a registration.`)
      const matches = registrations.filter((r) => same(r, repaid))
      if (!matches.length) {
        return gap(`${repaid.id} repays a loan with no matching registration in the data.`)
      }
      // The order can only be judged when every date involved can be read.
      if (!repaid.filedOn || matches.some((r) => !r.filedOn || r.filedOn <= repaid.filedOn!)) return []
      const first = [...matches].sort(byDate)[0]!
      // The order is a fact of the data; what caused it is not known.
      return [{ code: 'loan-order', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${repaid.id} records a repayment dated before the loan was registered in ${first.id}. The cause is unknown: a date may be wrong, or these may be two loans.`, rows: [repaid.row, ...matches.map((r) => r.row)], filings: [repaid.id, ...matches.map((r) => r.id)] }]
    })
}

export type Board = { directors: string[]; issues: Issue[] }

/** Replays appointments and departures in date order, departures first on the same day. */
export function reconstructBoard(filings: readonly Filing[]): Board {
  const events = filings
    .filter((f) => f.form === 'Incorporation' || f.form === 'Director left' || f.form === 'Director joined')
    .sort((a, b) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || Number(a.form === 'Director joined') - Number(b.form === 'Director joined') || a.row - b.row)
  const directors = new Set<string>()
  const issues: Issue[] = []
  for (const event of events) {
    if (event.form === 'Incorporation') event.directors?.forEach((name) => directors.add(name))
    else if (event.name) {
      const joining = event.form === 'Director joined'
      if (joining === directors.has(event.name)) {
        issues.push({ code: 'director-mismatch', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${event.id}: ${event.name} ${joining ? 'joins but is already a director' : 'leaves but was not listed as a director'}.`, rows: [event.row], filings: [event.id] })
      }
      if (joining) directors.add(event.name)
      else directors.delete(event.name)
    }
  }
  return { directors: [...directors], issues }
}
