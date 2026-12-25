import { lazy, memo, Suspense, useDeferredValue } from 'react'
import { story } from '../../data/story'
import { formatInrShort } from '../../lib/format'
import { KeepYears } from '../ui/KeepYears'
import { SourceList } from '../ui/SourceRef'
import { Changes } from './Changes'
import { ChartBoundary } from './ChartBoundary'
import { FiguresTable } from './FiguresTable'
import { Section } from './Section'
import { YearPanel } from './YearPanel'
import { YearPicker } from './YearPicker'

// Redrawing three charts is the slow part of choosing a year, so it follows the year panel.
const Charts = memo(lazy(() => import('./Charts')))

function ChartPlaceholder() {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Loading charts…</span>
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-72 rounded-field bg-surface md:h-80" />
      ))}
    </div>
  )
}

export function Money({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
  const charted = useDeferredValue(selected)
  const year = story.years.find((y) => y.year === selected) ?? story.years.at(-1)
  if (!year) {
    return (
      <Section id="money" title="Revenue and profit">
        <p>The data has no accounts that can be shown, so there are no figures or charts.</p>
      </Section>
    )
  }
  const latestLabel = story.years.at(-1)!.year
  const spoken =
    year.revenue === null || year.profit === null
      ? `${year.year}: no accounts in the data`
      : `${year.year}: revenue ${formatInrShort(year.revenue)}, ${year.profit < 0 ? 'loss' : 'profit'} ${formatInrShort(Math.abs(year.profit))}${
          year.status === 'check' ? ', needs verification' : year.status === 'revised' ? ', revised accounts' : ''
        }`

  return (
    <Section id="money" title="Revenue and profit" intro={story.headline.moneyIntro}>
      <p aria-live="polite" className="sr-only">
        {spoken}
      </p>
      {story.charts.readingNotes.length > 0 && (
        <div className="mb-8 max-w-(--width-reading)">
          <h3 className="t-subtitle">Before reading the charts</h3>
          <ul className="mt-2 space-y-3">
            {story.charts.readingNotes.map((note) => (
              <li key={note.text}>
                <p className="t-small mb-2">
                  <KeepYears text={note.text} />
                </p>
                <SourceList ids={note.sources} showDate={false} />
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-8">
        <div className="min-w-0 space-y-6">
          <YearPicker value={selected} onChange={onSelect} />
          <p className="t-caption">
            {story.charts.unitsNote} On the charts, “?” needs verification, “R” is revised, “n/a” is not in the data and a hollow shape is a loss. FY{latestLabel.slice(5)} means {latestLabel}.
          </p>
          <ChartBoundary>
            <Suspense fallback={<ChartPlaceholder />}>
              <Charts selected={charted} onSelect={onSelect} />
            </Suspense>
          </ChartBoundary>
        </div>
        <div className="lg:sticky lg:top-4" data-panel>
          {/* Keyed so a panel that had been scrolled starts again from the top. */}
          <YearPanel key={year.year} year={year} />
        </div>
      </div>
      <Changes />
      <details className="mt-6">
        <summary className="hit-area t-small inline-block font-medium text-action hover:underline">
          View as table<span className="sr-only">: revenue, profit and margin by year</span>
        </summary>
        <div className="mt-3">
          <FiguresTable />
        </div>
      </details>
    </Section>
  )
}
