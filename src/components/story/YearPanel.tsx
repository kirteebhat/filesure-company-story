import { story } from '../../data/story'
import type { YearView } from '../../services/narrative/types'
import { formatInrExact, formatPercent } from '../../lib/format'
import { Amount } from '../ui/Amount'
import { StatusBadge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { KeepYears } from '../ui/KeepYears'
import { SourceRef } from '../ui/SourceRef'

export function YearPanel({ year }: { year: YearView }) {
  const { revenue, profit, filing, status, original } = year
  const eventCount = story.chapters.flatMap((chapter) => chapter.events).filter((event) => event.year === year.year).length
  const { margin, marginNote, asFiled } = year
  const filedAs = (value: unknown) => asFiled && <dd className="t-caption t-num">Filed as {String(value)} {asFiled.unit}</dd>

  return (
    <Card className="lg:max-h-[calc(100dvh-2rem)] lg:min-h-[min(28rem,calc(100dvh-2rem))] lg:overflow-y-auto">
      <h3 className="t-title">{year.year}</h3>
      <p className="t-caption">Year ending March {Number(year.year.slice(0, 4)) + 1}</p>
      {status !== 'asFiled' && (
        <div className="mt-2">
          <StatusBadge status={status} />
        </div>
      )}

      {revenue !== null && profit !== null ? (
        <dl className="mt-4 flex flex-wrap gap-4 *:flex-[1_1_7rem] lg:grid lg:grid-cols-1">
          <div>
            <dt className="t-small text-muted">Revenue</dt>
            <dd className="t-title t-num">
              <Amount rupees={revenue} />
            </dd>
            <dd className="t-small t-num">{formatInrExact(revenue)}</dd>
            {filedAs(asFiled?.revenue)}
          </div>
          <div>
            <dt className="t-small text-muted">{profit < 0 ? 'Loss' : 'Profit'}</dt>
            <dd className={profit < 0 ? 't-title t-num text-loss!' : 't-title t-num'}>
              <Amount rupees={Math.abs(profit)} />
            </dd>
            <dd className="t-small t-num">{formatInrExact(profit)}</dd>
            {filedAs(asFiled?.profit)}
          </div>
          <div>
            <dt className="t-small text-muted">Profit margin (calculated)</dt>
            <dd className={margin === null ? 't-small' : 't-subtitle t-num'}>{margin === null ? marginNote : formatPercent(margin)}</dd>
          </div>
        </dl>
      ) : (
        <p className="t-title mt-4 text-muted!">No figures</p>
      )}

      <p className="t-small mt-4 text-ink">
        <KeepYears text={year.sentence} />
      </p>

      {original && original.revenue !== null && original.profit !== null && revenue !== null && profit !== null && (
        <details className="mt-3">
          <summary className="hit-area t-small inline-block font-medium text-action hover:underline">What changed</summary>
          <p className="t-small mt-2">
            First filed: revenue {formatInrExact(original.revenue)}, profit {formatInrExact(original.profit)}. Revised: revenue {formatInrExact(revenue)}, profit{' '}
            {formatInrExact(profit)}.
          </p>
          <div className="mt-2">
            <SourceRef id={original.filing} />
          </div>
        </details>
      )}

      <div className="mt-4 flex flex-col items-start gap-3">
        {/* Keyed so an open record closes when the year changes. */}
        {filing && <SourceRef key={filing} id={filing} />}
        {eventCount > 0 && (
          <a href={`#events-${year.year}`} className="hit-area t-small font-medium">
            {eventCount === 1 ? '1 event this year' : `${eventCount} events this year`}
            <span className="sr-only">: {year.year}</span>
          </a>
        )}
      </div>
    </Card>
  )
}
