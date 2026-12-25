import { story } from '../../data/story'
import { formatInrExact } from '../../lib/format'
import { chartSeries } from '../../services/narrative/charts'
import type { YearView } from '../../services/narrative/types'
import { MarginLine } from '../chart/MarginLine'
import { YearBars } from '../chart/YearBars'

/** Exact rupees, the number as filed, and the filing: what a tooltip needs to be traceable. */
function detail(year: YearView, measure: 'revenue' | 'profit' | 'margin'): string[] {
  if (!year.filing) return []
  const lines: string[] = []
  if (measure !== 'margin') {
    const value = year[measure]
    if (value !== null) lines.push(formatInrExact(value))
    if (year.asFiled) lines.push(`Filed as ${String(year.asFiled[measure])} ${year.asFiled.unit}`)
  } else if (year.revenue !== null && year.profit !== null) {
    lines.push(`${formatInrExact(year.profit)} of ${formatInrExact(year.revenue)}`)
  }
  lines.push(`Filing ${year.filing}${year.status === 'revised' ? ', revised' : ''}`)
  return lines
}

const data = (measure: 'revenue' | 'profit' | 'margin') => chartSeries(story.years, measure).map((point, i) => ({ ...point, detail: detail(story.years[i]!, measure) }))
// Built once: the figures never change while the page is open.
const [revenue, profit, margin] = [data('revenue'), data('profit'), data('margin')]

/** Loaded on demand: the charting library is the largest part of the page. */
export default function Charts({ selected, onSelect }: { selected: string; onSelect: (year: string) => void }) {
  const { summaries } = story.charts
  const shared = { selected, onSelect, syncId: 'years' }
  return (
    <div className="space-y-8">
      <YearBars title="Revenue" tone="revenue" data={revenue} summary={summaries.revenue} standalone={false} {...shared} />
      <YearBars title="Profit or loss" tone="profit" data={profit} summary={summaries.profit} standalone={false} {...shared} />
      <MarginLine title="Profit margin" data={margin} summary={summaries.margin} {...shared} />
    </div>
  )
}
