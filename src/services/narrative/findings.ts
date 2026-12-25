/*
 * The engine's issues as findings a person can read. Every issue code has an entry, so a new one
 * cannot be silently dropped. Facts go in `found`; interpretation goes in `matters`.
 */
import type { Issue, IssueCode } from '../../data/models'
import type { FinancialSummary } from '../financial/summary'
import { toRupees } from '../normalization/money'
import type { Classification, Finding } from './types'
import { date, list, money, percent, plural } from './words'

const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)

/** Field names in the file, in plain words. */
const fieldWords: Record<string, string> = {
  financial_year: 'financial year', capital_inr: 'capital', raised_inr: 'amount raised', amount_inr: 'loan amount',
  revenue: 'revenue', profit: 'profit', unit: 'money unit', shareholders: 'number of shareholders', shares: 'number of shares',
  directors: 'list of directors', name: 'name', lender: 'lender',
}
const plain = (message: string) => Object.entries(fieldWords).reduce((text, [key, word]) => text.replace(new RegExp(`: ${key}\\b`), `: ${word}`), message)

type Entry = {
  classification: Classification
  main: boolean
  title: string
  matters: string
  handling: string
  confirm?: string
}

const recordProblem = { matters: 'Anything that depends on this value is missing or incomplete.', handling: 'Keeps the record and leaves the value empty. Nothing is filled in.', confirm: 'Check the original filing.' }

const catalogue: Record<IssueCode, Entry> = {
  'invalid-dataset': { classification: 'confirmed', main: true, title: 'The data file could not be read', matters: 'Nothing can be shown from it.', handling: 'Shows no figures.' },
  'invalid-record': { classification: 'confirmed', main: true, title: 'A record could not be read', matters: 'Whatever it reports is missing from the story.', handling: 'Lists it as written and uses nothing from it.', confirm: 'Check the original filing.' },
  'missing-field': { classification: 'missing', main: true, title: 'A record is missing a value', ...recordProblem },
  'invalid-field': { classification: 'confirmed', main: true, title: 'A record has a value that cannot be used', ...recordProblem },
  'unknown-form': { classification: 'confirmed', main: false, title: 'An unfamiliar type of filing', matters: 'The page does not know how to interpret it.', handling: 'Lists it as written and draws nothing from it.' },
  'unparsed-date': { classification: 'confirmed', main: true, title: 'A filing date cannot be read', matters: 'The filing cannot be placed in time.', handling: 'Shows the date as written and leaves the filing out of the timeline.', confirm: 'Check the filing date in the original record.' },
  'date-format': { classification: 'confirmed', main: false, title: 'One date is written differently', matters: 'Read the wrong way round, a date can move by months.', handling: 'Reads it as day, month, year, and shows it as written beside the record.' },
  'mixed-units': { classification: 'confirmed', main: false, title: 'Accounts use different money units', matters: 'The raw numbers cannot be compared with each other.', handling: 'Converts each to rupees using its own unit and keeps the filed number beside it.' },
  'repeated-filing': { classification: 'confirmed', main: false, title: 'One filing is listed more than once', matters: 'Counting it twice would distort the record.', handling: 'Counts it once and keeps both rows in the list.' },
  'conflicting-id': { classification: 'confirmed', main: true, title: 'Different records share one filing ID', matters: 'The ID alone does not say which record is meant.', handling: 'Keeps every record.', confirm: 'Check the filing reference in the original records.' },
  'possible-duplicate': { classification: 'verify', main: false, title: 'Two IDs have the same content', matters: 'They may be one filing recorded twice.', handling: 'Keeps both.', confirm: 'Check whether these are separate filings.' },
  'revised-accounts': { classification: 'confirmed', main: false, title: 'Accounts were revised', matters: 'The first figures are no longer the ones to quote.', handling: 'Uses the revised accounts and keeps the first version visible.' },
  'unmarked-multiple-accounts': { classification: 'verify', main: true, title: 'Two sets of accounts for one year', matters: 'Neither is marked as revised, so the right one is not certain.', handling: 'Uses the later one and says so.', confirm: 'Check which set replaces the other.' },
  'unresolved-accounts': { classification: 'confirmed', main: true, title: 'Accounts for one year disagree', matters: 'There is no figure to rely on for that year.', handling: 'Shows no figure and keeps every version.', confirm: 'Check which set is current.' },
  'missing-year': { classification: 'missing', main: true, title: 'No accounts', matters: 'Performance in that year is unknown, and growth cannot be worked out across it.', handling: 'Leaves a marked gap. It is never shown as zero.' },
  'scale-outlier': { classification: 'verify', main: true, title: 'Figures far out of line', matters: 'The trend depends heavily on whether this figure is right.', handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.' },
  'negative-revenue': { classification: 'verify', main: true, title: 'Revenue is filed as negative', matters: 'Revenue is not normally below zero.', handling: 'Shows it as filed and works out no margin or growth from it.', confirm: 'Check the original accounts.' },
  'zero-revenue': { classification: 'verify', main: false, title: 'Revenue is filed as zero', matters: 'No margin or growth can be worked out from zero.', handling: 'Shows it as filed.', confirm: 'Check the original accounts.' },
  'partial-first-year': { classification: 'verify', main: false, title: 'The first year was probably short', matters: 'Growth from that year is not like-for-like.', handling: 'Says so wherever growth from that year is shown.', confirm: 'Check the period the first accounts cover.' },
  'loan-order': { classification: 'verify', main: true, title: 'Loan repaid before it was registered', matters: 'It is not possible to say whether the company still owes this money.', handling: 'Shows both dates as filed and draws no conclusion.', confirm: 'Check the loan and repayment dates with the lender or the original filings.' },
  'unmatched-repayment': { classification: 'missing', main: false, title: 'A repayment with no matching loan', matters: 'The data does not show which borrowing was repaid.', handling: 'Shows the repayment on its own.' },
  'director-mismatch': { classification: 'confirmed', main: true, title: 'Director records disagree', matters: 'The list of current directors may be wrong.', handling: 'Keeps every record as filed.', confirm: 'Check the director filings.' },
  'missing-annual-return': { classification: 'missing', main: false, title: 'Few annual returns', matters: 'Shareholder numbers are unknown for the other years. This data may be a selection.', handling: 'Shows shareholders only for the years that have a return.' },
}

export function buildFindings(summary: FinancialSummary): Finding[] {
  const { years, filings } = summary
  const byRow = (row: number) => filings.find((f) => f.row === row)
  const usable = (year: (typeof years)[number]) => year.status === 'reported' && year.revenue !== null

  const describe = (issue: Issue): Finding => {
    const entry = catalogue[issue.code]
    const sources = [...new Set(issue.filings)]
    const finding: Finding = {
      id: `${issue.code}-${issue.rows.join('-') || issue.year || 'all'}`,
      classification: entry.classification,
      main: entry.main,
      title: entry.title,
      affects: issue.year ?? (sources.length ? list(sources) : issue.rows.length ? `Record ${list(issue.rows.map((row) => String(row + 1)))} in the file` : 'The whole file'),
      found: plain(issue.message),
      matters: entry.matters,
      handling: entry.handling,
      confirm: entry.confirm ?? null,
      sources,
      rows: issue.rows,
      year: issue.year ?? null,
    }

    if (issue.code === 'scale-outlier') {
      const index = years.findIndex((y) => y.year === issue.year)
      const year = years[index]!
      const before = years.slice(0, index).findLast(usable)
      const after = years.slice(index + 1).find(usable)
      const around = [before, after].filter((y) => !!y)
      const low = around[0]!.revenue! > year.revenue!
      const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
      // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
      const asCrores = year.source?.unit === 'lakhs' && low ? toRupees(Number(year.source.raw.revenue), 'crores') : null
      const fits = asCrores !== null && around.every((y) => asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3)
      finding.title = `${year.year} figures look far too ${low ? 'small' : 'large'}`
      finding.found = `Revenue is filed as ${money(year.revenue!)}, against ${list(around.map((y) => `${money(y.revenue!)} in ${y.year}`))}.`
      if (fall !== null) finding.matters = `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}. The data cannot show whether that happened or the figure is wrong.`
      finding.confirm = `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`
      finding.sources = [year, ...around].flatMap((y) => (y.source ? [y.source.id] : []))
    } else if (issue.code === 'loan-order') {
      const [repaid, ...registrations] = issue.rows.map((row) => byRow(row)!)
      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
      finding.affects = list(sources)
      finding.found = `The repayment of ${money(repaid!.amountInr!)} is dated ${date(repaid!.filedOn!)}, ${days(repaid!.filedOn!, registered)} days before a loan of the same amount from the same lender is registered on ${date(registered)}. These may be a wrong date or two separate loans.`
    } else if (issue.code === 'missing-year') {
      const index = years.findIndex((y) => y.year === issue.year)
      const around = [years.slice(0, index).findLast((y) => y.source), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
      finding.title = `No accounts for ${issue.year}`
      finding.found = `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`
      finding.confirm = `Check whether ${issue.year} accounts were filed. Their absence here does not prove they were not.`
      finding.sources = around.flatMap((y) => (y.source ? [y.source.id] : []))
    } else if (issue.code === 'revised-accounts') {
      finding.title = `${issue.year} accounts were revised`
    } else if (issue.code === 'missing-annual-return') {
      const held = summary.shareholders.map((s) => s.year)
      finding.affects = plural(summary.annualReturnGaps.length, 'year')
      finding.found = `${held.length ? `Annual returns appear for ${list(held)} only.` : 'No annual returns appear.'} None for ${list(summary.annualReturnGaps)}.`
      finding.sources = summary.shareholders.map((s) => s.filing)
    }
    return finding
  }

  const findings = summary.issues.map(describe)

  const accounts = filings.filter((f) => f.form === 'Accounts' && !summary.repeatOf.has(f.row))
  if (accounts.length) {
    findings.push({
      id: 'not-stated',
      classification: 'missing',
      main: false,
      title: 'Some things the filings do not say',
      affects: 'all accounts',
      found: 'The accounts records have no field saying whether profit is before or after tax, what revenue includes, or which months the financial year covers. A filing date is not the date something happened.',
      matters: 'Profit and revenue may not match figures defined another way.',
      handling: 'Says “Profit” and “Filed on”, and assumes April to March.',
      confirm: 'Check the full accounts.',
      sources: [...new Set(accounts.map((f) => f.id))],
      rows: [],
      year: null,
    })
  }

  // Main findings first; within each, problems with figures before problems with records.
  const rank = (f: Finding) => (f.main ? 0 : 10) + { verify: 0, missing: 1, confirmed: 2 }[f.classification]
  return findings.sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id))
}
