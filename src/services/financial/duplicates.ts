import type { Filing, Issue } from '../../data/models'

/** Everything a filing says, after normalization. Two records with the same key say the same thing. */
function contentKey(filing: Filing): string {
  return JSON.stringify([
    filing.formText, filing.financialYear, filing.filedOn ?? filing.filed, filing.revenueInr, filing.profitInr, filing.revised,
    filing.directors, filing.name, filing.lender, filing.amountInr, filing.capitalInr, filing.raisedInr, filing.shares, filing.shareholders,
  ])
}

export type Duplicates = {
  /** One record per distinct filing, in source order. */
  distinct: Filing[]
  /** Row of a repeat -> row of the record that stands for it. Repeats stay in the source list. */
  repeatOf: Map<number, number>
  issues: Issue[]
}

/** Only an identical ID and identical content counts as a repeat. Anything less is kept and reported. */
export function findDuplicates(filings: readonly Filing[]): Duplicates {
  const repeatOf = new Map<number, number>()
  const issues: Issue[] = []
  const groupBy = (key: (filing: Filing) => string) => {
    const groups = new Map<string, Filing[]>()
    for (const filing of filings) groups.set(key(filing), [...(groups.get(key(filing)) ?? []), filing])
    return [...groups.values()].filter((group) => group.length > 1)
  }

  for (const group of groupBy((f) => `${f.id}|${contentKey(f)}`)) {
    // Prefer the record written in the standard date format.
    const kept = group.find((f) => f.dateFormat === 'iso') ?? group[0]!
    for (const filing of group) if (filing !== kept) repeatOf.set(filing.row, kept.row)
    issues.push({ code: 'repeated-filing', kind: 'confirmed', severity: 'medium', confidence: 'confirmed', message: `${kept.id} is listed ${group.length} times with the same content. It is counted once.`, rows: group.map((f) => f.row), filings: [kept.id] })
  }

  for (const group of groupBy((f) => f.id)) {
    if (new Set(group.map(contentKey)).size > 1) {
      issues.push({ code: 'conflicting-id', kind: 'confirmed', severity: 'high', confidence: 'confirmed', message: `The ID ${group[0]!.id} is used for records that say different things. All are kept.`, rows: group.map((f) => f.row), filings: [group[0]!.id] })
    }
  }

  for (const group of groupBy(contentKey)) {
    if (new Set(group.map((f) => f.id)).size > 1) {
      issues.push({ code: 'possible-duplicate', kind: 'possible', severity: 'low', confidence: 'medium', message: `${group.map((f) => f.id).join(' and ')} have the same content under different IDs. Both are kept.`, rows: group.map((f) => f.row), filings: group.map((f) => f.id) })
    }
  }

  return { distinct: filings.filter((filing) => !repeatOf.has(filing.row)), repeatOf, issues }
}
