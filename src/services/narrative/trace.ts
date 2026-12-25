/* For each row of the file: what was worked out from it, what it relates to, and where it is used. */
import type { Filing } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import type { FilingDetail, Finding, StoryEvent } from './types'
import { formatInrExact } from '../../lib/format'
import { date } from './words'

function converted(filing: Filing): FilingDetail['converted'] {
  const rows: FilingDetail['converted'] = []
  if (filing.filedOn) rows.push({ label: 'Filing date read as', value: date(filing.filedOn) })
  if (filing.revenueInr !== null) rows.push({ label: 'Revenue in rupees', value: formatInrExact(filing.revenueInr) })
  if (filing.profitInr !== null) rows.push({ label: 'Profit in rupees', value: formatInrExact(filing.profitInr) })
  return rows
}

export function buildFilingDetails(summary: FinancialSummary, findings: readonly Finding[], events: readonly StoryEvent[]): Map<number, FilingDetail> {
  const details = new Map<number, FilingDetail>(
    summary.filings.map((filing) => [filing.row, { converted: converted(filing), relations: [], findings: [], usedIn: [] }]),
  )
  const relate = (row: number, text: string, other: number | null = null) => details.get(row)?.relations.push({ text, row: other })

  for (const [repeat, kept] of summary.repeatOf) {
    const id = summary.filings.find((f) => f.row === kept)!.id
    relate(repeat, `Repeats another ${id} record. The other one is counted.`, kept)
    relate(kept, `Also listed again as ${id}. Counted once.`, repeat)
  }

  for (const year of summary.years) {
    const used = year.source
    if (used) {
      details.get(used.row)?.usedIn.push({ label: `Revenue and profit for ${year.year}`, href: '#money', year: year.year })
      // The repeat of a used record points to the same figures.
      for (const [repeat, kept] of summary.repeatOf) if (kept === used.row) details.get(repeat)?.usedIn.push({ label: `Revenue and profit for ${year.year}`, href: '#money', year: year.year })
    }
    for (const old of year.history) {
      relate(old.row, used ? `Replaced by ${used.id}. Its figures are not the ones used.` : 'One of several versions. None is used.', used?.row ?? null)
      if (used) relate(used.row, `${used.revised ? 'Revised version. Replaces' : 'Used instead of'} ${old.id}.`, old.row)
    }
  }

  for (const finding of findings) {
    for (const row of finding.rows) details.get(row)?.findings.push({ id: finding.id, title: finding.title, classification: finding.classification })
  }

  for (const event of events) {
    for (const filing of summary.filings.filter((f) => event.sources.includes(f.id))) {
      details.get(filing.row)?.usedIn.push({ label: `Timeline: ${event.title}`, href: `#event-${event.key}` })
    }
  }
  return details
}
