/* The whole page's words, built from the financial summary. Deterministic: no AI, no randomness. */
import type { FinancialSummary } from '../financial/summary'
import { buildChapters } from './chapters'
import { buildChartStory } from './charts'
import { buildEvents } from './events'
import { buildFindings } from './findings'
import { buildFilingDetails } from './trace'
import type { MapRow, Story } from './types'
import { capitalise, inWords, list, money, monthYear, percent, plural, result } from './words'
import { statusOf, trusted, yearViews } from './years'

export function buildStory(summary: FinancialSummary): Story {
  const years = yearViews(summary)
  const events = buildEvents(summary)
  const findings = buildFindings(summary)
  const good = summary.years.filter(trusted)
  const [first, latest] = [good[0], summary.latest]
  const { comparison, lossYears, profitYears, reportedYears, missingYears, flaggedYears } = summary
  const main = findings.filter((f) => f.main)
  // The same count as the "Needs verification" group, so the opening and the findings agree.
  const toVerify = findings.filter((f) => f.classification === 'verify').length
  const confirmed = main.filter((f) => f.classification === 'confirmed').length
  // Missing years are counted separately below.
  const missingValues = main.filter((f) => f.classification === 'missing' && !f.id.startsWith('missing-year')).length

  const span = comparison ? (comparison.years === 1 ? 'in a year' : `over ${inWords(comparison.years)} years`) : ''
  const skippedFlagged = comparison?.skipped.filter((y) => flaggedYears.includes(y)) ?? []
  const direction = comparison
    ? `Revenue ${comparison.change >= 0 ? 'up' : 'down'} ${percent(comparison.change)} ${span}, from ${money(summary.years.find((y) => y.year === comparison.from)!.revenue!)} in ${comparison.from}.${skippedFlagged.length ? ' The year between needs verification.' : ''}`
    : null

  const profitRecord = reportedYears.length
    ? `Profit in ${profitYears.length} of ${reportedYears.length} reported years.${lossYears.length ? ` Losses in ${list(lossYears)}.` : ' No losses.'}`
    : 'No year has both revenue and profit.'

  const recordParts = [
    toVerify ? `${plural(toVerify, 'thing')} ${toVerify === 1 ? 'needs' : 'need'} verification` : '',
    confirmed ? `${plural(confirmed, 'confirmed problem')} in the records` : '',
    missingValues ? `${plural(missingValues, 'value')} ${missingValues === 1 ? 'is' : 'are'} missing` : '',
    missingYears.length ? `${plural(missingYears.length, 'year')} of accounts ${missingYears.length === 1 ? 'is' : 'are'} missing` : '',
  ].filter(Boolean)
  const records = recordParts.length ? `${list(recordParts)}.` : 'No gaps or conflicts were found.'

  const opening: string[] = []
  if (summary.incorporatedOn) opening.push(`${summary.company ?? 'The company'} was registered in ${monthYear(summary.incorporatedOn)}.`)
  if (first && latest && first !== latest) {
    opening.push(`In ${first.year}, its first year of accounts, it ${result(first.profit!)} on ${money(first.revenue!)} of revenue. By ${latest.year} revenue was ${money(latest.revenue!)} and it ${result(latest.profit!)}.`)
  }
  const bumps = [
    lossYears.filter((y) => y !== first?.year).length ? `a loss in ${list(lossYears.filter((y) => y !== first?.year))}` : '',
    missingYears.length ? `no accounts for ${list(missingYears)}` : '',
    flaggedYears.length ? `${list(flaggedYears)} figures that need verification` : '',
  ].filter(Boolean)
  if (bumps.length) opening.push(`The way there was not straight: ${list(bumps)}.`)

  const cite = (...names: Array<string | undefined>) => names.flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? [])
  const facts: Array<{ text: string; sources: string[] }> = []
  if (first && latest && first !== latest) {
    facts.push({
      text: `Revenue was ${money(latest.revenue!)} in ${latest.year}, against ${money(first.revenue!)} in ${first.year}${first.partial ? ', its first year, which was probably shorter than 12 months' : ''}.`,
      sources: cite(first.year, latest.year),
    })
  }
  facts.push({ text: profitRecord, sources: cite(...reportedYears) })
  if (latest?.margin.ratio != null && latest.margin.ratio > 0) facts.push({ text: `In ${latest.year}, about ₹${Math.round(latest.margin.ratio * 100)} of every ₹100 of revenue was profit.`, sources: cite(latest.year) })

  const reading: string[] = []
  if (first && latest && first !== latest) {
    const bigger = latest.revenue! > first.revenue!
    reading.push(`On these filings the company does ${bigger ? 'much more' : 'less'} business than when it started${latest.profit! > 0 ? ' and was profitable in its latest year' : ' and lost money in its latest year'}.`)
  }
  reading.push('The filings do not say why revenue or profit changed.')

  const recordMap: MapRow[] = [
    {
      label: 'Accounts',
      cells: summary.years.map((y) => {
        const status = statusOf(y)
        return { year: y.year, filing: y.source?.id, state: status === 'missing' ? 'absent' : status === 'asFiled' ? 'filed' : status }
      }),
    },
    {
      label: 'Annual return',
      cells: summary.years.map((y) => {
        const filing = summary.shareholders.find((s) => s.year === y.year)?.filing
        return { year: y.year, filing, state: filing ? 'filed' : 'absent' }
      }),
    },
  ]

  // Later entries win, so the most important note for a row is set last.
  const filingNotes = new Map<number, string>()
  for (const year of summary.years) {
    for (const old of year.history) filingNotes.set(old.row, `Replaced by ${year.source?.id ?? 'no filing'}`)
    if (year.source && year.revised) filingNotes.set(year.source.row, 'Revised accounts')
    if (year.source && year.status === 'flagged') filingNotes.set(year.source.row, 'Needs verification')
  }
  for (const issue of summary.issues) {
    if (issue.code === 'repeated-filing') for (const row of issue.rows) filingNotes.set(row, 'Listed twice')
    if (issue.code === 'loan-order') for (const row of issue.rows) filingNotes.set(row, 'Date needs verification')
  }

  const moneyIntro = [
    'Choose a year to see what was filed.',
    missingYears.length ? `${list(missingYears)} ${missingYears.length === 1 ? 'has' : 'have'} no accounts.` : '',
    flaggedYears.length ? `${list(flaggedYears)} ${flaggedYears.length === 1 ? 'needs' : 'need'} verification.` : '',
  ].filter(Boolean).join(' ')

  return {
    years,
    charts: buildChartStory(summary, years),
    latest: years.find((y) => y.year === latest?.year) ?? null,
    headline: {
      incorporated: summary.incorporatedOn,
      marginPerHundred: latest?.margin.ratio != null ? Math.round(latest.margin.ratio * 100) : null,
      direction,
      directionSources: comparison ? [comparison.from, comparison.to].flatMap((name) => summary.years.find((y) => y.year === name)?.source?.id ?? []) : [],
      rising: (comparison?.change ?? 0) >= 0,
      profitRecord,
      records,
      moneyIntro,
    },
    opening,
    openingSources: cite(first?.year, latest?.year),
    chapters: buildChapters(summary, events),
    findings,
    filingDetails: buildFilingDetails(summary, findings, events),
    recordMap,
    filingNotes,
    closing: { facts, reading, checkFirst: main.map((f) => capitalise(f.title)) },
  }
}
