import type { FilingRow } from '../../data/filings'
import { story } from '../../data/story'
import type { Classification } from '../../services/narrative/types'
import { KeepYears } from '../ui/KeepYears'
import { RawFields } from '../ui/RawFields'

const words: Record<Classification, string> = { confirmed: 'Confirmed in the records', verify: 'Needs verification', missing: 'Missing information' }

const Heading = ({ children }: { children: string }) => <h3 className="t-small mt-4 font-semibold">{children}</h3>

/* Everything known about one row of the file: the record itself, then what this page made of it. */
export function FilingDetail({ row }: { row: FilingRow }) {
  const detail = story.filingDetails.get(row.index)
  return (
    <div className="rounded-field bg-surface p-3">
      <h3 className="t-small font-semibold">As filed</h3>
      <RawFields record={row.raw} />

      {detail ? (
        <>
          {detail.converted.length > 0 && (
            <>
              <Heading>Read by this page</Heading>
              <dl className="t-small mt-1">
                {detail.converted.map((item) => (
                  <div key={item.label} className="flex flex-wrap gap-x-2">
                    <dt className="text-muted">{item.label}</dt>
                    <dd className="t-num text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {detail.relations.length > 0 && (
            <>
              <Heading>Related records</Heading>
              <ul className="t-small mt-1 space-y-1 pointer-coarse:space-y-6">
                {detail.relations.map((relation) => (
                  <li key={relation.text}>
                    {relation.text}{' '}
                    {relation.row !== null && (
                      <a href={`#row-${relation.row}`} className="hit-area font-medium underline">
                        Show record {relation.row + 1}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          <Heading>Findings about this record</Heading>
          {detail.findings.length > 0 ? (
            <ul className="t-small mt-1 space-y-1 pointer-coarse:space-y-6">
              {detail.findings.map((finding) => (
                <li key={finding.id}>
                  <a href={`#finding-${finding.id}`} className="hit-area font-medium underline">
                    <KeepYears text={finding.title} />
                  </a>{' '}
                  <span className="text-muted">{words[finding.classification]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-small mt-1">None recorded for this row.</p>
          )}
          {detail.usedIn.length > 0 && (
            <>
              <Heading>Used on this page</Heading>
              <ul className="t-small mt-1 space-y-1 pointer-coarse:space-y-6">
                {detail.usedIn.map((use) => (
                  <li key={use.href + use.label}>
                    <a href={use.href} data-year={use.year} className="hit-area font-medium">
                      <KeepYears text={use.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ) : (
        <p className="t-small mt-3">This record could not be read, so nothing on the page is drawn from it.</p>
      )}
    </div>
  )
}
