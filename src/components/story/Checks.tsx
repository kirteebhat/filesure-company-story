import { ChevronDown } from 'lucide-react'
import { story } from '../../data/story'
import type { Classification, Finding } from '../../services/narrative/types'
import { KeepYears } from '../ui/KeepYears'
import { StatusBadge } from '../ui/Badge'
import { SourceList } from '../ui/SourceRef'
import { RecordMap } from './RecordMap'
import { Section } from './Section'

const groups: Array<{ key: Classification; status: 'check' | 'missing' | 'confirmed'; meaning: string }> = [
  { key: 'verify', status: 'check', meaning: 'Something looks unusual or does not fit. The data cannot show that it is wrong.' },
  { key: 'missing', status: 'missing', meaning: 'The data does not include it. That does not prove it was never filed.' },
  { key: 'confirmed', status: 'confirmed', meaning: 'The records themselves show this.' },
]

function Item({ finding }: { finding: Finding }) {
  const parts = [
    ['What was found', finding.found],
    ['Why it matters', finding.matters],
    ['What this page does', finding.handling],
    ...(finding.confirm ? [['What would settle it', finding.confirm]] : []),
  ] as Array<[string, string]>
  return (
    <li id={`finding-${finding.id}`} className="scroll-mt-4 border-b border-line">
      <details className="group">
        <summary className="group/summary flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1">
            <span className="block font-medium text-ink underline-offset-3 group-hover/summary:underline">
              <KeepYears text={finding.title} />
            </span>
            <span className="t-caption block">
              Affects <KeepYears text={finding.affects} />
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />
        </summary>
        <div className="max-w-(--width-reading) space-y-3 pb-4">
          <dl className="space-y-3">
            {parts.map(([term, text]) => (
              <div key={term}>
                <dt className="t-small font-semibold text-ink">{term}</dt>
                <dd className="t-small">
                  <KeepYears text={text} />
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="t-small mb-2 font-semibold text-ink">Source records</p>
            {finding.sources.length > 0 ? (
              <SourceList ids={finding.sources} />
            ) : (
              <p className="t-small">
                No filing ID to cite.{' '}
                {finding.rows.map((row) => (
                  <a key={row} href={`#row-${row}`} className="hit-area mr-2 font-medium underline">
                    Record {row + 1} in the list
                  </a>
                ))}
              </p>
            )}
          </div>
          {finding.year && (
            <p>
              <a href="#money" data-year={finding.year} className="hit-area t-small font-medium">
                See {finding.year} in the charts
              </a>
            </p>
          )}
        </div>
      </details>
    </li>
  )
}

export function Checks() {
  return (
    <Section id="checks" title="Check before relying on this" tinted intro="What is unusual, missing or worth knowing in these records. Nothing has been corrected or filled in.">
      <RecordMap />
      {groups.map(({ key, status, meaning }) => {
        const findings = story.findings.filter((f) => f.classification === key)
        if (!findings.length) return null
        return (
          <div key={key} className="mt-10">
            <h3>
              <StatusBadge status={status} />
            </h3>
            <p className="t-small mt-2">{meaning}</p>
            <ul className="mt-3 border-t border-line">
              {findings.map((finding) => (
                <Item key={finding.id} finding={finding} />
              ))}
            </ul>
          </div>
        )
      })}
      <p className="t-caption mt-6 max-w-(--width-reading)">
        This page has only the supplied data file. It does not have the original documents filed with the Ministry of Corporate Affairs, so it cannot check any value against them.
      </p>
    </Section>
  )
}
