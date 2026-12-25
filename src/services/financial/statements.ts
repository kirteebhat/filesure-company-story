import type { Confidence, Filing, Issue } from '../../data/models'

export type Selection = {
  /** The accounts used for the year, or null when they cannot be chosen safely. */
  current: Filing | null
  /** Every other version, oldest first. Nothing is discarded. */
  superseded: Filing[]
  confidence: Confidence
  issues: Issue[]
}

const byDate = (a: Filing, b: Filing) => (a.filedOn ?? '').localeCompare(b.filedOn ?? '') || a.row - b.row
const sameFigures = (a: Filing, b: Filing) => a.revenueInr === b.revenueInr && a.profitInr === b.profitInr

/**
 * Chooses the accounts for one financial year.
 * 1. A filing marked "Revised" beats one that is not.
 * 2. Among equals, the later filing date wins.
 * 3. If the latest two share a date (or a date is unreadable) and their figures differ, choose none.
 */
export function selectStatement(year: string, accounts: readonly Filing[]): Selection {
  if (!accounts.length) return { current: null, superseded: [], confidence: 'confirmed', issues: [] }
  const ordered = [...accounts].sort(byDate)
  if (ordered.length === 1) return { current: ordered[0]!, superseded: [], confidence: 'high', issues: [] }

  const revised = ordered.filter((f) => f.revised)
  const pool = revised.length ? revised : ordered
  const latest = pool.at(-1)!
  const rows = ordered.map((f) => f.row)
  const filings = ordered.map((f) => f.id)

  const unresolved = pool.some(
    (other) => other !== latest && !sameFigures(other, latest) && (!other.filedOn || !latest.filedOn || other.filedOn === latest.filedOn),
  )
  if (unresolved) {
    return {
      current: null,
      superseded: ordered,
      confidence: 'low',
      issues: [{ code: 'unresolved-accounts', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `${year} has different accounts and no way to tell which is current. No figure is shown.`, rows, filings, year }],
    }
  }

  const issue: Issue = revised.length
    ? { code: 'revised-accounts', kind: 'confirmed', severity: 'medium', confidence: 'high', message: `${year} accounts were revised. ${latest.id} is used; earlier versions are kept.`, rows, filings, year }
    : { code: 'unmarked-multiple-accounts', kind: 'possible', severity: 'medium', confidence: 'low', message: `${year} has more than one set of accounts and none is marked as revised. The latest, ${latest.id}, is used.`, rows, filings, year }

  return { current: latest, superseded: ordered.filter((f) => f !== latest), confidence: revised.length ? 'high' : 'low', issues: [issue] }
}
