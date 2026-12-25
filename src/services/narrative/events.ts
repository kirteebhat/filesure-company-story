/* One timeline entry for each thing the filings record, placed in time. */
import type { Filing } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import type { YearRecord } from '../financial/years'
import { financialYearOf } from '../normalization/dates'
import type { StoryEvent } from './types'
import { capitalise, date, figures, inWords, list, money, plural } from './words'
import { statusOf, trusted, yearFacts, yearSentence, yearTitle } from './years'

const yearEnd = (year: string) => `${Number(year.slice(0, 4)) + 1}-03-31`
const filedPhrase = (filing: Filing) => (filing.filedOn ? `filed ${date(filing.filedOn)}` : 'filing date unreadable')
const filed = (filing: Filing) => capitalise(filedPhrase(filing))

function sameYearContext(years: readonly YearRecord[], year: string): string | null {
  const record = years.find((y) => y.year === year)
  if (!record) return null
  if (record.status === 'missing') return `There are no accounts for ${year} to set this against.`
  if (!trusted(record)) return null
  return `For ${year} as a whole, ${figures(record.revenue!, record.profit!)}. The filings do not link the two.`
}

export function buildEvents(summary: FinancialSummary): StoryEvent[] {
  const { years } = summary
  const facts = yearFacts(summary)
  const events: StoryEvent[] = []
  const distinct = summary.filings.filter((f) => !summary.repeatOf.has(f.row))
  const dated = distinct.filter((f): f is Filing & { filedOn: string } => !!f.filedOn)
  const loanConcerns = summary.issues.filter((i) => i.code === 'loan-order')

  /** An event that happens on the day its filing was made. */
  const onFiling = (filing: Filing & { filedOn: string }, rest: Pick<StoryEvent, 'category' | 'kind' | 'title' | 'what' | 'why'> & Partial<StoryEvent>) => {
    const year = financialYearOf(filing.filedOn)
    events.push({ key: `${rest.kind}-${filing.row}`, date: filing.filedOn, year, when: filed(filing), context: sameYearContext(years, year), sources: [filing.id], ...rest })
  }

  for (const filing of dated) {
    const amount = filing.amountInr === undefined ? null : money(filing.amountInr)
    if (filing.form === 'Incorporation') {
      const directors = filing.directors ?? []
      onFiling(filing, {
        category: 'milestone',
        kind: 'start',
        title: 'The company is registered',
        what: `${directors.length ? `It began with ${inWords(directors.length)} ${directors.length === 1 ? 'director' : 'directors'}, ${list(directors)}` : 'No directors are named'}${filing.capitalInr === undefined ? '.' : `, and capital of ${money(filing.capitalInr)}.`}`,
        why: 'This is the start of the company’s public record.',
        context: null,
      })
    } else if (filing.form === 'Share allotment') {
      const each = filing.shares && filing.raisedInr ? ` That is about ${money(Math.round(filing.raisedInr / filing.shares))} a share (calculated).` : ''
      onFiling(filing, {
        category: 'financial',
        kind: 'shares',
        title: filing.raisedInr === undefined ? 'New shares are issued' : `${money(filing.raisedInr)} raised by issuing shares`,
        what: `${filing.shares === undefined ? 'Shares' : `${filing.shares.toLocaleString('en-IN')} shares`} were issued.${each}`,
        why: 'Issuing shares brings in money without taking a loan. The data does not say who bought them or how the money was used.',
      })
    } else if (filing.form === 'Loan registered' || filing.form === 'Loan repaid') {
      const concern = loanConcerns.find((issue) => issue.rows.includes(filing.row))
      const repaid = filing.form === 'Loan repaid'
      onFiling(filing, {
        category: concern ? 'concern' : 'financial',
        kind: 'loan',
        status: concern ? 'check' : undefined,
        title: `${amount ? `A ${amount} loan` : 'A loan'} is ${repaid ? 'recorded as repaid' : 'registered'}`,
        what: `${repaid ? 'A repayment to' : 'A loan from'} ${filing.lender ?? 'an unnamed lender'}${amount ? ` of ${amount}.` : '. The amount is not stated.'}`,
        why: concern
          ? 'The repayment is dated before the registration. A date may be wrong, or these may be two different loans, so the data cannot show whether this money is still owed.'
          : repaid
            ? 'A repayment means the loan is recorded as paid back.'
            : 'A registered loan shows the company borrowed from this lender. The terms are not in the data.',
        sources: concern ? [...new Set([filing.id, ...concern.filings])] : [filing.id],
      })
    }
  }

  // Departures and appointments filed on the same day are one change to the board.
  const moves = dated.filter((f) => (f.form === 'Director left' || f.form === 'Director joined') && f.name)
  for (const day of [...new Set(moves.map((f) => f.filedOn))]) {
    const sameDay = moves.filter((f) => f.filedOn === day)
    const left = sameDay.filter((f) => f.form === 'Director left').map((f) => f.name!)
    const joined = sameDay.filter((f) => f.form === 'Director joined').map((f) => f.name!)
    const count = (names: string[]) => (names.length === 1 ? 'A director' : plural(names.length, 'director'))
    onFiling(sameDay[0]!, {
      category: 'corporate',
      kind: 'directors',
      title: left.length && joined.length ? 'The board changes' : left.length ? `${count(left)} leaves` : `${count(joined)} joins`,
      what: capitalise([left.length ? `${list(left)} left` : '', joined.length ? `${list(joined)} joined` : ''].filter(Boolean).join(' and ')) + '.',
      why: 'Directors run the company and answer for what it files.',
      sources: sameDay.map((f) => f.id),
    })
  }

  // One entry for the first shareholder count, and one for each change.
  let holders: StoryEvent | null = null
  let count: number | null = null
  for (const record of summary.shareholders) {
    if (record.count === count && holders) {
      holders.sources.push(record.filing)
      holders.what = `${plural(record.count, 'shareholder')}, unchanged up to the ${record.year} annual return.`
      continue
    }
    const filing = distinct.find((f) => f.id === record.filing && f.form === 'Annual return')!
    holders = {
      key: `shareholders-${filing.row}`,
      date: yearEnd(record.year),
      year: record.year,
      category: 'corporate',
      kind: 'shareholders',
      title: count === null ? `${plural(record.count, 'shareholder')} on record` : `Shareholders go from ${count} to ${record.count}`,
      when: `Annual return for ${record.year}, ${filedPhrase(filing)}`,
      what: `${plural(record.count, 'shareholder')} in the ${record.year} annual return.`,
      why: count === null ? 'Shareholders are the owners. The data does not show how much each one holds.' : 'Ownership is spread over a different number of people. The date of the change and each holding are not in the data.',
      context: null,
      sources: [record.filing],
    }
    count = record.count
    events.push(holders)
  }

  for (const year of years) {
    if (year.status === 'missing') {
      const around = [years.filter((y) => y.year < year.year && y.source).at(-1), years.find((y) => y.year > year.year && y.source)]
      events.push({
        key: `gap-${year.year}`,
        date: yearEnd(year.year),
        year: year.year,
        category: 'concern',
        kind: 'gap',
        status: 'missing',
        title: `No accounts for ${year.year}`,
        when: `Year ending March ${yearEnd(year.year).slice(0, 4)}`,
        what: 'The data has accounts before and after this year, but none for it.',
        why: 'Revenue and profit for the year are unknown. They are not zero.',
        context: null,
        sources: around.flatMap((y) => (y?.source ? [y.source.id] : [])),
      })
      continue
    }
    const source = year.source
    if (!source) continue
    const status = statusOf(year)
    const flagged = year.status === 'flagged'
    events.push({
      key: `results-${year.year}`,
      date: yearEnd(year.year),
      year: year.year,
      category: flagged ? 'concern' : year === facts.first || year === facts.firstProfit || (year === summary.latest && year.revenue === facts.highestRevenue) ? 'milestone' : 'financial',
      kind: 'results',
      status: status === 'asFiled' ? undefined : status,
      title: yearTitle(summary, year),
      when: `Year ending March ${yearEnd(year.year).slice(0, 4)}, ${filedPhrase(source)}`,
      what: year.revenue !== null && year.profit !== null ? `${capitalise(figures(year.revenue, year.profit))}.` : 'A figure is missing from this filing.',
      why: flagged
        ? 'If the figure is right, revenue fell steeply and then recovered. If the unit is wrong, it did not. Check before relying on it.'
        : year.loss
          ? 'A loss means costs were higher than revenue. The filings do not say why.'
          : 'Revenue shows how much business was done. Profit is what was left after costs.',
      context: yearSentence(summary, year),
      sources: [source.id],
    })
    if (year.revised && year.history.length) {
      const original = year.history[0]!
      const moved = (label: string, from: number | null, to: number | null) =>
        from === null || to === null || from === to ? null : `${label} ${to > from ? 'went up' : 'went down'} by ${money(Math.abs(to - from))}`
      const changes = [moved('revenue', original.revenueInr, year.revenue), moved('profit', original.profitInr, year.profit)].filter((c): c is string => !!c)
      events.push({
        key: `revision-${year.year}`,
        date: yearEnd(year.year),
        year: year.year,
        category: 'concern',
        kind: 'revision',
        status: 'revised',
        title: `${year.year} accounts were revised`,
        when: `${filed(source)}, after the first version`,
        what: changes.length ? `${capitalise(changes.join(' and '))}.` : 'The revenue and profit did not change.',
        why: 'The newer figures replace the earlier ones. The data gives no reason for the change.',
        context: null,
        sources: [source.id, ...year.history.map((f) => f.id)],
      })
    }
  }

  // Oldest first. Within a year's end: results, then its revision, then the annual return.
  const rank: Partial<Record<StoryEvent['kind'], number>> = { gap: 1, results: 1, revision: 2, shareholders: 3 }
  return events.sort((a, b) => a.date.localeCompare(b.date) || (rank[a.kind] ?? 0) - (rank[b.kind] ?? 0) || a.key.localeCompare(b.key))
}
