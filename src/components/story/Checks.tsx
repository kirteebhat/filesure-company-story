import { ChevronDown } from 'lucide-react'
import { story } from '../../data/story'
import type { Issue } from '../../services/narrative/types'
import { StatusBadge } from '../ui/Badge'
import { SourceList } from '../ui/SourceRef'
import { RecordMap } from './RecordMap'
import { Section } from './Section'

const summaryStyle = 'flex min-h-14 list-none items-center gap-3 py-3 [&::-webkit-details-marker]:hidden'
const chevron = <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted group-open:rotate-180" strokeWidth={1.6} />

function IssueItem({ issue }: { issue: Issue }) {
  const parts = [
    ['What we see', issue.see],
    ['Why it matters', issue.matters],
    ['What this page does', issue.handling],
    ['To confirm', issue.confirm],
  ] as const
  return (
    <li className="border-b border-line">
      <details className="group">
        <summary className={summaryStyle}>
          <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-ink">{issue.title}</span>
            <StatusBadge status={issue.status} />
          </span>
          {chevron}
        </summary>
        <dl className="max-w-(--width-reading) space-y-3 pb-4">
          {parts.map(([term, text]) => (
            <div key={term}>
              <dt className="t-small font-semibold text-ink">{term}</dt>
              <dd className="t-small">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="pb-4">
          <SourceList ids={issue.sources} />
        </div>
      </details>
    </li>
  )
}

export function Checks() {
  return (
    <Section id="checks" title="Check before relying on this" tinted intro="Some records disagree or are missing. Nothing has been corrected or filled in.">
      <RecordMap />
      <ul className="mt-8 border-t border-line">
        {story.issues.map((issue) => (
          <IssueItem key={issue.id} issue={issue} />
        ))}
        <li className="border-b border-line">
          <details className="group">
            <summary className={summaryStyle}>
              <span className="font-medium text-ink">Smaller notes ({story.notes.length})</span>
              {chevron}
            </summary>
            <ul className="max-w-(--width-reading) space-y-4 pb-4">
              {story.notes.map((note, index) => (
                <li key={index}>
                  <p className="t-small font-semibold text-ink">{note.title}</p>
                  <p className="t-small mb-2">{note.text}</p>
                  <SourceList ids={note.sources} showDate={false} />
                </li>
              ))}
            </ul>
          </details>
        </li>
      </ul>
    </Section>
  )
}
