/* The engine's findings in plain language. */
import { toRupees } from '../normalization/money'
import type { FinancialSummary } from '../financial/summary'
import type { Issue, Note } from './types'
import { date, list, money, percent } from './words'

const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5)

export function buildIssues(summary: FinancialSummary): { issues: Issue[]; notes: Note[] } {
  const issues: Issue[] = []
  const notes: Note[] = []
  const { years, filings } = summary
  const byRow = (row: number) => filings.find((f) => f.row === row)!

  for (const year of years.filter((y) => y.status === 'flagged')) {
    const index = years.indexOf(year)
    const before = years.slice(0, index).filter((y) => y.status === 'reported' && y.revenue !== null).at(-1)
    const after = years.slice(index + 1).find((y) => y.status === 'reported' && y.revenue !== null)
    const low = (before ?? after)!.revenue! > year.revenue!
    const fall = before?.revenue ? year.revenue! / before.revenue - 1 : null
    // A lakh written where crore was meant is out by exactly 100. Mention it only if that would fit.
    const asCrores = year.source?.unit === 'lakhs' && low && year.source.raw.revenue !== undefined ? toRupees(Number(year.source.raw.revenue), 'crores') : null
    const fits = asCrores !== null && [before, after].every((y) => !y || (asCrores < y.revenue! * 3 && asCrores > y.revenue! / 3))
    const around = [before && `${money(before.revenue!)} in ${before.year}`, after && `${money(after.revenue!)} in ${after.year}`].filter((s): s is string => !!s)

    issues.push({
      id: `scale-${year.year}`,
      title: `${year.year} figures look far too ${low ? 'small' : 'large'}`,
      status: 'check',
      see: `Revenue is filed as ${money(year.revenue!)}, against ${list(around)}.`,
      matters: fall === null ? 'The trend depends heavily on whether this figure is right.' : `Taken at face value, revenue ${fall < 0 ? 'fell' : 'rose'} ${percent(fall)} in one year${after ? ' and then swung back' : ''}.`,
      handling: 'Shows the figure as filed, marks it, and gives no one-year growth into or out of this year.',
      confirm: `Check the unit in the original ${year.year} accounts.${fits ? ` The unit could be crores, which would mean ${money(asCrores!)}, but the data does not prove it.` : ''}`,
      sources: [year.source, before?.source, after?.source].flatMap((f) => (f ? [f.id] : [])),
    })
  }

  for (const found of summary.issues) {
    const sources = [...new Set(found.filings)]
    if (found.code === 'loan-order') {
      const [repaid, ...registrations] = found.rows.map(byRow)
      const registered = registrations.map((f) => f.filedOn!).sort()[0]!
      issues.push({
        id: `loan-order-${repaid!.row}`,
        title: 'Loan repaid before it was registered',
        status: 'check',
        see: `The repayment of ${money(repaid!.amountInr!)} is dated ${days(repaid!.filedOn!, registered)} days before the registration of a loan of the same amount from the same lender.`,
        matters: 'It is not possible to say whether the company still owes this money.',
        handling: `Shows both dates as filed (${date(repaid!.filedOn!)} and ${date(registered)}) and draws no conclusion.`,
        confirm: 'Check the loan and repayment dates with the lender or the original filings.',
        sources,
      })
    } else if (['unresolved-accounts', 'conflicting-id', 'unmarked-multiple-accounts', 'director-mismatch', 'negative-revenue'].includes(found.code)) {
      issues.push({ id: `${found.code}-${found.rows.join('-')}`, title: 'Records disagree', status: 'check', see: found.message, matters: 'Figures or facts that depend on these records may be wrong.', handling: 'Keeps every record and does not choose between them unless a rule allows it.', confirm: 'Check the original filings.', sources })
    } else if (found.code === 'revised-accounts') {
      notes.push({ title: `${found.year} accounts were revised`, text: 'The revised figures are used. The first version stays visible.', sources })
    } else if (found.code === 'repeated-filing') {
      notes.push({ title: 'One filing appears more than once', text: `${found.filings[0]} is listed ${found.rows.length} times with the same content. It is counted once.`, sources })
    } else if (found.code === 'missing-annual-return') {
      const held = summary.shareholders.map((s) => s.year)
      notes.push({ title: 'Few annual returns', text: `Returns appear for ${list(held)} only. This data may be a selection.`, sources: summary.shareholders.map((s) => s.filing) })
    } else if (found.code === 'partial-first-year') {
      notes.push({ title: 'The first year is short', text: `The company was registered during ${found.year}, so growth from that year is not like-for-like.`, sources })
    } else if (['missing-field', 'invalid-field', 'invalid-record', 'unknown-form', 'unparsed-date'].includes(found.code)) {
      notes.push({ title: 'A record could not be fully read', text: found.message, sources })
    }
  }

  for (const year of summary.missingYears) {
    const index = years.findIndex((y) => y.year === year)
    const around = [years.slice(0, index).filter((y) => y.source).at(-1), years.slice(index + 1).find((y) => y.source)].filter((y) => !!y)
    issues.push({
      id: `gap-${year}`,
      title: `No accounts for ${year}`,
      status: 'missing',
      see: `The data has accounts for ${list(around.map((y) => y.year))}, and nothing between.`,
      matters: 'Performance in that year is unknown and one-year growth cannot be worked out.',
      handling: 'Leaves a marked gap. It is never shown as zero.',
      confirm: `Check whether ${year} accounts were filed.`,
      sources: [],
    })
  }
  return { issues, notes }
}
