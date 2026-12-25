import { SCALE_FACTOR } from '../../services/anomalies/scale'
import { Section } from './Section'

const rules = [
  ['Money', 'Accounts are filed in rupees, lakhs or crores. We convert each to rupees and keep the original beside it. 1 lakh is ₹1,00,000 and 1 crore is ₹1,00,00,000.'],
  ['Years', 'A financial year is taken to run from April to March. The data does not say so.'],
  ['Revisions', 'When accounts are revised we use the newer figures and keep the older ones visible.'],
  ['Repeats', 'A filing listed twice is counted once. Both rows stay in the list.'],
  ['Growth', 'We do not give one-year growth across a missing year or a figure that needs verification.'],
  ['Profit', 'The data does not say whether profit is before or after tax.'],
  ['Dates', '“Filed” is when a record reached the register, not when the event happened.'],
  ['Source', 'This page has only the supplied data file, not the documents filed with the Ministry of Corporate Affairs. No value has been checked against them.'],
  ['Limits', `Only revenue is tested for unusual jumps, of ${SCALE_FACTOR} times or more. A smaller error, or a doubtful profit, can pass unnoticed.`],
]

export function Method() {
  return (
    <Section id="method" title="How we read these filings" width="reading">
      <dl className="divide-y divide-line">
        {rules.map(([term, text]) => (
          <div key={term} className="grid gap-x-6 py-3 first:pt-0 sm:grid-cols-[6rem_minmax(0,1fr)]">
            <dt className="t-small font-semibold text-ink">{term}</dt>
            <dd className="t-small">{text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
